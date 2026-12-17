// Dessine la carte des communes, sans aucun service extérieur.
// Les contours sont dans data/contours.js, les lieux dans data/lieux.js.
var Carte = (function () {
  "use strict";

  var SOURCE = "<figcaption>Contours : IGN.</figcaption>";

  // Déplacements essayés pour un nom, du plus court au plus long.
  var DECALAGES = [];
  for (var i = -5; i <= 5; i++) for (var j = -5; j <= 5; j++) DECALAGES.push([i, j]);
  DECALAGES.sort(function (a, b) { return Math.hypot(a[0], a[1]) - Math.hypot(b[0], b[1]); });

  var crayon = document.createElement("canvas").getContext("2d");

  // Place les noms dans une vue serrée : jamais sous un numéro, jamais coupés au bord,
  // et jamais sur une autre commune.
  // Un nom qui ne trouve pas de place n'est pas écrit. La commune choisie passe en premier.
  function placerNoms(ici, u, cadre, reperes) {
    var pris = reperes.map(function (r) { return [r.x - u * 1.1, r.y - u * 1.1, r.x + u * 1.1, r.y + u * 1.1]; });
    var noms = {};
    var cles = Object.keys(CONTOURS.communes).sort(function (a, b) { return (b === ici) - (a === ici); });
    function placer(cle) {
      if (noms[cle]) return;
      var c = CONTOURS.communes[cle];
      var demi = c.nom.length * u * .3;
      var forme = new Path2D(c.d);
      DECALAGES.some(function (d) {
        var x = c.etiquette[0] + d[0] * u, y = c.etiquette[1] + d[1] * u;
        var b = [x - demi, y - u, x + demi, y + u * .4];
        var dedans = b[0] > cadre[0] + u * .4 && b[1] > cadre[1] + u * .4 &&
          b[2] < cadre[0] + cadre[2] - u * .4 && b[3] < cadre[1] + cadre[3] - u * .4;
        var chezElle = (!d[0] && !d[1]) || crayon.isPointInPath(forme, x, y - u * .3);
        var libre = pris.every(function (p) { return b[2] < p[0] || b[0] > p[2] || b[3] < p[1] || b[1] > p[3]; });
        if (!dedans || !chezElle || !libre) return false;
        noms[cle] = [x, y];
        pris.push(b);
        return true;
      });
    }
    cles.forEach(placer);
    // Garder les noms des autres villes prêts pour le déplacement de la carte.
    cadre = [0, 0, 950, 690];
    cles.forEach(placer);
    return noms;
  }

  // ici : commune mise en avant. u : taille d'un texte, en unités du dessin.
  // noms : position des noms, par commune.
  function fond(ici, u, noms) {
    var cles = Object.keys(CONTOURS.communes);
    // Le rectangle complète les terres au nord, que les contours ne couvrent pas.
    return '<path class="terre" d="M-400-400H1400V150H-400Z"/><path class="terre" d="' + CONTOURS.autres + '"/>' +
      cles.map(function (cle) {
        return '<g data-commune="' + cle + '"><path class="zone' + (cle === ici ? " ici" : "") +
          '" stroke-width="' + u * .12 + '" d="' + CONTOURS.communes[cle].d + '"/></g>';
      }).join("") +
      // Les noms viennent après, pour ne jamais passer sous une commune voisine.
      Object.keys(noms).map(function (cle) {
        return '<g data-commune="' + cle + '"><text class="nom" x="' + noms[cle][0] + '" y="' + noms[cle][1] +
          '" font-size="' + u + '" stroke-width="' + u * .25 + '">' + CONTOURS.communes[cle].nom + "</text></g>";
      }).join("");
  }

  function figure(classe, cadre, titre, dessin) {
    return '<figure class="plan ' + classe + '"><svg viewBox="' + cadre.join(" ") + '" role="img" aria-label="' +
      titre + '">' + dessin + "</svg>" + SOURCE + "</figure>";
  }

  function metropole(ici) {
    var noms = {};
    Object.keys(CONTOURS.communes).forEach(function (cle) { noms[cle] = CONTOURS.communes[cle].etiquette; });
    return figure("", [5, 5, 925, 655],
      "Carte des 12 communes de la métropole. Les mêmes communes sont dans la liste.", fond(ici, 31, noms));
  }

  // Écarte les numéros qui se chevauchent. Un trait les relie au point exact.
  function ecarter(reperes, distance) {
    for (var tour = 0; tour < 60; tour++) {
      reperes.forEach(function (a, i) {
        reperes.slice(i + 1).forEach(function (b) {
          var dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
          if (d >= distance) return;
          var pas = (distance - d) / 2 / d;
          a.x -= dx * pas; a.y -= dy * pas;
          b.x += dx * pas; b.y += dy * pas;
        });
      });
    }
  }

  function commune(cle, lieux) {
    var reperes = lieux.map(function (l) {
      var x = CONTOURS.x[0] * l.position[1] + CONTOURS.x[1];
      var y = CONTOURS.y[0] * l.position[0] + CONTOURS.y[1];
      return { x: x, y: y, x0: x, y0: y };
    });

    // Cadre : la commune et tous les lieux, en format 4/3, avec une marge.
    var c = CONTOURS.communes[cle].cadre;
    var xs = reperes.map(function (r) { return r.x; }).concat(c[0], c[2]);
    var ys = reperes.map(function (r) { return r.y; }).concat(c[1], c[3]);
    var gauche = Math.min.apply(null, xs), droite = Math.max.apply(null, xs);
    var haut = Math.min.apply(null, ys), bas = Math.max.apply(null, ys);
    var l = Math.max((droite - gauche) * 1.2, (bas - haut) * 1.2 * 4 / 3, 240);
    var h = l * 3 / 4;
    var u = l * .045;
    ecarter(reperes, u * 2.1);

    // Les contours s'arrêtent à l'est d'Hyères : la vue ne va pas plus loin.
    var cadre = [Math.min((gauche + droite - l) / 2, 925 - l), (haut + bas - h) / 2, l, h];
    var dessin = fond(cle, u, placerNoms(cle, u, cadre, reperes)) + reperes.map(function (r, i) {
      return '<line class="trait" stroke-width="' + u * .15 + '" x1="' + r.x0 + '" y1="' + r.y0 + '" x2="' + r.x + '" y2="' + r.y + '"/>' +
        '<circle class="point" r="' + u * .3 + '" cx="' + r.x0 + '" cy="' + r.y0 + '"/>' +
        '<circle class="rond" stroke-width="' + u * .15 + '" r="' + u * .9 + '" cx="' + r.x + '" cy="' + r.y + '"/>' +
        '<text class="chiffre" font-size="' + u * 1.15 + '" x="' + r.x + '" y="' + (r.y + u * .4) + '">' + (i + 1) + "</text>";
    }).join("");

    var titre = "Carte des lieux : " + lieux.map(function (lieu, i) { return (i + 1) + ", " + lieu.nom; }).join(" ; ") +
      ". Les adresses sont écrites dessous.";
    return '<div class="exploration"><div class="detail-plan">' +
      figure("commune-seule", cadre, titre, dessin) + '</div>' +
      '<div class="ensemble" hidden>' + metropole(cle) + '</div>' +
      '<div class="outils-plan"><button type="button" class="ensemble-btn">Voir les 12 communes</button>' +
      '<button type="button" class="recentrer" hidden>Recentrer</button></div>' +
      '<p class="indication">Faites glisser la carte pour la déplacer.</p></div>';
  }

  // La carte et la liste suivent le même choix, au pointeur comme au clavier.
  function lierCommunes(territoire) {
    var liens = territoire.querySelectorAll("a.commune");
    var zones = territoire.querySelectorAll("[data-commune]");
    function reperer(cle) {
      liens.forEach(function (a) { a.classList.toggle("reperee", a.hash === "#" + cle); });
      zones.forEach(function (zone) { zone.classList.toggle("reperee", zone.getAttribute("data-commune") === cle); });
    }
    function retablir() {
      var actif = document.activeElement;
      reperer(territoire.contains(actif) && actif.hash ? actif.hash.slice(1) : "");
    }
    liens.forEach(function (a) {
      a.onfocus = a.onmouseenter = function () { reperer(a.hash.slice(1)); };
      a.onmouseleave = retablir;
      a.onblur = function () { reperer(""); };
    });
    zones.forEach(function (zone) {
      zone.onmouseenter = function () { reperer(zone.getAttribute("data-commune")); };
      zone.onmouseleave = retablir;
    });
  }

  function activer(page) {
    var territoire = page.querySelector(".territoire");
    if (territoire) lierCommunes(territoire);
    var bloc = page.querySelector(".exploration");
    if (!bloc) return;
    var detail = bloc.querySelector(".detail-plan");
    var svg = detail.querySelector("svg");
    var cadre = svg.viewBox.baseVal;
    var origine = [cadre.x, cadre.y];
    var ensemble = bloc.querySelector(".ensemble");
    var bouton = bloc.querySelector(".ensemble-btn");
    var recentrer = bloc.querySelector(".recentrer");
    var indication = bloc.querySelector(".indication");
    var depart = null, glisse = false;

    function restaurer() {
      cadre.x = origine[0];
      cadre.y = origine[1];
      recentrer.hidden = true;
      ensemble.hidden = true;
      detail.hidden = false;
      bouton.textContent = "Voir les 12 communes";
      indication.textContent = "Faites glisser la carte pour la déplacer.";
    }
    recentrer.onclick = function () {
      restaurer();
      bouton.focus({preventScroll: true});
    };
    bouton.onclick = function () {
      if (!ensemble.hidden) return restaurer();
      detail.hidden = true;
      ensemble.hidden = false;
      recentrer.hidden = true;
      bouton.textContent = "Revoir les lieux";
      indication.textContent = "Touchez une commune pour voir ses adresses.";
    };

    // Attendre un vrai mouvement avant de capturer le pointeur pour préserver les clics.
    svg.onpointerdown = function (e) {
      if (!e.isPrimary || e.button !== 0) return;
      glisse = false;
      depart = { id: e.pointerId, x: e.clientX, y: e.clientY, gauche: cadre.x, haut: cadre.y,
        echelle: svg.getScreenCTM().a };
    };
    svg.onpointermove = function (e) {
      if (!depart || depart.id !== e.pointerId) return;
      var dx = e.clientX - depart.x, dy = e.clientY - depart.y;
      if (!glisse && Math.hypot(dx, dy) < 6) return;
      if (!glisse) {
        glisse = true;
        svg.setPointerCapture(e.pointerId);
        svg.classList.add("glisse");
        recentrer.hidden = false;
      }
      cadre.x = Math.max(Math.min(-30, origine[0]), Math.min(955 - cadre.width, depart.gauche - dx / depart.echelle));
      cadre.y = Math.max(Math.min(-30, origine[1]), Math.min(690 - cadre.height, depart.haut - dy / depart.echelle));
    };
    svg.onpointerup = svg.onpointercancel = svg.onlostpointercapture = svg.onpointerleave = function (e) {
      if (!depart || depart.id !== e.pointerId) return;
      if (e.type === "pointerleave" && glisse) return;
      depart = null;
      svg.classList.remove("glisse");
    };
    svg.addEventListener("click", function (e) {
      if (glisse) e.stopPropagation();
    }, true);
  }

  return { metropole: metropole, commune: commune, activer: activer };
})();
