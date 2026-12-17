// « Écouter les étapes » : le téléphone lit les étapes à voix haute.
// Seules les voix installées sur l'appareil sont utilisées (localService) : le texte ne part sur aucun serveur.
// Le bouton n'apparaît que si l'appareil a une voix française. Sinon, rien ne change.
(function () {
  "use strict";
  var synthese = window.speechSynthesis;
  if (!synthese || !window.SpeechSynthesisUtterance) return;
  var page = document.getElementById("page");

  function voix() {
    return synthese.getVoices().filter(function (v) { return v.localService && /^fr/i.test(v.lang); })[0];
  }
  function libelle(b, lecture) {
    b.innerHTML = lecture ? Icone("stop") + "Arrêter la lecture" : Icone("ecouter") + "Écouter les étapes";
  }

  function preparer() {
    var zone = page.querySelector(".ecouter");
    if (!zone || !zone.hidden || !voix()) return;
    zone.innerHTML = '<button type="button" class="bouton secondaire" data-ecouter></button>';
    libelle(zone.firstChild, false);
    zone.hidden = false;
  }

  page.addEventListener("click", function (e) {
    var b = e.target.closest("[data-ecouter]");
    if (!b) return;
    if (synthese.speaking) { synthese.cancel(); libelle(b, false); return; }
    var v = voix();
    var etapes = page.querySelectorAll(".gestes li");
    // Une phrase par étape : certains navigateurs coupent les textes trop longs.
    Array.prototype.forEach.call(etapes, function (li, i) {
      var phrase = new SpeechSynthesisUtterance(li.querySelector("h3").textContent + ". " + li.querySelector(".geste > p").textContent);
      phrase.voice = v;
      phrase.lang = v.lang;
      phrase.rate = 0.9;
      if (i === etapes.length - 1) phrase.onend = function () { libelle(b, false); };
      synthese.speak(phrase);
    });
    libelle(b, true);
  });

  window.addEventListener("hashchange", function () { synthese.cancel(); preparer(); });
  if (synthese.addEventListener) synthese.addEventListener("voiceschanged", preparer);
  preparer();
})();
