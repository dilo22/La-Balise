const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = file => fs.readFileSync(path.join(__dirname, '..', file));
const scope = 'https://example.org/La-Balise/';
const handlers = {};
const worker = vm.createContext({
  self: {registration:{scope}, addEventListener:(name, fn) => {handlers[name] = fn;}},
  Response, Request, URL
});
vm.runInContext(read('sw.js').toString(), worker);

test('Toutes les dépendances locales sont disponibles sans les vidéos', () => {
  const files = vm.runInContext('FILES', worker);
  for (const f of files) {
    assert.ok(read(f).length);
    assert.doesNotMatch(f, /medias-prives|\.(mp4|webm|vtt)$/);
  }
  for (const [,f] of read('index.html').toString().matchAll(/(?:src|href)="([^"#]+)"/g)) {
    assert.ok(files.includes(f),f);
  }
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.equal(new URL(manifest.start_url,scope).href,scope);
  assert.equal(manifest.display,'standalone');
  for (const icon of manifest.icons) {
    const png = read(icon.src);
    assert.equal(png.readUInt32BE(16)+'x'+png.readUInt32BE(20),icon.sizes);
    assert.ok(files.includes(icon.src));
  }
});

test('Avance rapide et fin de vidéo hors connexion', async () => {
  for (const [range,status,text] of [['bytes=1-3',206,'bcd'],['bytes=3-',206,'def'],
    ['bytes=-2',206,'ef'],['bytes=8-',416,'']]) {
    const result = await worker.extrait(new Response('abcdef'), range);
    assert.equal(result.status,status);
    assert.equal(await result.text(),text);
  }
});

test('Le service worker ignore les liens externes et les autres sites', () => {
  for (const url of ['https://example.org/autre/', 'https://example.net/']) {
    handlers.fetch({request:new Request(url),respondWith:() => assert.fail(url)});
  }
});

test('Une version complète s’active sans attendre la fermeture des onglets', async () => {
  const events = {};
  const actions = [];
  let refuse = true;
  const sandbox = vm.createContext({
    Request, URL,
    self: {
      registration: {scope},
      addEventListener: (name, fn) => { events[name] = fn; },
      skipWaiting: () => actions.push('activer')
    },
    caches: {open: async () => ({addAll: async items => {
      assert.ok(items.some(r => r.url === scope + 'data/tutos.js'));
      if (refuse) throw new Error('incomplet');
      actions.push('prêt');
    }})}
  });
  vm.runInContext(read('sw.js').toString(), sandbox);
  const installer = () => new Promise(resolve => events.install({waitUntil:resolve}));
  await assert.rejects(installer(), /incomplet/);
  assert.deepEqual(actions, []);
  refuse = false;
  await installer();
  assert.deepEqual(actions, ['prêt','activer']);
});

test('Le serveur local actualise le catalogue puis le conserve hors connexion', async () => {
  const events = {};
  let copie = 'ancienne';
  const sandbox = vm.createContext({
    URL, Request, Response,
    self: {registration:{scope:'http://127.0.0.1:8000/'}, addEventListener:(name, fn) => {events[name]=fn;}},
    caches: {open:async () => ({
      put:async (_, rep) => {copie = await rep.text();},
      match:async () => new Response(copie)
    })},
    fetch: async () => new Response('7 vidéos')
  });
  vm.runInContext(read('sw.js').toString(),sandbox);
  const request = new Request('http://127.0.0.1:8000/data/tutos.js');
  const lire = async () => (await new Promise(resolve => events.fetch({request,respondWith:resolve}))).text();
  assert.equal(await lire(), '7 vidéos');
  sandbox.fetch = async () => { throw new Error('hors connexion'); };
  assert.equal(await lire(), '7 vidéos');
});
