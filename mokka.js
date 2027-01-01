// Partagé par les deux propositions : les mots de Mokka, la mémoire du téléphone, les sons.
const MERCIS = [
"Merci pour tes genoux. Meilleur endroit du monde, et j’en ai testé beaucoup.",
"Merci d’exister le matin. Et pas seulement parce que tu ouvres les croquettes.",
"Merci pour la lumière par la fenêtre. Elle fait un carré chaud, pile à ma taille.",
"Merci pour tes mains. Surtout celle qui gratte derrière l’oreille gauche.",
"Merci pour la couette. Quelqu’un a inventé ça, et personne n’en parle assez.",
"Merci pour ton rire. Je fais semblant de dormir, mais j’écoute.",
"Merci pour les feuilles mortes. Elles craquent sous les pattes, c’est gratuit.",
"Merci pour ta patience. Je sais très bien ce que j’ai fait à ce rideau.",
"Merci pour les soirs où on ne fait rien. Ce sont mes préférés.",
"Merci pour l’odeur du café. Je n’en bois pas, mais ça veut dire que tu es là.",
"Merci à ton corps qui te porte toute la journée. Il mérite une sieste, lui aussi.",
"Merci pour les gens qui t’écrivent juste pour savoir si ça va.",
"Merci pour l’eau chaude de la douche. Je n’irai pas, mais ça me réjouit pour toi.",
"Merci pour la musique que tu mets quand tu cuisines.",
"Merci de me raconter ta journée. Je réponds rarement, mais je retiens tout.",
"Merci pour les détours. C’est là qu’on trouve les meilleures odeurs.",
"Merci pour cette personne à qui tu penses, là, maintenant.",
"Merci pour tes oreilles quand je miaule à cinq heures. Vraiment. Pardon.",
"Merci pour le silence de l’appartement quand la pluie tape dehors.",
"Merci pour les choses que tu as réparées sans que personne ne le remarque.",
"Merci pour le premier morceau de chocolat. Et pour le deuxième.",
"Merci pour tes idées bizarres. Les idées sages font de mauvais jeux.",
"Merci pour le tofu. Je ne regrette rien.",
"Merci pour hier. Tu as fait de ton mieux avec ce que tu avais.",
"Merci pour les rires qu’on n’arrive pas à arrêter.",
"Merci pour ta façon de dire mon nom.",
"Merci pour les livres sur l’étagère, même ceux que tu n’as pas finis.",
"Merci pour le ciel. Il change tout le temps et il ne demande rien.",
"Merci pour les pulls. Chauds pour toi, parfaits pour mes poils.",
"Merci pour les amis qui viennent à la maison et me saluent en premier.",
"Merci pour tes « non ». Ils gardent de la place pour les bons « oui ».",
"Merci pour la petite voix en toi qui essaie encore.",
"Merci pour les oiseaux derrière la vitre. Ma série préférée.",
"Merci pour les choses simples : du pain, du beurre, toi.",
"Merci pour les dimanches, même quand on est mardi.",
"Merci pour tout ce que tu as appris depuis un an. Moi, j’ai appris à ouvrir le placard.",
"Merci pour ta douceur. Elle se remarque plus que tu ne crois.",
"Merci pour les arbres de la résidence. Je les connais tous personnellement.",
"Merci pour les souvenirs qui reviennent sans prévenir et font sourire.",
"Merci pour ce moment, là. Tu respires, je ronronne, tout va bien.",
"Merci pour les plantes qui repoussent après mon passage.",
"Merci de m’avoir choisi une place dans ta vie. Et sur l’oreiller.",
"Merci pour les cartons. Tous les cartons. Sans exception."
];
const ELANS = [
"Aujourd’hui, commence petit. Une patte, puis l’autre.",
"Étire-toi. Longtemps. Le monde peut attendre la fin de l’étirement.",
"Tu n’as pas besoin d’aller vite. J’ai attrapé des tas de choses en marchant.",
"Va là où il y a du soleil. Ça marche pour presque tout.",
"Si la porte est fermée, assieds-toi devant et insiste.",
"Fais une seule chose importante. Le reste, c’est du bonus.",
"Tu as déjà traversé des jours plus durs que celui-ci.",
"Tombe si tu veux. Le secret, c’est de se relever comme si c’était prévu.",
"Demande ce que tu veux. Clairement. Plusieurs fois. Avec les yeux, si besoin.",
"Bois un verre d’eau. Un entier. Pas comme moi.",
"Ta curiosité est un super-pouvoir. Va renifler quelque chose de nouveau.",
"On t’aime pour toi, pas pour ta liste de tâches.",
"Le courage, c’est parfois juste sortir de la couette.",
"Prends toute la place dont tu as besoin. Je le fais chaque nuit.",
"Cinq minutes suffisent pour commencer. Mets un minuteur, je surveille.",
"Dis-toi aujourd’hui ce que tu dirais à ton meilleur ami.",
"Tout n’est pas urgent. La plupart des choses se règlent après la sieste.",
"Envoie ce message que tu repousses. Je reste à côté.",
"Tu peux changer d’avis. J’entre et je sors dix fois par jour.",
"Regarde en haut au moins une fois aujourd’hui. C’est là que sont les bonnes étagères.",
"Ce que tu fais compte, même quand personne n’applaudit.",
"Respire doucement : quatre temps pour inspirer, six pour souffler. Encore une fois.",
"Ose le premier pas. Le deuxième suit tout seul, c’est mécanique.",
"Ton rythme est le bon rythme.",
"Garde un peu d’énergie pour quelque chose de complètement inutile et drôle.",
"Si ça fait peur, approche en biais. Technique de chat.",
"Fais-toi un vrai repas aujourd’hui. Et partage le tofu.",
"Tu sais faire plus de choses que tu ne l’imagines.",
"Une mauvaise matinée ne fait pas une mauvaise journée.",
"Lève la tête, queue en l’air : on y va.",
"Laisse une chose imparfaite aujourd’hui. Le monde tiendra debout.",
"Tu as le droit de te reposer avant l’épuisement.",
"Célèbre la petite victoire. Moi, je cours dans le couloir.",
"Choisis la compagnie de ceux qui te font du bien.",
"Le bazar sur le bureau ne dit rien de ta valeur. Je dors dessus avec plaisir.",
"Recommence. Ce n’est pas repartir de zéro, c’est repartir avec tes griffes.",
"Ce soir, pose le téléphone un peu plus tôt. Mes oreilles sont plus douces.",
"Fais confiance à ton instinct. Le mien trouve toujours les croquettes.",
"Aujourd’hui peut être simple. Laisse-le faire.",
"Quoi qu’il arrive, il y a quelqu’un de roux qui t’attend à la maison.",
"Tu as le droit d’avoir de l’ambition et un plaid."
];
const COUCOUS = ["Mrrraou !","Prrrrrr…","Encore.","Un peu plus à gauche.","Je t’aime bien, tu sais.","Miaou, Alice.","On joue ?","Tu sens bon.","Et mes croquettes ?","Câlin accepté."];

const jourCle = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const jourNum = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
// 43 et 41 n'ont aucun diviseur commun : la même paire ne revient qu'après 1 763 jours.
const merciDu = (n = jourNum()) => MERCIS[n % MERCIS.length];
const elanDu  = (n = jourNum()) => ELANS[n % ELANS.length];
const dateFr = (c, o = {weekday:'long', day:'numeric', month:'long'}) => new Date(c + 'T12:00').toLocaleDateString('fr-FR', o).replace(/\b1 (?=\D)/, '1er ');

function memoire(prefixe) {
  return {
    lire(k, d) { try { return JSON.parse(localStorage.getItem(prefixe + k)) ?? d } catch { return d } },
    ecrire(k, v) { try { localStorage.setItem(prefixe + k, JSON.stringify(v)); return true } catch { return false } }
  };
}
try { navigator.storage?.persist?.().catch(() => {}) } catch {}

// Sons fabriqués sur place. iPhone : rien ne sort si le bouton silence est activé.
const Son = {
  actif: true,
  ctx() {
    if (!this.actif) return null;
    try { this.c ||= new (window.AudioContext || window.webkitAudioContext)(); if (this.c.state !== 'running') this.c.resume(); return this.c } catch { return null }
  },
  note(f, d = .12, type = 'sine', v = .15, vers = f, quand = 0) {
    const c = this.ctx(); if (!c) return;
    const t = c.currentTime + quand, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(vers, t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + d + .02);
  },
  pop() { this.note(520, .1, 'sine', .16, 880) },
  or() { this.note(660, .1, 'triangle', .16); this.note(990, .16, 'triangle', .16, 990, .08) },
  ouille() { this.note(220, .25, 'triangle', .2, 90) },
  saut() { this.note(300, .16, 'sine', .14, 620) },
  miaou() {
    const c = this.ctx(); if (!c) return;
    const t = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
    o.type = 'sawtooth'; f.type = 'bandpass'; f.Q.value = 3;
    o.frequency.setValueAtTime(480, t); o.frequency.linearRampToValueAtTime(760, t + .15); o.frequency.linearRampToValueAtTime(430, t + .5);
    f.frequency.setValueAtTime(900, t); f.frequency.linearRampToValueAtTime(2100, t + .18); f.frequency.linearRampToValueAtTime(700, t + .5);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.22, t + .08); g.gain.linearRampToValueAtTime(.0001, t + .52);
    o.connect(f).connect(g).connect(c.destination); o.start(t); o.stop(t + .55);
  },
  // Le vrai ronron : une boucle dont on monte et baisse le volume
  async ronron(duree = 1.8, v = 1) {
    const c = this.ctx(); if (!c) return; this.fin = Math.max(this.fin || 0, c.currentTime + duree);
    if (!this.rr) this.rr = new Promise(ok => { const o = Uint8Array.from(atob(RONRON.son), x => x.charCodeAt(0)).buffer; c.decodeAudioData(o, ok, () => ok(null)) });
    const b = await this.rr; if (!b || !this.actif) return;
    if (!this.r) { const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.loop = true; s.loopStart = .1; s.loopEnd = .1 + RONRON.duree; g.gain.value = .0001; s.connect(g).connect(c.destination); s.start(0, .1 + Math.random()*RONRON.duree); this.r = {s, g} }
    this.volume(v, .35); clearTimeout(this.rt); this.rt = setTimeout(() => this.chut(), Math.max(50, (this.fin - c.currentTime)*1000));
  },
  volume(v, d = .5) { if (!this.r) return; const p = this.r.g.gain, t = this.c.currentTime; p.cancelScheduledValues(t); p.setTargetAtTime(v, t, d/3) },
  chut(d = .9) { clearTimeout(this.rt); this.fin = 0; if (!this.r) return; const {s} = this.r; this.volume(.0001, d); this.r = null; s.stop(this.c.currentTime + d*2) }
};

const installee = () => navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const surIphone = () => /iPhone|iPad|iPod/.test(navigator.userAgent);
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('serviceWorker' in navigator && /^http/.test(location.protocol)) { try { navigator.serviceWorker.register('sw.js').catch(() => {}) } catch {} }
