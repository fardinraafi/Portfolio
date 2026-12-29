// How surfaces are shaded: baked light from twelve sources with its colour bounce, fine surface grain, soft highlights, room reflections and a film-like curve.
import * as T from 'three';
const v6 = () => Array.from({ length: 6 }, () => new T.Vector3());
export const U = { I: { value: Array.from({ length: 12 }, () => new T.Vector3()) }, L0: { value: null }, L1: { value: null }, L2: { value: null }, L3: { value: null }, LT: { value: null }, env: { value: null }, refl: { value: 0 }, expo: { value: 1 }, amb: { value: new T.Vector3() }, glow: { value: Array.from({ length: 12 }, () => new T.Vector3()) },
  kp: { value: [new T.Vector3(), new T.Vector3()] }, kc: { value: [new T.Vector3(), new T.Vector3()] }, time: { value: 0 }, wind: { value: 0 }, rt: { value: null }, rs: { value: new T.Vector2(1, 1) }, rk: { value: 0 }, fine: { value: 1 }, kd: { value: new Float32Array(61) }, kg: { value: new T.Vector3(1, 1, 1) }, fl: { value: 1 }, tk: { value: new T.Vector2(1.36, 1.17) } };
const VS = `attribute vec3 aP;attribute vec4 aN;attribute vec4 aC;attribute vec2 aU;
#ifndef PRB
attribute vec2 aR;attribute vec4 aA;attribute vec4 aB;attribute vec4 aD;attribute vec4 aE;
#endif

uniform float us,open,time,wind;
#ifdef KEYS
uniform float kd[61];
#endif
varying vec3 vN,vP,vO,vM;varying vec4 vC;varying vec2 vU,vR;varying float vF;varying vec4 vA,vB,vD;varying vec3 vE;flat out float vG;
void main(){vec3 p=aP*12.-4.;vO=p;vU=aU*us;
#ifdef CUR
float hang=clamp((2.36-(p.y))/1.9,0.,1.);p.x*=1.-.72*open;p.z*=1.+1.1*open;p.z+=wind*hang*hang*(.05*sin(time*1.7+p.x*4.)+.03*sin(time*2.9+p.x*9.+p.y*2.));
#endif
#ifdef KEYS
p.y-=kd[int(vU.x*4.+.5)]*.0035;
#endif
mat4 mm=modelMatrix;
#ifdef USE_INSTANCING
mm=modelMatrix*instanceMatrix;
#endif
vec4 w=mm*vec4(p,1.);vP=w.xyz;vN=mat3(mm)*aN.xyz;vM=aN.xyz;vF=aN.w;vC=aC;
#ifdef USE_INSTANCING_COLOR
vC.rgb*=instanceColor;
#endif

#ifndef PRB
vR=aR;vA=aA;vB=aB;vD=aD;vE=aE.xyz*2.;
#else
vR=vec2(0.);vA=vB=vD=vec4(0.);vE=vec3(1.);
#endif
vG=floor(aC.a*255.+.5);gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS = `uniform vec2 tk;uniform vec3 I[12],glow[12],amb,kp[2],kc[2],kg;uniform sampler2D L0,L1,L2,L3,LT,map,nm,rt;uniform samplerCube env;uniform float refl,expo,back,rep,nmS,nmK,rk,fine,mvK,mvA,time,fl,hi;uniform vec2 rs;uniform vec3 pn[6],pr[6];varying vec3 vN,vP,vO,vM;varying vec4 vC;varying vec2 vU,vR;varying float vF;varying vec4 vA,vB,vD;varying vec3 vE;flat in float vG;
#ifdef KEYS
uniform float kd[61];
#endif
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
// film curve: bright things fade softly to white and keep their colour on the way, like a real camera
vec3 film(vec3 x){x*=expo*1.72;
x=mat3(.842479062,.0423282422,.0423756950,.0784335999,.878468636,.0784336,.0792237451,.0791661274,.879142973)*max(x,1e-6);x=clamp((log2(x)+12.47393)/16.5,0.,1.);
vec3 a=x*x,b=a*a;x=15.5*b*a-40.14*b*x+31.96*b-6.868*a*x+.4298*a+.1191*x-.00232;float l=dot(x,vec3(.2126,.7152,.0722));x=pow(max(x,0.),vec3(tk.x));l=pow(max(l,0.),tk.x);x=l+(x-l)*tk.y;
x=mat3(1.19687900,-.0528968517,-.0529716355,-.0980208811,1.15190313,-.0980434501,-.0990297440,-.0989611768,1.15107367)*x;return clamp(x,0.,1.);}
vec3 six(vec3 p[6],vec3 n){vec3 q=n*n;return q.x*(n.x>0.?p[0]:p[1])+q.y*(n.y>0.?p[2]:p[3])+q.z*(n.z>0.?p[4]:p[5]);}
void main(){vec3 al=pow(vC.rgb,vec3(2.2));float g=vC.a;vec3 n=normalize(vN);float side=(gl_FrontFacing?1.:-1.)*fl;
#ifdef TWO
n*=side;
#endif
#ifdef TEX
vec4 t=texture2D(map,vU*rep);
#ifdef CUT
if(t.a<.5)discard;
#endif
vec3 tl=pow(t.rgb,vec3(2.2));al*=tl;
#ifdef FLOOR
al*=.95+.09*hs(floor(vU*rep+.001));/* no two tiles are the same */
#endif
#ifdef NM
g*=.82+.3*t.g;
#endif
#endif
#ifdef GLOW
int k=int(vG);vec3 c=al*(amb*.8+glow[k]);
#ifdef SHD
#endif
gl_FragColor=vec4(film(c),1.);
#else
vec3 v=normalize(vP-cameraPosition),nb=n;float ndv=max(0.,-dot(v,n));
#ifdef NM
if(fine>.5){
#ifdef TEX
vec3 q=texture2D(nm,vU*rep).xyz*2.-1.;vec3 d1=dFdx(vP),d2=dFdy(vP);vec2 u1=dFdx(vU),u2=dFdy(vU);vec3 c2=cross(d2,n),c1=cross(n,d1),tt=c2*u1.x+c1*u2.x,bb=c2*u1.y+c1*u2.y;float iv=1./sqrt(max(1e-12,max(dot(tt,tt),dot(bb,bb))));nb=normalize(n+(tt*q.x+bb*q.y)*iv*nmK);
#else
vec3 a3=abs(vM);vec2 uv2=a3.y>a3.x&&a3.y>a3.z?vO.xz:a3.x>a3.z?vO.zy:vO.xy;vec2 q=texture2D(nm,uv2*nmS).xy*2.-1.;vec3 dl=a3.y>a3.x&&a3.y>a3.z?vec3(q.x,0.,q.y):a3.x>a3.z?vec3(0.,q.y,q.x):vec3(q.x,q.y,0.);nb=normalize(n+dl*nmK*(1.-.92*smoothstep(.62,.8,g)));
#endif
}
#endif
vec3 a,b,c,d,ti;
#ifdef LM
if(vF>.9){a=texture2D(L0,vR).rgb;b=texture2D(L1,vR).rgb;c=texture2D(L2,vR).rgb;d=texture2D(L3,vR).rgb;ti=texture2D(LT,vR).rgb*2.;}else
#endif
{a=vA.xyz;b=vec3(vA.w,vB.xy);c=vec3(vB.zw,vD.x);d=vD.yzw;ti=vE;}
a*=a;b*=b;c*=c;d*=d;vec3 E=I[0]*a.x+I[1]*a.y+I[2]*a.z+I[3]*b.x+I[4]*b.y+I[5]*b.z+I[6]*c.x+I[7]*c.y+I[8]*c.z+I[9]*d.x+I[10]*d.y+I[11]*d.z;E*=ti;
#ifdef MOV
if(mvK>0.){vec3 A=six(pn,n),B=six(pr,normalize(vM));E=mix(E,E*clamp(A/max(B,vec3(.004)),0.,5.)*.75+A*mvA,mvK);}E*=1.+hi*.3;
#endif
#ifdef PRB
E=six(pn,n)*(.8+.2*n.y);
#endif
#ifdef GLASS
E=amb;
#endif
#ifdef CUR
E+=back;
#endif
float lu=dot(E,vec3(.3,.55,.15)),me=smoothstep(.65,.8,g);vec3 sp=vec3(0.);
if(fine>.5){for(int i=0;i<2;i++){vec3 l=kp[i]-vP;float ld=dot(l,l);l*=inversesqrt(ld);float df=dot(nb,l)-dot(n,l);E*=1.+clamp(df*(i==0?1.1:.5),-.5,.6);vec3 h=normalize(l-v);float nh=max(0.,dot(nb,h)),pw=mix(10.,260.,g*g);sp+=kc[i]*pow(nh,pw)*(pw+8.)*.012*g*step(0.,dot(n,l));}sp*=min(1.4,lu*1.6);}
#ifdef CLOTH
float sh=pow(1.-ndv,3.);al+=al*sh*1.1+.03*sh;
#endif
vec3 o=al*E*(1.-me*.75);o+=sp*mix(vec3(.05+.12*pow(1.-ndv,4.)),al*1.4+.05,me);
#ifdef CUR
{float an=pow(max(0.,1.-abs(dot(nb,normalize(normalize(kp[0]-vP)-v))*-1.+0.)),1.);float s2=pow(max(0.,dot(nb,normalize(normalize(kp[0]-vP)-v))),14.);o+=al*(kc[0]*.55*s2*min(1.,lu*2.)+E*pow(1.-ndv,2.)*.5);}
#endif
if(refl>0.&&g>.02){float so=clamp(lu/(dot(amb,vec3(.3,.55,.15))*.55+.015),.1,1.);/* dark corners do not mirror a bright room */vec3 r=reflect(v,nb);vec3 k=(mix(vec3(-.02),vec3(3.77,2.97,4.42),step(0.,r))-vP)/r;float q=max(.0,min(min(k.x,k.y),k.z));vec3 hp=vP+r*q-vec3(1.875,1.4,2.2);float fr=pow(1.-max(0.,dot(-v,nb)),5.);vec3 e=textureLod(env,hp,max(2.2*me,(1.-g)*5.2)).rgb;e=e*e*(1.1+e*1.1);vec3 rw=mix(vec3((.038+.55*fr)*smoothstep(0.,.45,g)),al*1.5+.08,me);
#ifdef FLOOR
if(rk>0.){vec2 su=gl_FragCoord.xy*rs;float w=.0016+.0035*hs(vP.xz*40.);vec2 j=(nb.xz-n.xz)*.03;vec3 f=vec3(0.);for(int i=0;i<5;i++){float an=float(i)*2.4+hs(gl_FragCoord.xy)*6.28;vec2 ofs=vec2(cos(an),sin(an))*sqrt(float(i)/5.)*w*vec2(1.,1.8);vec3 s=texture2D(rt,vec2(su.x,su.y)+j+ofs).rgb;f+=s*s*(1.1+s*1.1);}f/=5.;e=mix(e,f,rk);rw=vec3(.085+.6*fr);}
#endif
o+=e*rw*so;}
#ifdef KEYS
{int id=int(vU.x*4.+.5);vec3 rb=.5+.5*cos(time*.9-float(id)*.35+vec3(0.,2.1,4.2));o+=kg*rb*(1.-smoothstep(0.,.5,vU.y))*.55+kg*rb*kd[id]*.5;}
#endif
#ifdef MESHY
{vec2 m=vU*vec2(74.,74.);m.x+=.5*mod(floor(m.y),2.);vec2 f=fract(m)-.5;float w=max(fwidth(vU.x),fwidth(vU.y))*74.;float hole=smoothstep(.3,.36,length(f));float al2=mix(hole,.62,smoothstep(.35,.9,w));if(al2<.02)discard;gl_FragColor=vec4(film(o*side*side),al2);return;}
#endif
#ifdef GLASS
float fr2=pow(1.-abs(dot(v,n)),3.);gl_FragColor=vec4(film(o+al*amb*.2+sp*.6),clamp(g*.55+fr2*.35+dot(sp,vec3(.2)),0.,.85));
#else
vec3 z=film(o);gl_FragColor=vec4(z+(hs(gl_FragCoord.xy)-.5)/170.,1.);
#endif
#endif
}`;
// ---------- fine grain: small normal pictures drawn once ----------
const nmap = (n, h, k) => { const H = new Float32Array(n * n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) H[y * n + x] = h(x / n, y / n, x, y); const c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'), d = g.createImageData(n, n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = (y * n + x) * 4, a = H[y * n + (x + 1) % n] - H[y * n + (x + n - 1) % n], b = H[((y + 1) % n) * n + x] - H[((y + n - 1) % n) * n + x]; d.data[i] = 128 - a * k; d.data[i + 1] = 128 - b * k; d.data[i + 2] = 255; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4; return t; };
let sd = 5; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647; const noise = n => { const g = Float32Array.from({ length: n * n }, rnd), at = (x, y) => g[((y % n) + n) % n * n + ((x % n) + n) % n]; return (u, v) => { u *= n; v *= n; const x = Math.floor(u), y = Math.floor(v); let a = u - x, b = v - y; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); return (at(x, y) * (1 - a) + at(x + 1, y) * a) * (1 - b) + (at(x, y + 1) * (1 - a) + at(x + 1, y + 1) * a) * b; }; };
let NM; export function grains() { const a = noise(8), b = noise(24), c = noise(64), d = noise(128); NM = {
  weave: [nmap(256, (u, v) => { const n = 32, x = u * n, y = v * n, o = (Math.floor(x) + Math.floor(y)) % 2; const fx = Math.abs((x % 1) - .5), fy = Math.abs((y % 1) - .5); return (o ? Math.cos(fx * 3) : Math.cos(fy * 3)) * .9 + b(u, v) * .5; }, 150), 14, .5],
  knit: [nmap(256, (u, v) => c(u, v) * .8 + d(u, v) * .7 + a(u, v) * .4, 150), 6, .32], plaster: [nmap(256, (u, v) => c(u, v) * .5 + d(u, v) * .5 + b(u, v) * .25, 150), 1.7, .075], grain: [nmap(128, (u, v) => d(u, v) * .7 + c(u, v) * .3, 110), 18, .1] }; return NM; }
// normals from the brightness of a painted texture, for wood pores and tile veins
export function nmFrom(canvas, k) { const n = 512, c = document.createElement('canvas'); c.width = n; c.height = n; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(canvas, 0, 0, n, n); const p = g.getImageData(0, 0, n, n).data; return nmap(n, (u, v, x, y) => p[(y * n + x) * 4] / 255 + p[(y * n + x) * 4 + 1] / 255, k); }
const CLASS = { cloth: 'weave', sheet: 'weave', knit: 'knit', wall: 'plaster', plain: 'grain', curtain: 0 };
export const mats = [];
export function mat(name, tex, rep = 1, nm2, mov) {
  const two = /2$/.test(name), base = name.replace(/2$/, ''), d = {}; if (tex) d.TEX = 1; if (/A$/.test(base)) d.CUT = 1; if (base === 'glow') d.GLOW = 1; if (base === 'curtain') d.CUR = 1; if (base === 'glass') d.GLASS = 1; if (two || base === 'mesh' || base === 'curtain') d.TWO = 1; if (/^(cloth|knit|sheet|curtain|mesh)$/.test(base)) d.CLOTH = 1; if (/^floor/.test(base)) d.FLOOR = 1; if (base === 'keys') d.KEYS = 1; if (base === 'mesh') d.MESHY = 1; if (mov) d.MOV = 1; else d.LM = 1; if (mov === 'prb') { d.PRB = 1; delete d.MOV; }
  const N = CLASS[base] && NM ? NM[CLASS[base]] : nm2 ? [nm2, 1, base === 'floor' ? .03 : .3] : null; if (N) d.NM = 1; const useTex = !!nm2; if (N && tex && !useTex) { } 
  const m = new T.ShaderMaterial({ defines: d, uniforms: { ...U, map: { value: tex || null }, nm: { value: N ? N[0] : null }, nmS: { value: N ? N[1] : 1 }, nmK: { value: N ? N[2] : 0 }, us: { value: /^(decal|photo)/.test(name) ? 1 : 16 }, rep: { value: rep }, open: { value: 0 }, back: { value: 0 }, mvK: { value: 0 }, mvA: { value: .22 }, hi: { value: 0 }, pn: { value: v6() }, pr: { value: v6() } }, vertexShader: VS, fragmentShader: FS, transparent: base === 'glass' || base === 'mesh', depthWrite: base !== 'glass', side: d.TWO ? T.DoubleSide : T.FrontSide });
  if (/A$/.test(base)) { m.polygonOffset = true; m.polygonOffsetFactor = -1; } mats.push(m); return m;
}
// plain pictures (screens) and glowing discs that always face you, in the same colour space as everything else
export const flat = (map, o = {}) => new T.ShaderMaterial({ uniforms: { map: { value: map }, k: { value: new T.Vector3(1, 1, 1) } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `uniform sampler2D map;uniform vec3 k;varying vec2 u;void main(){vec4 t=texture2D(map,u);gl_FragColor=vec4(t.rgb*k,1.);}`, ...o });
export const disc = (map, blend) => new T.ShaderMaterial({ uniforms: { map: { value: map }, k: { value: new T.Vector4(1, 1, 1, 1) } }, transparent: true, depthWrite: false, blending: blend || T.NormalBlending, vertexShader: 'varying vec2 u;void main(){u=uv;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);c.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));gl_Position=projectionMatrix*c;}', fragmentShader: 'uniform sampler2D map;uniform vec4 k;varying vec2 u;void main(){gl_FragColor=texture2D(map,u)*k;}' });
