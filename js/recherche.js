// Recherche de La Balise. Tout se passe sur le téléphone : rien n'est envoyé.
// Comprend les accents, les majuscules, les mots courants et une petite faute de frappe.
// Les mots de chaque tuto sont dans data/tutos.js (« mots »).
var Recherche = (function () {
  "use strict";

  // Mots trop courants pour aider à choisir.
  var VIDES = (" a ai au aux avec avoir c ca ce cette comment d dans de des du elle en est et etre faire fait faut il j je l la le les " +
    "leur lui m ma me mes mon n ne nous on ou par pas pour puis qu que quel quelle quelles quels qui quoi s sa se ses son " +
    "sur t ta te tes ton un une va veux voudrais vous votre vos y ").split(" ");

  function decouper(texte) {
    return texte.toLowerCase().replace(/œ/g, "oe").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .split(/[^a-z0-9]+/).filter(function (m) { return m && VIDES.indexOf(m) < 0; });
  }

  // ville : la fiche ne sort que si la personne a écrit le nom de cette ville.
  function fiche(cle, titre, resume, mots, ville) {
    return { cle: cle, titre: titre, resume: resume, mots: decouper(titre + " " + mots), ville: ville && decouper(ville) };
  }

  var fiches = Object.keys(TUTOS).map(function (cle) {
    var t = TUTOS[cle];
    return fiche(cle, t.titre, t.resume, t.mots);
  });
  fiches.push(
    fiche("aide", "Une personne pour m'aider", "Près de chez vous, gratuit", "aide france services ccas conseiller numerique accompagnement bloque perdu humain"),
    fiche("commune-culture", "Ma ville", "Votre mairie : adresse, horaires, téléphone", "mairie commune municipal acte naissance ecole election")
  );
  Object.keys(COMMUNES).forEach(function (cle) {
    var nom = COMMUNES[cle].nom;
    fiches.push(
      fiche(cle, "Être aidé : " + nom, "Les lieux où une personne vous aide", "aide france services ccas", nom),
      fiche(cle.replace("aide-", "ville-"), "Mairie : " + nom, "Adresse, horaires, téléphone", "ville commune", nom)
    );
  });

  // Une lettre fausse, oubliée, en trop, ou deux lettres inversées.
  function presque(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    var i = 0, j = 0;
    while (i < a.length && a[i] === b[i]) i++;
    while (j < Math.min(a.length, b.length) - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
    var x = a.slice(i, a.length - j), y = b.slice(i, b.length - j);
    return (x.length <= 1 && y.length <= 1) || (x.length === 2 && x === y[1] + y[0]);
  }

  function note(mot, cible) {
    if (mot === cible) return 4;
    if (cible.indexOf(mot) === 0) return 3;                       // « medec » : médecin
    if (cible.length >= 4 && mot.indexOf(cible) === 0 && mot.length - cible.length < 3) return 3; // « tickets »
    if (mot.length >= 5 && cible.length >= 5 && presque(mot, cible)) return 1;
    return 0;
  }

  // Donne les fiches trouvées, ou rien si la personne n'a pas encore écrit un mot utile.
  function trouver(texte) {
    var mots = decouper(texte);
    if (mots.join("").length < 2) return null;

    var notes = fiches.map(function (f) {
      var total = 0, reconnus = 0;
      if (f.ville && !mots.some(function (mot) { return f.ville.some(function (v) { return note(mot, v); }); })) {
        return { fiche: f, total: 0, reconnus: 0 };
      }
      mots.forEach(function (mot) {
        var n = Math.max.apply(null, f.mots.map(function (cible) { return note(mot, cible); }));
        if (n) reconnus++;
        total += n;
      });
      return { fiche: f, total: total, reconnus: reconnus };
    });
    // On garde les fiches qui reconnaissent le plus de mots.
    var meilleur = Math.max.apply(null, notes.map(function (n) { return n.reconnus; }));
    if (!meilleur) return [];
    var gardees = notes.filter(function (n) { return n.reconnus === meilleur; });
    // Une faute de frappe ne compte que si rien ne correspond mieux.
    var haut = Math.max.apply(null, gardees.map(function (n) { return n.total; }));
    return gardees.filter(function (n) { return n.total >= haut - meilleur; })
      .sort(function (a, b) { return b.total - a.total; })
      .slice(0, 6).map(function (n) { return n.fiche; });
  }

  return { trouver: trouver };
})();
