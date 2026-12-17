// Navigation de La Balise : affiche la bonne page selon l'adresse, sans recharger.
//   (rien) ou #accueil   l'accueil
//   #se-deplacer         une rubrique (RUBRIQUES de data/tutos.js)
//   #horaires-mistral    un tutoriel (TUTOS de data/tutos.js)
//   #tutoriels           tous les tutoriels
//   #aide, #aide-toulon  être aidé, et les lieux d'une commune (data/lieux.js)
//   #a-propos, #confidentialite, #accessibilite, #hors-ligne : pages écrites dans index.html
// Les anciennes adresses du site mènent à la page qui les remplace.
(function () {
  "use strict";
  var ANCIENNES = { "papiers-sante": "tutoriels", "videos": "tutoriels", "acheter-proteger": "arnaques", "demarches": "aides", "commune-culture": "aide" };
  var accueil = document.getElementById("accueil");
  var page = document.getElementById("page");
  var resultats = document.getElementById("resultats");
  var precedente = "";
  var depuisMenu = false;

  function dessins(racine) {
    racine.querySelectorAll("[data-icone]").forEach(function (e) {
      if (!e.querySelector(".ic")) e.insertAdjacentHTML("afterbegin", Icone(e.getAttribute("data-icone")));
    });
  }
  dessins(document);
  // Le dossier publié contient déjà ces listes. Les créer aussi en développement.
  var selection = document.getElementById("selection");
  var besoins = document.getElementById("besoins");
  if (!selection.children.length) selection.innerHTML = Vues.selection();
  if (!besoins.children.length) besoins.innerHTML = Vues.besoins();
  Lecteur.brancher(page);

  // Espaces insécables : « », ?, :, € et les nombres ne se retrouvent pas seuls à la ligne.
  function typo(html) {
    return html.replace(/« /g, "« ").replace(/ ([»?!:;€])/g, " $1").replace(/\b(\d+) (?=[a-zéû])/g, "$1 ");
  }

  // On retrouve les filtres en revenant d'une fiche, sans les envoyer ni les enregistrer.
  var filtres = { mots: "", theme: "", video: false };
  function brancherCatalogue() {
    var form = document.getElementById("filtres");
    var mots = document.getElementById("filtre-mots");
    var theme = document.getElementById("filtre-theme");
    var video = document.getElementById("filtre-video");
    var liste = document.getElementById("liste-tutos");
    var compteur = document.getElementById("compteur");
    function filtrer() {
      filtres = { mots: mots.value, theme: theme.value, video: video.checked };
      var cles = Recherche.normaliser(mots.value).length < 2 ? Vues.ordreCatalogue() :
        Recherche.trouver(mots.value, true).map(function (f) { return f.cle; });
      cles = cles.filter(function (cle) {
        return (!theme.value || TUTOS[cle].rubrique === theme.value) && (!video.checked || TUTOS[cle].video);
      });
      compteur.textContent = cles.length ? cles.length + (cles.length > 1 ? " tutoriels" : " tutoriel") :
        "Aucun tutoriel trouvé. Essayez un autre mot ou effacez les filtres.";
      liste.innerHTML = Vues.catalogue(cles);
    }
    mots.value = filtres.mots;
    theme.value = filtres.theme;
    video.checked = filtres.video;
    if (mots.value || theme.value || video.checked) filtrer();
    mots.addEventListener("input", filtrer);
    theme.addEventListener("change", filtrer);
    video.addEventListener("change", filtrer);
    form.addEventListener("reset", function (e) {
      e.preventDefault();
      mots.value = theme.value = "";
      video.checked = false;
      filtrer();
      mots.focus();
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      filtrer();
      (liste.querySelector("a") || mots).focus();
    });
  }

  function afficher(premierChargement) {
    var cle = location.hash.slice(1);
    // Le lien « Aller au contenu » ne change pas de page.
    if (cle === "contenu" && !premierChargement) return;
    var nouvelle = Object.prototype.hasOwnProperty.call(ANCIENNES, cle) ? ANCIENNES[cle] : cle.replace(/^ville-/, "aide-");
    if (nouvelle !== cle) { location.replace("#" + nouvelle); return; }

    var estAccueil = !cle || cle === "accueil" || cle === "contenu";
    // On revient d'une réponse de la recherche : le lien de retour y ramène.
    var depuisRecherche = precedente === "accueil" && !resultats.hidden &&
      Array.prototype.some.call(resultats.querySelectorAll("a"), function (a) {
        return a.getAttribute("href") === "#" + cle;
      });
    var html = estAccueil ? "" : Vues.contenu(cle, depuisRecherche ? "recherche" : precedente) || Vues.introuvable();

    page.innerHTML = typo(html); // remplace tout : une vidéo en cours s'arrête aussi
    dessins(page);
    accueil.hidden = !estAccueil;
    page.hidden = estAccueil;
    if (cle === "tutoriels") brancherCatalogue();
    if (!estAccueil) {
      Carte.activer(page);
      Lecteur.chargerTexte(page);
    }

    var visible = estAccueil ? accueil : page;
    var h1 = visible.querySelector("h1");
    document.title = h1.textContent + " · La Balise";
    var courant = estAccueil ? "accueil" : /^aide-/.test(cle) ? "aide" :
      TUTOS[cle] || RUBRIQUES[cle] ? "tutoriels" : cle;
    document.querySelectorAll(".menu a").forEach(function (a) {
      if (a.getAttribute("href") === "#" + courant) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });

    // Au changement de page, le focus suit, pour le clavier et les lecteurs d'écran.
    // De retour sur une liste, on retrouve le choix qu'on avait touché.
    if (!premierChargement) {
      var choix = Array.prototype.find.call(visible.querySelectorAll(".vedette, .besoin, .question, a.commune, #resultats a"), function (a) {
        return a.getAttribute("href") === "#" + precedente;
      });
      window.scrollTo(0, 0);
      if (choix && !depuisMenu) choix.focus();
      else h1.focus({ preventScroll: true });
    }
    depuisMenu = false;
    precedente = estAccueil ? "accueil" : cle;
  }

  // Le menu ouvre le début de la page. Seul un retour retrouve le choix précédent.
  function ouvrirDepuisMenu(e) {
    var lien = e.target.closest("a");
    if (!lien || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    depuisMenu = true;
    if (lien.hash === "#accueil" && !resultats.hidden) resultats.querySelector(".effacer").click();
    if (lien.hash === location.hash) {
      e.preventDefault();
      afficher(false);
    }
  }
  document.querySelector(".entete").addEventListener("click", ouvrirDepuisMenu);
  document.querySelector(".pied .marque").addEventListener("click", ouvrirDepuisMenu);

  // « Ça a marché ? » : un mot d'encouragement ou une solution. Rien n'est gardé ni envoyé.
  var REPONSES = {
    oui: "<p><strong>Bravo&nbsp;!</strong> Vous avez fait cette démarche vous-même. La prochaine fois, vous saurez comment faire.</p>",
    non: "<p>Ce n'est pas de votre faute&nbsp;: ces démarches sont parfois compliquées.</p>" +
      "<p>Relisez l'étape où vous bloquez, ou regardez la vidéo en vitesse lente. Une personne peut aussi vous aider, gratuitement.</p>" +
      '<a class="bouton" href="#aide">' + Icone("lieu") + "Trouver une personne pour m'aider</a>"
  };

  // Efface les réglages et les vidéos gardées. Les pages du site restent, pour la lecture sans Internet.
  function effacer() {
    var etat = document.getElementById("etat-effacer");
    try {
      Object.keys(localStorage).forEach(function (k) { if (k.indexOf("balise-") === 0) localStorage.removeItem(k); });
    } catch (e) { /* stockage indisponible : rien à effacer */ }
    if (window.Reglages) Reglages.reinitialiser();
    function fini() { etat.textContent = "C'est fait. Vos réglages et les vidéos gardées sont effacés de cet appareil."; }
    if (!window.caches) { fini(); return; }
    caches.keys().then(function (noms) {
      return Promise.all(noms.filter(function (n) { return /^balise:.*films$/.test(n); }).map(function (n) { return caches.delete(n); }));
    }).then(fini, fini);
  }

  page.addEventListener("click", function (e) {
    var cible = e.target.closest("[data-cible], [data-commune], [data-reussite], [data-imprimer], #effacer-donnees");
    if (!cible) return;
    if (cible.hasAttribute("data-cible")) {
      var titre = document.getElementById(cible.getAttribute("data-cible"));
      titre.focus({ preventScroll: true });
      titre.scrollIntoView({ block: "start" });
    } else if (cible.hasAttribute("data-commune")) {
      // Carte : toucher une commune ouvre sa page. La liste des communes fait la même chose au clavier.
      var cle = cible.getAttribute("data-commune");
      var recentrer = page.querySelector(".recentrer");
      if (location.hash === "#" + cle && recentrer) recentrer.click();
      else location.hash = cle;
    } else if (cible.hasAttribute("data-reussite")) {
      page.querySelector(".reussi .reponse").innerHTML = typo(REPONSES[cible.getAttribute("data-reussite")]);
    } else if (cible.hasAttribute("data-imprimer")) {
      window.print();
    } else {
      effacer();
    }
  });

  // Déplacer le focus sans changer l'adresse de la page.
  document.querySelector(".evitement").addEventListener("click", function (e) {
    e.preventDefault();
    var contenu = document.getElementById("contenu");
    contenu.focus();
    contenu.scrollIntoView();
  });

  window.addEventListener("hashchange", function () { afficher(false); });
  afficher(true);
})();
