(function () {
  'use strict';
  const etat = document.getElementById('reseau');
  const installer = document.getElementById('installer');
  let invitation;
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    invitation = event;
    installer.hidden = false;
  });
  installer.addEventListener('click', () => {
    installer.hidden = true;
    if (invitation) invitation.prompt();
    invitation = null;
  });
  window.addEventListener('appinstalled', () => { installer.hidden = true; });

  function indisponible() {
    etat.textContent = 'Le mode hors connexion est indisponible. Gardez votre connexion Internet.';
  }
  if (!window.isSecureContext || !('serviceWorker' in navigator) || !('caches' in window)) {
    indisponible();
    return;
  }

  function afficherEtat() {
    etat.textContent = navigator.onLine
      ? 'Les fiches sont prêtes à lire sans Internet.'
      : 'Vous êtes hors connexion. Les fiches et les vidéos enregistrées restent accessibles.';
  }

  function fichiers(zone) {
    const video = zone.querySelector('video');
    const sources = Array.from(video.querySelectorAll('source'));
    // Certains navigateurs reconnaissent MP4 sans décodeur H.264.
    const mp4 = video.canPlayType('video/mp4; codecs="avc1.42E01E, mp4a.40.2"');
    const webm = sources.find(s => s.type === 'video/webm' && video.canPlayType(s.type));
    const source = !mp4 && webm ? webm : sources[0];
    return [source.src, zone.querySelector('track').src, video.poster].filter(Boolean);
  }

  // Un fichier complet est indispensable pour la lecture et la recherche hors ligne.
  async function enregistrer(cache, urls) {
    const reponses = await Promise.all(urls.map(async url => {
      const rep = await fetch(url, {cache:'no-store'});
      if (rep.status !== 200 || /text\/html/i.test(rep.headers.get('Content-Type'))) {
        throw new Error('Fichier indisponible');
      }
      return rep;
    }));
    try {
      for (let i=0; i<urls.length; i++) await cache.put(urls[i], reponses[i]);
    } catch (e) {
      await Promise.all(urls.map(url => cache.delete(url)));
      throw e;
    }
  }

  async function brancher(registration) {
    const cache = await caches.open('balise:' + registration.scope + 'films');
    const page = document.getElementById('page');
    const enCours = new Set();

    async function actualiser() {
      const presents = new Set((await cache.keys()).map(req => req.url));
      page.querySelectorAll('.lecteur-video').forEach(zone => {
        const urls = fichiers(zone);
        const garde = urls.every(url => presents.has(url));
        const video = zone.querySelector('video');
        // Éviter un essai réseau avant la copie enregistrée, notamment hors ligne.
        if (garde && !video.currentSrc && !video.hasAttribute('src')) video.src = urls[0];
        let bouton = zone.querySelector('.garder');
        if (!bouton) {
          bouton = document.createElement('button');
          bouton.type = 'button';
          bouton.className = 'bouton garder';
          zone.insertBefore(bouton, zone.querySelector('.telechargements'));
        }
        bouton.disabled = enCours.has(urls[0]);
        bouton.setAttribute('aria-pressed', String(garde));
        bouton.textContent = bouton.disabled ? 'En cours…' :
          garde ? 'Retirer de cet appareil' : 'Garder hors connexion';
      });
    }
    function rafraichir() { actualiser().catch(indisponible); }
    page.addEventListener('click', async event => {
      const bouton = event.target.closest('.garder');
      if (!bouton || bouton.disabled) return;
      const zone = bouton.closest('.lecteur-video');
      const message = zone.querySelector('.etat-video');
      const urls = fichiers(zone);
      const retirer = bouton.getAttribute('aria-pressed') === 'true';
      enCours.add(urls[0]);
      bouton.disabled = true;
      bouton.textContent = 'En cours…';
      try {
        if (retirer) {
          await Promise.all(urls.map(url => cache.delete(url)));
          message.textContent = 'Copie hors connexion supprimée.';
        } else {
          await enregistrer(cache, urls);
          message.textContent = 'Vidéo et sous-titres disponibles sans Internet.';
        }
      } catch (e) {
        message.textContent = 'Opération impossible. Vérifiez la connexion et l’espace disponible.';
      } finally {
        enCours.delete(urls[0]);
        rafraichir();
      }
    });
    window.addEventListener('hashchange', rafraichir);
    window.addEventListener('online', afficherEtat);
    window.addEventListener('offline', afficherEtat);
    await actualiser();
    afficherEtat();
  }

  etat.textContent = 'Préparation des fiches pour la lecture sans Internet…';
  // Proposer la nouvelle version sans interrompre une vidéo ou une lecture.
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
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(reg => {
    const worker = reg.installing;
    if (worker) worker.addEventListener('statechange', () => {
      if (worker.state === 'redundant' && !reg.active) indisponible();
    });
    return navigator.serviceWorker.ready;
  }).then(brancher).catch(indisponible);
})();
