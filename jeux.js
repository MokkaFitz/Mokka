// Les deux jeux. Objets en volume dans jeu.webp, décors peints une fois puis réutilisés.
// Chaque jeu : neuf() l'état, maj() un pas de temps, dessin(), appui(), score(). « robot » : Mokka joue seul.
const Jeux = (() => {
const E = '#4a2a63', SPR = {"maison":[0,0,426,572,85.1,220.5,2.5],"roi1":[430,0,232,312,42.7,122.3,2.5],"plouf0":[666,0,284,305,53.5,116.0,2.5],"plouf1":[954,0,284,305,53.5,116.0,2.5],"roi0":[1242,0,232,304,42.7,119.1,2.5],"vroum0":[0,576,285,265,57.6,101.6,2.5],"vroum1":[289,576,285,265,57.6,101.6,2.5],"herosv":[578,576,156,216,29.6,72.1,3],"heros2":[738,576,162,209,27.9,64.5,3],"heros6":[904,576,171,209,31.2,63.5,3],"heros9":[1079,576,147,207,30.4,65.9,3],"heros3":[1230,576,163,206,28.4,66.4,3],"heros7":[0,845,170,205,30.7,65.4,3],"herosi1":[174,845,146,205,27.5,66.6,3],"heros8":[324,845,177,204,31.1,66.2,3],"herosi0":[505,845,155,204,30.6,66.2,3],"herosi2":[664,845,155,204,30.6,66.2,3],"heros0":[823,845,166,199,29.5,66.6,3],"heros4":[993,845,166,197,29.5,66.6,3],"heros1":[1163,845,163,194,28.4,66.4,3],"galet0":[0,1054,192,192,40.0,40.0,2.4],"galet1":[196,1054,192,192,40.0,40.0,2.4],"galet2":[392,1054,192,192,40.0,40.0,2.4],"heros5":[588,1054,170,188,30.7,65.4,3],"herosh":[762,1054,165,185,34.2,64.3,3],"carton":[931,1054,187,161,38.9,61.3,2.4],"concombre0":[1122,1054,72,158,16.4,54.3,2.8],"concombre1":[1198,1054,70,156,11.9,53.3,2.8],"panneau":[1272,1054,130,149,27.3,56.2,2.4],"buisson":[0,1250,296,145,60.3,58.1,2.4],"tofu":[300,1250,129,120,21.5,40.6,3],"tofuor":[433,1250,129,120,21.5,40.6,3],"poisson":[566,1250,212,119,40.2,20.6,3],"bogue0":[782,1250,106,107,18.9,37.9,2.8],"bogue1":[892,1250,106,107,18.9,38.0,2.8],"fantome1":[1002,1250,89,106,20.0,46.4,2.4],"cristal0":[1095,1250,82,105,20.2,38.9,2.4],"cristal1":[1181,1250,96,105,17.9,38.9,2.4],"cristal2":[1281,1250,89,105,14.2,38.9,2.4],"fantome0":[1374,1250,90,105,19.8,46.4,2.4],"bloc0":[0,1399,96,96,20.0,40.0,2.4],"bloc1":[100,1399,96,96,20.0,40.0,2.4],"pierre00":[200,1399,96,96,20.0,40.0,2.4],"pierre01":[300,1399,96,96,20.0,40.0,2.4],"pierre02":[400,1399,96,96,20.0,40.0,2.4],"pierre10":[500,1399,96,96,20.0,40.0,2.4],"pierre11":[600,1399,96,96,20.0,40.0,2.4],"pierre12":[700,1399,96,96,20.0,40.0,2.4],"pierre20":[800,1399,96,96,20.0,40.0,2.4],"pierre21":[900,1399,96,96,20.0,40.0,2.4],"pierre22":[1000,1399,96,96,20.0,40.0,2.4],"brique":[1100,1399,96,96,20.0,40.0,2.4],"touffe1":[1200,1399,231,89,48.1,31.6,2.4],"touffe2":[0,1499,231,89,48.1,31.6,2.4],"neige":[235,1499,81,82,16.9,33.4,2.4],"robot":[320,1499,154,72,32.2,25.3,2.4],"bulle":[478,1499,71,71,14.8,14.8,2.4],"pelote":[553,1499,60,64,12.6,13.3,2.4],"coussin":[617,1499,160,60,33.3,23.8,2.4],"dalle0":[781,1499,284,58,59.2,1.3,2.4],"dalle1":[1069,1499,284,58,59.2,1.3,2.4],"dalle2":[0,1592,284,58,59.2,1.3,2.4]};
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
    if (tete.width) { g.translate(74, T + 20 + cache); g.rotate(s.p*.09 + (s.pris ? Math.sin(s.t*60)*.05 : 0)); g.drawImage(tete, -hw/2, -hh, hw, hh); const c = prom.coiffe, k = hw/640; if (c?.img.width) g.drawImage(c.img, -hw/2, -hh-120*k, hw, hw) } g.restore();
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

/* ---------- La promenade : trois mondes en blocs, vus de loin ---------- */
// # bloc, = brique, ? bloc à patte, L bloc lumière, i dalle (3 cases), m / v dalle mobile, D départ,
// o croquette, G tofu d'or, c concombre, b bogue (pique !), r aspirateur, s coussin, P étape, A arène du boss, > panneau, M maison
const NIVEAUX = [
 {nom: 'Le canyon', boss: 'roi', m: [
  '#                                                                                                                                                      #',
  '#                                                                                                                                                      #',
  '#                                                                                                                                                      #',
  '#                                                                                                                                                      #',
  '#                                                                                                                                                      #',
  '#                                                                                                                                                      #',
  '#                                                                                                                                                      #',
  '#                                                                                                                                                      #',
  '#                                                                                                                                                      #',
  '#                                                                                                                                                      #',
  '#                                                G                                                                                                     #',
  '#                                               i                                                                                                      #',
  '#                                           i                                                               o oG                                       #',
  '#                                    =?=                                    G                              ######                                      #',
  '#                                                                        ######                                                                        #',
  '#                                 o                                                    =L=                         oo                                  #',
  '#                 =?=                                   oo         o o                               oo           #####                                #',
  '#                                   c    c                        #####                                                                                #',
  '#                                ############                                           c                                                              #',
  '# D >  o o o    c      o o o  ##################  o o        P   b      o o o o  c   #########  b c     s    c   b    o     P   A                     M#',
  '########################################################  ###########################################  #################################################',
  '########################################################  ###########################################  #################################################',
  '########################################################  ###########################################  #################################################',
  '########################################################  ###########################################  #################################################']},
 {nom: 'Les ruines', boss: 'vroum', m: [
  '#########################################                                                                                                                  #',
  '#########################################                                                                                                                  #',
  '#           ##      ##      ##      ##                                                                                                                     #',
  '#           ##      ##      ##      ##                                                                                                                     #',
  '#           ##      ##      ##      ##                                                                                                                     #',
  '#           ##      ##      ##      ##                                                                                                                     #',
  '#           ##      ##      ##                                                                                                                             #',
  '#           ##              ##                                                                                                                             #',
  '#           ##              ##                                                                                                                             #',
  '#                           ##                                                                                                                             #',
  '#                                                               G                                        G                                                 #',
  '#                                                            #######                                                                                       #',
  '#                                                        i                                          o   i                                                  #',
  '#                                                                                                                                                          #',
  '#                              ?=?                  f    o o o f     G                             i                                                       #',
  '#                                                ######################                                                                                    #',
  '#                                                                              oo     =?=?=                            L                                   #',
  '#                              c             ###                                                     f   b                                                 #',
  '#                           #########                                                             ##########                                               #',
  '# D >  o o o  f     o o o###############   o     f    o o o r      f      P         b      f   ################  o o o  f       P   A                     M#',
  '###############################################################################  ###########################################################################',
  '###############################################################################  ###########################################################################',
  '###############################################################################  ###########################################################################',
  '###############################################################################  ###########################################################################']},
 {nom: 'La grotte gelée', boss: 'plouf', m: [
  '################################################################################################################################################################',
  '################################################################################################################################################################',
  '#     #  #    #     #      #     #       #          #       #                #                  #       #      #                                               #',
  '#     #  #    #     #      #     #       #          #       #                #                  #       #      #                                               #',
  '#        #    #     #      #     #                  #       #                                   #       #                                                      #',
  '#        #          #            #                          #                                           #                                                      #',
  '#                   #            #                                                                                                                             #',
  '#                                #                                                                       G                                                     #',
  '#                                                                                                                                                              #',
  '#                                                                                                       i                                                      #',
  '#                                                                                                                                                              #',
  '#                                                       o o oG                                                                                                 #',
  '#                                                     #########                                                                                                #',
  '#                                                                                       n    o oG                                                              #',
  '#                                                                                     ############                                                             #',
  '#                             ?=?                                       o                                       =L=                                            #',
  '#                                                                                                                                                              #',
  '#                                           o o o s                             ####                v                                                          #',
  '#                          n        n    ############                  i                                       n     b                                         #',
  '# D >  o o o  n    o o ##################################  n   b   P         r      n   o o o  n            ############  o o o n   P   A                     M#',
  '#######################################################################   ######################################################################################',
  '#######################################################################   ######################################################################################',
  '#######################################################################   ######################################################################################',
  '#######################################################################   ######################################################################################']}];
// Défi du jour : six morceaux plats tirés au sort par la date, un monde et une humeur. e : l'ennemi du monde
const MORCEAUX = [['','','','','','','','','','','','','','       G','','','      =?=','','','   o o o e','##############','##############','##############','##############'],
['','','','','','','','','','','','','       G','','      o o','','','       e','     #####','   #########','##############','##############','##############','##############'],
['','','','','','','','','','','','','','          G','','         i','      oo','','','  o       b','######  ######','######  ######','######  ######','######  ######'],
['','','','','','','','','','','','','','        o e G','       ######','','','   ###','','      e  o o','##############','##############','##############','##############'],
['','','','','','','','','','','','','      o o oG','     #######','','','','','','  s     r','##############','##############','##############','##############'],
['','','','','','','','','','','','','','        G','','       o o','     L','','','   e   e   e','##############','##############','##############','##############'],
['','','','','','','','','','','','      G','','','     i','','','      o o','','  ###  b ###','##############','##############','##############','##############'],
['','','','','','','','','','','','','','','','   o  e  G','  ##########','','','    r    o o','##############','##############','##############','##############'],
['','','','','','','','','','','','','      G','','','','','     v','','   o     e b','##############','##############','##############','##############'],
['','','','','','','','','','','','','','     G','','','   ?=?=?','','','     b   e oo','##############','##############','##############','##############']];
const HUMEURS = [['Patte de lune','Mokka est léger comme un flocon.'],['Pluie de pelotes','Ta pelote revient en une seconde.'],['Double ration','Chaque croquette compte double.'],['Nuit noire','On n’y voit que du bout des moustaches.']], ENNEMI = ['c','f','n'];
function defi(jour) {
  const al = hasard(jour*7919 % 2147483646 + 1); al(); al(); const th = jour % 3, pioche = MORCEAUX.map((m, i) => [al(), m, i]).sort((a, b) => a[0]-b[0]).slice(0, 6), or = [0,2,4];
  const mur = y => (y >= 20 ? '##########' : y === 19 ? '# D  >  o ' : '#         '), fin = y => (y >= 20 ? '##########' : y === 19 ? '  o  M   #' : '         #');
  const m = Array.from({length: 24}, (_, y) => mur(y) + pioche.map((p, k) => p[1][y].padEnd(14).replace(/e/g, ENNEMI[th]).replace('G', or.includes(k) ? 'G' : 'o')).join('') + fin(y));
  return {m, th, humeur: (jour >> 1) % 4};
}
// Point d'attache des chapeaux et des lunettes sur chaque pose : [chapeau x, y, yeux x, y, penché]
const ANCRE = {"heros0":[7.8,-55.1,14.4,-40.7,2.8],"heros1":[7.4,-54.2,14.3,-39.8,1.1],"heros2":[7.3,-52.2,14.3,-37.8,0.3],"heros3":[7.4,-54.2,14.3,-39.8,1.1],"heros4":[7.8,-55.1,14.4,-40.7,2.8],"heros5":[8.2,-54.3,14.4,-39.8,4.5],"heros6":[8.4,-52.2,14.4,-37.8,5.2],"heros7":[8.2,-54.3,14.4,-39.8,4.5],"heros8":[2.7,-53.3,11.6,-41.3,-8.3],"heros9":[-0.2,-53.8,6.8,-39.3,0.8],"herosi0":[1.7,-53.7,9.3,-39.9,-1.9],"herosi1":[1.7,-54.2,9.3,-40.5,-1.9],"herosi2":[1.7,-53.2,9.3,-39.4,-1.9],"herosh":[-6.3,-53.7,1.8,-43.5,-5.9],"herosv":[-0.9,-58.3,9.0,-46.7,-13.1]};
const RECHARGE = 4, T = 40, THEMES = [{fond: '#b06a9a', brume: '120,52,120', gouffre: '255,150,150', air: ['#ffe3b0','#ffd0dc']}, {fond: '#4b3386', brume: '66,38,120', gouffre: '224,140,255', air: ['#f3d6ff','#d3bcff']}, {fond: '#2b7f98', brume: '24,88,120', gouffre: '160,245,255', air: ['#ffffff','#d6fbff']}];
const BOSS = {roi: {nom: 'Le roi Concombre', w: 29, h: 99, ph: 'La pelote l’emmêle,|puis saute sur sa couronne\u00a0!'}, vroum: {nom: 'Gros Vroum', w: 48, h: 84, ph: 'Emmêle ses roues,|puis saute-lui dessus\u00a0!'}, plouf: {nom: 'Plouf', w: 41, h: 92, ph: 'L’heure du bain\u00a0?|Réponds avec la pelote\u00a0!'}};
// Décors peints, chargés seulement pour le monde en cours
const decors = {}, decor = n => decors[n] ||= Object.fromEntries(['ciel','mont','coll','foret'].map(k => { const i = new Image(); i.src = `d-${k}${n}.webp`; return [k, i] }));
const prom = {
  titre: 'La promenade', aide: 'Les flèches pour courir, la patte pour sauter (deux fois, c’est plus haut), et la pelote de laine pour assommer ceux qui piquent\u00a0!', noms: NIVEAUX.map(n => n.nom), coiffe: null, humeurs: HUMEURS,
  neuf(n = 0, cp = null, jour = jourNum()) {
    const X = n > 2 ? defi(jour) : null; if (X) n = X.th; const M = X ? X.m : NIVEAUX[n].m, h = M.length, w = Math.max(...M.map(l => l.length)), c = [], ent = [], iles = []; let arene = null, dep = null; decor(n);
    for (let r = 0; r < h; r++) { c.push([]); for (let i = 0; i < w; i++) { const k = M[r][i] || ' ', x = i*T, y = (r+1)*T; let sol = null;
      if ('#=?Lkg'.includes(k)) sol = k; else if ('imv'.includes(k)) iles.push({k, x, x0: x, y: y-T, y0: y-T, dx: 0, w: 3*T, f: i}); else if (k === 'o' || k === 'G') ent.push({k, x: x+T/2, y: y-T/2, i, n: 0});
      else if (k === 'A') arene = {a: x, b: x + 13.500*T, y}; else if (k === 'D') dep = {x: x+T/2, y};
      else if (k !== ' ') ent.push({k, x: x+T/2, y, x0: x, vx: {c:-38,b:-28,r:-85,f:-34,n:-62}[k] || 0, w: {c:12,b:13,r:30,s:30,P:17,M:24,f:15,n:16}[k] || 10, h: {c:45,b:33,r:18,s:18,P:34,M:50,f:40,n:32}[k] || 20}); c[r].push(sol) } }
    // ordre des tofus d'or de gauche à droite
    ent.filter(e => e.k === 'G').sort((a,b) => a.x-b.x).forEach((e, i) => e.n = i);
    const d = cp || dep, or = cp?.or ? [...cp.or] : [0,0,0]; for (const e of ent) { if (e.k === 'P' && cp && e.x === cp.x) e.ok = 1; if (e.k === 'G' && or[e.n]) e.fin = 1 }
    return {n, defi: !!X, humeur: X ? X.humeur : -1, c, lg: w, h, ent: ent.filter(e => !e.fin), iles, arene, mur: null, boss: null, tirs: [], laine: [], pel: 0, veut: 0, gel: 0, secoue: 0, x: d.x, y: d.y, vx: 0, vy: 0, sens: 1, sol: true, sauts: 0, coyote: 0, tampon: 0, pas: 0, t: 0, vies: 3, inv: 0, pouv: 0, assomme: 0, ec: 0, croq: cp?.croq || 0, or, cp, sur: {x: d.x, y: d.y}, sortie: 0, gagne: false, cam: Math.max(0, d.x-200), cy: null, part: [], txt: [], cmd: {g: 0, d: 0, saut: 0, tient: 0}, muet: false};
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
  gagne(s, n) { if (s.humeur === 2) n *= 2; const a = Math.floor(s.croq/25); s.croq += n; if (Math.floor(s.croq/25) > a && s.vies < 3) { s.vies++; this.dit(s, s.x, s.y-90, 'Un câlin\u00a0!', '#ffb3cc', 30); this.son(s, 'miaou') } },
  // La pelote de laine : se recharge en RECHARGE secondes, rebondit, et file droit sur le boss
  lancer(s) {
    if (s.pel > 0 || s.assomme > 0 || s.sortie) return; s.pel = s.humeur === 1 ? 1 : RECHARGE; const b = s.boss, cible = b && s.mur && b.etat !== 'fini'; if (cible) s.sens = Math.sign(b.x-s.x) || s.sens;
    s.laine.push({x: s.x+s.sens*14, y: s.y-28, vx: s.sens*430 + s.vx*.3, vy: -130, t: 0, a: 0, cible}); s.ec = .1; this.son(s, 'note', 420, .16, 'sine', .16, 880);
  },
  pelotes(s, dt) {
    s.pel = Math.max(0, s.pel-dt); const b = s.boss;
    for (const q of s.laine) { q.t += dt; q.a += q.vx*dt/13; if (q.t > 1.700) q.fin = 1;
      if (q.cible && b) { const dx = b.x-q.x, dy = b.y-BOSS[b.k].h*.5-q.y, n = Math.hypot(dx, dy) || 1; q.vx = dx/n*540; q.vy = dy/n*540 } else q.vy += 1100*dt;
      q.x += q.vx*dt; q.y += q.vy*dt; const i = Math.floor((q.x+Math.sign(q.vx)*10)/T);
      if (!q.cible) { const bas = Math.floor((q.y+12)/T); if (q.vy > 0 && this.plein(s, Math.floor(q.x/T), bas) && q.y+12-bas*T < 16) { q.y = bas*T-12; q.vy = -235 } const j = Math.floor(q.y/T); if (this.plein(s, i, j)) { q.fin = 1; if (s.c[j]?.[i] !== '#') this.cogne(s, i, j) } }
      if (!q.fin) for (const e of s.ent) if ('cbrfn'.includes(e.k) && !e.vole && !e.plat && Math.abs(e.x-q.x) < e.w+14 && q.y+12 > e.y-e.h && q.y-12 < e.y) { e.vole = 1; e.vx = Math.sign(q.vx)*230; e.vy = -420; q.fin = 1; this.gagne(s, 'br'.includes(e.k) ? 2 : 1); this.dit(s, e.x, e.y-60, 'Pof\u00a0!', '#ffd1e6'); this.son(s, 'pop'); break }
      if (q.cible) for (const o of s.tirs) if (o.k === 'bulle' && Math.hypot(o.x-q.x, o.y-q.y) < o.r+13) { o.fin = 1; this.pouf(s, o.x, o.y, 7, ['#d8f4ff','#ffd1ef','#fff']) }
      if (!q.fin && q.cible && Math.abs(b.x-q.x) < BOSS[b.k].w*.8 && q.y > b.y-BOSS[b.k].h && q.y < b.y) { q.fin = 1; if (b.inv <= 0 && !['arrive','fini'].includes(b.etat)) { b.etat = 'sonne'; b.t = b.n = 0; b.emm = 2.600; b.vx = 0; b.ec = .25; s.secoue = .15; this.dit(s, b.x, b.y-130, 'Emmêlé\u00a0!', '#ffb3d4', 32); this.son(s, 'note', 520, .3, 'triangle', .16, 140) } }
      if (q.fin) this.pouf(s, q.x, q.y, 6, ['#ff7fb4','#ffd1e6']) }
    s.laine = s.laine.filter(q => !q.fin);
  },
  // Un pas de physique. k : commandes {g, d, saut (à l'appui), tient}
  pas(s, k, dt) {
    s.t += dt; s.inv -= dt; s.assomme -= dt; s.coyote -= dt; s.tampon -= dt; if (s.pouv > 0) s.pouv -= dt; if (k.saut) { s.tampon = .2; k.saut = 0 } if (k.lance) { k.lance = 0; s.veut = .5 } if ((s.veut -= dt) > 0 && s.pel <= 0 && s.assomme <= 0) { s.veut = 0; this.lancer(s) } this.pelotes(s, dt);
    const dir = s.assomme > 0 ? 0 : (k.d ? 1 : 0) - (k.g ? 1 : 0), max = s.pouv > 0 ? 300 : 250; if (dir) s.sens = dir;
    s.vx += Math.max(-1, Math.min(1, (dir*max - s.vx)/50)) * (s.sol ? 2300 : 2000) * dt; if (!dir && Math.abs(s.vx) < 14) s.vx = 0;
    // Plateaux mobiles : ils emportent Mokka
    for (const p of s.iles) { const x = p.x, y = p.y; if (p.k === 'm') p.x = p.x0 + Math.sin(s.t*.9 + p.f)*64; if (p.k === 'v') p.y = p.y0 + Math.sin(s.t*1.200 + p.f)*58; p.dx = p.x-x; if (s.porte === p) { s.x += p.dx; s.y = p.y } p.av = y }
    if (s.porte?.k === 'r') s.x += s.porte.vx*dt;
    if (s.tampon > 0 && s.assomme <= 0 && (s.sol || s.coyote > 0 || s.sauts < 2)) { const un = s.sol || s.coyote > 0; s.vy = un ? -665 : -600; s.sauts = un ? 1 : 2; s.sol = false; s.porte = null; s.coyote = s.tampon = 0; s.ec = .14; this.pouf(s, s.x, s.y, 5); this.son(s, 'saut') }
    if (!k.tient && s.vy < -260 && !s.lance) s.vy += 2600*dt;
    s.vy = Math.min(s.humeur === 0 ? 420 : 680, s.vy + (Math.abs(s.vy) < 120 && k.tient ? 1050 : s.vy < 0 ? 1650 : 1750)*(s.humeur === 0 ? .62 : 1)*dt); if (s.vy > 0) s.lance = false;
    // Horizontal
    s.x += s.vx*dt; const R = 12, HM = 48; for (const c of [-1,1]) { const i = Math.floor((s.x + c*R)/T); for (const y of [s.y-2, s.y-HM/2, s.y-HM+5]) if (this.plein(s, i, Math.floor(y/T))) { const j = Math.floor((s.y-2)/T), marche = s.y-j*T; /* le bord qu'on frôle se monte tout seul */ if (s.vx*c > 20 && s.vy > -260 && marche < 20 && y === s.y-2 && !this.plein(s, i, j-1) && !this.plein(s, i, j-2)) { s.y = j*T; s.vy = Math.min(s.vy, 0); break } s.x = c > 0 ? i*T - R - .01 : (i+1)*T + R + .01; if (s.vx*c > 0) s.vx = 0; break } }
    // Vertical
    const av = s.y, etait = s.sol; s.y += s.vy*dt; s.sol = false; let sous = null;
    if (s.vy >= 0) {
      const j = Math.floor(s.y/T); if (Math.floor((av-.5)/T) < j || av <= j*T+.5) for (const x of [s.x-R+3, s.x+R-3, s.x]) if (this.plein(s, Math.floor(x/T), j)) { s.y = j*T; s.sol = true; if (s.c[j]?.[Math.floor(s.x/T)] === '#') sous = '#' }
      let p = null; if (!s.sol) for (const q of s.iles) if (s.x > q.x-8 && s.x < q.x+q.w+8 && av <= Math.max(q.y, q.av)+7 && s.y >= q.y-2) { s.y = q.y; s.sol = true; p = q }
      if (!s.sol) for (const e of s.ent) if (e.k === 'r' && !e.vole && Math.abs(e.x-s.x) < e.w+10 && av <= e.y-e.h+8 && s.y >= e.y-e.h-1) { s.y = e.y-e.h; s.sol = true; p = e }
      s.porte = p; if (s.sol) { if (!etait && s.vy > 300) { s.ec = -.12; this.pouf(s, s.x, s.y, 4) } s.vy = 0; s.sauts = 0 } else if (etait) { s.coyote = .17; s.sauts = Math.max(s.sauts, 1) }
    } else { s.porte = null; const j = Math.floor((s.y-HM)/T), o = [s.x, s.x-R+4, s.x+R-4].map(x => Math.floor(x/T)).find(i => i >= 0 && i < s.lg && j >= 0 && this.plein(s, i, j)); if (o !== undefined) { s.y = (j+1)*T + HM; s.vy = 30; this.cogne(s, o, j) } }
    if (sous && s.sol) { const i = Math.floor(s.x/T), j = Math.floor(s.y/T); if (s.c[j]?.[i-1] === '#' && s.c[j]?.[i+1] === '#' && s.inv <= 0) s.sur = {x: s.x, y: s.y} }
    if (s.y > s.h*T+110) { if (!s.muet) { Son.ouille(); Son.miaou() } Object.assign(s, {x: s.sur.x, y: s.sur.y-4, vx: 0, vy: 0, inv: 2.200, sauts: 0, porte: null}); this.dit(s, s.x, s.y-90, 'Oups, on recommence\u00a0!', '#ffd1de', 26) }
    if (s.bosse) s.bosse = s.bosse.filter(b => (b.t -= dt) > 0);
    for (const e of s.ent) {
      if (e.vole) { e.x += e.vx*dt; e.vy += 1500*dt; e.y += e.vy*dt; e.a = (e.a || 0) + dt*8; if (e.y > s.h*T+200) e.fin = 1; continue }
      if (e.plat) { if ((e.plat -= dt) <= 0) e.fin = 1; continue }
      const dx = s.x-e.x, ax = Math.abs(dx); if (ax > 560) continue;
      if (e.k === 'f') { e.y0 ??= e.y; e.x += e.vx*dt; if (Math.abs(e.x-e.x0-20) > 76) e.vx = Math.abs(e.vx)*Math.sign(e.x0+20-e.x); e.y = e.y0-16+Math.sin(s.t*2.400+e.x0)*12; const i = Math.floor((e.x+Math.sign(e.vx)*e.w)/T); if (this.plein(s, i, Math.floor((e.y0-5)/T))) { e.vx = -e.vx; e.x += e.vx*dt*2 } }
      else if (e.vx) { e.x += e.vx*dt; const i = Math.floor((e.x + Math.sign(e.vx)*e.w)/T), j = Math.round(e.y/T); if (this.plein(s, i, j-1) || !this.plein(s, i, j)) { e.vx = -e.vx; e.x += e.vx*dt*2 } }
      if (e.ec) e.ec = Math.max(0, e.ec-dt);
      if (e.k === 'o' && ax < 74 && Math.abs(s.y-24-e.y) < 74) { const q = Math.min(1, dt*9); e.x += dx*q; e.y += (s.y-24-e.y)*q }
      if (e.k === 'o' || e.k === 'G' || e.k === 'l') { if (ax < 27 && Math.abs(s.y-24-e.y) < 40) { e.fin = 1; if (e.k === 'o') { this.gagne(s, 1); this.pouf(s, e.x, e.y, 3, ['#ffe27a','#fff'], .6); this.son(s, 'note', 880, .07, 'sine', .1, 1320) } else if (e.k === 'G') { s.or[e.n] = 1; this.pouf(s, e.x, e.y, 14, ['#ffe27a','#fff','#ffb3cc']); this.dit(s, e.x, e.y-36, 'Tofu d’or\u00a0!', '#ffe27a', 30); if (!s.muet) { Son.or(); Son.note(1320, .25, 'triangle', .14, 1320, .18) } } else { s.pouv = 9; this.dit(s, s.x, s.y-90, 'La lumière\u00a0!!', '#fff3a0', 32); if (!s.muet) { Son.or(); Son.miaou() } } } }
      else if (e.k === 's') { if (s.vy >= 0 && s.y >= e.y-e.h-4 && av <= e.y+2 && ax < e.w+8 && !e.ec) { s.y = e.y-e.h-2; s.vy = -1010; s.lance = true; s.sol = false; s.porte = null; s.sauts = 1; e.ec = .3; this.pouf(s, e.x, e.y-10, 6, ['#ffe27a','#fff']); this.dit(s, e.x, e.y-50, 'Boing\u00a0!', '#ffe27a'); this.son(s, 'note', 260, .25, 'sine', .2, 900) } }
      else if (e.k === 'P') { if (!e.ok && ax < 30 && Math.abs(s.y-e.y) < 70) { e.ok = 1; s.vies = Math.min(3, s.vies+1); s.cp = {x: e.x, y: e.y, or: [...s.or], croq: s.croq}; this.pouf(s, e.x, e.y-50, 12, ['#ff9fc4','#fff','#ffe27a']); this.dit(s, e.x, e.y-90, 'Étape\u00a0!'); this.son(s, 'or') } }
      else if (e.k === 'M') { if (!s.sortie && ax < 26 && s.sol && Math.abs(s.y-e.y) < 20) { s.sortie = 1.500; s.vx = 0; this.pouf(s, e.x, e.y-60, 20, ['#ff9fc4','#fff','#ffe27a','#a9e7ff'], 1.700); if (!s.muet) [523,659,784,1047].forEach((f, i) => Son.note(f, .2, 'triangle', .16, f, i*.12)) } }
      else if ('cbrfn'.includes(e.k) && ax < e.w+R && ax < e.w*.8+R-3 && s.y > e.y-e.h && s.y-HM+8 < e.y) {
        const jette = () => { e.vole = 1; e.vx = s.sens*220; e.vy = -430 };
        if (s.pouv > 0) { jette(); this.gagne(s, 1); this.son(s, 'pop') }
        else if ('cfn'.includes(e.k) && s.vy > 40 && s.y < e.y-e.h*.18) { e.plat = .45; s.vy = k.tient ? -620 : -430; s.lance = false; s.sauts = 1; this.gagne(s, 1); this.pouf(s, e.x, e.y-14, 7, ['#9be36b','#fff']); this.dit(s, e.x, e.y-60, 'Boing\u00a0!', '#d8ff9e'); this.son(s, 'or') }
        else if (!(e.k === 'r' && (s.porte === e || s.y < e.y-e.h+9))) this.mal(s) }
    }
    s.ent = s.ent.filter(e => !e.fin); if (s.arene) this.arene(s, k, dt);
  },
  // Le boss : l'arène se ferme, trois bons sauts sur la tête et il s'excuse
  tir: (s, o) => s.tirs.push({t: 0, ...o}),
  arene(s, k, dt) {
    const A = s.arene, B = BOSS[NIVEAUX[s.n].boss], qui = NIVEAUX[s.n].boss; let b = s.boss;
    if (!b) { if (s.x > A.a+72 && s.sol) { s.mur = A; s.murT = 0; b = s.boss = {k: qui, x: A.b-110, y: A.y-420, vx: 0, vy: 0, sens: -1, pv: 3, etat: 'arrive', t: 0, inv: 0, n: 0, ec: 0}; this.dit(s, (A.a+A.b)/2, A.y-250, B.nom, '#ffe27a', 30); this.son(s, 'note', 110, .5, 'sawtooth', .1, 70) } return }
    if (s.mur) { s.murT += dt; s.x = Math.max(A.a+18, Math.min(A.b-18, s.x)) }
    b.t += dt; b.inv -= dt; if (b.emm > 0) b.emm -= dt; b.ec *= .88; const perdu = 3-b.pv, va = e => { b.etat = e; b.t = 0; b.n = 0 }, vers = Math.sign(s.x-b.x) || 1, g1 = 1700;
    const pose = b.y >= A.y-.5; if (!pose || b.vy < 0) { b.vy += g1*dt; b.y += b.vy*dt; if (b.y >= A.y) { b.y = A.y; b.ec = -.3; s.secoue = .3; this.pouf(s, b.x-30, b.y, 6, ['#ffffffcc'], 1.400); this.pouf(s, b.x+30, b.y, 6, ['#ffffffcc'], 1.400); this.son(s, 'note', 90, .2, 'triangle', .3, 45); if (b.etat === 'arrive') va('pause'); else if (b.etat === 'saute') { if (qui === 'roi' && b.pv < 3) for (const v of [-1,1]) this.tir(s, {k: 'onde', x: b.x+v*40, y: A.y, vx: v*185, r: 15}); va('pause') } b.vx = 0; b.vy = 0 } }
    b.x += b.vx*dt; const mur = b.x < A.a+B.w+4 ? 1 : b.x > A.b-B.w-4 ? -1 : 0; if (mur) b.x = mur > 0 ? A.a+B.w+4 : A.b-B.w-4;
    if (b.etat === 'fini') { if (b.t > 1.700 && s.mur) { s.mur = null; this.dit(s, b.x, b.y-120, 'La voie est libre\u00a0!', '#d8ff9e') } return }
    if (b.etat === 'sonne') { b.vx = 0; if (!(b.emm > 0) && b.t > (b.mou || .9)) { b.inv = Math.max(b.inv, .35); va('pause') } }
    else if (b.etat === 'pause') { b.sens = vers; const at = [1.050,.85,.7][perdu]; if (b.t > at) { if (qui === 'vroum') { va('fonce'); b.sens = vers; b.vx = vers*(390+perdu*55); this.son(s, 'note', 80, .7, 'sawtooth', .08, 260) } else if (qui === 'plouf' && !b.tour) { b.tour = 1; va('tire') } else { b.tour = 0; va('saute'); const vy = qui === 'plouf' ? 760 : 700, d = vy*2/g1, but = qui === 'plouf' ? (b.x > (A.a+A.b)/2 ? A.a+70 : A.b-70) : s.x; b.vy = -vy; b.y -= 1; b.vx = Math.max(-470, Math.min(470, (but-b.x)/d)) } } }
    else if (b.etat === 'fonce') { if (!s.muet && Math.random() < .5) s.part.push({x: b.x-b.sens*50, y: b.y-8, vx: -b.sens*60, vy: -40, t: .1, r: 7, c: '#ffffffaa'}); if (mur) { s.secoue = .4; b.vx = 0; va('sonne'); b.mou = 2.400; this.dit(s, b.x, b.y-120, 'Bong\u00a0!', '#ffe27a', 34); this.son(s, 'note', 120, .3, 'square', .12, 50) } }
    else if (b.etat === 'tire') { b.sens = vers; const nb = 2+(perdu > 0), i = Math.floor(b.t/.62); if (i > b.n && b.n < nb) { b.n++; b.ec = .18; const d = .95, vx = Math.max(-400, Math.min(400, (s.x-b.x)/d)); this.tir(s, {k: 'bulle', x: b.x+vers*34, y: b.y-70, vx, vy: -330, r: 17, b: 1}); this.son(s, 'pop') } if (b.n >= nb && b.t > nb*.62+.5) { if (perdu > 1) for (const x of [s.x, s.x-95, s.x+95]) if (x > A.a+12 && x < A.b-12) this.tir(s, {k: 'goutte', x, y: A.y-430, vy: 0, r: 13}); va('pause') } }
    // Contact
    const R = 11, ax = Math.abs(s.x-b.x);
    if (ax < B.w+R && s.y > b.y-B.h && s.y-44 < b.y && b.inv <= 0) {
      const dessus = s.vy > 30 && s.y < b.y-B.h*.5;
      if (dessus && qui === 'vroum' && b.etat !== 'sonne') { s.vy = -560; s.sauts = 1; s.sol = false; b.inv = .25; this.dit(s, b.x, b.y-130, 'Même pas mal\u00a0!', '#ffd1de', 24); this.son(s, 'note', 200, .1, 'square', .08, 150) }
      else if (dessus || s.pouv > 0) { b.pv--; b.emm = 0; b.mou = .9; b.inv = 1.700; b.vx = 0; s.vy = -640; s.vx = (ax < 4 ? -b.sens : Math.sign(s.x-b.x))*230; s.sauts = 1; s.sol = false; s.porte = null; s.gel = .07; s.secoue = .35; b.ec = -.45; this.pouf(s, b.x, b.y-B.h, 16, ['#ffe27a','#fff','#ff9fc4'], 1.500); if (s.pouv > 0) s.pouv = Math.min(s.pouv, .2); this.son(s, 'or'); this.son(s, 'note', 160, .25, 'square', .12, 60);
        if (b.pv <= 0) { va('fini'); s.tirs = []; s.inv = 0; s.vies = 3; this.gagne(s, 10); this.pouf(s, b.x, b.y-60, 40, ['#ffe27a','#fff','#ff9fc4','#a9e7ff','#c6f58a'], 2.300); this.dit(s, b.x, b.y-150, 'Bravo\u00a0! +10', '#ffe27a', 34); if (!s.muet) { [523,659,784,1047].forEach((f, i) => Son.note(f, .18, 'triangle', .16, f, i*.1)); Son.miaou() } } else { va('sonne'); this.dit(s, b.x, b.y-140, ['Aïe\u00a0!','Ouille\u00a0!'][b.pv-1], '#fff', 32) } }
      else if (b.etat !== 'sonne') this.mal(s) }
    for (const q of s.tirs) { q.t += dt; if (q.k === 'onde') { q.x += q.vx*dt; if (q.t > 1.200) q.fin = 1 } else if (q.k === 'bulle') { q.vy += 620*dt; q.x += q.vx*dt; q.y += q.vy*dt; if (q.y > A.y-q.r) { if (q.b--) { q.y = A.y-q.r; q.vy = -250 } else q.fin = 1 } } else if (q.t > .75) { q.vy += 1300*dt; q.y += q.vy*dt; if (q.y > A.y-8) { q.fin = 1; this.pouf(s, q.x, A.y, 6, ['#a9e7ff','#fff']) } }
      if (q.x < A.a || q.x > A.b) q.fin = 1;
      const haut = q.k === 'onde' ? 26 : q.r; if (!q.fin && Math.abs(q.x-s.x) < q.r+11 && s.y > q.y-haut && s.y-42 < q.y+(q.k === 'onde' ? 0 : q.r)) { if (q.k === 'bulle' && s.vy > 30 && s.y < q.y+6) { q.fin = 1; s.vy = -520; s.sauts = 1; this.gagne(s, 1); this.son(s, 'pop') } else if (s.inv <= 0) { q.fin = q.k !== 'onde'; this.mal(s) } } if (q.fin && q.k === 'bulle') this.pouf(s, q.x, q.y, 7, ['#d8f4ff','#ffd1ef','#fff']) }
    s.tirs = s.tirs.filter(q => !q.fin);
  },
  maj(s, dt, robot) {
    if (robot === true) { s.t += dt; s.muet = true; for (const p of s.iles) { if (p.k === 'm') p.x = p.x0 + Math.sin(s.t*.9+p.f)*64; if (p.k === 'v') p.y = p.y0 + Math.sin(s.t*1.200+p.f)*58 } { const V = this.vue(); s.cam = (1-Math.cos(Math.max(0, s.t-1.500)*.09))/2*Math.max(0, s.lg*T-V.l); s.cy = s.h*T-V.h }; return true }
    if (s.sortie > 0) { s.sortie -= dt; s.t += dt; if (s.sortie <= .05) { s.gagne = true; return false } } else { s.secoue -= dt; if (s.gel > 0) { s.gel -= dt; dt = 0 } for (let r = Math.min(dt, .05); r > 0; r -= 1/120) this.pas(s, s.cmd, Math.min(r, 1/120)) }
    if (s.sol) s.marche = (s.marche || 0) + Math.abs(s.vx)*dt;
    for (const p of s.part) { p.t += dt; p.x += p.vx*dt; p.y += p.vy*dt; p.vy += (p.brique ? 1100 : 420)*dt; if (p.brique) p.a += dt*7 } s.part = s.part.filter(p => p.t < (p.brique ? 1 : .6)); s.txt = bulles(s.txt, dt);
    if (s.pouv > 0 && !calme) s.part.push({x: s.x-s.sens*30, y: s.y-12-Math.random()*44, vx: -s.sens*50, vy: -40, t: .1, r: 4+Math.random()*5, c: ['#ffe27a','#ff9fc4','#a9e7ff'][Math.random()*3|0]});
    const V = this.vue(), but = s.mur ? (s.mur.a+s.mur.b)/2 - V.l/2 : Math.max(0, Math.min(s.lg*T-V.l, s.x - V.l*.5 + s.sens*V.l*.15)), bas = s.h*T-V.h, by = bas < 0 ? bas : Math.max(0, Math.min(bas, s.y - V.h*.60));
    s.cam += (but-s.cam)*Math.min(1, dt*(s.mur ? 3 : 4)); s.cy = s.cy === null ? by : s.cy + (by-s.cy)*Math.min(1, dt*4);
    return s.vies > 0;
  },
  // La salle entière tient à l'écran ; la manette a son pupitre de pierre en dessous
  vue() { const pan = H < 480 ? 0 : 150+(encoche > 20 ? 30 : 0), hv = H-pan, z = Math.min(L/540, Math.max(.56, Math.min(.95, hv/(24*T)))); return {z, hv, l: L/z, h: hv/z} },
  // Blocs taillés au bord, maçonnerie sombre à l'intérieur : peint une fois par tranche de 8 cases
  tranche(s, k, e) {
    const cle = s.n+'-'+k+'-'+e.toFixed(3), C = this.cache ||= new Map(); if (C.has(cle)) { const c = C.get(cle); C.delete(cle); C.set(cle, c); return c } if (!atlas.width) return null;
    const c = document.createElement('canvas'), sol = (i, j) => i < 0 || i >= s.lg || j < 0 || s.c[Math.min(j, s.h-1)][i] === '#', F = SPR['galet'+s.n], f = F[2]/2; c.width = Math.ceil(8*T*e); c.height = Math.ceil((s.h+6)*T*e); const q = c.getContext('2d'); q.imageSmoothingQuality = 'high'; q.scale(e, e);
    for (let a = 0; a < 8; a++) for (let j = 0; j < s.h+6; j++) { const i = k*8+a; if (i >= s.lg || !sol(i, j)) continue; const x = a*T, y = j*T; let pr = 4; for (let d = 1; d < 4 && pr === 4; d++) for (let u = -d; u <= d && pr === 4; u++) for (let v = -d; v <= d; v++) if (!sol(i+u, j+v)) { pr = d; break }
      q.drawImage(atlas, F[0]+(i%2)*f+.5, F[1]+(j%2)*f+.5, f-1, f-1, x, y, T+.6, T+.6); if (pr > 1) { q.globalAlpha = [0,0,.10,.26,.42][pr]; q.fillStyle = '#0c0210'; q.fillRect(x, y, T+.6, T+.6); q.globalAlpha = 1 }
      if (pr === 1) { const n = (i*7919 + j*3571)%97, P = SPR['pierre'+s.n+(n%13 === 0 ? 1 : n%6 === 0 ? 2 : 0)]; q.save(); q.translate(x+T/2, y+T/2); if (n%2) q.scale(-1, 1); q.drawImage(atlas, P[0], P[1], P[2], P[3], -T/2, -T/2, T, T); q.restore() } }
    C.set(cle, c); if (C.size > 7) C.delete(C.keys().next().value); return c },
  dessin(s) {
    const V = this.vue(), L0 = L, H0 = H; if (s.cy === null) s.cy = s.h*T-V.h; g.save(); g.beginPath(); g.rect(0, 0, L, V.hv); g.clip(); g.scale(V.z, V.z); L = V.l; H = V.h; g.imageSmoothingQuality = 'high'; const P = this.monde(s, V); g.restore(); L = L0; H = H0;
    for (const t of s.txt) { t.x = P.X(t.wx)*V.z; t.y = P.Y(t.wy)*V.z } dessBulles(s.txt); if (V.hv < H) this.pupitre(s, V);
  },
  pupitre(s, V) { const y = V.hv, l = g.createLinearGradient(0,y,0,H); l.addColorStop(0,'#b99cf2'); l.addColorStop(.55,'#e3a3d3'); l.addColorStop(1,'#ffb3b8'); g.fillStyle = l; g.fillRect(0,y,L,H-y);
    g.fillStyle = '#ffffff30'; for (let i = 0; i < 9; i++) { const x = (i*97+20)%L, yy = y+34+(i*53)%Math.max(40,H-y-40), k = .5+i%3*.16; g.save(); g.translate(x,yy); g.rotate(i*.7); g.scale(k,k); for (const [a,b,c,d] of [[0,5,11,9],[-13,-5,4.500,6],[13,-5,4.500,6],[-5,-13,4.500,6],[5,-13,4.500,6]]) { g.beginPath(); g.ellipse(a,b,c,d,0,0,7); g.fill() } g.restore() }
    g.fillStyle = E; g.fillRect(0,y-2,L,13); g.fillStyle = '#fffaf0'; g.fillRect(0,y+1,L,7) },
  monde(s, V) {
    const N = {th: s.n}, th = THEMES[s.n], tr = s.secoue > 0 && !calme ? s.secoue*30 : 0, d = s.cam + (Math.random()-.5)*tr, cy = s.cy + (Math.random()-.5)*tr, X = x => x-d, Y = y => y-cy, D = decor(s.n), bas = Math.max(0, s.h*T-V.h)-cy, calee = '#';
    { const h = Math.max(H+20, L*720/430), w = h*430/720, p = Math.min(1, s.cam/Math.max(1, s.lg*T-L)); g.fillStyle = th.fond; g.fillRect(0,0,L,H); if (D.ciel.width) g.drawImage(D.ciel, (L-w)*(.2+.6*p), 0, w, h) }
    const bande = (i, vit, y, w, h) => { if (i.width) for (let x = -((d*vit) % w + w) % w; x < L; x += w) g.drawImage(i, x, y-h, w+.6, h) };
    bande(D.mont, .07, H-190+bas*.1, 780, 416); bande(D.coll, .15, H-110+bas*.22, 720, 336);
    { const l = g.createLinearGradient(0,H*.45,0,H); l.addColorStop(0,`rgba(${th.brume},0)`); l.addColorStop(1,`rgba(${th.brume},.50)`); g.fillStyle = l; g.fillRect(0,0,L,H) }
    bande(D.foret, .30, H-20+bas*.4, 720, 300);
    g.fillStyle = `rgba(${th.brume},.16)`; g.fillRect(0,0,L,H);
    { const y = Y((s.h-5)*T), l = g.createLinearGradient(0,y,0,Y(s.h*T)); l.addColorStop(0,`rgba(${th.gouffre},0)`); l.addColorStop(1,`rgba(${th.gouffre},${.62+.10*Math.sin(s.t*2)})`); g.fillStyle = l; g.fillRect(0,y,L,H) }
    // Petits cristaux et herbes sèches sur les rebords
    const i0 = Math.max(0, Math.floor(d/T)-1), i1 = Math.min(s.lg-1, Math.ceil((d+L)/T)+1), est = (i, j) => s.c[j]?.[i] === '#';
    for (let i = i0; i <= i1; i++) for (let j = 1; j < s.h; j++) if (est(i, j) && !est(i, j-1)) { const n = (i*7919 + j*131)%101; if (n < 9 && est(i-1, j) && est(i+1, j)) spr('cristal'+s.n, X(i*T+20), Y(j*T)+4, .62 + n%4*.12); else if (n > 78) spr('touffe'+[1,2,2][s.n], X(i*T+20), Y(j*T)+3, .5 + n%3*.1) }
    const e = V.z*g.getTransform().a/V.z; for (let k = Math.floor(d/(8*T)); k*8*T < d+L; k++) if (k >= 0 && k*8 < s.lg) { const c = this.tranche(s, k, Math.min(2, e)); if (c) g.drawImage(c, X(k*8*T), Y(0), c.width/Math.min(2, e), c.height/Math.min(2, e)) }
    for (let i = i0; i <= i1; i++) for (let j = 0; j < s.h; j++) { const k = s.c[j][i]; if (!k || k === '#') continue; const b = s.bosse?.find(b => b.i === i && b.j === j), q = b ? Math.sin(b.t/.2*Math.PI)*11 : 0; spr(k === '=' ? 'brique' : k === 'U' ? 'bloc1' : k === 'X' ? 'bloc1' : 'bloc0', X(i*T)+20, Y((j+1)*T)-q) }
    for (const p of s.iles) { const x = X(p.x+60); if (x > -90 && x < L+90) spr('dalle'+s.n, x, Y(p.y)) }
    if (s.mur) { const n = Math.min(1, s.murT*3), y = Y(s.arene.y); for (const x of [s.arene.a-20, s.arene.b+20]) for (let j = 0; j < 7; j++) spr('pierre'+s.n+(j%3 === 1 ? 1 : 0), X(x), y-j*T+(1-n)*280) }
    // Objets
    const ombre = (x, y, r, a = .22) => { g.globalAlpha = a; rond(x, y, r, r*.17, '#1d1540'); g.globalAlpha = 1 };
    for (const e of [...s.ent].sort((a, b) => 'M>Ps'.includes(b.k) - 'M>Ps'.includes(a.k))) { const x = X(e.x), y = Y(e.y); if (x < -170 || x > L+170) continue; const fl = Math.sin(s.t*3.500 + (e.i || 0)*.6)*3;
      if (e.k === 'o') spr('poisson', x+2, y+fl, .60, Math.cos(s.t*2.600 + e.i*.5)*.14);
      else if (e.k === 'G') { halo(x, y, 42 + Math.sin(s.t*4)*3); spr('tofuor', x, y+17+fl, .86, Math.sin(s.t*2)*.12) }
      else if (e.k === 'l') lumiere(x, y + fl*2, 19, s.t);
      else if (e.k === 'M') { halo(x, y-90, 190, .45); spr('maison', x, y+5) }
      else if (e.k === '>') spr('panneau', x, y+4, .95);
      else if (e.k === 's') { const q = e.ec ? 1 - Math.sin(e.ec/.3*Math.PI)*.45 : 1; ombre(x, y+2, 34); g.save(); g.translate(x, y+3); g.scale(2-q, q); spr('coussin', 0, 0); g.restore() }
      else if (e.k === 'P') { ombre(x, y+2, 30); ligne([[x+15,y-20],[x+15,y-92]], '#fff3dc', 5); const v = Math.sin(s.t*5)*3; poly([[x+17,y-92],[x+54,y-80+v],[x+17,y-66]], e.ok ? '#ff5f96' : '#a79bbd'); spr('carton', x, y+3, .80) }
      else { if (!e.vole) ombre(x, Y(e.y0 ?? e.y)+2, e.w+4); const f = Math.floor(s.t*5)%2; g.save(); g.translate(x, y+2); if (e.k === 'n' && !e.plat && !e.vole) { g.translate(0, -16); g.rotate(Math.sin(e.x/17)*.6); g.translate(0, 16) } if (e.plat) g.scale(1.350, .32); if (e.k !== 'r' && e.vx > 0 && !e.vole) g.scale(-1, 1); spr(e.k === 'c' ? 'concombre'+f : e.k === 'b' ? 'bogue'+f : e.k === 'f' ? 'fantome'+f : e.k === 'n' ? 'neige' : 'robot', 0, 0, 1, e.a); g.restore() } }
    if (s.boss) this.peintBoss(s, X, Y, ombre);
    for (const q of s.laine) { const x = X(q.x), y = Y(q.y); g.strokeStyle = '#ff6fa8'; g.lineWidth = 2.600; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); for (let i = 1; i < 9; i++) g.lineTo(x-Math.sign(q.vx)*i*7*Math.min(1, q.t*5), y+Math.sin(q.t*22-i*.9)*i*.9); g.stroke(); spr('pelote', x, y, 1, q.a) }
    for (const p of s.part) { const q = 1 - p.t/.6, x = X(p.x), y = Y(p.y); if (p.brique) spr('brique', x, y+8, .42, p.a); else if (p.spr) spr('poisson', x, y, .55); else { g.globalAlpha = Math.max(0, q); rond(x, y, p.r*(1.400-q*.4), p.r*(1.400-q*.4), p.c); g.globalAlpha = 1 } }
    // Mokka
    const x = X(s.x), y = Y(s.y), dansMaison = s.sortie > 0 ? Math.max(0, s.sortie/1.500) : 1;
    if (!(s.inv > 0 && Math.sin(s.t*34) > .35)) { const f = s.sortie ? 'herosv' : s.assomme > 0 ? 'herosh' : s.sol ? (Math.abs(s.vx) > 25 ? 'heros'+Math.floor((s.marche || 0)/12)%8 : 'herosi'+(s.t%3.400 > 3.220 ? 2 : Math.floor(s.t*1.800)%2)) : s.vy < 60 ? 'heros8' : 'heros9', e = s.ec > 0 ? 1+s.ec*.9 : 1+s.ec*1.100; s.ec *= .86;
      if (s.sol) ombre(x, y+2, 20, .28*dansMaison); if (s.pouv > 0) { halo(x, y-26, 62+Math.sin(s.t*12)*6, s.pouv < 1.500 && Math.sin(s.t*20) > 0 ? .3 : 1); lumiere(x+s.sens*62, y-30+Math.cos(s.t*9)*8, 10, s.t) }
      g.save(); g.globalAlpha = dansMaison; g.translate(x, y+3); g.scale(s.sens*(2-e)*(.6+.4*dansMaison), e*(.6+.4*dansMaison)); spr(f, 0, 0); this.coiffer(f); g.restore() }
    for (let i = 0; i < 22; i++) { const v = 20+i%5*11, h = H+40, w = L+60, sens = s.n === 2 ? 1 : -1, px = ((i*137 - d*(.5+i%3*.3) + Math.sin(s.t*.8+i)*26) % w + w) % w - 30, py = ((i*71 + sens*s.t*v) % h + h) % h - 20; g.globalAlpha = .35+.45*Math.abs(Math.sin(s.t*1.600+i)); rond(px, py, 1.400+i%3*.9, 1.400+i%3*.9, th.air[i%2]) } g.globalAlpha = 1;
    { const v = g.createRadialGradient(L/2,H*.46,Math.min(L,H)*.42,L/2,H*.46,Math.max(L,H)*.66); v.addColorStop(0,'#1a083000'); v.addColorStop(1,'#2a104055'); g.fillStyle = v; g.fillRect(0,0,L,H) }
    if (s.humeur === 3) { const r = 150+Math.sin(s.t*3)*5, v = g.createRadialGradient(x, y-24, r*.45, x, y-24, r*1.500); v.addColorStop(0,'#1b0c3a00'); v.addColorStop(1,'#1b0c3ae0'); g.fillStyle = v; g.fillRect(0,0,L,H) }
    return {X, Y};
  },
  // Le même chapeau que sur la photo de l'accueil. Image de 640 x 640 dont le haut du crâne est en (304, 254)
  coiffer(f) { const c = this.coiffe, a = ANCRE[f]; if (!c?.img.width || !a) return; const k = .088; g.save(); g.translate(a[c.yeux ? 2 : 0], a[c.yeux ? 3 : 1]); g.rotate(a[4]*Math.PI/180); g.drawImage(c.img, -(c.yeux ? 342 : 304)*k*(c.yeux ? .9 : 1), -(c.yeux ? 548 : 262)*k, 640*k*(c.yeux ? .9 : 1), 640*k); g.restore() },
  peintBoss(s, X, Y, ombre) {
    const b = s.boss, B = BOSS[b.k], x = X(b.x), y = Y(b.y), sol = Y(s.arene.y), ko = b.etat === 'sonne' || b.etat === 'fini';
    for (const q of s.tirs) { const px = X(q.x), py = Y(q.y); if (q.k === 'onde') { const k = Math.min(1, q.t*6)*(1-Math.max(0, q.t-.9)/.3); g.save(); g.translate(px, sol+3); g.scale(Math.sign(q.vx)*1, k); g.fillStyle = '#fff6d8'; g.strokeStyle = E; g.lineWidth = 3; g.beginPath(); g.moveTo(-22,0); g.quadraticCurveTo(-4,-10,2,-30); g.quadraticCurveTo(16,-34,16,-18); g.quadraticCurveTo(8,-22,9,-12); g.quadraticCurveTo(12,-2,22,0); g.closePath(); g.stroke(); g.fill(); g.restore() } else if (q.k === 'bulle') spr('bulle', px, py, q.r/15*(1+Math.sin(q.t*14)*.05)); else { g.globalAlpha = .25+.25*Math.sin(q.t*24); rond(px, sol+2, 18, 4, '#0a3a9a'); g.globalAlpha = 1; if (q.t > .5) { g.fillStyle = '#4fb6ff'; g.strokeStyle = '#fff'; g.lineWidth = 2.500; g.beginPath(); g.moveTo(px, py-22); g.quadraticCurveTo(px+13, py, px+11, py+5); g.arc(px, py+4, 11, .1, 3.040); g.quadraticCurveTo(px-13, py, px, py-22); g.stroke(); g.fill() } } }
    const q = b.etat === 'fini' ? Math.max(0, 1-Math.max(0, b.t-1)/.6) : 1; if (!q) return;
    g.globalAlpha = .3; rond(x, sol+3, (B.w+16)*Math.max(.4, 1-(sol-y)/400), 8, '#1d1540'); g.globalAlpha = 1;
    let sx = 1, sy = 1, dx = 0; if (b.etat === 'pause' && b.y >= s.arene.y-1) { const a = Math.min(1, b.t/.8); sy = 1-.10*a+Math.sin(s.t*6)*.015; sx = 1+.08*a; if (b.k === 'vroum') dx = Math.sin(s.t*70)*3*a } else if (b.vy < -80) { sy = 1.090; sx = .94 } sy += b.ec*.6; sx -= b.ec*.45;
    if (b.etat === 'fini') dx = Math.sin(b.t*40)*4*q;
    if (!(b.inv > 0 && b.etat !== 'fini' && Math.sin(s.t*40) > .5)) { g.save(); g.translate(x+dx, y+4); g.scale((b.sens > 0 ? -1 : 1)*sx*q, sy*q); spr(b.k+(ko ? 1 : 0), 0, 0); g.restore() }
    if (b.emm > 0) { const k = Math.min(1, b.emm*3), W = B.w*(b.k === 'roi' ? 1.05 : .98); g.lineCap = 'round'; for (const [c, l] of [['#8f1c49',6],['#ff7fb4',3.400]]) { g.strokeStyle = c; g.lineWidth = l; g.globalAlpha = k; for (let i = 0; i < 5; i++) { const yy = y-B.h*(.14+i*.14), d = (i%2 ? 1 : -1)*9; g.beginPath(); g.moveTo(x-W, yy-d); g.quadraticCurveTo(x, yy+13, x+W, yy+d); g.stroke() } } g.globalAlpha = 1; spr('pelote', x+W*.8, y-4, .8, Math.sin(s.t*9)*.3) }
    if (ko) for (let i = 0; i < 4; i++) { const a = s.t*5+i*1.571; lumiere(x+Math.cos(a)*44, y-B.h-18+Math.sin(a)*9, 5, s.t) }
  },
  jauge(s) {
    const b = s.boss; if (!b || b.etat === 'fini') return; const w = Math.min(230, L-130), x = L/2-w/2+16, V = this.vue(), y = V.hv + (V.hv < H ? -1 : -40); s.jv = (s.jv ?? 0) + (b.pv/3-(s.jv ?? 0))*.12;
    g.lineWidth = 5; g.strokeStyle = E; boite(x, y, w, 20, 10, '#3a2352'); g.stroke(); if (s.jv > .03) { const l = g.createLinearGradient(0,y,0,y+20); l.addColorStop(0,'#ffe98a'); l.addColorStop(.5,'#ffc02e'); l.addColorStop(1,'#f08a1a'); boite(x+2, y+2, Math.max(16,(w-4)*s.jv), 16, 8, l) } g.fillStyle = E; for (const k of [1,2]) g.fillRect(x+w*k/3-1.500, y, 3, 20);
    g.save(); g.beginPath(); g.arc(x-12, y+10, 27, 0, 7); g.fillStyle = '#fff3d8'; g.fill(); g.lineWidth = 5; g.stroke(); g.clip(); spr(b.k+(b.etat === 'sonne' ? 1 : 0), x-12, y+46, .72); g.restore(); texte(BOSS[b.k].nom, x+w/2+8, y-12, 19);
    if (b.etat === 'pause' && !b.vu) b.vu = s.t; const ouvert = b.etat === 'sonne' && b.inv <= 0 && b.pv < 4; if (ouvert) texte('Vite, saute-lui dessus\u00a0!', L/2, 167+encoche, Math.min(25, L/17), '#ffe27a');
    else if (b.vu && b.pv === 3 && b.etat !== 'sonne') { g.globalAlpha = 1; BOSS[b.k].ph.split('|').forEach((m, i) => texte(m, L/2, 152+i*31+encoche, Math.min(23, L/19), '#fff')); g.globalAlpha = 1 }
  },
  hud(s) { this.jauge(s); spr('poisson', 40, 36+encoche, .74); texte(s.croq, 66, 46+encoche, 32, '#fff', 'left'); for (let i = 0; i < 3; i++) { if (s.or[i]) spr('tofuor', 32+i*36, 89+encoche, .62); else { g.globalAlpha = .45; boite(20+i*36, 66+encoche, 24, 23, 7, '#fff'); g.globalAlpha = 1; g.strokeStyle = E; g.lineWidth = 2; g.stroke() } } coeurs(s.vies) },
  appui() {}, score: s => s.croq, theme: n => n > 2 ? defi(jourNum()) : null, fin: n => `${n} croquette${n > 1 ? 's' : ''}.`
};
return {vol, prom, cadre(ctx, l, h, b, e) { g = ctx; L = l; H = h; bas = b; encoche = e }};
})();
