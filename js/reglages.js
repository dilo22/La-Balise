// Réglages d'affichage de La Balise
// Chargé dans <head> : les réglages s'appliquent avant l'affichage de la page.
// Ils restent sur l'appareil (localStorage, clés « balise-... »). Rien n'est envoyé.
(function () {
  "use strict";

  var racine = document.documentElement;
  var CHOIX = {
    taille: ["100", "125", "150", "200"],
    lecture: ["normale", "espacee", "dys"],
    couleurs: ["normales", "rouge-vert", "bleu-jaune"],
    contraste: ["normal", "fort"]
  };
  // La première valeur est l'affichage normal, sauf si le téléphone
  // demande déjà un contraste renforcé.
  var NORMAL = { taille: "100", lecture: "normale", couleurs: "normales", contraste: "normal" };
  if (window.matchMedia("(prefers-contrast: more)").matches) NORMAL.contraste = "fort";

  var reglages = {};
  Object.keys(CHOIX).forEach(function (nom) {
    var valeur = null;
    try { valeur = localStorage.getItem("balise-" + nom); } catch (e) { /* stockage bloqué */ }
    reglages[nom] = CHOIX[nom].indexOf(valeur) >= 0 ? valeur : NORMAL[nom];
  });

  function appliquer() {
    Object.keys(reglages).forEach(function (nom) {
      racine.setAttribute("data-" + nom, reglages[nom]);
    });
  }

  function changer(nom, valeur) {
    reglages[nom] = valeur;
    try {
      if (valeur === NORMAL[nom]) localStorage.removeItem("balise-" + nom);
      else localStorage.setItem("balise-" + nom, valeur);
    } catch (e) { /* le réglage vaut alors pour cette visite seulement */ }
  }

  appliquer();

  document.addEventListener("DOMContentLoaded", function () {
    var bouton = document.getElementById("ouvrir-reglages");
    var panneau = document.getElementById("reglages");
    var retour = document.getElementById("affichage-normal");
    var annonce = document.getElementById("annonce");

    function rafraichir() {
      appliquer();
      var modifie = false;
      Object.keys(reglages).forEach(function (nom) {
        if (reglages[nom] !== NORMAL[nom]) modifie = true;
        panneau.querySelectorAll('[name="' + nom + '"]').forEach(function (champ) {
          champ.checked = champ.value === reglages[nom];
        });
      });
      retour.hidden = !modifie;
    }

    function ouvrir(oui) {
      panneau.hidden = !oui;
      bouton.setAttribute("aria-expanded", String(oui));
      if (oui) document.getElementById("reglages-titre").focus();
      else bouton.focus();
    }

    bouton.hidden = false;
    bouton.addEventListener("click", function () { ouvrir(panneau.hidden); });
    document.getElementById("fermer-reglages").addEventListener("click", function () { ouvrir(false); });
    panneau.addEventListener("keydown", function (e) { if (e.key === "Escape") ouvrir(false); });

    panneau.addEventListener("change", function (e) {
      var champ = e.target;
      var valeur = champ.type === "checkbox" && !champ.checked ? "normal" : champ.value;
      var avant = champ.getBoundingClientRect().top;
      changer(champ.name, valeur);
      annonce.textContent = "";
      rafraichir();
      // Le choix touché reste au même endroit de l'écran, même si le texte grandit.
      window.scrollBy(0, champ.getBoundingClientRect().top - avant);
    });

    document.getElementById("bouton-normal").addEventListener("click", function () {
      Object.keys(NORMAL).forEach(function (nom) { changer(nom, NORMAL[nom]); });
      rafraichir();
      ouvrir(false);
      annonce.textContent = "L'affichage est redevenu normal.";
    });

    rafraichir();
  });
})();
