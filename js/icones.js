// Pictos de La Balise : au trait, angles arrondis, épaisseur constante (charte ON).
// Toujours accompagnés d'un texte : le dessin est caché aux lecteurs d'écran.
// Icone("bus") donne le SVG. Dans la page, data-icone="bus" ajoute le dessin au début de l'élément.
var Icone = (function () {
  "use strict";
  var D = {
    accessibilite: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="7" r="1.55" class="plein"/><path d="M6.5 9.5Q12 11 17.5 9.5M12 10.5v3l-3 4.6M12 13.5l3 4.6"/>',
    horloge: '<circle cx="12" cy="12" r="9.25"/><path d="M12 6.5V12l3.7 2.2"/>',
    fleche: '<path d="M3 12h17m-7-7 7 7-7 7"/>',
    fermer: '<path d="m5 5 14 14M5 19 19 5"/>',
    lune: '<path d="M20 14a8.5 8.5 0 0 1-10-10A8.6 8.6 0 1 0 20 14Z"/>',
    soleil: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
    accueil: '<path d="M3 11.5 12 4l9 7.5M5.5 9.5V20h4.5v-5.5h4V20h4.5V9.5"/>',
    liste: '<path d="M9 6.5h11M9 12h11M9 17.5h11M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01"/>',
    aide: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M17 13.5c2.6.3 4.5 2.8 4.5 6.5"/>',
    chercher: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/>',
    bus: '<rect x="4.5" y="3" width="15" height="15" rx="3"/><path d="M4.5 11h15M8 21v-3M16 21v-3M8 14.5h.01M16 14.5h.01"/>',
    sante: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/>',
    aides: '<circle cx="12" cy="12" r="8.5"/><path d="M15.2 8.8a4.3 4.3 0 1 0 0 6.4M7.5 10.7h6M7.5 13.3h6"/>',
    travail: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5V7M3 13h18"/>',
    document: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M12 17.5v-6M9.5 14 12 11.5l2.5 2.5"/>',
    bouclier: '<path d="M12 3 4.5 6v6c0 4.4 3.2 7.8 7.5 9 4.3-1.2 7.5-4.6 7.5-9V6zM12 8v5M12 16.5h.01"/>',
    voiture: '<path d="M4 16.5V13l2-5a2 2 0 0 1 1.9-1.3h8.2A2 2 0 0 1 18 8l2 5v3.5M4 13h16M9.5 17h5"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
    gauche: '<path d="m14.5 5-7 7 7 7"/>',
    droite: '<path d="m9.5 5 7 7-7 7"/>',
    externe: '<path d="M14 4h6v6M20 4l-8.5 8.5M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    telephone: '<path d="M6.5 3.5h3l1.5 4.5-2.2 1.4a11 11 0 0 0 5.8 5.8l1.4-2.2 4.5 1.5v3a2 2 0 0 1-2 2C10.6 19.5 4.5 13.4 4.5 5.5a2 2 0 0 1 2-2z"/>',
    lieu: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    lire: '<path class="plein" d="M7 4.5v15l12.5-7.5z"/>',
    pause: '<path class="plein" d="M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z"/>',
    reculer: '<path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5M4 4v4.5h4.5"/>',
    soustitres: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 11.5h5M14.5 11.5H17M7 15h3M12.5 15H17"/>',
    vitesse: '<path d="M4 17a8 8 0 1 1 16 0M12 17l3.5-5"/>',
    pleinEcran: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    son: '<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4zM15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    muet: '<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4zM16 9.5l5 5M21 9.5l-5 5"/>',
    telecharger: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
    imprimer: '<path d="M7 9V3.5h10V9M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v6.5H7z"/>',
    attention: '<path d="M12 3.5 2.5 20h19zM12 10v4.5M12 17.2h.01"/>',
    valide: '<circle cx="12" cy="12" r="8.5"/><path d="m8.2 12.3 2.6 2.6 5-5.2"/>',
    coche: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8h.01"/>',
    ecouter: '<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4zM15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    stop: '<rect class="plein" x="6" y="6" width="12" height="12" rx="1.5"/>'
  };

  function icone(nom) {
    return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + D[nom] + "</svg>";
  }
  icone.existe = function (nom) { return Object.prototype.hasOwnProperty.call(D, nom); };
  return icone;
})();
