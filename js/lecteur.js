// Les fichiers privés sont disponibles uniquement lors d'un aperçu local explicite.
function activerApercu(tutos, adresse) {
  if (!/^(localhost|127\.0\.0\.1|\[::1\])$/.test(adresse.hostname) ||
      !/(^|[?&])apercu=local(&|$)/.test(adresse.search)) return;
  Object.keys(tutos).forEach(function (id) {
    var t = tutos[id];
    if (!t.filmPrevu || t.video) return;
    var base = "medias-prives/" + id;
    t.video = { mp4: base + ".mp4", webm: base + ".webm",
      affiche: base + ".jpg", soustitres: base + ".vtt" };
  });
}

var Lecteur = (function () {
  "use strict";
  var vitesses = [["0.75", "Lente"], ["1", "Normale"], ["1.5", "Rapide"]];
  var vitesse = "1";
  try {
    var choix = localStorage.getItem("balise-vitesse");
    if (vitesses.some(function (v) { return v[0] === choix; })) vitesse = choix;
  } catch (e) { /* navigation sans stockage */ }

  function commandes() {
    return '<div class="vitesse" role="group" aria-label="Vitesse de lecture"><span>Vitesse</span>' +
      vitesses.map(function (v) {
        return '<button type="button" data-vitesse="' + v[0] + '" aria-pressed="' +
          (vitesse === v[0]) + '">' + v[1] + '</button>';
      }).join("") + '</div>';
  }

  function brancher(page) {
    function regler(video) {
      video.defaultPlaybackRate = video.playbackRate = Number(vitesse);
    }
    function erreur(zone) {
      zone.querySelector(".etat-video").textContent =
        "Lecture impossible. Téléchargez le fichier ou lisez les étapes écrites.";
    }
    page.addEventListener("click", function (e) {
      var zone = e.target.closest(".lecteur-video");
      if (!zone) return;
      var choix = e.target.closest("[data-vitesse]");
      if (choix) {
        vitesse = choix.getAttribute("data-vitesse");
        try { localStorage.setItem("balise-vitesse", vitesse); } catch (ex) {}
        page.querySelectorAll("[data-vitesse]").forEach(function (b) {
          b.setAttribute("aria-pressed", b.getAttribute("data-vitesse") === vitesse);
        });
        page.querySelectorAll("video").forEach(regler);
      } else if (e.target.closest(".lancer")) {
        var video = zone.querySelector("video");
        if (!video.paused) { video.pause(); return; }
        regler(video);
        var lecture = video.play();
        if (lecture && lecture.catch) lecture.catch(function (ex) {
          if (ex.name !== "AbortError") erreur(zone);
        });
      }
    });
    function suivre(e) {
      var v = e.target;
      var zone = v.closest(".lecteur-video");
      if (!zone) return;
      if (v.tagName === "SOURCE") {
        if (v === zone.querySelector("video source:last-of-type")) erreur(zone);
        return;
      }
      if (v.tagName !== "VIDEO") return;
      var bouton = zone.querySelector(".lancer");
      if (e.type === "error") { erreur(zone); return; }
      if (e.type === "play") {
        regler(v);
        page.querySelectorAll("video").forEach(function (autre) {
          if (autre !== v && !autre.paused) autre.pause();
        });
        zone.querySelector(".etat-video").textContent = "";
        bouton.textContent = "Mettre en pause";
      } else {
        bouton.textContent = v.ended ? "Revoir la vidéo" : "Continuer la vidéo";
      }
    }
    ["play", "pause", "ended", "error"].forEach(function (nom) {
      page.addEventListener(nom, suivre, true);
    });
  }
  return { commandes: commandes, brancher: brancher };
})();

function htmlVideo(t) {
  var f = t.video;
  if (!f) return '<p class="carte sans-video">Vous pouvez suivre les étapes écrites ci-dessous.</p>';
  var titre = t.titre.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  return '<div class="lecteur-video" role="group" aria-label="' + titre + '">' +
    '<video class="video" controls playsinline preload="none" aria-label="Vidéo : ' + titre + '"' +
    (f.affiche ? ' poster="' + f.affiche + '"' : '') + '>' +
    '<source src="' + f.mp4 + '" type="video/mp4">' +
    (f.webm ? '<source src="' + f.webm + '" type="video/webm">' : '') +
    '<track kind="captions" srclang="fr" label="Français" src="' + f.soustitres + '" default>' +
    '</video><button class="bouton lancer" type="button">Regarder la vidéo</button>' +
    '<div class="etat-video" role="status"></div>' + Lecteur.commandes() +
    '<div class="telechargements"><a download href="' + f.mp4 + '">Télécharger la vidéo (MP4)<span class="lecteur"> — ' + titre + '</span></a>' +
    '<a download href="' + f.soustitres + '">Télécharger les sous-titres (VTT)<span class="lecteur"> — ' + titre + '</span></a></div></div>';
}
