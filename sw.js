/* Tips do Dia – service worker
   Muda VERSION sempre que alterares ficheiros da app para forçar atualização. */
const VERSION = 'v1.1.2';
const SHELL = 'tdd-shell-' + VERSION;
const DATA = 'tdd-data-v1';
const FONTS = 'tdd-fonts-v1';
const KEEP = [SHELL, DATA, FONTS];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];
const scope = self.registration.scope;
const abs = p => new URL(p, scope).href;
const INDEX = abs('./index.html');
const PRECACHE = ['./', './index.html', './manifest.webmanifest', './icons/icon.svg', './icons/maskable.svg', './icons/monochrome.svg'].map(abs);

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(SHELL).then(c => Promise.all(PRECACHE.map(u => c.add(new Request(u, { cache: 'reload' })))))
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('tdd-') && !KEEP.includes(k)).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', e => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

const withTimeout = (p, ms) => ms
  ? Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))])
  : p;

async function networkFirst(url, cacheName, key, ms) {
  const cache = await caches.open(cacheName);
  try {
    const res = await withTimeout(fetch(new Request(url, { cache: 'no-cache' })), ms);
    if (res && res.ok) cache.put(key, res.clone());
    return res;
  } catch (err) {
    const hit = await cache.match(key, { ignoreSearch: true });
    if (hit) return hit;
    throw err;
  }
}

async function swr(event, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(event.request);
  const net = fetch(event.request)
    .then(res => { if (res && (res.ok || res.type === 'opaque')) cache.put(event.request, res.clone()); return res; })
    .catch(() => null);
  event.waitUntil(net);
  return hit || (await net) || Response.error();
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    if (req.mode === 'navigate') {
      event.respondWith(networkFirst(req.url, SHELL, INDEX, 4000).catch(() => caches.match(INDEX)));
    } else if (url.pathname.endsWith('.json')) {
      event.respondWith(networkFirst(req.url, DATA, req.url, 0));
    } else {
      event.respondWith(swr(event, SHELL));
    }
  } else if (FONT_HOSTS.includes(url.hostname)) {
    event.respondWith(swr(event, FONTS));
  }
  /* restantes pedidos externos (ex.: anúncios) passam direto pela rede */
});
