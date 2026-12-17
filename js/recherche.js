// Barre « Chercher » de l'accueil.
// Tout se passe sur le téléphone : aucun mot tapé n'est envoyé ni gardé.
// Elle cherche dans les tutos (data/tutos.js, dont les « mots »), les lieux d'aide
// et les mairies (data/lieux.js). Elle accepte les fautes de frappe et les mots sans accent.
var Recherche = (function () {
  "use strict";

  // Mots trop courants pour aider à trouver
  var VIDES = {};
  ("le la les l de des du d un une mon ma mes ton ta tes son sa ses je j me m moi tu il elle on nous vous " +
   "comment faire fait pour a au aux et ou en sur avec dans par est c ce cet cette ca qu que qui quoi quel quelle " +
   "quels quelles y ne n pas plus veux voudrais peux dois besoin avoir trouver savoir prendre aller utiliser mettre svp sil plait bonjour").split(" ")
    .forEach(function (m) { VIDES[m] = true; });

  function normaliser(texte) {
    return String(texte).toLowerCase().replace(/œ/g, "oe").replace(/æ/g, "ae")
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ").trim();
  }
  function decouper(texte) {
    return normaliser(texte).split(" ").filter(function (m) { return m.length >= 2 && !VIDES[m]; });
  }
  function sansDoublons(liste) {
    return liste.filter(function (m, i) { return liste.indexOf(m) === i; });
  }
  function typo(texte) {
    return texte.replace(/« /g, "« ").replace(/ ([»?!:;])/g, " $1");
  }

  // Écart entre deux mots (nombre de lettres à changer), arrêté dès qu'il dépasse « max »
  function ecart(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var avant = [];
    for (var j = 0; j <= b.length; j++) avant.push(j);
    for (var i = 1; i <= a.length; i++) {
      var ligne = [i], plusPetit = i;
      for (j = 1; j <= b.length; j++) {
        var v = Math.min(avant[j] + 1, ligne[j - 1] + 1, avant[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        ligne.push(v);
        if (v < plusPetit) plusPetit = v;
      }
      if (plusPetit > max) return max + 1;
      avant = ligne;
    }
    return avant[b.length];
  }

  // Ressemblance entre un mot tapé et un mot connu : 1 pareil, 0 rien à voir
  function ressemblance(tape, connu) {
    if (tape === connu) return 1;
    if (tape.length >= 3 && connu.indexOf(tape) === 0) return 0.85;           // début du mot : « medec »
    if (tape.length >= 4 && tape.indexOf(connu) === 0 && connu.length >= 4) return 0.75; // pluriel : « medecins »
    if (tape.length >= 4) {
      var max = tape.length >= 7 ? 2 : 1;                                     // fautes : « amelie », « doctolibe »
      if (ecart(tape, connu, max) <= max) return 0.6;
    }
    return 0;
  }

  // ---------- Ce qu'on peut trouver ----------
  // Chaque fiche : où elle mène, son titre, une ligne d'explication, et ses mots
  // rangés par importance (3,5 : titre, 3 : mots ajoutés, 2 : résumé, 1 : reste du texte).
  // « nom » : pour une ville, il faut que le nom de la ville soit tapé.
  var FICHES = [];

  Object.keys(TUTOS).forEach(function (cle) {
    var t = TUTOS[cle];
    var texte = [].concat(t.preparer, t.etapes.map(function (e) { return e.join(" "); }),
      t.attention.titre, t.attention.texte, t.autrement ? [t.autrement.titre].concat(t.autrement.liste) : []).join(" ");
    FICHES.push({
      cle: cle, titre: t.titre, detail: t.resume,
      poids: [[3.5, decouper(t.titre)], [3, decouper(t.mots || "")], [2, decouper(t.resume)], [1, decouper(texte)]]
    });
  });

  // Les démarches sans tutoriel (impôts, retraite…) mènent vers une personne qui peut aider.
  FICHES.push({
    cle: "aide", titre: "Trouver de l'aide près de chez moi", detail: "France Services, CCAS, mairie : gratuit, même pour les impôts ou la retraite",
    poids: [[3, decouper("aide aider personne quelqu'un bloqué accompagnement conseiller médiateur numérique France Services CCAS " +
      "social assistante sociale Escale atelier mairie ville commune impôts impots retraite carte grise logement papiers démarche")]]
  });
  FICHES.push({
    cle: "tutoriels", titre: "Tous les tutoriels", detail: "Les tutoriels, rangés par besoin",
    poids: [[3, decouper("vidéo vidéos film regarder tuto tutos tutoriel tutoriels liste tout")]]
  });

  // Une fiche par commune : il faut taper le nom de la ville (« toulon », « mairie hyères »).
  Object.keys(COMMUNES).forEach(function (cle) {
    var nom = COMMUNES[cle].nom;
    var noms = decouper(nom).filter(function (m) { return m.length >= 4; });
    FICHES.push({
      cle: cle, titre: "Être aidé " + ("à " + nom).replace("à Le ", "au "), detail: "Mairie, France Services, CCAS : adresses et téléphones",
      nom: noms, poids: [[3, noms], [1, decouper("aide aider personne mairie ville commune France Services CCAS bloqué")]]
    });
  });

  FICHES.forEach(function (f) {
    f.poids.forEach(function (p) { p[1] = sansDoublons(p[1]); });
  });

  // ---------- Chercher ----------
  function chercher(texte, catalogue) {
    var tapes = sansDoublons(decouper(texte));
    if (!tapes.length) return [];
    var trouves = [];
    FICHES.forEach(function (f) {
      if (catalogue && !TUTOS[f.cle]) return;
      var score = 0, touches = 0, villeTrouvee = !f.nom;
      tapes.forEach(function (tape) {
        var meilleur = 0;
        f.poids.forEach(function (p) {
          p[1].forEach(function (connu) {
            var v = p[0] * ressemblance(tape, connu);
            if (v > meilleur) meilleur = v;
          });
        });
        if (meilleur > 0) { score += meilleur; touches++; }
        if (f.nom && f.nom.some(function (n) { return ressemblance(tape, n) > 0; })) villeTrouvee = true;
      });
      // Il faut retrouver au moins la moitié des mots tapés
      if (villeTrouvee && touches >= Math.max(1, Math.ceil(tapes.length / 2)) && score >= 1) {
        trouves.push({ fiche: f, touches: touches, score: score });
      }
    });
    // Si des réponses contiennent tous les mots tapés, on ne garde qu'elles
    var tous = trouves.filter(function (t) { return t.touches === tapes.length; });
    if (tous.length) trouves = tous;
    // Un mot cité en passant dans le texte ne passe pas devant une vraie réponse
    var meilleur = Math.max.apply(null, trouves.map(function (t) { return t.score; }).concat(0));
    if (meilleur >= 3) trouves = trouves.filter(function (t) { return t.score >= 1.5; });
    trouves.sort(function (a, b) { return b.touches - a.touches || b.score - a.score; });
    return trouves.slice(0, catalogue ? trouves.length : 8).map(function (t) { return t.fiche; });
  }

  return { trouver: chercher, normaliser: normaliser, typo: typo };
})();

(function () {
  "use strict";
  if (!document.getElementById) return;
  var typo = Recherche.typo;
  var normaliser = Recherche.normaliser;
  var chercher = Recherche.trouver;
  var formulaire = document.getElementById("recherche");
  var champ = document.getElementById("mots");
  var zone = document.getElementById("resultats");
  var annonce = document.getElementById("annonce");
  if (!formulaire || !champ || !zone) return;
  // ---------- Afficher ----------
  function element(nom, classe, texte) {
    var e = document.createElement(nom);
    if (classe) e.className = classe;
    if (texte) e.textContent = typo(texte);
    return e;
  }

  function effacer() {
    clearTimeout(attente);
    clearTimeout(attenteAnnonce);
    annonce.textContent = "";
    champ.value = "";
    zone.hidden = true;
    zone.textContent = "";
    champ.focus();
  }

  // Renvoie la phrase à annoncer aux lecteurs d'écran.
  // Le texte tapé n'est affiché qu'avec textContent : il ne peut pas devenir du code.
  function afficher(texte) {
    var mots = texte.trim();
    zone.textContent = "";
    zone.setAttribute("aria-label", "Résultats de la recherche");
    if (normaliser(mots).length < 2) {
      zone.hidden = true;
      return "";
    }
    var fiches = chercher(mots);
    var phrase;

    if (fiches.length) {
      phrase = fiches.length === 1 ? "Une réponse" : fiches.length + " réponses";
      zone.appendChild(element("h2", "titre-groupe", phrase));
      var liste = element("ul", "questions");
      fiches.forEach(function (f) {
        if (TUTOS[f.cle]) {
          liste.insertAdjacentHTML("beforeend", Vues.question(f.cle));
          return;
        }
        var li = document.createElement("li");
        var a = element("a", "question");
        a.href = "#" + f.cle;
        var bloc = element("span", "texte");
        bloc.appendChild(element("strong", "", f.titre));
        bloc.appendChild(element("span", "detail", f.detail));
        a.appendChild(bloc);
        a.insertAdjacentHTML("beforeend", Icone("droite"));
        li.appendChild(a);
        liste.appendChild(li);
      });
      zone.appendChild(liste);
    } else {
      phrase = "Nous n'avons pas trouvé de tutoriel pour « " + mots + " »";
      var carte = element("div", "carte aucun");
      carte.appendChild(element("h2", "", phrase + "."));
      carte.appendChild(element("p", "", "Essayez avec un autre mot, par exemple « bus », « CAF » ou « médecin »."));
      carte.appendChild(element("p", "", "Une personne peut aussi vous aider, gratuitement. " +
        "Dans une France Services, on vous aide pour toutes vos démarches."));
      var aide = element("a", "bouton", "Trouver une personne pour m'aider");
      aide.href = "#aide";
      carte.appendChild(aide);
      zone.appendChild(carte);
    }
    var bouton = element("button", "bouton secondaire effacer", "Effacer la recherche");
    bouton.type = "button";
    bouton.addEventListener("click", effacer);
    zone.appendChild(bouton);

    zone.hidden = false;
    return phrase + ".";
  }

  // Les réponses changent pendant qu'on écrit. L'annonce attend la fin de la frappe.
  var attente, attenteAnnonce;
  champ.addEventListener("input", function () {
    clearTimeout(attente);
    clearTimeout(attenteAnnonce);
    attente = setTimeout(function () {
      var phrase = afficher(champ.value);
      attenteAnnonce = setTimeout(function () { if (annonce) annonce.textContent = phrase; }, 900);
    }, 250);
  });

  // « Chercher » : le clavier se ferme et on arrive sur les réponses
  formulaire.addEventListener("submit", function (e) {
    e.preventDefault();
    clearTimeout(attente);
    clearTimeout(attenteAnnonce);
    var phrase = afficher(champ.value);
    if (!phrase) {
      annonce.textContent = "Écrivez au moins deux lettres.";
      champ.focus();
      if (champ.reportValidity) {
        champ.setCustomValidity(annonce.textContent);
        champ.reportValidity();
        champ.setCustomValidity("");
      }
      return;
    }
    if (annonce) annonce.textContent = "";
    zone.setAttribute("aria-label", phrase);
    champ.blur();
    zone.focus();
    zone.scrollIntoView({ block: "start" });
  });

  formulaire.hidden = false;
})();
