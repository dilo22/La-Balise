// Scripts de La Balise
// Affiche la bonne page selon l'adresse :
//   (rien) ou #accueil   l'accueil
//   #videos              l'onglet « Les vidéos » : tous les tutos filmés
//   #se-deplacer         une rubrique : sa vidéo, puis ses étapes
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
  activerApercu(TUTOS, window.location);
  Lecteur.brancher(page);

  // Espaces insécables : « », ?, :, € et dates ne se retrouvent pas seuls à la ligne.
  function typo(html) {
    return html.replace(/« /g, "«\u00a0").replace(/ ([»?!:;€])/g, "\u00a0$1").replace(/\b(\d+) (?=[a-zéû])/g, "$1\u00a0");
  }
  function afficher(premierChargement) {
    var cle = location.hash.slice(1);
    // Le lien « Aller au contenu » ne change pas de page.
    if (cle === "contenu" && !premierChargement) return;

    if (cle === "demarches" || cle === "sante") cle = "papiers-sante";
    var resultats = document.getElementById("resultats");
    var recherche = precedente === "accueil" && !resultats.hidden &&
      Array.from(resultats.querySelectorAll("a")).some(function (a) {
        return a.hash === "#" + cle;
      });
    var origine = recherche ? "recherche" : precedente;
    var html = Vues.contenu(cle, origine);
    var tuile = Array.from(accueil.querySelectorAll(".tuile")).find(function (t) {
      return t.getAttribute("href") === "#" + cle;
    });

    var visible = accueil;
    page.innerHTML = typo(html); // remplace tout : une vidéo en cours s'arrête aussi
    Carte.activer(page);
    if (html) {
      visible = page;
    } else if (tuile) {
      visible = attente;
      attente.querySelector("h1").textContent = tuile.querySelector("strong").textContent;
    }
    [accueil, attente, page].forEach(function (s) { s.hidden = s !== visible; });

    var h1 = visible.querySelector("h1");
    document.title = h1.textContent + " · La Balise";
    document.querySelectorAll(".onglets a").forEach(function (a) {
      var ici = a.getAttribute("href") === (visible === accueil ? "#accueil" : "#" + cle);
      if (ici) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });

    // Au changement de page, le focus suit, pour le clavier et les lecteurs d'écran.
    // De retour sur une page de choix, on retrouve celui qu'on avait touché.
    if (!premierChargement) {
      // Les liens proposés en bas d'un tuto n'en font pas partie.
      var choix = Array.from(visible.querySelectorAll(".tuile, #resultats .etape, .questions .etape, .villes .commune")).find(function (a) {
        return a.getAttribute("href") === "#" + precedente;
      });
      window.scrollTo(0, 0);
      (choix || h1).focus();
    }
    precedente = visible === accueil ? "accueil" : cle;
  }

  // Déplacer le focus sans remplacer le fragment qui identifie la fiche.
  document.querySelector(".evitement").addEventListener("click", function (e) {
    e.preventDefault();
    var contenu = document.getElementById("contenu");
    contenu.focus();
    contenu.scrollIntoView();
  });

  // Carte : toucher une commune ouvre sa page. La liste des villes fait la même chose au clavier.
  page.addEventListener("click", function (e) {
    var zone = e.target.closest("[data-commune]");
    if (!zone) return;
    var cle = zone.getAttribute("data-commune");
    var mairies = /^#(commune-culture|ville-)/.test(location.hash);
    var cible = mairies ? cle.replace("aide-", "ville-") : cle;
    if (location.hash === "#" + cible) page.querySelector(".recentrer").click();
    else location.hash = cible;
  });

  window.addEventListener("hashchange", function () { afficher(false); });
  afficher(true);
})();
