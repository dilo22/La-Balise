// Lecteur natif et message de remplacement des fiches sans vidéo.
function htmlVideo(t) {
  if (!t.video) {
    return '<p class="carte sans-video"><strong>La vidéo arrive bientôt.</strong> ' +
      "Vous pouvez déjà suivre les étapes écrites.</p>";
  }
  // Rien n'est téléchargé avant que la personne lance la vidéo.
  return '<video class="video" controls playsinline preload="none" aria-label="Vidéo : ' + t.titre + '">' +
    '<source src="' + t.video.mp4 + '" type="video/mp4">' +
    '<track kind="captions" srclang="fr" label="Français" src="' + t.video.soustitres + '" default>' +
    "</video>";
}
