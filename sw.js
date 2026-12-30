const CAJA = 'cherry-48356c909165'
const ARCHIVOS = ["./","assets/index-BoJFIw9F.js","assets/great-vibes-latin-400-normal-B5DA03An.woff2","assets/index-DfbYpY2t.css","assets/instrument-sans-latin-400-normal-fF1nkbBN.woff2","assets/instrument-sans-latin-500-normal-_R5RcWEg.woff2","assets/instrument-sans-latin-600-normal-CAH52eNe.woff2","icono-180.png","icono-192.png","icono-512.png","manifest.webmanifest"]
self.addEventListener('install', (e) => e.waitUntil(caches.open(CAJA).then((c) => c.addAll(ARCHIVOS.map((a) => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting())))
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('cherry-') && x !== CAJA).map((x) => caches.delete(x)))).then(() => self.clients.claim())))
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  e.respondWith(caches.open(CAJA).then((c) => c.match(e.request.mode === 'navigate' ? './' : e.request)).then((r) => r || fetch(e.request)))
})
