// Macht die App offline nutzbar. Bei jeder neuen Version die Nummer erhöhen.
const V = 'gym-v5';
const FILES = ['./', 'manifest.json', 'icon-180.png', 'icon-512.png'];

self.addEventListener('install', e =>
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));

self.addEventListener('activate', e =>
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('gym-') && k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(V).then(c => c.match(key)).then(r => r || fetch(e.request)));
});
