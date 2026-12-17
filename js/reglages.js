// Chargé avant le premier rendu pour éviter un changement de thème au démarrage.
// Seules les préférences connues sont conservées dans le navigateur.
var Reglages = (function () {
  "use strict";

  var racine = document.documentElement;
  var CHOIX = {
    taille: ["100", "125", "150", "200"],
    espacement: ["normal", "large"],
    police: ["normale", "dys"],
    contraste: ["normal", "fort"],
    theme: ["nuit", "clair"],
    liens: ["normal", "soulignes"],
    mouvement: ["normal", "reduit"]
  };
  // La première valeur est l'affichage normal, sauf si le téléphone demande déjà plus de contraste.
  var NORMAL = {};
  Object.keys(CHOIX).forEach(function (nom) { NORMAL[nom] = CHOIX[nom][0]; });
  if (window.matchMedia && window.matchMedia("(prefers-contrast: more)").matches) NORMAL.contraste = "fort";

  var reglages = {};
  try {
    // Réglages de l'ancienne version du site, qui n'existent plus.
    localStorage.removeItem("balise-lecture");
    localStorage.removeItem("balise-couleurs");
  } catch (e) { /* stockage bloqué */ }
  Object.keys(CHOIX).forEach(function (nom) {
    var valeur = null;
    try { valeur = localStorage.getItem("balise-" + nom); } catch (e) { /* stockage bloqué */ }
    reglages[nom] = CHOIX[nom].indexOf(valeur) >= 0 ? valeur : NORMAL[nom];
  });

  function appliquer() {
    Object.keys(reglages).forEach(function (nom) { racine.setAttribute("data-" + nom, reglages[nom]); });
  }
  function changer(nom, valeur) {
    reglages[nom] = valeur;
    try {
      if (valeur === NORMAL[nom]) localStorage.removeItem("balise-" + nom);
      else localStorage.setItem("balise-" + nom, valeur);
    } catch (e) { /* le réglage vaut alors pour cette visite seulement */ }
  }
  var rafraichir = appliquer;

  appliquer();

  document.addEventListener("DOMContentLoaded", function () {
    var bouton = document.getElementById("ouvrir-reglages");
    var panneau = document.getElementById("reglages");
    var annonce = document.getElementById("etat-reglages");
    var modal = typeof panneau.showModal === "function";

    rafraichir = function () {
      appliquer();
      panneau.querySelectorAll("input").forEach(function (champ) {
        champ.checked = champ.value === reglages[champ.name];
      });
    };

    function fermer() {
      if (modal && panneau.open) panneau.close();
      panneau.hidden = true;
      bouton.setAttribute("aria-expanded", "false");
      bouton.focus();
    }

    bouton.hidden = false;
    bouton.addEventListener("click", function () {
      if (!panneau.hidden) { fermer(); return; }
      panneau.hidden = false;
      panneau.scrollTop = 0;
      if (modal) panneau.showModal();
      else panneau.setAttribute("role", "region");
      bouton.setAttribute("aria-expanded", "true");
      document.getElementById("reglages-titre").focus();
    });
    document.getElementById("fermer-reglages").addEventListener("click", fermer);
    document.getElementById("terminer-reglages").addEventListener("click", fermer);
    panneau.addEventListener("cancel", function (e) { e.preventDefault(); fermer(); });
    panneau.addEventListener("keydown", function (e) {
      if (!modal && e.key === "Escape") fermer();
    });
    panneau.addEventListener("click", function (e) {
      if (e.target !== panneau) return;
      var r = panneau.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) fermer();
    });
    window.addEventListener("hashchange", function () { if (!panneau.hidden) fermer(); });
    panneau.addEventListener("change", function (e) {
      var champ = e.target;
      if (!CHOIX[champ.name]) return;
      var avant = champ.getBoundingClientRect().top;
      changer(champ.name, champ.checked ? champ.value : CHOIX[champ.name][0]);
      annonce.textContent = "";
      rafraichir();
      panneau.scrollTop += champ.getBoundingClientRect().top - avant;
    });
    document.getElementById("bouton-normal").addEventListener("click", function () {
      reinitialiser();
      annonce.textContent = "Réglages réinitialisés.";
    });
    rafraichir();
  });

  function reinitialiser() {
    Object.keys(NORMAL).forEach(function (nom) { changer(nom, NORMAL[nom]); });
    rafraichir();
  }

  return { reinitialiser: reinitialiser };
})();
