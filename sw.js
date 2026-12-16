// Le script de publication remplace la version locale par une empreinte des fichiers.
const ROOT = self.registration.scope;
const PREFIX = 'balise:' + ROOT;
const SHELL = PREFIX + 'site-v4';
const MEDIA = PREFIX + 'films';
const FILES = [
  'index.html', 'manifest.webmanifest',
  'assets/icons/icon.svg', 'assets/icons/balise-180.png',
  'assets/icons/balise-192.png', 'assets/icons/balise-512.png',
  'assets/fonts/public-sans.woff2', 'assets/fonts/opendyslexic-400.woff2',
  'assets/fonts/opendyslexic-700.woff2',
  'css/style.css', 'css/accueil.css', 'css/aide.css', 'css/contraste.css',
  'css/navigation.css', 'css/responsive.css', 'css/tutoriels.css',
  'data/contours.js', 'data/lieux.js', 'data/tutos.js',
  'js/carte.js', 'js/lecteur.js', 'js/main.js', 'js/recherche.js',
  'js/reglages.js', 'js/vues.js', 'js/hors-ligne.js'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL);
    await cache.addAll(FILES.map(path => new Request(ROOT + path, {cache:'reload'})));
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
  const path = request.url.slice(ROOT.length).split('?')[0] || 'index.html';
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
  } else if (/\.(mp4|webm|vtt|jpg|svg)$/i.test(path)) {
    event.respondWith((async () => {
      const cache = await caches.open(MEDIA);
      const stored = await cache.match(request.url);
      if (!stored) return fetch(request);
      const range = request.headers.get('Range');
      return range ? extrait(stored, range) : stored;
    })());
  }
});
