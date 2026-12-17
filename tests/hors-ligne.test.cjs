// Tests techniques du service worker (sw.js) et de la publication (scripts/preparer.cjs).
// Ils ne remplacent pas un essai sur un vrai téléphone sans réseau.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file));
const scope = 'https://example.org/La-Balise/';

// Lance sw.js comme le navigateur : importScripts charge data/tutos.js dans le même espace.
function lancer(globals) {
  const contexte = vm.createContext(globals);
  contexte.importScripts = file => vm.runInContext(read(file).toString(), contexte);
  vm.runInContext(read('sw.js').toString(), contexte);
  return contexte;
}
const handlers = {};
const worker = lancer({ self: { registration: { scope }, addEventListener: (name, fn) => { handlers[name] = fn; } }, Response, Request, URL });
const FILES = vm.runInContext('FILES', worker);
const TUTOS = vm.runInContext('TUTOS', worker);

test('Le site s’enregistre sans les vidéos, mais avec le texte des vidéos', () => {
  for (const f of FILES) {
    assert.ok(read(f).length, f);
    assert.doesNotMatch(f, /medias-prives|\.(mp4|webm|jpg)$/, f);
  }
  for (const t of Object.values(TUTOS)) if (t.video) assert.ok(FILES.includes(t.video.soustitres), t.video.soustitres);
  for (const [, f] of read('index.html').toString().matchAll(/<script src="([^"]+)"/g)) assert.ok(FILES.includes(f), f);
  assert.ok(FILES.includes('css/site.css'));
  assert.ok(!FILES.some(f => /opendyslexic/.test(f)), 'police dys : seulement à la demande');
});

test('Le manifeste et ses icônes', () => {
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.equal(new URL(manifest.start_url, scope).href, scope);
  assert.equal(manifest.display, 'standalone');
  for (const icon of manifest.icons) {
    const png = read(icon.src);
    assert.equal(png.readUInt32BE(16) + 'x' + png.readUInt32BE(20), icon.sizes);
  }
});

test('Le dossier publié contient tout ce que les pages demandent, et rien d’autre', () => {
  const sortie = fs.mkdtempSync(path.join(os.tmpdir(), 'balise-dist-'));
  try {
    execFileSync(process.execPath, [path.join(root, 'scripts/preparer.cjs')], { env: { ...process.env, SORTIE: sortie }, stdio: 'pipe' });
    const publie = f => fs.existsSync(path.join(sortie, f));
    const html = read('index.html').toString();
    for (const [, f] of html.matchAll(/(?:src|href)="([^"#:]+)"/g)) assert.ok(publie(f), f);
    for (const icon of JSON.parse(read('manifest.webmanifest')).icons) assert.ok(publie(icon.src), icon.src);
    for (const [, f] of read('css/site.css').toString().matchAll(/url\("\.\.\/([^"]+)"\)/g)) assert.ok(publie(f), f);
    for (const f of FILES) assert.ok(publie(f), f);
    for (const [cle, t] of Object.entries(TUTOS)) {
      assert.ok(publie('assets/photos/' + (t.photo || t.rubrique) + '.webp'), cle);
      if (!t.video) continue;
      for (const f of [t.video.mp4, t.video.webm, t.video.affiche]) assert.ok(publie(f), f);
      t.captures.forEach((_, n) => assert.ok(publie('assets/captures/' + cle + '-' + (n + 1) + '.jpg')));
    }
    for (const prive of ['tests', 'scripts', 'docs', 'README.md', 'CLAUDE.md', '.github']) assert.ok(!publie(prive), prive);
    // La liste « Je veux… » est déjà dans la page publiée : rien ne saute à l'affichage.
    const accueil = fs.readFileSync(path.join(sortie, 'index.html'), 'utf8');
    assert.equal((accueil.match(/class="vedette"/g) || []).length, 3);
    assert.equal((accueil.match(/class="besoin"/g) || []).length, Object.keys(vm.runInContext('RUBRIQUES', worker)).length);
    const sw = fs.readFileSync(path.join(sortie, 'sw.js'), 'utf8');
    assert.doesNotMatch(sw, /'site-dev'/);
    assert.match(sw, /'site-[0-9a-f]{16}'/);
  } finally {
    fs.rmSync(sortie, { recursive: true, force: true });
  }
});

test('Avance rapide et fin de vidéo hors connexion', async () => {
  for (const [range, status, text] of [['bytes=1-3', 206, 'bcd'], ['bytes=3-', 206, 'def'],
    ['bytes=-2', 206, 'ef'], ['bytes=8-', 416, '']]) {
    const result = await worker.extrait(new Response('abcdef'), range);
    assert.equal(result.status, status);
    assert.equal(await result.text(), text);
  }
});

test('Le service worker ignore les liens externes et les autres sites', () => {
  for (const url of ['https://example.org/autre/', 'https://example.net/']) {
    handlers.fetch({ request: new Request(url), respondWith: () => assert.fail(url) });
  }
});

test('Une version complète s’active ; une version incomplète ne remplace rien', async () => {
  const events = {};
  const actions = [];
  let refuse = true;
  lancer({
    Request, URL,
    self: { registration: { scope }, addEventListener: (name, fn) => { events[name] = fn; }, skipWaiting: () => actions.push('activer') },
    caches: { open: async () => ({ addAll: async items => {
      assert.ok(items.some(r => r.url === scope + 'data/tutos.js'));
      assert.ok(items.every(r => r.cache === 'no-cache'), 'pas de double téléchargement');
      if (refuse) throw new Error('incomplet');
      actions.push('prêt');
    } }) }
  });
  const installer = () => new Promise(resolve => events.install({ waitUntil: resolve }));
  await assert.rejects(installer(), /incomplet/);
  assert.deepEqual(actions, []);
  refuse = false;
  await installer();
  assert.deepEqual(actions, ['prêt', 'activer']);
});

test('Hors connexion, la recharge directe d’une fiche sert la page en cache', async () => {
  const events = {};
  lancer({
    URL,
    self: { registration: { scope }, addEventListener(name, fn) { events[name] = fn; } },
    caches: { open: async () => ({ match: async url => url === scope + 'index.html' && 'page' }) },
    fetch: async () => { throw new Error('hors connexion'); }
  });
  for (const cible of ['#horaires-mistral', 'index.html#aide-toulon', '?v=1#tutoriels']) {
    let reponse;
    events.fetch({ request: new Request(scope + cible), respondWith(p) { reponse = p; } });
    assert.equal(await reponse, 'page', cible);
  }
});

test('La police pour la dyslexie est gardée après son premier chargement', async () => {
  const events = {};
  const garde = new Map();
  let appels = 0;
  lancer({
    URL, Request, Response,
    self: { registration: { scope }, addEventListener: (name, fn) => { events[name] = fn; } },
    caches: { open: async () => ({
      match: async url => garde.get(url),
      put: async (url, rep) => { garde.set(url, rep); }
    }) },
    fetch: async () => { appels++; return new Response('police'); }
  });
  const request = new Request(scope + 'assets/fonts/opendyslexic-400.woff2');
  const lire = () => new Promise(resolve => events.fetch({ request, respondWith: resolve }));
  await lire();
  await lire();
  assert.equal(appels, 1);
});

test('Le serveur local actualise le catalogue puis le conserve hors connexion', async () => {
  const events = {};
  let copie = 'ancienne';
  const sandbox = lancer({
    URL, Request, Response,
    self: { registration: { scope: 'http://127.0.0.1:8000/' }, addEventListener: (name, fn) => { events[name] = fn; } },
    caches: { open: async () => ({
      put: async (_, rep) => { copie = await rep.text(); },
      match: async () => new Response(copie)
    }) },
    fetch: async () => new Response('7 vidéos')
  });
  const request = new Request('http://127.0.0.1:8000/data/tutos.js');
  const lire = async () => (await new Promise(resolve => events.fetch({ request, respondWith: resolve }))).text();
  assert.equal(await lire(), '7 vidéos');
  sandbox.fetch = async () => { throw new Error('hors connexion'); };
  assert.equal(await lire(), '7 vidéos');
});
