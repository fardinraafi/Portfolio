// How surfaces are shaded: baked light from twelve sources, a reflection of the room, a film-like curve.
import * as T from 'three';
export const U = { I: { value: Array.from({ length: 12 }, () => new T.Vector3()) }, L0: { value: null }, L1: { value: null }, L2: { value: null }, L3: { value: null }, env: { value: null }, refl: { value: 0 }, expo: { value: 1 }, amb: { value: new T.Vector3() }, glow: { value: Array.from({ length: 12 }, () => new T.Vector3()) } };
const VS = `attribute vec3 aP;attribute vec4 aN;attribute vec4 aC;attribute vec2 aU;attribute vec2 aR;attribute vec4 aA;attribute vec4 aB;attribute vec4 aD;uniform float us,open;varying vec3 vN,vP;varying vec4 vC;varying vec2 vU,vR;varying float vF;varying vec4 vA,vB,vD;flat out float vG;
void main(){vec3 p=aP*12.-4.;
#ifdef CUR
p.x*=1.-.72*open;p.z*=1.+1.1*open;
#endif
vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;vN=mat3(modelMatrix)*aN.xyz;vF=aN.w;vC=aC;vU=aU*us;vR=aR;vA=aA;vB=aB;vD=aD;vG=floor(aC.a*255.+.5);gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS = `uniform vec3 I[12],glow[12],amb;uniform sampler2D L0,L1,L2,L3,map;uniform samplerCube env;uniform float refl,expo,back,rep;varying vec3 vN,vP;varying vec4 vC;varying vec2 vU,vR;varying float vF;varying vec4 vA,vB,vD;flat in float vG;
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 film(vec3 x){x*=expo;x=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);return pow(clamp(x,0.,1.),vec3(1./2.2));}
void main(){vec3 al=pow(vC.rgb,vec3(2.2));float g=vC.a;
#ifdef TEX
vec4 t=texture2D(map,vU*rep);
#ifdef CUT
if(t.a<.5)discard;
#endif
al*=pow(t.rgb,vec3(2.2));
#endif
#ifdef GLOW
int k=int(vG);vec3 c=al*(amb*.8+glow[k]);gl_FragColor=vec4(film(c),1.);
#else
vec3 a,b,c,d;if(vF>.9){a=texture2D(L0,vR).rgb;b=texture2D(L1,vR).rgb;c=texture2D(L2,vR).rgb;d=texture2D(L3,vR).rgb;}else{a=vA.xyz;b=vec3(vA.w,vB.xy);c=vec3(vB.zw,vD.x);d=vD.yzw;}
a*=a;b*=b;c*=c;d*=d;vec3 E=I[0]*a.x+I[1]*a.y+I[2]*a.z+I[3]*b.x+I[4]*b.y+I[5]*b.z+I[6]*c.x+I[7]*c.y+I[8]*c.z+I[9]*d.x+I[10]*d.y+I[11]*d.z;
vec3 n=normalize(vN),v=normalize(vP-cameraPosition);
#ifdef GLASS
E=amb;
#endif
#ifdef CUR
E+=back;
#endif
float me=smoothstep(.65,.8,g);vec3 o=al*E*(1.-me*.75);
if(refl>0.&&g>.02){vec3 r=reflect(v,n);vec3 k=(mix(vec3(-.02),vec3(3.77,2.97,4.42),step(0.,r))-vP)/r;float q=max(.0,min(min(k.x,k.y),k.z));vec3 hp=vP+r*q-vec3(1.875,1.4,2.2);float fr=pow(1.-max(0.,dot(-v,n)),5.);vec3 e=textureLod(env,hp,max(1.3*me,(1.-g)*4.6)).rgb;e=e*e*(1.15+e*.9);o+=e*mix(vec3((.035+.5*fr)*smoothstep(0.,.45,g)),al*1.5+.08,me);}
#ifdef GLASS
float fr=pow(1.-abs(dot(v,n)),3.);gl_FragColor=vec4(film(o+al*amb*.2),clamp(g*.55+fr*.35,0.,.8));
#else
vec3 z=film(o);gl_FragColor=vec4(z+(hs(gl_FragCoord.xy)-.5)/160.,1.);
#endif
#endif
}`;
const dummy = new T.CubeTexture(); 
export const mats = [];
export function mat(name, tex, rep = 1) {
  const d = {}; if (tex) d.TEX = 1; if (/A$/.test(name)) d.CUT = 1; if (name === 'glow') d.GLOW = 1; if (name === 'curtain') d.CUR = 1; if (name === 'glass') d.GLASS = 1;
  const m = new T.ShaderMaterial({ defines: d, uniforms: { ...U, map: { value: tex || null }, us: { value: /^(decal|photo)/.test(name) ? 1 : 16 }, rep: { value: rep }, open: { value: 0 }, back: { value: 0 } }, vertexShader: VS, fragmentShader: FS, transparent: name === 'glass', depthWrite: name !== 'glass' });
  if (/A$/.test(name)) { m.polygonOffset = true; m.polygonOffsetFactor = -1; } mats.push(m); return m;
}
