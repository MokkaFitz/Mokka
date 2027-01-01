{
const $ = i => document.getElementById(i), M = memoire('mokka-carnet-');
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
 ['plisse','Plissage de soleil',14,'Recharge en cours\u00a0: 82\u00a0%.'],
 ['dos','Je connais le chemin',18,'Il ne connaît pas le chemin.'],
 ['tete','Portrait officiel',21,'Encadré dans tous les bons salons.']];
const notes = () => M.lire('notes', {}), nb = () => Object.keys(notes()).length, gagnes = () => S.filter(s => s[2] <= nb());

/* Une tenue par jour, dessinée sur le repère du portrait (643 × 625) */
const B = 'stroke="#fff" stroke-width="22" paint-order="stroke" stroke-linejoin="round"';
const fleur = (x, y, r, c) => `<g transform="translate(${x} ${y})" fill="${c}">${[0,72,144,216,288].map(a => `<circle r="${r*.56}" cy="${-r*.62}" transform="rotate(${a})"/>`).join('')}<circle r="${r*.42}" fill="#ffcf5c"/></g>`;
const TENUES = {
 noeud: `<g transform="translate(470 92) rotate(20)"><path ${B} d="M0 0C-40-62-112-58-106 0s66 62 106 0c40 62 112 58 106 0S40-62 0 0z" fill="#ff6f9c"/><path d="M-20-8l-52-16M-20 8l-52 16M20-8l52-16M20 8l52 16" stroke="#c92f68" stroke-width="8" stroke-linecap="round"/><circle r="24" fill="#c92f68"/></g>`,
 fete: `<g transform="translate(312 92) rotate(-5)"><path ${B} d="M-84 30L0-160 84 30q-84 34-168 0z" fill="#a78bfa"/><path d="M-62-20l112 44M-38-74l92 36M-15-126l34 14" stroke="#ffcf5c" stroke-width="17"/><g fill="#ff6f9c"><circle cy="-164" r="27"/><circle cx="-76" cy="32" r="18"/><circle cx="-38" cy="44" r="18"/><circle cy="48" r="18"/><circle cx="38" cy="44" r="18"/><circle cx="76" cy="32" r="18"/></g></g>`,
 fleurs: `<path d="M196 132q120-66 232-10" fill="none" stroke="#fff" stroke-width="86" stroke-linecap="round"/><path d="M196 132q120-66 232-10" fill="none" stroke="#7cc79a" stroke-width="22"/>${fleur(200,128,40,'#ff8fb1')}${fleur(256,104,34,'#fff0c9')}${fleur(316,94,44,'#a78bfa')}${fleur(376,100,34,'#ffd1dc')}${fleur(430,124,40,'#ff8fb1')}`,
 lunettes: `<g transform="translate(0 -50)"><g fill="#ff6f9c" ${B}><path d="M226 515C96 432 142 356 190 368c26 6 36 28 36 28s10-22 36-28c48-12 94 64-36 147z"/><path d="M424 515c-130-83-84-159-36-147 26 6 36 28 36 28s10-22 36-28c48-12 94 64-36 147z"/></g><path d="M284 408q42-20 82 0" fill="none" stroke="#c92f68" stroke-width="15"/><path d="M168 412q4-18 20-20M366 412q4-18 20-20" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/></g>`,
 couronne: `<g transform="translate(314 108) rotate(-3)"><path ${B} d="M-104 32l-16-112 62 46 58-82 58 82 62-46-16 112q-104 30-208 0z" fill="#ffcf5c"/><path d="M-100 6q100 28 200 0" fill="none" stroke="#e89b2c" stroke-width="10"/><g fill="#ff6f9c"><circle cy="-112" r="15"/><circle cx="-118" cy="-82" r="13"/><circle cx="118" cy="-82" r="13"/><path d="M0 6c-34-24-16-46 0-28 16-18 34 4 0 28z"/></g></g>`,
 fraise: `<g transform="translate(314 92)"><path ${B} d="M-118 40c0-96 52-132 118-132S118-56 118 40q-118 42-236 0z" fill="#ff5f7f"/><path d="M-62-62q62-50 124 0l-26 8-8 28-28-20-28 20-8-28z" fill="#6cc08b"/><path d="M0-90q-2-28 18-38" stroke="#6cc08b" stroke-width="14" fill="none" stroke-linecap="round"/><g fill="#fff3c9"><ellipse cx="-72" cy="0" rx="6" ry="9"/><ellipse cx="-24" cy="12" rx="6" ry="9"/><ellipse cx="28" cy="2" rx="6" ry="9"/><ellipse cx="76" cy="8" rx="6" ry="9"/></g></g>`,
 feuille: `<g transform="translate(330 108) rotate(14)"><path ${B} d="M0 20C-92-4-70-112 0-142 70-112 92-4 0 20z" fill="#ef8a3c"/><path d="M0 26V-104M0-20l-38-26M0-20l38-26M0-58l-27-20M0-58l27-20" stroke="#b9551d" stroke-width="8" fill="none" stroke-linecap="round"/></g>`,
 noel: `<g transform="translate(312 100)"><path ${B} d="M-112 20Q-60-150 60-148q86 4 96 86-44-32-66-20 22 50 22 102z" fill="#e6395f"/><path d="M-112 26q112-34 226 0" stroke="#fff" stroke-width="46" fill="none" stroke-linecap="round"/><circle cx="156" cy="-58" r="30" fill="#fff"/></g>`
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

/* Accueil */
let affiche, caresses = 0, calT, mot = 0;
function aujourdhui() {
  const d = new Date(), h = d.getHours(), m = h < 6 || h >= 21 ? 'nuit' : h < 11 ? 'matin' : h < 18 ? 'jour' : 'soir';
  document.body.dataset.h = m; affiche = jourCle();
  $('salut').textContent = {nuit:'Douce nuit, Alice', matin:'Bonjour Alice', jour:'Coucou Alice', soir:'Bonsoir Alice'}[m];
  $('cal').innerHTML = d.getDate() + `<small>${d.toLocaleDateString('fr-FR', {month:'short'})}</small>`;
  $('tenue').innerHTML = TENUES[tenueDu(d)];
  const n = notes(), lundi = new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7, 12);
  $('sem').innerHTML = [...'LMMJVSD'].map((l, i) => { const c = jourCle(new Date(lundi.getFullYear(), lundi.getMonth(), lundi.getDate() + i, 12)); return `<li class="${n[c] ? 'ok' : ''} ${c === affiche ? 'auj' : ''}">${ico('patte')}${l}</li>` }).join('');
  carte(); jauge();
}
const pattes = '<svg class="pt" viewBox="0 0 72 78"><use href="#patounes"/></svg><svg class="pt" viewBox="0 0 72 78"><use href="#patounes"/></svg>';
let ouvert = M.lire('ouvert', '');
function carte() {
  const vu = ouvert === jourCle(); $('chat').classList.toggle('mini', !vu); $('img').src = vu ? 's-tete.webp' : 's-coucou.webp'; $('tenue').style.display = vu ? '' : 'none';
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
  if (caresses >= 25) { caresses = 0; Son.miaou(); pluie(x, y, 16, ['coeur','etoile'], 210); $('salut').textContent = COUCOUS[mot++ % COUCOUS.length]; setTimeout(() => { if (!document.hidden) aujourdhui() }, 3200) }
  jauge();
}
$('chat').onpointerdown = e => { px = e.clientX; py = e.clientY; caresse(px, py, 2) };
$('chat').onpointermove = e => { if (!e.buttons && e.pointerType === 'mouse') return; if (Math.hypot(e.clientX - px, e.clientY - py) > 26 && performance.now() - der > 90) { px = e.clientX; py = e.clientY; der = performance.now(); caresse(px, py) } };
$('chat').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { const r = $('chat').getBoundingClientRect(); caresse(r.x + r.width/2, r.y + r.height/2, 2) } };
if (surIphone() && !installee() && !M.lire('astuce', false)) { const a = document.createElement('div'); a.className = 'ici'; a.innerHTML = 'Pour installer Mokka : dans Safari, touche Partager, puis «\u00a0Sur l’écran d’accueil\u00a0». Ouvre-le ensuite depuis son icône.<button>D’accord</button>'; a.querySelector('button').onclick = () => { M.ecrire('astuce', true); a.remove() }; $('ici').append(a) }

/* Mercis */
const champs = [0,1,2].map(i => $('g' + i)), TONS = ['#ffe7a8','#d5f2e3','#e6d9ff','#ffd9e4'], ICO = ['soleil','coeur','etoile'];
function mercis() {
  const n = notes(), auj = n[jourCle()] || [], br = M.lire('brouillon', null), js = Object.keys(n).sort().reverse();
  champs.forEach((c, i) => c.value = (br?.j === jourCle() ? br.t[i] : auj[i]) || '');
  $('garder').textContent = auj.length ? 'Mettre à jour' : 'Offrir à Mokka';
  $('liste').innerHTML = js.map((j, k) => `<article class="note" style="--k:${TONS[k % 4]};--r:${[-.8,.7,-.4,1][k % 4]}deg"><header>${j === jourCle() ? 'Aujourd’hui' : dateFr(j)}<button data-j="${j}">Effacer</button></header><ul>${n[j].map((t, i) => t ? `<li>${ico(ICO[i])}<span>${esc(t)}</span></li>` : '').join('')}</ul></article>`).join('') || '<p class="vide">Tes mercis viendront se coller ici.</p>';
}
champs.forEach(c => c.oninput = () => M.ecrire('brouillon', {j: jourCle(), t: champs.map(c => c.value)}));
$('f').onsubmit = e => {
  e.preventDefault(); const t = champs.map(c => c.value.trim()); if (!t.some(Boolean)) return champs[0].focus();
  const avant = gagnes().length, n = notes(); n[jourCle()] = t;
  if (!M.ecrire('notes', n)) { $('garder').textContent = 'Impossible de garder ici'; return }
  M.ecrire('brouillon', null); document.activeElement?.blur(); const r = $('garder').getBoundingClientRect(); pluie(r.x + r.width/2, r.y, 12, ICO, 180); Son.ronron(); mercis();
  if (gagnes().length > avant) setTimeout(() => { Son.or(); voir('album'); montre(gagnes().at(-1), 'Nouveau sticker\u00a0! ') }, 700);
  else { $('garder').textContent = 'Prrrr, merci\u00a0!'; setTimeout(mercis, 1600) }
};
$('liste').onclick = e => { const b = e.target.closest('button'); if (!b) return;
  if (!b.dataset.ok) { b.dataset.ok = 1; b.textContent = 'Effacer vraiment\u00a0?'; setTimeout(() => { if (b.isConnected) { delete b.dataset.ok; b.textContent = 'Effacer' } }, 3000); return }
  const n = notes(); delete n[b.dataset.j]; M.ecrire('notes', n); mercis() };

/* Album */
function montre(s, avant = '') { $('zi').src = `s-${s[0]}.webp`; $('zt').textContent = s[1]; $('zp').textContent = avant + s[3]; if (!$('zoom').open) $('zoom').showModal(); pluie(innerWidth/2, innerHeight/2, avant ? 16 : 6, ['coeur','etoile'], 220) }
$('zf').onclick = () => $('zoom').close(); $('zoom').onclick = e => { if (e.target === $('zoom')) $('zoom').close() };
function album() {
  const n = nb(), s = S.find(s => s[2] > n), r = s && s[2] - n, ph = M.lire('photo', null), g = gagnes().length;
  $('etat').textContent = s ? `${g} sticker${g > 1 ? 's' : ''} sur ${S.length}. Le prochain dans ${r} jour${r > 1 ? 's' : ''} noté${r > 1 ? 's' : ''}.` : 'Album complet\u00a0! Mokka ronronne de fierté.';
  $('prog').style.width = g / S.length * 100 + '%';
  $('page').innerHTML = `<label class="pola">${ph ? '<img alt="Ta photo avec Mokka">Alice et Mokka' : ico('coeur','ic') + '<br>Ajoute ta photo avec Mokka'}<small>${ph ? 'Toucher pour la changer' : 'Elle reste sur ton téléphone.'}</small><input type="file" accept="image/*" id="photo"></label>` +
    S.map((s, i) => { const r = `--r:${[-5,4,-3,6,3,-4,5,-6,-2,3][i]}deg`; return s[2] <= n ? `<button class="stk" data-i="${i}" style="${r}"><img src="s-${s[0]}.webp" alt="">${s[1]}</button>` : `<div class="stk non" style="${r}"><img src="s-${s[0]}.webp" alt="">${s[2]} jour${s[2] > 1 ? 's' : ''} de mercis</div>` }).join('');
  if (ph) $('page').querySelector('.pola img').src = ph;
  $('photo').onchange = async e => { const f = e.target.files[0]; if (!f) return; const u = URL.createObjectURL(f), im = new Image(); im.src = u;
    try { await im.decode(); const k = Math.min(1, 1000/Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = im.naturalWidth*k; c.height = im.naturalHeight*k; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); const ok = M.ecrire('photo', c.toDataURL('image/jpeg', .82)); album(); if (!ok) $('etat').textContent = 'Cette photo n’a pas pu être gardée.' }
    catch { $('etat').textContent = 'Cette photo ne s’ouvre pas. Essaie avec une autre.' } URL.revokeObjectURL(u) };
}
$('page').onclick = e => { const b = e.target.closest('button'); if (b) { Son.pop(); montre(S[b.dataset.i]) } };

/* Jeu : la tête de Mokka court le long de la nappe */
const cv = $('cv'), g = cv.getContext('2d'), E = '#4a2a63', tete = new Image(); tete.src = 's-tete.webp'; tete.onload = () => { if (!$('jeu').hidden) dessine() };
let L, H, bas, encoche = 0, J = null, rid, prec;
const temoin = document.createElement('i'); temoin.style.cssText = 'position:absolute;visibility:hidden;padding-top:env(safe-area-inset-top)'; document.body.append(temoin);
function taille() { const r = cv.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2); L = r.width; H = r.height; cv.width = L*k; cv.height = H*k; g.setTransform(k,0,0,k,0,0); bas = document.querySelector('nav').getBoundingClientRect().top - 46; encoche = parseFloat(getComputedStyle(temoin).paddingTop) || 0; dessine() }
const ro = new ResizeObserver(() => { if (!$('jeu').hidden) taille() }); ro.observe(cv);
$('go').onclick = () => { J = {x: L/2, cx: L/2, pts: 0, vies: 3, t: 0, pro: .3, objs: [], txt: [], choc: 0, miam: 0}; $('menu').hidden = true; cancelAnimationFrame(rid); prec = performance.now(); rid = requestAnimationFrame(boucle); Son.miaou() };
function fin() { const r = M.lire('record', 0), neuf = J.pts > r; M.ecrire('record', Math.max(r, J.pts)); $('jt').textContent = neuf ? 'Record\u00a0!' : 'Miam quand même'; $('jp').textContent = `${J.pts} point${J.pts > 1 ? 's' : ''}. ` + (neuf ? 'Mokka va en parler toute la semaine.' : `Ton record : ${r}. Le tofu retombera.`); $('go').textContent = 'Rejouer'; $('menu').hidden = false; J = null; dessine() }
function boucle(n) {
  if (!J || $('jeu').hidden) return; const dt = Math.min(.04, (n - prec)/1000); prec = n; J.t += dt; J.pro -= dt; J.choc -= dt; J.miam -= dt; J.x += (J.cx - J.x) * Math.min(1, dt*16);
  const dur = Math.min(1, J.t/75);
  if (J.pro < 0) { J.pro = .98 - dur*.5; const a = Math.random(), c = .18 + dur*.2; J.objs.push({k: a < c ? 'c' : a < c + .12 ? 'o' : a < c + .145 && J.vies < 3 ? 'v' : 't', x: 34 + Math.random()*(L-68), y: -34, v: 180 + dur*230 + Math.random()*50, a: 0, r: Math.random()*6}) }
  const haut = bas - 78;
  for (const o of J.objs) { o.y += o.v*dt; o.a = Math.sin(J.t*3 + o.r)*.3;
    if (!o.fin && o.y > haut && o.y < bas - 8 && Math.abs(o.x - J.x) < 58) { o.fin = 1; let s;
      if (o.k === 'c') { J.vies--; J.choc = .45; Son.ouille(); s = 'Pschh\u00a0!' } else { J.miam = .22; if (o.k === 'v') { J.vies++; Son.or(); s = 'Câlin\u00a0!' } else { const p = o.k === 'o' ? 3 : 1; J.pts += p; p > 1 ? Son.or() : Son.pop(); s = '+' + p } }
      J.txt.push({x: o.x, y: haut - 24, s, t: 0}) } }
  J.objs = J.objs.filter(o => !o.fin && o.y < bas + 30); J.txt = J.txt.filter(t => (t.t += dt) < .8); dessine(); if (J.vies <= 0) return fin(); rid = requestAnimationFrame(boucle);
}
const COEUR = new Path2D('M0 15C-23 0-14-15-6-13c4 1 6 5 6 5s2-4 6-5c8-2 17 13-6 28z');
const rond = (x,y,a,b,c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x,y,a,b,0,0,7); g.fill() };
function frimousse(f = 0) { rond(-8,0,3,3.300,E); rond(8,0,3,3.300,E); rond(-7,-1,1,1,'#fff'); rond(9,-1,1,1,'#fff'); g.strokeStyle = E; g.lineWidth = 2.200; g.lineCap = 'round'; g.beginPath(); f ? g.arc(0,9,3.500,3.500,5.900) : g.arc(0,3,3.500,.3,2.800); g.stroke(); if (f) { g.beginPath(); g.moveTo(-12,-7); g.lineTo(-5,-5); g.moveTo(12,-7); g.lineTo(5,-5); g.stroke() } g.globalAlpha *= .7; rond(-14,5,3.600,2.300,'#ff7fa5'); rond(14,5,3.600,2.300,'#ff7fa5'); g.globalAlpha = 1 }
const boite = (x,y,w,h,r) => { g.beginPath(); g.roundRect ? g.roundRect(x,y,w,h,r) : g.rect(x,y,w,h) };
function objet(o) { g.save(); g.translate(o.x, o.y); g.rotate(o.a); g.lineWidth = 2.800; g.strokeStyle = E; g.lineJoin = 'round';
  if (o.k === 't') { boite(-23,-20,46,41,12); g.fillStyle = '#fffdf6'; g.fill(); g.stroke(); frimousse() }
  else if (o.k === 'o') { g.fillStyle = '#ffc247'; g.beginPath(); g.moveTo(-18,0); g.lineTo(-36,-15); g.lineTo(-34,15); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.ellipse(3,0,27,20,0,0,7); g.fill(); g.stroke(); g.translate(5,-1); frimousse() }
  else if (o.k === 'v') { g.scale(1.500,1.500); g.fillStyle = '#ff6f9c'; g.fill(COEUR); g.stroke(COEUR); g.scale(.6,.6); g.translate(0,-4); frimousse() }
  else { boite(-18,-35,36,70,18); g.fillStyle = '#7cc67a'; g.fill(); g.stroke(); rond(-8,-22,3,4,'#b9e8a9'); rond(9,19,3,4,'#b9e8a9'); rond(-7,22,2.500,3.500,'#b9e8a9'); g.translate(0,-4); g.scale(.86,.86); frimousse(1) }
  g.restore() }
function nuage(x, y, s) { g.globalAlpha = .62; for (const [a,b,r] of [[-30,4,18],[-8,-8,25],[20,-2,21],[40,8,13]]) rond(x + a*s, y + b*s, r*s, r*s, '#fff'); boite(x - 46*s, y + 2*s, 98*s, 20*s, 10*s); g.fill(); g.globalAlpha = 1 }
function dessine() {
  if (!L) return; g.clearRect(0,0,L,H); const t = J?.t || 0;
  for (const [i, y, s] of [[0,.16,1],[1,.36,.75],[2,.55,1.100]]) nuage(((i*190 + 60 + t*(9 + i*4)) % (L + 160)) - 60, H*y, s);
  J?.objs.forEach(objet);
  const x = J ? J.x : L/2, w = 146, h = w*625/643, eat = J?.miam > 0 ? 1.090 : 1;
  if (tete.complete && tete.width) { g.save(); g.translate(x, bas + 20); g.rotate(J ? Math.max(-.2, Math.min(.2, (J.cx - J.x)/400)) : 0); if (J?.choc > 0) g.translate(Math.sin(J.choc*70)*7, 0); g.scale(eat, 2 - eat); g.drawImage(tete, -w/2, -h, w, h); g.restore() }
  // nappe rouge de la cuisine
  g.fillStyle = '#e24a6c'; g.fillRect(0, bas, L, H - bas); g.fillStyle = '#fff6ea'; g.fillRect(0, bas + 7, L, 3); g.fillRect(0, bas + 32, L, 3); for (let i = 12; i < L; i += 27) { g.save(); g.translate(i, bas + 21); g.scale(.45,.45); g.fill(COEUR); g.restore() } for (let i = 0; i < L + 20; i += 24) rond(i, bas, 13, 9, '#e24a6c');
  for (const d of [-44, 44]) { const a = x + d, y = bas - 11; boite(a-16, y, 32, 31, 15); g.fillStyle = '#ffe9cf'; g.strokeStyle = '#fff'; g.lineWidth = 7; g.stroke(); g.fill(); g.strokeStyle = '#c9742f'; g.lineWidth = 2.500; g.lineCap = 'round'; g.beginPath(); g.moveTo(a-5,y+19); g.lineTo(a-5,y+27); g.moveTo(a+5,y+19); g.lineTo(a+5,y+27); g.stroke() }
  if (!J) return; g.lineJoin = 'round'; g.strokeStyle = E; g.textAlign = 'center'; g.font = '800 29px Gluten'; g.lineWidth = 8;
  for (const p of J.txt) { const a = Math.max(60, Math.min(L-60, p.x)), y = p.y - p.t*65; g.globalAlpha = 1 - p.t/.8; g.fillStyle = '#fff'; g.strokeText(p.s, a, y); g.fillText(p.s, a, y); g.globalAlpha = 1 }
  g.textAlign = 'left'; g.font = '800 50px Gluten'; g.lineWidth = 10; g.fillStyle = '#fff'; g.strokeText(J.pts, 20, 62 + encoche); g.fillText(J.pts, 20, 62 + encoche);
  for (let i = 0; i < 3; i++) { g.save(); g.translate(L - 34 - i*38, 42 + encoche); g.lineWidth = 3; g.fillStyle = i < J.vies ? '#ff6f9c' : '#ffffff90'; g.fill(COEUR); g.stroke(COEUR); g.restore() }
}
const vise = e => { if (J) J.cx = Math.max(48, Math.min(L-48, e.clientX - cv.getBoundingClientRect().left)) }; cv.onpointerdown = vise; cv.onpointermove = vise;
addEventListener('keydown', e => { if (J && /Left|Right/.test(e.key)) J.cx = Math.max(48, Math.min(L-48, J.cx + (e.key === 'ArrowLeft' ? -60 : 60))) });

/* Navigation */
function voir(v) {
  document.querySelectorAll('.vue').forEach(s => s.hidden = s.id !== v);
  document.querySelectorAll('nav button').forEach(b => b.dataset.v === v ? b.setAttribute('aria-current','page') : b.removeAttribute('aria-current'));
  ({auj: aujourdhui, mercis, album, jeu: taille})[v]();
  if (v === 'jeu' && J) { prec = performance.now(); cancelAnimationFrame(rid); rid = requestAnimationFrame(boucle) }
}
document.querySelector('nav').onclick = e => { const b = e.target.closest('button'); if (b) { Son.pop(); voir(b.dataset.v) } };
document.addEventListener('visibilitychange', () => { if (!document.hidden) { prec = performance.now(); if (affiche !== jourCle()) voir('auj') } });
$('ciel').innerHTML = Array.from({length: 9}, (_, i) => `<i style="left:${(i*37+6) % 96}%;width:${14 + i*5 % 15}px;animation-duration:${17 + i*7 % 15}s;animation-delay:-${i*5}s">${ico('patte')}</i>`).join('');
voir('auj'); window.mokkaTest = () => J;
}
