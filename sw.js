/*
  Mode hors-ligne : chaque fichier ouvert est gardé en cache.
  Avec du réseau, on prend la version la plus récente (si elle arrive en moins de 3 s),
  sinon on affiche la version en cache.
  Change VERSION quand tu veux forcer un nettoyage complet du cache.
*/
const VERSION = "v11";
const CACHE = `voyage-${VERSION}`;
const SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./data.js",
  "./manifest.webmanifest",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./img/japon.jpg",
  "./img/thailande.jpg",
  "./img/tokyo-yanaka.jpg",
  "./img/tokyo-asakusa.jpg",
  "./img/hakone.jpg",
  "./img/kamakura.jpg",
  "./img/bangkok.jpg",
  "./img/koh-kood.jpg",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(networkFirst(req));
});

async function networkFirst(req) {
  const cache = await caches.open(CACHE);
  const network = fetch(req).then((res) => {
    if (res && res.ok) cache.put(req, res.clone());
    return res;
  });
  const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 3000));
  try {
    return await Promise.race([network, timeout]);
  } catch {
    const cached = (await cache.match(req, { ignoreSearch: true }))
      || (req.mode === "navigate" ? await cache.match("./index.html") : null);
    if (cached) return cached;
    return network; // pas de cache : on attend le réseau quand même
  }
}
