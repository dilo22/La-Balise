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
