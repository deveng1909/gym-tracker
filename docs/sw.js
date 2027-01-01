// Macht die App offline nutzbar. Bei jeder neuen Version die Nummer erhöhen.
const V = 'gym-v7';
const FILES = ['./', 'manifest.json', 'icon-180.png', 'icon-512.png'];

// Installieren: Läuft einmal, wenn der Browser eine neue Fassung dieser Datei findet.
// Lädt alle Dateien aus FILES frisch vom Server (am Browser-Cache vorbei) und legt sie im Speicher V ab.
// Schlägt eine Datei fehl, bricht die Installation ab und die bisherige Version bleibt aktiv.
// skipWaiting aktiviert die neue Version sofort, ohne auf das Schließen der App zu warten.
self.addEventListener('install', e =>
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));

// Aktivieren: Läuft, sobald diese Version die alte ablöst.
// Löscht die Speicher älterer Versionen, also alle mit „gym-“ am Anfang außer V. Trainingsdaten liegen in IndexedDB und bleiben unberührt.
// clients.claim übernimmt auch bereits geöffnete Seiten.
self.addEventListener('activate', e =>
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('gym-') && k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));

// Abrufen: Läuft bei jeder Anfrage der App und beantwortet sie zuerst aus dem Speicher, sonst aus dem Netz.
// Alles außer GET-Anfragen an die eigene Adresse bleibt unangetastet.
// Jeder Seitenaufruf bekommt die gespeicherte Startseite './', deshalb öffnet sich die App auch offline.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(V).then(c => c.match(key)).then(r => r || fetch(e.request)));
});
