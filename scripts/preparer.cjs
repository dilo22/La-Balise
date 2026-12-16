// Ne publier que les fichiers déclarés du site, même si des vidéos privées sont présentes.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'dist');
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const files = vm.runInNewContext(sw + '\nFILES', {
  self: {registration:{scope:'/'}, addEventListener() {}}
});
if (fs.existsSync(out) && fs.readdirSync(out).length) {
  throw new Error('Le dossier dist doit être vide avant la préparation.');
}
const hash = crypto.createHash('sha256').update(sw);
let bytes = 0;
for (const file of files) {
  if (!/^(index\.html|manifest\.webmanifest|(css|data|js)\/[\w-]+\.(js|css)|assets\/(fonts|icons)\/[\w-]+\.(woff2|png|svg))$/.test(file)) {
    throw new Error('Chemin non prévu pour la publication : ' + file);
  }
  const input = path.join(root, file);
  if (fs.realpathSync(input) !== input) throw new Error('Lien symbolique refusé');
  const data = fs.readFileSync(input);
  hash.update(file).update(data);
  bytes += data.length;
  const output = path.join(out,file);
  fs.mkdirSync(path.dirname(output), {recursive:true});
  fs.writeFileSync(output, data);
}
// Les vidéos sont livrées séparément du cache initial de la PWA.
const data = {};
vm.runInNewContext(fs.readFileSync(path.join(root, 'data/tutos.js'), 'utf8'), data);
const medias = new Set();
for (const [id, fiche] of Object.entries(data.TUTOS)) {
  if (!fiche.video) continue;
  if (!/^[a-z0-9-]+$/.test(id)) throw new Error('Identifiant de vidéo invalide');
  for (const [key,ext] of Object.entries({mp4:'mp4', webm:'webm', affiche:'svg', soustitres:'vtt'})) {
    const dir = key === 'soustitres' ? 'subtitles' : 'videos';
    const file = 'assets/' + dir + '/' + id + '.' + ext;
    if (fiche.video[key] !== file) throw new Error('Fichier attendu : ' + file);
    const input = path.join(root, file);
    if (fs.realpathSync(input) !== input) throw new Error('Lien symbolique refusé');
    const output = path.join(out, file);
    fs.mkdirSync(path.dirname(output), {recursive:true});
    fs.copyFileSync(input,output);
    medias.add(file);
  }
}
console.log(medias.size, 'médias à la demande');
const version = hash.digest('hex').slice(0,16);
const worker = sw.replace("'site-v4'", "'site-" + version + "'");
if (worker === sw) throw new Error('Version du cache introuvable');
fs.writeFileSync(path.join(out,'sw.js'),worker);
console.log(files.length+1, 'fichiers de base,', bytes+Buffer.byteLength(worker), 'octets, version', version);
