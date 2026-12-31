// Giữ khung trang để mở được khi không có mạng. File âm thanh do trang tự lưu khi bấm Tải về.
const KHUNG = 'khung-v60';
const CHU = '01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 h1 h10 h11 h12 h13 h14 h15 h16 h17 h18 h19 h2 h20 h3 h4 h5 h6 h7 h8 h9 n1 n10 n11 n12 n13 n14 n15 n16 n17 n2 n3 n4 n5 n6 n7 n8 n9'.split(' ');
const FILES = ['./', 'index.html', 'tap.js', 'tranh.js', 'meo.js', 'manifest.webmanifest', 'icons/econ-192.png', 'icons/econ-180.png', 'fonts/serif-latin-500.woff2', 'fonts/serif-latin-600.woff2', 'fonts/serif-vietnamese-500.woff2', 'fonts/serif-vietnamese-600.woff2', 'fonts/anton-latin.woff2', 'fonts/anton-vietnamese.woff2',
  ...['latin', 'vietnamese'].flatMap(s => [400, 600, 800].map(w => `fonts/${s}-${w}.woff2`)), ...CHU.map(i => `chu/${i}.txt`)];
self.addEventListener('install', e => e.waitUntil(caches.open(KHUNG).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('khung-') && k !== KHUNG).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/audio/')) return;
  // Có mạng thì lấy bản mới, mất mạng thì dùng bản đã giữ.
  e.respondWith((async () => {
    const c = await caches.open(KHUNG);
    try {
      const r = await fetch(e.request.url, { cache: 'no-cache', signal: AbortSignal.timeout(4000) });
      if (r.ok) c.put(e.request, r.clone());
      return r;
    } catch {
      return await c.match(e.request, { ignoreSearch: true }) || (e.request.mode === 'navigate' ? c.match('index.html') : Response.error());
    }
  })());
});
