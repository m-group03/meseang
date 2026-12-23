// Service worker Pasaraya: hanya mengurus file di folder aplikasi ini sendiri.
const CACHE = 'pasaraya-v2';
const BASE = new URL('./', self.location).pathname;
const CORE = [BASE, BASE + 'manifest.webmanifest', BASE + 'assets/icon.svg'];
const milikSendiri = url => url.origin === self.location.origin && url.pathname.startsWith(BASE);

self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('pasaraya-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || !milikSendiri(url)) return; // file lain dibiarkan apa adanya
  if (e.request.mode === 'navigate') {
    // Halaman: ambil versi terbaru dulu, pakai cache hanya saat offline
    e.respondWith(fetch(e.request).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put(BASE, c)); return res; }).catch(() => caches.match(BASE)));
    return;
  }
  // Aset (JS, CSS, gambar): cache dulu, lalu jaringan
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); }
    return res;
  })));
});
