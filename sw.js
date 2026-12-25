/* Service des notifications de l'appli Tréso MGR (à la racine : l'appli couvre tout ce site, Android attribue les notifications à la Tréso).
   Les notifications sont envoyées par le cerveau MGR (lot 3, 21/12/2026). Aucune donnée : seulement l'affichage. */
self.MGR_APPLI = { appli: 'treso', nom: 'Tréso MGR', accueil: '/', icone: '/icones/treso-logo-192.png', badge: '/icones/treso-badge-96.png' };
importScripts('/notifications/sw-commun.js');

/* « Partager vers › Tréso MGR » (25/12/2026) : les captures de la banque restent sur le téléphone, jamais envoyées ici ; l'appli les reprend
   puis les efface. Images seulement, 12 au plus ; un fichier trop vieux (1 h) est ignoré par l'appli. */
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'POST' || new URL(e.request.url).pathname !== '/partage') return;
  e.respondWith(e.request.formData().then(function (f) {
    var fs = f.getAll('captures').filter(function (x) { return x && /^image\//.test(x.type) && x.size < 15000000; }).slice(0, 12);
    return caches.delete('mgr-partage').then(function () { return caches.open('mgr-partage'); }).then(function (c) {
      return Promise.all(fs.map(function (x, i) { return c.put('/partage/' + i, new Response(x, { headers: { 'Content-Type': x.type, 'x-le': String(Date.now()) } })); }));
    });
  }).catch(function () {}).then(function () { return Response.redirect('/?page=accueil', 303); }));
});
