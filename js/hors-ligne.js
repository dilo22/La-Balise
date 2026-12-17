// Lecture sans Internet (service worker sw.js) et vidéos gardées sur l'appareil.
// Rien n'est promis tant que le service worker n'est pas prêt.
// Les vidéos gardées vont dans le cache « balise:<adresse du site>films », séparé des pages du site.
(function () {
  'use strict';
  const reseau = document.getElementById('reseau');
  const page = document.getElementById('page');
  let pret = null; // null : on ne sait pas encore, rien n'est affiché
  let invitation = null;

  // « Ajouter La Balise à l'écran d'accueil » : seulement si le navigateur le propose.
  function montrerInstaller() {
    const bouton = document.getElementById('installer');
    if (bouton) bouton.hidden = !invitation;
  }
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    invitation = event;
    montrerInstaller();
  });
  window.addEventListener('appinstalled', () => { invitation = null; montrerInstaller(); });
  page.addEventListener('click', event => {
    if (!event.target.closest('#installer') || !invitation) return;
    invitation.prompt();
    invitation = null;
    montrerInstaller();
  });

  function afficherEtat() {
    const texte = pret === null ? ''
      : !pret
      ? 'Sur cet appareil, la lecture sans Internet n’est pas disponible. Gardez votre connexion.'
      : navigator.onLine
        ? 'Les fiches écrites sont enregistrées sur cet appareil : vous pouvez les relire sans Internet.'
        : 'Vous êtes hors connexion. Les fiches écrites et les vidéos gardées restent disponibles.';
    page.querySelectorAll('[data-etat-hors-ligne]').forEach(p => { p.textContent = texte; });
    // En bas de chaque page : seulement quand il y a quelque chose à savoir.
    reseau.textContent = pret && !navigator.onLine ? texte : '';
  }
  window.addEventListener('hashchange', () => { afficherEtat(); montrerInstaller(); });
  window.addEventListener('online', afficherEtat);
  window.addEventListener('offline', afficherEtat);
  if (!window.isSecureContext || !('serviceWorker' in navigator) || !('caches' in window)) {
    pret = false;
    afficherEtat();
    return;
  }

  // Les fichiers à garder : la vidéo que ce navigateur sait lire, ses sous-titres, son image et les captures des étapes.
  function fichiers() {
    const video = page.querySelector('.lecteur-video video');
    const sources = Array.from(video.querySelectorAll('source'));
    // Certains navigateurs reconnaissent MP4 sans savoir le lire.
    const mp4 = video.canPlayType('video/mp4; codecs="avc1.42E01E, mp4a.40.2"');
    const webm = sources.find(s => s.type === 'video/webm' && video.canPlayType(s.type));
    const source = !mp4 && webm ? webm : sources[0];
    const images = Array.from(page.querySelectorAll('.capture img')).map(img => img.src);
    // Garder l'affiche d'origine avec le film, y compris pour les copies déjà présentes.
    // La couverture de la fiche est une photo d’interface, gérée séparément par sw.js.
    const cle = page.querySelector('[data-garder]').getAttribute('data-garder');
    const affiche = new URL(TUTOS[cle].video.affiche, document.baseURI).href;
    return [source.src, video.querySelector('track').src, affiche].concat(images).filter(Boolean);
  }

  // Un fichier complet est indispensable pour regarder sans Internet : tout ou rien.
  async function enregistrer(cache, urls) {
    const reponses = await Promise.all(urls.map(async url => {
      const rep = await fetch(url, { cache: 'no-store' });
      if (rep.status !== 200 || /text\/html/i.test(rep.headers.get('Content-Type'))) throw new Error('Fichier indisponible');
      return rep;
    }));
    try {
      for (let i = 0; i < urls.length; i++) await cache.put(urls[i], reponses[i]);
    } catch (e) {
      await Promise.all(urls.map(url => cache.delete(url)));
      throw e;
    }
  }

  async function brancher(registration) {
    const cache = await caches.open('balise:' + registration.scope + 'films');
    let enCours = false;

    async function actualiser() {
      const zone = page.querySelector('[data-garder]');
      if (!zone) return;
      const urls = fichiers();
      const presents = new Set((await cache.keys()).map(req => req.url));
      const garde = urls.every(url => presents.has(url));
      const video = page.querySelector('.lecteur-video video');
      if (garde && !navigator.onLine) video.poster = urls[2];
      // Lire la copie enregistrée, sans essayer Internet d'abord.
      if (garde && !video.currentSrc && !video.hasAttribute('src')) video.src = urls[0];
      let bouton = zone.querySelector('button');
      if (!bouton) {
        zone.innerHTML = '<button type="button" class="bouton"></button><p class="etat" role="status"></p>';
        bouton = zone.querySelector('button');
      }
      bouton.disabled = enCours;
      bouton.innerHTML = enCours ? 'Enregistrement en cours…'
        : garde ? Icone('stop') + 'Retirer la vidéo de cet appareil'
        : Icone('telecharger') + 'Garder la vidéo sur cet appareil (' + zone.getAttribute('data-poids') + ')';
      if (!enCours && garde && !zone.querySelector('.etat').textContent) {
        zone.querySelector('.etat').textContent = 'Cette vidéo est gardée sur cet appareil : vous pouvez la regarder sans Internet.';
      }
    }
    function rafraichir() { actualiser().catch(() => {}); }

    page.addEventListener('click', async event => {
      const bouton = event.target.closest('[data-garder] button');
      if (!bouton || bouton.disabled) return;
      const message = bouton.parentNode.querySelector('.etat');
      const urls = fichiers();
      const presents = new Set((await cache.keys()).map(req => req.url));
      const retirer = urls.every(url => presents.has(url));
      enCours = true;
      rafraichir();
      try {
        if (retirer) {
          await Promise.all(urls.map(url => cache.delete(url)));
          message.textContent = 'La vidéo est retirée de cet appareil.';
        } else {
          await enregistrer(cache, urls);
          message.textContent = 'C’est fait. Vous pouvez regarder cette vidéo sans Internet, ici, dans La Balise.';
        }
      } catch (e) {
        message.textContent = 'Cela n’a pas marché. Vérifiez votre connexion et la place libre sur votre appareil, puis réessayez.';
      } finally {
        enCours = false;
        rafraichir();
      }
    });
    window.addEventListener('hashchange', rafraichir);
    pret = true;
    afficherEtat();
    await actualiser();
  }

  // Une nouvelle version du site est prête : on la propose sans couper une vidéo ou une lecture.
  const dejaControle = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!dejaControle || document.getElementById('actualiser-site')) return;
    const bouton = document.createElement('button');
    bouton.id = 'actualiser-site';
    bouton.className = 'bouton';
    bouton.type = 'button';
    bouton.textContent = 'Afficher la nouvelle version de La Balise';
    bouton.addEventListener('click', () => location.reload());
    document.getElementById('contenu').prepend(bouton);
  });
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
    .then(() => navigator.serviceWorker.ready)
    .then(brancher)
    .catch(() => { pret = false; afficherEtat(); });
})();
