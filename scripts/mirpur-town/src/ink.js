// The miniature look: real materials (rough paint, shiny glass, metal), soft sun shadows, reflections from a
// soft studio sky, and windows, shops and signs that glow at night. Every surface still carries an id in its
// alpha channel; the ink outline pass can be turned back on with uInk.
import * as THREE from 'three';
export const U = {
  uT: { value: 0 }, uN: { value: 0 }, uGrow: { value: 0 }, uFold: { value: 0 },
  uFocus: { value: new THREE.Vector3(0, 0, 60) }, uRect: { value: new THREE.Vector4(-1480, -1500, 641, 1080) }, uCut: { value: new THREE.Vector4(0, 0, -1, 0) }, uHQ: { value: 0 }, uDet: { value: new THREE.Vector3(0, 0, 1) }, 
};
const VH = `
attribute float aId; varying float vId; varying vec3 vW;
uniform float uT,uGrow,uFold; uniform vec3 uFocus,uDet;
#ifdef INST
 attribute vec3 iCol; attribute float iPh; attribute float aTint;
 #ifdef SWING
  attribute float aSw; attribute float iMv;
 #endif
 #ifdef DOG
  attribute float aSw; attribute float aAc; attribute float iAc; attribute vec4 iPo;
  vec2 rot(vec2 p,vec2 o,float a){float c=cos(a),s=sin(a);p-=o;return o+vec2(p.x*c-p.y*s,p.x*s+p.y*c);}
 #endif
#else
 attribute vec2 aC; attribute vec4 aW; varying vec4 vWn;
#endif
float growK(vec2 c){float d=length(c-vec2(-4.,-16.));float k=clamp((uGrow*2100.-d)/220.,0.,1.);
 float e=1.-pow(1.-k,3.);return e+sin(k*3.14159)*.10*k;}
float foldK(vec2 c){float f=smoothstep(uFocus.z,uFocus.z+7.,distance(c,uFocus.xy));return mix(1.,.04,f*uFold);}
`;
const VB = `
vec3 transformed=vec3(position);
#ifdef INST
 #ifdef SWING
  if(abs(aSw)>1.) transformed.x+=sign(aSw)*sin(uT*9.+iPh*40.)*iMv*max(0.,1.34-position.y)*.42; else transformed.x+=aSw*sin(uT*9.+iPh*40.)*iMv*max(0.,.75-position.y)*.55;
  transformed.y+=abs(cos(uT*9.+iPh*40.))*iMv*.04;
 #endif
 #ifdef DOG
 { float ph=iPo.x,am=min(iPo.y,1.),rn=clamp(iPo.y-1.,0.,1.),hd=iPo.z,ly=iPo.w;
  if(aAc>.5&&abs(aAc-iAc)>.5) transformed=vec3(0.,.4,0.);
  else if(aSw>.5&&aSw<4.5){ float fr=step(aSw,2.5),sd=mod(aSw,2.)*2.-1.; float a=mix(sin(ph+(fr*2.-1.)*sd*1.5708),sin(ph+fr*2.3+sd*.35),rn)*am*mix(.5,.92,rn);
   transformed.xy=rot(transformed.xy,vec2(fr>.5?.235:-.235,.35),a*(1.-ly)+ly*(fr>.5?1.42:-1.42)); }
  else { if(aSw>9.5&&aSw<10.5) transformed.xy=rot(transformed.xy,vec2(.29,.52),-hd-step(.99,hd)*.13*sin(uT*8.+iPh*40.)-rn*am*.1*sin(ph));
   if(aSw>19.) transformed.z+=(transformed.y-.48)*sin(uT*(9.+rn*7.)+iPh*30.)*.55*(1.-ly*.75);
   float pt=-max(hd-.6,0.)*.34*(1.-ly)+rn*am*.13*sin(ph+.6); transformed.xy=rot(transformed.xy,vec2(-.1,.35),pt); }
  transformed.y+=am*(.018+rn*.07)*abs(sin(ph))-ly*.27; if(ly>.02) transformed.y=max(transformed.y,.015); }
 #endif
 #ifdef TANK
  {vec2 c=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xz;float k=growK(c)*foldK(c);if(k<.98)transformed*=0.;}
 #endif
 #ifdef DET
  {vec2 c=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xz;transformed*=1.-smoothstep(uDet.z*.74,uDet.z*.96,distance(c,uDet.xy));} // details grow out of the wall as you come near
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
vec3 glow=vec3(0.); float kdR=0.; float gR=-1.,gM=-1.,gA=0.; vec3 gC=vec3(0.); uniform float uHQ;
// what a window reflects: blue overhead, pale at the horizon, the warm town below it
vec3 sky(vec3 d){ vec3 up=mix(vec3(.95,.94,.88),vec3(.40,.65,.90),pow(clamp(d.y,0.,1.),.55)); vec3 dn=mix(vec3(.80,.74,.67),vec3(.52,.50,.50),clamp(-d.y*1.4,0.,1.));
 vec3 c=mix(dn,up,smoothstep(-.06,.06,d.y)); return mix(c,vec3(.10,.13,.26)+vec3(.16,.09,.03)*(1.-smoothstep(0.,.35,abs(d.y))),uN); }
// a small furnished room behind every pane: the view ray is followed to the wall, floor or ceiling it hits
vec3 room(vec3 o,vec3 d,vec3 sz,float r,float shop){
 vec3 t3=(step(vec3(0.),d)*sz-o)/(d+vec3(1e-5)); float t=min(t3.x,min(t3.y,t3.z)); vec3 p=o+d*t;
 vec3 w=mix(vec3(.96,.86,.70),mix(vec3(.72,.86,.84),vec3(.95,.74,.66),step(.5,fract(r*7.3))),step(.35,fract(r*3.7)));
 t+=1e-3; if(t3.y<=t) return d.y>0.?vec3(1.,.98,.92)*(1.-.25*smoothstep(0.,1.6,length(p.xz-sz.xz*.5))):vec3(.55,.40,.30);
 if(t3.z<=t){ // back wall: a dark sofa and a picture at home, stocked shelves in a shop
  if(shop>.5){ float row=floor(p.y/.55); vec2 q=vec2(floor(p.x/.38),row); float k=h2(q+r*31.); vec3 g=.5+.5*cos(6.283*(k+vec3(0.,.33,.67))); return mix(g*.75+.22,vec3(.42,.30,.22),step(.8,fract(p.y/.55))); }
  float sofa=step(p.y,1.)*step(sz.x*.18,p.x)*step(p.x,sz.x*.82); float pic=step(1.5,p.y)*step(p.y,2.2)*step(sz.x*.36,p.x)*step(p.x,sz.x*.62);
  return mix(mix(w,vec3(.36,.30,.42),sofa),vec3(.30,.45,.52),pic)*.9; }
 return w*.78; }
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
  if(kd<2.5||(kd>7.5&&kd<8.5)){ // homes, homes with a shop below, and (8) glass office fronts
   sd=floor(vWn.z+.02); float fh=3.1; float cw=2.9+(vWn.z-sd)*2.6; float off=step(7.5,kd);
   vec2 c=vec2(p.x/cw,p.y/fh); vec2 id=floor(c); vec2 f=fract(c); vec2 w=fwidth(c)*.7+.002;
   float lod=1.-smoothstep(.14,.36,max(w.x,w.y));
   float r=h2(id+sd*17.); float shop=max(step(1.5,kd),off)*step(id.y,.5);
   vec3 wall=diffuseColor.rgb; float gl=0.; float lit=0.; vec3 lc=mix(vec3(1.,.74,.38),vec3(.84,.92,1.),step(.82,h2(id*1.7+sd)));
   if(shop>.5){
    float o=bx(f,vec2(.06,.0),vec2(.94,.74),w); float op=step(.30,r); // open and lit, or the shutter is down
    vec3 sc=mix(vec3(.30,.52,.62),mix(vec3(.34,.56,.44),vec3(.70,.72,.74),step(.55,h1(id.x+sd))),step(.3,h1(id.x*3.+sd)));
    sc*=mix(.92,.78+.26*smoothstep(.15,.85,abs(fract(p.y*4.2)-.5)*2.),1.-smoothstep(.25,.6,fw.y*4.2)); sc=mix(sc,sc*.5,step(p.y,.12));
    wall=mix(wall,mix(sc,vec3(.42,.36,.34),op),o*lod+(1.-lod)*.3); if(o*lod>.5&&op<.5){gR=.42;gM=.35;}
    gl=o*op; lit=1.; lc=vec3(1.,.80,.48);
   }else if(off>.5){ // glass curtain wall: thin mullions, a darker band at each floor
    vec2 g2=vec2(fract(c.x*2.),f.y); vec2 w2=vec2(w.x*2.,w.y); float pane=bx(g2,vec2(.035,.03),vec2(.965,.97),w2); float band=step(.80,f.y);
    wall=mix(vec3(.80,.83,.84),vec3(.20,.36,.44),band*pane*.9); gl=pane*(1.-band); if(band*pane>.5){gR=.12;gM=.3;} lit=step(.38,r);
   }else{
    float wd=mix(.27,.21,step(.5,h1(sd*7.7)));
    float fr=bx(f,vec2(wd-.028,.312),vec2(1.-wd+.028,.80),w); float win=bx(f,vec2(wd,.34),vec2(1.-wd,.78),w);
    win*=1.-(1.-smoothstep(.006,.012+w.x,abs(f.x-.5)))*lod; // the bar between the two sliding panes
    float sill=bx(f,vec2(wd-.05,.285),vec2(1.-wd+.05,.315),w);
    wall=mix(wall,mix(vec3(.97,.96,.93),vec3(.34,.27,.24),step(.62,h1(sd*4.1))),max(fr,sill)*lod*(1.-win)); gl=win; lit=step(.52,h2(id+sd*29.+3.));
   }
   float gm=gl*lod;
   if(gm>.01){
    vec3 V=normalize(vW-cameraPosition); vec3 N=normalize((vec4(vNormal,0.)*viewMatrix).xyz); vec3 Tn=normalize(cross(vec3(0.,1.,0.),N));
    vec3 inr=mix(vec3(.24,.33,.40),vec3(.36,.44,.48),r); vec3 nin=lc*.95;
    if(uHQ>.5&&lod>.3){ vec3 d=vec3(dot(V,Tn),V.y,max(-dot(V,N),.02)); vec3 q=room(vec3(f.x*cw,f.y*fh,0.),d,vec3(cw,fh,shop>.5?3.4:2.7),r,shop); float k=smoothstep(.3,.75,lod);
     float cur=(1.-shop)*(1.-off)*step(.45,fract(r*5.1))*step(abs(f.x-.5)*2.,2.)*step(fract(r*9.7)*.34+.30,abs(f.x-.62)+.18); vec3 cc=mix(vec3(.92,.84,.70),mix(vec3(.80,.45,.40),vec3(.46,.62,.66),step(.5,fract(r*13.))),step(.4,fract(r*17.)))*(.86+.14*sin(p.x*38.));
     q=mix(q,cc,cur); inr=mix(inr,q*(shop>.5?.86:.52),k); nin=mix(nin,q*lc*1.25,k); }
    float F=.10+.90*pow(1.-clamp(-dot(V,N),0.,1.),4.); F=mix(F,min(1.,F+.42),off); vec3 rf=sky(reflect(V,N)); if(off>.5) rf=mix(rf,rf*vec3(.66,.90,.98),.6);
    gA=gm; gC=mix(inr,rf,F); glow=mix(vec3(0.),nin,lit)*gm+rf*F*gm*.6; gR=.06; gM=0.;
   }
   glow+=lc*lit*gl*(1.-lod)*.42; wall=mix(wall,mix(vec3(.36,.46,.54),wall,.45),(1.-lod)*(off>.5?1.:.38));
   if(kd<2.5) wall*=mix(.80,1.,smoothstep(0.,.5,p.y)); // the plinth the monsoon splashes
   diffuseColor.rgb=wall;
  }else if(kd<3.5){ // corrugated tin
   float s=abs(fract(p.x*1.4)-.5)*2.; float l=1.-smoothstep(.2,.6,fw.x*1.4);
   diffuseColor.rgb*=mix(.93,.80+.26*s,l); gR=.38; gM=.35;
  }else if(kd<4.5){ // water
   float a=sin(vW.x*.9+uT*1.1+sin(vW.z*.7+uT))+sin(vW.z*1.2-uT*.8);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.98,1.),smoothstep(1.35,1.6,a)*(1.-smoothstep(.1,.6,fwidth(vW.x))));
   glow=diffuseColor.rgb*.25; gR=.04;
  }else if(kd<5.5){ glow=diffuseColor.rgb*1.05; } // always lit at night
  else if(kd<6.5){ // seats
   float s=step(.5,fract(p.x*.55))*step(.5,fract(p.y*1.1)); diffuseColor.rgb*=1.-.18*s*(1.-smoothstep(.2,.6,fw.x));
   glow=diffuseColor.rgb*.38;
  }else if(kd<7.5){ // soil strata on the cut edge
   float y=-p.y;
   vec3 a=vec3(.97,.92,.80); if(y>3.)a=vec3(.93,.81,.64); if(y>9.)a=vec3(.97,.88,.72); if(y>16.)a=vec3(.87,.82,.76);
   float ln=min(min(abs(y-3.),abs(y-9.)),abs(y-16.)); a*=mix(.55,1.,smoothstep(.05,.22+fw.y,ln));
   float dots=0.*step(.90,h2(floor(vec2(p.x*.8,p.y*1.3))))*step(3.,y)*step(y,9.); a*=1.-.3*dots*(1.-smoothstep(.2,.7,fw.x));
   diffuseColor.rgb=a;
  }else if(kd<9.5){ // one real window pane, set behind a real frame: p runs in metres from its corner
   float r=h1(floor(vWn.z+.5)+.37); vec3 V=normalize(vW-cameraPosition); vec3 N=normalize((vec4(vNormal,0.)*viewMatrix).xyz); vec3 Tn=normalize(cross(vec3(0.,1.,0.),N));
   float lod=1.-smoothstep(.25,.9,max(fw.x,fw.y)); float cx=p.x/.98; float mu=max(smoothstep(.45-fw.x,.45+fw.x*.3,abs(fract(cx)-.5)),smoothstep(.05+fw.y,.02,abs(p.y-1.12)))*lod;
   vec3 tint=diffuseColor.rgb; vec3 inr=mix(vec3(.20,.29,.36),vec3(.34,.42,.47),r); vec3 lc=mix(vec3(1.,.80,.50),vec3(.86,.93,1.),step(.45,r)); vec3 nin=lc*.9;
   if(uHQ>.5&&lod>.35){ vec3 q=room(vec3(mod(p.x,2.9),p.y+.8,0.),vec3(dot(V,Tn),V.y,max(-dot(V,N),.02)),vec3(2.9,3.1,3.6),r,0.); float bl=step(.62,r)*step(1.2-r*.7,p.y)*(.88+.12*sin(p.y*46.)*(1.-smoothstep(.015,.05,fw.y))); q=mix(q,vec3(.86,.90,.90),bl); inr=mix(inr,q*.46,lod); nin=mix(nin,q*lc*1.2,lod); }
   float F=.16+.84*pow(1.-clamp(-dot(V,N),0.,1.),4.); vec3 rf=sky(reflect(V,N)); vec3 g=mix(inr*mix(vec3(1.),tint*1.9,.72),rf*mix(vec3(1.),tint*1.7,.55),min(1.,F+.22)); { float k=abs(fract((p.x+p.y*.55)*.34+r*3.)-.5); float sh=smoothstep(.33,.36,k)*(1.-smoothstep(.43,.46,k))+.6*smoothstep(.47,.48,k); g+=vec3(.55,.68,.76)*sh*.16*dot(rf,vec3(.33)); g*=.86+.2*smoothstep(0.,2.2,p.y); } float lit=step(.34,r);
   gA=1.-mu; gC=g; glow=(nin*lit+rf*F*.4)*(1.-mu); diffuseColor.rgb=mix(tint*.6,vec3(.90,.92,.92),mu); gR=.06; gM=0.;
  }else if(kd<10.5){ // brickwork
   vec2 q=vec2(p.x/.36,p.y/.12); q.x+=.5*mod(floor(q.y),2.); vec2 w=fwidth(q); float l=1.-smoothstep(.3,1.1,max(w.x*.6,w.y)); vec2 f=fract(q); float m=1.-bx(f,vec2(.035,.09),vec2(.965,.91),w*.6+.01);
   diffuseColor.rgb*=1.+l*((h2(floor(q))-.5)*.20); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.78+vec3(.13,.11,.10),m*l*.75);
  }else if(kd<11.5){ // an open corridor behind a white iron grille
   float a=max(1.-bx(vec2(fract(p.x/.26)),vec2(.16),vec2(.84),vec2(fw.x/.26)+.01),1.-bx(vec2(fract(p.y/.62)),vec2(.07),vec2(.93),vec2(fw.y/.62)+.01)); float l=1.-smoothstep(.12,.42,fw.x/.26*.5);
   float dp=smoothstep(2.1,.2,p.y); vec3 bk=mix(diffuseColor.rgb,diffuseColor.rgb*.62,dp); diffuseColor.rgb=mix(bk,vec3(.93,.91,.85),mix(.34,a,l)); glow=vec3(1.,.78,.48)*.55*(1.-mix(.34,a,l));
  }
 }
#endif
`;
const FO = `
{
 vec3 alb=diffuseColor.rgb; vec3 wn=inverseTransformDirection(normal,viewMatrix);
 // direct sun on this point: angle times soft shadow
 float sh=dot(reflectedLight.directDiffuse,vec3(1.))/max(dot(material.diffuseColor,vec3(1.)),.001);
 float ao=mix(.80,1.,smoothstep(0.,7.,vW.y)); ao=mix(ao,1.,clamp(wn.y,0.,1.)); // walls darken towards the street
 vec3 amb=mix(vec3(.66,.615,.60),vec3(.63,.65,.725),wn.y*.5+.5)*ao; // cool sky from above, warm bounce from the ground
 vec3 spec=reflectedLight.directSpecular*.30+reflectedLight.indirectSpecular*.34;
 vec3 day=alb*(amb+vec3(.555,.50,.41)*sh)+spec*(1.-gA);
 day=mix(day,gC*mix(.80,1.06,clamp(sh*1.4,0.,1.))+reflectedLight.directSpecular*.5,gA);
 day=day/(1.+max(day-.92,0.)*.6); // roll the brightest whites off gently
 vec3 st=vec3(1.,.60,.30)*.36*exp(-max(vW.y,0.)*.20)*(1.-.35*clamp(wn.y,0.,1.)); // lamp light hanging in the streets
 vec3 ngt=alb*(vec3(.19,.235,.43)*(.72+.45*sh)*ao+st)*(1.-gA)+spec*.10+glow;
#ifdef ROOM
 float sf=.955+.04*wn.y+.03*wn.x-.018*abs(wn.z);
 day=alb*sf; ngt=mix(alb*vec3(1.,.97,.91)*sf*.9,alb,step(4.5,kdR)*step(kdR,5.5));
#endif
#ifdef GLASS
 { vec3 V=normalize(vW-cameraPosition); float F=.10+.80*pow(1.-abs(dot(V,wn)),3.); vec3 rf=sky(reflect(V,faceforward(wn,V,wn)));
   gl_FragColor=vec4(mix(mix(alb,rf,clamp(F*1.4,0.,1.)),mix(alb*vec3(.9,.72,.44),rf,F),uN)+reflectedLight.directSpecular*.6*(1.-uN),clamp(.20+F,0.,.92)); }
#else
 gl_FragColor=vec4(mix(day,ngt,uN),vId);
#endif
}
`;
export function inkMat(o = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: o.rough ?? .78, metalness: o.metal ?? 0, envMapIntensity: 1, side: o.double ? THREE.DoubleSide : THREE.FrontSide });
  m.defines = Object.assign(m.defines || {}, o.defs || {});
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = VH + s.vertexShader.replace('#include <begin_vertex>', VB)
      .replace('#include <color_vertex>', '#include <color_vertex>\n#ifdef INST\n vColor*=mix(vec3(1.),iCol,max(aTint,0.)); if(aTint<-1.5){float q=fract(iPh*5.7); vColor*=q<.3?vec3(.20,.24,.36):q<.55?vec3(.17,.16,.20):q<.78?vec3(.45,.40,.33):vec3(.33,.38,.45);} else if(aTint<-.5) vColor*=mix(vec3(.70,.66,.64),vec3(1.12,1.1,1.08),fract(iPh*9.3));\n#endif')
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
    this.m = new THREE.ShaderMaterial({ uniforms: { tC: { value: this.rt.texture }, tD: { value: this.rt.depthTexture }, uR: { value: new THREE.Vector2(1, 1) }, uNF: { value: new THREE.Vector2(1, 100) }, uP: { value: 1 }, uN: U.uN, uIn: { value: 0 }, uInk: { value: 0 }, tB: { value: null }, uBl: { value: 0 }, tD2: { value: null }, tA: { value: null }, uAO: { value: 0 }, uTilt: { value: 0 }, uPx: { value: 1 } }, vertexShader: vs, ...flat, fragmentShader: `
varying vec2 v; uniform sampler2D tC,tD,tB,tD2,tA; uniform vec2 uR,uNF; uniform float uP,uN,uIn,uInk,uBl,uAO,uTilt,uPx;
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
 if(uTilt>0.){ float k=smoothstep(.20,.52,abs(v.y-.47))*uTilt; c.rgb=mix(c.rgb,texture2D(tD2,v).rgb,k); } // tilt shift: the top and bottom go soft, like a photo of a model
 if(uAO>0.){ float o=texture2D(tA,v).r;
  c.rgb*=mix(vec3(1.),vec3(.52,.46,.50),o*.68*uAO*(1.-.45*uN)); }
 vec3 col=mix(c.rgb,ink,e*mix(1.,.42,uN));
 if(uBl>0.) col+=texture2D(tB,v).rgb*uBl*mix(.18,1.,uN);
 float vg=smoothstep(1.3,.5,length((v-.5)*vec2(1.2,1.05))); col*=mix(mix(.95,.78,uN),1.,vg);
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
    // contact shade in corners, at half size: each point is compared with pairs of neighbours (a flat surface cancels out),
    // the pairs turn from pixel to pixel in a 4 by 4 pattern and the pattern is averaged away afterwards
    this.a1 = new THREE.WebGLRenderTarget(4, 4, { ...o, depthBuffer: false });
    this.ap = new THREE.ShaderMaterial({ uniforms: { tD: { value: this.rt.depthTexture }, uR: this.m.uniforms.uR, uNF: this.m.uniforms.uNF, uPx: this.m.uniforms.uPx }, vertexShader: vs, ...flat, fragmentShader: `
varying vec2 v; uniform sampler2D tD; uniform vec2 uR,uNF; uniform float uPx;
float lz(vec2 u){float d=texture2D(tD,u).x*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-d*(uNF.y-uNF.x));}
void main(){ vec2 px=1./uR; float z=lz(v),w0=1./z,o=0.; vec2 g=mod(floor(gl_FragCoord.xy),4.); float n=(g.x+g.y*4.)/16.;
 for(int i=0;i<7;i++){ float a=(float(i)+n)*.4488,R=.3+1.9*fract(float(i)*.618+n); vec2 q=vec2(cos(a),sin(a))*clamp(R*uPx/z,1.5,60.)*px;
  float za=lz(v+q),zb=lz(v-q),dd=((1./za+1./zb)*.5-w0)*z*z/R; float jump=max(abs(za-z),abs(zb-z))/R; o+=clamp(dd-.05,0.,.8)*(1.-smoothstep(1.6,3.4,jump)); }
 gl_FragColor=vec4(clamp(o*.42,0.,.8)); }` });
    this.a2 = this.a1.clone(); this.a4 = new THREE.ShaderMaterial({ uniforms: { t: { value: this.a1.texture }, d: { value: new THREE.Vector2() } }, vertexShader: vs, ...flat, fragmentShader: 'varying vec2 v;uniform sampler2D t;uniform vec2 d;void main(){gl_FragColor=(texture2D(t,v+d*vec2(-.5,-.5))+texture2D(t,v+d*vec2(1.5,-.5))+texture2D(t,v+d*vec2(-.5,1.5))+texture2D(t,v+d*vec2(1.5,1.5)))*.25;}' });
    // bloom: bright parts, blurred at quarter size, added back (glowing windows and lamps)
    this.b1 = new THREE.WebGLRenderTarget(4, 4, { ...o, depthBuffer: false, type: THREE.HalfFloatType }); this.b2 = this.b1.clone(); this.t1 = this.b1.clone(); this.bloom = false; this.tilt = 0; this.ao = 1; this.gl = 1; this.aoOK = true;
    this.cp = new THREE.ShaderMaterial({ uniforms: { t: { value: this.rt.texture } }, vertexShader: vs, ...flat, fragmentShader: 'varying vec2 v;uniform sampler2D t;void main(){gl_FragColor=vec4(texture2D(t,v).rgb,1.);}' });
    this.bp = new THREE.ShaderMaterial({ uniforms: { t: { value: this.rt.texture }, uN: U.uN }, vertexShader: vs, ...flat, fragmentShader: 'varying vec2 v;uniform sampler2D t;uniform float uN;void main(){vec3 c=texture2D(t,v).rgb;float l=max(c.r,max(c.g,c.b));float th=mix(.93,.55,uN);gl_FragColor=vec4(c*smoothstep(th,th+.25,l),1.);}' });
    this.bb = new THREE.ShaderMaterial({ uniforms: { t: { value: null }, d: { value: new THREE.Vector2() } }, vertexShader: vs, ...flat, fragmentShader: 'varying vec2 v;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.07;gl_FragColor=vec4(c,1.);}' });
    this.s = new THREE.Scene(); this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.m); this.q.frustumCulled = false; this.s.add(this.q); this.c = new THREE.Camera(); this.smooth = true;
  }
  aa(n) { this.samples = this.rt.samples = n; this.rt.dispose(); }
  size(w, h, p) { this.rt.setSize(w, h); this.r2.setSize(w, h); this.bw = Math.max(1, w >> 2); this.bh = Math.max(1, h >> 2); this.b1.setSize(this.bw, this.bh); this.b2.setSize(this.bw, this.bh); this.t1.setSize(this.bw, this.bh); for (const a of [this.a1, this.a2]) a.setSize(Math.max(1, w >> 1), Math.max(1, h >> 1)); this.a4.uniforms.d.value.set(1 / this.a1.width, 1 / this.a1.height); this.m.uniforms.uR.value.set(w, h); this.m.uniforms.uP.value = p; }
  render(scene, cam) {
    this.m.uniforms.uNF.value.set(cam.near, cam.far); const r = this.r;
    r.setRenderTarget(this.rt); r.render(scene, cam);
    const M = this.m.uniforms, q = this.q, blur = (A, n) => { q.material = this.bb; for (let i = 0; i < n; i++) { this.bb.uniforms.t.value = A.texture; this.bb.uniforms.d.value.set((1 + i) / this.bw, 0); r.setRenderTarget(this.b2); r.render(this.s, this.c); this.bb.uniforms.t.value = this.b2.texture; this.bb.uniforms.d.value.set(0, (1 + i) / this.bh); r.setRenderTarget(A); r.render(this.s, this.c); } };
    M.uAO.value = this.bloom && this.aoOK ? this.ao : 0; M.uPx.value = this.bh * 2 / Math.tan(cam.fov * Math.PI / 360); M.uTilt.value = this.bloom ? this.tilt : 0; M.uBl.value = this.bloom ? .8 * this.gl : 0;
    if (this.bloom && M.uAO.value > 0) { q.material = this.ap; r.setRenderTarget(this.a1); r.render(this.s, this.c); q.material = this.a4; r.setRenderTarget(this.a2); r.render(this.s, this.c); M.tA.value = this.a2.texture; } if (this.bloom) { q.material = this.bp; r.setRenderTarget(this.b1); r.render(this.s, this.c); blur(this.b1, 3); M.tB.value = this.b1.texture;
      if (this.tilt > 0) { q.material = this.cp; r.setRenderTarget(this.t1); r.render(this.s, this.c); blur(this.t1, 1); M.tD2.value = this.t1.texture; } }
    this.q.material = this.m; r.setRenderTarget(this.smooth ? this.r2 : null); r.render(this.s, this.c);
    if (this.smooth) { this.q.material = this.f; r.setRenderTarget(null); r.render(this.s, this.c); }
  }
}
