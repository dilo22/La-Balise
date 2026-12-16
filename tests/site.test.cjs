const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
// Canvas et Path2D sont simulés pour tester les pages sous Node sans navigateur.
const site = vm.createContext({
  Path2D: class {},
  document: { createElement: () => ({ getContext: () => ({
    isPointInPath: () => true
  }) }) }
});
const html = read('index.html');
for (const [,file] of html.matchAll(/<script src="([^"]+)"/g)) {
  const script = new vm.Script(read(file), {filename: file});
  if (!['js/main.js', 'js/reglages.js', 'js/hors-ligne.js'].includes(file)) script.runInContext(site);
}

test('Feuilles de style, icône et polices locales', () => {
  for (const [,file] of html.matchAll(/<link [^>]*href="([^"]+)"/g)) {
    if (/^https?:/.test(file)) continue;
    assert.ok(read(file).length);
    if (!file.endsWith('.css')) continue;
    for (const [,font] of read(file).matchAll(/url\("([^"]+\.woff2)"\)/g)) {
      assert.ok(fs.statSync(path.resolve(root, path.dirname(file), font)).size > 0);
    }
  }
});

test('Chaque fiche est accessible et ses renvois sont valides', () => {
  const ids = new Set(Object.values(site.RUBRIQUES).flatMap(r => r.tutos));
  assert.deepEqual(ids, new Set(Object.keys(site.TUTOS)));
  for (const id of ids) {
    const t = site.TUTOS[id];
    assert.match(site.Vues.contenu(id, t.rubrique), /<h1/);
    for (const other of t.voir || []) assert.ok(ids.has(other), other);
    if (t.video) for (const file of [t.video.mp4,t.video.soustitres]) assert.ok(read(file).length);
  }
});

test('Recherche et retour aux résultats', () => {
  const result = site.Recherche.trouver('ameli');
  assert.equal(result[0].cle, 'compte-ameli');
  assert.match(site.Vues.contenu(result[0].cle, 'recherche'), /Ma recherche/);
  assert.equal(site.Recherche.trouver('zzzqxff').length, 0);
});

test('Les douze communes ont une page d’aide et une mairie', () => {
  assert.equal(Object.keys(site.COMMUNES).length, 12);
  for (const id of Object.keys(site.COMMUNES)) {
    for (const key of [id,id.replace('aide-', 'ville-')]) assert.match(site.Vues.contenu(key), /<h1/);
  }
});

test('Lecteur sans préchargement et avec sous-titres', () => {
  const player = site.htmlVideo({titre: 'Test', video: {mp4: 'test.mp4', soustitres: 'test.vtt'}});
  assert.match(player, /preload="none"/);
  assert.match(player, /kind="captions"/);
  assert.doesNotMatch(site.htmlVideo({video:null}), /<video/);
});

test('Tous les liens de l’accueil et les fiches vidéo ont une destination', () => {
  for (const [,id] of html.matchAll(/href="#([a-z-]+)"/g)) {
    if (!['accueil','contenu'].includes(id)) assert.match(site.Vues.contenu(id), /<h1/);
  }
  const videos = site.Vues.contenu('videos');
  for (const [id,t] of Object.entries(site.TUTOS)) {
    if (t.video || t.filmPrevu) assert.ok(videos.includes('#' + id), id);
  }
});

test('Une faute de frappe ne bloque pas la recherche et la fiche retrouve son onglet', () => {
  assert.equal(site.Recherche.trouver('amelli')[0].cle, 'compte-ameli');
  assert.match(site.Vues.contenu('compte-ameli', 'videos'), /href="#videos"/);
});

test('Aucun média privé sur un domaine public, même avec le paramètre local', () => {
  const tutos = { exemple: {filmPrevu: true} };
  site.activerApercu(tutos, {hostname: 'dilo22.github.io', search: '?apercu=local'});
  assert.equal(tutos.exemple.video, undefined);
  site.activerApercu(tutos, {hostname: 'localhost', search: ''});
  assert.equal(tutos.exemple.video, undefined);
});

test('Version publique avec sept lecteurs, miniatures, trois vitesses et téléchargements', () => {
  const tutos = JSON.parse(JSON.stringify(site.TUTOS));

  const films = Object.values(tutos).filter(t => t.video);
  assert.equal(films.length, 7);
  for (const t of films) {
    const rendu = site.htmlVideo(t);
    assert.match(rendu, /poster="[^"]+\.svg"/);
    assert.match(rendu, /type="video\/webm"/);
    assert.match(rendu, /download href="[^"]+\.mp4"/);
    assert.match(rendu, /download href="[^"]+\.vtt"/);
    assert.equal(rendu.match(/data-vitesse=/g).length, 3);
    for (const file of Object.values(t.video)) assert.match(file, /^assets\/(videos|subtitles)\//);
    {
      for (const f of Object.values(t.video)) assert.ok(fs.statSync(path.join(root, f)).size);
      assert.match(read(t.video.soustitres), /^WEBVTT/);
    }
  }
});

test('Navigation au clavier et liens entre les commandes et leurs cibles', () => {
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const [,id] of html.matchAll(/(?:aria-controls|aria-labelledby|for)="([^"]+)"/g)) {
    assert.ok(ids.includes(id), id);
  }
  assert.match(html, /id="contenu" tabindex="-1"/);
  assert.match(html, /id="reglages-titre" tabindex="-1"/);
  assert.doesNotMatch(html, /tabindex="[1-9]/);
});

test('Contraste des principales paires de couleurs dans les six configurations', () => {
  const css = read('css/style.css');
  function palette(selector) {
    const bloc = css.split(selector + ' {')[1].split('}')[0];
    return Object.fromEntries([...bloc.matchAll(/--(\w+): (#[0-9A-F]{6})/gi)].map(m => [m[1],m[2]]));
  }
  function luminance(hex) {
    const [r,g,b] = hex.slice(1).match(/../g).map(pair => {
      const v = parseInt(pair,16) / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126*r + 0.7152*g + 0.0722*b;
  }
  for (const mode of ['normales','rouge-vert','bleu-jaune']) {
    for (const fort of [false,true]) {
      const p = palette(':root');
      if (mode !== 'normales') Object.assign(p,palette(':root[data-couleurs="' + mode + '"]'));
      if (fort) Object.assign(p,palette(':root[data-contraste="fort"]'));
      for (const pair of ['encre fond','marine blanc','marine lime','detail blanc','bleu blanc','marine aide','marine clair']) {
        const [l,h] = pair.split(' ').map(k => luminance(p[k])).sort((a,b) => a-b);
        assert.ok((h+0.05)/(l+0.05) >= 4.5, mode + ' ' + pair);
      }
    }
  }
});

test('Les 24 fiches donnent accès à toutes les autres villes de la même rubrique', () => {
  for (const prefix of ['aide-', 'ville-']) {
    const ids = Object.keys(site.COMMUNES).map(id => id.replace('aide-', prefix));
    for (const current of ids) {
      const page = site.Vues.contenu(current);
      const menu = page.match(/<details class="changer">([\s\S]*?)<\/details>/)[1];
      assert.deepEqual([...menu.matchAll(/href="#([^"]+)"/g)].map(m => m[1]), ids.filter(id => id !== current));
      assert.match(menu, /aria-current="page"/);
      const overview = page.split('<div class="ensemble" hidden>')[1].split('</figure>')[0];
      assert.equal(new Set([...overview.matchAll(/data-commune="([^"]+)"/g)].map(m => m[1])).size, 12);
    }
  }
});
