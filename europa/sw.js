/* Guarda toda la página en el dispositivo para usarla sin internet.
   Si cambiás algún archivo, subí el número de VERSION: así los celulares bajan lo nuevo. */
const VERSION = "europa-2";
const ARCHIVOS = [
 "./",
 "index.html",
 "estilo.css",
 "app.js",
 "lugares.js",
 "viaje.js",
 "rutas.js",
 "mapas.js",
 "manifest.webmanifest",
 "guias/guia-armee.webp",
 "guias/guia-britanico.webp",
 "guias/guia-louvre.webp",
 "guias/guia-natgallery.webp",
 "guias/guia-rijks.webp",
 "guias/plano-armee.webp",
 "guias/plano-britanico-1.webp",
 "guias/plano-britanico-2.webp",
 "guias/plano-britanico-3.webp",
 "guias/plano-louvre-1.webp",
 "guias/plano-louvre-2.webp",
 "guias/plano-natgallery-1.webp",
 "guias/plano-natgallery-2.webp",
 "guias/plano-natgallery-3.webp",
 "iconos/icono-192.png",
 "iconos/icono-512.png",
 "lib/leaflet.css",
 "lib/leaflet.js",
 "lib/overpass-latin-ext-wght-normal.woff2",
 "lib/overpass-latin-wght-normal.woff2",
 "mapas/amsterdam.webp",
 "mapas/barcelona.webp",
 "mapas/berlin.webp",
 "mapas/londres.webp",
 "mapas/oranienburg.webp",
 "mapas/oxford.webp",
 "mapas/paris.webp",
 "mapas/praga.webp",
 "mapas/versalles.webp"
];
self.addEventListener("install", e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("europa-") && x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
