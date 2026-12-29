const BUILD = "8bc3d69d48eeb4";
const HTML = "<!doctype html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><meta name=\"theme-color\" content=\"#101216\"><meta name=\"description\" content=\"Train attacking chess through Tal-inspired lessons, exercises and historical games.\"><link rel=\"manifest\" href=\"./manifest.webmanifest\"><link rel=\"icon\" href=\"./icon-192.png\"><title>Tal Attack Academy</title>  <script type=\"module\" crossorigin src=\"./assets/index-COxHMZwW.js\"></script>\n  <link rel=\"stylesheet\" crossorigin href=\"./assets/index-4GyhKCmk.css\">\n</head><body><div id=\"root\"></div></body></html>\n";
const CORE = ["./assets/Personal-Bn6w62ga.js","./assets/Personal-DQ4Gx7-7.css","./assets/index-4GyhKCmk.css","./assets/index-COxHMZwW.js","./assets/manrope-latin-wght-normal-DJf-PKTH.woff2"];
const EXTRAS = ["./UI-LICENSES.txt","./engine/COPYING.txt","./engine/SOURCE.txt","./engine/stockfish-19-lite-single.js","./engine/stockfish-19-lite-single.wasm","./icon-192.png","./icon-512.png","./manifest.webmanifest","./pieces/LICENSE.txt","./pieces/NOTICE.txt","./pieces/bB.svg","./pieces/bK.svg","./pieces/bN.svg","./pieces/bP.svg","./pieces/bQ.svg","./pieces/bR.svg","./pieces/wB.svg","./pieces/wK.svg","./pieces/wN.svg","./pieces/wP.svg","./pieces/wQ.svg","./pieces/wR.svg"];
// The builder supplies BUILD, HTML, CORE and EXTRAS for the same release.
const scope = self.registration.scope;
const prefix = 'tal-attack:' + scope + ':';
const cacheName = prefix + BUILD;
const home = new URL('index.html', scope).href;
const page = () => new Response(HTML, {headers: {'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});
const fresh = path => new Request(new URL(path, scope), {cache:'reload'});

self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(cacheName);
  // Never cache an older HTTP response as the HTML for a new set of bundles.
  await cache.addAll(CORE.map(fresh));
  await cache.put(home, page());
  await self.skipWaiting();
})()));

self.addEventListener('activate', event => event.waitUntil((async () => {
  await self.clients.claim();
  for (const key of await caches.keys()) {
    if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key);
    // Migrate legacy, unscoped caches only when they contain this app's homepage.
    if (/^tal-attack-[0-9a-f]{14}$/.test(key) &&
        await caches.match(home, {cacheName:key})) await caches.delete(key);
  }
  // An unavailable optional resource must not block a new version.
  const cache = await caches.open(cacheName);
  await Promise.allSettled(EXTRAS.map(path => cache.add(fresh(path))));
})()));

async function navigate(request) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4500);
  try {
    const response = await fetch(request, {cache:'no-store', signal:controller.signal});
    if (response.ok && response.headers.get('content-type')?.includes('text/html')) return response;
  } catch {} finally { clearTimeout(timeout); }
  return page();
}

const files = new Set([...CORE, ...EXTRAS].map(path => new URL(path, scope).href));
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(scope)) return;
  const url = new URL(req.url);
  url.search = '';
  if (req.mode === 'navigate' && (url.href === scope || url.href === home)) {
    event.respondWith(navigate(req));
  } else if (files.has(req.url)) {
    event.respondWith((async () => {
      const cache = await caches.open(cacheName);
      const hit = await cache.match(req);
      if (hit) return hit;
      const response = await fetch(req);
      if (response.ok && response.status === 200) await cache.put(req, response.clone()).catch(() => {});
      return response;
    })());
  }
});
