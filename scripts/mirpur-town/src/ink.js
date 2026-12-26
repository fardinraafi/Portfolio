// The miniature look: real materials (rough paint, shiny glass, metal), soft sun shadows, reflections from a
// soft studio sky, and windows, shops and signs that glow at night. Every surface still carries an id in its
// alpha channel; the ink outline pass can be turned back on with uInk.
import * as THREE from 'three';
export const U = {
  uT: { value: 0 }, uN: { value: 0 }, uGrow: { value: 0 }, uFold: { value: 0 },
  uFocus: { value: new THREE.Vector3(0, 0, 60) }, uRect: { value: new THREE.Vector4(-640, -570, 500, 500) }, uCut: { value: new THREE.Vector4(0, 0, -1, 0) }, uExp: { value: .82 },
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
float bx(vec2 p,vec2 a,vec2 b,vec2 w){vec2 q=smoothstep(a-w,a+w,p)*(1.-smoothstep(b-w,b+w,p));return q.x*q.y;}
vec3 glow=vec3(0.); float kdR=0.; float gR=-1.,gM=-1.; uniform float uExp;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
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
 float kd=vWn.w; kdR=kd;
 if(kd>.5){
  float sd=floor(vWn.z+.5); vec2 p=vWn.xy; vec2 fw=fwidth(p);
  if(kd<2.5){ // flat wall, plain blue windows, a shopfront on the ground floor
   float fh=3.1; float cw=2.9+h1(sd*3.1)*1.3;
   vec2 c=vec2(p.x/cw,p.y/fh); vec2 id=floor(c); vec2 f=fract(c); vec2 w=fwidth(c)*.7+.002;
   float lod=1.-smoothstep(.14,.36,max(w.x,w.y));
   float r=h2(id+sd*17.); float shop=step(1.5,kd)*step(id.y,.5);
   vec3 wall=diffuseColor.rgb;
   if(shop>.5){
    float o=bx(f,vec2(.07,.0),vec2(.93,.74),w); float sl=step(.35,r);
    vec3 sc=mix(vec3(.80,.83,.84),vec3(.47,.52,.58),sl);
    if(sl<.5) sc*=.93+.07*smoothstep(.3,.5,abs(fract(p.y*2.6)-.5));
    wall=mix(wall,sc,o*lod+(1.-lod)*.25); if(o*lod>.5){gR=mix(.08,.3,sl);gM=.15;}
    glow=vec3(1.,.82,.50)*o*sl*mix(.25,1.,lod)*.95;
   }else{
    float wd=mix(.31,.24,step(.5,h1(sd*7.7)));
    float win=bx(f,vec2(wd,.34),vec2(1.-wd,.78),w);
    vec3 glass=mix(vec3(.62,.75,.82),vec3(.52,.66,.76),r);
    float bal=step(.66,h1(id.x*5.3+sd*11.))*step(.5,id.y)*step(.35,h1(sd*2.3));
    float rail=bal*bx(f,vec2(.12,.02),vec2(.88,.26),w);
    vec3 col=mix(wall,glass,win); col=mix(col,wall*.80,rail);
    wall=mix(mix(wall,glass,.13),col,lod); if(win*lod>.5&&rail<.5){gR=.06;gM=.25;}
    float on=step(.56,h2(id+sd*29.+3.));
    vec3 lc=mix(vec3(1.,.80,.44),vec3(.86,.92,1.),step(.82,h2(id*1.7+sd)));
    glow=lc*mix(.20,on*win,lod);
   }
   diffuseColor.rgb=wall;
  }else if(kd<3.5){ // corrugated tin
   float s=abs(fract(p.x*1.4)-.5)*2.; float l=1.-smoothstep(.2,.6,fw.x*1.4);
   diffuseColor.rgb*=mix(.97,.91+.12*s,l); gR=.42; gM=.55;
  }else if(kd<4.5){ // water
   float a=sin(vW.x*.9+uT*1.1+sin(vW.z*.7+uT))+sin(vW.z*1.2-uT*.8);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.98,1.),smoothstep(1.35,1.6,a)*(1.-smoothstep(.1,.6,fwidth(vW.x))));
   glow=diffuseColor.rgb*.25; gR=.04;
  }else if(kd<5.5){ glow=diffuseColor.rgb*.9; } // always lit at night
  else if(kd<6.5){ // seats
   float s=step(.5,fract(p.x*.55))*step(.5,fract(p.y*1.1)); diffuseColor.rgb*=1.-.18*s*(1.-smoothstep(.2,.6,fw.x));
   glow=diffuseColor.rgb*.38;
  }else if(kd<7.5){ // soil strata on the cut edge
   float y=-p.y;
   vec3 a=vec3(.97,.92,.80); if(y>3.)a=vec3(.93,.81,.64); if(y>9.)a=vec3(.97,.88,.72); if(y>16.)a=vec3(.87,.82,.76);
   float ln=min(min(abs(y-3.),abs(y-9.)),abs(y-16.)); a*=mix(.55,1.,smoothstep(.05,.22+fw.y,ln));
   float dots=0.*step(.90,h2(floor(vec2(p.x*.8,p.y*1.3))))*step(3.,y)*step(y,9.); a*=1.-.3*dots*(1.-smoothstep(.2,.7,fw.x));
   diffuseColor.rgb=a;
  }
 }
#endif
`;
const FO = `
{
 vec3 alb=diffuseColor.rgb;
 float sh=dot(reflectedLight.directDiffuse,vec3(1.))/max(dot(alb,vec3(1.)),.001);
 float L=smoothstep(.03,.34,sh);
 // daylight: what the real materials give back, softened by a filmic curve so whites keep their shape
 vec3 day=aces(outgoingLight*uExp); day=mix(vec3(dot(day,vec3(.299,.587,.114))),day,1.22); // ACES greys colours a little, give some back
 vec3 ngt=alb*vec3(.27,.32,.56)*(.70+.30*L)+reflectedLight.indirectSpecular*.35+glow*1.25;
#ifdef ROOM
 vec3 wn=inverseTransformDirection(normal,viewMatrix); float sf=.955+.04*wn.y+.03*wn.x-.018*abs(wn.z);
 day=alb*sf; ngt=mix(alb*vec3(1.,.97,.91)*sf*.9,alb,step(4.5,kdR)*step(kdR,5.5));
#endif
 gl_FragColor=vec4(mix(day,ngt,uN),vId);
}
`;
export function inkMat(o = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: o.rough ?? .78, metalness: o.metal ?? 0, envMapIntensity: .4, side: o.double ? THREE.DoubleSide : THREE.FrontSide });
  m.defines = Object.assign(m.defines || {}, o.defs || {});
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = VH + s.vertexShader.replace('#include <begin_vertex>', VB)
      .replace('#include <color_vertex>', '#include <color_vertex>\n#ifdef INST\n vColor*=mix(vec3(1.),iCol,aTint);\n#endif')
      .replace('#include <project_vertex>', '#include <project_vertex>\n' + VW);
    s.fragmentShader = FH + s.fragmentShader.replace('#include <color_fragment>', FC).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n if(gR>=0.) roughnessFactor=gR;').replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n if(gM>=0.) metalnessFactor=gM;').replace('#include <opaque_fragment>', FO);
  };
  m.customProgramCacheKey = () => 'pbr' + JSON.stringify(o.defs || {});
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
    this.r = r; this.samples = samples; const o = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    this.rt = new THREE.WebGLRenderTarget(4, 4, { ...o, samples, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) }); this.r2 = new THREE.WebGLRenderTarget(4, 4, { ...o, depthBuffer: false });
    const vs = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', flat = { depthTest: false, depthWrite: false };
    this.m = new THREE.ShaderMaterial({ uniforms: { tC: { value: this.rt.texture }, tD: { value: this.rt.depthTexture }, uR: { value: new THREE.Vector2(1, 1) }, uNF: { value: new THREE.Vector2(1, 100) }, uP: { value: 1 }, uN: U.uN, uIn: { value: 0 }, uInk: { value: 0 }, tB: { value: null }, uBl: { value: 0 } }, vertexShader: vs, ...flat, fragmentShader: `
varying vec2 v; uniform sampler2D tC,tD,tB; uniform vec2 uR,uNF; uniform float uP,uN,uIn,uInk,uBl;
float lz(vec2 u){float d=texture2D(tD,u).x*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-d*(uNF.y-uNF.x));}
void main(){
 vec2 px=1./uR; vec4 c=texture2D(tC,v); float z=lz(v);
 float w=max(.5,.52*uP); vec2 a=vec2(w,w)*px,b=vec2(w,-w)*px;
 vec4 c1=texture2D(tC,v+a),c2=texture2D(tC,v-a),c3=texture2D(tC,v+b),c4=texture2D(tC,v-b);
 float ide=max(abs(c1.a-c2.a),abs(c3.a-c4.a));
 float z1=lz(v+a),z2=lz(v-a),z3=lz(v+b),z4=lz(v-b);
 float dz=max(abs(z1+z2-2.*z),abs(z3+z4-2.*z))/z;
 float far=smoothstep(140.,1300.,z);
 float e1=smoothstep(.010,.05,ide)*mix(.74,.22,far);
 float e2=smoothstep(.014,.05,dz)*mix(.92,.44,far);
 float e=max(e1,e2)*mix(1.,.62,uIn)*uInk;
 vec3 ink=mix(vec3(.16,.15,.21),vec3(.62,.70,.98),uN);
 vec3 col=mix(c.rgb,ink,e*mix(1.,.42,uN));
 if(uBl>0.) col+=texture2D(tB,v).rgb*uBl*mix(.35,1.,uN);
 float vg=smoothstep(1.3,.5,length((v-.5)*vec2(1.2,1.05))); col*=mix(mix(.97,.80,uN),1.,vg);
 gl_FragColor=vec4(col,dot(col,vec3(.299,.587,.114)));
}` });
    // edge smoothing (FXAA idea: blur along the edge, never across it)
    this.f = new THREE.ShaderMaterial({ uniforms: { t: { value: this.r2.texture }, uR: this.m.uniforms.uR }, vertexShader: vs, ...flat, fragmentShader: `
varying vec2 v; uniform sampler2D t; uniform vec2 uR;
void main(){ vec2 px=1./uR; vec4 c=texture2D(t,v);
 float a=texture2D(t,v+vec2(-.5,-.5)*px).a,b=texture2D(t,v+vec2(.5,-.5)*px).a,d=texture2D(t,v+vec2(-.5,.5)*px).a,e=texture2D(t,v+vec2(.5,.5)*px).a;
 float lo=min(c.a,min(min(a,b),min(d,e))),hi=max(c.a,max(max(a,b),max(d,e)));
 if(hi-lo<.035){gl_FragColor=vec4(c.rgb,1.);return;}
 vec2 g=vec2(-((a+b)-(d+e)),(a+d)-(b+e)); float q=max((a+b+d+e)*.03,.008); g=clamp(g/(min(abs(g.x),abs(g.y))+q),-6.,6.)*px;
 vec3 m=.5*(texture2D(t,v+g*(1./3.-.5)).rgb+texture2D(t,v+g*(2./3.-.5)).rgb);
 vec4 n1=texture2D(t,v-g*.5),n2=texture2D(t,v+g*.5); vec3 n=m*.5+.25*(n1.rgb+n2.rgb); float l=dot(n,vec3(.299,.587,.114));
 gl_FragColor=vec4(l<lo||l>hi?m:n,1.); }` });
    // bloom: bright parts, blurred at quarter size, added back (glowing windows and lamps)
    this.b1 = new THREE.WebGLRenderTarget(4, 4, { ...o, depthBuffer: false, type: THREE.HalfFloatType }); this.b2 = this.b1.clone(); this.bloom = false;
    this.bp = new THREE.ShaderMaterial({ uniforms: { t: { value: this.rt.texture }, uN: U.uN }, vertexShader: vs, ...flat, fragmentShader: 'varying vec2 v;uniform sampler2D t;uniform float uN;void main(){vec3 c=texture2D(t,v).rgb;float l=max(c.r,max(c.g,c.b));float th=mix(.93,.55,uN);gl_FragColor=vec4(c*smoothstep(th,th+.25,l),1.);}' });
    this.bb = new THREE.ShaderMaterial({ uniforms: { t: { value: null }, d: { value: new THREE.Vector2() } }, vertexShader: vs, ...flat, fragmentShader: 'varying vec2 v;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.07;gl_FragColor=vec4(c,1.);}' });
    this.s = new THREE.Scene(); this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.m); this.q.frustumCulled = false; this.s.add(this.q); this.c = new THREE.Camera(); this.smooth = true;
  }
  aa(n) { this.samples = this.rt.samples = n; this.rt.dispose(); }
  size(w, h, p) { this.rt.setSize(w, h); this.r2.setSize(w, h); this.bw = Math.max(1, w >> 2); this.bh = Math.max(1, h >> 2); this.b1.setSize(this.bw, this.bh); this.b2.setSize(this.bw, this.bh); this.m.uniforms.uR.value.set(w, h); this.m.uniforms.uP.value = p; }
  render(scene, cam) {
    this.m.uniforms.uNF.value.set(cam.near, cam.far); const r = this.r;
    r.setRenderTarget(this.rt); r.render(scene, cam);
    if (this.bloom) { const q = this.q; q.material = this.bp; r.setRenderTarget(this.b1); r.render(this.s, this.c); q.material = this.bb;
      for (let i = 0; i < 2; i++) { this.bb.uniforms.t.value = this.b1.texture; this.bb.uniforms.d.value.set((1 + i) / this.bw, 0); r.setRenderTarget(this.b2); r.render(this.s, this.c); this.bb.uniforms.t.value = this.b2.texture; this.bb.uniforms.d.value.set(0, (1 + i) / this.bh); r.setRenderTarget(this.b1); r.render(this.s, this.c); }
      this.m.uniforms.tB.value = this.b1.texture; this.m.uniforms.uBl.value = 1.1; } else this.m.uniforms.uBl.value = 0;
    this.q.material = this.m; r.setRenderTarget(this.smooth ? this.r2 : null); r.render(this.s, this.c);
    if (this.smooth) { this.q.material = this.f; r.setRenderTarget(null); r.render(this.s, this.c); }
  }
}
