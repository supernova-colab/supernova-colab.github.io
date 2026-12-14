// El Beneficio · service worker: siempre pide la versión más nueva y solo usa caché sin internet
const C = 'eb-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r, {cache: 'no-cache'}).then(res => {
    if (res.ok && (r.mode === 'navigate' || /\.(html|png|jpg|json|webmanifest)$/.test(new URL(r.url).pathname))) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); }
    return res;
  }).catch(() => caches.match(r)));
});
