/* Service worker dell'app Finanza: tiene una copia dell'app nel telefono
   così si apre anche senza internet. Non tocca mai i dati né le chiamate a Microsoft.
   IMPORTANTE: quando cambi un file dell'app, aumenta VERSIONE (e la stessa costante in index.html). */
const VERSIONE = "1.3.0";
const CACHE = "finanza-" + VERSIONE;
const FILE_APP = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "lib/xlsx.full.min.js",
  "lib/msal-browser.min.js",
  "icone/torta-192.png",
  "icone/torta-512.png",
  "icone/torta-maskable-512.png"
];

// cache: "reload" = scarica sempre la copia appena pubblicata, mai quella che il browser tiene in memoria
// (GitHub Pages la conserva per 10 minuti: senza questo una versione nuova poteva salvare la pagina vecchia)
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE_APP.map(u => new Request(u, { cache: "reload" })))));
});

// alla prima installazione entra subito in funzione; le versioni successive aspettano il pulsante "Aggiorna"
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(nomi => Promise.all(nomi.filter(n => n.startsWith("finanza-") && n !== CACHE).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", e => { if (e.data === "aggiorna") self.skipWaiting(); });

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);

  // file dell'app: prima la copia salvata, altrimenti la rete
  if (u.origin === location.origin) {
    if (r.mode === "navigate") {
      // qualsiasi apertura della pagina (anche il ritorno dall'accesso Microsoft) usa index.html salvato
      e.respondWith(caches.match("index.html").then(x => x || fetch(r)));
      return;
    }
    e.respondWith(caches.match(r, { ignoreSearch: true }).then(x => x || fetch(r)));
    return;
  }

  // caratteri Inter da Google Fonts: copia locale per l'uso offline
  if (u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com") {
    e.respondWith(
      caches.open("caratteri-finanza").then(c =>
        c.match(r).then(x => x || fetch(r).then(res => { c.put(r, res.clone()); return res; }))
      )
    );
  }
  // tutto il resto (Microsoft, OneDrive) passa direttamente dalla rete, senza copie
});
