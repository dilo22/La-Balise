// Construit le HTML de chaque page à partir de data/tutos.js et data/lieux.js.
// Les textes viennent des fichiers de données : ils sont quand même échappés avant l'affichage.
// Vues.contenu("aide") donne la page, ou "" si l'adresse n'existe pas.
var Vues = (function () {
  "use strict";
  var PAGES_FIXES = ["a-propos", "confidentialite", "accessibilite", "hors-ligne"];

  // Object.hasOwn n'existe pas sur les vieux téléphones : on fait sans.
  function possede(objet, cle) { return Object.prototype.hasOwnProperty.call(objet, cle); }
  function esc(texte) {
    return String(texte).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function liste(elements, classe) {
    return "<ul" + (classe ? ' class="' + classe + '"' : "") + ">" +
      elements.map(function (e) { return "<li>" + esc(e) + "</li>"; }).join("") + "</ul>";
  }
  function retour(cle, texte) {
    return '<a class="retour" href="#' + cle + '">' + Icone("gauche") + "<span>" + texte + "</span></a>";
  }
  // Les liens du bas de page : à portée du pouce, pour ne jamais rester bloqué au fond d'une page.
  function bas(liens) {
    return '<div class="bas">' + liens.map(function (l) {
      return '<a class="bouton secondaire" href="#' + l[0] + '">' + Icone(l[2] || "gauche") + l[1] + "</a>";
    }).join("") + "</div>";
  }
  // « 56 secondes », « 1 minute et 7 secondes »
  function duree(s) {
    var m = Math.floor(s / 60), r = s % 60, mots = [];
    if (m) mots.push(m + (m > 1 ? " minutes" : " minute"));
    if (r) mots.push(r + (r > 1 ? " secondes" : " seconde"));
    return mots.join(" et ");
  }
  // Poids en mégaoctets, comme le téléphone l'affiche : « 4,7 Mo »
  function poids(octets) { return (octets / 1e6).toFixed(1).replace(".", ",") + " Mo"; }
  function a(nom) { return ("à " + nom).replace("à Le ", "au "); } // « à Toulon », « au Pradet »

  // ---------- Liens vers l'extérieur : toujours annoncés avant le clic ----------
  function boutonExterne(o) {
    return '<a class="bouton externe" href="' + esc(o.url) + '" target="_blank" rel="noopener noreferrer">' +
      '<span class="texte">' + esc(o.nom) + "<small>" + esc(o.adresse) + "</small></span>" + Icone("externe") +
      '<span class="lecteur"> (site externe, nouvel onglet)</span></a>';
  }
  function lienExterne(texte, adresse, url) {
    return '<a class="lien-externe" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' +
      texte + " <small>(" + esc(adresse) + ")</small>" + Icone("externe") +
      '<span class="lecteur"> (site externe, nouvel onglet)</span></a>';
  }
  function sortie() {
    return '<p class="sortie">' + Icone("info") + "<span>Vous allez quitter La Balise. Le site s'ouvre dans un nouvel onglet. " +
      "Pour revenir ici, fermez-le ou touchez « Retour ».</span></p>";
  }

  function bloque() {
    return '<section class="bloque" aria-labelledby="titre-bloque">' +
      '<h2 id="titre-bloque">Encore bloqué&nbsp;?</h2>' +
      "<p>Venez à une Escale ou trouvez de l'aide sur La Balise.</p>" +
      '<a class="bouton blanc" href="#aide">' + Icone("lieu") + "Trouver une personne pour m'aider</a></section>";
  }

  // ---------- Accueil, rubriques, liste des tutoriels ----------

  // Les besoins de l'accueil. Une rubrique d'une seule fiche ouvre directement la fiche.
  function besoins() {
    return Object.keys(RUBRIQUES).map(function (cle) {
      var r = RUBRIQUES[cle];
      var cible = r.tutos.length === 1 ? r.tutos[0] : cle;
      return '<li><a class="besoin" href="#' + cible + '"><span class="bulle">' + Icone(r.icone) + "</span>" +
        '<span class="texte"><strong>' + esc(r.titre) + '</strong><span class="detail">' + esc(r.detail) + "</span></span>" +
        Icone("droite") + "</a></li>";
    }).join("");
  }

  function question(cle) {
    var t = TUTOS[cle];
    var reperes = (t.video ? "<span>" + Icone("lire") + "Avec vidéo</span>" : "") + "<span>" + t.etapes.length + " étapes</span>";
    return '<li><a class="question" href="#' + cle + '"><span class="texte"><strong>' + esc(t.titre) + "</strong>" +
      '<span class="detail">' + esc(t.resume) + '</span><span class="reperes">' + reperes + "</span></span>" +
      Icone("droite") + "</a></li>";
  }

  function htmlRubrique(cle) {
    var r = RUBRIQUES[cle];
    return retour("accueil", "Accueil") +
      '<p class="surtitre">Je veux…</p><h1 tabindex="-1">' + esc(r.titre) + "</h1>" +
      '<p class="consigne">Choisissez votre question. Vous pouvez commencer par celle que vous voulez.</p>' +
      '<ul class="questions">' + r.tutos.map(question).join("") + "</ul>" +
      bloque() + bas([["accueil", "Revenir à l'accueil", "accueil"]]);
  }

  function htmlTutoriels() {
    var cles = Object.keys(TUTOS);
    var filmes = cles.filter(function (c) { return TUTOS[c].video; }).length;
    return retour("accueil", "Accueil") + '<h1 tabindex="-1">Tous les tutoriels</h1>' +
      '<p class="consigne">' + cles.length + " tutoriels, rangés par besoin. " + filmes + " ont une vidéo.</p>" +
      Object.keys(RUBRIQUES).map(function (cle) {
        var r = RUBRIQUES[cle];
        return '<section class="groupe" aria-labelledby="g-' + cle + '"><h2 id="g-' + cle + '" class="titre-groupe">' +
          '<span class="bulle">' + Icone(r.icone) + "</span>" + esc(r.titre) + "</h2>" +
          '<ul class="questions">' + r.tutos.map(question).join("") + "</ul></section>";
      }).join("") + bloque();
  }

  // ---------- Un tutoriel ----------

  function etapes(cle, t) {
    return '<ol class="gestes">' + t.etapes.map(function (e, n) {
      var image = t.captures && t.captures[n];
      return '<li><span class="numero" aria-hidden="true">' + (n + 1) + '</span><div class="geste">' +
        '<h3><span class="lecteur">Étape ' + (n + 1) + " : </span>" + esc(e[0]) + "</h3><p>" + esc(e[1]) + "</p>" +
        (image ? '<figure class="capture"><img src="assets/captures/' + cle + "-" + (n + 1) + '.jpg" width="400" height="424" ' +
          'loading="lazy" decoding="async" alt="' + esc(image) + '"><figcaption>Image tirée de la vidéo</figcaption></figure>' : "") +
        "</div></li>";
    }).join("") + "</ol>";
  }

  function htmlTuto(cle, origine) {
    var t = TUTOS[cle];
    var r = RUBRIQUES[t.rubrique];
    var seul = r.tutos.length === 1;
    var haut = origine === "recherche" ? retour("accueil", "Ma recherche")
      : origine === "tutoriels" ? retour("tutoriels", "Tous les tutoriels")
      : seul ? retour("accueil", "Accueil") : retour(t.rubrique, esc(r.titre));
    var reperes = (t.video ? "<li>" + Icone("lire") + "Vidéo de " + duree(t.video.duree) + "</li>" : "") +
      "<li>" + Icone("liste") + t.etapes.length + " étapes</li>" +
      "<li>" + Icone("valide") + "Vérifié le " + esc(t.relu) + "</li>";
    var o = t.officiel;

    return haut + '<p class="surtitre">' + esc(r.titre) + "</p>" +
      '<h1 tabindex="-1">' + esc(t.titre) + "</h1>" +
      '<p class="objectif">' + esc(t.resume) + "</p>" +
      '<ul class="reperes-fiche">' + reperes + "</ul>" +

      // Sur téléphone, tout se suit. Sur grand écran : vidéo, site officiel et étapes à gauche, le reste à droite.
      '<div class="colonnes"><div class="principal">' +
      (t.video ? Lecteur.html(cle, t) : "") +

      '<section class="carte" aria-labelledby="titre-preparer"><h2 id="titre-preparer">Avant de commencer, préparez</h2>' +
      liste(t.preparer, "coches") + "</section>" +

      // Juste avant les étapes : l'étape 1 y renvoie (« dans « Le site officiel » »).
      // Ce titre est cité dans les étapes et montré dans les vidéos : ne pas le changer.
      '<section class="carte officiel" aria-labelledby="titre-officiel"><h2 id="titre-officiel">' + esc(o.titre || "Le site officiel") + "</h2>" +
      boutonExterne(o) + (o.autre ? boutonExterne(o.autre) : "") + sortie() +
      '<p class="relu">Informations relues ' + esc(t.source || "sur ce site") + " le " + esc(t.relu) + ".</p></section>" +

      '<section class="carte etapes" aria-labelledby="titre-etapes"><h2 id="titre-etapes">Les étapes</h2>' +
      '<div class="ecouter" hidden></div>' + etapes(cle, t) + "</section>" +
      '</div><div class="cote">' +

      '<section class="carte attention" aria-labelledby="titre-attention"><h2 id="titre-attention">' + Icone("attention") + esc(t.attention.titre) + "</h2>" +
      t.attention.texte.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</section>" +

      (t.autrement ? '<section class="carte" aria-labelledby="titre-autrement"><h2 id="titre-autrement">' + esc(t.autrement.titre) + "</h2>" +
        liste(t.autrement.liste) + "</section>" : "") +

      '<section class="carte reussi" aria-labelledby="titre-reussi"><h2 id="titre-reussi">Ça a marché&nbsp;?</h2>' +
      '<div class="deux-boutons"><button type="button" class="bouton secondaire" data-reussite="oui">' + Icone("valide") + "Oui, j'ai réussi</button>" +
      '<button type="button" class="bouton secondaire" data-reussite="non">Non, je bloque encore</button></div>' +
      '<div class="reponse" role="status"></div>' +
      '<p class="petit">Votre réponse reste sur cet écran. Elle n\'est envoyée à personne.</p></section>' +

      '<section class="carte garder" aria-labelledby="titre-garder"><h2 id="titre-garder">Garder cette fiche</h2>' +
      (t.video ? '<div class="garder-video" data-garder="' + cle + '" data-poids="' + poids(t.video.octets) + '"></div>' +
        '<p><a class="lien-fichier" href="' + esc(t.video.mp4) + '" download>' + Icone("telecharger") +
        "Télécharger le fichier vidéo (" + poids(t.video.octets) + ")</a></p>" : "") +
      '<p class="etat" data-etat-hors-ligne></p>' +
      '<button class="bouton secondaire" type="button" data-imprimer>' + Icone("imprimer") + "Imprimer la fiche</button></section>" +

      bloque() + "</div></div>" +

      (t.voir ? '<section class="voir" aria-labelledby="titre-voir"><h2 id="titre-voir">Cela peut aussi vous aider</h2>' +
        '<ul class="questions">' + t.voir.map(question).join("") + "</ul></section>" : "") +

      bas((seul ? [] : [[t.rubrique, "Revenir à : " + esc(r.titre)]]).concat([["accueil", "Revenir à l'accueil", "accueil"]]));
  }

  // ---------- Être aidé ----------

  function communes(active) {
    return '<ul class="communes">' + Object.keys(COMMUNES).map(function (cle) {
      var nom = COMMUNES[cle].nom;
      return "<li>" + (cle === active ? '<span class="commune" aria-current="page">' + nom + "</span>"
        : '<a class="commune" href="#' + cle + '">' + nom + "</a>") + "</li>";
    }).join("") + "</ul>";
  }

  function htmlAide() {
    return retour("accueil", "Accueil") +
      '<h1 tabindex="-1">Trouver de l\'aide près de chez moi</h1>' +
      '<p class="consigne">Être bloqué, ça arrive à tout le monde. Près de chez vous, des personnes vous aident gratuitement.</p>' +
      '<section aria-labelledby="titre-communes"><h2 id="titre-communes">Choisissez votre commune</h2>' + communes() + "</section>" +
      '<section aria-labelledby="titre-qui"><h2 id="titre-qui">Qui peut vous aider&nbsp;?</h2><ul class="types">' +
      ["france-services", "ccas", "mairie"].map(function (type) {
        return '<li class="carte"><h3>' + esc(TYPES_LIEUX[type].nom) + "</h3><p>" + esc(TYPES_LIEUX[type].texte) + "</p></li>";
      }).join("") + "</ul></section>" +
      '<section class="carte" aria-labelledby="titre-escales"><h2 id="titre-escales">Les Escales, des ateliers gratuits</h2>' +
      "<p>Les Escales sont des ateliers en petit groupe pour apprendre à utiliser son téléphone ou son ordinateur, sans jugement. Les dates et les lieux seront annoncés ici.</p></section>" +
      '<section aria-labelledby="titre-carte"><h2 id="titre-carte">Ou touchez votre commune sur la carte</h2>' +
      '<p class="petit">La carte donne les mêmes informations que la liste ci-dessus.</p>' + Carte.metropole() + "</section>" +
      '<section class="carte" aria-labelledby="titre-ailleurs"><h2 id="titre-ailleurs">Vous habitez hors de la métropole&nbsp;?</h2>' +
      "<p>Il existe des France Services partout en France.</p>" +
      lienExterne("Chercher une France Services", "france-services.gouv.fr", "https://www.france-services.gouv.fr") + sortie() + "</section>" +
      bas([["accueil", "Revenir à l'accueil", "accueil"]]);
  }

  // numero : celui du repère sur la carte. niveau : 2 ou 3, selon la place dans la page.
  function htmlLieu(l, numero, niveau) {
    var tel = l.tel.replace(/ /g, " ");
    var h = "h" + niveau;
    return '<article class="carte lieu"><p class="type">' + Icone(l.type === "mairie" ? "accueil" : "aide") + esc(TYPES_LIEUX[l.type].nom) + "</p>" +
      "<" + h + '><span class="numero"><span class="lecteur">Repère </span>' + numero + '<span class="lecteur"> sur la carte : </span></span>' +
      esc(l.nom) + "</" + h + ">" +
      "<p>" + esc(TYPES_LIEUX[l.type].texte) + "</p>" +
      '<dl class="infos"><dt>Adresse</dt><dd>' + esc(l.adresse) + "</dd>" +
      "<dt>Horaires</dt><dd>" + (l.horaires ? liste(l.horaires) : "Appelez pour les connaître.") + "</dd></dl>" +
      '<a class="bouton appel" href="tel:' + l.tel.replace(/ /g, "") + '">' + Icone("telephone") +
      '<span>Appeler le <span class="tel">' + tel + '</span><span class="lecteur">, ' + esc(l.nom) + "</span></span></a>" +
      '<p class="liens-lieu">' + lienExterne("Voir l'adresse sur un plan" + '<span class="lecteur"> : ' + esc(l.nom) + "</span>", "openstreetmap.org",
        "https://www.openstreetmap.org/?mlat=" + l.position[0] + "&mlon=" + l.position[1] + "#map=17/" + l.position[0] + "/" + l.position[1]) +
      (l.site ? lienExterne("Ouvrir le site de la ville", l.site.replace(/^https:..(www\.)?/, ""), l.site) : "") + "</p>" +
      "</article>";
  }

  function htmlCommune(cle) {
    var c = COMMUNES[cle];
    var mairie = MAIRIES[cle.replace("aide-", "ville-")];
    var ici = c.lieux.map(function (l) { return LIEUX[l]; }).concat(mairie ? [mairie] : []);
    var voisin = c.voisin ? LIEUX[c.voisin] : null;
    var tous = ici.concat(voisin ? [voisin] : []);
    return retour("aide", "Toutes les communes") +
      '<h1 tabindex="-1">Être aidé ' + a(c.nom) + "</h1>" +
      '<p class="consigne">C\'est gratuit. Appelez avant de vous déplacer&nbsp;: les horaires peuvent changer.</p>' +
      '<div class="colonnes avec-plan"><div class="principal">' +
      '<h2 class="titre-groupe">' + ici.length + " lieux " + a(c.nom) + "</h2>" +
      ici.map(function (l, i) { return htmlLieu(l, i + 1, 3); }).join("") +
      (voisin ? '<h2 class="titre-groupe">La France Services la plus proche</h2>' +
        "<p>Il n'y a pas de France Services " + a(c.nom) + ". La plus proche est celle-ci.</p>" + htmlLieu(voisin, tous.length, 3) : "") +
      '<section class="carte" aria-labelledby="titre-prendre"><h2 id="titre-prendre">À prendre avec vous</h2>' +
      liste(["Une pièce d'identité", "Votre téléphone, chargé", "Les courriers reçus",
        "De quoi accéder à vos comptes. Ne communiquez jamais vos mots de passe."], "coches") + "</section>" +
      '<section class="carte attention" aria-labelledby="titre-arnaques"><h2 id="titre-arnaques">' + Icone("attention") + "Attention aux arnaques</h2>" +
      "<p>Cette aide est gratuite. Ne donnez jamais le code de votre carte bancaire, même à une personne qui vous aide.</p></section>" +
      '<p class="relu">Adresses relues dans l\'annuaire officiel du service public le ' + esc(LIEUX_RELU) + ".</p>" +
      '</div><div class="cote">' +
      '<section aria-labelledby="titre-plan"><h2 id="titre-plan">Sur la carte</h2>' + Carte.commune(cle, tous) + "</section>" +
      '<details class="changer"><summary>Changer de commune</summary>' + communes(cle) + "</details>" +
      "</div></div>" +
      bas([["aide", "Toutes les communes"], ["accueil", "Revenir à l'accueil", "accueil"]]);
  }

  // ---------- Pages d'information et page introuvable ----------

  // Leur texte est dans index.html, dans les balises <template id="modele-…">.
  function modele(nom) {
    var m = typeof document !== "undefined" && document.getElementById && document.getElementById("modele-" + nom);
    return m ? retour("accueil", "Accueil") + m.innerHTML + bas([["accueil", "Revenir à l'accueil", "accueil"]]) : "";
  }

  function introuvable() {
    return '<h1 tabindex="-1">Nous n\'avons pas trouvé cette page</h1>' +
      '<p class="consigne">Le lien est peut-être ancien ou incomplet. Ce n\'est pas grave&nbsp;: repartez de l\'accueil, ou choisissez ci-dessous.</p>' +
      '<div class="bas">' +
      '<a class="bouton" href="#accueil">' + Icone("accueil") + "Revenir à l'accueil</a>" +
      '<a class="bouton secondaire" href="#tutoriels">' + Icone("liste") + "Voir tous les tutoriels</a>" +
      '<a class="bouton secondaire" href="#aide">' + Icone("aide") + "Trouver une personne pour m'aider</a></div>";
  }

  // origine : la page d'où l'on vient (« recherche », « tutoriels »…), pour le lien de retour.
  function contenu(cle, origine) {
    if (possede(RUBRIQUES, cle)) {
      var r = RUBRIQUES[cle];
      return r.tutos.length === 1 ? htmlTuto(r.tutos[0], origine) : htmlRubrique(cle);
    }
    if (possede(TUTOS, cle)) return htmlTuto(cle, origine);
    if (possede(COMMUNES, cle)) return htmlCommune(cle);
    if (cle === "tutoriels") return htmlTutoriels();
    if (cle === "aide") return htmlAide();
    if (PAGES_FIXES.indexOf(cle) >= 0) return modele(cle);
    return "";
  }

  return { contenu: contenu, besoins: besoins, introuvable: introuvable, duree: duree, poids: poids };
})();
