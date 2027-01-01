{
const $ = i => document.getElementById(i), M = memoire('mokka-carnet-');
// Nouveau départ, une seule fois par téléphone : les jeux repartent de zéro. Mercis, photo et stickers de mercis restent.
if (M.lire('depart', 0) < 1) { for (const k of ['prom','bourse','defis','record-vol','appris','stickers-vus','merci-paye']) try { localStorage.removeItem('mokka-carnet-' + k) } catch {} M.ecrire('depart', 1) }
const ico = (n, c = '') => `<svg viewBox="0 0 40 40" class="${c}"><use href="#i-${n}"/></svg>`;
const esc = t => t.replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
// fichier, nom, jours notés pour le gagner, légende
const S = [
 ['assis','Queue en point d’interrogation',0,'«\u00a0C’est à quel sujet\u00a0?\u00a0»'],
 ['coucou','Petite patte, grand secret',1,'«\u00a0J’ai rien dit.\u00a0»'],
 ['chaton','Sieste format mini',2,'Déjà très fort en oreillers.'],
 ['patte','La patte tendue',3,'«\u00a0Tu ne bouges plus. Je t’aime.\u00a0»'],
 ['boule','La brioche',5,'Dorée à point, encore tiède.'],
 ['marche','En patrouille',7,'Le jardin est sous contrôle.'],
 ['tofu','Le vol du tofu',10,'Pris sur le fait. Aucun regret.'],
 ['carton','La Boîte',12,'Elle est à sa taille. Il l’a décidé.'],
 ['plisse','Plissage de soleil',14,'Recharge en cours\u00a0: 82\u00a0%.'],
 ['dodo','Sourire de sieste',16,'Il rêve de toi. Ou de tofu.'],
 ['dos','Je connais le chemin',18,'Il ne connaît pas le chemin.'],
 ['face','Portrait officiel',21,'Encadré dans tous les bons salons.']];
const CARTES = {prom: 'Trois mondes, neuf tofus d’or et une maison à retrouver.', vol: 'Chut… personne ne regarde.'}, CLES = ['record-vol'];
// Stickers gagnés en jouant : fichier, nom, condition, légende, indice
const SJ = [
 ['roi','Le roi Concombre',() => balade().ouvert > 0,'Détrôné. Il boude dans le frigo.','Traverse le canyon'],
 ['vroum','Gros Vroum',() => balade().ouvert > 1,'Débranché pour de bon.','Traverse les ruines'],
 ['plouf','Plouf',() => balade().fini,'L’eau, c’est toujours non.','Traverse la grotte'],
 ['maison','Trois matins dehors',() => defis().n > 2,'Rentré à l’heure du goûter.','3 défis du jour'],
 ['tofuor','Le trésor',() => balade().or.every(Boolean),'Neuf tofus d’or. Il en a léché huit.','Les 9 tofus d’or'],
 ['victoire','Gravure de mode',() => bourse().a.length > 3,'Il ne sort plus sans chapeau.','4 tenues adoptées']];
const defis = () => { const d = M.lire('defis', null); return {n: Math.max(0, d?.n | 0), j: typeof d?.j === 'string' ? d.j : ''} };
// Avancée dans la promenade : niveaux ouverts et tofus d’or trouvés (3 par niveau)
const balade = () => { const b = M.lire('prom', null); return {ouvert: Math.min(2, Math.max(0, b?.ouvert | 0)), or: Array.from({length: 9}, (_, i) => b?.or?.[i] ? 1 : 0), fini: !!b?.fini} };
const notes = () => M.lire('notes', {}), nb = () => Object.keys(notes()).length, gagnes = () => S.filter(s => s[2] <= nb()), gagnesJeu = () => SJ.filter(s => s[2]());

/* Une tenue par jour, dessinée sur le repère du portrait (640 × 665) */
const B = 'stroke="#fff" stroke-width="22" paint-order="stroke" stroke-linejoin="round"';
const fleur = (x, y, r, c) => `<g transform="translate(${x} ${y})" fill="${c}">${[0,72,144,216,288].map(a => `<circle r="${r*.56}" cy="${-r*.62}" transform="rotate(${a})"/>`).join('')}<circle r="${r*.42}" fill="#ffcf5c"/></g>`;
const TENUES = {
 noeud: `<g transform="translate(470 92) rotate(20)"><path ${B} d="M0 0C-40-62-112-58-106 0s66 62 106 0c40 62 112 58 106 0S40-62 0 0z" fill="#ff6f9c"/><path d="M-20-8l-52-16M-20 8l-52 16M20-8l52-16M20 8l52 16" stroke="#c92f68" stroke-width="8" stroke-linecap="round"/><circle r="24" fill="#c92f68"/></g>`,
 fete: `<g transform="translate(312 92) rotate(-5)"><path ${B} d="M-84 30L0-160 84 30q-84 34-168 0z" fill="#a78bfa"/><path d="M-62-20l112 44M-38-74l92 36M-15-126l34 14" stroke="#ffcf5c" stroke-width="17"/><g fill="#ff6f9c"><circle cy="-164" r="27"/><circle cx="-76" cy="32" r="18"/><circle cx="-38" cy="44" r="18"/><circle cy="48" r="18"/><circle cx="38" cy="44" r="18"/><circle cx="76" cy="32" r="18"/></g></g>`,
 fleurs: `<path d="M196 132q120-66 232-10" fill="none" stroke="#fff" stroke-width="86" stroke-linecap="round"/><path d="M196 132q120-66 232-10" fill="none" stroke="#7cc79a" stroke-width="22"/>${fleur(200,128,40,'#ff8fb1')}${fleur(256,104,34,'#fff0c9')}${fleur(316,94,44,'#a78bfa')}${fleur(376,100,34,'#ffd1dc')}${fleur(430,124,40,'#ff8fb1')}`,
 lunettes: `<g transform="translate(5 -96) scale(1.060)"><g fill="#ff6f9c" ${B}><path d="M226 515C96 432 142 356 190 368c26 6 36 28 36 28s10-22 36-28c48-12 94 64-36 147z"/><path d="M424 515c-130-83-84-159-36-147 26 6 36 28 36 28s10-22 36-28c48-12 94 64-36 147z"/></g><path d="M284 408q42-20 82 0" fill="none" stroke="#c92f68" stroke-width="15"/><path d="M168 412q4-18 20-20M366 412q4-18 20-20" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/></g>`,
 couronne: `<g transform="translate(314 108) rotate(-3)"><path ${B} d="M-104 32l-16-112 62 46 58-82 58 82 62-46-16 112q-104 30-208 0z" fill="#ffcf5c"/><path d="M-100 6q100 28 200 0" fill="none" stroke="#e89b2c" stroke-width="10"/><g fill="#ff6f9c"><circle cy="-112" r="15"/><circle cx="-118" cy="-82" r="13"/><circle cx="118" cy="-82" r="13"/><path d="M0 6c-34-24-16-46 0-28 16-18 34 4 0 28z"/></g></g>`,
 fraise: `<g transform="translate(314 92)"><path ${B} d="M-118 40c0-96 52-132 118-132S118-56 118 40q-118 42-236 0z" fill="#ff5f7f"/><path d="M-62-62q62-50 124 0l-26 8-8 28-28-20-28 20-8-28z" fill="#6cc08b"/><path d="M0-90q-2-28 18-38" stroke="#6cc08b" stroke-width="14" fill="none" stroke-linecap="round"/><g fill="#fff3c9"><ellipse cx="-72" cy="0" rx="6" ry="9"/><ellipse cx="-24" cy="12" rx="6" ry="9"/><ellipse cx="28" cy="2" rx="6" ry="9"/><ellipse cx="76" cy="8" rx="6" ry="9"/></g></g>`,
 feuille: `<g transform="translate(330 108) rotate(14)"><path ${B} d="M0 20C-92-4-70-112 0-142 70-112 92-4 0 20z" fill="#ef8a3c"/><path d="M0 26V-104M0-20l-38-26M0-20l38-26M0-58l-27-20M0-58l27-20" stroke="#b9551d" stroke-width="8" fill="none" stroke-linecap="round"/></g>`,
 noel: `<g transform="translate(312 100)"><path ${B} d="M-112 20Q-60-150 60-148q86 4 96 86-44-32-66-20 22 50 22 102z" fill="#e6395f"/><path d="M-112 26q112-34 226 0" stroke="#fff" stroke-width="46" fill="none" stroke-linecap="round"/><circle cx="156" cy="-58" r="30" fill="#fff"/></g>`,
 chef: `<g transform="translate(312 104)"><path stroke="#b9a5dd" stroke-width="26" paint-order="stroke" stroke-linejoin="round" d="M-92 26V-44c-66-14-62-106 6-104 14-58 158-58 172 0 68-2 72 90 6 104V26q-92 26-184 0z" fill="#fffdf8"/><path d="M-92-16q92 28 184 0" stroke="#d9cbef" stroke-width="10" fill="none"/><path d="M-40-46v-44M0-40v-56M40-46v-44" stroke="#d9cbef" stroke-width="9" stroke-linecap="round"/></g>`,
 pirate: `<g transform="translate(312 104) rotate(-3)"><path ${B} d="M-176 2Q-120-52-96-116 0-168 96-116q24 64 80 118Q90 52 0 34-90 52-176 2z" fill="#4a2a63"/><path d="M-168 0Q-90 42 0 24 90 42 168 0" stroke="#ffcf5c" stroke-width="13" fill="none" stroke-linecap="round"/><g fill="#fff"><ellipse cy="-36" rx="28" ry="22"/><ellipse cx="-34" cy="-62" rx="11" ry="15"/><ellipse cx="34" cy="-62" rx="11" ry="15"/><ellipse cx="-12" cy="-80" rx="11" ry="15"/><ellipse cx="12" cy="-80" rx="11" ry="15"/></g></g>`,
 magicien: `<g transform="translate(312 104) rotate(4)"><path ${B} d="M-170 16Q-90-10-78-34L6-196q40 6 62 46l-24 6 40 110q14 26 90 50-172 50-344 0z" fill="#6a4fc0"/><path d="M-84-28q84 34 168 0l6 26q-90 34-182 0z" fill="#ff6f9c"/><g fill="#ffcf5c"><path d="M-8-112l8 17 18 2-13 13 3 18-16-9-16 9 3-18-13-13 18-2z"/><circle cx="34" cy="-64" r="9"/><circle cx="-38" cy="-58" r="7"/></g></g>`,
 ange: `<g transform="translate(314 30)"><ellipse rx="112" ry="34" fill="none" stroke="#fff" stroke-width="44"/><ellipse rx="112" ry="34" fill="none" stroke="#ffc62e" stroke-width="24"/><path d="M-84-18Q-30-38 30-34" stroke="#fff6cf" stroke-width="8" fill="none" stroke-linecap="round"/></g>`
};
function tenueDu(d) {
  const k = (d.getMonth() + 1) + '-' + d.getDate();
  return {'12-31':'fete','1-1':'fete','2-14':'lunettes','6-21':'fete','12-24':'noel','12-25':'noel'}[k] || ['noeud','fleurs','lunettes','couronne','fraise','feuille'][jourNum(d) % 6];
}

/* Petites explosions de douceur */
function pluie(x, y, n = 6, quoi = ['coeur'], ampl = 110) {
  if (calme) n = 1;
  for (let i = 0; i < n; i++) { const a = -Math.PI/2 + (Math.random() - .5) * 2.600, r = ampl * (.6 + Math.random()*.7), d = document.createElement('div');
    d.className = 'vol'; d.innerHTML = ico(quoi[i % quoi.length]); d.style.cssText = `left:${x-15}px;top:${y-15}px;--x:${Math.cos(a)*r}px;--y:${Math.sin(a)*r}px;--a:${Math.random()*100-50}deg;animation-delay:${i*35}ms`; document.body.append(d); setTimeout(() => d.remove(), 1400 + i*35) }
}

/* La garde-robe : une seule bourse de croquettes pour toute l'appli, et les chapeaux se portent partout */
const ARTICLES = [['feuille','La feuille tombée',20],['noeud','Le grand nœud',30],['fleurs','Couronne de fleurs',40],['fete','Chapeau de fête',50],['fraise','Bonnet fraise',60],['lunettes','Lunettes cœur',70],['chef','Toque de chef',80],['noel','Bonnet de Noël',90],['pirate','Tricorne pirate',110],['magicien','Chapeau de magicien',130],['ange','Auréole (menteur)',150],['couronne','Couronne du roi',200]];
const bourse = () => { const b = M.lire('bourse', null); return {c: Math.max(0, b?.c | 0), a: ARTICLES.map(x => x[0]).filter(k => b?.a?.includes?.(k)), porte: b?.a?.includes?.(b.porte) ? b.porte : ''} };
const gagneCroq = n => { const b = bourse(); b.c += n; M.ecrire('bourse', b); montreBourse() };
const montreBourse = () => { const c = bourse().c; document.querySelectorAll('.combien').forEach(e => e.textContent = c) };
const tenuePortee = () => bourse().porte || tenueDu(new Date());
const dessinTenue = k => `<g transform="translate(-8 34)">${TENUES[k]}</g>`;
// Le même dessin sert au portrait, au héros de La promenade et au voleur de tofu
function habille() { const k = tenuePortee(), img = new Image(); img.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640" viewBox="0 -120 640 640">${dessinTenue(k)}</svg>`); Jeux.prom.coiffe = {img, yeux: k === 'lunettes'}; $('tenue').innerHTML = dessinTenue(k) }
function boutique() {
  const b = bourse(), vign = k => `<span class="tete"><img src="s-face.webp" alt=""><svg viewBox="0 0 640 665" aria-hidden="true">${dessinTenue(k)}</svg></span>`;
  $('rayon').innerHTML = `<button data-k="" class="${b.porte ? '' : 'porte'}">${vign(tenueDu(new Date()))}<b>Surprise du jour</b><small>${b.porte ? 'Mettre' : 'Porté'}</small></button>` + ARTICLES.map(([k, n, p]) => { const a = b.a.includes(k); return `<button data-k="${k}" class="${b.porte === k ? 'porte' : a ? '' : b.c >= p ? 'pouvoir' : 'cher'}">${vign(k)}<b>${n}</b><small>${b.porte === k ? 'Porté' : a ? 'Mettre' : poissonnet + p}</small></button>` }).join('');
  montreBourse();
}
const poissonnet = '<svg viewBox="0 0 40 28" class="pn"><path d="M27 4C17 4 13 9 10 12L3 6q-2 8 0 16l7-6c3 3 7 8 17 8q11-3 11-10T27 4z" fill="#ffc62e" stroke="#4a2a63" stroke-width="2.600" stroke-linejoin="round"/><circle cx="29" cy="12" r="2.300" fill="#4a2a63"/></svg>';
document.querySelectorAll('.bourse').forEach(e => { e.innerHTML = poissonnet + '<b class="combien"></b>' + (e.dataset.mot || ''); e.onclick = () => { Son.pop(); $('mot').textContent = 'Les croquettes se gagnent en jouant, et en offrant tes mercis.'; boutique(); $('boutique').showModal(); $('rayon').scrollTop = 0 } });
$('rayon').onclick = e => { const t = e.target.closest('button'); if (!t) return; const k = t.dataset.k, b = bourse(), x = ARTICLES.find(a => a[0] === k), r = t.getBoundingClientRect();
  if (k && !b.a.includes(k)) { if (b.c < x[2]) { Son.pop(); $('mot').textContent = `Encore ${x[2] - b.c} croquettes. Mokka fait les yeux doux.`; return } b.c -= x[2]; b.a.push(k); b.porte = k; Son.or(); Son.miaou(); pluie(r.x + r.width/2, r.y + r.height/2, 14, ['etoile','coeur'], 170); $('mot').textContent = 'Adopté\u00a0! Mokka le porte partout, même en promenade.' }
  else { b.porte = k; Son.pop(); $('mot').textContent = k ? 'Très chic. Il fait semblant de ne pas le savoir.' : 'Une tenue différente chaque jour.' }
  M.ecrire('bourse', b); eveil = Date.now(); habille(); carte(); boutique() };
$('range').onclick = () => $('boutique').close(); $('boutique').addEventListener('close', nouveauSticker);

/* Accueil */
// Sa journée : réveillé le matin, sieste, boîte en fin d'après-midi, couché le soir. Un gros câlin le réveille un moment.
let eveil = 0; const moment = h => Date.now() - eveil < 9e4 ? 'face' : h < 6 || h >= 20 ? 'boule' : h < 13 ? 'face' : h < 16 ? 'boule' : h < 18 ? 'face' : 'carton';
// La place est réservée avant que l'image arrive, pour que la page ne saute pas
const FORME = {'face':'640/665','boule':'756/541','carton':'622/468','coucou':'641/957'}; for (const n of ['face','boule','carton']) new Image().src = `s-${n}.webp`;
const FAIT = {boule: h => h >= 20 || h < 6 ? 'Chut, il dort. Caresse-le.' : 'C’est l’heure de la sieste.', carton: () => 'Il est dans sa boîte. Très occupé.', face: () => ''};
let affiche, caresses = 0, calT, mot = 0;
function aujourdhui() {
  const d = new Date(), h = d.getHours(), m = h < 6 || h >= 21 ? 'nuit' : h < 11 ? 'matin' : h < 18 ? 'jour' : 'soir';
  document.body.dataset.h = m; affiche = jourCle();
  $('salut').textContent = {nuit:'Douce nuit, Alice', matin:'Bonjour Alice', jour:'Coucou Alice', soir:'Bonsoir Alice'}[m];
  $('cal').innerHTML = d.getDate() + `<small>${d.toLocaleDateString('fr-FR', {month:'short'})}</small>`;
  habille(); montreBourse();
  const n = notes(), lundi = new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7, 12);
  $('sem').innerHTML = [...'LMMJVSD'].map((l, i) => { const c = jourCle(new Date(lundi.getFullYear(), lundi.getMonth(), lundi.getDate() + i, 12)); const d = ico('patte') + l; return `<li class="${n[c] ? 'ok' : ''} ${c === affiche ? 'auj' : ''}">${n[c] ? `<button data-j="${c}" aria-label="Relire ${dateFr(c)}">${d}</button>` : d}</li>` }).join('');
  carte(); jauge();
  const s = souvenir(); $('souv').hidden = !s;
}
const pattes = '<svg class="pt" viewBox="0 0 72 78"><use href="#patounes"/></svg><svg class="pt" viewBox="0 0 72 78"><use href="#patounes"/></svg>';
let ouvert = M.lire('ouvert', '');
function carte() {
  const vu = ouvert === jourCle(); const h = new Date().getHours(), p = moment(h), c = vu && p !== 'face'; $('chat').classList.toggle('mini', !vu); $('auj').classList.toggle('couche', c); $('auj').classList.toggle('boite', p === 'carton'); $('zzz').hidden = !vu || p !== 'boule';
  const src = vu ? `s-${p}.webp` : 's-coucou.webp'; $('img').style.aspectRatio = FORME[vu ? p : 'coucou']; if (!$('img').src.endsWith(src)) $('img').src = src; vu ? Vivant.montre($('viv'), $('img'), p) : Vivant.cache($('viv'), $('img')); $('tenue').style.display = vu && !c ? '' : 'none';
  if (vu && FAIT[p](h)) $('salut').textContent = FAIT[p](h);
  if (vu) $('carte').innerHTML = pattes + `<div class="plie"><h2>Merci du jour</h2><p>${esc(merciDu())}</p></div><hr><div class="plie"><h2>Élan du jour</h2><p>${esc(elanDu())}</p></div>`;
  else $('carte').innerHTML = `<button class="sceau" id="ouvre">${ico('patte')}Chut… j’ai un mot pour toi</button>`;
}
$('carte').onclick = e => { const b = e.target.closest('#ouvre'); if (!b) return; const r = b.getBoundingClientRect(); ouvert = jourCle(); M.ecrire('ouvert', ouvert); Son.or(); pluie(r.x + r.width/2, r.y + 30, 12, ['coeur','etoile','tofu'], 170); carte() };
const jauge = () => $('jauge').innerHTML = [4,3,2,1,0].map(i => `<svg viewBox="0 0 40 40" class="${caresses/5 > i ? 'p' : ''}"><path d="M20 35C-3 20 6 5 14 7c4 1 6 5 6 5s2-4 6-5c8-2 17 13-6 28z"/></svg>`).join('');
// On le caresse en glissant le doigt, ou par petites touches
let px = 0, py = 0, der = 0;
function caresse(x, y, force = 1) {
  const c = $('chat'); c.classList.add('calin'); clearTimeout(calT); calT = setTimeout(() => c.classList.remove('calin'), 900);
  Son.ronron(1.500); caresses += force; pluie(x, y, 2);
  if (caresses >= 25) { caresses = 0; Son.miaou(); pluie(x, y, 16, ['coeur','etoile'], 210); if ($('auj').classList.contains('couche')) { eveil = Date.now(); carte() } $('salut').textContent = COUCOUS[mot++ % COUCOUS.length]; setTimeout(() => { if (!document.hidden) aujourdhui() }, 3200) }
  jauge();
}
const frotte = (e, dx, dy) => { const r = $('viv').hidden ? null : $('img').getBoundingClientRect(); if (r) Vivant.touche((e.clientX-r.left)/r.width, (e.clientY-r.top)/r.height, dx/r.width, dy/r.height) };
let lx = 0, ly = 0;
$('chat').onpointerdown = e => { px = lx = e.clientX; py = ly = e.clientY; frotte(e, 0, 7); caresse(px, py, 2) };
$('chat').onpointermove = e => { if (!e.buttons && e.pointerType === 'mouse') return; if (Math.hypot(e.clientX-lx, e.clientY-ly) > 7) { frotte(e, e.clientX-lx, e.clientY-ly); lx = e.clientX; ly = e.clientY } if (Math.hypot(e.clientX - px, e.clientY - py) > 26 && performance.now() - der > 90) { px = e.clientX; py = e.clientY; der = performance.now(); caresse(px, py) } };
$('chat').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { const r = $('chat').getBoundingClientRect(); caresse(r.x + r.width/2, r.y + r.height/2, 2) } };
if (surIphone() && !installee() && !M.lire('astuce', false)) { const a = document.createElement('div'); a.className = 'ici'; a.innerHTML = 'Pour installer Mokka : dans Safari, touche Partager, puis «\u00a0Sur l’écran d’accueil\u00a0». Ouvre-le ensuite depuis son icône.<button>D’accord</button>'; a.querySelector('button').onclick = () => { M.ecrire('astuce', true); a.remove() }; $('ici').append(a) }

/* Souvenirs : ses mercis reviennent, un an, un mois ou une semaine plus tard */
const ilya = (a, m, j) => { const d = new Date(), q = new Date(d.getFullYear()-a, d.getMonth()-m, d.getDate()-j, 12); return (a || m) && q.getDate() !== d.getDate() ? '' : jourCle(q) };
function souvenir(autre = 0) {
  const n = notes(), vieux = Object.keys(n).filter(j => j <= ilya(0,0,7)).sort(); if (!vieux.length) return null;
  if (!autre) for (const [k, t] of [[ilya(1,0,0),'Il y a un an'],[ilya(0,6,0),'Il y a six mois'],[ilya(0,3,0),'Il y a trois mois'],[ilya(0,1,0),'Il y a un mois'],[ilya(0,0,7),'Il y a une semaine']]) if (n[k]) return {j: k, t};
  return {j: vieux[(jourNum()*7 + autre) % vieux.length], t: ''};
}
function montreJour(s, suite) { const n = notes()[s.j] || [], d = dateFr(s.j); $('mt').textContent = s.t || d[0].toUpperCase() + d.slice(1); $('ms').textContent = s.j === jourCle() ? 'Aujourd’hui, tu as dit merci pour' : 'Tu disais merci pour'; $('ml').innerHTML = n.map((t, i) => t ? `<li>${ico(['soleil','coeur','etoile'][i])}<span>${esc(t)}</span></li>` : '').join(''); $('mplus').hidden = !suite || Object.keys(notes()).filter(j => j <= ilya(0,0,7)).length < 2; if (!$('memo').open) $('memo').showModal() }
let autreS = 0; $('souv').onclick = () => { autreS = 0; Son.pop(); Son.ronron(5, .7); montreJour(souvenir(), true) };
$('mplus').onclick = () => { Son.pop(); montreJour(souvenir(++autreS), true) }; $('mok').onclick = () => $('memo').close(); $('memo').onclick = e => { if (e.target === $('memo')) $('memo').close() };
$('sem').onclick = e => { const b = e.target.closest('button'); if (b) { Son.pop(); montreJour({j: b.dataset.j, t: ''}, false) } };

/* Mercis */
const champs = [0,1,2].map(i => $('g' + i)), TONS = ['#ffe7a8','#d5f2e3','#e6d9ff','#ffd9e4'], ICO = ['soleil','coeur','etoile'];
const etatCopie = () => { const d = M.lire('copie', ''); $('ce').textContent = d ? `Dernière copie : ${dateFr(d, {day:'numeric', month:'long', year:'numeric'})}.` : 'Garde une copie de tes mercis et de ta photo, au cas où ton téléphone fait une bêtise.' };
function mercis() {
  const n = notes(), auj = n[jourCle()] || [], br = M.lire('brouillon', null), js = Object.keys(n).sort().reverse();
  champs.forEach((c, i) => c.value = (br?.j === jourCle() ? br.t[i] : auj[i]) || '');
  etatCopie(); $('garder').textContent = auj.length ? 'Mettre à jour' : 'Offrir à Mokka';
  $('liste').innerHTML = js.map((j, k) => `<article class="note" style="--k:${TONS[k % 4]};--r:${[-.8,.7,-.4,1][k % 4]}deg"><header>${j === jourCle() ? 'Aujourd’hui' : dateFr(j)}<button data-j="${j}">Effacer</button></header><ul>${n[j].map((t, i) => t ? `<li>${ico(ICO[i])}<span>${esc(t)}</span></li>` : '').join('')}</ul></article>`).join('') || '<p class="vide">Tes mercis viendront se coller ici.</p>';
}
champs.forEach(c => c.oninput = () => M.ecrire('brouillon', {j: jourCle(), t: champs.map(c => c.value)}));
$('f').onsubmit = e => {
  e.preventDefault(); const t = champs.map(c => c.value.trim()); if (!t.some(Boolean)) return champs[0].focus();
  const avant = gagnes().length, n = notes(), paye = M.lire('merci-paye', '') !== jourCle(); n[jourCle()] = t;
  if (!M.ecrire('notes', n)) { $('garder').textContent = 'Impossible de garder ici'; return }
  M.ecrire('brouillon', null); document.activeElement?.blur(); const r = $('garder').getBoundingClientRect(); pluie(r.x + r.width/2, r.y, 12, ICO, 180); Son.ronron(); if (paye) { M.ecrire('merci-paye', jourCle()); gagneCroq(10) } mercis();
  if (gagnes().length > avant) setTimeout(() => { Son.or(); voir('album'); montre(gagnes().at(-1), 'Nouveau sticker\u00a0! ') }, 700);
  else { $('garder').textContent = paye ? 'Prrrr\u00a0! +10 croquettes' : 'Prrrr, merci\u00a0!'; setTimeout(mercis, 1600) }
};
$('liste').onclick = e => { const b = e.target.closest('button'); if (!b) return;
  if (!b.dataset.ok) { b.dataset.ok = 1; b.textContent = 'Effacer vraiment\u00a0?'; setTimeout(() => { if (b.isConnected) { delete b.dataset.ok; b.textContent = 'Effacer' } }, 3000); return }
  const n = notes(); delete n[b.dataset.j]; M.ecrire('notes', n); mercis() };

/* Album */
// Les stickers de jeu se montrent une fois, dès qu'on revient au calme
function nouveauSticker() { const vus = M.lire('stickers-vus', []), s = gagnesJeu().find(s => !vus.includes(s[0])); if (!s) return; M.ecrire('stickers-vus', [...vus, s[0]]); setTimeout(() => { if (joue || $('calin').open) return; Son.or(); montre(s, 'Nouveau sticker\u00a0! ') }, 900) }
function montre(s, avant = '') { $('zi').src = `s-${s[0]}.webp`; $('zt').textContent = s[1]; $('zp').textContent = avant + s[3]; if (!$('zoom').open) $('zoom').showModal(); pluie(innerWidth/2, innerHeight/2, avant ? 16 : 6, ['coeur','etoile'], 220) }
$('zf').onclick = () => $('zoom').close(); $('zoom').onclick = e => { if (e.target === $('zoom')) $('zoom').close() };
function album() {
  const n = nb(), s = S.find(s => s[2] > n), r = s && s[2] - n, ph = M.lire('photo', null), g = gagnes().length + gagnesJeu().length, tout = S.length + SJ.length;
  $('etat').textContent = s ? `${g} sticker${g > 1 ? 's' : ''} sur ${tout}. Le prochain dans ${r} jour${r > 1 ? 's' : ''} noté${r > 1 ? 's' : ''}.` : g < tout ? `${g} stickers sur ${tout}. Les derniers se gagnent en jouant.` : 'Album complet\u00a0! Mokka ronronne de fierté.';
  $('prog').style.width = g / tout * 100 + '%';
  $('page').innerHTML = `<label class="pola">${ph ? '<img alt="Ta photo avec Mokka">Alice et Mokka' : ico('coeur','ic') + '<br>Ajoute ta photo avec Mokka'}<small>${ph ? 'Toucher pour la changer' : 'Elle reste sur ton téléphone.'}</small><input type="file" accept="image/*" id="photo"></label>` +
    S.map((s, i) => { const r = `--r:${[-5,4,-3,6,3,-4,5,-6,-2,3,-4,5][i]}deg`; return s[2] <= n ? `<button class="stk" data-i="${i}" style="${r}"><img src="s-${s[0]}.webp" alt="">${s[1]}</button>` : `<div class="stk non" style="${r}"><img src="s-${s[0]}.webp" alt="">${s[2]} jour${s[2] > 1 ? 's' : ''} de mercis</div>` }).join('') + '<h2>Gagnés en jouant</h2>' +
    SJ.map((s, i) => { const r = `--r:${[-4,5,-3,4,-5,3][i]}deg`, im = `<img src="s-${s[0]}.webp" alt="">`; return s[2]() ? `<button class="stk" data-s="${i}" style="${r}">${im}${s[1]}</button>` : `<div class="stk non" style="${r}">${im}${s[4]}</div>` }).join('');
  if (ph) $('page').querySelector('.pola img').src = ph;
  $('photo').onchange = async e => { const f = e.target.files[0]; if (!f) return; const u = URL.createObjectURL(f), im = new Image(); im.src = u;
    try { await im.decode(); const k = Math.min(1, 1000/Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = im.naturalWidth*k; c.height = im.naturalHeight*k; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); const ok = M.ecrire('photo', c.toDataURL('image/jpeg', .82)); album(); if (!ok) $('etat').textContent = 'Cette photo n’a pas pu être gardée.' }
    catch { $('etat').textContent = 'Cette photo ne s’ouvre pas. Essaie avec une autre.' } URL.revokeObjectURL(u) };
}
$('page').onclick = e => { const b = e.target.closest('button'); if (b) { Son.pop(); montre(b.dataset.s ? SJ[b.dataset.s] : S[b.dataset.i]) } };

/* Une copie à ranger dans Fichiers : mercis, photo et records */
$('copier').onclick = async () => {
  const d = jourCle(), t = JSON.stringify({mokka: 1, jour: d, notes: notes(), photo: M.lire('photo', null), records: CLES.map(k => M.lire(k, 0)), prom: balade(), bourse: bourse(), defis: defis()});
  const f = new File([t], `mokka-${d}.txt`, {type: 'text/plain'}); let ok = true;
  if (navigator.canShare?.({files: [f]})) { try { await navigator.share({files: [f]}) } catch (e) { ok = false; if (e.name !== 'AbortError') ok = telecharge(f) } } else ok = telecharge(f);
  if (ok) { M.ecrire('copie', d); etatCopie(); Son.or() }
};
function telecharge(f) { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); return true }
$('remettre').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return; let c; try { c = JSON.parse(await f.text()) } catch {}
  if (c?.mokka !== 1 || typeof c.notes !== 'object' || !c.notes) { $('ce').textContent = 'Ce fichier n’est pas une copie de Mokka. Rien n’a changé.'; return }
  // On ajoute ce qui manque, sans jamais remplacer ce qui est déjà sur le téléphone
  const n = notes(); let plus = 0; for (const [j, t] of Object.entries(c.notes)) if (/^\d{4}-\d\d-\d\d$/.test(j) && Array.isArray(t) && !n[j]) { const p = [0,1,2].map(i => typeof t[i] === 'string' ? t[i].slice(0, 160) : ''); if (p.some(Boolean)) { n[j] = p; plus++ } }
  let ok = M.ecrire('notes', n); if (!M.lire('photo', null) && /^data:image\/jpeg;base64,[\w+/=]+$/.test(c.photo || '')) ok = M.ecrire('photo', c.photo) && ok;
  CLES.forEach((k, i) => { const v = Number(c.records?.[i]); if (v > M.lire(k, 0)) M.ecrire(k, Math.floor(v)) });
  if (c.prom && typeof c.prom === 'object') { const a = balade(), b = c.prom; M.ecrire('prom', {ouvert: Math.min(2, Math.max(a.ouvert, b.ouvert | 0)), or: a.or.map((v, i) => v || (b.or?.[i] ? 1 : 0)), fini: a.fini || !!b.fini}) }
  if (c.bourse && typeof c.bourse === 'object') { const a = bourse(), b = c.bourse; M.ecrire('bourse', {c: Math.max(a.c, Math.min(99999, b.c | 0)), a: [...new Set([...a.a, ...(Array.isArray(b.a) ? b.a : [])])], porte: a.porte || (typeof b.porte === 'string' ? b.porte : '')}) }
  if (c.defis && typeof c.defis === 'object') { const a = defis(); M.ecrire('defis', {n: Math.max(a.n, Math.min(9999, c.defis.n | 0)), j: a.j || (typeof c.defis.j === 'string' ? c.defis.j : '')}) }
  habille(); montreBourse();
  mercis(); $('ce').textContent = !ok ? 'La copie n’a pas pu être remise en entier : il manque de la place.' : plus ? `${plus} jour${plus > 1 ? 's' : ''} de mercis retrouvé${plus > 1 ? 's' : ''}\u00a0!` : 'Tout était déjà là.'; if (ok) Son.ronron();
};

/* Dure journée : Mokka ronronne et respire avec elle */
const DOUX = ['Tu n’as rien à réussir, là, tout de suite.','Pose ton téléphone sur ton ventre. Fais comme si c’était moi.','Ce que tu ressens a le droit d’être là.','Tu peux pleurer. Mon poil sèche vite.','On ne règle rien ce soir. On respire, c’est tout.','Tu as déjà traversé des journées comme ça. Je m’en souviens, j’étais sur tes genoux.','Bois un verre d’eau. Un grand. Je t’attends.','Tu n’es pas une charge. Moi je pèse cinq kilos et tu me portes quand même.','Mets un plaid. C’est un ordre médical félin.','Si c’est trop lourd pour ce soir, appelle quelqu’un que tu aimes. Moi je ne sais pas téléphoner.'];
let douxI = 0, souffle = 0, veilleur;
const doux = () => { $('dm').textContent = DOUX[douxI++ % DOUX.length]; $('dm').style.animation = 'none'; void $('dm').offsetWidth; $('dm').style.animation = '' };
// quatre temps pour inspirer, six pour souffler
function respire(inspire) { clearTimeout(souffle); if (!$('calin').open || document.hidden) return; $('calin').dataset.s = inspire ? 'in' : 'out'; $('ds').textContent = inspire ? 'Inspire…' : 'Souffle…'; Son.ronron(14, 1); Son.volume(inspire ? .55 : 1, inspire ? 2.500 : 1.200); souffle = setTimeout(respire, inspire ? 4000 : 6000, !inspire) }
$('dur').onclick = async () => { douxI = Math.floor(Math.random()*DOUX.length); doux(); $('calin').showModal(); Son.ronron(14, .9); delete $('calin').dataset.s; $('ds').textContent = 'Viens là.'; souffle = setTimeout(respire, 2200, true); try { veilleur = await navigator.wakeLock?.request('screen') } catch {} };
$('encore').onclick = () => { doux(); const r = $('dd').getBoundingClientRect(); pluie(r.x + r.width/2, r.y + r.height/2, 5, ['coeur'], 150) };
$('mieux').onclick = () => $('calin').close();
$('calin').addEventListener('close', () => { Son.chut(1.400); clearTimeout(souffle); veilleur?.release?.().catch?.(() => {}); veilleur = null; $('salut').textContent = 'Je reste à côté.'; setTimeout(() => { if (!document.hidden && !$('auj').hidden) aujourdhui() }, 3500) });

/* Jeux : Mokka joue seul derrière le menu, puis c'est à elle */
const cv = $('cv'), g = cv.getContext('2d'); let qui = null, J = null, joue = false, rid = 0, prec = 0;
const temoin = document.createElement('i'); temoin.style.cssText = 'position:absolute;visibility:hidden;padding-top:env(safe-area-inset-top)'; document.body.append(temoin);
function taille() { const r = cv.getBoundingClientRect(); if (!r.width) return; const k = Math.min(devicePixelRatio || 1, 2); cv.width = r.width*k; cv.height = r.height*k; g.setTransform(k,0,0,k,0,0); Jeux.cadre(g, r.width, r.height, document.querySelector('nav').getBoundingClientRect().top, parseFloat(getComputedStyle(temoin).paddingTop) || 0) }
new ResizeObserver(taille).observe(cv);
function boucle(n) {
  if ($('jeu').hidden || !qui) return; const dt = Math.min(.034, Math.max(0, (n - prec)/1000)), j = Jeux[qui]; prec = n;
  const suite = pause || j.maj(J, dt, !joue); g.clearRect(0, 0, cv.width, cv.height); j.dessin(J);
  if (joue) { j.hud(J); if (qui === 'prom') { charge(); guide() } if (!suite) fin() } rid = requestAnimationFrame(boucle);
}
const lance = () => { cancelAnimationFrame(rid); prec = performance.now(); rid = requestAnimationFrame(boucle) };
let niv = 0, pause = false;
const scene = v => { joue = v; document.body.classList.toggle('plateforme', v && qui === 'prom'); $('pad').hidden = $('stop').hidden = !(v && qui === 'prom') };
function choix() { qui = null; scene(false); cancelAnimationFrame(rid); g.clearRect(0, 0, cv.width, cv.height); $('menu').hidden = true; $('choix').hidden = false; $('cv').hidden = true;
  const n = balade().or.reduce((a, b) => a + b), r = M.lire('record-vol', 0), infos = {prom: defis().j !== jourCle() ? (n ? `${n} tofu${n > 1 ? 's' : ''} d’or sur 9. ` : '') + 'Un défi t’attend aujourd’hui\u00a0!' : `Défi du jour réussi. ${n} tofu${n > 1 ? 's' : ''} d’or sur 9`, vol: r ? `Ton record : ${r}` : ''};
  $('cartes').innerHTML = Object.keys(CARTES).map(k => `<button data-j="${k}"><img src="v-${k}.webp" alt=""><span><b>${Jeux[k].titre}</b>${infos[k] || CARTES[k]}</span></button>`).join('') }
function niveaux() { const p = balade(); $('niv').hidden = qui !== 'prom'; if (qui !== 'prom') return;
  $('niv').innerHTML = Jeux.prom.noms.map((m, i) => `<button data-n="${i}" ${i > p.ouvert ? 'disabled' : ''} ${i === niv ? 'aria-current="true"' : ''}><b>${i > p.ouvert ? ico('patte') : i+1}</b>${m}<span aria-label="${p.or.slice(i*3, i*3+3).reduce((a, b) => a + b)} tofus d’or sur 3">${[0,1,2].map(k => `<i class="${p.or[i*3+k] ? 'ok' : ''}"></i>`).join('')}</span></button>`).join('') + (() => { const d = Jeux.prom.theme(3), h = Jeux.prom.humeurs[d.humeur], fait = defis().j === jourCle(); return `<button data-n="3" class="defi" ${niv === 3 ? 'aria-current="true"' : ''}>${ico('soleil')}<b>Défi du jour</b><em>${h[0]}</em><small>${fait ? 'Réussi' : '+15'}</small></button>` })() }
const neuf = cp => { pause = false; J = qui === 'prom' ? Jeux.prom.neuf(niv, cp) : Jeux[qui].neuf() };
function menu(k) { qui = k; if (k === 'prom') niv = balade().ouvert; scene(false); $('choix').hidden = true; $('cv').hidden = false; taille(); neuf(); reprise = null; $('jt').textContent = Jeux[k].titre; $('jp').textContent = Jeux[k].aide; $('go').textContent = 'Jouer'; niveaux(); $('menu').hidden = false; lance() }
let reprise = null, pertes = 0;
function fin() {
  const avant = J, n = Jeux[qui].score(avant); let titre, mot, bouton = 'Rejouer'; reprise = null;
  if (qui === 'prom') {
    const p = balade(), t = avant.or.reduce((a, b) => a + b);
    if (avant.gagne && niv === 3) { const d = defis(), neuve = d.j !== jourCle(), plus = (neuve ? 15 : 0); if (neuve) M.ecrire('defis', {n: d.n+1, j: jourCle()}); gagneCroq(n + plus); titre = 'Défi réussi\u00a0!'; mot = `${n + plus} croquettes dans la bourse. ` + (neuve ? 'Un autre défi t’attend demain.' : 'Encore mieux que tout à l’heure.') } else
    if (avant.gagne) { let neufs = 0; avant.or.forEach((v, i) => { if (v && !p.or[niv*3+i]) { p.or[niv*3+i] = 1; neufs++ } }); gagneCroq(n + neufs*10); pertes = 0; const suite = niv < 2; if (suite) p.ouvert = Math.max(p.ouvert, niv+1); else p.fini = true; M.ecrire('prom', p);
      titre = suite ? 'À la maison\u00a0!' : 'Bravo Alice\u00a0!'; mot = `${n + neufs*10} croquettes dans la bourse, ${t} tofu${t > 1 ? 's' : ''} d’or sur 3. ` + (suite ? 'Mokka te dit merci pour la balade.' : 'Mokka a fait le tour du monde. Il dort déjà.'); if (suite) { niv++; bouton = 'Niveau suivant' } }
    else { pertes++; reprise = avant.cp; titre = 'Petite sieste\u00a0?'; mot = reprise ? 'Mokka repart de la dernière étape.' : 'Mokka se lèche une patte et y retourne.'; bouton = reprise ? 'Reprendre' : 'Réessayer' } }
  else { gagneCroq(n); const r = M.lire('record-vol', 0), rec = n > r; M.ecrire('record-vol', Math.max(r, n)); titre = rec ? 'Record\u00a0!' : 'Encore une\u00a0?'; mot = Jeux[qui].fin(n) + (rec ? ' Mokka va en parler toute la semaine.' : ` Ton record : ${r}.`) }
  scene(false); neuf(); niveaux(); $('jt').textContent = titre; $('jp').textContent = mot; $('go').textContent = bouton; $('menu').hidden = false; nouveauSticker() }
$('niv').onclick = e => { const b = e.target.closest('button'); if (b && !b.disabled) { Son.pop(); niv = +b.dataset.n; reprise = null; pertes = 0; $('go').textContent = 'Jouer'; $('jt').textContent = niv === 3 ? 'Défi du jour' : Jeux.prom.titre; $('jp').textContent = niv === 3 ? Jeux.prom.humeurs[Jeux.prom.theme(3).humeur][1] + ' Ramène-le à la maison\u00a0!' : Jeux.prom.aide; neuf(); niveaux() } };
const arret = () => { if (!joue || qui !== 'prom') return; cmd({g: 0, d: 0, saut: 0, tient: 0, lance: 0}); marque(); scene(false); pause = true; niveaux(); $('jt').textContent = 'Pause câlin'; $('jp').textContent = 'Mokka ne bouge plus une moustache.'; $('go').textContent = 'Reprendre'; $('menu').hidden = false };
$('stop').onclick = arret;
$('cartes').onclick = e => { const b = e.target.closest('button'); if (b) { Son.pop(); menu(b.dataset.j) } };
$('autres').onclick = () => { Son.pop(); choix() };
$('go').onclick = () => { if (pause) pause = false; else { neuf(reprise); /* deux siestes de suite : une lumière pour l'aider */ if (qui === 'prom' && pertes > 1) J.pouv = 9 } scene(true); if (qui === 'prom') guide(0); $('menu').hidden = true; Son.miaou(); lance() };
const ou = e => e.clientX - cv.getBoundingClientRect().left;
cv.onpointerdown = e => { if (!joue) return; try { cv.setPointerCapture(e.pointerId) } catch {} Jeux[qui].appui(J, true, ou(e)) };
cv.onpointermove = e => { if (joue) Jeux[qui].bouge?.(J, ou(e)) }; cv.onpointerup = cv.onpointercancel = e => { if (joue) Jeux[qui].appui(J, false, ou(e)) }; cv.oncontextmenu = e => e.preventDefault();
// Manette : le pouce gauche glisse d'une flèche à l'autre, le droit saute
const cmd = o => { if (joue && J.cmd) Object.assign(J.cmd, o) }, marque = () => { $('pg').classList.toggle('on', !!J?.cmd?.g); $('pd').classList.toggle('on', !!J?.cmd?.d); $('ps').classList.toggle('on', !!J?.cmd?.tient) };
// Le milieu des flèches suit le pouce : un petit glissement suffit pour faire demi-tour
let pivot = 0, doigt = null; const sens = e => { const x = e.clientX - pivot; if (Math.abs(x) > 5) cmd({g: x < 0, d: x > 0}); if (x > 26) pivot = e.clientX - 26; if (x < -26) pivot = e.clientX + 26; marque() };
$('dir').onpointerdown = e => { e.preventDefault(); try { $('dir').setPointerCapture(e.pointerId) } catch {} doigt = e.pointerId; pivot = ($('pg').getBoundingClientRect().left + $('pd').getBoundingClientRect().right)/2; sens(e) };
$('dir').onpointermove = e => { if (e.pointerId === doigt) sens(e) };
$('dir').onpointerup = $('dir').onpointercancel = e => { if (e.pointerId !== doigt) return; doigt = null; cmd({g: 0, d: 0}); marque() };
// La toute première fois, une bulle montre chaque geste sur le bon bouton
const LECONS = [['Glisse ton pouce ici pour courir','dir',j => Math.abs(j.x - lecon.x) > 110],['Touche la patte pour sauter','ps',j => j.sauts > 0],['Encore une fois en l’air\u00a0: double saut\u00a0!','ps',j => j.sauts > 1],['Lance la pelote de laine\u00a0!','pl',j => j.pel > 0],['Parfait. Ramène-le à la maison\u00a0!','',j => j.t - lecon.t > 2.400]], lecon = {i: -1, x: 0, t: 0};
function guide(debut) {
  if (debut === 0) { lecon.i = niv === 0 && !M.lire('appris', false) && !J.cp ? 0 : -1; lecon.x = J.x } else { if (lecon.i < 0) return; if (J.mur) lecon.i = 4; else if (!LECONS[lecon.i][2](J)) return; if (lecon.i < 4) Son.pop(); lecon.i++; lecon.t = J.t; if (lecon.i >= LECONS.length) { lecon.i = -1; M.ecrire('appris', true) } }
  const l = LECONS[lecon.i]; $('guide').hidden = !l; for (const k of ['dir','ps','pl']) $(k).classList.toggle('ici2', l?.[1] === k); if (l) { $('guide').textContent = l[0]; $('guide').className = 'g-' + (l[1] || 'fin') }
}
// La pelote : l'anneau du bouton montre la recharge
const charge = () => { const p = Math.round((1 - J.pel/(J.humeur === 1 ? 1 : 4))*40)/40; if (charge.p !== p) { charge.p = p; $('pl').firstChild.style.setProperty('--p', p); $('pl').classList.toggle('pret', p >= 1) } };
$('pl').onpointerdown = e => { e.preventDefault(); cmd({lance: 1}) };
const saute = v => { cmd(v ? {saut: 1, tient: 1} : {tient: 0}); marque() };
$('ps').onpointerdown = e => { e.preventDefault(); try { $('ps').setPointerCapture(e.pointerId) } catch {} saute(true) }; $('ps').onpointerup = $('ps').onpointercancel = () => saute(false);
$('pad').oncontextmenu = e => e.preventDefault(); $('pad').addEventListener('touchstart', e => e.preventDefault(), {passive: false});
const touche = (e, v) => { if (!joue || e.repeat) return; const k = e.key; if (qui === 'vol') { if (k === ' ') { e.preventDefault(); Jeux.vol.appui(J, v) } return } if (k === 'ArrowLeft') cmd({g: v}); else if (k === 'ArrowRight') cmd({d: v}); else if (v && (k === 'x' || k === 'ArrowDown')) { e.preventDefault(); cmd({lance: 1}) } else if (k === ' ' || k === 'ArrowUp') { e.preventDefault(); saute(v) } marque() };
addEventListener('keydown', e => touche(e, true)); addEventListener('keyup', e => touche(e, false));

/* Navigation */
function voir(v) {
  document.querySelectorAll('.vue').forEach(s => s.hidden = s.id !== v);
  document.querySelectorAll('nav button').forEach(b => b.dataset.v === v ? b.setAttribute('aria-current','page') : b.removeAttribute('aria-current'));
  ({auj: aujourdhui, mercis, album, jeu: () => joue ? lance() : choix()})[v]();
}
document.querySelector('nav').onclick = e => { const b = e.target.closest('button'); if (b) { Son.pop(); voir(b.dataset.v) } };
document.addEventListener('visibilitychange', () => { if (document.hidden) { arret(); Son.chut(.1) } else { prec = performance.now(); if ($('calin').open) respire(true); if (affiche !== jourCle()) voir('auj') } });
$('ciel').innerHTML = Array.from({length: 9}, (_, i) => `<i style="left:${(i*37+6) % 96}%;width:${14 + i*5 % 15}px;animation-duration:${17 + i*7 % 15}s;animation-delay:-${i*5}s">${ico('patte')}</i>`).join('');
voir('auj'); window.mokkaTest = () => ({J, joue, qui});
}
