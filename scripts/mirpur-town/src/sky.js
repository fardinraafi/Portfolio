// The sky, the sunset and the rain. One small tiling noise picture feeds the clouds, the stains on the walls and the puddles,
// so all three cost only a few texture reads.
import * as THREE from 'three';
import { U, keepId } from './ink.js';
import { Geo } from './geo.js';
import { tube } from './folk.js';
import { OUT } from './world.js';
// four different tiling noises in one picture: soft, medium, fine, and long vertical streaks
export function noiseMap() { const N = 256, D = new Uint8Array(N * N * 4); let s = 77; const R = () => ((s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 | 0) >>> 0) / 4294967296;
  const oct = (fx, fy) => { const L = Float32Array.from({ length: fx * fy }, R), e = t => t * t * (3 - 2 * t); return (x, y) => { const u = x / N * fx, v = y / N * fy, i = Math.floor(u), j = Math.floor(v), a = e(u - i), b = e(v - j), q = (p, r) => L[(p % fx) + (r % fy) * fx]; return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b; }; };
  const fb = L => { const O = L.map(([x, y, w]) => [oct(x, y), w]), t = L.reduce((a, l) => a + l[2], 0); return (x, y) => O.reduce((a, [f, w]) => a + f(x, y) * w, 0) / t; };
  const F = [fb([[4, 4, 1], [8, 8, .55], [16, 16, .3], [32, 32, .16]]), fb([[9, 9, 1], [19, 19, .6], [41, 41, .35]]), fb([[32, 32, 1], [64, 64, .7], [128, 128, .5]]), fb([[36, 2, 1], [80, 3, .7], [15, 3, .7]])];
  F.forEach((f, k) => { const V = new Float32Array(N * N); let a = 9, b = -9; for (let i = 0; i < N * N; i++) { const v = V[i] = f(i % N, i / N | 0); a = Math.min(a, v); b = Math.max(b, v); } for (let i = 0; i < N * N; i++) D[i * 4 + k] = (V[i] - a) / (b - a) * 255; });
  const t = new THREE.DataTexture(D, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t; }
export const SUN = { day: new THREE.Vector3(-350, 620, 415).normalize(), dusk: new THREE.Vector3(-700, 330, 300).normalize() };
const umbrella = () => { const g = new Geo(), n = 8, P = (i, r, y) => [Math.cos(i / n * 6.2832) * r, y, Math.sin(i / n * 6.2832) * r]; g.tint = 1; for (let i = 0; i < n; i++) { const c = i % 2 ? '#ffffff' : '#e9e6e2', a = P(i, .56, 0), b = P(i + 1, .56, 0), d = P(i, .34, .17), e = P(i + 1, .34, .17), t = [0, .25, 0]; g.quad(b, a, d, e, c); g.tri(e, d, t, c); g.quad(a, b, e, d, '#b9b4b4'); g.tri(d, e, t, '#b9b4b4'); } g.tint = 0; tube(g, [0, -.52, 0], [0, .33, 0], .014, .014, 4, '#3a3842'); return g.build(1); };
const sheet = () => { const g = new Geo(), L = [[-.04, 1.8], [.0, 1.4], [.06, 1.02], [.1, .7], [.06, .52]]; g.tint = 1; for (let i = 0; i < L.length - 1; i++) { const [a, b] = L[i], [c, d] = L[i + 1]; g.quad([c, d, .55], [c, d, -.55], [a, b, -.55], [a, b, .55], i % 2 ? '#f4f8fb' : '#ffffff'); g.quad([c, d, -.55], [c, d, .55], [a, b, .55], [a, b, -.55], '#cfd8e0'); } return g.build(1); };
export class Weather {
  constructor(scene, sim, lite, inst, place) { this.sim = sim; this.place = place; this.lite = lite; this.rain = this.rainT = this.dusk = this.duskT = 0;
    // sky: drawn behind everything on one big triangle, so only the pixels that show it are paid for
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); const iP = { value: new THREE.Matrix4() }, cW = { value: new THREE.Matrix4() };
    const m = new THREE.ShaderMaterial({ depthWrite: false, uniforms: { iP, cW, uNs: U.uNs, uT: U.uT, uN: U.uN, uD: U.uD, uRa: U.uRa, uSd: U.uSd, uHQ: U.uHQ, uF: this.flat = { value: 1 } }, vertexShader: 'uniform mat4 iP;varying vec3 r;void main(){vec4 q=iP*vec4(position.xy,1.,1.);r=q.xyz/q.w;gl_Position=vec4(position.xy,1.,1.);}', fragmentShader: `
varying vec3 r; uniform mat4 cW; uniform sampler2D uNs; uniform float uT,uN,uD,uRa,uHQ,uF; uniform vec3 uSd;
float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.545);}
void main(){ // the plain paper desk the model stands on. The real sky only shows when you are down in the streets or in the air
 vec3 desk=mix(mix(mix(vec3(.953,.925,.863),vec3(.965,.800,.655),uD),vec3(.835,.830,.800),uRa),vec3(.050,.063,.140),uN); if(uF>.5){ gl_FragColor=vec4(desk,0.); return; }
 vec3 d=normalize(mat3(cW)*r), C=cW[3].xyz; float h=d.y, a=abs(h);
 vec3 top=mix(vec3(.25,.53,.86),vec3(.30,.33,.60),uD), mid=mix(vec3(.55,.77,.93),vec3(.86,.56,.55),uD), hor=mix(vec3(.88,.93,.93),vec3(1.,.77,.50),uD);
 float s=max(dot(d,uSd),0.); hor=mix(hor,vec3(1.,.66,.30),uD*pow(s,3.)*.8);
 vec3 c=mix(mix(hor,mid,smoothstep(0.,.24,a)),top,smoothstep(.16,.85,h));
 vec3 below=mix(mix(vec3(.47,.71,.90),vec3(.55,.42,.58),uD),mid,.25);
 vec3 lt=mix(vec3(1.,1.,.99),vec3(1.,.82,.66),uD), sh=mix(vec3(.74,.84,.93),vec3(.72,.48,.55),uD);
 if(h<0.) c=mix(hor,desk,smoothstep(0.,.05,a));
 // stars and the sun, before the clouds cover them
 vec3 nt=mix(vec3(.13,.15,.30),vec3(.030,.042,.105),smoothstep(-.05,.6,h)); if(uN>.01&&h>0.){ vec2 q=vec2(atan(d.z,d.x)*60.,h*70.); vec2 i=floor(q); float k=hh(i); nt+=vec3(.9,.92,1.)*step(.982,k)*smoothstep(.16,.0,length(fract(q)-.5))*(.35+.65*fract(k*57.))*smoothstep(.03,.2,h); }
 c+=vec3(1.,.90,.70)*(smoothstep(.9994-.0012*uD,.9998-.0012*uD,s)*1.2+pow(s,60.)*mix(.10,.42,uD))*(1.-uRa);
 // clouds: a high layer overhead, and a white sea far below the model
 float H=h>0.?520.:-560.-C.y, t=H/(abs(h)<1e-3?1e-3:h); vec2 p=(h>0.?C.xz*.4+d.xz*t:C.xz+d.xz*t)/(h>0.?4600.:5200.); p+=vec2(uT*.0011,uT*.0005);
 float n=texture2D(uNs,p).r*.62+texture2D(uNs,p*2.7+.31).r*.26+texture2D(uNs,p*7.3-uT*.0009).g*.12;
 vec2 o=normalize(uSd.xz)*.022; float n2=texture2D(uNs,p+o).r*.62+texture2D(uNs,p*2.7+.31+o*2.7).r*.26+texture2D(uNs,p*7.3-uT*.0009).g*.12;
 float lo=mix(h>0.?.52:.46,.10,uRa), cv=smoothstep(lo,lo+mix(.10,.45,uRa),n)*smoothstep(.015,.16,h); float lit=clamp(.62+(n-n2)*3.4,0.,1.);
 vec3 cl=mix(sh,lt,smoothstep(.30,.72,lit)); cl=mix(cl,hor,(1.-smoothstep(.03,.30,a))*.75);
 c=mix(c,cl,cv*.96);
 vec3 gr=mix(vec3(.74,.78,.80),vec3(.50,.55,.61),smoothstep(0.,.7,a)); gr=mix(gr,gr*vec3(1.06,.92,.88),uD); gr*=mix(.93,1.05,smoothstep(.2,.8,n)); c=mix(c,h<0.?desk:gr,uRa);
 // a moon with a soft ring
 { vec3 M=normalize(vec3(.62,.46,-.55)); float m=dot(d,M); nt+=vec3(.95,.94,.86)*(smoothstep(.99935,.99955,m)*.95+pow(max(m,0.),220.)*.16+pow(max(m,0.),18.)*.05)*(1.-uRa); }
 if(h<0.) nt=mix(nt,desk,smoothstep(0.,.05,a)); nt=mix(nt,nt+vec3(.075,.08,.125)*smoothstep(.45,.75,n),smoothstep(.02,.2,h)); nt=mix(nt,vec3(.10,.115,.17)*mix(.8,1.2,n),uRa*.8);
 gl_FragColor=vec4(mix(c,nt,uN),0.); }` });
    const sky = this.sky = new THREE.Mesh(g, m); sky.frustumCulled = false; sky.renderOrder = 900; m.transparent = false; sky.onBeforeRender = (r, s, c) => { iP.value.copy(c.projectionMatrixInverse); cW.value.copy(c.matrixWorld); }; scene.add(sky);
    // the hard shadow the model throws on the desk
    { const S = new THREE.Shape(OUT.map(([x, z]) => new THREE.Vector2(x, -z))), sg = new THREE.ShapeGeometry(S); sg.rotateX(-Math.PI / 2); const b = this.under = new THREE.Mesh(sg, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uN: U.uN, uD: U.uD, uRa: U.uRa }, vertexShader: 'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float uN,uD,uRa;void main(){gl_FragColor=vec4(mix(mix(mix(vec3(.842,.800,.728),vec3(.84,.655,.545),uD),vec3(.775,.770,.742),uRa),vec3(.032,.040,.098),uN),0.);}' })); b.position.set(26, -28, -30); b.renderOrder = -21; b.frustumCulled = false; scene.add(b); }
    // rain: short lines in a box around the viewer that wrap round, so they hang in the world instead of following the camera
    const n = lite ? 1500 : 2800, A = new Float32Array(n * 8), B = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const q = [Math.random(), Math.random(), Math.random(), .75 + Math.random() * .5]; A.set(q, i * 8); A.set(q, i * 8 + 4); B[i * 2 + 1] = 1; } const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 6), 3)); rg.setAttribute('q', new THREE.BufferAttribute(A, 4)); rg.setAttribute('e', new THREE.BufferAttribute(B, 1));
    this.ru = { uT: U.uT, uC: { value: new THREE.Vector3() }, uB: { value: new THREE.Vector3(40, 30, 40) }, uL: { value: 1 }, uA: { value: 0 }, uN: U.uN };
    this.drops = new THREE.LineSegments(rg, new THREE.ShaderMaterial({ ...keepId, uniforms: this.ru, vertexShader: 'attribute vec4 q;attribute float e;uniform float uT,uL;uniform vec3 uC,uB;varying float v;void main(){float sp=uB.y*.9*q.w;vec3 w=vec3(.10,-1.,.05);vec3 f=q.xyz+w*sp*uT/uB; vec3 o=(uC-uB*.5)/uB; vec3 p=(o+fract(f-o))*uB; p-=w*uL*e*q.w; v=(1.-e)*smoothstep(.0,.6,p.y); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}', fragmentShader: 'uniform float uA,uN;varying float v;void main(){gl_FragColor=vec4(mix(vec3(.93,.96,1.),vec3(.62,.70,.90),uN),v*uA);}' }), 0); this.drops.frustumCulled = false; this.drops.renderOrder = 20; this.drops.visible = false; scene.add(this.drops);
    const cols = ['#23222b', '#23222b', '#c4362f', '#2f6fae', '#23222b', '#e6a23c', '#4f9a6b', '#8a5fb0', '#d8607e'], K = new THREE.Color(), paint = (m, C) => { for (let i = 0; i < m.instanceMatrix.count; i++) { K.set(C[i % C.length]); m.geometry.attributes.iCol.setXYZ(i, K.r, K.g, K.b); } return m; };
    this.um = paint(inst(umbrella(), sim.P.length, scene, { defs: { CLIPR: 1 }, dyn: 1 }), cols); this.ricks = sim.V.filter(v => v.k === 'rick'); this.pm = paint(inst(sheet(), this.ricks.length, scene, { defs: { CLIPR: 1 }, dyn: 1 }), ['#5f93cf', '#6fa4d8', '#f0cf52', '#5f93cf', '#58b08c']); this.um.visible = this.pm.visible = false; }
  set(o) { if (o.rain !== undefined) this.rainT = o.rain ? 1 : 0; if (o.dusk !== undefined) this.duskT = o.dusk ? 1 : 0; if (o.now) { this.rain = this.rainT; this.dusk = this.duskT; } }
  step(dt, cam, target, d, o) { this.flat.value = o.desk ? 1 : 0; this.under.visible = !!o.desk; const go = (a, b, k) => Math.abs(b - a) < .004 ? b : a + (b - a) * (1 - Math.exp(-dt * k)); this.rain = go(this.rain, this.rainT, 1.1); this.dusk = go(this.dusk, this.duskT, 2.6); U.uRa.value = this.rain; U.uD.value = this.dusk * (1 - U.uN.value);
    const on = this.rain > .02 && !o.dry; this.drops.visible = on; if (on) { const near = o.eye, S = near ? 26 : Math.max(46, Math.min(900, d * .95)), R = this.ru; R.uB.value.set(S, near ? 15 : S * .7, S); near ? R.uC.value.set(cam.position.x + o.fx * S * .42, 7.4, cam.position.z + o.fz * S * .42) : R.uC.value.set(target.x, S * .35, target.z); R.uL.value = near ? .62 : S * .022; R.uA.value = this.rain * (near ? .42 : .50); }
    // umbrellas over the people nearby, plastic sheets over the rickshaws
    const S = this.sim, show = this.rain > .12 && d < 420; this.um.visible = this.pm.visible = show; if (!show) return; const k = Math.min(1, this.rain * 1.6); let i = 0; for (const p of S.P) { if (p.y || p.id % 5 === 4) { this.place(this.um, i++, 0, -99, 0, 0, .001); continue; } const s = p.scale, x = p.x + (p.ox || 0), z = p.z + (p.oz || 0), c = Math.cos(p.h), q = Math.sin(p.h); this.place(this.um, i++, x + c * .1 * s, .16 + (p.oy || 0) + (p.k === 'student' ? 1.62 : 1.95) * s + Math.sin(U.uT.value * 3 + p.id) * .02, z - q * .1 * s, p.h, Math.max(.01, s * .92 * k * (p.fade ?? 1))); } this.um.instanceMatrix.needsUpdate = true;
    i = 0; for (const v of this.ricks) this.place(this.pm, i++, v.x, .16, v.z, v.h, v.scale * S.size(v) * k); this.pm.instanceMatrix.needsUpdate = true; }
}
