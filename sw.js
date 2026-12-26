const CACHE = "manual-hogar-v3";
const ASSETS = [
  "./",
  "index.html",
  "styles.css",
  "app.js",
  "manifest.webmanifest",
  "icon.svg",
  "arreglos.html",
  "checklist.html",
  "cocina-ropa-limpieza.html",
  "dedicatoria.html",
  "electricidad-agua.html",
  "empezar.html",
  "extra-versalles.html",
  "extras.html",
  "mantenimiento-emergencias.html",
  "tema-00-como-usar.html",
  "tema-01-seguridad.html",
  "tema-02-herramientas.html",
  "tema-03-electricidad.html",
  "tema-04-agua-calefaccion.html",
  "tema-05-tornillos-tacos.html",
  "tema-06-puertas-ventanas.html",
  "tema-07-cocina.html",
  "tema-08-lavadora.html",
  "tema-09-productos-limpieza.html",
  "tema-10-humedades.html",
  "tema-11-calendario.html",
  "tema-12-emergencias.html",
  "img/atornillar-pasos.svg",
  "img/bisagra.svg",
  "img/broca-taco.svg",
  "img/calendario.svg",
  "img/casa.svg",
  "img/checklist.svg",
  "img/cuadro-electrico.svg",
  "img/destornillador.svg",
  "img/enchufe-cables.svg",
  "img/gota-hoja.svg",
  "img/herramientas.svg",
  "img/manometro.svg",
  "img/mapa-piso.svg",
  "img/palacio.svg",
  "img/paredes-taco.svg",
  "img/pictogramas-emergencia.svg",
  "img/pulverizador.svg",
  "img/radiador-purga.svg",
  "img/ropa.svg",
  "img/sarten.svg"
];
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      const network = fetch(event.request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        }
        return response;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
