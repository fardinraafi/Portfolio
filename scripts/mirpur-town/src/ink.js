// The "ink on paper" look: every surface is flat colour + hatching, and carries an id in its alpha
// channel. A second pass turns id and depth jumps into wobbly pen lines.
import * as THREE from 'three';
export const U = {
  uT: { value: 0 }, uN: { value: 0 }, uGrow: { value: 0 }, uFold: { value: 0 },
  uFocus: { value: new THREE.Vector3(0, 0, 60) }, uRect: { value: new THREE.Vector4(-640, -570, 500, 500) }, uCut: { value: new THREE.Vector4(0, 0, -1, 0) },
};
const VH = `
attribute float aId; varying float vId; varying vec3 vW;
uniform float uT,uGrow,uFold; uniform vec3 uFocus;
#ifdef INST
 attribute vec3 iCol; attribute float iPh; attribute float aTint;
 #ifdef SWING
  attribute float aSw; attribute float iMv;
 #endif
#else
 attribute vec2 aC; attribute vec4 aW; varying vec4 vWn;
#endif
float growK(vec2 c){float d=length(c-vec2(-4.,-16.));float k=clamp((uGrow*1500.-d)/220.,0.,1.);
 float e=1.-pow(1.-k,3.);return e+sin(k*3.14159)*.10*k;}
float foldK(vec2 c){float f=smoothstep(uFocus.z,uFocus.z+7.,distance(c,uFocus.xy));return mix(1.,.04,f*uFold);}
`;
const VB = `
vec3 transformed=vec3(position);
#ifdef INST
 #ifdef SWING
  transformed.x+=aSw*sin(uT*9.+iPh*40.)*iMv*max(0.,.75-position.y)*.55;
  transformed.y+=abs(cos(uT*9.+iPh*40.))*iMv*.04;
 #endif
 #ifdef TANK
  {vec2 c=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xz;float k=growK(c)*foldK(c);if(k<.98)transformed*=0.;}
 #endif
 #ifdef FOLD
  {vec2 c=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xz;float k=growK(c)*foldK(c);transformed*=k<.12?vec3(0.):vec3(max(k,.3),k,max(k,.3));}
 #endif
#else
 if(aC.x<9000.) transformed.y*=max(growK(aC)*foldK(aC),.004);
 else transformed.y*=max(growK(position.xz),.004);
 vWn=aW;
#endif
vId=aId;
`;
const VW = `
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
 q=instanceMatrix*q; vId=fract(aId+iPh*.731);
#endif
 vW=(modelMatrix*q).xyz;}
`;
const FH = `
varying float vId; varying vec3 vW; uniform float uN,uT; uniform vec4 uRect,uCut;
#ifdef WIN
 varying vec4 vWn;
#endif
float h1(float n){return fract(sin(n*91.345)*47453.545);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.545);}
float hl(float x){float w=fwidth(x);float f=abs(fract(x)-.5);return (1.-smoothstep(.10,.10+w*1.4+.02,f))*(1.-smoothstep(.35,.7,w));}
float bx(vec2 p,vec2 a,vec2 b,vec2 w){vec2 q=smoothstep(a-w,a+w,p)*(1.-smoothstep(b-w,b+w,p));return q.x*q.y;}
vec3 glow=vec3(0.);
`;
const FC = `
#include <color_fragment>
#ifdef CLIPR
 if(vW.x<uRect.x||vW.x>uRect.z||vW.z<uRect.y||vW.z>uRect.w) discard;
#endif
#ifdef WIN
 #ifdef CUT
 { vec3 vp=-vViewPosition; float tt=dot(vp,uCut.xyz)/dot(uCut.xyz,uCut.xyz); // open a hole in whatever hides the thing being followed
  if(tt<.94&&length(vp-uCut.xyz*tt)<uCut.w*(.35+.65*tt)&&vW.y>.4) discard; }
 #endif
 float kd=vWn.w;
 if(kd>.5){
  float sd=floor(vWn.z+.5); vec2 p=vWn.xy; vec2 fw=fwidth(p);
  if(kd<2.5){
   float fh=3.1; float cw=2.7+h1(sd*3.1)*1.5;
   float fl=floor(p.y/fh); vec2 c=vec2(p.x/cw,p.y/fh); vec2 id=floor(c); vec2 f=fract(c); vec2 w=fwidth(c)*.8+.004;
   float lod=1.-smoothstep(.16,.42,max(w.x,w.y));
   float r=h2(id+sd*17.); float shop=step(1.5,kd)*step(fl,.5);
   float wd=mix(.28,.2,step(.5,h1(sd*7.7)));
   float win=bx(f,vec2(wd,.30),vec2(1.-wd,.80),w);
   float inr=bx(f,vec2(wd+.06,.36),vec2(1.-wd-.06,.74),w);
   float bal=step(.72,h1(id.x*5.3+sd*11.))*step(.5,fl);
   float mull=1.-smoothstep(.0,w.x*1.5+.012,abs(f.x-.5));
   vec3 glass=mix(vec3(.60,.70,.76),vec3(.45,.54,.63),r);
   vec3 wall=diffuseColor.rgb;
   if(shop>.5){
    float o=bx(f,vec2(.06,.02),vec2(.94,.76),w); float sl=step(.45,r);
    vec3 sc=mix(vec3(.55,.60,.64),vec3(.34,.30,.34),sl); 
    if(sl<.5) sc*=.88+.12*smoothstep(.3,.5,abs(fract(p.y*3.2)-.5));
    wall=mix(wall,sc,o*lod+(1.-lod)*.35);
    glow=vec3(1.,.80,.45)*o*sl*mix(.25,1.,lod)*.95;
   }else{
    vec3 g=mix(wall*.52,glass,inr*(1.-mull*.6));
    float rail=bal*bx(f,vec2(.04,.0),vec2(.96,.36),w);
    vec3 col=mix(wall,g,win);
    col=mix(col,wall*mix(.62,1.03,smoothstep(.15,.35,abs(fract(p.x*3.)-.5))),rail);
    col=mix(col,wall*.70,(1.-smoothstep(.0,w.y*1.4+.012,min(f.y,1.-f.y)))*.55);
    wall=mix(wall*.90,col,lod);
    float on=step(.56,h2(id+sd*29.+3.));
    vec3 lc=mix(vec3(1.,.78,.40),vec3(.86,.92,1.),step(.82,h2(id*1.7+sd)));
    glow=lc*mix(.20,on*inr*(1.-mull*.7),lod);
   }
   diffuseColor.rgb=wall;
  }else if(kd<3.5){ // corrugated tin
   float s=abs(fract(p.x*1.4)-.5)*2.; float l=1.-smoothstep(.2,.6,fw.x*1.4);
   diffuseColor.rgb*=mix(.95,.84+.2*s,l);
  }else if(kd<4.5){ // water
   float a=sin(vW.x*.9+uT*1.1+sin(vW.z*.7+uT))+sin(vW.z*1.2-uT*.8);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.98,1.),smoothstep(1.35,1.6,a)*(1.-smoothstep(.1,.6,fwidth(vW.x))));
   glow=diffuseColor.rgb*.25;
  }else if(kd<5.5){ glow=diffuseColor.rgb*.9; } // always lit at night
  else if(kd<6.5){ // seats
   float s=step(.5,fract(p.x*.55))*step(.5,fract(p.y*1.1)); diffuseColor.rgb*=1.-.18*s*(1.-smoothstep(.2,.6,fw.x));
   glow=diffuseColor.rgb*.38;
  }else if(kd<7.5){ // soil strata on the cut edge
   float y=-p.y+sin(p.x*.031)*1.1+sin(p.x*.083+2.)*.5;
   vec3 a=vec3(.86,.78,.63); if(y>3.)a=vec3(.80,.66,.50); if(y>9.)a=vec3(.86,.72,.52); if(y>16.)a=vec3(.72,.66,.60);
   float ln=min(min(abs(y-3.),abs(y-9.)),abs(y-16.)); a*=mix(.55,1.,smoothstep(.05,.22+fw.y,ln));
   float dots=step(.90,h2(floor(vec2(p.x*.8,p.y*1.3))))*step(3.,y)*step(y,9.); a*=1.-.3*dots*(1.-smoothstep(.2,.7,fw.x));
   diffuseColor.rgb=a;
  }
 }
#endif
`;
const FO = `
{
 vec3 alb=diffuseColor.rgb;
 float sh=dot(reflectedLight.directDiffuse,vec3(1.))/max(dot(alb,vec3(1.)),.001);
 float L=smoothstep(.04,.72,sh);
 vec3 day=alb*mix(vec3(.72,.71,.84),vec3(1.05,1.03,.98),L);
 float z=length(vViewPosition); float s=dot(vW,vec3(.72,1.15,.61));
 float lod=log2(max(z,3.)/24.); float a=floor(lod); float b=lod-a;
 float h=mix(hl(s*1.9/exp2(a)),hl(s*1.9/exp2(a+1.)),b);
 float dark=1.-smoothstep(.02,.40,sh);
 day=mix(day,day*vec3(.60,.60,.76),h*dark*.62);
 vec3 ngt=alb*vec3(.25,.30,.54)*(.62+.38*L);
 ngt=mix(ngt,ngt*.72,h*dark*.5)+glow;
 gl_FragColor=vec4(mix(day,ngt,uN),vId);
}
`;
export function inkMat(o = {}) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, side: o.double ? THREE.DoubleSide : THREE.FrontSide });
  m.defines = Object.assign(m.defines || {}, o.defs || {});
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = VH + s.vertexShader.replace('#include <begin_vertex>', VB)
      .replace('#include <color_vertex>', '#include <color_vertex>\n#ifdef INST\n vColor*=mix(vec3(1.),iCol,aTint);\n#endif')
      .replace('#include <project_vertex>', '#include <project_vertex>\n' + VW);
    s.fragmentShader = FH + s.fragmentShader.replace('#include <color_fragment>', FC).replace('#include <opaque_fragment>', FO);
  };
  m.customProgramCacheKey = () => 'ink' + JSON.stringify(o.defs || {});
  return m;
}
export function depthMat(o = {}) {
  const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  m.defines = Object.assign(m.defines || {}, o.defs || {});
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U); s.vertexShader = VH + s.vertexShader.replace('#include <begin_vertex>', VB); };
  m.customProgramCacheKey = () => 'dep' + JSON.stringify(o.defs || {});
  return m;
}
// overlay materials blend colour but leave the id channel alone, so they get no outlines
export const keepId = { blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, transparent: true, depthWrite: false };
export const addId = { ...keepId, blendDst: THREE.OneFactor };

export class Composer {
  constructor(r, samples) {
    this.r = r; this.samples = samples;
    this.rt = new THREE.WebGLRenderTarget(4, 4, { samples: this.samples, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
    const n = 128, d = new Uint8Array(n * n * 4); let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < d.length; i++) d[i] = rnd() * 256;
    const nt = this.nt = new THREE.DataTexture(d, n, n); nt.wrapS = nt.wrapT = THREE.RepeatWrapping; nt.magFilter = nt.minFilter = THREE.LinearFilter; nt.needsUpdate = true;
    this.m = new THREE.ShaderMaterial({
      uniforms: { tC: { value: this.rt.texture }, tD: { value: this.rt.depthTexture }, tN: { value: nt }, uR: { value: new THREE.Vector2(1, 1) }, uNF: { value: new THREE.Vector2(1, 100) }, uP: { value: 1 }, uN: U.uN, uZ: { value: 100 }, uSm: { value: 0 } },
      vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `
varying vec2 v; uniform sampler2D tC,tD,tN; uniform vec2 uR,uNF; uniform float uP,uN,uZ,uSm;
float lz(vec2 u){float d=texture2D(tD,u).x*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-d*(uNF.y-uNF.x));}
void main(){
 vec2 px=1./uR; vec2 g=gl_FragCoord.xy/uP;
 vec4 n1=texture2D(tN,g/900.),n2=texture2D(tN,g/260.),n3=texture2D(tN,g/128.); vec2 wb=(n1.xy-.5)*2.6+(n2.zw-.5)*1.1;
 vec2 u=v+wb*px*uP*.75;
 vec4 c=texture2D(tC,u); float z=lz(u);
 float w=.62*uP; vec2 a=vec2(w,w)*px,b=vec2(w,-w)*px;
 vec4 c1=texture2D(tC,u+a),c2=texture2D(tC,u-a),c3=texture2D(tC,u+b),c4=texture2D(tC,u-b);
 float ide=max(abs(c1.a-c2.a),abs(c3.a-c4.a));
 float z1=lz(u+a),z2=lz(u-a),z3=lz(u+b),z4=lz(u-b);
 float dz=max(abs(z1+z2-2.*z),abs(z3+z4-2.*z))/z;
 float e1=smoothstep(.012,.07,ide)*mix(.80,.34,smoothstep(120.,900.,z));
 float e2=smoothstep(.012,.05,dz)*mix(.95,.55,smoothstep(150.,1000.,z));
 float e=clamp(max(e1,e2),0.,1.);
 float pen=.72+.5*n2.x; e=clamp(e*pen,0.,1.);
 vec3 av=(c1.rgb+c2.rgb+c3.rgb+c4.rgb)*.25; vec3 col=mix(c.rgb,av,uSm*clamp(length(c.rgb-av)*5.+e*.5,0.,.62));
 vec3 ink=mix(vec3(.17,.16,.27),vec3(.66,.74,1.),uN);
 col=mix(col,ink,e*mix(.92,.42,uN));
 float gr=n3.x*.6+n3.y*n2.y*.45+n1.z*.18;
 col*=mix(.955+.09*gr,.93+.14*gr,uN);
 float vg=smoothstep(1.25,.35,length((v-.5)*vec2(1.25,1.1))); col*=mix(mix(.90,.72,uN),1.,vg);
 gl_FragColor=vec4(col,1.);
}`, depthTest: false, depthWrite: false });
    this.s = new THREE.Scene(); this.s.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.m)); this.c = new THREE.Camera();
  }
  aa(n) { this.samples = this.rt.samples = n; this.rt.dispose(); this.m.uniforms.uSm.value = n ? 0 : 1; }
  size(w, h, p) { this.rt.setSize(w, h); this.m.uniforms.uR.value.set(w, h); this.m.uniforms.uP.value = p; }
  render(scene, cam, z) {
    this.m.uniforms.uNF.value.set(cam.near, cam.far); this.m.uniforms.uZ.value = z;
    this.r.setRenderTarget(this.rt); this.r.render(scene, cam); this.r.setRenderTarget(null); this.r.render(this.s, this.c);
  }
}
