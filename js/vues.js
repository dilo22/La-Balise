var Vues = (function () {
  "use strict";
  // Object.hasOwn n'existe pas sur les vieux téléphones (iPhone 6, anciens Android) : on fait sans.
  function possede(objet, cle) {
    return Object.prototype.hasOwnProperty.call(objet, cle);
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
    return '<p><a class="officiel" href="' + o.url + '" target="_blank" rel="noopener">' + o.nom + " (" + o.adresse + ")" +
      '<span class="lecteur"> (nouvel onglet)</span></a></p>';
  }
  // principale : la liste d'une rubrique (pas les liens proposés en bas d'un tuto).
  function listeTutos(cles, numeros, principale) {
    var balise = numeros ? "ol" : "ul";
    return "<" + balise + ' class="parcours' + (principale ? " questions" : "") + '" role="list">' + cles.map(function (cle, i) {
      var t = TUTOS[cle];
      return '<li><a class="etape" href="#' + cle + '">' +
        (numeros ? '<span class="numero"><span class="lecteur">Étape </span>' + (i + 1) + "</span>" : "") +
        '<span class="texte"><strong>' + t.titre + "</strong>" +
        '<span class="detail">' + t.resume + "</span>" +
        (t.video ? '<span class="filme">' + dessin("lire") + "Avec vidéo</span>" : "") + "</span></a></li>";
    }).join("") + "</" + balise + ">";
  }

  // La vidéo d'abord, la liste ensuite.
  function htmlRubrique(r) {
    var filmes = r.tutos.filter(function (cle) { return TUTOS[cle].video; });
    var liste = '<p class="consigne">' + r.intro + "</p>" + listeTutos(r.tutos, r.parcours, true);
    return lien("retour", "accueil", "Accueil") +
      '<h1 tabindex="-1">' + r.titre + "</h1>" +
      (filmes.length
        ? '<div class="deux"><div class="principal">' + htmlFilm(filmes[0]) + '</div><div class="cote">' + liste + "</div></div>"
        : liste);
  }

  // L'onglet « Les vidéos », dans l'ordre des rubriques
  function htmlVideos() {
    var cles = [];
    Object.keys(RUBRIQUES).forEach(function (r) {
      RUBRIQUES[r].tutos.forEach(function (cle) { if (TUTOS[cle].video) cles.push(cle); });
    });
    var fiches = Object.keys(TUTOS).filter(function (id) {
      return TUTOS[id].filmPrevu && !TUTOS[id].video;
    });
    var titre = '<h1 tabindex="-1">Les vidéos</h1>';
    var films = cles.length ? '<div class="films">' + cles.map(htmlFilm).join("") + '</div>' : "";
    var attente = fiches.length
      ? '<p class="consigne">Ces vidéos sont en préparation. En attendant, vous pouvez lire les étapes.</p>' +
        listeTutos(fiches, false, true)
      : "";
    return titre + films + attente;
  }

  function dessin(nom) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="' +
      { lire: "M6 3v18l15-9Z", pause: "M5 3h5v18H5ZM14 3h5v18h-5Z", attente: "M6 2h12v5l-4 5 4 5v5H6v-5l4-5-4-5Z" }[nom] + '"/></svg>';
  }

  // Une vidéo avec sa question au-dessus et le lien vers les étapes écrites
  // Le site où la personne doit aller, en gros bouton sous la vidéo.
  // Il s'ouvre dans un nouvel onglet : la vidéo reste ouverte à côté.
  function htmlAller(t) {
    return [t.officiel, t.officiel.autre].filter(Boolean).map(function (o) {
      return '<a class="bouton large aller" href="' + o.url + '" target="_blank" rel="noopener"><span>' + o.nom +
        "<small>" + o.adresse + '</small></span><span class="lecteur"> (nouvel onglet)</span></a>';
    }).join("");
  }
  function htmlFilm(cle) {
    var t = TUTOS[cle];
    return '<section class="carte film"><h2>' + t.titre + "</h2>" + htmlVideo(t) + htmlAller(t) +
      '<a class="officiel" href="#' + cle + '">Lire les étapes<span class="lecteur"> : ' + t.titre + "</span></a></section>";
  }

  function htmlTuto(cle, t, origine) {
    var r = RUBRIQUES[t.rubrique];
    var i = r.tutos.indexOf(cle);
    var suivant = r.parcours && r.tutos[i + 1];
    var seul = r.tutos.length === 1;

    var retour = seul ? lien("retour", "accueil", "Accueil") : lien("retour", t.rubrique, r.retour);
    if (origine === "recherche") retour = lien("retour", "accueil", "Ma recherche");
    if (origine === "videos") retour = lien("retour", "videos", "Les vidéos");
    return retour +
      (r.parcours ? '<p class="position">Étape ' + (i + 1) + " sur " + r.tutos.length + "</p>" : "") +
      '<h1 tabindex="-1">' + t.titre + "</h1>" +

      // Sur ordinateur : la vidéo et les étapes à gauche, le reste à droite.
      // Sur téléphone : tout se suit, dans le même ordre.
      '<div class="deux"><div class="principal">' +
      (t.video ? '<div class="carte film">' + htmlVideo(t) + "</div>" : htmlVideo(t)) +

      '<section class="carte"><h2>À avoir avec vous</h2>' + liste(t.preparer) + "</section>" +

      '<section class="carte"><h2>Les étapes</h2><ol class="gestes" role="list">' +
      t.etapes.map(function (e, n) {
        return '<li><span class="numero">' + (n + 1) + "</span><div><h3>" + e[0] + "</h3><p>" + e[1] + "</p></div></li>";
      }).join("") + "</ol></section>" +
      '</div><div class="cote">' +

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
      lien("bouton clair", "aide", "Trouver une personne pour m'aider") + "</section>" +
      "</div></div>";
  }

  function villes(prefixe, active) {
    return '<ul class="communes" role="list" aria-label="Les 12 villes">' +
      Object.keys(COMMUNES).map(function (cle) {
        var nom = COMMUNES[cle].nom;
        return "<li>" + (cle === active ? '<span class="commune" aria-current="page">' + nom + "</span>" :
          lien("commune", cle.replace("aide-", prefixe), nom)) + "</li>";
      }).join("") + "</ul>";
  }

  function choixCommune(titre, consigne, prefixe, apres) {
    return lien("retour", "accueil", "Accueil") +
      '<h1 tabindex="-1">' + titre + "</h1>" +
      '<p class="consigne">' + consigne + "</p>" +
      '<div class="deux villes"><div><h2 class="question2">Choisissez une ville</h2>' +
      villes(prefixe) + "</div>" +
      '<div><h2 class="question2">Ou touchez la carte</h2>' + Carte.metropole() + "</div></div>" + (apres || "");
  }

  function plan(cle, lieux, prefixe) {
    return '<div class="deux avec-plan"><div class="cote">' +
      '<details class="changer"><summary>Changer de ville</summary>' + villes(prefixe, cle) + '</details>' +
      Carte.commune(cle, lieux) + '</div><div class="principal">';
  }

  function htmlAide() {
    return choixCommune("Une personne pour m'aider",
      "Être bloqué, ça arrive à tout le monde. Près de chez vous, quelqu'un peut vous aider gratuitement.", "aide-",
      '<section class="carte"><h2>Votre ville n\'est pas dans la liste ?</h2>' +
      '<p><a class="officiel" href="https://www.france-services.gouv.fr">Chercher une France Services (france-services.gouv.fr)</a></p></section>');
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
    return lien("retour", "aide", "Toutes les villes") +
      '<h1 tabindex="-1">Être aidé ' + a(c.nom) + "</h1>" +
      plan(cle, lieux, "aide-") +
      lieux.slice(0, c.lieux.length).map(fiche).join("") +
      (c.voisin ? '<h2 class="question2">Pour vos démarches, dans une ville voisine</h2>' + fiche(LIEUX[c.voisin], c.lieux.length) : "") +
      '<section class="carte"><h2>À prendre avec vous</h2>' +
      liste(["Une pièce d'identité", "Votre téléphone, chargé", "Les courriers reçus", "Vos mots de passe, sans les montrer"]) + "</section>" +
      '<section class="carte attention"><h2>Attention aux arnaques</h2>' +
      "<p>Cette aide est gratuite. Ne donnez jamais le code de votre carte bancaire, même à une personne qui vous aide.</p></section>" +
      '<section class="carte"><h2>Les ateliers gratuits</h2><p>Les Escales sont des ateliers en petit groupe. Les dates et les lieux arrivent bientôt.</p></section>' +
      '<p class="source">Adresses relues dans l\'annuaire officiel du service public le ' + LIEUX_RELU + ".</p>" +
      lien("bouton large", "accueil", "Revenir à l'accueil") +
      "</div></div>";
  }

  function htmlVille(cle) {
    var m = MAIRIES[cle];
    var aide = cle.replace("ville-", "aide-");
    return lien("retour", "commune-culture", "Toutes les villes") +
      '<h1 tabindex="-1">Ma ville : ' + COMMUNES[aide].nom + "</h1>" +
      plan(aide, [m], "ville-") +
      htmlLieu(m, 1) +
      '<section class="carte"><h2>Le site de la ville</h2>' +
      "<p>Cherchez-y les démarches en ligne, l'école, la médiathèque et les sorties.</p>" +
      lienOfficiel({ nom: "Ouvrir le site", adresse: m.site.replace(/^https:..(www.)?/, ""), url: m.site }) + "</section>" +
      '<section class="carte attention"><h2>Avant d\'aller à la mairie</h2>' +
      "<p>Appelez pour savoir quels papiers apporter et s'il faut un rendez-vous.</p></section>" +
      '<p class="source">Adresse relue dans l\'annuaire officiel du service public le 14 décembre 2026.</p>' +
      lien("bouton large", aide, "Trouver une personne pour m'aider " + a(COMMUNES[aide].nom)) +
      "</div></div>";
  }

  // Donne le contenu de la page demandée, ou rien si l'adresse n'est pas connue.
  function contenu(cle, origine) {
    if (possede(RUBRIQUES, cle)) {
      var r = RUBRIQUES[cle];
      return r.tutos.length === 1 ? htmlTuto(r.tutos[0], TUTOS[r.tutos[0]], origine) : htmlRubrique(r);
    }
    if (possede(TUTOS, cle)) return htmlTuto(cle, TUTOS[cle], origine);
    if (possede(COMMUNES, cle)) return htmlCommune(cle);
    if (possede(MAIRIES, cle)) return htmlVille(cle);
    if (cle === "videos") return htmlVideos();
    if (cle === "aide") return htmlAide();
    if (cle === "commune-culture") {
      return choixCommune("Ma ville", "Trouvez votre mairie : l'adresse, les horaires et le téléphone.", "ville-");
    }
    return "";
  }

  return { contenu: contenu };
})();
