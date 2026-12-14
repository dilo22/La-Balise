// Scripts de La Balise
// Affiche la bonne page selon l'adresse :
//   (rien) ou #accueil   l'accueil
//   #se-deplacer         une rubrique et ses étapes
//   #appli-mistral       un tutoriel
//   #commune-culture     « Ma ville » : le choix de la commune
//   #ville-toulon        la mairie d'une commune
//   #aide                le choix de la commune
//   #aide-toulon         les lieux d'aide d'une commune
// Les textes des tutoriels sont dans js/tutos.js, les lieux dans js/lieux.js.
(function () {
  "use strict";

  var accueil = document.getElementById("accueil");
  var attente = document.getElementById("attente");
  var page = document.getElementById("page");
  var precedente = "";

  // Espaces insécables : « », ?, :, € et dates ne se retrouvent pas seuls à la ligne.
  function typo(html) {
    return html.replace(/« /g, "«\u00a0").replace(/ ([»?!:;€])/g, "\u00a0$1").replace(/\b(\d+) (?=[a-zéû])/g, "$1\u00a0");
  }
  function lien(classe, cle, texte) {
    return '<a class="' + classe + '" href="#' + cle + '">' + texte + "</a>";
  }
  function liste(elements) {
    return "<ul>" + elements.map(function (e) { return "<li>" + e + "</li>"; }).join("") + "</ul>";
  }

  // « à Toulon », « au Pradet »
  function a(nom) {
    return ("à " + nom).replace("à Le ", "au ");
  }
  function lienOfficiel(o) {
    return '<p><a class="officiel" href="' + o.url + '">' + o.nom + " (" + o.adresse + ")</a></p>";
  }
  function listeTutos(cles, numeros) {
    var balise = numeros ? "ol" : "ul";
    return "<" + balise + ' class="parcours" role="list">' + cles.map(function (cle, i) {
      var t = TUTOS[cle];
      return '<li><a class="etape" href="#' + cle + '">' +
        (numeros ? '<span class="numero"><span class="lecteur">Étape </span>' + (i + 1) + "</span>" : "") +
        '<span class="texte"><strong>' + t.titre + "</strong>" +
        '<span class="detail">' + t.resume + "</span></span></a></li>";
    }).join("") + "</" + balise + ">";
  }

  function htmlRubrique(r) {
    return lien("retour", "accueil", "Accueil") +
      '<h1 tabindex="-1">' + r.titre + "</h1>" +
      '<p class="consigne">' + r.intro + "</p>" +
      listeTutos(r.tutos, r.parcours);
  }

  function htmlVideo(t) {
    if (!t.video) {
      return '<p class="carte sans-video"><strong>La vidéo arrive bientôt.</strong> ' +
        "Vous pouvez déjà suivre les étapes écrites.</p>";
    }
    // Rien n'est téléchargé avant que la personne lance la vidéo.
    return '<video class="video" controls playsinline preload="none" aria-label="Vidéo : ' + t.titre + '">' +
      '<source src="' + t.video.mp4 + '" type="video/mp4">' +
      '<track kind="captions" srclang="fr" label="Français" src="' + t.video.soustitres + '" default>' +
      "</video>";
  }

  function htmlTuto(cle, t) {
    var r = RUBRIQUES[t.rubrique];
    var i = r.tutos.indexOf(cle);
    var suivant = r.parcours && r.tutos[i + 1];
    var seul = r.tutos.length === 1;

    return (seul ? lien("retour", "accueil", "Accueil") : lien("retour", t.rubrique, r.retour)) +
      (r.parcours ? '<p class="position">Étape ' + (i + 1) + " sur " + r.tutos.length + "</p>" : "") +
      '<h1 tabindex="-1">' + t.titre + "</h1>" +
      htmlVideo(t) +

      '<section class="carte"><h2>À avoir avec vous</h2>' + liste(t.preparer) + "</section>" +

      '<section class="carte"><h2>Les étapes</h2><ol class="gestes" role="list">' +
      t.etapes.map(function (e, n) {
        return '<li><span class="numero">' + (n + 1) + "</span><div><h3>" + e[0] + "</h3><p>" + e[1] + "</p></div></li>";
      }).join("") + "</ol></section>" +

      '<section class="carte attention"><h2>' + t.attention.titre + "</h2>" +
      t.attention.texte.map(function (p) { return "<p>" + p + "</p>"; }).join("") + "</section>" +

      (t.autrement ? '<section class="carte"><h2>' + t.autrement.titre + "</h2>" + liste(t.autrement.liste) + "</section>" : "") +

      '<section class="carte"><h2>' + (t.officiel.titre || "Le site officiel") + "</h2>" +
      lienOfficiel(t.officiel) + (t.officiel.autre ? lienOfficiel(t.officiel.autre) : "") +
      '<p class="relu">Informations relues ' + (t.source || "sur ce site") + " le " + t.relu + ".</p></section>" +

      (suivant
        ? lien("bouton large", suivant, "Étape suivante : " + TUTOS[suivant].court.toLowerCase())
        : r.parcours || seul
          ? lien("bouton large", "accueil", "Revenir à l'accueil")
          : lien("bouton large", t.rubrique, "Voir les autres questions")) +

      (t.voir ? '<section class="voir"><h2 class="question2">Cela peut aussi vous aider</h2>' + listeTutos(t.voir) + "</section>" : "") +

      '<section class="bloque"><h2>Encore bloqué ?</h2>' +
      "<p>Venez à une Escale ou trouvez de l'aide sur La Balise.</p>" +
      lien("bouton clair", "aide", "Trouver une personne pour m'aider") + "</section>";
  }

  // prefixe : « aide- » mène aux lieux d'aide, « ville- » aux mairies.
  function choixCommune(titre, consigne, prefixe) {
    return lien("retour", "accueil", "Accueil") +
      '<h1 tabindex="-1">' + titre + "</h1>" +
      '<p class="consigne">' + consigne + "</p>" +
      '<h2 class="question2" id="ou">Où habitez-vous ?</h2>' +
      '<ul class="communes" role="list" aria-labelledby="ou">' + Object.keys(COMMUNES).map(function (cle) {
        return "<li>" + lien("commune", cle.replace("aide-", prefixe), COMMUNES[cle].nom) + "</li>";
      }).join("") + "</ul>" +
      '<h2 class="question2">Ou touchez votre ville sur la carte</h2>' + Carte.metropole();
  }

  function htmlAide() {
    return choixCommune("Une personne pour m'aider",
      "Être bloqué, ça arrive à tout le monde. Près de chez vous, quelqu'un peut vous aider gratuitement.", "aide-") +
      '<section class="carte"><h2>Votre ville n\'est pas dans la liste ?</h2>' +
      '<p><a class="officiel" href="https://www.france-services.gouv.fr">Chercher une France Services (france-services.gouv.fr)</a></p></section>';
  }

  // numero : celui du point sur la carte. Absent s'il n'y a qu'un lieu.
  function htmlLieu(l, numero) {
    var tel = l.tel.replace(/ /g, "\u00a0");
    return '<section class="carte lieu"><h2>' + (numero ? '<span class="numero"><span class="lecteur">Lieu </span>' + numero + "</span> " : "") + "<span>" + l.nom + "</span></h2>" +
      "<p>" + TYPES_LIEUX[l.type] + "</p>" +
      "<h3>Adresse</h3><p>" + l.adresse + "</p>" +
      '<p><a class="officiel" href="https://www.openstreetmap.org/?mlat=' + l.position[0] + "&amp;mlon=" + l.position[1] +
      "#map=17/" + l.position[0] + "/" + l.position[1] + '">Voir la rue sur un plan<span class="lecteur"> : ' + l.nom + "</span> (openstreetmap.org)</a></p>" +
      "<h3>Horaires</h3>" +
      (l.horaires ? liste(l.horaires) : "<p>Appelez pour les connaître.</p>") +
      '<a class="bouton large appel" href="tel:' + l.tel.replace(/ /g, "") + '" aria-label="Appeler le ' + tel + ", " + l.nom + '"><span>Appeler le <span class="tel">' + tel + "</span></span></a>" +
      (l.confirme ? "" : '<p class="relu">Appelez avant de venir : ces informations peuvent changer.</p>') +
      "</section>";
  }

  function htmlCommune(cle) {
    var c = COMMUNES[cle];
    var lieux = c.lieux.concat(c.voisin || []).map(function (l) { return LIEUX[l]; });
    function fiche(l, i) { return htmlLieu(l, i + 1); }
    return lien("retour", "aide", "Changer de ville") +
      '<h1 tabindex="-1">Être aidé ' + a(c.nom) + "</h1>" +
      Carte.commune(cle, lieux) +
      lieux.slice(0, c.lieux.length).map(fiche).join("") +
      (c.voisin ? '<h2 class="question2">Pour vos démarches, dans une ville voisine</h2>' + fiche(LIEUX[c.voisin], c.lieux.length) : "") +
      '<section class="carte"><h2>À prendre avec vous</h2>' +
      liste(["Une pièce d'identité", "Votre téléphone, chargé", "Les courriers reçus", "Vos mots de passe, sans les montrer"]) + "</section>" +
      '<section class="carte attention"><h2>Attention aux arnaques</h2>' +
      "<p>Cette aide est gratuite. Ne donnez jamais le code de votre carte bancaire, même à une personne qui vous aide.</p></section>" +
      '<section class="carte"><h2>Les ateliers gratuits</h2><p>Les Escales sont des ateliers en petit groupe. Les dates et les lieux arrivent bientôt.</p></section>' +
      '<p class="source">Adresses relues dans l\'annuaire officiel du service public le ' + LIEUX_RELU + ".</p>" +
      lien("bouton large", "accueil", "Revenir à l'accueil");
  }

  function htmlVille(cle) {
    var m = MAIRIES[cle];
    var aide = cle.replace("ville-", "aide-");
    return lien("retour", "commune-culture", "Changer de ville") +
      '<h1 tabindex="-1">Ma ville : ' + COMMUNES[aide].nom + "</h1>" +
      Carte.commune(aide, [m]) +
      htmlLieu(m, 1) +
      '<section class="carte"><h2>Le site de la ville</h2>' +
      "<p>Cherchez-y les démarches en ligne, l'école, la médiathèque et les sorties.</p>" +
      lienOfficiel({ nom: "Ouvrir le site", adresse: m.site.replace(/^https:..(www.)?/, ""), url: m.site }) + "</section>" +
      '<section class="carte attention"><h2>Avant d\'aller à la mairie</h2>' +
      "<p>Appelez pour savoir quels papiers apporter et s'il faut un rendez-vous.</p></section>" +
      '<p class="source">Adresse relue dans l\'annuaire officiel du service public le 14 décembre 2026.</p>' +
      lien("bouton large", aide, "Trouver une personne pour m'aider " + a(COMMUNES[aide].nom));
  }

  // Donne le contenu de la page demandée, ou rien si l'adresse n'est pas connue.
  function contenu(cle) {
    if (Object.hasOwn(RUBRIQUES, cle)) {
      var r = RUBRIQUES[cle];
      return r.tutos.length === 1 ? htmlTuto(r.tutos[0], TUTOS[r.tutos[0]]) : htmlRubrique(r);
    }
    if (Object.hasOwn(TUTOS, cle)) return htmlTuto(cle, TUTOS[cle]);
    if (Object.hasOwn(COMMUNES, cle)) return htmlCommune(cle);
    if (Object.hasOwn(MAIRIES, cle)) return htmlVille(cle);
    if (cle === "aide") return htmlAide();
    if (cle === "commune-culture") {
      return choixCommune("Ma ville", "Trouvez votre mairie : l'adresse, les horaires et le téléphone.", "ville-");
    }
    return "";
  }

  function afficher(premierChargement) {
    var cle = location.hash.slice(1);
    // Le lien « Aller au contenu » ne change pas de page.
    if (cle === "contenu" && !premierChargement) return;

    var html = contenu(cle);
    var tuile = Array.from(accueil.querySelectorAll(".tuile")).find(function (t) {
      return t.getAttribute("href") === "#" + cle;
    });

    var visible = accueil;
    page.innerHTML = typo(html); // remplace tout : une vidéo en cours s'arrête aussi
    if (html) {
      visible = page;
    } else if (tuile) {
      visible = attente;
      attente.querySelector("h1").textContent = tuile.querySelector("strong").textContent;
    }
    [accueil, attente, page].forEach(function (s) { s.hidden = s !== visible; });

    var h1 = visible.querySelector("h1");
    document.title = h1.textContent + " · La Balise";

    // Au changement de page, le focus suit, pour le clavier et les lecteurs d'écran.
    // De retour sur une page de choix, on retrouve celui qu'on avait touché.
    if (!premierChargement) {
      // Les liens proposés en bas d'un tuto n'en font pas partie.
      var choix = Array.from(visible.querySelectorAll(".tuile, #page > .parcours .etape, .commune")).find(function (a) {
        return a.getAttribute("href") === "#" + precedente;
      });
      window.scrollTo(0, 0);
      (choix || h1).focus();
    }
    precedente = cle;
  }

  // Carte : toucher une commune ouvre sa page. La liste des villes fait la même chose au clavier.
  page.addEventListener("click", function (e) {
    var zone = e.target.closest("[data-commune]");
    if (!zone) return;
    var cle = zone.getAttribute("data-commune");
    var mairies = /^#(commune-culture|ville-)/.test(location.hash);
    location.hash = mairies ? cle.replace("aide-", "ville-") : cle;
  });

  window.addEventListener("hashchange", function () { afficher(false); });
  afficher(true);
})();
