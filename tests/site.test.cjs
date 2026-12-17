// Tests techniques du site, sans navigateur : contenus, recherche, liens, couleurs, vie privée.
// Ce ne sont pas des tests avec des habitants.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const html = read('index.html');

// Les pages d'information viennent des <template> de index.html.
const modeles = Object.fromEntries([...html.matchAll(/<template id="([^"]+)">([\s\S]*?)<\/template>/g)].map(m => [m[1], m[2]]));
// Canvas et Path2D sont simulés pour la carte.
const site = vm.createContext({
  Path2D: class {},
  document: {
    createElement: () => ({ getContext: () => ({ isPointInPath: () => true }) }),
    getElementById: id => (id in modeles ? { innerHTML: modeles[id] } : null)
  }
});
// Les scripts qui ont besoin de la vraie page (événements, stockage, voix) ne sont pas lancés ici.
const AVEC_PAGE = ['js/main.js', 'js/reglages.js', 'js/hors-ligne.js', 'js/ecouter.js'];
for (const [, file] of html.matchAll(/<script src="([^"]+)"/g)) {
  if (!AVEC_PAGE.includes(file)) vm.runInContext(read(file), site, { filename: file });
}
const { RUBRIQUES, TUTOS, COMMUNES, MAIRIES, Vues, Recherche, Lecteur } = site;

// Toutes les pages du site, rendues comme dans le navigateur.
const PAGES = ['tutoriels', 'aide', 'a-propos', 'confidentialite', 'accessibilite', 'hors-ligne']
  .concat(Object.keys(RUBRIQUES), Object.keys(TUTOS), Object.keys(COMMUNES));
const rendu = Object.fromEntries(PAGES.map(cle => [cle, Vues.contenu(cle)]));

test('Chaque page a un seul titre h1, et des identifiants uniques', () => {
  for (const [cle, page] of Object.entries(rendu)) {
    assert.equal((page.match(/<h1/g) || []).length, 1, cle);
    const ids = [...page.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
    assert.equal(new Set(ids).size, ids.length, cle);
    for (const [, id] of page.matchAll(/aria-labelledby="([^"]+)"/g)) assert.ok(ids.includes(id), cle + ' : ' + id);
  }
  assert.match(Vues.introuvable(), /<h1/);
  assert.equal(Vues.contenu('page-qui-n-existe-pas'), '');
});

test('Chaque tutoriel est rangé dans un seul besoin, et chaque besoin mène quelque part', () => {
  const ranges = Object.values(RUBRIQUES).flatMap(r => r.tutos);
  assert.equal(new Set(ranges).size, ranges.length);
  assert.deepEqual(new Set(ranges), new Set(Object.keys(TUTOS)));
  for (const [cle, t] of Object.entries(TUTOS)) {
    assert.equal(RUBRIQUES[t.rubrique].tutos.includes(cle), true, cle);
    for (const autre of t.voir || []) assert.ok(TUTOS[autre], cle + ' → ' + autre);
    assert.ok(t.officiel && /^https:\/\//.test(t.officiel.url), cle);
    assert.ok(t.relu && t.etapes.length >= 2, cle);
  }
  assert.match(Vues.besoins(), /class="besoin"/);
});

test('La sélection renvoie à des vidéos, le catalogue comprend toutes les fiches une seule fois', () => {
  const selection = [...Vues.selection().matchAll(/href="#([^"]+)"/g)];
  assert.equal(selection.length, 3);
  for (const [, id] of selection) assert.ok(TUTOS[id].video, id);
  const ordre = Vues.ordreCatalogue();
  assert.equal(ordre.length, Object.keys(TUTOS).length);
  assert.deepEqual(new Set(ordre), new Set(Object.keys(TUTOS)));
  const couvertures = new Set();
  for (const id of ordre) {
    const carte = Vues.question(id);
    assert.equal(carte.includes('class="lecture"'), Boolean(TUTOS[id].video));
    assert.equal(carte.includes('Fiche écrite'), !TUTOS[id].video);
    assert.doesNotMatch(carte, /undefined/);
    const images = [...carte.matchAll(/<img src="(assets\/photos\/[\w-]+\.webp)"/g)];
    assert.equal(images.length, 1, id);
    const fichier = images[0][1];
    assert.ok(fs.statSync(path.join(root, fichier)).size, fichier);
    couvertures.add(fichier);
    for (const [, cible] of rendu[id].matchAll(/data-cible="([^"]+)"/g)) assert.ok(rendu[id].includes('id="' + cible + '"'));
  }
  assert.equal(couvertures.size, ordre.length, 'Chaque tutoriel a sa propre couverture');
});

test('La sélection donne les étapes et une durée lisible à voix haute pour chaque vidéo', () => {
  for (const [, id, description] of Vues.selection().matchAll(/href="#([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)) {
    const fiche = TUTOS[id];
    const voix = '<span class="lecteur">' + Vues.duree(fiche.video.duree) + '</span>';
    assert.ok(description.includes(voix), id);
    assert.ok(description.includes(fiche.etapes.length + '\u00a0étapes'), id);
    assert.ok(Vues.question(id).includes(voix), id);
  }
});

test('La carte et les liens des communes ont les mêmes destinations', () => {
  const liste = [...rendu.aide.matchAll(/class="commune" href="#([^"]+)"/g)].map(m => m[1]);
  const carte = [...rendu.aide.matchAll(/data-commune="([^"]+)"/g)].map(m => m[1]);
  assert.equal(liste.length, Object.keys(COMMUNES).length);
  assert.deepEqual(new Set(liste), new Set(Object.keys(COMMUNES)));
  assert.deepEqual(new Set(carte), new Set(liste));
});

test('Les filtres du catalogue limitent la recherche aux fiches', () => {
  for (const mot of ['bus', 'CAF', 'doctolibe', 'toulon', 'aide']) {
    const resultats = Recherche.trouver(mot, true);
    for (const fiche of resultats) assert.ok(TUTOS[fiche.cle], fiche.cle);
  }
  assert.equal(Recherche.trouver('doctolibe', true)[0].cle, 'rdv-doctolib');
});

test('Tous les liens internes mènent à une page', () => {
  const sources = [html].concat(Object.values(rendu), Vues.selection(), Vues.besoins(), Vues.introuvable());
  for (const source of sources) {
    for (const [, cle] of source.matchAll(/href="#([^"]+)"/g)) {
      if (cle === 'accueil' || cle === 'contenu') continue;
      assert.match(Vues.contenu(cle), /<h1/, cle);
    }
  }
});

test('Les anciennes adresses mènent encore à une page', () => {
  const anciennes = JSON.parse(read('js/main.js').match(/var ANCIENNES = (\{[^}]+\});/)[1]);
  for (const cible of Object.values(anciennes)) assert.match(Vues.contenu(cible), /<h1/, cible);
  for (const cle of Object.keys(COMMUNES)) assert.ok(MAIRIES[cle.replace('aide-', 'ville-')], cle);
});

test('Les liens vers d’autres sites sont annoncés et protégés', () => {
  for (const [cle, page] of Object.entries(rendu)) {
    for (const [lien] of page.matchAll(/<a [^>]*target="_blank"[^>]*>[\s\S]*?<\/a>/g)) {
      assert.match(lien, /rel="noopener noreferrer"/, cle);
      assert.match(lien, /site externe, nouvel onglet/, cle);
      assert.match(lien, /href="https:\/\//, cle);
    }
  }
  // Le lien officiel est cité dans les étapes et visible dans les vidéos : le titre ne change pas.
  for (const cle of Object.keys(TUTOS)) assert.match(rendu[cle], /Le site officiel|id="titre-officiel"/, cle);
});

test('Les sept vidéos : fichiers présents, poids exact, sous-titres, captures', () => {
  const films = Object.entries(TUTOS).filter(([, t]) => t.video);
  assert.equal(films.length, 7);
  for (const [cle, t] of films) {
    const v = t.video;
    assert.equal(fs.statSync(path.join(root, v.mp4)).size, v.octets, cle);
    for (const f of [v.webm, v.affiche]) assert.ok(fs.statSync(path.join(root, f)).size > 0, f);
    assert.match(v.affiche, /\.jpg$/);
    assert.match(read(v.soustitres), /^WEBVTT/);
    assert.ok(v.duree > 30 && v.duree < 120, cle);
    assert.ok(t.captures.length <= t.etapes.length, cle);
    t.captures.forEach((texte, n) => {
      assert.ok(texte.length > 10, cle + ' : texte de la capture ' + (n + 1));
      assert.ok(fs.statSync(path.join(root, 'assets/captures/' + cle + '-' + (n + 1) + '.jpg')).size > 0);
    });
    const fiche = rendu[cle];
    assert.match(fiche, /preload="none"/);
    assert.doesNotMatch(fiche, /autoplay/);
    assert.match(fiche, /kind="captions"[^>]*default/);
    assert.equal(fiche.match(/data-vitesse=/g).length, 3);
    assert.match(fiche, /Télécharger le fichier vidéo \(\d+,\d\u00a0Mo\)/);
    assert.match(fiche, /Encore bloqué/);
  }
  // Pas de fiche avec un lecteur sans vidéo.
  for (const [cle, t] of Object.entries(TUTOS)) if (!t.video) assert.doesNotMatch(rendu[cle], /<video/, cle);
});

test('Le texte de la vidéo est découpé en étapes', () => {
  const texte = Lecteur.texte(read(TUTOS['faux-sms'].video.soustitres));
  assert.ok(texte.length >= 4);
  assert.ok(texte.some(p => /^Étape 1\./.test(p)));
  assert.ok(texte.some(p => /Encore bloqué/.test(p)));
});

test('Durées et poids écrits comme on les dit', () => {
  assert.equal(Vues.duree(67), '1 minute et 7 secondes');
  assert.equal(Vues.duree(60), '1 minute');
  assert.equal(Vues.poids(4442385), '4,4\u00a0Mo'); // espace insécable : « Mo » ne part pas seul à la ligne
});

test('La recherche comprend les fautes, les accents et les mots de tous les jours', () => {
  const premier = mots => (Recherche.trouver(mots)[0] || {}).cle;
  for (const [mots, cle] of [
    ['ameli', 'compte-ameli'], ['amelli', 'compte-ameli'], ['doctolibe', 'rdv-doctolib'], ['toubib', 'rdv-doctolib'],
    ['sms bizarre', 'faux-sms'], ['CHOMAGE', 'inscription-france-travail'], ['papier caf', 'declaration-caf'],
    ['envoyer photo', 'scanner-document'], ['permis', 'numero-neph'],
    // Sans tutoriel : vers une personne qui peut aider, ou vers sa commune.
    ['impots', 'aide'], ['impôts', 'aide'], ['carte grise', 'aide'], ['toulon', 'aide-toulon'], ['mairie hyères', 'aide-hyeres']
  ]) assert.equal(premier(mots), cle, mots);
  assert.equal(Recherche.trouver('zzzqxff').length, 0);
  assert.match(Vues.contenu('compte-ameli', 'recherche'), /Ma recherche/);
  // Le texte tapé n'est jamais interprété comme du code.
  assert.doesNotMatch(read('js/recherche.js'), /innerHTML\s*=\s*[^"';]*mots/);
});

test('Accueil : ids uniques, références valides, pas d’ordre de tabulation forcé', () => {
  const sansModeles = html.replace(/<template[\s\S]*?<\/template>/g, '');
  const ids = [...sansModeles.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const [, id] of sansModeles.matchAll(/(?:aria-controls|aria-labelledby|aria-describedby|for)="([^"]+)"/g)) {
    assert.ok(ids.includes(id), id);
  }
  assert.match(html, /<html lang="fr"/);
  assert.match(html, /id="contenu" tabindex="-1"/);
  assert.doesNotMatch(html, /tabindex="[1-9]/);
  assert.match(html, /Accessibilité&nbsp;: non conforme/);
});

test('Contraste des couleurs de la charte, en normal et en contraste renforcé', () => {
  const css = read('css/site.css');
  const bloc = selecteur => Object.fromEntries([...css.split(selecteur + ' {')[1].split('}')[0]
    .matchAll(/--([\w-]+): (#[0-9A-F]{3,6})\b/gi)].map(m => [m[1], m[2].length === 4 ? '#' + m[2].slice(1).replace(/./g, c => c + c) : m[2]]));
  const luminance = hex => {
    const [r, g, b] = hex.slice(1).match(/../g).map(p => {
      const v = parseInt(p, 16) / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const ratio = (a, b) => { const [l, h] = [luminance(a), luminance(b)].sort((x, y) => x - y); return (h + 0.05) / (l + 0.05); };
  const normal = bloc(':root');
  assert.equal(normal.nuit, '#14145E');
  assert.equal(normal.bleu, '#1E22AA');
  assert.equal(normal.vert, '#005C52');
  assert.equal(normal.menthe, '#D3EAE6');
  assert.equal(normal.lavande, '#DADBF5');
  for (const p of [normal, Object.assign({}, normal, bloc('html[data-contraste="fort"]'))]) {
    // Texte : 4,5:1 au moins.
    for (const [texte, fond] of [['nuit', 'blanc'], ['bleu', 'blanc'], ['vert', 'blanc'], ['gris', 'blanc'],
      ['nuit', 'menthe'], ['nuit', 'lavande'], ['gris', 'menthe'], ['gris', 'lavande'], ['bleu', 'lavande'],
      ['vert', 'menthe'], ['blanc', 'nuit'], ['blanc', 'bleu'], ['blanc', 'vert'], ['menthe', 'nuit']]) {
      assert.ok(ratio(p[texte], p[fond]) >= 4.5, texte + ' sur ' + fond);
    }
    // Contour des éléments à toucher : 3:1 au moins.
    assert.ok(ratio(p.trait, p.blanc) >= 3, 'trait');
  }
  assert.doesNotMatch(css, /#DEF772/i, 'le lime reste dans le logo');
});

test('Vie privée : aucun service extérieur, aucun cookie, stockage limité aux réglages', () => {
  assert.match(html, /http-equiv="Content-Security-Policy" content="default-src 'self'/);
  assert.match(html, /name="referrer" content="no-referrer"/);
  const code = ['index.html', 'css/site.css', 'sw.js'].concat(fs.readdirSync(path.join(root, 'js')).map(f => 'js/' + f))
    .map(f => [f, read(f)]);
  for (const [f, texte] of code) {
    // Les liens vers d'autres sites sont permis ; les fichiers chargés depuis un autre site, non.
    assert.doesNotMatch(texte, /\ssrc="https?:|<link[^>]+href="https?:|url\(["']?https?:|@import|fetch\(["']https?:/, f);
    assert.doesNotMatch(texte, /document\.cookie|sendBeacon|gtag\(|googletagmanager|google-analytics|SpeechRecognition/i, f);
    for (const [, cle] of texte.matchAll(/localStorage\.(?:getItem|setItem)\("([^"]+)"/g)) assert.match(cle, /^balise-/, f);
  }
});
