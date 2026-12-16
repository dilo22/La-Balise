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
  if (!['js/main.js', 'js/reglages.js'].includes(file)) script.runInContext(site);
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
  assert.match(site.Vues.reponses([]), /Essayez/);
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
