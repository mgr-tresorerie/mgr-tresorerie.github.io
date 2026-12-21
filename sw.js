/* Service des notifications de l'appli Tréso MGR (à la racine : l'appli couvre tout ce site, Android attribue les notifications à la Tréso).
   Les notifications sont envoyées par le cerveau MGR (lot 3, 21/12/2026). Aucune donnée : seulement l'affichage. */
self.MGR_APPLI = { appli: 'treso', nom: 'Tréso MGR', accueil: '/', icone: '/icones/treso-logo-192.png', badge: '/icones/treso-badge-96.png' };
importScripts('/notifications/sw-commun.js');
