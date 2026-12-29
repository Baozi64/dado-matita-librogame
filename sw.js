// Tiene l'app sul dispositivo: si apre dalla copia locale e, se c'e' internet, prepara la versione nuova per la volta dopo.
const C = 'registro-15', F = ['./', 'index.html', 'manifest.webmanifest', 'icona-180.png', 'icona-192.png', 'icona-512.png'];
addEventListener('install', e => { skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F.map(f => new Request(f, { cache: 'reload' }))))) });
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('registro-') && x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const k = e.request.mode === 'navigate' ? 'index.html' : e.request;
  e.respondWith(caches.open(C).then(async c => {
    const vecchia = await c.match(k, { ignoreSearch: true });
    const rete = fetch(e.request.mode === 'navigate' ? new Request('index.html', { cache: 'no-cache' }) : e.request).then(r => { if (r.ok) c.put(k, r.clone()); return r });
    if (vecchia) { e.waitUntil(rete.catch(() => { })); return vecchia }
    return rete
  }))
});
