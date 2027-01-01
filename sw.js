// Ouverture immédiate depuis la copie du téléphone, mise à jour en arrière-plan pour la fois suivante.
const C = 'mokka-2', F = ['./','index.html','mokka.css','mokka.js','appli.js','mokka.webmanifest','gluten.woff2','nunito.woff2','icone-180.png','icone-192.png',...['tete','coucou','assis','boule','chaton','patte','marche','tofu','plisse','dos'].map(n => `s-${n}.webp`)];
addEventListener('install', e => { skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F))) });
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('mokka-') && x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope)) return;
  e.respondWith(caches.open(C).then(async c => {
    const garde = await c.match(e.request, {ignoreSearch: true});
    const reseau = fetch(e.request).then(r => { if (r.status === 200) c.put(e.request, r.clone()); return r });
    if (!garde) return reseau;
    e.waitUntil(reseau.catch(() => {})); return garde;
  }));
});
