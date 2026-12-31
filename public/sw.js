// Réseau d'abord, cache en secours : une mise à jour est visible au chargement suivant. avis.php n'est jamais gardé.
// Augmenter CACHE à chaque mise à jour des fichiers, et lister ici tout nouveau fichier (vérifié par les tests).
const CACHE = 'studiopop-8';
const SKETCHS = ['casting', 'inspectrice', 'cookie', 'sav', 'resto', 'journal', 'operation', 'robot', 'police', 'ascenseur', 'avion', 'pub', 'interprete', 'coiffeur', 'fantome', 'musee', 'aide', 'youtubeur', 'detecteur', 'stylo', 'remplacant', 'genie', 'quiz', 'expose', 'bus', 'ralenti', 'ile'];
const FICHIERS = ['./', 'style.css', 'app.js', 'outils.js', 'etat.js', 'regles.js', 'themes.js', 'dessin.js', 'dessin-moteur.js', 'fiche.js', 'son.js', 'installer.js', 'mes-sketchs.js',
  'ecrans/accueil.js', 'ecrans/communs.js', 'ecrans/films.js', 'ecrans/participants.js', 'ecrans/tournage.js', 'ecrans/reglages.js', 'ecrans/plateau.js', 'ecrans/inventer.js', 'sketchs/index.js', 'sketchs/compact.js', 'sketchs/lot2.js', 'sketchs/lot3.js', 'sketchs/lot4.js', 'sketchs/invites.js', ...SKETCHS.map((id) => `sketchs/${id}.js`),
  'manifest.json', 'police/baloo-2.woff2', 'captures/accueil.jpg', 'captures/liste.jpg', 'captures/storyboard.jpg', 'captures/plan.jpg', 'icons/icone-192.png', 'icons/icone-512.png', 'icons/icone-pleine-512.png', 'icons/logo.png', 'confidentialite.html', 'conditions.html'];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS.map((f) => new Request(f, { cache: 'reload' })))));
});

self.addEventListener('activate', (e) => e.waitUntil((async () => {
  // Seulement nos anciens caches : sur GitHub Pages, d'autres applications partagent la même adresse.
  for (const nom of await caches.keys()) if (nom.startsWith('studiopop-') && nom !== CACHE) await caches.delete(nom);
  await self.clients.claim();
})()));

self.addEventListener('fetch', (e) => {
  const requete = e.request;
  const url = new URL(requete.url);
  if (requete.method !== 'GET' || url.origin !== location.origin || url.pathname.endsWith('.php')) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      // Réseau faible : au bout de 3 s on prend la copie gardée, s’il y en a une.
      const attente = await cache.match(requete, { ignoreSearch: true }) ? AbortSignal.timeout(3000) : undefined;
      const reponse = await fetch(requete.url, { cache: 'no-cache', signal: attente });
      if (reponse.ok && !reponse.redirected) e.waitUntil(cache.put(requete, reponse.clone()));
      return reponse;
    } catch (erreur) {
      const garde = await cache.match(requete, { ignoreSearch: true }) ?? (requete.mode === 'navigate' ? await cache.match('./') : undefined);
      if (garde) return garde;
      throw erreur;
    }
  })());
});
