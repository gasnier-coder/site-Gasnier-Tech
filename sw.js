// Service worker Gasnier-Tech : permet l'installation et l'usage hors connexion.
// A chaque modification du site, changez le numero de version ci-dessous.
const VERSION = 'gasnier-tech-v10';
const FICHIERS = [
  "./",
  "index.html",
  "manifest.json",
  "images/agenda-connecte-partage-vignette.jpg",
  "images/agenda-connecte-partage.jpg",
  "images/arena-tarot-classement.jpg",
  "images/arena-tarot-inscriptions.jpg",
  "images/arena-tarot-salle.jpg",
  "images/arena-tarot-tables.jpg",
  "images/arena-tarot-verification-erreur.jpg",
  "images/arena-tarot-verification-ok.jpg",
  "images/arena-tarot-vignette.jpg",
  "images/belote-3-joueurs-vignette.jpg",
  "images/belote-3-joueurs.jpg",
  "images/belote-4-joueurs-vignette.jpg",
  "images/belote-4-joueurs.jpg",
  "images/concours-belote-classement.jpg",
  "images/concours-belote-equipes.jpg",
  "images/concours-belote-tour.jpg",
  "images/concours-belote-vignette.jpg",
  "images/logo.png",
  "images/mixeur-mp3-vignette.jpg",
  "images/mixeur-mp3.jpg",
  "images/multi-tirage-boules.jpg",
  "images/multi-tirage-resultats.jpg",
  "images/multi-tirage-vignette.jpg",
  "images/olympiades-seniors-epreuves.jpg",
  "images/olympiades-seniors-residents.jpg",
  "images/olympiades-seniors-vignette.jpg",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FICHIERS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((noms) =>
      Promise.all(noms.filter((n) => n !== VERSION).map((n) => caches.delete(n)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  // Pages : reseau d'abord (contenu a jour), cache si hors connexion
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((rep) => { const copie = rep.clone(); caches.open(VERSION).then((c) => c.put(req, copie)); return rep; })
        .catch(() => caches.match(req).then((r) => r || caches.match('index.html')))
    );
    return;
  }
  // Images, manifest, icones : cache d'abord
  e.respondWith(caches.match(req).then((r) => r || fetch(req)));
});
