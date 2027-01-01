// Les deux jeux. Objets en volume dans jeu.webp, décors peints une fois puis réutilisés.
// Chaque jeu : neuf() l'état, maj() un pas de temps, dessin(), appui(), score(). « robot » : Mokka joue seul.
const Jeux = (() => {
const E = '#4a2a63', SPR = {"maison":[0,0,426,572,85.1,220.5,2.5],"roi1":[430,0,272,364,49.9,142.9,2.5],"plouf0":[706,0,332,356,62.4,135.3,2.5],"plouf1":[1042,0,332,356,62.4,135.3,2.5],"roi0":[0,576,272,355,49.9,139.2,2.5],"vroum0":[276,576,336,313,68.1,120.0,2.5],"vroum1":[616,576,336,313,68.1,120.0,2.5],"herosv":[956,576,210,290,39.8,97.0,3],"heros2":[1170,576,218,281,37.5,86.8,3],"heros6":[0,935,230,281,42.0,85.5,3],"heros9":[234,935,198,278,40.8,88.6,3],"heros3":[436,935,220,277,38.2,89.3,3],"heros7":[660,935,228,276,41.3,88.0,3],"herosi1":[892,935,197,276,37.0,89.6,3],"heros8":[1093,935,239,275,41.8,89.0,3],"herosi0":[0,1220,209,274,41.2,89.0,3],"herosi2":[213,1220,209,274,41.2,89.0,3],"heros0":[426,1220,224,268,39.7,89.6,3],"heros4":[654,1220,224,265,39.7,89.6,3],"heros1":[882,1220,220,260,38.2,89.3,3],"heros5":[1106,1220,228,253,41.3,88.0,3],"herosh":[0,1498,222,249,46.0,86.5,3],"galet0":[226,1498,240,240,40.0,40.0,3],"galet1":[470,1498,240,240,40.0,40.0,3],"galet2":[714,1498,240,240,40.0,40.0,3],"concombre0":[958,1498,99,217,21.1,69.9,3],"concombre1":[1061,1498,97,215,15.3,68.5,3],"carton":[1162,1498,234,202,38.9,61.3,3],"panneau":[0,1751,162,186,27.3,56.2,3],"buisson":[166,1751,370,182,60.3,58.1,3],"bogue0":[540,1751,144,146,24.0,48.2,3],"bogue1":[688,1751,144,146,24.0,48.4,3],"gazon0":[836,1751,240,132,40.0,15.3,3],"gazon1":[1080,1751,240,132,40.0,15.3,3],"gazon2":[0,1941,240,132,40.0,15.3,3],"ile0":[244,1941,360,125,60.0,4.5,3],"ile1":[608,1941,360,125,60.0,4.5,3],"ile2":[972,1941,360,125,60.0,4.5,3],"bloc0":[1336,1941,120,120,20.0,40.0,3],"bloc1":[0,2077,120,120,20.0,40.0,3],"tofu":[124,2077,129,120,21.5,40.6,3],"pierre00":[257,2077,120,120,20.0,40.0,3],"pierre01":[381,2077,120,120,20.0,40.0,3],"pierre02":[505,2077,120,120,20.0,40.0,3],"pierre10":[629,2077,120,120,20.0,40.0,3],"pierre11":[753,2077,120,120,20.0,40.0,3],"pierre12":[877,2077,120,120,20.0,40.0,3],"pierre20":[1001,2077,120,120,20.0,40.0,3],"pierre21":[1125,2077,120,120,20.0,40.0,3],"pierre22":[1249,2077,120,120,20.0,40.0,3],"brique":[1373,2077,120,120,20.0,40.0,3],"grif0":[0,2201,86,120,14.3,40.0,3],"tofuor":[90,2201,129,120,21.5,40.6,3],"poisson":[223,2201,212,119,40.2,20.6,3],"grif1":[439,2201,120,119,20.0,39.7,3],"fleur0":[563,2201,69,119,10.9,36.0,3],"fleur1":[636,2201,69,119,10.9,36.0,3],"touffe0":[709,2201,289,112,48.1,31.6,3],"touffe1":[1002,2201,289,112,48.1,31.6,3],"touffe2":[0,2325,289,112,48.1,31.6,3],"robot":[293,2325,193,90,32.2,25.3,3],"bulle":[490,2325,89,89,14.8,14.8,3],"coussin":[583,2325,200,75,33.3,23.8,3]};
const tete = new Image(), atlas = new Image(); tete.src = 's-face.webp'; atlas.src = 'jeu.webp';
let g, L = 0, H = 0, bas = 0, encoche = 0;
function spr(n, x, y, k = 1, a = 0) { if (!atlas.width) return; const [sx,sy,w,h,ox,oy,d] = SPR[n]; g.save(); g.translate(x,y); if (a) g.rotate(a); g.drawImage(atlas, sx, sy, w, h, -ox*k, -oy*k, w/d*k, h/d*k); g.restore() }
const rond = (x,y,a,b,c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x,y,a,b,0,0,7); g.fill() };
const boite = (x,y,w,h,r,c) => { g.beginPath(); g.roundRect ? g.roundRect(x,y,w,h,r) : g.rect(x,y,w,h); if (c) { g.fillStyle = c; g.fill() } };
const ligne = (p, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); p.forEach(q => g.lineTo(...q)); g.stroke() };
const poly = (p, c) => { g.fillStyle = c; g.beginPath(); p.forEach(q => g.lineTo(...q)); g.fill() };
const texte = (s, x, y, t = 30, c = '#fff', al = 'center') => { g.font = `800 ${t}px Gluten`; g.textAlign = al; g.lineJoin = 'round'; g.strokeStyle = E; g.lineWidth = t*.28; g.strokeText(s, x, y); g.fillStyle = c; g.fillText(s, x, y) };
const COEUR = new Path2D('M0 15C-23 0-14-15-6-13c4 1 6 5 6 5s2-4 6-5c8-2 17 13-6 28z');
const coeurs = n => { for (let i = 0; i < 3; i++) { g.save(); g.translate(L - 32 - i*36, 38 + encoche); g.lineWidth = 3; g.strokeStyle = E; g.fillStyle = i < n ? '#ff6f9c' : '#ffffff90'; g.fill(COEUR); g.stroke(COEUR); g.restore() } };
const bulles = (l, dt) => { for (const t of l) t.t += dt; return l.filter(t => t.t < .95) };
const dessBulles = l => { for (const t of l) { g.globalAlpha = Math.min(1, (0.95 - t.t)*3); texte(t.s, Math.max(70, Math.min(L-70, t.x)), t.y - t.t*50, t.g || 28, t.c || '#fff') } g.globalAlpha = 1 };

const hasard = n => () => (n = (n * 16807) % 2147483647) / 2147483647;
const peint = {}; function peindre(cle, w, h, f) { if (peint[cle]) return peint[cle]; const c = document.createElement('canvas'); c.width = w * 2; c.height = h * 2; const g = c.getContext('2d'); g.scale(2, 2); f(g, hasard(cle.split('').reduce((a, c) => a * 31 + c.charCodeAt() & 0xffffff, 7) + 1)); c.w = w; c.h = h; return peint[cle] = c }
const pose = (g, c, x, y) => g.drawImage(c, x, y, c.w, c.h);
const petite = (g, x, y, s, a, c) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.fillStyle = c; g.beginPath(); g.moveTo(0, -5); g.quadraticCurveTo(5, 0, 0, 5); g.quadraticCurveTo(-5, 0, 0, -5); g.fill(); g.restore() };
const TEINTES = [['#a8452b','#d2633a','#ee8c4c','#ffb871'],['#b9772a','#e09a36','#f8be54','#ffe08f'],['#9b3a4c','#c9505f','#e9777a','#ffaaa0'],['#8f5a33','#bd7a41','#dfa060','#f5c68c']];
const arbre = n => peindre('arbre' + n, 220, 290, (g, r) => { const T = TEINTES[n % 4]; g.strokeStyle = '#7b5140'; g.lineCap = 'round'; for (const [a, b, c, d, w] of [[110,290,108,150,17],[108,200,62,130,9],[109,180,158,120,9]]) { g.lineWidth = w; g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(a, (b + d) / 2, c, d); g.stroke() } g.strokeStyle = '#a27860'; g.lineWidth = 4; g.beginPath(); g.moveTo(105, 288); g.lineTo(103, 190); g.stroke();
  const B = [[110,82,74],[62,118,50],[160,116,50],[110,140,56]]; for (let k = 0; k < 4; k++) for (const [x, y, q] of B) for (let i = 0; i < 95 - k * 12; i++) { const a = r() * 6.300, d = Math.sqrt(r()) * q * (1 - k * .14); petite(g, x + Math.cos(a) * d - k * 5, y + Math.sin(a) * d - k * 7, 1.500 + r() * .9, r() * 6, T[k]) } });
const compte = n => texte(n, 20, 56 + encoche, 46, '#fff', 'left');
const halo = (x, y, r, a = 1) => { const l = g.createRadialGradient(x,y,r*.15,x,y,r); l.addColorStop(0,'#fffbd6'); l.addColorStop(.5,'#fff2a877'); l.addColorStop(1,'#fff2a800'); g.globalAlpha = a; g.fillStyle = l; g.fillRect(x-r,y-r,2*r,2*r); g.globalAlpha = 1 };
// La tache de lumière que Mokka poursuit sur le mur
const PATTE = new Path2D('M0 1c4 0 7 4 7 7 0 3-2 3-4 3-1 0-2-.6-3-.6S-2 11-3 11c-2 0-4 0-4-3 0-3 3-7 7-7zM-8-2.500a2.400 3.200 0 1 0 .1 0zM8-2.500a2.400 3.200 0 1 0 .1 0zM-3.200-8a2.500 3.500 0 1 0 .1 0zM3.200-8a2.500 3.500 0 1 0 .1 0z');
const lumiere = (x, y, r, t) => { halo(x, y, r*2.600 + Math.sin(t*8)*3); g.save(); g.translate(x,y); g.rotate(t*.8); g.fillStyle = '#fff7b8'; for (let i = 0; i < 8; i++) { g.rotate(Math.PI/4); g.beginPath(); g.moveTo(-3.500,-r*1.150); g.lineTo(0,-r*(1.600+(i%2)*.25)); g.lineTo(3.500,-r*1.150); g.fill() } g.restore(); const l = g.createRadialGradient(x-r*.3,y-r*.3,1,x,y,r); l.addColorStop(0,'#fff'); l.addColorStop(.6,'#fff3a0'); l.addColorStop(1,'#ffc93c'); g.fillStyle = l; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); g.save(); g.translate(x,y-r*.02); g.scale(r/17,r/17); g.fillStyle = '#f0952a'; g.fill(PATTE); g.restore() };
const pattoune = (a, y) => { boite(a-16, y, 32, 31, 15); g.strokeStyle = '#fff'; g.lineWidth = 7; g.stroke(); const l = g.createLinearGradient(0,y,0,y+31); l.addColorStop(0,'#fff6e6'); l.addColorStop(1,'#f3cfa0'); g.fillStyle = l; g.fill(); ligne([[a-5,y+19],[a-5,y+27]], '#c9742f', 2.500); ligne([[a+5,y+19],[a+5,y+27]], '#c9742f', 2.500) };
function nappe(T) {
    { const l = g.createLinearGradient(0,T-10,0,H); l.addColorStop(0,'#ee5d7c'); l.addColorStop(1,'#b92f55'); g.fillStyle = l; g.fillRect(0,T,L,H-T); g.fillStyle = '#ffffff12'; for (let x = 0; x < L; x += 36) g.fillRect(x,T+42,18,H); for (let y = T+42; y < H; y += 36) g.fillRect(0,y,L,18) } g.fillStyle = '#fff6ea'; g.fillRect(0, T+9, L, 3); g.fillRect(0, T+37, L, 3); for (let i = 14; i < L; i += 30) { g.save(); g.translate(i, T+25); g.scale(.5,.5); g.fill(COEUR); g.restore() } for (let i = 0; i < L+20; i += 26) rond(i, T+1, 14, 9, '#ee5d7c');
}
const fondCuisine = (T, cx) => pose(g, peindre(`cuisine${Math.round(L)}-${Math.round(H)}-${Math.round(T)}-${Math.round(cx)}`, Math.round(L), Math.round(H), g2 => cuisine(g2, T, cx)), 0, 0);
function cuisine(g, T, cx) {
    const de = (a,b,x,y,w,h,v=1) => { const l = v ? g.createLinearGradient(0,y,0,y+h) : g.createLinearGradient(x,0,x+w,0); l.addColorStop(0,a); l.addColorStop(1,b); return l }, bo = (x,y,w,h,r,c) => { g.beginPath(); g.roundRect ? g.roundRect(x,y,w,h,r) : g.rect(x,y,w,h); g.fillStyle = c; g.fill() }, ro = (x,y,a,b,c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x,y,a,b,0,0,7); g.fill() }, r = hasard(42);
    // carrelage nacré
    g.fillStyle = '#f3dfd0'; g.fillRect(0,0,L,H); for (let j = 0, y = T-120; y > -40; y -= 36, j++) for (let x = -30 + (j%2)*27; x < L; x += 54) bo(x+1.500, y-34.500, 51, 33, 5, de(['#fffaf3','#fff5ec','#fdf1ea'][r()*3|0], '#f6e4d8', x, y-34, 51, 33));
    // placards
    const P = Math.max(0, T-400); if (P > 30) { g.fillStyle = '#8d72c9'; g.fillRect(0,0,L,P+8); for (let i = 0; i < 3; i++) { const w = L/3; bo(i*w+3,-20,w-6,P+20,9,de('#cdbbf8','#b09ae8',0,0,1,P)); g.strokeStyle = '#e3d7ff'; g.lineWidth = 2; g.strokeRect(i*w+13,-20,w-26,P+6); bo(i*w+w/2-22,P-20,44,7,4,de('#fff8e6','#e8c98c',0,P-20,1,7)) } g.fillStyle = de('#5b3f8a44','#5b3f8a00',0,P+8,1,26); g.fillRect(0,P+8,L,26) }
    // fenêtre ensoleillée derrière l'évier
    const fw = Math.min(236, L*.62), fh = 176, fx = cx-fw/2, fy = T-334; bo(fx-11,fy-11,fw+22,fh+22,14,de('#fffdf8','#ecd9c8',0,fy,1,fh)); g.save(); g.beginPath(); g.rect(fx,fy,fw,fh); g.clip(); g.fillStyle = de('#9fd9f2','#ffe9c4',0,fy,1,fh); g.fillRect(fx,fy,fw,fh); ro(fx+fw*.82,fy+34,24,24,'#fff7c9'); for (const [x,y,q] of [[.15,34,15],[.24,28,19],[.34,36,14]]) ro(fx+fw*x,fy+y,q,q*.7,'#ffffffd9'); g.drawImage(arbre(1), fx-54, fy+10, 176, 232); g.drawImage(arbre(0), fx+fw-108, fy+30, 176, 232); g.fillStyle = '#9ccb6c'; g.fillRect(fx,fy+fh-18,fw,20); g.globalAlpha = .3; for (const x of [.1,.55]) { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(fx+fw*x+40,fy); g.lineTo(fx+fw*x+66,fy); g.lineTo(fx+fw*x+4,fy+fh); g.lineTo(fx+fw*x-22,fy+fh); g.fill() } g.globalAlpha = 1; g.restore(); g.fillStyle = '#fffaf2'; g.fillRect(cx-4,fy,8,fh);
    // petit rideau à pois
    g.fillStyle = de('#ff9fbd','#f0789f',0,fy-16,1,40); g.beginPath(); g.moveTo(fx-16,fy-16); g.lineTo(fx+fw+16,fy-16); g.lineTo(fx+fw+16,fy+18); const nb = 8, wa = (fw+32)/nb; for (let i = nb; i > 0; i--) g.quadraticCurveTo(fx-16+(i-.5)*wa, fy+38, fx-16+(i-1)*wa, fy+18); g.fill(); for (let i = 0; i < nb; i++) ro(fx-16+(i+.5)*wa, fy+4+(i%2)*9, 3.400, 3.400, '#fff3f7');
    // ustensiles suspendus
    if (fx > 52) { bo(8,T-322,fx-26,6,3,'#c98a52'); [['#ff9fbd',18],['#8fd8c4',40]].forEach(([c,x],i) => { if (x < fx-22) { g.strokeStyle = '#a8774a'; g.lineWidth = 4; g.beginPath(); g.moveTo(x,T-318); g.lineTo(x,T-276); g.stroke(); ro(x,T-266+i*3,9,13,c) } }) }
    // plan de travail
    g.fillStyle = de('#9fe0cd','#6fc0aa',0,T-116,1,126); g.fillRect(0,T-116,L,132); for (let i = 0; i < 4; i++) { const w = L/4; g.strokeStyle = '#c5f0e3'; g.lineWidth = 2; g.strokeRect(i*w+8,T-102,w-16,100); g.strokeStyle = '#58a793'; g.beginPath(); g.moveTo(i*w,T-114); g.lineTo(i*w,T); g.stroke() } bo(-5,T-130,L+10,17,4,de('#fffdf6','#e9d2b8',0,T-130,1,17)); g.fillStyle = '#3f7f7033'; g.fillRect(0,T-113,L,7);
    bo(22,T-172,64,43,10,de('#ff9dba','#dd5c86',22,0,64,1,0)); bo(30,T-166,8,28,4,'#ffc6d8'); bo(15,T-180,78,11,6,'#4a2a63'); ro(54,T-184,8,6,'#6d4690');
    g.lineCap = 'round'; for (const [c,w] of [['#8c83ab',9],['#d8d2ea',4]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(L-82,T-130); g.lineTo(L-82,T-166); g.arc(L-97,T-166,15,0,Math.PI,true); g.stroke() }
    bo(L-50,T-158,34,28,6,de('#ffdf8d','#e8a948',0,T-158,1,28)); for (let i = 0; i < 9; i++) { g.save(); g.translate(L-33,T-158); g.rotate(-1.200+i*.3); g.fillStyle = i%2 ? '#5bb07a' : '#3f8f61'; g.beginPath(); g.ellipse(0,-19,6,19,0,0,7); g.fill(); g.restore() }
    // lumière du matin
    const s = g.createRadialGradient(cx,T-250,20,cx,T-250,300); s.addColorStop(0,'#fff6cf66'); s.addColorStop(1,'#fff6cf00'); g.fillStyle = s; g.fillRect(0,0,L,T);
  }

/* ---------- Le vol du tofu ---------- */
const vol = {
  titre: 'Le vol du tofu', aide: 'Garde le doigt appuyé : la patte avance. Lâche dès que l’humain se doute de quelque chose\u00a0!',
  neuf() { return {p: 0, tient: false, prise: null, objet: 't', pts: 0, vies: 3, t: 0, etat: 'dos', reste: 2.400, duree: 2.400, tour: 0, grace: 0, pris: 0, txt: [], suite: 0} },
  maj(s, dt, robot) {
    s.t += dt; s.txt = bulles(s.txt, dt); s.pris = Math.max(0, s.pris - dt);
    if (robot) s.tient = s.etat === 'dos' && s.reste > .1 && s.t % 9 > .8;
    const dur = Math.min(1, s.t/60);
    // L'humain : de dos, puis un doute, puis il se retourne (ou pas)
    s.reste -= dt;
    if (s.reste <= 0) {
      if (s.etat === 'dos') { s.etat = 'doute'; s.reste = .78 - dur*.34; if (!robot) Son.note(330, .12, 'sine', .12, 440) }
      else if (s.etat === 'doute' && (robot || Math.random() > .22)) { s.etat = 'vu'; s.reste = 1 + Math.random()*.7; s.grace = .13 }
      else { s.etat = 'dos'; s.reste = 1.300 + Math.random()*(2.700 - dur*1.100) }
    }
    s.tour += ((s.etat === 'vu' ? 1 : 0) - s.tour) * Math.min(1, dt*18); s.grace -= dt;
    // La patte
    if (s.prise) { s.p -= dt/.42; if (s.p <= 0) { s.p = 0; const v = (s.prise === 'o' ? 3 : 1) * (s.culot ? 2 : 1); s.pts += v; s.suite++; s.txt.push({x: L*.3, y: bas - 190, s: s.culot ? `Quel culot\u00a0! +${v}` : '+' + v, t: 0, c: s.culot ? '#ffd978' : '#fff'}); if (!robot) v > 1 ? Son.or() : Son.pop(); s.prise = null; s.objet = Math.random() < .18 ? 'o' : 't'; s.culot = false } }
    else if (s.tient && !s.pris) { s.p += dt/(1.150 - dur*.25); if (s.p >= 1) { s.p = 1; s.prise = s.objet; s.culot = s.etat === 'doute'; if (!robot) Son.saut() } }
    else s.p = Math.max(0, s.p - dt/.2);
    if (s.etat === 'vu' && s.grace < 0 && s.p > .1 && !s.pris) { s.pris = 1.100; s.vies--; s.p = 0; s.prise = null; s.culot = false; s.tient = false; s.suite = 0; s.reste = 1.200; s.txt.push({x: L/2, y: bas - 395, s: 'MOKKA\u00a0!!', t: -.3, g: 50, c: '#ffd1de'}); if (!robot) { Son.ouille(); Son.miaou() } }
    return s.vies > 0 || s.pris > 0;
  },
  dessin(s) {
    const T = bas - 92, cx = L*.53, sol = T; // T : bord de la table
    fondCuisine(T, cx);
    { const k = s.t; for (let i = 0; i < 3; i++) { const q = (k*.35 + i/3) % 1; g.globalAlpha = .5*(1-q); rond(54 + Math.sin(q*6+i)*7, T-188-q*52, 7+q*9, 6+q*7, '#fff') } g.globalAlpha = 1 }
    this.humain(s, cx, sol);
    // table et torchon
    nappe(T);
    // planche et butin
    const bx = L*.8, by = T - 8; { g.globalAlpha = .2; rond(bx-4, by+12, 62, 6, '#5a1530'); g.globalAlpha = 1; const l = g.createLinearGradient(0,by-4,0,by+11); l.addColorStop(0,'#eab87c'); l.addColorStop(1,'#b87440'); boite(bx-60, by-4, 112, 15, 7, l) } rond(bx + 42, by + 3, 4, 3, '#8f5a30');
    const ox = 118, x = ox + (bx - 30 - ox)*s.p, y = by - 26 - Math.sin(s.p*Math.PI)*34;
    if (!s.prise) this.butin(s.objet, bx, by - 24, s.t);
    // Mokka : il se baisse quand il se cache
    const hw = 148, hh = hw*665/640, cache = s.etat === 'vu' && s.p < .1 ? 62 : 24 - Math.min(24, s.p*60); g.save(); g.beginPath(); g.rect(0,0,L,T+4); g.clip();
    if (tete.width) { g.translate(74, T + 20 + cache); g.rotate(s.p*.09 + (s.pris ? Math.sin(s.t*60)*.05 : 0)); g.drawImage(tete, -hw/2, -hh, hw, hh) } g.restore();
    if (s.etat === 'vu' && !s.pris) { g.globalAlpha = .9; texte('♪', 142 + Math.sin(s.t*5)*4, T - 92 - (s.t*26 % 22), 26) ; g.globalAlpha = 1 }
    // la patte, très longue
    if (s.p > .01) { const dx = 104, dy = T + 14, mx = (dx + x)/2, my = Math.min(dy, y) - 26*s.p, trait = (c, w) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(dx, dy); g.quadraticCurveTo(mx, my, x, y); g.stroke() };
      if (s.prise) this.butin(s.prise, x + 24, y + 2, 0);
      trait('#fff', 42); rond(x+4, y, 28, 26, '#fff'); trait('#ee9a4c', 31);
      for (let k = .15; k < .86; k += .16) { const u = 1-k, a = u*u*dx + 2*u*k*mx + k*k*x, b = u*u*dy + 2*u*k*my + k*k*y; ligne([[a-2,b-13],[a+2,b+13]], '#c9662a', Math.min(7, 3 + s.p*5)) }
      rond(x+4, y, 21, 19, '#ffe9cf'); for (const k of [-7,1,9]) ligne([[x+15,y+k-1],[x+22,y+k-1]], '#c9742f', 2.500) }
    else for (const a of [42, 108]) pattoune(a, T-10);
    dessBulles(s.txt);
  },
  butin(k, x, y, t) { y += Math.sin(t*3)*1.500; k === 'o' ? spr('poisson', x+3, y+2, 1.080) : spr('tofu', x, y+23, 1.150) },
  // Personnage inventé : on le voit surtout de dos, à la vaisselle
  humain(s, x, sol) {
    const f = s.tour, lave = s.etat === 'dos' ? Math.sin(s.t*9)*4 : 0, pen = s.etat === 'doute' ? Math.sin(Math.min(1, (.78 - s.reste)*5))*.2 : 0, sx = Math.max(.12, Math.abs(Math.cos(f*Math.PI))), face = f > .5;
    g.save(); g.translate(x, sol - 62); if (s.pris) g.translate(Math.sin(s.t*50)*2, 0); g.scale(sx*1.080, 1.080);
    const pull = g.createLinearGradient(-50,0,50,0); pull.addColorStop(0,'#8fb0f5'); pull.addColorStop(.55,'#6f93e6'); pull.addColorStop(1,'#5273c4'); const chev = g.createRadialGradient(-14,-20,4,0,0,52); chev.addColorStop(0,'#b87650'); chev.addColorStop(.6,'#925a3c'); chev.addColorStop(1,'#73432d'); poly([[-42,70],[-46,-52],[46,-52],[42,70]], pull); boite(-50,-82,100,80,30,pull);
    if (face) { ligne([[-44,-52],[-64,-14],[-34,4]], '#6c8fe0', 25); ligne([[44,-52],[64,-14],[34,4]], '#6c8fe0', 25); boite(-31,-46,62,118,14,'#ffd978'); g.fillStyle = '#ff6f9c'; g.save(); g.translate(0,-16); g.fill(COEUR); g.restore(); rond(-32,6,13,12,'#f6c7a4'); rond(32,6,13,12,'#f6c7a4') }
    else { ligne([[-44,-56],[-60,-20+lave],[-46,4+lave]], '#6c8fe0', 25); ligne([[44,-56],[60,-20-lave],[46,4-lave]], '#6c8fe0', 25); ligne([[-40,-6],[40,-6]], '#ffd978', 9); ligne([[0,-6],[-15,20]], '#ffd978', 8); ligne([[0,-6],[15,20]], '#ffd978', 8); ligne([[-20,-80],[0,-64],[20,-80]], '#ffd978', 7) }
    boite(-13,-98,26,26,9,'#f6c7a4'); g.translate(0,-128); g.rotate(pen); g.translate(0, Math.abs(lave)*.4);
    rond(0,-46,19,18,chev); // chignon
    if (face) { rond(0,-3,43,44,chev); rond(0,6,37,37,'#f6c7a4'); g.fillStyle = chev; g.beginPath(); g.ellipse(0,-15,39,19,0,Math.PI,0); g.quadraticCurveTo(14,-4,0,-9); g.quadraticCurveTo(-18,-2,-39,-15); g.fill();
      const r = s.pris ? 10 : 7.500; for (const a of [-15,15]) { rond(a,7,r+2,r+3,'#fff'); rond(a - 3*(s.pris ? 1.600 : 1),8,r*.55,r*.65,E) } rond(-25,20,6,4,'#ff9fbb'); rond(25,20,6,4,'#ff9fbb'); s.pris ? rond(0,27,8,9,'#a83258') : ligne([[-6,26],[5,24]], E, 3); ligne([[-22,-10],[-9,s.pris ? -5 : -11]], '#6d3f27', 4); ligne([[22,-10],[9,s.pris ? -5 : -14]], '#6d3f27', 4) }
    else { rond(-40,4,8,11,'#f6c7a4'); rond(40,4,8,11,'#f6c7a4'); rond(0,0,42,42,chev); g.strokeStyle = '#744329'; g.lineWidth = 3; for (const a of [-20,0,20]) { g.beginPath(); g.moveTo(a*.4,-36); g.quadraticCurveTo(a*1.500,-4,a,34); g.stroke() } }
    g.restore();
    if (s.etat === 'doute') { const k = 1 + Math.sin(s.t*22)*.07; g.save(); g.translate(x + 74, sol - 232); g.scale(k,k); rond(0,0,31,29,'#fffaf0'); poly([[-24,14],[-38,34],[-8,26]], '#fffaf0'); g.font = '800 40px Gluten'; g.textAlign = 'center'; g.fillStyle = '#c92f68'; g.fillText('?', 0, 16); g.restore() }
    if (s.etat === 'dos') for (let i = 0; i < 4; i++) { const k = (s.t*.5 + i/4) % 1; g.globalAlpha = .8*(1-k); g.strokeStyle = '#fff'; g.lineWidth = 2; rond(x + (i%2 ? 70 : -70) + Math.sin(i*9 + s.t)*9, sol - 70 - k*80, 4 + i, 4 + i, '#bfe3ff') } g.globalAlpha = 1;
  },
  appui(s, v) { if (!s.pris) s.tient = v }, hud(s) { compte(s.pts); coeurs(s.vies) },
  score: s => s.pts, fin: n => `${n} point${n > 1 ? 's' : ''} de butin.`
};

/* ---------- La promenade : un jeu de plateforme, trois niveaux ---------- */
// # sol, = brique, ? bloc à patte, L bloc lumière, k carton, g griffoir, i plateau (3 cases), m / v plateau mobile,
// o croquette, G tofu d'or, c concombre, b bogue (pique !), r aspirateur, s coussin, P étape, > panneau, M maison
const ARENE = ['  P  A           ','#################','#################'];
const NIVEAUX = [
 {nom: 'Le jardin', th: 0, boss: 'roi', m: [
  ['              ','  >      o o o','##############','##############'],
  ['      ?       ','              ','              ','          c   ','##############','##############'],
  ['          G      ','                 ','                 ','   =?=?=         ','                 ','                 ','            c    ','#################','#################'],
  ['         o     ','       o   o   ','               ','     g       g ','     g       g ','  o  g  c    g ','###############','###############'],
  ['   o o   ','  o   o  ','         ','         ','###   ###','###   ###'],
  ['       ooo        ','                  ','       i          ','                  ','   i         L    ','                  ','                  ','  P        c   c  ','##################','##################'],
  ['      o o o      ','                 ','                 ','###   i      ####','###          ####','###          ####'],
  ['         G          ','                    ','                    ','       ===          ','                    ','                    ','    o           ?   ','                    ','                    ','  s       c   b     ','####################','####################'],
  ['              ###   ','           ######   ','   o o  #########   ','     ############   ','##################  ','##################  '],
  ['   o o o     ','             ','             ','             ','   r         ','#############','#############'],
  ['      G      ','    o   o    ','             ','             ','####     ####','####     ####'],
  ARENE, ['              M       ','######################','######################']]},
 {nom: 'La forêt rousse', th: 1, boss: 'vroum', m: [
  ['             ','  >   o o o  ','#############','#############'],
  ['     =?=?      ','               ','               ','          b    ','###############','###############'],
  ['     G        ','              ','     i        ','              ','              ','  i       o o ','              ','          i   ','###           ','###           '],
  ['        ###','     ######','  c  ######','###########','###########','###########'],
  ['    o   o      ','               ','               ','    m          ','           ####','           ####'],
  ['         ooo     ','                 ','         i       ','                 ','    o         g  ','              g  ','   s    b  c  g  ','#################','#################'],
  ['  P   k      ','#############','#############'],
  ['   o      o    ','               ','               ','##   ##   ##   ','##   ##   ##   ','##   ##   ##   '],
  ['       G          ','                  ','     =====        ','                  ','                  ','                  ','  ?        L   o  ','                  ','                  ','       r          ','##################','##################'],
  ['       o        ','                ','       v        ','                ','###         ####','###         ####'],
  ['     g   g   g    ','     g b g c g    ','  c  g   g   g    ','##################','##################'],
  ['          ooo         ','                      ','          G           ','                      ','                      ','  o    i          o   ','                      ','                      ','###     m       ######','###             ######','###             ######'],
  ARENE, ['               M       ','#######################','#######################']]},
 {nom: 'La nuit des lucioles', th: 2, boss: 'plouf', m: [
  ['              ','  >    o o o  ','##############','##############'],
  ['      r          ','#################','#################'],
  ['    o    o    ','              ','              ','              ','##    k    ###','##         ###','##         ###'],
  ['            G   ','                ','                ','           ##   ','           ##   ','  s     b  ##   ','################','################'],
  ['   o     o     o    ','                    ','   i     i     i    ','                    ','                    ','                    ','##                ##','##                ##'],
  ['  P      ','#########','#########'],
  ['      =L=         ','                  ','                  ','  b   c   b   c   ','##################','##################'],
  ['     o      o     ','                  ','     v      v     ','                  ','##              ##','##              ##'],
  ['           =====   ','  o     g         G','       gg        ==','      ggg          ','  c  gggg   b      ','###################','###################'],
  ['       m        ','                ','###         ####','###         ####'],
  ['  r      r   ?  ','################','################'],
  ['         G          ','                    ','         i          ','    i          i    ','                    ','                    ','##                ##','##                ##'],
  ARENE, ['               M       ','#######################','#######################']]}];
const T = 40, THEMES = [{voile: '224,246,255', eau: ['#8fe0ff','#1f6fc4'], vent: ['#ffb3cf','#ffe3ee']}, {voile: '255,206,140', ombre: '112,38,78', eau: ['#ffb066','#8a2f3a'], vent: ['#e8632c','#ffc23d']}, {voile: '150,100,220', eau: ['#8a6af0','#1d1456'], vent: []}];
const BOSS = {roi: {nom: 'Le roi Concombre', w: 34, h: 116, ph: 'Il déteste qu’on|saute sur sa couronne.'}, vroum: {nom: 'Gros Vroum', w: 56, h: 98, ph: 'Attends qu’il se cogne,|puis saute-lui dessus\u00a0!'}, plouf: {nom: 'Plouf', w: 48, h: 108, ph: 'L’heure du bain\u00a0?|Mokka a dit non.'}};
// Décors peints, chargés seulement pour le monde en cours
const decors = {}, decor = n => decors[n] ||= Object.fromEntries(['ciel','mont','coll','foret'].map(k => { const i = new Image(); i.src = `d-${k}${n}.webp`; return [k, i] }));
const prom = {
  titre: 'La promenade', aide: 'Glisse ton pouce à gauche pour courir, touche à droite pour sauter (deux fois, c’est plus haut). Saute sur les concombres, jamais sur les bogues\u00a0!', noms: NIVEAUX.map(n => n.nom),
  neuf(n = 0, cp = null) {
    const N = NIVEAUX[n], h = Math.max(12, ...N.m.map(b => b.length)), c = Array.from({length: h}, () => []), ent = [], iles = []; let arene = null; decor(N.th);
    let w = 0;
    for (const b of N.m) { const l = b[0].length; if (b.some(r => r.length !== l)) throw Error(`Niveau ${n}, bloc en colonne ${w}`); for (let r = 0; r < h; r++) { const t = b[r - h + b.length] || ' '.repeat(l); for (let i = 0; i < l; i++) { const k = t[i], x = (w+i)*T, y = (r+1)*T; let sol = null;
      if ('#=?Lkg'.includes(k)) sol = k; else if ('imv'.includes(k)) iles.push({k, x, x0: x, y: y-T, y0: y-T, dx: 0, w: 3*T, f: w}); else if (k === 'o' || k === 'G') ent.push({k, x: x+T/2, y: y-T/2, i: w+i, n: k === 'G' ? ent.filter(e => e.k === 'G').length : 0});
      else if (k === 'A') arene = {a: x, b: x + 9.400*T, y}; else if (k !== ' ') ent.push({k, x: x+T/2, y, x0: x, vx: {c:-40,b:-30,r:-85}[k] || 0, w: {c:15,b:17,r:30,s:30,P:17,M:24}[k] || 10, h: {c:58,b:42,r:18,s:18,P:34,M:50}[k] || 20}); c[r][w+i] = sol } } w += l }
    // ordre des tofus d'or de gauche à droite
    ent.filter(e => e.k === 'G').sort((a,b) => a.x-b.x).forEach((e, i) => e.n = i);
    const d = cp || {x: 60, y: (h-2)*T}, or = cp?.or ? [...cp.or] : [0,0,0]; for (const e of ent) { if (e.k === 'P' && cp && e.x === cp.x) e.ok = 1; if (e.k === 'G' && or[e.n]) e.fin = 1 }
    return {n, c, lg: w, h, ent: ent.filter(e => !e.fin), iles, arene, mur: null, boss: null, tirs: [], gel: 0, secoue: 0, x: d.x, y: d.y, vx: 0, vy: 0, sens: 1, sol: true, sauts: 0, coyote: 0, tampon: 0, pas: 0, t: 0, vies: 3, inv: 0, pouv: 0, assomme: 0, ec: 0, croq: cp?.croq || 0, or, cp, sur: {x: d.x, y: d.y}, sortie: 0, gagne: false, cam: Math.max(0, d.x-150), cy: 0, part: [], txt: [], cmd: {g: 0, d: 0, saut: 0, tient: 0}, muet: false};
  },
  son(s, n, ...a) { if (!s.muet) Son[n](...a) },
  plein: (s, i, j) => i < 0 || i >= s.lg || j >= 0 && j < s.h && !!s.c[j][i] && s.c[j][i] !== 'X',
  pouf(s, x, y, n, c = ['#ffffffdd'], f = 1) { if (!s.muet) for (let i = 0; i < n; i++) s.part.push({x, y, vx: (Math.random()-.5)*190*f, vy: -30-Math.random()*150*f, t: 0, r: 4+Math.random()*6, c: c[i % c.length]}) },
  dit(s, x, y, m, c = '#fff', g = 26) { if (!s.muet) s.txt.push({wx: x, wy: y, s: m, t: 0, c, g}) },
  mal(s) { if (s.inv > 0 || s.pouv > 0) return; s.vies--; s.inv = 2.100; s.secoue = .22; s.assomme = .28; s.vx = -s.sens*210; s.vy = -340; s.sol = false; this.dit(s, s.x, s.y-80, 'Aïe\u00a0!', '#ffd1de', 32); this.son(s, 'ouille') },
  cogne(s, i, j) {
    const k = s.c[j][i], x = i*T+T/2, y = j*T;
    if (k === '=') { s.c[j][i] = null; if (!s.muet) for (const [a,b] of [[-1,-1],[1,-1],[-1,0],[1,0]]) s.part.push({x: x+a*9, y: y+20, vx: a*110, vy: -260+b*130, t: 0, brique: 1, a: a*3}); this.son(s, 'note', 190, .1, 'square', .07, 90) }
    else if (k === '?' || k === 'L') { s.c[j][i] = 'U'; (s.bosse ||= []).push({i, j, t: .2}); if (k === 'L') { s.ent.push({k: 'l', x, y: y-34}); this.son(s, 'or') } else { this.gagne(s, 3); if (!s.muet) for (const a of [-60,0,60]) s.part.push({x, y: y-8, vx: a, vy: -330, t: 0, spr: 1}); this.dit(s, x, y-40, '+3', '#ffe27a'); this.son(s, 'pop') } }
    else if (k !== '#') this.son(s, 'note', 150, .07, 'triangle', .1, 110);
  },
  gagne(s, n) { const a = Math.floor(s.croq/25); s.croq += n; if (Math.floor(s.croq/25) > a && s.vies < 3) { s.vies++; this.dit(s, s.x, s.y-90, 'Un câlin\u00a0!', '#ffb3cc', 30); this.son(s, 'miaou') } },
  // Un pas de physique. k : commandes {g, d, saut (à l'appui), tient}
  pas(s, k, dt) {
    s.t += dt; s.inv -= dt; s.assomme -= dt; s.coyote -= dt; s.tampon -= dt; if (s.pouv > 0) s.pouv -= dt; if (k.saut) { s.tampon = .16; k.saut = 0 }
    const dir = s.assomme > 0 ? 0 : (k.d ? 1 : 0) - (k.g ? 1 : 0), max = s.pouv > 0 ? 275 : 215; if (dir) s.sens = dir;
    s.vx += Math.max(-1, Math.min(1, (dir*max - s.vx)/60)) * (s.sol ? 2300 : 1700) * dt; if (!dir && Math.abs(s.vx) < 14) s.vx = 0;
    // Plateaux mobiles : ils emportent Mokka
    for (const p of s.iles) { const x = p.x, y = p.y; if (p.k === 'm') p.x = p.x0 + Math.sin(s.t*1.100 + p.f)*64; if (p.k === 'v') p.y = p.y0 + Math.sin(s.t*1.200 + p.f)*58; p.dx = p.x-x; if (s.porte === p) { s.x += p.dx; s.y = p.y } p.av = y }
    if (s.porte?.k === 'r') s.x += s.porte.vx*dt;
    if (s.tampon > 0 && s.assomme <= 0 && (s.sol || s.coyote > 0 || s.sauts < 2)) { const un = s.sol || s.coyote > 0; s.vy = un ? -690 : -590; s.sauts = un ? 1 : 2; s.sol = false; s.porte = null; s.coyote = s.tampon = 0; s.ec = .14; this.pouf(s, s.x, s.y, 5); this.son(s, 'saut') }
    if (!k.tient && s.vy < -260 && !s.lance) s.vy += 2600*dt;
    s.vy = Math.min(760, s.vy + (Math.abs(s.vy) < 110 && k.tient ? 1250 : s.vy < 0 ? 1850 : 2050)*dt); if (s.vy > 0) s.lance = false;
    // Horizontal
    s.x += s.vx*dt; const R = 15, HM = 64; for (const c of [-1,1]) { const i = Math.floor((s.x + c*R)/T); for (const y of [s.y-2, s.y-HM/2, s.y-HM+5]) if (this.plein(s, i, Math.floor(y/T))) { s.x = c > 0 ? i*T - R - .01 : (i+1)*T + R + .01; if (s.vx*c > 0) s.vx = 0; break } }
    // Vertical
    const av = s.y, etait = s.sol; s.y += s.vy*dt; s.sol = false; let sous = null;
    if (s.vy >= 0) {
      const j = Math.floor(s.y/T); if (Math.floor((av-.5)/T) < j || av <= j*T+.5) for (const x of [s.x-R+3, s.x+R-3, s.x]) if (this.plein(s, Math.floor(x/T), j)) { s.y = j*T; s.sol = true; if (s.c[j]?.[Math.floor(s.x/T)] === '#') sous = '#' }
      let p = null; if (!s.sol) for (const q of s.iles) if (s.x > q.x-8 && s.x < q.x+q.w+8 && av <= Math.max(q.y, q.av)+7 && s.y >= q.y-2) { s.y = q.y; s.sol = true; p = q }
      if (!s.sol) for (const e of s.ent) if (e.k === 'r' && !e.vole && Math.abs(e.x-s.x) < e.w+10 && av <= e.y-e.h+8 && s.y >= e.y-e.h-1) { s.y = e.y-e.h; s.sol = true; p = e }
      s.porte = p; if (s.sol) { if (!etait && s.vy > 300) { s.ec = -.12; this.pouf(s, s.x, s.y, 4) } s.vy = 0; s.sauts = 0 } else if (etait) { s.coyote = .12; s.sauts = Math.max(s.sauts, 1) }
    } else { s.porte = null; const j = Math.floor((s.y-HM)/T), o = [s.x, s.x-R+4, s.x+R-4].map(x => Math.floor(x/T)).find(i => i >= 0 && i < s.lg && j >= 0 && this.plein(s, i, j)); if (o !== undefined) { s.y = (j+1)*T + HM; s.vy = 30; this.cogne(s, o, j) } }
    if (sous && s.sol) { const i = Math.floor(s.x/T), j = Math.floor(s.y/T); if (s.c[j]?.[i-1] === '#' && s.c[j]?.[i+1] === '#' && s.inv <= 0) s.sur = {x: s.x, y: s.y} }
    if (s.y > s.h*T+110) { s.vies--; if (!s.muet) { Son.ouille(); Son.miaou() } Object.assign(s, {x: s.sur.x, y: s.sur.y-4, vx: 0, vy: 0, inv: 2.200, sauts: 0, porte: null}); this.dit(s, s.x, s.y-90, 'Oups\u00a0!', '#ffd1de', 32) }
    if (s.bosse) s.bosse = s.bosse.filter(b => (b.t -= dt) > 0);
    for (const e of s.ent) {
      if (e.vole) { e.x += e.vx*dt; e.vy += 1500*dt; e.y += e.vy*dt; e.a = (e.a || 0) + dt*8; if (e.y > s.h*T+200) e.fin = 1; continue }
      if (e.plat) { if ((e.plat -= dt) <= 0) e.fin = 1; continue }
      const dx = s.x-e.x, ax = Math.abs(dx); if (ax > 560) continue;
      if (e.vx) { e.x += e.vx*dt; const i = Math.floor((e.x + Math.sign(e.vx)*e.w)/T), j = Math.round(e.y/T); if (this.plein(s, i, j-1) || !this.plein(s, i, j)) { e.vx = -e.vx; e.x += e.vx*dt*2 } }
      if (e.ec) e.ec = Math.max(0, e.ec-dt);
      if (e.k === 'o' || e.k === 'G' || e.k === 'l') { if (ax < 30 && Math.abs(s.y-34-e.y) < 48) { e.fin = 1; if (e.k === 'o') { this.gagne(s, 1); this.pouf(s, e.x, e.y, 3, ['#ffe27a','#fff'], .6); this.son(s, 'note', 880, .07, 'sine', .1, 1320) } else if (e.k === 'G') { s.or[e.n] = 1; this.pouf(s, e.x, e.y, 14, ['#ffe27a','#fff','#ffb3cc']); this.dit(s, e.x, e.y-36, 'Tofu d’or\u00a0!', '#ffe27a', 30); if (!s.muet) { Son.or(); Son.note(1320, .25, 'triangle', .14, 1320, .18) } } else { s.pouv = 9; this.dit(s, s.x, s.y-90, 'La lumière\u00a0!!', '#fff3a0', 32); if (!s.muet) { Son.or(); Son.miaou() } } } }
      else if (e.k === 's') { if (s.vy >= 0 && s.y >= e.y-e.h-4 && av <= e.y+2 && ax < e.w+8 && !e.ec) { s.y = e.y-e.h-2; s.vy = -1010; s.lance = true; s.sol = false; s.porte = null; s.sauts = 1; e.ec = .3; this.pouf(s, e.x, e.y-10, 6, ['#ffe27a','#fff']); this.dit(s, e.x, e.y-50, 'Boing\u00a0!', '#ffe27a'); this.son(s, 'note', 260, .25, 'sine', .2, 900) } }
      else if (e.k === 'P') { if (!e.ok && ax < 30 && Math.abs(s.y-e.y) < 70) { e.ok = 1; s.vies = Math.min(3, s.vies+1); s.cp = {x: e.x, y: e.y, or: [...s.or], croq: s.croq}; this.pouf(s, e.x, e.y-50, 12, ['#ff9fc4','#fff','#ffe27a']); this.dit(s, e.x, e.y-90, 'Étape\u00a0!'); this.son(s, 'or') } }
      else if (e.k === 'M') { if (!s.sortie && ax < 26 && s.sol && Math.abs(s.y-e.y) < 20) { s.sortie = 1.500; s.vx = 0; this.pouf(s, e.x, e.y-60, 20, ['#ff9fc4','#fff','#ffe27a','#a9e7ff'], 1.700); if (!s.muet) [523,659,784,1047].forEach((f, i) => Son.note(f, .2, 'triangle', .16, f, i*.12)) } }
      else if ('cbr'.includes(e.k) && ax < e.w+R && ax < e.w*.8+R-3 && s.y > e.y-e.h && s.y-HM+8 < e.y) {
        const jette = () => { e.vole = 1; e.vx = s.sens*220; e.vy = -430 };
        if (s.pouv > 0) { jette(); this.gagne(s, 1); this.son(s, 'pop') }
        else if (e.k === 'c' && s.vy > 40 && s.y < e.y-e.h*.18) { e.plat = .45; s.vy = k.tient ? -620 : -430; s.lance = false; s.sauts = 1; this.gagne(s, 1); this.pouf(s, e.x, e.y-14, 7, ['#9be36b','#fff']); this.dit(s, e.x, e.y-60, 'Boing\u00a0!', '#d8ff9e'); this.son(s, 'or') }
        else if (!(e.k === 'r' && (s.porte === e || s.y < e.y-e.h+9))) this.mal(s) }
    }
    s.ent = s.ent.filter(e => !e.fin); if (s.arene) this.arene(s, k, dt);
  },
  // Le boss : l'arène se ferme, trois bons sauts sur la tête et il s'excuse
  tir: (s, o) => s.tirs.push({t: 0, ...o}),
  arene(s, k, dt) {
    const A = s.arene, B = BOSS[NIVEAUX[s.n].boss], qui = NIVEAUX[s.n].boss; let b = s.boss;
    if (!b) { if (s.x > A.a+72 && s.sol) { s.mur = A; s.murT = 0; b = s.boss = {k: qui, x: A.b-80, y: A.y-460, vx: 0, vy: 0, sens: -1, pv: 3, etat: 'arrive', t: 0, inv: 0, n: 0, ec: 0}; this.dit(s, (A.a+A.b)/2, A.y-250, B.nom, '#ffe27a', 30); this.son(s, 'note', 110, .5, 'sawtooth', .1, 70) } return }
    if (s.mur) { s.murT += dt; s.x = Math.max(A.a+18, Math.min(A.b-18, s.x)) }
    b.t += dt; b.inv -= dt; b.ec *= .88; const perdu = 3-b.pv, va = e => { b.etat = e; b.t = 0; b.n = 0 }, vers = Math.sign(s.x-b.x) || 1, g1 = 1700;
    const pose = b.y >= A.y-.5; if (!pose || b.vy < 0) { b.vy += g1*dt; b.y += b.vy*dt; if (b.y >= A.y) { b.y = A.y; b.ec = -.3; s.secoue = .3; this.pouf(s, b.x-30, b.y, 6, ['#ffffffcc'], 1.400); this.pouf(s, b.x+30, b.y, 6, ['#ffffffcc'], 1.400); this.son(s, 'note', 90, .2, 'triangle', .3, 45); if (b.etat === 'arrive') va('pause'); else if (b.etat === 'saute') { if (qui === 'roi' && b.pv < 3) for (const v of [-1,1]) this.tir(s, {k: 'onde', x: b.x+v*40, y: A.y, vx: v*185, r: 15}); va('pause') } b.vx = 0; b.vy = 0 } }
    b.x += b.vx*dt; const mur = b.x < A.a+B.w+4 ? 1 : b.x > A.b-B.w-4 ? -1 : 0; if (mur) b.x = mur > 0 ? A.a+B.w+4 : A.b-B.w-4;
    if (b.etat === 'fini') { if (b.t > 1.700 && s.mur) { s.mur = null; this.dit(s, b.x, b.y-120, 'La voie est libre\u00a0!', '#d8ff9e') } return }
    if (b.etat === 'sonne') { b.vx = 0; if (b.t > (qui === 'vroum' && b.inv <= 0 ? 2.200 : .9)) { b.inv = Math.max(b.inv, .35); va('pause') } }
    else if (b.etat === 'pause') { b.sens = vers; const at = [1.050,.85,.7][perdu]; if (b.t > at) { if (qui === 'vroum') { va('fonce'); b.sens = vers; b.vx = vers*(300+perdu*45); this.son(s, 'note', 80, .7, 'sawtooth', .08, 260) } else if (qui === 'plouf' && !b.tour) { b.tour = 1; va('tire') } else { b.tour = 0; va('saute'); const vy = qui === 'plouf' ? 760 : 700, d = vy*2/g1, but = qui === 'plouf' ? (b.x > (A.a+A.b)/2 ? A.a+70 : A.b-70) : s.x; b.vy = -vy; b.y -= 1; b.vx = Math.max(-330, Math.min(330, (but-b.x)/d)) } } }
    else if (b.etat === 'fonce') { if (!s.muet && Math.random() < .5) s.part.push({x: b.x-b.sens*50, y: b.y-8, vx: -b.sens*60, vy: -40, t: .1, r: 7, c: '#ffffffaa'}); if (mur) { s.secoue = .4; b.vx = 0; va('sonne'); this.dit(s, b.x, b.y-120, 'Bong\u00a0!', '#ffe27a', 34); this.son(s, 'note', 120, .3, 'square', .12, 50) } }
    else if (b.etat === 'tire') { b.sens = vers; const nb = 2+(perdu > 0), i = Math.floor(b.t/.62); if (i > b.n && b.n < nb) { b.n++; b.ec = .18; const d = .95, vx = Math.max(-260, Math.min(260, (s.x-b.x)/d)); this.tir(s, {k: 'bulle', x: b.x+vers*34, y: b.y-70, vx, vy: -330, r: 17, b: 1}); this.son(s, 'pop') } if (b.n >= nb && b.t > nb*.62+.5) { if (perdu > 1) for (const x of [s.x, s.x-95, s.x+95]) if (x > A.a+12 && x < A.b-12) this.tir(s, {k: 'goutte', x, y: A.y-430, vy: 0, r: 13}); va('pause') } }
    // Contact
    const R = 14, ax = Math.abs(s.x-b.x);
    if (ax < B.w+R && s.y > b.y-B.h && s.y-58 < b.y && b.inv <= 0) {
      const dessus = s.vy > 30 && s.y < b.y-B.h*.5;
      if (dessus && qui === 'vroum' && b.etat !== 'sonne') { s.vy = -560; s.sauts = 1; s.sol = false; b.inv = .25; this.dit(s, b.x, b.y-130, 'Même pas mal\u00a0!', '#ffd1de', 24); this.son(s, 'note', 200, .1, 'square', .08, 150) }
      else if (dessus || s.pouv > 0) { b.pv--; b.inv = 1.700; b.vx = 0; s.vy = -640; s.vx = (ax < 4 ? -b.sens : Math.sign(s.x-b.x))*230; s.sauts = 1; s.sol = false; s.porte = null; s.gel = .07; s.secoue = .35; b.ec = -.45; this.pouf(s, b.x, b.y-B.h, 16, ['#ffe27a','#fff','#ff9fc4'], 1.500); if (s.pouv > 0) s.pouv = Math.min(s.pouv, .2); this.son(s, 'or'); this.son(s, 'note', 160, .25, 'square', .12, 60);
        if (b.pv <= 0) { va('fini'); s.tirs = []; s.inv = 0; s.vies = 3; this.gagne(s, 10); this.pouf(s, b.x, b.y-60, 40, ['#ffe27a','#fff','#ff9fc4','#a9e7ff','#c6f58a'], 2.300); this.dit(s, b.x, b.y-150, 'Bravo\u00a0! +10', '#ffe27a', 34); if (!s.muet) { [523,659,784,1047].forEach((f, i) => Son.note(f, .18, 'triangle', .16, f, i*.1)); Son.miaou() } } else { va('sonne'); this.dit(s, b.x, b.y-140, ['Aïe\u00a0!','Ouille\u00a0!'][b.pv-1], '#fff', 32) } }
      else if (!(qui === 'vroum' && b.etat === 'sonne')) this.mal(s) }
    for (const q of s.tirs) { q.t += dt; if (q.k === 'onde') { q.x += q.vx*dt; if (q.t > 1.200) q.fin = 1 } else if (q.k === 'bulle') { q.vy += 620*dt; q.x += q.vx*dt; q.y += q.vy*dt; if (q.y > A.y-q.r) { if (q.b--) { q.y = A.y-q.r; q.vy = -250 } else q.fin = 1 } } else if (q.t > .75) { q.vy += 1300*dt; q.y += q.vy*dt; if (q.y > A.y-8) { q.fin = 1; this.pouf(s, q.x, A.y, 6, ['#a9e7ff','#fff']) } }
      if (q.x < A.a || q.x > A.b) q.fin = 1;
      const haut = q.k === 'onde' ? 26 : q.r; if (!q.fin && Math.abs(q.x-s.x) < q.r+11 && s.y > q.y-haut && s.y-56 < q.y+(q.k === 'onde' ? 0 : q.r)) { if (q.k === 'bulle' && s.vy > 30 && s.y < q.y+6) { q.fin = 1; s.vy = -520; s.sauts = 1; this.gagne(s, 1); this.son(s, 'pop') } else if (s.inv <= 0) { q.fin = q.k !== 'onde'; this.mal(s) } } if (q.fin && q.k === 'bulle') this.pouf(s, q.x, q.y, 7, ['#d8f4ff','#ffd1ef','#fff']) }
    s.tirs = s.tirs.filter(q => !q.fin);
  },
  maj(s, dt, robot) {
    if (robot === true) { s.t += dt; s.muet = true; for (const p of s.iles) { if (p.k === 'm') p.x = p.x0 + Math.sin(s.t*1.100+p.f)*64; if (p.k === 'v') p.y = p.y0 + Math.sin(s.t*1.200+p.f)*58 } s.cam = (1-Math.cos(Math.max(0, s.t-1.500)*.09))/2*Math.max(0, s.lg*T-L); return true }
    if (s.sortie > 0) { s.sortie -= dt; s.t += dt; if (s.sortie <= .05) { s.gagne = true; return false } } else { s.secoue -= dt; if (s.gel > 0) { s.gel -= dt; dt = 0 } for (let r = Math.min(dt, .05); r > 0; r -= 1/120) this.pas(s, s.cmd, Math.min(r, 1/120)) }
    if (s.sol) s.marche = (s.marche || 0) + Math.abs(s.vx)*dt;
    for (const p of s.part) { p.t += dt; p.x += p.vx*dt; p.y += p.vy*dt; p.vy += (p.brique ? 1100 : 420)*dt; if (p.brique) p.a += dt*7 } s.part = s.part.filter(p => p.t < (p.brique ? 1 : .6)); s.txt = bulles(s.txt, dt);
    if (s.pouv > 0 && !calme) s.part.push({x: s.x-s.sens*30, y: s.y-12-Math.random()*44, vx: -s.sens*50, vy: -40, t: .1, r: 4+Math.random()*5, c: ['#ffe27a','#ff9fc4','#a9e7ff'][Math.random()*3|0]});
    const but = s.mur ? (s.mur.a+s.mur.b)/2 - L/2 : Math.max(0, Math.min(s.lg*T-L, s.x - L*.5 + s.sens*L*.18)); s.cam += (but-s.cam)*Math.min(1, dt*(s.mur ? 3 : 4)); const sy = this.ligne() - s.h*T + 2*T + s.y; s.cy += (Math.max(0, 190 - sy) - s.cy)*Math.min(1, dt*5);
    return s.vies > 0;
  },
  ligne: () => H - Math.min(210, H*.27),
  dessin(s) {
    const N = NIVEAUX[s.n], th = THEMES[N.th], S = this.ligne(), tr = s.secoue > 0 && !calme ? s.secoue*26 : 0, d = Math.round((s.cam + (Math.random()-.5)*tr)*2)/2, cy = Math.round((s.cy + (Math.random()-.5)*tr)*2)/2, X = x => x-d, Y = y => S - (s.h-2)*T + y + cy, nuit = N.th === 2, D = decor(N.th);
    // Ciel, montagnes, collines, forêt : chaque plan glisse à sa vitesse
    { const h = Math.max(S+40, L*720/430), w = h*430/720, p = Math.min(1, s.cam/Math.max(1, s.lg*T-L)); g.fillStyle = `rgb(${th.voile})`; g.fillRect(0,0,L,H); if (D.ciel.width) g.drawImage(D.ciel, (L-w)*(.25+.5*p), 0, w, h) }
    const bande = (i, vit, y, w, h) => { if (!i.width) return; for (let x = -((d*vit) % w + w) % w; x < L; x += w) g.drawImage(i, x, y, w+.6, h) };
    bande(D.mont, .07, S-400+cy*.25, 600, 320); bande(D.coll, .16, S-292+cy*.4, 600, 280);
    { const l = g.createLinearGradient(0,S-330+cy*.4,0,S-20+cy*.4); l.addColorStop(0,`rgba(${th.voile},0)`); l.addColorStop(1,`rgba(${th.voile},.34)`); g.fillStyle = l; g.fillRect(0,S-330+cy*.4,L,330) }
    bande(D.foret, .34, S-206+cy*.6, 600, 250);
    { const l = g.createLinearGradient(0,S-230+cy,0,S+30+cy); l.addColorStop(0,`rgba(${th.ombre || th.voile},0)`); l.addColorStop(1,`rgba(${th.ombre || th.voile},${th.ombre ? .55 : .36})`); g.fillStyle = l; g.fillRect(0,S-230+cy,L,260) }
    { const y = Y((s.h-1)*T)-20, l = g.createLinearGradient(0,y,0,H); l.addColorStop(0, th.eau[0]); l.addColorStop(.35, th.eau[1]); l.addColorStop(1, th.eau[1]); g.fillStyle = l; g.fillRect(0, y, L, H); for (let j = 0; j < 3; j++) { g.globalAlpha = .5-j*.14; g.fillStyle = '#fff'; for (let x = -80-((d*(1-j*.15)+s.t*(16+j*9))%80); x < L; x += 80) { g.beginPath(); g.ellipse(x+40+j*23, y+j*17, 30-j*6, 2.600, 0, 0, 7); g.fill() } } g.globalAlpha = 1 }
    const i0 = Math.max(0, Math.floor(d/T)-1), i1 = Math.min(s.lg-1, Math.ceil((d+L)/T)+1), sol = (i, j) => i < 0 || i >= s.lg || (j >= s.h ? s.c[s.h-1][i] === '#' : s.c[j]?.[i] === '#'), haut = i => { for (let j = 0; j < s.h; j++) if (s.c[j][i] === '#') return j; return -1 };
    for (let i = Math.max(0, i0-3); i <= Math.min(s.lg-1, i1+3); i++) { const j = haut(i); if (j < 0) continue; const n = (i*7919)%101, libre = haut(i-1) === j && haut(i+1) === j, x = X(i*T+20), y = Y(j*T); if (libre && n < 13 && N.th === 0) spr('buisson', x, y+6, .8 + n%3*.12); else if (libre && n < 34) spr('touffe'+N.th, x, y+4, .9 + n%3*.16); else if (n > 76) spr('fleur'+n%2, x + n%12, y+4, .8 + n%4*.1) }
    // Terrain : murs de galets au fond, pierres taillées au bord, plus sombre en profondeur
    const F = SPR['galet'+N.th], G = SPR['gazon'+N.th], dern = Math.ceil((H - Y(0))/T);
    for (let i = i0; i <= i1; i++) { const t0 = haut(i); for (let j = 0; j <= dern; j++) { const x = X(i*T), y = Y(j*T), bas = j >= s.h; if (y > H || y < -T) continue; const k = bas ? (s.c[s.h-1][i] === '#' ? '#' : null) : s.c[j][i]; if (!k) continue;
      if (k === '#') { const n = (i*7919 + j*3571)%97, pr = j-t0, bord = !sol(i,j-1) || !sol(i-1,j) || !sol(i+1,j) || !sol(i,j+1); g.drawImage(atlas, F[0]+(i%2)*120+.5, F[1]+(j%2)*120+.5, 119, 119, x, y, T+.5, T+.5); if (pr > 1) { g.fillStyle = nuit ? '#0d0630' : '#2a0f1c'; g.globalAlpha = Math.min(.5, (pr-1)*.13); g.fillRect(x, y, T+.5, T+.5); g.globalAlpha = 1 } if (bord || n < 7 && pr < 4) spr('pierre'+N.th+(n%11 === 0 ? 1 : n%3 === 0 ? 2 : 0), x+20, y+T) }
      else if (k === 'g') spr(s.c[j-1]?.[i] === 'g' ? 'grif0' : 'grif1', x+20, y+T);
      else if (k === 'k') spr('carton', x+20, y+T, .84);
      else { const b = s.bosse?.find(b => b.i === i && b.j === j), q = b ? Math.sin(b.t/.2*Math.PI)*11 : 0; spr(k === '=' ? 'brique' : k === 'U' ? 'bloc1' : 'bloc0', x+20, y+T-q) } } }
    for (let i = i0; i <= i1; i++) for (let j = 0; j < s.h; j++) if (s.c[j][i] === '#' && !sol(i, j-1)) { const x = X(i*T), y = Y(j*T), a = sol(i-1, j) ? 0 : 5, b = sol(i+1, j) ? 0 : 5; g.drawImage(atlas, G[0]+(i%2)*120+.5, G[1], 119, G[3], x-a, y-G[5]+2, T+.5+a+b, G[3]/3) }
    for (const p of s.iles) { const x = X(p.x+60); if (x > -90 && x < L+90) spr('ile'+N.th, x, Y(p.y)+1) }
    if (s.mur) { const n = Math.min(1, s.murT*3), y = Y(s.arene.y); for (const x of [s.arene.a-22, s.arene.b+22]) for (let j = 0; j < 5; j++) spr('pierre'+N.th+(j%3 === 1 ? 2 : 0), X(x), y-j*T+(1-n)*220) }
    // Objets
    const ombre = (x, y, r, a = .22) => { g.globalAlpha = a; rond(x, y, r, r*.17, '#1d1540'); g.globalAlpha = 1 };
    for (const e of [...s.ent].sort((a, b) => 'M>Ps'.includes(b.k) - 'M>Ps'.includes(a.k))) { const x = X(e.x), y = Y(e.y); if (x < -170 || x > L+170) continue; const fl = Math.sin(s.t*3.500 + (e.i || 0)*.6)*3;
      if (e.k === 'o') spr('poisson', x+2, y+fl, .60, Math.cos(s.t*2.600 + e.i*.5)*.14);
      else if (e.k === 'G') { halo(x, y, 42 + Math.sin(s.t*4)*3); spr('tofuor', x, y+19+fl, .92, Math.sin(s.t*2)*.12) }
      else if (e.k === 'l') lumiere(x, y + fl*2, 19, s.t);
      else if (e.k === 'M') { if (nuit) halo(x, y-90, 190, .7); spr('maison', x, y+5) }
      else if (e.k === '>') spr('panneau', x, y+4, .95);
      else if (e.k === 's') { const q = e.ec ? 1 - Math.sin(e.ec/.3*Math.PI)*.45 : 1; ombre(x, y+2, 34); g.save(); g.translate(x, y+3); g.scale(2-q, q); spr('coussin', 0, 0); g.restore() }
      else if (e.k === 'P') { ombre(x, y+2, 30); ligne([[x+15,y-20],[x+15,y-92]], '#fff3dc', 5); const v = Math.sin(s.t*5)*3; poly([[x+17,y-92],[x+54,y-80+v],[x+17,y-66]], e.ok ? '#ff5f96' : '#a79bbd'); spr('carton', x, y+3, .86) }
      else { if (!e.vole) ombre(x, y+2, e.w+4); const f = Math.floor(s.t*5)%2; g.save(); g.translate(x, y+2); if (e.plat) g.scale(1.350, .32); if (e.k !== 'r' && e.vx > 0 && !e.vole) g.scale(-1, 1); spr(e.k === 'c' ? 'concombre'+f : e.k === 'b' ? 'bogue'+f : 'robot', 0, 0, 1, e.a); g.restore() } }
    if (s.boss) this.peintBoss(s, X, Y, ombre);
    for (const p of s.part) { const q = 1 - p.t/.6, x = X(p.x), y = Y(p.y); if (p.brique) spr('brique', x, y+8, .42, p.a); else if (p.spr) spr('poisson', x, y, .55); else { g.globalAlpha = Math.max(0, q); rond(x, y, p.r*(1.400-q*.4), p.r*(1.400-q*.4), p.c); g.globalAlpha = 1 } }
    // Mokka
    const x = X(s.x), y = Y(s.y), dansMaison = s.sortie > 0 ? Math.max(0, s.sortie/1.500) : 1;
    if (!(s.inv > 0 && Math.sin(s.t*34) > .35)) { const f = s.sortie ? 'herosv' : s.assomme > 0 ? 'herosh' : s.sol ? (Math.abs(s.vx) > 25 ? 'heros'+Math.floor((s.marche || 0)/12)%8 : 'herosi'+(s.t%3.400 > 3.220 ? 2 : Math.floor(s.t*1.800)%2)) : s.vy < 60 ? 'heros8' : 'heros9', e = s.ec > 0 ? 1+s.ec*.9 : 1+s.ec*1.100; s.ec *= .86;
      if (s.sol) ombre(x, y+2, 27, .28*dansMaison); if (s.pouv > 0) { halo(x, y-32, 74+Math.sin(s.t*12)*6, s.pouv < 1.500 && Math.sin(s.t*20) > 0 ? .3 : 1); lumiere(x+s.sens*62, y-30+Math.cos(s.t*9)*8, 10, s.t) }
      g.save(); g.globalAlpha = dansMaison; g.translate(x, y+4); g.scale(s.sens*(2-e)*(.6+.4*dansMaison), e*(.6+.4*dansMaison)); spr(f, 0, 0); g.restore() }
    if (nuit) for (let i = 0; i < 14; i++) { const a = (i*97 - d*.8 + Math.sin(s.t*.6+i)*40) % (L+60), px = a < -30 ? a+L+60 : a, py = S - 30 - (i*53%280) + Math.sin(s.t*.9+i*2)*22; halo(px, py, 15, .35+.5*Math.abs(Math.sin(s.t*1.500+i))) }
    else for (let i = 0; i < 13; i++) { const v = 26+i%4*9, w = L+80, px = ((i*137 - s.t*v*1.100 - d*(.7+i%3*.25)) % w + w) % w - 40, py = (i*71 + s.t*v) % (S+30); g.globalAlpha = .9; petite(g, px + Math.sin(s.t*1.700+i)*16, py, 1+i%3*.35, s.t*(1+i%3*.5)+i, th.vent[i%2]); g.globalAlpha = 1 }
    { const v = g.createRadialGradient(L/2,H*.46,Math.min(L,H)*.42,L/2,H*.46,Math.max(L,H)*.66); v.addColorStop(0,'#1a083000'); v.addColorStop(1,'#1a083066'); g.fillStyle = v; g.fillRect(0,0,L,H) }
    for (const t of s.txt) { t.x = X(t.wx); t.y = Y(t.wy) } dessBulles(s.txt);
  },
  peintBoss(s, X, Y, ombre) {
    const b = s.boss, B = BOSS[b.k], x = X(b.x), y = Y(b.y), sol = Y(s.arene.y), ko = b.etat === 'sonne' || b.etat === 'fini';
    for (const q of s.tirs) { const px = X(q.x), py = Y(q.y); if (q.k === 'onde') { const k = Math.min(1, q.t*6)*(1-Math.max(0, q.t-.9)/.3); g.save(); g.translate(px, sol+3); g.scale(Math.sign(q.vx)*1, k); g.fillStyle = '#fff6d8'; g.strokeStyle = E; g.lineWidth = 3; g.beginPath(); g.moveTo(-22,0); g.quadraticCurveTo(-4,-10,2,-30); g.quadraticCurveTo(16,-34,16,-18); g.quadraticCurveTo(8,-22,9,-12); g.quadraticCurveTo(12,-2,22,0); g.closePath(); g.stroke(); g.fill(); g.restore() } else if (q.k === 'bulle') spr('bulle', px, py, q.r/15*(1+Math.sin(q.t*14)*.05)); else { g.globalAlpha = .25+.25*Math.sin(q.t*24); rond(px, sol+2, 18, 4, '#0a3a9a'); g.globalAlpha = 1; if (q.t > .5) { g.fillStyle = '#4fb6ff'; g.strokeStyle = '#fff'; g.lineWidth = 2.500; g.beginPath(); g.moveTo(px, py-22); g.quadraticCurveTo(px+13, py, px+11, py+5); g.arc(px, py+4, 11, .1, 3.040); g.quadraticCurveTo(px-13, py, px, py-22); g.stroke(); g.fill() } } }
    const q = b.etat === 'fini' ? Math.max(0, 1-Math.max(0, b.t-1)/.6) : 1; if (!q) return;
    g.globalAlpha = .3; rond(x, sol+3, (B.w+16)*Math.max(.4, 1-(sol-y)/400), 8, '#1d1540'); g.globalAlpha = 1;
    let sx = 1, sy = 1, dx = 0; if (b.etat === 'pause' && b.y >= s.arene.y-1) { const a = Math.min(1, b.t/.8); sy = 1-.10*a+Math.sin(s.t*6)*.015; sx = 1+.08*a; if (b.k === 'vroum') dx = Math.sin(s.t*70)*3*a } else if (b.vy < -80) { sy = 1.090; sx = .94 } sy += b.ec*.6; sx -= b.ec*.45;
    if (b.etat === 'fini') dx = Math.sin(b.t*40)*4*q;
    if (!(b.inv > 0 && b.etat !== 'fini' && Math.sin(s.t*40) > .5)) { g.save(); g.translate(x+dx, y+4); g.scale((b.sens > 0 ? -1 : 1)*sx*q, sy*q); spr(b.k+(ko ? 1 : 0), 0, 0); g.restore() }
    if (ko) for (let i = 0; i < 4; i++) { const a = s.t*5+i*1.571; lumiere(x+Math.cos(a)*44, y-B.h-18+Math.sin(a)*9, 5, s.t) }
  },
  jauge(s) {
    const b = s.boss; if (!b || b.etat === 'fini') return; const w = Math.min(230, L-130), x = L/2-w/2+16, y = this.ligne()+58; s.jv = (s.jv ?? 0) + (b.pv/3-(s.jv ?? 0))*.12;
    g.lineWidth = 5; g.strokeStyle = E; boite(x, y, w, 20, 10, '#3a2352'); g.stroke(); if (s.jv > .03) { const l = g.createLinearGradient(0,y,0,y+20); l.addColorStop(0,'#ffe98a'); l.addColorStop(.5,'#ffc02e'); l.addColorStop(1,'#f08a1a'); boite(x+2, y+2, Math.max(16,(w-4)*s.jv), 16, 8, l) } g.fillStyle = E; for (const k of [1,2]) g.fillRect(x+w*k/3-1.500, y, 3, 20);
    g.save(); g.beginPath(); g.arc(x-12, y+10, 27, 0, 7); g.fillStyle = '#fff3d8'; g.fill(); g.lineWidth = 5; g.stroke(); g.clip(); spr(b.k+(b.etat === 'sonne' ? 1 : 0), x-12, y+46, .62); g.restore(); texte(BOSS[b.k].nom, x+w/2+8, y-9, 19);
    if (b.etat === 'pause' && !b.vu) b.vu = s.t; if (b.vu && s.t-b.vu < 4) { g.globalAlpha = Math.min(1, (4-s.t+b.vu)*2); BOSS[b.k].ph.split('|').forEach((m, i) => texte(m, L/2, 152+i*31+encoche, 23, '#fff')); g.globalAlpha = 1 }
  },
  hud(s) { this.jauge(s); spr('poisson', 40, 36+encoche, .74); texte(s.croq, 66, 46+encoche, 32, '#fff', 'left'); for (let i = 0; i < 3; i++) { if (s.or[i]) spr('tofuor', 32+i*36, 89+encoche, .62); else { g.globalAlpha = .45; boite(20+i*36, 66+encoche, 24, 23, 7, '#fff'); g.globalAlpha = 1; g.strokeStyle = E; g.lineWidth = 2; g.stroke() } } coeurs(s.vies) },
  appui() {}, score: s => s.croq, fin: n => `${n} croquette${n > 1 ? 's' : ''}.`
};
return {vol, prom, cadre(ctx, l, h, b, e) { g = ctx; L = l; H = h; bas = b; encoche = e }};
})();
