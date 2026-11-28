// Oyunlar önbelleği: ilk açılıştan sonra internetsiz de çalışır.
const CACHE = 'oyun-v2';
const FILES = ['./', './index.html', './pinball/', './pinball/index.html', './labirent/', './labirent/index.html', './manifest.json', './simge.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// Önce önbellekten aç (hızlı + internetsiz), arkada yenisini indirip güncelle.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true }).then(hit => {
    const net = fetch(e.request).then(r => { if (r && r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  })));
});
