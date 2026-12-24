// JOW Learning Services - service worker
// Makes the app installable and quick to open.
// It stores files from your own site and the Firebase program files (so learners can revise
// offline). Firebase data (logins, notes, chats) is never cached here.

const CACHE = 'jow-v6';
const CORE_FILES = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(CORE_FILES)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  const lib = url.origin === 'https://www.gstatic.com' && url.pathname.startsWith('/firebasejs/');
  const qr = url.origin === 'https://cdnjs.cloudflare.com' && url.pathname.includes('/qrcode-generator/');
  if (req.method !== 'GET' || (url.origin !== self.location.origin && !lib && !qr)) return;

  // Open at once from the saved copy, and fetch the newest version in the
  // background for next time. With no saved copy yet, wait for the network
  // (at most 8 seconds on the very first visit).
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const saved = await cache.match(req, { ignoreSearch: true });
      const fresh = fetch(req)
        .then((res) => { if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()); return res; })
        .catch(() => null);
      if (saved) { event.waitUntil(fresh); return saved; }
      const res = await fresh;
      if (res) return res;
      if (lib || qr) return Response.error();
      return (await cache.match('./index.html')) || Response.error();
    })
  );
});
