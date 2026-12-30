importScripts('./offline-assets.js');

const { version, entries } = self.DOT_AND_RULE_ASSETS;
const prefix = 'dot-and-rule:' + self.registration.scope + ':';
const cacheKey = prefix + version;
const start = new URL('./', self.registration.scope).href;
const index = new URL('index.html', start).href;
const urls = new Set(entries.map((path) => new URL(path, start).href));
urls.delete(new URL('sw.js', start).href);

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(cacheKey);
      // A versão fica aguardando até baixar o conjunto inteiro; falhas não removem a cópia ativa.
      try {
        await cache.addAll([...urls].map((url) => new Request(url, { cache: 'reload' })));
      } catch (error) {
        await caches.delete(cacheKey);
        throw error;
      }
    })()
  );
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith(prefix) && key !== cacheKey)
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});
self.addEventListener('message', (event) => {
  if (event.data?.type === 'apply-update') event.waitUntil(self.skipWaiting());
});
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const navigation =
    event.request.mode === 'navigate' && [start, index].includes(url.origin + url.pathname);
  if (!navigation && !urls.has(url.href)) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(cacheKey);
      return (await cache.match(navigation ? start : event.request)) ?? fetch(event.request);
    })()
  );
});
