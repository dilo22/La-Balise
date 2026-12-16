// Scripts de La Balise
// Affiche la bonne page selon l'adresse :
//   (rien) ou #accueil   l'accueil
//   #se-deplacer         une rubrique et ses étapes
//   #appli-mistral       un tutoriel
//   #commune-culture     « Ma ville » : le choix de la commune
//   #ville-toulon        la mairie d'une commune
//   #aide                le choix de la commune
//   #aide-toulon         les lieux d'aide d'une commune
// Les textes des tutoriels sont dans data/tutos.js, les lieux dans data/lieux.js.
(function () {
  "use strict";

  var accueil = document.getElementById("accueil");
  var attente = document.getElementById("attente");
  var page = document.getElementById("page");
  var precedente = "";
  var origine = "";   // dernière rubrique ouverte, ou « recherche »

  var champ = document.getElementById("mot");
  var reponses = document.getElementById("reponses");
  var annonce = document.getElementById("annonce-recherche");
  var tuiles = accueil.querySelector(".tuiles");

  // Espaces insécables : « », ?, :, € et dates ne se retrouvent pas seuls à la ligne.
  function typo(html) {
    return html.replace(/« /g, "«\u00a0").replace(/ ([»?!:;€])/g, "\u00a0$1").replace(/\b(\d+) (?=[a-zéû])/g, "$1\u00a0");
  }
  // Les réponses prennent la place des tuiles. Champ vide : les tuiles reviennent.
  // Ce que la personne écrit n'est ni affiché, ni gardé, ni envoyé.
  function chercher() {
    var trouves = Recherche.trouver(champ.value);
    tuiles.hidden = !!trouves;
    reponses.hidden = !trouves;
    reponses.innerHTML = trouves
      ? typo(Vues.reponses(trouves)) + '<button type="button" class="bouton large clair" id="effacer">Revenir aux dessins</button>'
      : "";
    annonce.textContent = trouves ? reponses.querySelector("h2").textContent : "";
  }
  function effacer() {
    champ.value = "";
    chercher();
  }

  champ.addEventListener("input", chercher);
  document.getElementById("chercher").addEventListener("submit", function (e) {
    e.preventDefault();
    chercher();
    // Le clavier du téléphone se ferme et laisse voir les réponses.
    if (reponses.hidden) champ.focus();
    else reponses.querySelector("h2").focus();
  });
  reponses.addEventListener("click", function (e) {
    if (e.target.id === "effacer") {
      effacer();
      accueil.querySelector("h1").focus();
      window.scrollTo(0, 0);
    } else if (e.target.className === "exemple") {
      champ.value = e.target.textContent;
      chercher();
      reponses.querySelector("h2").focus();
    }
  });
  document.querySelector(".marque").addEventListener("click", effacer);

  function afficher(premierChargement) {
    var cle = location.hash.slice(1);
    // Le lien « Aller au contenu » ne change pas de page.
    if (cle === "contenu" && !premierChargement) return;

    if (cle === "papiers-sante") cle = "demarches"; // ancienne adresse
    if (Vues.existe(RUBRIQUES, cle)) origine = cle;
    else if (!precedente || precedente === "accueil") origine = champ.value ? "recherche" : "";

    var html = Vues.contenu(cle, origine);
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
      var choix = Array.from(visible.querySelectorAll(".tuile, #page > .parcours .etape, #reponses .etape, .commune")).find(function (a) {
        return a.offsetParent && a.getAttribute("href") === "#" + precedente;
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
