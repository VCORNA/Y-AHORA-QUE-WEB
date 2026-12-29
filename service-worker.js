
const NOMBRE_CACHE = "y-ahora-que-v1";

const ARCHIVOS = [
    "./",
    "./index.html",
    "./manifest.json",
    "./css/estilos.css",
    "./js/app.js",
    "./icons/icon-192.png",
    "./icons/icon-512.png"
];

// Instalar el Service Worker y guardar los archivos.
self.addEventListener("install", (evento) => {
    evento.waitUntil(
        caches.open(NOMBRE_CACHE)
            .then((cache) => cache.addAll(ARCHIVOS))
            .then(() => self.skipWaiting())
    );
});

// Activar el Service Worker y eliminar cachés antiguas.
self.addEventListener("activate", (evento) => {
    evento.waitUntil(
        caches.keys().then((nombres) => {
            return Promise.all(
                nombres
                    .filter((nombre) =>
                        nombre.startsWith("y-ahora-que-") &&
                        nombre !== NOMBRE_CACHE
                    )
                    .map((nombre) => caches.delete(nombre))
            );
        }).then(() => self.clients.claim())
    );
});

// Intentar cargar desde la caché y, si no existe,
// solicitar el recurso a Internet.
self.addEventListener("fetch", (evento) => {
    if (evento.request.method !== "GET") {
        return;
    }

    evento.respondWith(
        caches.match(evento.request).then((respuestaCache) => {
            if (respuestaCache) {
                return respuestaCache;
            }

            return fetch(evento.request);
        })
    );
});
