// La vraie photo de Mokka, qui respire, remue une oreille et dont le poil suit le doigt.
// c : [x, y, rayon] du ventre, o : oreilles [x, y, rayon, sens] ; tout est en fraction de l'image.
const POSES = {
  'face':   {c: [.50,.62,.42,.006], o: [[.13,.16,.17,1],[.87,.16,.17,-1]], couche: 0},
  'boule':  {c: [.44,.30,.34,.026], o: [[.47,.79,.085,1],[.65,.70,.085,-1]], couche: 1},
  'carton': {c: [.52,.33,.20,.016], o: [[.42,.44,.055,1],[.63,.46,.055,-1]], couche: 1}
};
const Vivant = (() => {
  const MARGE = .05, TR = 6, fs = `precision mediump float;varying vec2 u;uniform sampler2D s;uniform vec4 c;uniform vec4 o0,o1;uniform vec2 f[${TR}];uniform vec2 d[${TR}];uniform float a,r;
  vec2 tourne(vec2 p,vec4 o){if(abs(o.w)<.001)return p;vec2 q=(p-o.xy)*vec2(a,1.);float k=exp(-dot(q,q)/(o.z*o.z));float t=o.w*k;q=mat2(cos(t),-sin(t),sin(t),cos(t))*q;return o.xy+q/vec2(a,1.);}
  void main(){vec2 p=u*${(1+2*MARGE).toFixed(2)}-${MARGE.toFixed(2)};vec2 q=p;
   p=tourne(p,o0);p=tourne(p,o1);
   vec2 b=(p-c.xy)*vec2(a,1.);p-=(p-c.xy)*r*exp(-dot(b,b)/(c.z*c.z));
   float ec=0.;for(int i=0;i<${TR};i++){vec2 e=(q-f[i])*vec2(a,1.);float k=exp(-dot(e,e)/.0075);p-=d[i]*k;ec+=length(d[i])*k;}
   vec4 v=texture2D(s,p);if(p.x<0.||p.y<0.||p.x>1.||p.y>1.)v=vec4(0.);
   float poil=sin(dot(q,vec2(310.,170.))+6.*sin(q.y*41.)+4.*sin(q.x*53.));v.rgb*=1.+min(ec*5.,.16)*(.55+.45*poil);gl_FragColor=vec4(min(v.rgb,vec3(v.a)),v.a);}`;
  let g, cv, P, pose = null, larg = 1, haut = 1, rid = 0, prec = 0, t = 0, calme_ = 0, tr = [], ore = [{t: 9, n: 3}, {t: 9, n: 5}], tex;
  function prepare(c) {
    cv = c; g = c.getContext('webgl', {premultipliedAlpha: true, alpha: true}); if (!g) return false;
    P = g.createProgram(); for (const [k, s] of [[g.VERTEX_SHADER, 'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0,1);}'], [g.FRAGMENT_SHADER, fs]]) { const o = g.createShader(k); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) return false; g.attachShader(P, o) }
    g.linkProgram(P); if (!g.getProgramParameter(P, g.LINK_STATUS)) return false; g.useProgram(P); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), g.STATIC_DRAW);
    const a = g.getAttribLocation(P, 'p'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); tex = g.createTexture(); g.bindTexture(g.TEXTURE_2D, tex);
    for (const [k, v] of [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]]) g.texParameteri(g.TEXTURE_2D, k, v);
    return true;
  }
  const U = n => g.getUniformLocation(P, n);
  function image(n) {
    rid = requestAnimationFrame(image); const dt = Math.min(.05, (n-prec)/1000); prec = n; if (document.hidden || !cv.offsetParent) return; t += dt;
    const l = Math.round(cv.clientWidth*Math.min(2, devicePixelRatio || 1)), h = Math.round(cv.clientHeight*Math.min(2, devicePixelRatio || 1)); if (!l) return; if (cv.width !== l || cv.height !== h) { cv.width = l; cv.height = h } g.viewport(0, 0, l, h);
    // le poil revient doucement en place
    for (const q of tr) { q.v[0] += (-q.d[0]*70 - q.v[0]*11)*dt; q.v[1] += (-q.d[1]*70 - q.v[1]*11)*dt; q.d[0] += q.v[0]*dt; q.d[1] += q.v[1]*dt; q.t += dt } tr = tr.filter(q => q.t < 1.200);
    for (const o of ore) { o.t += dt; if ((o.n -= dt) < 0) { o.n = calme ? 99 : 3.500 + Math.random()*6; o.t = 0 } }
    const ang = o => o.t < .5 ? Math.sin(o.t/.5*Math.PI*3)*.34*(1-o.t/.5) : 0, cy = (t % 3.600)/3.600, souffle = calme ? 0 : cy < .42 ? .5-.5*Math.cos(cy/.42*Math.PI) : .5+.5*Math.cos((cy-.42)/.58*Math.PI);
    g.uniform1f(U('a'), larg/haut); g.uniform4f(U('c'), ...pose.c); g.uniform1f(U('r'), souffle*pose.c[3]*4);
    pose.o.forEach((o, i) => g.uniform4f(U('o'+i), o[0], o[1], o[2], ang(ore[i])*o[3]));
    const F = new Float32Array(TR*2), D = new Float32Array(TR*2); tr.slice(-TR).forEach((q, i) => { F.set(q.p, i*2); D.set(q.d, i*2) }); g.uniform2fv(U('f'), F); g.uniform2fv(U('d'), D);
    g.clearColor(0,0,0,0); g.clear(g.COLOR_BUFFER_BIT); g.drawArrays(g.TRIANGLES, 0, 3);
  }
  return {
    // L'image reste dessous : si le dessin n'est pas possible, on garde la photo fixe
    montre(c, img, nom) { const va = () => { if (!img.naturalWidth || img.dataset.n !== nom) return; if (!g && !prepare(c)) { c.hidden = true; g = null; return } pose = POSES[nom]; larg = img.naturalWidth; haut = img.naturalHeight; tr = []; g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, img); c.hidden = false; img.style.opacity = 0; cancelAnimationFrame(rid); prec = performance.now(); rid = requestAnimationFrame(image) }; img.dataset.n = nom; img.style.opacity = ''; c.hidden = true; img.complete ? va() : img.onload = va },
    cache(c, img) { img.dataset.n = ''; cancelAnimationFrame(rid); c.hidden = true; img.style.opacity = '' },
    // x, y : doigt ; dx, dy : son élan, en fraction de l'image
    touche(x, y, dx, dy) { if (!pose) return; const k = Math.hypot(dx, dy) || 1, m = Math.min(k, .055)/k; tr.push({p: [x, y], d: [dx*m*.9, dy*m*.9], v: [0, 0], t: 0}); if (tr.length > TR) tr.shift(); pose.o.forEach((o, i) => { if (Math.hypot(x-o[0], y-o[1]) < o[2]*1.700 && ore[i].t > .6) ore[i].t = 0 }) }
  };
})();
