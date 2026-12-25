/* Offline support. Change VERSION whenever any app file changes, so devices fetch the update. */
const VERSION = 'spanish-a1-v11';
const FILES = ['./', 'index.html', 'css/app.css', 'fonts/nunito.woff2', 'fonts/OFL.txt', 'js/art.js', 'js/core.js', 'js/app.js', 'data/week1.js', 'data/days1.js', 'data/first.js', 'data/days2.js', 'data/days3.js', 'data/unit.js', 'data/days4.js', 'data/days5.js', 'data/days6.js', 'data/days7.js', 'data/days8.js', 'data/days9.js', 'data/days10.js', 'data/days11.js', 'data/days12.js', 'data/mocks.js', 'data/readings.js', 'data/readings2.js', 'data/readings3.js', 'data/readings4.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable.png'];
self.addEventListener('install', e => e.waitUntil(
  caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())
));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('spanish-a1-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
