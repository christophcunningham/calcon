// Lets Calc*on open with no signal by keeping a copy of the app on the device.
// Online, the newest version always wins; the saved copy is used when the
// network fails or takes longer than WAIT.
const CACHE = 'calcon-1';
const FILES = ['./', 'icon.png', 'fonts/geist.woff2'];
const WAIT = 2500;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('calcon-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url), root = new URL('./', self.registration.scope);
  if (e.request.method !== 'GET' || url.origin !== root.origin) return;
  const path = url.pathname.slice(root.pathname.length);
  const isApp = path === '' || path === 'index.html';
  if (!isApp && !FILES.includes(path)) return;

  const key = isApp ? './' : path;
  const saved = caches.match(key, { cacheName: CACHE });
  const fresh = fetch(e.request, { cache: 'no-cache' }).then(async res => {
    if (res.ok && !res.redirected) await (await caches.open(CACHE)).put(key, res.clone());
    return res;
  });
  e.waitUntil(fresh.catch(() => {}));

  if (!isApp) { e.respondWith(saved.then(s => s || fresh)); return; }
  const late = new Promise(done => setTimeout(done, WAIT)).then(() => saved).then(s => s || fresh);
  e.respondWith(Promise.race([fresh, late]).catch(async err => (await saved) || Promise.reject(err)));
});
