// Ouverture immédiate depuis la copie du téléphone. Changer le numéro de C installe toute la nouvelle version d'un coup.
const C = 'mokka-13', F = ['./','index.html','mokka.css','ronron.js','mokka.js','jeux.js','vivant.js','appli.js','jeu.webp','v-prom.webp','b-pelote.webp','v-vol.webp','mokka.webmanifest','gluten.woff2','nunito.woff2','icone-180.png','icone-192.png',...['ciel','mont','coll','foret'].flatMap(k => [0,1,2].map(n => `d-${k}${n}.webp`)),...['face','dodo','carton','coucou','assis','boule','chaton','patte','marche','tofu','plisse','dos','roi','vroum','plouf','maison','tofuor','victoire'].map(n => `s-${n}.webp`)];
// cache: 'reload' : sans lui, le navigateur peut ranger d'anciens fichiers avec les nouveaux.
addEventListener('install', e => { skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F.map(f => new Request(f, {cache: 'reload'}))))) });
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('mokka-') && x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope)) return;
  e.respondWith(caches.open(C).then(c => c.match(e.request, {ignoreSearch: true})).then(r => r || fetch(e.request)));
});
