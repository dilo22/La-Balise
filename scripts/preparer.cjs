// Prépare le dossier dist publié par GitHub Pages.
// Ne publie que les fichiers déclarés : ceux de sw.js (FILES), quelques fichiers chargés à la demande
// et les médias des fiches de data/tutos.js. Les dossiers de travail et les vidéos privées restent dehors.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const out = process.env.SORTIE ? path.resolve(process.env.SORTIE) : path.join(root, 'dist'); // SORTIE : pour les tests
const lire = file => fs.readFileSync(path.join(root, file), 'utf8');

// Exécuter sw.js comme le ferait le navigateur, pour lire sa liste FILES.
const sw = lire('sw.js');
const contexte = vm.createContext({ self: { registration: { scope: '/' }, addEventListener() {} } });
contexte.importScripts = file => vm.runInContext(lire(file), contexte);
const files = vm.runInContext(sw + '\nFILES', contexte);
const TUTOS = vm.runInContext('TUTOS', contexte);

// Photos, police adaptée et icônes d'installation chargées à la demande.
const A_LA_DEMANDE = [
  'assets/photos/phare.webp', 'assets/photos/phare-mobile.webp', 'assets/photos/entraide.webp',
  'assets/fonts/opendyslexic-400.woff2', 'assets/fonts/opendyslexic-700.woff2',
  'assets/icons/balise-180.png', 'assets/icons/balise-192.png', 'assets/icons/balise-512.png'
];

const couvertures = new Set(Object.values(TUTOS).map(t => t.photo || t.rubrique));
for (const nom of couvertures) {
  if (!/^[a-z0-9-]+$/.test(nom)) throw new Error('Nom de couverture invalide');
  A_LA_DEMANDE.push('assets/photos/' + nom + '.webp');
}

if (fs.existsSync(out) && fs.readdirSync(out).length) {
  throw new Error('Le dossier dist doit être vide avant la préparation.');
}

// L'accueil est publié avec la liste « Je veux… » déjà écrite : elle s'affiche avant les scripts,
// sans faire sauter la page. js/main.js la réécrit à l'identique depuis data/tutos.js.
function avecBesoins(html) {
  const page = vm.createContext({});
  for (const f of ['data/tutos.js', 'js/icones.js', 'js/vues.js']) vm.runInContext(lire(f), page);
  const vide = '<ul class="besoins" id="besoins" aria-labelledby="je-veux"></ul>';
  if (html.split(vide).length !== 2) throw new Error('Liste « Je veux… » introuvable dans index.html');
  const selection = '<ul class="selection" id="selection"></ul>';
  if (!html.includes(selection)) throw new Error('Section À découvrir introuvable');
  html = html.replace(selection, selection.replace('></ul>', '>' + vm.runInContext('Vues.selection()', page) + '</ul>'));
  return html.replace(vide, vide.replace('></ul>', '>' + vm.runInContext('Vues.besoins()', page) + '</ul>'));
}

function copier(file) {
  const input = path.join(root, file);
  if (fs.realpathSync(input) !== input) throw new Error('Lien symbolique refusé : ' + file);
  const data = file === 'index.html' ? Buffer.from(avecBesoins(lire(file))) : fs.readFileSync(input);
  const output = path.join(out, file);
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, data);
  return data;
}

const hash = crypto.createHash('sha256').update(sw);
let bytes = 0;
for (const file of files) {
  if (!/^(index\.html|manifest\.webmanifest|favicon\.ico|(css|data|js)\/[\w-]+\.(js|css)|assets\/(fonts|icons)\/[\w-]+\.(woff2|png)|assets\/subtitles\/[\w-]+\.vtt)$/.test(file)) {
    throw new Error('Chemin non prévu pour la publication : ' + file);
  }
  const data = copier(file);
  hash.update(file).update(data);
  bytes += data.length;
}
for (const file of A_LA_DEMANDE) hash.update(file).update(copier(file));

// Vidéos, affiches et captures : téléchargées seulement quand on les regarde ou qu'on les garde.
let medias = 0;
for (const [id, fiche] of Object.entries(TUTOS)) {
  if (!fiche.video) continue;
  if (!/^[a-z0-9-]+$/.test(id)) throw new Error('Identifiant de vidéo invalide : ' + id);
  for (const [key, file] of Object.entries({
    mp4: 'assets/videos/' + id + '.mp4', webm: 'assets/videos/' + id + '.webm',
    affiche: 'assets/videos/' + id + '.jpg', soustitres: 'assets/subtitles/' + id + '.vtt'
  })) {
    if (fiche.video[key] !== file) throw new Error('Fichier attendu : ' + file);
    if (key !== 'soustitres') { copier(file); medias++; }
  }
  (fiche.captures || []).forEach((texte, n) => { copier('assets/captures/' + id + '-' + (n + 1) + '.jpg'); medias++; });
}
console.log(medias, 'médias à la demande');

const version = hash.digest('hex').slice(0, 16);
const worker = sw.replace("'site-dev'", "'site-" + version + "'");
if (worker === sw) throw new Error('Version du cache introuvable');
fs.writeFileSync(path.join(out, 'sw.js'), worker);
console.log(files.length + 1, 'fichiers de base,', bytes + Buffer.byteLength(worker), 'octets, version', version);
