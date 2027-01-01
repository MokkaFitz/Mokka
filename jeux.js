// Les trois jeux. Objets en volume dans jeu.webp, décors peints une fois puis réutilisés.
// Chaque jeu : neuf() l'état, maj() un pas de temps, dessin(), appui(), score(). « robot » : Mokka joue seul.
const Jeux = (() => {
const E = '#4a2a63', SPR = {"arbre0":[0,0,265,447,53.1,165.8,2.5],"arbre1":[269,0,265,447,53.1,165.8,2.5],"arbre2":[538,0,265,447,53.1,165.8,2.5],"colline0":[807,0,496,402,123.9,195.1,2],"colline1":[0,451,496,402,123.9,195.1,2],"mokka9":[500,451,398,388,68.5,123.2,3],"mokka8":[902,451,431,380,84.6,120.1,3],"mokka3":[0,857,419,359,75.5,116.5,3],"mokka5":[423,857,458,352,88.6,116.7,3],"mokka7":[885,857,447,352,85.0,117.5,3],"mokka4":[0,1220,439,350,82.2,112.9,3],"mokka1":[443,1220,430,349,79.1,116.7,3],"mokka2":[877,1220,419,349,75.5,115.0,3],"mokka6":[0,1574,458,345,88.6,115.8,3],"mokka0":[462,1574,439,344,82.2,112.9,3],"sol":[905,1574,288,288,48.0,13.1,3],"concombre0":[1197,1574,99,217,21.1,69.9,3],"concombre1":[1300,1574,97,215,15.3,68.5,3],"carton":[0,1923,234,202,38.9,61.3,3],"buisson":[238,1923,370,182,60.3,58.1,3],"nuage":[612,1923,329,167,81.5,80.0,2],"bloc0":[945,1923,151,151,25.1,47.9,3],"bloc1":[1100,1923,151,151,25.1,47.9,3],"ile":[0,2129,414,144,69.0,5.1,3],"tofu":[418,2129,129,120,21.5,40.6,3],"poisson":[551,2129,212,119,40.2,20.6,3],"fleur0":[767,2129,69,119,10.9,36.0,3],"fleur1":[840,2129,69,119,10.9,36.0,3]};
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

/* ---------- La promenade : Mokka en volume, blocs à patte, cartons et concombres ---------- */
const COTE = 48, MH = 66;
const prom = {
  titre: 'La promenade', aide: 'Touche pour sauter, deux fois pour aller plus haut. Tape les blocs par en dessous et saute sur les concombres\u00a0!',
  neuf: () => ({d: 0, y: 0, py: 0, v: 0, sol: true, sauts: 0, t: 0, vies: 3, pts: 0, inv: 0, pouv: 0, bulle: false, ec: 0, nx: 520, trous: [], objs: [], part: [], txt: [], der: -1}),
  // Une petite scène après l'autre, de plus en plus serrées
  suite(s) {
    const x = s.nx, O = s.objs, v = this.vit(s), dur = Math.min(1, s.t/70), R = Math.random; let w = 200, k;
    const arc = (c, h, n = 5, e = 42) => { for (let i = 0; i < n; i++) { const q = i/(n-1)*2-1; O.push({k:'poisson', x: c + q*e*(n-1)/2, y: h + (1-q*q)*52, i}) } };
    do k = s.nx < 700 ? 0 : 1 + Math.floor(R()*(dur > .15 ? 9 : 5)); while (k === s.der); s.der = k;
    if (k === 0) { O.push(...[0,1,2,3].map(i => ({k:'poisson', x: x+i*44, y: 34, i}))); w = 180 }
    else if (k === 1) { O.push({k:'carton', x: x+20, y: 0}); arc(x+20, 76); w = 130 }
    else if (k === 2) { O.push({k:'concombre', x: x+60, y: 0}); w = 120 }
    else if (k === 3) { const l = v*.40; s.trous.push({a: x, b: x+l}); arc(x+l/2, 62, 5, 42); w = l + 40 }
    else if (k === 4) { for (let i = 0; i < 3; i++) O.push({k:'bloc', x: x+70+i*47, y: 122, c: i === 1 ? (R() < .32 ? 'lumiere' : R() < .55 ? 'tofu' : 'poisson') : 'poisson'}); w = 240 }
    else if (k === 5) { O.push({k:'ile', x: x+130, y: 142}, {k:'tofu', x: x+130, y: 176, i: 0}, {k:'poisson', x: x+88, y: 170, i: 1}, {k:'poisson', x: x+172, y: 170, i: 2}); if (dur > .25) O.push({k:'concombre', x: x+170, y: 0}); w = 250 }
    else if (k === 6) { O.push({k:'carton', x: x, y: 0}, {k:'carton', x: x+48, y: 0}, {k:'carton', x: x+48, y: 42}); O.push({k:'tofu', x: x+48, y: 120, i: 0}); w = 170 }
    else if (k === 7) { const l = v*.95; s.trous.push({a: x, b: x+l}); O.push({k:'ile', x: x+l/2, y: 26}); arc(x+l/2, 84, 3, 46); w = l + 50 }
    else if (k === 8) { O.push({k:'concombre', x: x+40, y: 0}, {k:'concombre', x: x+40+v*.62, y: 0}); w = v*.62 + 110 }
    else { O.push({k:'bloc', x: x+90, y: 122, c: 'tofu'}, {k:'concombre', x: x+190, y: 0}); w = 230 }
    s.nx += w + v*(1 - dur*.35);
  },
  vit: s => Math.min(330, 195 + s.t*1.900) * (s.pouv > 0 ? 1.300 : 1),
  saute(s, muet) { if (s.sol || s.sauts < 2) { s.v = s.sol ? 650 : 560; s.sauts = s.sol ? 1 : 2; s.sol = false; s.ec = .14; s.bulle = false; this.pouf(s, s.d, s.y, 5); if (!muet) Son.saut() } },
  pouf(s, x, y, n, c = ['#ffffffdd']) { for (let i = 0; i < n; i++) s.part.push({x, y: y+4, vx: (Math.random()-.5)*190, vy: 30+Math.random()*130, t: 0, r: 4+Math.random()*6, c: c[i % c.length]}) },
  dit(s, x, y, m, c = '#fff', g = 26) { s.txt.push({x, y, s: m, t: 0, c, g}) },
  maj(s, dt, robot) {
    const v = this.vit(s), mx = L*.27, avant = s.y; s.t += dt; s.d += v*dt; s.inv -= dt; s.ec -= dt; if (s.pouv > 0 && (s.pouv -= dt) <= 0) s.inv = Math.max(s.inv, 1);
    while (s.nx < s.d + L + 260) this.suite(s);
    const surTrou = s.trous.some(t => s.d > t.a+12 && s.d < t.b-12);
    s.v -= (s.bulle ? 260 : 1780)*dt; if (s.bulle) s.v = Math.max(surTrou ? 0 : -110, s.v); s.y += s.v*dt;
    // Sur quoi il se pose
    let appui = surTrou ? -1e9 : 0;
    for (const o of s.objs) { if (o.vole) continue; const dx = Math.abs(o.x - s.d), h = o.k === 'carton' ? o.y+41 : o.k === 'bloc' ? o.y+47 : o.k === 'ile' ? o.y : null; if (h !== null && dx < (o.k === 'ile' ? 82 : 37) && avant >= h-9 && h > appui) appui = h }
    const volait = !s.sol; s.sol = false;
    if (s.v <= 0 && s.y <= appui && avant >= appui-14) { s.y = appui; s.v = 0; s.sol = true; s.sauts = 0; s.bulle = false; if (volait) { s.ec = -.12; this.pouf(s, s.d, s.y, 4) } }
    else if (!s.sauts && volait) s.sauts = 1;
    if (s.y < -130) { s.vies--; s.y = 250; s.v = 0; s.inv = 2.400; s.bulle = true; s.sauts = 1; this.dit(s, mx, bas-200, 'Oups\u00a0!', '#ffd1de', 34); if (!robot) { Son.ouille(); Son.miaou() } }
    const mal = o => { if (s.pouv > 0) { o.vole = 1; o.vx = 260; o.vy = 420; s.pts += 2; this.dit(s, mx+40, bas-170, '+2', '#ffe27a'); if (!robot) Son.pop() } else if (s.inv <= 0) { s.vies--; s.inv = 1.700; o.vole = 1; o.vx = 120; o.vy = 330; this.dit(s, mx, bas-190, 'Aïe\u00a0!', '#ffd1de', 34); this.pouf(s, o.x, o.y+20, 7); if (!robot) Son.ouille() } };
    for (const o of s.objs) {
      if (o.vole) { o.x += (o.vx + v)*dt; o.vy -= 1500*dt; o.y += o.vy*dt; o.a = (o.a || 0) + dt*9; continue }
      const dx = o.x - s.d, ax = Math.abs(dx); if (o.k === 'concombre' && !o.plat && dx < L) o.x -= 26*dt;
      if (o.b > 0) o.b -= dt; if (o.plat) { o.plat -= dt; if (o.plat <= 0) o.fin = 1; continue }
      if (o.k === 'carton') { if (ax < 36 && s.y < o.y+30 && s.y+MH > o.y+6) mal(o) }
      else if (o.k === 'concombre') { if (ax < 36 && s.y < 58) { if (s.v < -40 && avant > 22 && s.pouv <= 0) { o.plat = .45; s.v = 520; s.sauts = 1; s.pts += 3; this.dit(s, mx+20, bas-120-s.y, 'Boing\u00a0! +3', '#d8ff9e'); this.pouf(s, o.x, 20, 7, ['#9be36b','#ffffff']); if (!robot) Son.or() } else mal(o) } }
      else if (o.k === 'bloc') { if (!o.vide && ax < 42 && s.v > 0 && s.y+MH+8 >= o.y && avant < o.y) { o.vide = 1; o.b = .22; s.v = -60; if (o.c === 'lumiere') { s.objs.push({k:'lumiere', x: o.x+60, y: o.y+80, i: 0}); this.dit(s, mx+50, bas-250, 'Oh, la lumière\u00a0!', '#fff6c2', 24); if (!robot) Son.or() } else { const p = o.c === 'tofu' ? 5 : 1; s.pts += p; s.part.push({x: o.x, y: o.y+50, vx: 0, vy: 330, t: 0, spr: o.c}); this.dit(s, mx+(o.x-s.d), bas-230, '+'+p); if (!robot) p > 1 ? Son.or() : Son.pop() } } }
      else if (o.k !== 'ile' && ax < 44 && Math.abs(s.y+36 - o.y) < 52) { o.fin = 1; if (o.k === 'lumiere') { s.pouv = 7; this.dit(s, mx+30, bas-210, 'À toute vitesse\u00a0!', '#ffe27a', 30); if (!robot) { Son.or(); Son.miaou() } } else { const p = o.k === 'tofu' ? 5 : 1; s.pts += p; if (p > 1) this.dit(s, mx+40, bas-130-s.y, '+5', '#ffe27a'); this.pouf(s, o.x, o.y-6, 4, ['#ffe27a','#fff']); if (!robot) p > 1 ? Son.or() : Son.note(880, .07, 'sine', .1, 1320) } }
    }
    for (const p of s.part) { p.t += dt; p.x += p.vx*dt; p.y += p.vy*dt; p.vy -= 420*dt }
    if (s.pouv > 0 && !calme) s.part.push({x: s.d-34, y: s.y+20+Math.random()*50, vx: -60, vy: 40, t: .1, r: 5+Math.random()*5, c: ['#ffe27a','#ff9fc4','#a9e7ff'][Math.random()*3|0]});
    s.part = s.part.filter(p => p.t < .6); s.txt = bulles(s.txt, dt); s.objs = s.objs.filter(o => !o.fin && o.x > s.d-L && o.y > -240); s.trous = s.trous.filter(t => t.b > s.d-L);
    if (robot) { const a = s.d + v*.20, mur = s.objs.some(o => !o.vole && !o.plat && (o.k === 'carton' || o.k === 'concombre') && o.x > s.d-10 && o.x-44 < a && o.y+30 > s.y), tr = s.trous.some(t => a > t.a-4 && s.d < t.a+12); if (s.sol && (mur || tr) || !s.sol && s.sauts < 2 && s.v < -120 && (surTrou || s.objs.some(o => !o.vole && o.k === 'carton' && o.x > s.d-20 && o.x < s.d+80 && o.y+41 > s.y))) this.saute(s, 1); if (robot === true && (s.t > 45 || s.vies < 1)) Object.assign(s, this.neuf()) }
    return s.vies > 0;
  },
  dessin(s) {
    const S = bas-62, d = s.d, mx = L*.27, X = x => mx + x - d;
    const c = g.createLinearGradient(0,0,0,S); c.addColorStop(0,'#3fa9f5'); c.addColorStop(.55,'#8fd6ff'); c.addColorStop(1,'#e2f7ff'); g.fillStyle = c; g.fillRect(0,0,L,H);
    const so = g.createRadialGradient(L*.85,S*.16,10,L*.85,S*.16,190); so.addColorStop(0,'#ffffffcc'); so.addColorStop(.2,'#fffbe08c'); so.addColorStop(1,'#fffbe000'); g.fillStyle = so; g.fillRect(0,0,L,S);
    const file = (pas, vit, f) => { const o = d*vit, i0 = Math.floor((o-180)/pas); for (let i = i0; i*pas - o < L+180; i++) f(i*pas - o, ((i % 997) + 997) % 997) };
    file(190, .07, (x, i) => { g.globalAlpha = .75; spr('nuage', x+40, S*(.44 + (i*29%40)/260), .44 + i%3*.06); g.globalAlpha = 1 }); file(250, .12, (x, i) => spr('nuage', x, S*(i%2 ? .18 : .33) + Math.sin(s.t*.7+i)*4, .74 + (i*13%5)*.12));
    file(300, .18, (x, i) => spr('colline1', x, S+6, 1.620 + (i*7%4)*.14)); g.fillStyle = '#dff4ff55'; g.fillRect(0,0,L,S);
    file(360, .30, (x, i) => spr('colline0', x+120, S+10, 1.180 + (i*11%4)*.12));
    file(132, .55, (x, i) => { if (i%4) spr('arbre' + (i*5%7 < 3 ? 2 : i%2), x + (i*29%40), S+2, .66 + (i*17%5)*.07) });
    const plat = x => !s.trous.some(t => x > t.a-46 && x < t.b+46), deco = (pas, f) => { for (let i = Math.floor((d-L)/pas); i*pas < d+L+80; i++) { const n = ((i%997)+997)%997, x = i*pas + n*53%70; if (plat(x)) f(X(x), n) } };
    deco(170, (x, n) => { if (n%3) spr('buisson', x, S+1, .72 + n%4*.1) }); deco(64, (x, n) => { if (n*7%5 < 2) spr('fleur' + n%2, x, S+4, .8 + n%3*.12) });
    // Le sol, avec ses trous
    const bords = [...s.trous].sort((a,b) => a.a-b.a); let a = d-L; const bouts = []; for (const t of bords) { bouts.push([a, t.a]); a = t.b } bouts.push([a, d+2*L]);
    for (const t of bords) { const l = g.createLinearGradient(0,S,0,H); l.addColorStop(0,'#3a7fc455'); l.addColorStop(1,'#1f4f9a'); g.fillStyle = l; g.fillRect(X(t.a)-20, S+4, t.b-t.a+40, H) }
    for (const [u, w] of bouts) { const x0 = Math.max(-40, X(u)), x1 = Math.min(L+40, X(w)); if (x1 <= x0) continue; g.save(); g.beginPath(); const y0 = S-13; g.moveTo(x0, H); g.lineTo(x0, y0+16); g.quadraticCurveTo(x0, y0, x0+16, y0); g.lineTo(x1-16, y0); g.quadraticCurveTo(x1, y0, x1, y0+16); g.lineTo(x1, H); g.clip();
      const l = g.createLinearGradient(0,S+80,0,H+40); l.addColorStop(0,'#c37a44'); l.addColorStop(1,'#8a4f2c'); g.fillStyle = l; g.fillRect(x0, S+70, x1-x0, H); const [sx,sy,sw,sh] = SPR.sol; for (let i = Math.floor((x0-mx+d)/96); X(i*96) < x1; i++) g.drawImage(atlas, sx, sy, sw, sh, Math.round(X(i*96)*2)/2, S-13, 96.500, 96);
      for (const [x, e] of [[x0,1],[x1,-1]]) { const o = g.createLinearGradient(x,0,x+e*18,0); o.addColorStop(0,'#5b2e1455'); o.addColorStop(1,'#5b2e1400'); g.fillStyle = o; g.fillRect(Math.min(x,x+e*18), S+8, 18, H) } g.restore() }
    // Ombres puis objets
    const ombre = (x, y, r, a = .2) => { g.globalAlpha = a; rond(x, y, r, r*.17, '#173b1c'); g.globalAlpha = 1 };
    for (const o of s.objs) { const x = X(o.x), y = S - o.y; if (x < -140 || x > L+140) continue; const fl = Math.sin(s.t*4 + (o.i || 0)*.7)*4;
      if (o.k === 'carton') { if (!o.vole && !o.y) ombre(x, S+4, 32); spr('carton', x, y+3, .88, o.a) }
      else if (o.k === 'concombre') { if (!o.vole) ombre(x, S+3, 20); g.save(); g.translate(x, y+2); if (o.plat) g.scale(1.350, .32); spr('concombre' + (Math.floor(s.t*5)%2), 0, 0, 1, o.a); g.restore() }
      else if (o.k === 'bloc') spr('bloc' + (o.vide ? 1 : 0), x, y - (o.b > 0 ? Math.sin((.22-o.b)/.22*Math.PI)*13 : 0), 1.020);
      else if (o.k === 'ile') { ombre(x, S+4, 60, .12); spr('ile', x, y+2) }
      else if (o.k === 'lumiere') lumiere(x, y + fl, 21, s.t);
      else { const e = Math.cos(s.t*3 + (o.i||0)*.5); g.save(); g.translate(x, y+fl); if (o.k === 'tofu') { halo(0, -2, 38); spr('tofu', 0, 20, .95, e*.1) } else spr('poisson', 3, 0, .60, e*.16); g.restore() } }
    for (const p of s.part) { const q = 1 - p.t/.6; if (p.spr) spr(p.spr, X(p.x), S-p.y, p.spr === 'tofu' ? .8 : .8); else { g.globalAlpha = q; rond(X(p.x), S-p.y, p.r*(1.400-q*.4), p.r*(1.400-q*.4), p.c); g.globalAlpha = 1 } }
    // Mokka
    const sousTrou = s.trous.some(t => d > t.a && d < t.b); if (!sousTrou) ombre(mx, S+5, 36*Math.max(.4, 1-Math.max(0,s.y)/300), .26);
    if (!(s.inv > 0 && Math.sin(s.t*34) > .35)) { const f = s.sol ? 'mokka' + Math.floor(s.d/17)%8 : s.v > -60 ? 'mokka8' : 'mokka9', e = s.ec > 0 ? 1 + s.ec*.9 : 1 - Math.max(0, -s.ec)*.9; if (s.ec < 0) s.ec = Math.min(0, s.ec + .03);
      if (s.pouv > 0) { halo(mx, S-s.y-44, 84 + Math.sin(s.t*12)*6, s.pouv < 1.500 && Math.sin(s.t*20) > 0 ? .3 : 1); lumiere(mx+92+Math.sin(s.t*6)*6, S-s.y-34+Math.cos(s.t*9)*8, 13, s.t) }
      g.save(); g.translate(mx, S-s.y+4); g.scale(2-e, e); spr(f, 0, 0, 1.060); g.restore();
      if (s.bulle) { g.strokeStyle = '#ffffffcc'; g.lineWidth = 3; g.fillStyle = '#ffffff33'; g.beginPath(); g.arc(mx+4, S-s.y-44, 72, 0, 7); g.fill(); g.stroke(); rond(mx-24, S-s.y-88, 13, 7, '#ffffffbb') } }
    dessBulles(s.txt);
  },
  appui(s, v) { if (v) this.saute(s); else if (s.v > 300 && s.sauts < 2) s.v = 300 }, hud(s) { compte(this.score(s)); coeurs(s.vies) },
  score: s => s.pts + Math.floor(s.d/250), fin: n => `${n} point${n > 1 ? 's' : ''} de promenade.`
};

/* ---------- Pluie de tofu ---------- */
const pluie = {
  titre: 'Pluie de tofu', aide: 'Glisse ton doigt : Mokka attrape le tofu et les croquettes. Attention aux concombres grognons\u00a0!',
  neuf: () => ({x: L/2, cx: L/2, pts: 0, vies: 3, t: 0, pro: .3, objs: [], txt: [], choc: 0, miam: 0, suite: 0}),
  maj(s, dt, robot) {
    s.t += dt; s.pro -= dt; s.choc -= dt; s.miam -= dt; const dur = Math.min(1, s.t/75), T = bas-46, haut = T-78;
    if (robot) { const o = s.objs.filter(o => o.k !== 'c' && o.y < T-20).sort((a,b) => b.y-a.y)[0], c = s.objs.find(c => c.k === 'c' && c.y > haut-120 && Math.abs(c.x-s.x) < 66); s.cx = c ? (c.x > L/2 ? c.x-90 : c.x+90) : o ? o.x : L/2; if (s.t > 40 || s.vies < 1) Object.assign(s, this.neuf()) }
    s.x += (s.cx - s.x) * Math.min(1, dt*(robot ? 7 : 16));
    if (s.pro < 0) { s.pro = .98 - dur*.5; const a = Math.random(), c = .18 + dur*.2; s.objs.push({k: a < c ? 'c' : a < c+.12 ? 'o' : a < c+.145 && s.vies < 3 ? 'v' : 't', x: 34 + Math.random()*(L-68), y: -40, v: 180 + dur*230 + Math.random()*50, r: Math.random()*6}) }
    for (const o of s.objs) { o.y += o.v*dt; if (!o.fin && o.y > haut && o.y < T-8 && Math.abs(o.x-s.x) < 58) { o.fin = 1; let m, c = '#fff';
      if (o.k === 'c') { s.vies--; s.choc = .45; s.suite = 0; if (!robot) Son.ouille(); m = 'Pschh\u00a0!'; c = '#d8ff9e' } else { s.miam = .22; if (o.k === 'v') { s.vies++; if (!robot) Son.or(); m = 'Câlin\u00a0!'; c = '#ffd1de' } else { const p = o.k === 'o' ? 3 : 1; s.pts += p; if (!robot) p > 1 ? Son.or() : Son.pop(); m = '+' + p; if (p > 1) c = '#ffe27a' } } s.txt.push({x: o.x, y: haut-24, s: m, t: 0, c}) } }
    s.objs = s.objs.filter(o => !o.fin && o.y < T+20); s.txt = bulles(s.txt, dt); return s.vies > 0;
  },
  dessin(s) {
    const T = bas-46, x = s.x; fondCuisine(T, L/2); g.fillStyle = '#fff6ea55'; g.fillRect(0,0,L,T);
    for (const o of s.objs) { const a = Math.sin(s.t*3 + o.r)*.3; if (o.k === 't') spr('tofu', o.x, o.y+22, 1.100, a); else if (o.k === 'o') spr('poisson', o.x+4, o.y, 1.120, a); else if (o.k === 'c') spr('concombre0', o.x, o.y+34, 1, a); else { g.save(); g.translate(o.x,o.y); g.rotate(a); g.scale(1.500,1.500); g.lineWidth = 2.500; g.strokeStyle = '#fff'; g.fillStyle = '#ff6f9c'; g.stroke(COEUR); g.fill(COEUR); g.restore() } }
    const w = 150, h = w*665/640, e = s.miam > 0 ? 1.090 : 1; g.save(); g.beginPath(); g.rect(0,0,L,T+4); g.clip(); g.translate(x + (s.choc > 0 ? Math.sin(s.choc*70)*7 : 0), T+24); g.rotate(Math.max(-.2, Math.min(.2, (s.cx-s.x)/400))); g.scale(e, 2-e); if (tete.width) g.drawImage(tete, -w/2, -h, w, h); g.restore();
    nappe(T); for (const d of [-44,44]) pattoune(x+d, T-11); dessBulles(s.txt);
  },
  appui(s, v, x) { if (v) this.bouge(s, x) }, bouge(s, x) { s.cx = Math.max(48, Math.min(L-48, x)) }, hud(s) { compte(s.pts); coeurs(s.vies) },
  score: s => s.pts, fin: n => `${n} point${n > 1 ? 's' : ''} de gourmandise.`
};
return {vol, prom, pluie, cadre(ctx, l, h, b, e) { g = ctx; L = l; H = h; bas = b; encoche = e }, texte};
})();
