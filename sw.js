// Service worker de La Balise : les pages restent lisibles sans Internet.
// - FILES : le site, enregistré à la première visite. Les sous-titres (pour le texte des vidéos)
//   sont ajoutés d'après data/tutos.js : rien à mettre à jour ici quand une vidéo arrive.
// - Les vidéos et leurs images : seulement celles que la personne choisit de garder (cache MEDIA).
// - La police pour la dyslexie : enregistrée seulement si quelqu'un la choisit.
// Le script de publication remplace « site-dev » par une empreinte des fichiers.
importScripts('data/tutos.js');
const ROOT = self.registration.scope;
const PREFIX = 'balise:' + ROOT;
const SHELL = PREFIX + 'site-dev';
const MEDIA = PREFIX + 'films';
const FILES = [
  'index.html', 'manifest.webmanifest', 'favicon.ico', 'assets/icons/logo-96.png',
  'assets/fonts/public-sans.woff2', 'css/site.css',
  'data/contours.js', 'data/lieux.js', 'data/tutos.js',
  'js/icones.js', 'js/carte.js', 'js/recherche.js', 'js/lecteur.js', 'js/vues.js',
  'js/main.js', 'js/ecouter.js', 'js/reglages.js', 'js/hors-ligne.js'
].concat(Object.keys(TUTOS).filter(id => TUTOS[id].video).map(id => TUTOS[id].video.soustitres));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL);
    // « no-cache » : le navigateur vérifie chaque fichier, sans le retélécharger s'il n'a pas changé.
    await cache.addAll(FILES.map(path => new Request(ROOT + path, {cache:'no-cache'})));
    // Ne pas attendre la fermeture de tous les onglets pour activer le catalogue.
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith(PREFIX + 'site-') && k !== SHELL)
      .map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

// Les lecteurs mobiles demandent souvent un extrait du fichier pour avancer.
async function extrait(response, range) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  if (!match || (!match[1] && !match[2])) return response;
  const blob = await response.blob();
  const size = blob.size;
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  if (start > end) return new Response(null, {status:416, headers:{'Content-Range':'bytes */' + size}});
  return new Response(blob.slice(start,end+1), {status:206, headers:{
    'Content-Type':blob.type, 'Content-Length':String(end-start+1), 'Accept-Ranges':'bytes',
    'Content-Range':'bytes ' + start + '-' + end + '/' + size
  }});
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(ROOT)) return;
  // Une recharge de /#horaires-mistral doit retrouver la même page que /.
  const path = request.url.slice(ROOT.length).split(/[?#]/)[0] || 'index.html';
  if (FILES.includes(path)) {
    // Sur le serveur de développement, un git pull peut modifier le catalogue
    // sans modifier ce fichier. Préférer le disque quand le serveur répond.
    const host = new URL(ROOT).hostname;
    if (['localhost', '127.0.0.1', '[::1]'].includes(host)) {
      event.respondWith((async () => {
        const cache = await caches.open(SHELL);
        try {
          const fresh = await fetch(request, {cache:'no-store'});
          if (fresh.ok) {
            await cache.put(ROOT + path, fresh.clone()).catch(() => {});
            return fresh;
          }
          return (await cache.match(ROOT + path)) || fresh;
        } catch (error) {
          const stored = await cache.match(ROOT + path);
          if (stored) return stored;
          throw error;
        }
      })());
      return;
    }
    event.respondWith(caches.open(SHELL).then(async cache =>
      (await cache.match(ROOT + path)) || fetch(request)));
  } else if (path.startsWith('assets/photos/') || path.startsWith('assets/fonts/')) {
    // Polices facultatives et photos uniquement lorsqu'elles ont été consultées.
    event.respondWith(caches.open(SHELL).then(async cache => {
      const stored = await cache.match(request.url);
      if (stored) return stored;
      const fresh = await fetch(request);
      if (fresh.ok) await cache.put(request.url, fresh.clone()).catch(() => {});
      return fresh;
    }));
  } else if (/\.(mp4|webm|vtt|jpg)$/i.test(path)) {
    event.respondWith((async () => {
      const cache = await caches.open(MEDIA);
      const stored = await cache.match(request.url);
      if (!stored) return fetch(request);
      const range = request.headers.get('Range');
      return range ? extrait(stored, range) : stored;
    })());
  }
});
