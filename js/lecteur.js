// Lecteur vidéo de La Balise : la vidéo du navigateur, avec de grands boutons explicites dessous.
// Rien ne se lance tout seul et rien n'est téléchargé avant « Lire la vidéo » (preload="none").
// Les commandes du navigateur restent là : volume, barre de temps, plein écran natif.
// La vitesse choisie reste sur l'appareil (localStorage « balise-vitesse »).
var Lecteur = (function () {
  "use strict";
  var VITESSES = [["0.75", "Lente"], ["1", "Normale"], ["1.5", "Rapide"]];
  var vitesse = "1";
  try {
    var memoire = localStorage.getItem("balise-vitesse");
    if (VITESSES.some(function (v) { return v[0] === memoire; })) vitesse = memoire;
  } catch (e) { /* navigation sans stockage : vitesse normale */ }

  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function bouton(action, icone, texte) {
    return '<button type="button" class="commande" data-action="' + action + '">' +
      Icone(icone) + "<span>" + texte + "</span></button>";
  }

  function html(cle, t) {
    var f = t.video;
    return '<section class="carte video" aria-labelledby="titre-video"><h2 id="titre-video">La vidéo</h2>' +
      '<div class="lecteur-video">' +
      '<div class="ecran"><video class="video" playsinline preload="none" poster="assets/photos/' + esc(t.photo || t.rubrique) + '.webp" aria-label="Vidéo : ' + esc(t.titre) + '">' +
      '<source src="' + esc(f.mp4) + '" type="video/mp4">' +
      (f.webm ? '<source src="' + esc(f.webm) + '" type="video/webm">' : "") +
      '<track kind="captions" srclang="fr" label="Français" src="' + esc(f.soustitres) + '" default>' +
      "<p>Votre navigateur ne peut pas lire cette vidéo. Les étapes écrites, plus bas, disent la même chose.</p></video>" +
      '<button type="button" data-action="lire" class="demarrer"><span>' + Icone("lire") + "Lire la vidéo</span></button></div>" +
      '<div class="commandes" role="group" aria-label="Commandes de la vidéo">' +
      bouton("reculer", "reculer", "Reculer de 10 secondes") +
      bouton("sous-titres", "soustitres", "Masquer les sous-titres") +
      bouton("son", "son", "Couper le son") +
      bouton("plein-ecran", "pleinEcran", "Plein écran") + "</div>" +
      '<div class="vitesse" role="group" aria-labelledby="vitesse-' + cle + '"><span id="vitesse-' + cle + '">Vitesse&nbsp;:</span>' +
      VITESSES.map(function (v) {
        return '<button type="button" data-vitesse="' + v[0] + '" aria-pressed="' + (vitesse === v[0]) + '">' + Icone("coche") + v[1] + "</button>";
      }).join("") + "</div>" +
      '<p class="etat-video" role="status"></p></div>' +
      '<details class="transcription"><summary>Lire le texte de la vidéo</summary>' +
      '<div class="texte-video" data-vtt="' + esc(f.soustitres) + '"><p>Chargement du texte…</p></div></details></section>';
  }

  function brancher(page) {
    function etiquette(b, icone, texte) { b.innerHTML = Icone(icone) + "<span>" + texte + "</span>"; }
    function regler(video) { video.defaultPlaybackRate = video.playbackRate = Number(vitesse); }
    function etat(zone, texte) { zone.querySelector(".etat-video").textContent = texte; }
    function erreur(zone) {
      etat(zone, "La vidéo ne peut pas être lue. Vérifiez votre connexion, ou suivez les étapes écrites plus bas.");
    }

    page.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      var zone = b && b.closest(".lecteur-video");
      if (!zone) return;
      var video = zone.querySelector("video");
      var choix = b.getAttribute("data-vitesse");
      if (choix) {
        vitesse = choix;
        try { localStorage.setItem("balise-vitesse", vitesse); } catch (ex) { /* réglage pour cette visite */ }
        zone.querySelectorAll("[data-vitesse]").forEach(function (v) {
          v.setAttribute("aria-pressed", String(v.getAttribute("data-vitesse") === vitesse));
        });
        regler(video);
        return;
      }
      var action = b.getAttribute("data-action");
      if (action === "lire") {
        if (!video.paused && !video.ended) { video.pause(); return; }
        // Le même bouton passe sous le film pour ne pas masquer les sous-titres.
        if (!video.controls) {
          video.controls = true;
          b.className = "commande principale";
          var commandes = zone.querySelector(".commandes");
          commandes.insertBefore(b, commandes.firstChild);
          b.focus({ preventScroll: true });
        }
        regler(video);
        var lecture = video.play();
        if (lecture && lecture.catch) lecture.catch(function (ex) { if (ex.name !== "AbortError") erreur(zone); });
      } else if (action === "reculer") {
        video.currentTime = Math.max(0, video.currentTime - 10);
      } else if (action === "sous-titres") {
        var piste = video.textTracks && video.textTracks[0];
        if (!piste) return;
        var visibles = piste.mode === "showing";
        piste.mode = visibles ? "hidden" : "showing";
        etiquette(b, "soustitres", visibles ? "Afficher les sous-titres" : "Masquer les sous-titres");
      } else if (action === "son") {
        video.muted = !video.muted;
      } else if (action === "plein-ecran") {
        var ouvrir = video.requestFullscreen || video.webkitRequestFullscreen;
        if (ouvrir) {
          var demande = ouvrir.call(video);
          if (demande && demande.catch) demande.catch(function () {});
        } else if (video.webkitEnterFullscreen) {
          video.webkitEnterFullscreen(); // iPhone
        }
      }
    });

    function suivre(e) {
      var v = e.target;
      var zone = v.closest && v.closest(".lecteur-video");
      if (!zone) return;
      if (v.tagName === "SOURCE") {
        if (v === zone.querySelector("video source:last-of-type")) erreur(zone);
        return;
      }
      if (v.tagName !== "VIDEO") return;
      var lire = zone.querySelector('[data-action="lire"]');
      var son = zone.querySelector('[data-action="son"]');
      if (e.type === "error") erreur(zone);
      else if (e.type === "volumechange") etiquette(son, v.muted ? "muet" : "son", v.muted ? "Remettre le son" : "Couper le son");
      else if (e.type === "play") {
        regler(v);
        etat(zone, "");
        etiquette(lire, "pause", "Mettre en pause");
      } else if (e.type === "ended") {
        etiquette(lire, "lire", "Revoir la vidéo");
        etat(zone, "La vidéo est finie. Vous pouvez suivre les étapes écrites, à votre rythme.");
      } else if (e.type === "pause") {
        etiquette(lire, "lire", "Continuer la vidéo");
      }
    }
    ["play", "pause", "ended", "error", "volumechange"].forEach(function (nom) {
      page.addEventListener(nom, suivre, true);
    });
  }

  // Le texte de la vidéo, tiré des sous-titres : sans les horaires, un paragraphe par étape.
  function texte(vtt) {
    var blocs = [], courant = [];
    vtt.replace(/\r/g, "").split("\n").forEach(function (ligne) {
      ligne = ligne.trim();
      if (!ligne || /^WEBVTT/.test(ligne) || /-->/.test(ligne) || /^\d+$/.test(ligne)) return;
      ligne = ligne.replace(/<[^>]+>/g, "");
      if (/^((É|E)tape \d+\.|Encore bloqué)/.test(ligne) && courant.length) {
        blocs.push(courant.join(" "));
        courant = [];
      }
      courant.push(ligne);
    });
    if (courant.length) blocs.push(courant.join(" "));
    return blocs;
  }

  function chargerTexte(page) {
    var zone = page.querySelector("[data-vtt]");
    if (!zone || !window.fetch) return;
    function remplir(paragraphes) {
      zone.textContent = "";
      paragraphes.forEach(function (p) {
        var e = document.createElement("p");
        e.textContent = p;
        zone.appendChild(e);
      });
    }
    fetch(zone.getAttribute("data-vtt")).then(function (r) {
      if (!r.ok) throw new Error("sous-titres absents");
      return r.text();
    }).then(function (vtt) { remplir(texte(vtt)); }, function () {
      remplir(["Le texte de la vidéo n'a pas pu être chargé. Les étapes écrites disent la même chose."]);
    });
  }

  return { html: html, brancher: brancher, chargerTexte: chargerTexte, texte: texte };
})();
