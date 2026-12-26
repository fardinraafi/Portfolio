(()=>{var Qn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},li={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ku=0,vl=1,Ju=2;var qo=1,ju=2,yi=3,si=0,cn=1,Ln=2;var Ui=0,Xs=1,_l=2,yl=3,bl=4,Dr=5,bi=100,Qu=101,tf=102,Ml=103,Sl=104,Nr=200,sr=201,ef=202,nf=203,is=204,ss=205,sf=206,rf=207,of=208,af=209,cf=210,lf=211,hf=212,uf=213,ff=214,df=0,pf=1,mf=2,So=3,gf=4,xf=5,vf=6,_f=7,Kh=0,yf=1,bf=2,Oi=0,Mf=1,Sf=2,wf=3,Ef=4,Tf=5,Af=6;var Jh=300,$s=301,Zs=302,rc=303,oc=304,Yo=306,ac=1e3,$n=1001,cc=1002,gn=1003,wl=1004;var Ea=1005;var xn=1006,Rf=1007;var Sr=1008;var zi=1009,Cf=1010,Pf=1011,Vc=1012,jh=1013,ii=1014,Ni=1015,rs=1016,Qh=1017,tu=1018,ts=1020,Lf=1021,Zn=1023,If=1024,Df=1025,es=1026,Ks=1027,Nf=1028,eu=1029,Uf=1030,nu=1031,iu=1033,Ta=33776,Aa=33777,Ra=33778,Ca=33779,El=35840,Tl=35841,Al=35842,Rl=35843,su=36196,Cl=37492,Pl=37496,Ll=37808,Il=37809,Dl=37810,Nl=37811,Ul=37812,Ol=37813,zl=37814,Fl=37815,kl=37816,Bl=37817,Hl=37818,Vl=37819,Gl=37820,Wl=37821,Pa=36492,Xl=36494,ql=36495,Of=36283,Yl=36284,$l=36285,Zl=36286;var wo=2300,Eo=2301,La=2302,Kl=2400,Jl=2401,jl=2402;var ru=3e3,ns=3001,zf=3200,Gc=3201,ou=0,Ff=1,kn="",tn="srgb",Kn="srgb-linear",Wc="display-p3",$o="display-p3-linear",To="linear",Le="srgb",Ao="rec709",Ro="p3";var ws=7680;var Ql=519,kf=512,Bf=513,Hf=514,au=515,Vf=516,Gf=517,Wf=518,Xf=519,th=35044,hs=35048;var eh="300 es",lc=1035,Mi=2e3,Co=2001,ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nh=1234567,_r=Math.PI/180,wr=180/Math.PI;function rr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Qe(i,t,e){return Math.max(t,Math.min(e,i))}function Xc(i,t){return(i%t+t)%t}function qf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Yf(i,t,e){return i!==t?(e-i)/(t-i):0}function yr(i,t,e){return(1-e)*i+e*t}function $f(i,t,e,n){return yr(i,t,1-Math.exp(-e*n))}function Zf(i,t=1){return t-Math.abs(Xc(i,t*2)-t)}function Kf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Jf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function jf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Qf(i,t){return i+Math.random()*(t-i)}function td(i){return i*(.5-Math.random())}function ed(i){i!==void 0&&(nh=i);let t=nh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nd(i){return i*_r}function id(i){return i*wr}function hc(i){return(i&i-1)===0&&i!==0}function sd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Po(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function rd(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*_,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*_,a*l);break;case"ZYZ":i.set(c*_,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var cu={DEG2RAD:_r,RAD2DEG:wr,generateUUID:rr,clamp:Qe,euclideanModulo:Xc,mapLinear:qf,inverseLerp:Yf,lerp:yr,damp:$f,pingpong:Zf,smoothstep:Kf,smootherstep:Jf,randInt:jf,randFloat:Qf,randFloatSpread:td,seededRandom:ed,degToRad:nd,radToDeg:id,isPowerOfTwo:hc,ceilPowerOfTwo:sd,floorPowerOfTwo:Po,setQuaternionFromProperEuler:rd,normalize:pn,denormalize:Hs},Kt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},de=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],_=n[8],x=s[0],m=s[3],d=s[6],y=s[1],g=s[4],v=s[7],b=s[2],M=s[5],E=s[8];return r[0]=o*x+a*y+c*b,r[3]=o*m+a*g+c*M,r[6]=o*d+a*v+c*E,r[1]=l*x+h*y+u*b,r[4]=l*m+h*g+u*M,r[7]=l*d+h*v+u*E,r[2]=f*x+p*y+_*b,r[5]=f*m+p*g+_*M,r[8]=f*d+p*v+_*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,_=e*u+n*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ia.makeScale(t,e)),this}rotate(t){return this.premultiply(Ia.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ia.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ia=new de;function lu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function od(){let i=Lo("canvas");return i.style.display="block",i}var ih={};function br(i){i in ih||(ih[i]=!0,console.warn(i))}var sh=new de().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),rh=new de().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Kr={[Kn]:{transfer:To,primaries:Ao,toReference:i=>i,fromReference:i=>i},[tn]:{transfer:Le,primaries:Ao,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[$o]:{transfer:To,primaries:Ro,toReference:i=>i.applyMatrix3(rh),fromReference:i=>i.applyMatrix3(sh)},[Wc]:{transfer:Le,primaries:Ro,toReference:i=>i.convertSRGBToLinear().applyMatrix3(rh),fromReference:i=>i.applyMatrix3(sh).convertLinearToSRGB()}},ad=new Set([Kn,$o]),ge={enabled:!0,_workingColorSpace:Kn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!ad.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Kr[t].toReference,s=Kr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Kr[i].primaries},getTransfer:function(i){return i===kn?To:Kr[i].transfer}};function qs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Da(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Es,Io=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Es===void 0&&(Es=Lo("canvas")),Es.width=t.width,Es.height=t.height;let n=Es.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qs(e[n]/255)*255):e[n]=qs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cd=0,Do=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=rr(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Na(s[o].image)):r.push(Na(s[o]))}else r=Na(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Na(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Io.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ld=0,Bn=class i extends ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=$n,s=$n,r=xn,o=Sr,a=Zn,c=zi,l=i.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=rr(),this.name="",this.source=new Do(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ns?tn:kn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ac:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ac:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===tn?ns:ru}set encoding(t){br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ns?tn:kn}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Jh;Bn.DEFAULT_ANISOTROPY=1;var We=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],_=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(_+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let g=(l+1)/2,v=(p+1)/2,b=(d+1)/2,M=(h+f)/4,E=(u+x)/4,B=(_+m)/4;return g>v&&g>b?g<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(g),s=M/n,r=E/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=B/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=E/r,s=B/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-_)*(m-_)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+p+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uc=class extends ri{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(br("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ns?tn:kn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Bn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Do(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends uc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},No=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fc=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _n=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],_=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=_,t[e+3]=x;return}if(u!==x||c!==f||l!==p||h!==_){let m=1-a,d=c*f+l*p+h*_+u*x,y=d>=0?1:-1,g=1-d*d;if(g>Number.EPSILON){let b=Math.sqrt(g),M=Math.atan2(b,d*y);m=Math.sin(m*M)/b,a=Math.sin(a*M)/b}let v=a*y;if(c=c*m+f*v,l=l*m+p*v,h=h*m+_*v,u=u*m+x*v,m===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],_=r[o+3];return t[e]=a*_+h*u+c*p-l*f,t[e+1]=c*_+h*f+l*u-a*p,t[e+2]=l*_+h*p+a*f-c*u,t[e+3]=h*_-a*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),p=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*_,this._y=l*p*u-f*h*_,this._z=l*h*_+f*p*u,this._w=l*h*u-f*p*_;break;case"YXZ":this._x=f*h*u+l*p*_,this._y=l*p*u-f*h*_,this._z=l*h*_-f*p*u,this._w=l*h*u+f*p*_;break;case"ZXY":this._x=f*h*u-l*p*_,this._y=l*p*u+f*h*_,this._z=l*h*_+f*p*u,this._w=l*h*u-f*p*_;break;case"ZYX":this._x=f*h*u-l*p*_,this._y=l*p*u+f*h*_,this._z=l*h*_-f*p*u,this._w=l*h*u+f*p*_;break;case"YZX":this._x=f*h*u+l*p*_,this._y=l*p*u+f*h*_,this._z=l*h*_-f*p*u,this._w=l*h*u-f*p*_;break;case"XZY":this._x=f*h*u-l*p*_,this._y=l*p*u-f*h*_,this._z=l*h*_+f*p*u,this._w=l*h*u+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ua.copy(this).projectOnVector(t),this.sub(Ua)}reflect(t){return this.sub(Ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ua=new X,oh=new _n,Jn=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jr.copy(n.boundingBox)),Jr.applyMatrix4(t.matrixWorld),this.union(Jr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(dr),jr.subVectors(this.max,dr),Ts.subVectors(t.a,dr),As.subVectors(t.b,dr),Rs.subVectors(t.c,dr),Ci.subVectors(As,Ts),Pi.subVectors(Rs,As),$i.subVectors(Ts,Rs);let e=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-$i.z,$i.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,$i.z,0,-$i.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-$i.y,$i.x,0];return!Oa(e,Ts,As,Rs,jr)||(e=[1,0,0,0,1,0,0,0,1],!Oa(e,Ts,As,Rs,jr))?!1:(Qr.crossVectors(Ci,Pi),e=[Qr.x,Qr.y,Qr.z],Oa(e,Ts,As,Rs,jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},mi=[new X,new X,new X,new X,new X,new X,new X,new X],Xn=new X,Jr=new Jn,Ts=new X,As=new X,Rs=new X,Ci=new X,Pi=new X,$i=new X,dr=new X,jr=new X,Qr=new X,Zi=new X;function Oa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zi.fromArray(i,r);let a=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),c=t.dot(Zi),l=e.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var hd=new Jn,pr=new X,za=new X,oi=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(pr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(za.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(za)),this.expandByPoint(pr.copy(t.center).sub(za))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},gi=new X,Fa=new X,to=new X,Li=new X,ka=new X,eo=new X,Ba=new X,os=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fa.copy(t).add(e).multiplyScalar(.5),to.copy(e).sub(t).normalize(),Li.copy(this.origin).sub(Fa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(to),a=Li.dot(this.direction),c=-Li.dot(to),l=Li.lengthSq(),h=Math.abs(1-o*o),u,f,p,_;if(h>0)if(u=o*c-a,f=o*a-c,_=r*h,u>=0)if(f>=-_)if(f<=_){let x=1/h;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-_?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=_?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fa).addScaledVector(to,f),p}intersectSphere(t,e){gi.subVectors(t.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,s,r){ka.subVectors(e,t),eo.subVectors(n,t),Ba.crossVectors(ka,eo);let o=this.direction.dot(Ba),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,t);let c=a*this.direction.dot(eo.crossVectors(Li,eo));if(c<0)return null;let l=a*this.direction.dot(ka.cross(Li));if(l<0||c+l>o)return null;let h=-a*Li.dot(Ba);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,p,_,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,p,_,x,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,p,_,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=_,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),o=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,_=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+_*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=_+p*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,p=c*u,_=l*h,x=l*u;e[0]=f+x*a,e[4]=_*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-_,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,p=c*u,_=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=_+p*a,e[1]=p+_*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,p=o*u,_=a*h,x=a*u;e[0]=c*h,e[4]=_*l-p,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=p*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*l,_=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=_*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+_,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,p=o*l,_=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=p*u-_,e[2]=_*u-p,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ud,t,fd)}lookAt(t,e,n){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ii.crossVectors(n,Rn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ii.crossVectors(n,Rn)),Ii.normalize(),no.crossVectors(Rn,Ii),s[0]=Ii.x,s[4]=no.x,s[8]=Rn.x,s[1]=Ii.y,s[5]=no.y,s[9]=Rn.y,s[2]=Ii.z,s[6]=no.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],_=n[2],x=n[6],m=n[10],d=n[14],y=n[3],g=n[7],v=n[11],b=n[15],M=s[0],E=s[4],B=s[8],S=s[12],T=s[1],z=s[5],q=s[9],k=s[13],U=s[2],K=s[6],P=s[10],Z=s[14],Y=s[3],W=s[7],nt=s[11],ht=s[15];return r[0]=o*M+a*T+c*U+l*Y,r[4]=o*E+a*z+c*K+l*W,r[8]=o*B+a*q+c*P+l*nt,r[12]=o*S+a*k+c*Z+l*ht,r[1]=h*M+u*T+f*U+p*Y,r[5]=h*E+u*z+f*K+p*W,r[9]=h*B+u*q+f*P+p*nt,r[13]=h*S+u*k+f*Z+p*ht,r[2]=_*M+x*T+m*U+d*Y,r[6]=_*E+x*z+m*K+d*W,r[10]=_*B+x*q+m*P+d*nt,r[14]=_*S+x*k+m*Z+d*ht,r[3]=y*M+g*T+v*U+b*Y,r[7]=y*E+g*z+v*K+b*W,r[11]=y*B+g*q+v*P+b*nt,r[15]=y*S+g*k+v*Z+b*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],_=t[3],x=t[7],m=t[11],d=t[15];return _*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*p-n*c*p)+x*(+e*c*p-e*l*f+r*o*f-s*o*p+s*l*h-r*c*h)+m*(+e*l*u-e*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+d*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],_=t[12],x=t[13],m=t[14],d=t[15],y=u*m*l-x*f*l+x*c*p-a*m*p-u*c*d+a*f*d,g=_*f*l-h*m*l-_*c*p+o*m*p+h*c*d-o*f*d,v=h*x*l-_*u*l+_*a*p-o*x*p-h*a*d+o*u*d,b=_*u*c-h*x*c-_*a*f+o*x*f+h*a*m-o*u*m,M=e*y+n*g+s*v+r*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/M;return t[0]=y*E,t[1]=(x*f*r-u*m*r-x*s*p+n*m*p+u*s*d-n*f*d)*E,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*d+n*c*d)*E,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*p-n*c*p)*E,t[4]=g*E,t[5]=(h*m*r-_*f*r+_*s*p-e*m*p-h*s*d+e*f*d)*E,t[6]=(_*c*r-o*m*r-_*s*l+e*m*l+o*s*d-e*c*d)*E,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*p+e*c*p)*E,t[8]=v*E,t[9]=(_*u*r-h*x*r-_*n*p+e*x*p+h*n*d-e*u*d)*E,t[10]=(o*x*r-_*a*r+_*n*l-e*x*l-o*n*d+e*a*d)*E,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*p-e*a*p)*E,t[12]=b*E,t[13]=(h*x*s-_*u*s+_*n*f-e*x*f-h*n*m+e*u*m)*E,t[14]=(_*a*s-o*x*s-_*n*c+e*x*c+o*n*m-e*a*m)*E,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,_=r*u,x=o*h,m=o*u,d=a*u,y=c*l,g=c*h,v=c*u,b=n.x,M=n.y,E=n.z;return s[0]=(1-(x+d))*b,s[1]=(p+v)*b,s[2]=(_-g)*b,s[3]=0,s[4]=(p-v)*M,s[5]=(1-(f+d))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(_+g)*E,s[9]=(m-y)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Cs.set(s[0],s[1],s[2]).length(),o=Cs.set(s[4],s[5],s[6]).length(),a=Cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],qn.copy(this);let l=1/r,h=1/o,u=1/a;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,e.setFromRotationMatrix(qn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Mi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(a===Mi)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Co)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Mi){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,p=(n+s)*h,_,x;if(a===Mi)_=(o+r)*u,x=-2*u;else if(a===Co)_=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Cs=new X,qn=new Me,ud=new X(0,0,0),fd=new X(1,1,1),Ii=new X,no=new X,Rn=new X,ah=new Me,ch=new _n,Js=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ah.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ah,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ch.setFromEuler(this),this.setFromQuaternion(ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Js.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dd=0,lh=new X,Ps=new _n,xi=new Me,io=new X,mr=new X,pd=new X,md=new _n,hh=new X(1,0,0),uh=new X(0,1,0),fh=new X(0,0,1),gd={type:"added"},xd={type:"removed"},yn=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Js,n=new _n,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new de}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(hh,t)}rotateY(t){return this.rotateOnAxis(uh,t)}rotateZ(t){return this.rotateOnAxis(fh,t)}translateOnAxis(t,e){return lh.copy(t).applyQuaternion(this.quaternion),this.position.add(lh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hh,t)}translateY(t){return this.translateOnAxis(uh,t)}translateZ(t){return this.translateOnAxis(fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?io.copy(t):io.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(mr,io,this.up):xi.lookAt(io,mr,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(xi),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(gd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xd)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,pd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};yn.DEFAULT_UP=new X(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new X,vi=new X,Ha=new X,_i=new X,Ls=new X,Is=new X,dh=new X,Va=new X,Ga=new X,Wa=new X,so=!1,Vs=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yn.subVectors(t,e),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yn.subVectors(s,e),vi.subVectors(n,e),Ha.subVectors(t,e);let o=Yn.dot(Yn),a=Yn.dot(vi),c=Yn.dot(Ha),l=vi.dot(vi),h=vi.dot(Ha),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-a*h)*f,_=(o*h-a*c)*f;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getUV(t,e,n,s,r,o,a,c){return so===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),so=!0),this.getInterpolation(t,e,n,s,r,o,a,c)}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_i.x),c.addScaledVector(o,_i.y),c.addScaledVector(a,_i.z),c)}static isFrontFacing(t,e,n,s){return Yn.subVectors(n,e),vi.subVectors(t,e),Yn.cross(vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Yn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return so===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),so=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ls.subVectors(s,n),Is.subVectors(r,n),Va.subVectors(t,n);let c=Ls.dot(Va),l=Is.dot(Va);if(c<=0&&l<=0)return e.copy(n);Ga.subVectors(t,s);let h=Ls.dot(Ga),u=Is.dot(Ga);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ls,o);Wa.subVectors(t,r);let p=Ls.dot(Wa),_=Is.dot(Wa);if(_>=0&&p<=_)return e.copy(r);let x=p*l-c*_;if(x<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(Is,a);let m=h*_-p*u;if(m<=0&&u-h>=0&&p-_>=0)return dh.subVectors(r,s),a=(u-h)/(u-h+(p-_)),e.copy(s).addScaledVector(dh,a);let d=1/(m+x+f);return o=x*d,a=f*d,e.copy(n).addScaledVector(Ls,o).addScaledVector(Is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},ro={h:0,s:0,l:0};function Xa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=Xc(t,1),e=Qe(e,0,1),n=Qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Xa(o,r,t+1/3),this.g=Xa(o,r,t),this.b=Xa(o,r,t-1/3)}return ge.toWorkingColorSpace(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let n=hu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}copyLinearToSRGB(t){return this.r=Da(t.r),this.g=Da(t.g),this.b=Da(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return ge.fromWorkingColorSpace(an.copy(this),t),Math.round(Qe(an.r*255,0,255))*65536+Math.round(Qe(an.g*255,0,255))*256+Math.round(Qe(an.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.fromWorkingColorSpace(an.copy(this),e);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.fromWorkingColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=tn){ge.fromWorkingColorSpace(an.copy(this),t);let e=an.r,n=an.g,s=an.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(ro);let n=yr(Di.h,ro.h,e),s=yr(Di.s,ro.s,e),r=yr(Di.l,ro.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Zt;Zt.NAMES=hu;var vd=0,Fi=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=Xs,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=is,this.blendDst=ss,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=So,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==is&&(n.blendSrc=this.blendSrc),this.blendDst!==ss&&(n.blendDst=this.blendDst),this.blendEquation!==bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==So&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},js=class extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ye=new X,oo=new Kt,He=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=th,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oo.fromBufferAttribute(this,e),oo.applyMatrix3(t),this.setXY(e,oo.x,oo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hs(e,this.array)),e}setX(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hs(e,this.array)),e}setY(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hs(e,this.array)),e}setW(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array),s=pn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array),s=pn(s,this.array),r=pn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==th&&(t.usage=this.usage),t}};var Uo=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Oo=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xe=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}};var _d=0,Fn=new Me,qa=new yn,Ds=new X,Cn=new Jn,gr=new Jn,je=new X,ln=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lu(t)?Oo:Uo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return qa.lookAt(t),qa.updateMatrix(),this.applyMatrix4(qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Xe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(Cn.min,gr.min),Cn.expandByPoint(je),je.addVectors(Cn.max,gr.max),Cn.expandByPoint(je)):(Cn.expandByPoint(gr.min),Cn.expandByPoint(gr.max))}Cn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)je.fromBufferAttribute(a,l),c&&(Ds.fromBufferAttribute(t,l),je.add(Ds)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let T=0;T<a;T++)l[T]=new X,h[T]=new X;let u=new X,f=new X,p=new X,_=new Kt,x=new Kt,m=new Kt,d=new X,y=new X;function g(T,z,q){u.fromArray(s,T*3),f.fromArray(s,z*3),p.fromArray(s,q*3),_.fromArray(o,T*2),x.fromArray(o,z*2),m.fromArray(o,q*2),f.sub(u),p.sub(u),x.sub(_),m.sub(_);let k=1/(x.x*m.y-m.x*x.y);isFinite(k)&&(d.copy(f).multiplyScalar(m.y).addScaledVector(p,-x.y).multiplyScalar(k),y.copy(p).multiplyScalar(x.x).addScaledVector(f,-m.x).multiplyScalar(k),l[T].add(d),l[z].add(d),l[q].add(d),h[T].add(y),h[z].add(y),h[q].add(y))}let v=this.groups;v.length===0&&(v=[{start:0,count:n.length}]);for(let T=0,z=v.length;T<z;++T){let q=v[T],k=q.start,U=q.count;for(let K=k,P=k+U;K<P;K+=3)g(n[K+0],n[K+1],n[K+2])}let b=new X,M=new X,E=new X,B=new X;function S(T){E.fromArray(r,T*3),B.copy(E);let z=l[T];b.copy(z),b.sub(E.multiplyScalar(E.dot(z))).normalize(),M.crossVectors(B,z);let k=M.dot(h[T])<0?-1:1;c[T*4]=b.x,c[T*4+1]=b.y,c[T*4+2]=b.z,c[T*4+3]=k}for(let T=0,z=v.length;T<z;++T){let q=v[T],k=q.start,U=q.count;for(let K=k,P=k+U;K<P;K+=3)S(n[K+0]),S(n[K+1]),S(n[K+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new X,r=new X,o=new X,a=new X,c=new X,l=new X,h=new X,u=new X;if(t)for(let f=0,p=t.count;f<p;f+=3){let _=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),p=0,_=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let d=0;d<h;d++)f[_++]=l[p++]}return new He(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ph=new Me,Ki=new os,ao=new oi,mh=new X,Ns=new X,Us=new X,Os=new X,Ya=new X,co=new X,lo=new Kt,ho=new Kt,uo=new Kt,gh=new X,xh=new X,vh=new X,fo=new X,po=new X,xe=class extends yn{constructor(t=new ln,e=new js){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){co.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Ya.fromBufferAttribute(u,t),o?co.addScaledVector(Ya,h):co.addScaledVector(Ya.sub(e),h))}e.add(co)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(ao.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(ao,mh)===null||Ki.origin.distanceToSquared(mh)>(t.far-t.near)**2))&&(ph.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(ph),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=f.length;_<x;_++){let m=f[_],d=o[m.materialIndex],y=Math.max(m.start,p.start),g=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,b=g;v<b;v+=3){let M=a.getX(v),E=a.getX(v+1),B=a.getX(v+2);s=mo(this,d,t,n,l,h,u,M,E,B),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=_,d=x;m<d;m+=3){let y=a.getX(m),g=a.getX(m+1),v=a.getX(m+2);s=mo(this,o,t,n,l,h,u,y,g,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,x=f.length;_<x;_++){let m=f[_],d=o[m.materialIndex],y=Math.max(m.start,p.start),g=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,b=g;v<b;v+=3){let M=v,E=v+1,B=v+2;s=mo(this,d,t,n,l,h,u,M,E,B),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=_,d=x;m<d;m+=3){let y=m,g=m+1,v=m+2;s=mo(this,o,t,n,l,h,u,y,g,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function yd(i,t,e,n,s,r,o,a){let c;if(t.side===cn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===si,a),c===null)return null;po.copy(a),po.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(po);return l<e.near||l>e.far?null:{distance:l,point:po.clone(),object:i}}function mo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ns),i.getVertexPosition(c,Us),i.getVertexPosition(l,Os);let h=yd(i,t,e,n,Ns,Us,Os,fo);if(h){s&&(lo.fromBufferAttribute(s,a),ho.fromBufferAttribute(s,c),uo.fromBufferAttribute(s,l),h.uv=Vs.getInterpolation(fo,Ns,Us,Os,lo,ho,uo,new Kt)),r&&(lo.fromBufferAttribute(r,a),ho.fromBufferAttribute(r,c),uo.fromBufferAttribute(r,l),h.uv1=Vs.getInterpolation(fo,Ns,Us,Os,lo,ho,uo,new Kt),h.uv2=h.uv1),o&&(gh.fromBufferAttribute(o,a),xh.fromBufferAttribute(o,c),vh.fromBufferAttribute(o,l),h.normal=Vs.getInterpolation(fo,Ns,Us,Os,gh,xh,vh,new X),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new X,materialIndex:0};Vs.getNormal(Ns,Us,Os,u.normal),h.face=u}return h}var Tr=class i extends ln{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,p=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(u,2));function _(x,m,d,y,g,v,b,M,E,B,S){let T=v/E,z=b/B,q=v/2,k=b/2,U=M/2,K=E+1,P=B+1,Z=0,Y=0,W=new X;for(let nt=0;nt<P;nt++){let ht=nt*z-k;for(let dt=0;dt<K;dt++){let J=dt*T-q;W[x]=J*y,W[m]=ht*g,W[d]=U,l.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[d]=M>0?1:-1,h.push(W.x,W.y,W.z),u.push(dt/E),u.push(1-nt/B),Z+=1}}for(let nt=0;nt<B;nt++)for(let ht=0;ht<E;ht++){let dt=f+ht+K*nt,J=f+ht+K*(nt+1),gt=f+(ht+1)+K*(nt+1),wt=f+(ht+1)+K*nt;c.push(dt,J,wt),c.push(J,gt,wt),Y+=6}a.addGroup(p,Y,S),p+=Y,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=Qs(i[e]);for(let s in n)t[s]=n[s]}return t}function bd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uu(i){return i.getRenderTarget()===null?i.outputColorSpace:ge.workingColorSpace}var Md={clone:Qs,merge:mn},Sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sd,this.fragmentShader=wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=bd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},tr=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vn=class extends tr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_r*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zs=-90,Fs=1,dc=class extends yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(zs,Fs,t,e);s.layers=this.layers,this.add(s);let r=new vn(zs,Fs,t,e);r.layers=this.layers,this.add(r);let o=new vn(zs,Fs,t,e);o.layers=this.layers,this.add(o);let a=new vn(zs,Fs,t,e);a.layers=this.layers,this.add(a);let c=new vn(zs,Fs,t,e);c.layers=this.layers,this.add(c);let l=new vn(zs,Fs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Co)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},zo=class extends Bn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:$s,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pc=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(br("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ns?tn:kn),this.texture=new zo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Tr(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Ui});r.uniforms.tEquirect.value=e;let o=new xe(s,r),a=e.minFilter;return e.minFilter===Sr&&(e.minFilter=xn),new dc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},$a=new X,Ed=new X,Td=new de,Pn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$a.subVectors(n,e).cross(Ed.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta($a),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Td.getNormalMatrix(t),s=this.coplanarPoint($a).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new oi,go=new X,Ar=class{constructor(t=new Pn,e=new Pn,n=new Pn,s=new Pn,r=new Pn,o=new Pn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],p=s[8],_=s[9],x=s[10],m=s[11],d=s[12],y=s[13],g=s[14],v=s[15];if(n[0].setComponents(c-r,f-l,m-p,v-d).normalize(),n[1].setComponents(c+r,f+l,m+p,v+d).normalize(),n[2].setComponents(c+o,f+h,m+_,v+y).normalize(),n[3].setComponents(c-o,f-h,m-_,v-y).normalize(),n[4].setComponents(c-a,f-u,m-x,v-g).normalize(),e===Mi)n[5].setComponents(c+a,f+u,m+x,v+g).normalize();else if(e===Co)n[5].setComponents(a,u,x,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(go.x=s.normal.x>0?t.max.x:t.min.x,go.y=s.normal.y>0?t.max.y:t.min.y,go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function fu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ad(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,f=l.usage,p=u.byteLength,_=i.createBuffer();i.bindBuffer(h,_),i.bufferData(h,u,f),l.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:_,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function r(l,h,u){let f=h.array,p=h._updateRange,_=h.updateRanges;if(i.bindBuffer(u,l),p.count===-1&&_.length===0&&i.bufferSubData(u,0,f),_.length!==0){for(let x=0,m=_.length;x<m;x++){let d=_[x];e?i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}p.count!==-1&&(e?i.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):i.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var ai=class i extends ln{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,p=[],_=[],x=[],m=[];for(let d=0;d<h;d++){let y=d*f-o;for(let g=0;g<l;g++){let v=g*u-r;_.push(v,-y,0),x.push(0,0,1),m.push(g/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<a;y++){let g=y+l*d,v=y+l*(d+1),b=y+1+l*(d+1),M=y+1+l*d;p.push(g,v,M),p.push(v,b,M)}this.setIndex(p),this.setAttribute("position",new Xe(_,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Rd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Pd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ld=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Id=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Dd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ud=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Od=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,zd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Fd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Hd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Vd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Jd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,jd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Qd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sp="gl_FragColor = linearToOutputTexel( gl_FragColor );",rp=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,op=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,up=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,gp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,bp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ap=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Rp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ip=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Np=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Fp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Gp=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Wp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Xp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Jp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,fm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ym=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,bm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Mm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Nm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Um=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Om=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Bm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Vm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,qm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ym=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,$m=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Zm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Km=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,jm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,t0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,e0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,n0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,i0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,s0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,r0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,o0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ue={alphahash_fragment:Rd,alphahash_pars_fragment:Cd,alphamap_fragment:Pd,alphamap_pars_fragment:Ld,alphatest_fragment:Id,alphatest_pars_fragment:Dd,aomap_fragment:Nd,aomap_pars_fragment:Ud,batching_pars_vertex:Od,batching_vertex:zd,begin_vertex:Fd,beginnormal_vertex:kd,bsdfs:Bd,iridescence_fragment:Hd,bumpmap_pars_fragment:Vd,clipping_planes_fragment:Gd,clipping_planes_pars_fragment:Wd,clipping_planes_pars_vertex:Xd,clipping_planes_vertex:qd,color_fragment:Yd,color_pars_fragment:$d,color_pars_vertex:Zd,color_vertex:Kd,common:Jd,cube_uv_reflection_fragment:jd,defaultnormal_vertex:Qd,displacementmap_pars_vertex:tp,displacementmap_vertex:ep,emissivemap_fragment:np,emissivemap_pars_fragment:ip,colorspace_fragment:sp,colorspace_pars_fragment:rp,envmap_fragment:op,envmap_common_pars_fragment:ap,envmap_pars_fragment:cp,envmap_pars_vertex:lp,envmap_physical_pars_fragment:bp,envmap_vertex:hp,fog_vertex:up,fog_pars_vertex:fp,fog_fragment:dp,fog_pars_fragment:pp,gradientmap_pars_fragment:mp,lightmap_fragment:gp,lightmap_pars_fragment:xp,lights_lambert_fragment:vp,lights_lambert_pars_fragment:_p,lights_pars_begin:yp,lights_toon_fragment:Mp,lights_toon_pars_fragment:Sp,lights_phong_fragment:wp,lights_phong_pars_fragment:Ep,lights_physical_fragment:Tp,lights_physical_pars_fragment:Ap,lights_fragment_begin:Rp,lights_fragment_maps:Cp,lights_fragment_end:Pp,logdepthbuf_fragment:Lp,logdepthbuf_pars_fragment:Ip,logdepthbuf_pars_vertex:Dp,logdepthbuf_vertex:Np,map_fragment:Up,map_pars_fragment:Op,map_particle_fragment:zp,map_particle_pars_fragment:Fp,metalnessmap_fragment:kp,metalnessmap_pars_fragment:Bp,morphcolor_vertex:Hp,morphnormal_vertex:Vp,morphtarget_pars_vertex:Gp,morphtarget_vertex:Wp,normal_fragment_begin:Xp,normal_fragment_maps:qp,normal_pars_fragment:Yp,normal_pars_vertex:$p,normal_vertex:Zp,normalmap_pars_fragment:Kp,clearcoat_normal_fragment_begin:Jp,clearcoat_normal_fragment_maps:jp,clearcoat_pars_fragment:Qp,iridescence_pars_fragment:tm,opaque_fragment:em,packing:nm,premultiplied_alpha_fragment:im,project_vertex:sm,dithering_fragment:rm,dithering_pars_fragment:om,roughnessmap_fragment:am,roughnessmap_pars_fragment:cm,shadowmap_pars_fragment:lm,shadowmap_pars_vertex:hm,shadowmap_vertex:um,shadowmask_pars_fragment:fm,skinbase_vertex:dm,skinning_pars_vertex:pm,skinning_vertex:mm,skinnormal_vertex:gm,specularmap_fragment:xm,specularmap_pars_fragment:vm,tonemapping_fragment:_m,tonemapping_pars_fragment:ym,transmission_fragment:bm,transmission_pars_fragment:Mm,uv_pars_fragment:Sm,uv_pars_vertex:wm,uv_vertex:Em,worldpos_vertex:Tm,background_vert:Am,background_frag:Rm,backgroundCube_vert:Cm,backgroundCube_frag:Pm,cube_vert:Lm,cube_frag:Im,depth_vert:Dm,depth_frag:Nm,distanceRGBA_vert:Um,distanceRGBA_frag:Om,equirect_vert:zm,equirect_frag:Fm,linedashed_vert:km,linedashed_frag:Bm,meshbasic_vert:Hm,meshbasic_frag:Vm,meshlambert_vert:Gm,meshlambert_frag:Wm,meshmatcap_vert:Xm,meshmatcap_frag:qm,meshnormal_vert:Ym,meshnormal_frag:$m,meshphong_vert:Zm,meshphong_frag:Km,meshphysical_vert:Jm,meshphysical_frag:jm,meshtoon_vert:Qm,meshtoon_frag:t0,points_vert:e0,points_frag:n0,shadow_vert:i0,shadow_frag:s0,sprite_vert:r0,sprite_frag:o0},Rt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},ni={basic:{uniforms:mn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:mn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:mn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:mn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:mn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:mn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:mn([Rt.points,Rt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:mn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:mn([Rt.common,Rt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:mn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:mn([Rt.sprite,Rt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:mn([Rt.common,Rt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:mn([Rt.lights,Rt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};ni.physical={uniforms:mn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var xo={r:0,b:0,g:0};function a0(i,t,e,n,s,r,o){let a=new Zt(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function _(m,d){let y=!1,g=d.isScene===!0?d.background:null;g&&g.isTexture&&(g=(d.backgroundBlurriness>0?e:t).get(g)),g===null?x(a,c):g&&g.isColor&&(x(g,1),y=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),g&&(g.isCubeTexture||g.mapping===Yo)?(h===void 0&&(h=new xe(new Tr(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:Qs(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=g,h.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=ge.getTransfer(g.colorSpace)!==Le,(u!==g||f!==g.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=g,f=g.version,p=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new xe(new ai(2,2),new Ue({name:"BackgroundMaterial",uniforms:Qs(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=ge.getTransfer(g.colorSpace)!==Le,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,f=g.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function x(m,d){m.getRGB(xo,uu(i)),n.buffers.color.setClear(xo.r,xo.g,xo.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(m,d=1){a.set(m),c=d,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,x(a,c)},render:_}}function c0(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function u(U,K,P,Z,Y){let W=!1;if(o){let nt=x(Z,P,K);l!==nt&&(l=nt,p(l.object)),W=d(U,Z,P,Y),W&&y(U,Z,P,Y)}else{let nt=K.wireframe===!0;(l.geometry!==Z.id||l.program!==P.id||l.wireframe!==nt)&&(l.geometry=Z.id,l.program=P.id,l.wireframe=nt,W=!0)}Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(W||h)&&(h=!1,B(U,K,P,Z),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(U){return n.isWebGL2?i.bindVertexArray(U):r.bindVertexArrayOES(U)}function _(U){return n.isWebGL2?i.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function x(U,K,P){let Z=P.wireframe===!0,Y=a[U.id];Y===void 0&&(Y={},a[U.id]=Y);let W=Y[K.id];W===void 0&&(W={},Y[K.id]=W);let nt=W[Z];return nt===void 0&&(nt=m(f()),W[Z]=nt),nt}function m(U){let K=[],P=[],Z=[];for(let Y=0;Y<s;Y++)K[Y]=0,P[Y]=0,Z[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:P,attributeDivisors:Z,object:U,attributes:{},index:null}}function d(U,K,P,Z){let Y=l.attributes,W=K.attributes,nt=0,ht=P.getAttributes();for(let dt in ht)if(ht[dt].location>=0){let gt=Y[dt],wt=W[dt];if(wt===void 0&&(dt==="instanceMatrix"&&U.instanceMatrix&&(wt=U.instanceMatrix),dt==="instanceColor"&&U.instanceColor&&(wt=U.instanceColor)),gt===void 0||gt.attribute!==wt||wt&&gt.data!==wt.data)return!0;nt++}return l.attributesNum!==nt||l.index!==Z}function y(U,K,P,Z){let Y={},W=K.attributes,nt=0,ht=P.getAttributes();for(let dt in ht)if(ht[dt].location>=0){let gt=W[dt];gt===void 0&&(dt==="instanceMatrix"&&U.instanceMatrix&&(gt=U.instanceMatrix),dt==="instanceColor"&&U.instanceColor&&(gt=U.instanceColor));let wt={};wt.attribute=gt,gt&&gt.data&&(wt.data=gt.data),Y[dt]=wt,nt++}l.attributes=Y,l.attributesNum=nt,l.index=Z}function g(){let U=l.newAttributes;for(let K=0,P=U.length;K<P;K++)U[K]=0}function v(U){b(U,0)}function b(U,K){let P=l.newAttributes,Z=l.enabledAttributes,Y=l.attributeDivisors;P[U]=1,Z[U]===0&&(i.enableVertexAttribArray(U),Z[U]=1),Y[U]!==K&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,K),Y[U]=K)}function M(){let U=l.newAttributes,K=l.enabledAttributes;for(let P=0,Z=K.length;P<Z;P++)K[P]!==U[P]&&(i.disableVertexAttribArray(P),K[P]=0)}function E(U,K,P,Z,Y,W,nt){nt===!0?i.vertexAttribIPointer(U,K,P,Y,W):i.vertexAttribPointer(U,K,P,Z,Y,W)}function B(U,K,P,Z){if(n.isWebGL2===!1&&(U.isInstancedMesh||Z.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;g();let Y=Z.attributes,W=P.getAttributes(),nt=K.defaultAttributeValues;for(let ht in W){let dt=W[ht];if(dt.location>=0){let J=Y[ht];if(J===void 0&&(ht==="instanceMatrix"&&U.instanceMatrix&&(J=U.instanceMatrix),ht==="instanceColor"&&U.instanceColor&&(J=U.instanceColor)),J!==void 0){let gt=J.normalized,wt=J.itemSize,Lt=e.get(J);if(Lt===void 0)continue;let It=Lt.buffer,Xt=Lt.type,Qt=Lt.bytesPerElement,Wt=n.isWebGL2===!0&&(Xt===i.INT||Xt===i.UNSIGNED_INT||J.gpuType===jh);if(J.isInterleavedBufferAttribute){let he=J.data,et=he.stride,Et=J.offset;if(he.isInstancedInterleavedBuffer){for(let Dt=0;Dt<dt.locationSize;Dt++)b(dt.location+Dt,he.meshPerAttribute);U.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Dt=0;Dt<dt.locationSize;Dt++)v(dt.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,It);for(let Dt=0;Dt<dt.locationSize;Dt++)E(dt.location+Dt,wt/dt.locationSize,Xt,gt,et*Qt,(Et+wt/dt.locationSize*Dt)*Qt,Wt)}else{if(J.isInstancedBufferAttribute){for(let he=0;he<dt.locationSize;he++)b(dt.location+he,J.meshPerAttribute);U.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let he=0;he<dt.locationSize;he++)v(dt.location+he);i.bindBuffer(i.ARRAY_BUFFER,It);for(let he=0;he<dt.locationSize;he++)E(dt.location+he,wt/dt.locationSize,Xt,gt,wt*Qt,wt/dt.locationSize*he*Qt,Wt)}}else if(nt!==void 0){let gt=nt[ht];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(dt.location,gt);break;case 3:i.vertexAttrib3fv(dt.location,gt);break;case 4:i.vertexAttrib4fv(dt.location,gt);break;default:i.vertexAttrib1fv(dt.location,gt)}}}}M()}function S(){q();for(let U in a){let K=a[U];for(let P in K){let Z=K[P];for(let Y in Z)_(Z[Y].object),delete Z[Y];delete K[P]}delete a[U]}}function T(U){if(a[U.id]===void 0)return;let K=a[U.id];for(let P in K){let Z=K[P];for(let Y in Z)_(Z[Y].object),delete Z[Y];delete K[P]}delete a[U.id]}function z(U){for(let K in a){let P=a[K];if(P[U.id]===void 0)continue;let Z=P[U.id];for(let Y in Z)_(Z[Y].object),delete Z[Y];delete P[U.id]}}function q(){k(),h=!0,l!==c&&(l=c,p(l.object))}function k(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:q,resetDefaultState:k,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:z,initAttributes:g,enableAttribute:v,disableUnusedAttributes:M}}function l0(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,f){if(f===0)return;let p,_;if(s)p=i,_="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[_](r,h,u,f),e.update(u,r,f)}function l(h,u,f){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<f;_++)this.render(h[_],u[_]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,f);let _=0;for(let x=0;x<f;x++)_+=u[x];e.update(_,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function h0(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),g=f>0,v=o||t.has("OES_texture_float"),b=g&&v,M=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:y,vertexTextures:g,floatFragmentTextures:v,floatVertexTextures:b,maxSamples:M}}function u0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Pn,a=new de,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let _=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,g=y*4,v=d.clippingState||null;c.value=v,v=h(_,f,g,p);for(let b=0;b!==g;++b)v[b]=e[b];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,_){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,_!==!0||m===null){let d=p+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let g=0,v=p;g!==x;++g,v+=4)o.copy(u[g]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function f0(i){let t=new WeakMap;function e(o,a){return a===rc?o.mapping=$s:a===oc&&(o.mapping=Zs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===rc||a===oc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new pc(c.height/2);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Fo=class extends tr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gs=4,_h=[.125,.215,.35,.446,.526,.582],Qi=20,Za=new Fo,yh=new Zt,Ka=null,Ja=0,ja=0,ji=(1+Math.sqrt(5))/2,ks=1/ji,bh=[new X(1,1,1),new X(-1,1,1),new X(1,1,-1),new X(-1,1,-1),new X(0,ji,ks),new X(0,ji,-ks),new X(ks,0,ji),new X(-ks,0,ji),new X(ji,ks,0),new X(-ji,ks,0)],er=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ka=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),ja=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ka,Ja,ja),t.scissorTest=!1,vo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$s||t.mapping===Zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ka=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),ja=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:rs,format:Zn,colorSpace:Kn,depthBuffer:!1},s=Mh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=d0(r)),this._blurMaterial=p0(r,t,e)}return s}_compileMaterial(t){let e=new xe(this._lodPlanes[0],t);this._renderer.compile(e,Za)}_sceneToCubeUV(t,e,n,s){let a=new vn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(yh),h.toneMapping=Oi,h.autoClear=!1;let p=new js({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),_=new xe(new Tr,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(yh),x=!0);for(let d=0;d<6;d++){let y=d%3;y===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):y===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let g=this._cubeSize;vo(s,y*g,d>2?g:0,g,g),h.setRenderTarget(s),x&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===$s||t.mapping===Zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;vo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Za)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=bh[(s-1)%bh.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new xe(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Qi-1),x=r/_,m=isFinite(r)?1+Math.floor(h*x):Qi;m>Qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qi}`);let d=[],y=0;for(let E=0;E<Qi;++E){let B=E/x,S=Math.exp(-B*B/2);d.push(S),E===0?y+=S:E<m&&(y+=2*S)}for(let E=0;E<d.length;E++)d[E]=d[E]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:g}=this;f.dTheta.value=_,f.mipInt.value=g-n;let v=this._sizeLods[s],b=3*v*(s>g-Gs?s-g+Gs:0),M=4*(this._cubeSize-v);vo(e,b,M,3*v,2*v),c.setRenderTarget(e),c.render(u,Za)}};function d0(i){let t=[],e=[],n=[],s=i,r=i-Gs+1+_h.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Gs?c=_h[o-i+Gs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,_=6,x=3,m=2,d=1,y=new Float32Array(x*_*p),g=new Float32Array(m*_*p),v=new Float32Array(d*_*p);for(let M=0;M<p;M++){let E=M%3*2/3-1,B=M>2?0:-1,S=[E,B,0,E+2/3,B,0,E+2/3,B+1,0,E,B,0,E+2/3,B+1,0,E,B+1,0];y.set(S,x*_*M),g.set(f,m*_*M);let T=[M,M,M,M,M,M];v.set(T,d*_*M)}let b=new ln;b.setAttribute("position",new He(y,x)),b.setAttribute("uv",new He(g,m)),b.setAttribute("faceIndex",new He(v,d)),t.push(b),s>Gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mh(i,t,e){let n=new Mn(i,t,e);return n.texture.mapping=Yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function p0(i,t,e){let n=new Float32Array(Qi),s=new X(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Sh(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function wh(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function qc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function m0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===rc||c===oc,h=c===$s||c===Zs;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new er(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new er(i));let f=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function g0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function x0(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let _ in f.attributes)t.remove(f.attributes[_]);for(let _ in f.morphAttributes){let x=f.morphAttributes[_];for(let m=0,d=x.length;m<d;m++)t.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let _ in f)t.update(f[_],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let _ in p){let x=p[_];for(let m=0,d=x.length;m<d;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(u){let f=[],p=u.index,_=u.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let g=0,v=y.length;g<v;g+=3){let b=y[g+0],M=y[g+1],E=y[g+2];f.push(b,M,M,E,E,b)}}else if(_!==void 0){let y=_.array;x=_.version;for(let g=0,v=y.length/3-1;g<v;g+=3){let b=g+0,M=g+1,E=g+2;f.push(b,M,M,E,E,b)}}else return;let m=new(lu(f)?Oo:Uo)(f,1);m.version=x;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function v0(i,t,e,n){let s=n.isWebGL2,r;function o(p){r=p}let a,c;function l(p){a=p.type,c=p.bytesPerElement}function h(p,_){i.drawElements(r,_,a,p*c),e.update(_,r,1)}function u(p,_,x){if(x===0)return;let m,d;if(s)m=i,d="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](r,_,a,p*c,x),e.update(_,r,x)}function f(p,_,x){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<x;d++)this.render(p[d]/c,_[d]);else{m.multiDrawElementsWEBGL(r,_,0,a,p,0,x);let d=0;for(let y=0;y<x;y++)d+=_[y];e.update(d,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function _0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function y0(i,t){return i[0]-t[0]}function b0(i,t){return Math.abs(t[1])-Math.abs(i[1])}function M0(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new We,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let f=l.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=p!==void 0?p.length:0,x=r.get(h);if(x===void 0||x.count!==_){let U=function(){q.dispose(),r.delete(h),h.removeEventListener("dispose",U)};x!==void 0&&x.texture.dispose();let y=h.morphAttributes.position!==void 0,g=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,b=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],B=0;y===!0&&(B=1),g===!0&&(B=2),v===!0&&(B=3);let S=h.attributes.position.count*B,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let z=new Float32Array(S*T*4*_),q=new No(z,S,T,_);q.type=Ni,q.needsUpdate=!0;let k=B*4;for(let K=0;K<_;K++){let P=b[K],Z=M[K],Y=E[K],W=S*T*4*K;for(let nt=0;nt<P.count;nt++){let ht=nt*k;y===!0&&(o.fromBufferAttribute(P,nt),z[W+ht+0]=o.x,z[W+ht+1]=o.y,z[W+ht+2]=o.z,z[W+ht+3]=0),g===!0&&(o.fromBufferAttribute(Z,nt),z[W+ht+4]=o.x,z[W+ht+5]=o.y,z[W+ht+6]=o.z,z[W+ht+7]=0),v===!0&&(o.fromBufferAttribute(Y,nt),z[W+ht+8]=o.x,z[W+ht+9]=o.y,z[W+ht+10]=o.z,z[W+ht+11]=Y.itemSize===4?o.w:1)}}x={count:_,texture:q,size:new Kt(S,T)},r.set(h,x),h.addEventListener("dispose",U)}let m=0;for(let y=0;y<f.length;y++)m+=f[y];let d=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",d),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let p=f===void 0?0:f.length,_=n[h.id];if(_===void 0||_.length!==p){_=[];for(let g=0;g<p;g++)_[g]=[g,0];n[h.id]=_}for(let g=0;g<p;g++){let v=_[g];v[0]=g,v[1]=f[g]}_.sort(b0);for(let g=0;g<8;g++)g<p&&_[g][1]?(a[g][0]=_[g][0],a[g][1]=_[g][1]):(a[g][0]=Number.MAX_SAFE_INTEGER,a[g][1]=0);a.sort(y0);let x=h.morphAttributes.position,m=h.morphAttributes.normal,d=0;for(let g=0;g<8;g++){let v=a[g],b=v[0],M=v[1];b!==Number.MAX_SAFE_INTEGER&&M?(x&&h.getAttribute("morphTarget"+g)!==x[b]&&h.setAttribute("morphTarget"+g,x[b]),m&&h.getAttribute("morphNormal"+g)!==m[b]&&h.setAttribute("morphNormal"+g,m[b]),s[g]=M,d+=M):(x&&h.hasAttribute("morphTarget"+g)===!0&&h.deleteAttribute("morphTarget"+g),m&&h.hasAttribute("morphNormal"+g)===!0&&h.deleteAttribute("morphNormal"+g),s[g]=0)}let y=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(i,"morphTargetBaseInfluence",y),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function S0(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var nr=class extends Bn{constructor(t,e,n,s,r,o,a,c,l,h){if(h=h!==void 0?h:es,h!==es&&h!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===es&&(n=ii),n===void 0&&h===Ks&&(n=ts),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:gn,this.minFilter=c!==void 0?c:gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},du=new Bn,pu=new nr(1,1);pu.compareFunction=au;var mu=new No,gu=new fc,xu=new zo,Eh=[],Th=[],Ah=new Float32Array(16),Rh=new Float32Array(9),Ch=new Float32Array(4);function or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Eh[s];if(r===void 0&&(r=new Float32Array(s),Eh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zo(i,t){let e=Th[t];e===void 0&&(e=new Int32Array(t),Th[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function w0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function E0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function T0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function A0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function R0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,n))return;Ch.set(n),i.uniformMatrix2fv(this.addr,!1,Ch),Ke(e,n)}}function C0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,n))return;Rh.set(n),i.uniformMatrix3fv(this.addr,!1,Rh),Ke(e,n)}}function P0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,n))return;Ah.set(n),i.uniformMatrix4fv(this.addr,!1,Ah),Ke(e,n)}}function L0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function I0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function D0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function N0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function U0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function O0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function F0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function k0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?pu:du;e.setTexture2D(t||r,s)}function B0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gu,s)}function H0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||xu,s)}function V0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mu,s)}function G0(i){switch(i){case 5126:return w0;case 35664:return E0;case 35665:return T0;case 35666:return A0;case 35674:return R0;case 35675:return C0;case 35676:return P0;case 5124:case 35670:return L0;case 35667:case 35671:return I0;case 35668:case 35672:return D0;case 35669:case 35673:return N0;case 5125:return U0;case 36294:return O0;case 36295:return z0;case 36296:return F0;case 35678:case 36198:case 36298:case 36306:case 35682:return k0;case 35679:case 36299:case 36307:return B0;case 35680:case 36300:case 36308:case 36293:return H0;case 36289:case 36303:case 36311:case 36292:return V0}}function W0(i,t){i.uniform1fv(this.addr,t)}function X0(i,t){let e=or(t,this.size,2);i.uniform2fv(this.addr,e)}function q0(i,t){let e=or(t,this.size,3);i.uniform3fv(this.addr,e)}function Y0(i,t){let e=or(t,this.size,4);i.uniform4fv(this.addr,e)}function $0(i,t){let e=or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Z0(i,t){let e=or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function K0(i,t){let e=or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function J0(i,t){i.uniform1iv(this.addr,t)}function j0(i,t){i.uniform2iv(this.addr,t)}function Q0(i,t){i.uniform3iv(this.addr,t)}function tg(i,t){i.uniform4iv(this.addr,t)}function eg(i,t){i.uniform1uiv(this.addr,t)}function ng(i,t){i.uniform2uiv(this.addr,t)}function ig(i,t){i.uniform3uiv(this.addr,t)}function sg(i,t){i.uniform4uiv(this.addr,t)}function rg(i,t,e){let n=this.cache,s=t.length,r=Zo(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||du,r[o])}function og(i,t,e){let n=this.cache,s=t.length,r=Zo(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gu,r[o])}function ag(i,t,e){let n=this.cache,s=t.length,r=Zo(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||xu,r[o])}function cg(i,t,e){let n=this.cache,s=t.length,r=Zo(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||mu,r[o])}function lg(i){switch(i){case 5126:return W0;case 35664:return X0;case 35665:return q0;case 35666:return Y0;case 35674:return $0;case 35675:return Z0;case 35676:return K0;case 5124:case 35670:return J0;case 35667:case 35671:return j0;case 35668:case 35672:return Q0;case 35669:case 35673:return tg;case 5125:return eg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return cg}}var mc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=G0(e.type)}},gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lg(e.type)}},xc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Qa=/(\w+)(\])?(\[|\.)?/g;function Ph(i,t){i.seq.push(t),i.map[t.id]=t}function hg(i,t,e){let n=i.name,s=n.length;for(Qa.lastIndex=0;;){let r=Qa.exec(n),o=Qa.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ph(e,l===void 0?new mc(a,i,t):new gc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new xc(a),Ph(e,u)),e=u}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);hg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Lh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ug=37297,fg=0;function dg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function pg(i){let t=ge.getPrimaries(ge.workingColorSpace),e=ge.getPrimaries(i),n;switch(t===e?n="":t===Ro&&e===Ao?n="LinearDisplayP3ToLinearSRGB":t===Ao&&e===Ro&&(n="LinearSRGBToLinearDisplayP3"),i){case Kn:case $o:return[n,"LinearTransferOETF"];case tn:case Wc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Ih(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+dg(i.getShaderSource(t),o)}else return s}function mg(i,t){let e=pg(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function gg(i,t){let e;switch(t){case Mf:e="Linear";break;case Sf:e="Reinhard";break;case wf:e="OptimizedCineon";break;case Ef:e="ACESFilmic";break;case Af:e="AgX";break;case Tf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function xg(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ws).join(`
`)}function vg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ws).join(`
`)}function _g(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ws(i){return i!==""}function Dh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function vc(i){return i.replace(bg,Sg)}var Mg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Sg(i,t){let e=ue[t];if(e===void 0){let n=Mg.get(t);if(n!==void 0)e=ue[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return vc(e)}var wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uh(i){return i.replace(wg,Eg)}function Eg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oh(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Tg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===qo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ju?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ag(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $s:case Zs:t="ENVMAP_TYPE_CUBE";break;case Yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Rg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Zs&&(t="ENVMAP_MODE_REFRACTION"),t}function Cg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Kh:t="ENVMAP_BLENDING_MULTIPLY";break;case yf:t="ENVMAP_BLENDING_MIX";break;case bf:t="ENVMAP_BLENDING_ADD";break}return t}function Pg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Lg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Tg(e),l=Ag(e),h=Rg(e),u=Cg(e),f=Pg(e),p=e.isWebGL2?"":xg(e),_=vg(e),x=_g(r),m=s.createProgram(),d,y,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ws).join(`
`),d.length>0&&(d+=`
`),y=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ws).join(`
`),y.length>0&&(y+=`
`)):(d=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),y=[p,Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?ue.tonemapping_pars_fragment:"",e.toneMapping!==Oi?gg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,mg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ws).join(`
`)),o=vc(o),o=Dh(o,e),o=Nh(o,e),a=vc(a),a=Dh(a,e),a=Nh(a,e),o=Uh(o),a=Uh(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,d=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let v=g+d+o,b=g+y+a,M=Lh(s,s.VERTEX_SHADER,v),E=Lh(s,s.FRAGMENT_SHADER,b);s.attachShader(m,M),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function B(q){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(m).trim(),U=s.getShaderInfoLog(M).trim(),K=s.getShaderInfoLog(E).trim(),P=!0,Z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,E);else{let Y=Ih(s,M,"vertex"),W=Ih(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+k+`
`+Y+`
`+W)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(U===""||K==="")&&(Z=!1);Z&&(q.diagnostics={runnable:P,programLog:k,vertexShader:{log:U,prefix:d},fragmentShader:{log:K,prefix:y}})}s.deleteShader(M),s.deleteShader(E),S=new Ys(s,m),T=yg(s,m)}let S;this.getUniforms=function(){return S===void 0&&B(this),S};let T;this.getAttributes=function(){return T===void 0&&B(this),T};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(m,ug)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=E,this}var Ig=0,_c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yc(t),e.set(t,n)),n}},yc=class{constructor(t){this.id=Ig++,this.code=t,this.usedTimes=0}};function Dg(i,t,e,n,s,r,o){let a=new Er,c=new _c,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return S===0?"uv":`uv${S}`}function m(S,T,z,q,k){let U=q.fog,K=k.geometry,P=S.isMeshStandardMaterial?q.environment:null,Z=(S.isMeshStandardMaterial?e:t).get(S.envMap||P),Y=Z&&Z.mapping===Yo?Z.image.height:null,W=_[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let nt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ht=nt!==void 0?nt.length:0,dt=0;K.morphAttributes.position!==void 0&&(dt=1),K.morphAttributes.normal!==void 0&&(dt=2),K.morphAttributes.color!==void 0&&(dt=3);let J,gt,wt,Lt;if(W){let kt=ni[W];J=kt.vertexShader,gt=kt.fragmentShader}else J=S.vertexShader,gt=S.fragmentShader,c.update(S),wt=c.getVertexShaderID(S),Lt=c.getFragmentShaderID(S);let It=i.getRenderTarget(),Xt=k.isInstancedMesh===!0,Qt=k.isBatchedMesh===!0,Wt=!!S.map,he=!!S.matcap,et=!!Z,Et=!!S.aoMap,Dt=!!S.lightMap,re=!!S.bumpMap,Ot=!!S.normalMap,Se=!!S.displacementMap,ne=!!S.emissiveMap,D=!!S.metalnessMap,A=!!S.roughnessMap,ot=S.anisotropy>0,St=S.clearcoat>0,_t=S.iridescence>0,yt=S.sheen>0,Ct=S.transmission>0,At=ot&&!!S.anisotropyMap,zt=St&&!!S.clearcoatMap,R=St&&!!S.clearcoatNormalMap,F=St&&!!S.clearcoatRoughnessMap,O=_t&&!!S.iridescenceMap,$=_t&&!!S.iridescenceThicknessMap,w=yt&&!!S.sheenColorMap,V=yt&&!!S.sheenRoughnessMap,G=!!S.specularMap,H=!!S.specularColorMap,Q=!!S.specularIntensityMap,lt=Ct&&!!S.transmissionMap,mt=Ct&&!!S.thicknessMap,xt=!!S.gradientMap,st=!!S.alphaMap,I=S.alphaTest>0,j=!!S.alphaHash,tt=!!S.extensions,pt=!!K.attributes.uv1,vt=!!K.attributes.uv2,Tt=!!K.attributes.uv3,Ft=Oi;return S.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(Ft=i.toneMapping),{isWebGL2:h,shaderID:W,shaderType:S.type,shaderName:S.name,vertexShader:J,fragmentShader:gt,defines:S.defines,customVertexShaderID:wt,customFragmentShaderID:Lt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Qt,instancing:Xt,instancingColor:Xt&&k.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Kn,map:Wt,matcap:he,envMap:et,envMapMode:et&&Z.mapping,envMapCubeUVHeight:Y,aoMap:Et,lightMap:Dt,bumpMap:re,normalMap:Ot,displacementMap:f&&Se,emissiveMap:ne,normalMapObjectSpace:Ot&&S.normalMapType===Ff,normalMapTangentSpace:Ot&&S.normalMapType===ou,metalnessMap:D,roughnessMap:A,anisotropy:ot,anisotropyMap:At,clearcoat:St,clearcoatMap:zt,clearcoatNormalMap:R,clearcoatRoughnessMap:F,iridescence:_t,iridescenceMap:O,iridescenceThicknessMap:$,sheen:yt,sheenColorMap:w,sheenRoughnessMap:V,specularMap:G,specularColorMap:H,specularIntensityMap:Q,transmission:Ct,transmissionMap:lt,thicknessMap:mt,gradientMap:xt,opaque:S.transparent===!1&&S.blending===Xs,alphaMap:st,alphaTest:I,alphaHash:j,combine:S.combine,mapUv:Wt&&x(S.map.channel),aoMapUv:Et&&x(S.aoMap.channel),lightMapUv:Dt&&x(S.lightMap.channel),bumpMapUv:re&&x(S.bumpMap.channel),normalMapUv:Ot&&x(S.normalMap.channel),displacementMapUv:Se&&x(S.displacementMap.channel),emissiveMapUv:ne&&x(S.emissiveMap.channel),metalnessMapUv:D&&x(S.metalnessMap.channel),roughnessMapUv:A&&x(S.roughnessMap.channel),anisotropyMapUv:At&&x(S.anisotropyMap.channel),clearcoatMapUv:zt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:R&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:O&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:$&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:w&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:V&&x(S.sheenRoughnessMap.channel),specularMapUv:G&&x(S.specularMap.channel),specularColorMapUv:H&&x(S.specularColorMap.channel),specularIntensityMapUv:Q&&x(S.specularIntensityMap.channel),transmissionMapUv:lt&&x(S.transmissionMap.channel),thicknessMapUv:mt&&x(S.thicknessMap.channel),alphaMapUv:st&&x(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ot||ot),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,vertexUv1s:pt,vertexUv2s:vt,vertexUv3s:Tt,pointsUvs:k.isPoints===!0&&!!K.attributes.uv&&(Wt||st),fog:!!U,useFog:S.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:k.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:dt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ft,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Wt&&S.map.isVideoTexture===!0&&ge.getTransfer(S.map.colorSpace)===Le,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ln,flipSided:S.side===cn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:tt&&S.extensions.derivatives===!0,extensionFragDepth:tt&&S.extensions.fragDepth===!0,extensionDrawBuffers:tt&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:tt&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:tt&&S.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function d(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let z in S.defines)T.push(z),T.push(S.defines[z]);return S.isRawShaderMaterial===!1&&(y(T,S),g(T,S),T.push(i.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function y(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function g(S,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),S.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),S.push(a.mask)}function v(S){let T=_[S.type],z;if(T){let q=ni[T];z=Md.clone(q.uniforms)}else z=S.uniforms;return z}function b(S,T){let z;for(let q=0,k=l.length;q<k;q++){let U=l[q];if(U.cacheKey===T){z=U,++z.usedTimes;break}}return z===void 0&&(z=new Lg(i,T,S,r),l.push(z)),z}function M(S){if(--S.usedTimes===0){let T=l.indexOf(S);l[T]=l[l.length-1],l.pop(),S.destroy()}}function E(S){c.remove(S)}function B(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:E,programs:l,dispose:B}}function Ng(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function Ug(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,p,_,x,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:_,renderOrder:u.renderOrder,z:x,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=_,d.renderOrder=u.renderOrder,d.z=x,d.group=m),t++,d}function a(u,f,p,_,x,m){let d=o(u,f,p,_,x,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(u,f,p,_,x,m){let d=o(u,f,p,_,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||Ug),n.length>1&&n.sort(f||zh),s.length>1&&s.sort(f||zh)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Og(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Fh,i.set(n,[o])):s>=r.length?(o=new Fh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function zg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new Zt};break;case"SpotLight":e={position:new X,direction:new X,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function Fg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var kg=0;function Bg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Hg(i,t){let e=new zg,n=Fg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new X);let r=new X,o=new Me,a=new Me;function c(h,u){let f=0,p=0,_=0;for(let q=0;q<9;q++)s.probe[q].set(0,0,0);let x=0,m=0,d=0,y=0,g=0,v=0,b=0,M=0,E=0,B=0,S=0;h.sort(Bg);let T=u===!0?Math.PI:1;for(let q=0,k=h.length;q<k;q++){let U=h[q],K=U.color,P=U.intensity,Z=U.distance,Y=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)f+=K.r*P*T,p+=K.g*P*T,_+=K.b*P*T;else if(U.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(U.sh.coefficients[W],P);S++}else if(U.isDirectionalLight){let W=e.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity*T),U.castShadow){let nt=U.shadow,ht=n.get(U);ht.shadowBias=nt.bias,ht.shadowNormalBias=nt.normalBias,ht.shadowRadius=nt.radius,ht.shadowMapSize=nt.mapSize,s.directionalShadow[x]=ht,s.directionalShadowMap[x]=Y,s.directionalShadowMatrix[x]=U.shadow.matrix,v++}s.directional[x]=W,x++}else if(U.isSpotLight){let W=e.get(U);W.position.setFromMatrixPosition(U.matrixWorld),W.color.copy(K).multiplyScalar(P*T),W.distance=Z,W.coneCos=Math.cos(U.angle),W.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),W.decay=U.decay,s.spot[d]=W;let nt=U.shadow;if(U.map&&(s.spotLightMap[E]=U.map,E++,nt.updateMatrices(U),U.castShadow&&B++),s.spotLightMatrix[d]=nt.matrix,U.castShadow){let ht=n.get(U);ht.shadowBias=nt.bias,ht.shadowNormalBias=nt.normalBias,ht.shadowRadius=nt.radius,ht.shadowMapSize=nt.mapSize,s.spotShadow[d]=ht,s.spotShadowMap[d]=Y,M++}d++}else if(U.isRectAreaLight){let W=e.get(U);W.color.copy(K).multiplyScalar(P),W.halfWidth.set(U.width*.5,0,0),W.halfHeight.set(0,U.height*.5,0),s.rectArea[y]=W,y++}else if(U.isPointLight){let W=e.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity*T),W.distance=U.distance,W.decay=U.decay,U.castShadow){let nt=U.shadow,ht=n.get(U);ht.shadowBias=nt.bias,ht.shadowNormalBias=nt.normalBias,ht.shadowRadius=nt.radius,ht.shadowMapSize=nt.mapSize,ht.shadowCameraNear=nt.camera.near,ht.shadowCameraFar=nt.camera.far,s.pointShadow[m]=ht,s.pointShadowMap[m]=Y,s.pointShadowMatrix[m]=U.shadow.matrix,b++}s.point[m]=W,m++}else if(U.isHemisphereLight){let W=e.get(U);W.skyColor.copy(U.color).multiplyScalar(P*T),W.groundColor.copy(U.groundColor).multiplyScalar(P*T),s.hemi[g]=W,g++}}y>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_FLOAT_1,s.rectAreaLTC2=Rt.LTC_FLOAT_2):(s.rectAreaLTC1=Rt.LTC_HALF_1,s.rectAreaLTC2=Rt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_FLOAT_1,s.rectAreaLTC2=Rt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_HALF_1,s.rectAreaLTC2=Rt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=p,s.ambient[2]=_;let z=s.hash;(z.directionalLength!==x||z.pointLength!==m||z.spotLength!==d||z.rectAreaLength!==y||z.hemiLength!==g||z.numDirectionalShadows!==v||z.numPointShadows!==b||z.numSpotShadows!==M||z.numSpotMaps!==E||z.numLightProbes!==S)&&(s.directional.length=x,s.spot.length=d,s.rectArea.length=y,s.point.length=m,s.hemi.length=g,s.directionalShadow.length=v,s.directionalShadowMap.length=v,s.pointShadow.length=b,s.pointShadowMap.length=b,s.spotShadow.length=M,s.spotShadowMap.length=M,s.directionalShadowMatrix.length=v,s.pointShadowMatrix.length=b,s.spotLightMatrix.length=M+E-B,s.spotLightMap.length=E,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=S,z.directionalLength=x,z.pointLength=m,z.spotLength=d,z.rectAreaLength=y,z.hemiLength=g,z.numDirectionalShadows=v,z.numPointShadows=b,z.numSpotShadows=M,z.numSpotMaps=E,z.numLightProbes=S,s.version=kg++)}function l(h,u){let f=0,p=0,_=0,x=0,m=0,d=u.matrixWorldInverse;for(let y=0,g=h.length;y<g;y++){let v=h[y];if(v.isDirectionalLight){let b=s.directional[f];b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(d),f++}else if(v.isSpotLight){let b=s.spot[_];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(d),b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(d),_++}else if(v.isRectAreaLight){let b=s.rectArea[x];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(d),a.identity(),o.copy(v.matrixWorld),o.premultiply(d),a.extractRotation(o),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let b=s.point[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(d),p++}else if(v.isHemisphereLight){let b=s.hemi[m];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(d),m++}}}return{setup:c,setupView:l,state:s}}function kh(i,t){let e=new Hg(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Vg(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new kh(i,t),e.set(r,[c])):o>=a.length?(c=new kh(i,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var Rr=class extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bc=class extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Gg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Xg(i,t,e){let n=new Ar,s=new Kt,r=new Kt,o=new We,a=new Rr({depthPacking:Gc}),c=new bc,l={},h=e.maxTextureSize,u={[si]:cn,[cn]:si,[Ln]:Ln},f=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:Gg,fragmentShader:Wg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let _=new ln;_.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xe(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qo;let d=this.type;this.render=function(M,E,B){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let S=i.getRenderTarget(),T=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Ui),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let k=d!==yi&&this.type===yi,U=d===yi&&this.type!==yi;for(let K=0,P=M.length;K<P;K++){let Z=M[K],Y=Z.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let W=Y.getFrameExtents();if(s.multiply(W),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,Y.mapSize.y=r.y)),Y.map===null||k===!0||U===!0){let ht=this.type!==yi?{minFilter:gn,magFilter:gn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Mn(s.x,s.y,ht),Y.map.texture.name=Z.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let nt=Y.getViewportCount();for(let ht=0;ht<nt;ht++){let dt=Y.getViewport(ht);o.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),q.viewport(o),Y.updateMatrices(Z,ht),n=Y.getFrustum(),v(E,B,Y.camera,Z,this.type)}Y.isPointLightShadow!==!0&&this.type===yi&&y(Y,B),Y.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(S,T,z)};function y(M,E){let B=t.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Mn(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(E,null,B,f,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(E,null,B,p,x,null)}function g(M,E,B,S){let T=null,z=B.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(z!==void 0)T=z;else if(T=B.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let q=T.uuid,k=E.uuid,U=l[q];U===void 0&&(U={},l[q]=U);let K=U[k];K===void 0&&(K=T.clone(),U[k]=K,E.addEventListener("dispose",b)),T=K}if(T.visible=E.visible,T.wireframe=E.wireframe,S===yi?T.side=E.shadowSide!==null?E.shadowSide:E.side:T.side=E.shadowSide!==null?E.shadowSide:u[E.side],T.alphaMap=E.alphaMap,T.alphaTest=E.alphaTest,T.map=E.map,T.clipShadows=E.clipShadows,T.clippingPlanes=E.clippingPlanes,T.clipIntersection=E.clipIntersection,T.displacementMap=E.displacementMap,T.displacementScale=E.displacementScale,T.displacementBias=E.displacementBias,T.wireframeLinewidth=E.wireframeLinewidth,T.linewidth=E.linewidth,B.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let q=i.properties.get(T);q.light=B}return T}function v(M,E,B,S,T){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&T===yi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,M.matrixWorld);let k=t.update(M),U=M.material;if(Array.isArray(U)){let K=k.groups;for(let P=0,Z=K.length;P<Z;P++){let Y=K[P],W=U[Y.materialIndex];if(W&&W.visible){let nt=g(M,W,S,T);M.onBeforeShadow(i,M,E,B,k,nt,Y),i.renderBufferDirect(B,null,k,nt,M,Y),M.onAfterShadow(i,M,E,B,k,nt,Y)}}}else if(U.visible){let K=g(M,U,S,T);M.onBeforeShadow(i,M,E,B,k,K,null),i.renderBufferDirect(B,null,k,K,M,null),M.onAfterShadow(i,M,E,B,k,K,null)}}let q=M.children;for(let k=0,U=q.length;k<U;k++)v(q[k],E,B,S,T)}function b(M){M.target.removeEventListener("dispose",b);for(let B in l){let S=l[B],T=M.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}function qg(i,t,e){let n=e.isWebGL2;function s(){let I=!1,j=new We,tt=null,pt=new We(0,0,0,0);return{setMask:function(vt){tt!==vt&&!I&&(i.colorMask(vt,vt,vt,vt),tt=vt)},setLocked:function(vt){I=vt},setClear:function(vt,Tt,Ft,qt,kt){kt===!0&&(vt*=qt,Tt*=qt,Ft*=qt),j.set(vt,Tt,Ft,qt),pt.equals(j)===!1&&(i.clearColor(vt,Tt,Ft,qt),pt.copy(j))},reset:function(){I=!1,tt=null,pt.set(-1,0,0,0)}}}function r(){let I=!1,j=null,tt=null,pt=null;return{setTest:function(vt){vt?Qt(i.DEPTH_TEST):Wt(i.DEPTH_TEST)},setMask:function(vt){j!==vt&&!I&&(i.depthMask(vt),j=vt)},setFunc:function(vt){if(tt!==vt){switch(vt){case df:i.depthFunc(i.NEVER);break;case pf:i.depthFunc(i.ALWAYS);break;case mf:i.depthFunc(i.LESS);break;case So:i.depthFunc(i.LEQUAL);break;case gf:i.depthFunc(i.EQUAL);break;case xf:i.depthFunc(i.GEQUAL);break;case vf:i.depthFunc(i.GREATER);break;case _f:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=vt}},setLocked:function(vt){I=vt},setClear:function(vt){pt!==vt&&(i.clearDepth(vt),pt=vt)},reset:function(){I=!1,j=null,tt=null,pt=null}}}function o(){let I=!1,j=null,tt=null,pt=null,vt=null,Tt=null,Ft=null,qt=null,kt=null;return{setTest:function(Yt){I||(Yt?Qt(i.STENCIL_TEST):Wt(i.STENCIL_TEST))},setMask:function(Yt){j!==Yt&&!I&&(i.stencilMask(Yt),j=Yt)},setFunc:function(Yt,fe,ye){(tt!==Yt||pt!==fe||vt!==ye)&&(i.stencilFunc(Yt,fe,ye),tt=Yt,pt=fe,vt=ye)},setOp:function(Yt,fe,ye){(Tt!==Yt||Ft!==fe||qt!==ye)&&(i.stencilOp(Yt,fe,ye),Tt=Yt,Ft=fe,qt=ye)},setLocked:function(Yt){I=Yt},setClear:function(Yt){kt!==Yt&&(i.clearStencil(Yt),kt=Yt)},reset:function(){I=!1,j=null,tt=null,pt=null,vt=null,Tt=null,Ft=null,qt=null,kt=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,u=new WeakMap,f={},p={},_=new WeakMap,x=[],m=null,d=!1,y=null,g=null,v=null,b=null,M=null,E=null,B=null,S=new Zt(0,0,0),T=0,z=!1,q=null,k=null,U=null,K=null,P=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,W=0,nt=i.getParameter(i.VERSION);nt.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(nt)[1]),Y=W>=1):nt.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),Y=W>=2);let ht=null,dt={},J=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),wt=new We().fromArray(J),Lt=new We().fromArray(gt);function It(I,j,tt,pt){let vt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(I,Tt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<tt;Ft++)n&&(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)?i.texImage3D(j,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(j+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return Tt}let Xt={};Xt[i.TEXTURE_2D]=It(i.TEXTURE_2D,i.TEXTURE_2D,1),Xt[i.TEXTURE_CUBE_MAP]=It(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Xt[i.TEXTURE_2D_ARRAY]=It(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Xt[i.TEXTURE_3D]=It(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Qt(i.DEPTH_TEST),c.setFunc(So),ne(!1),D(vl),Qt(i.CULL_FACE),Ot(Ui);function Qt(I){f[I]!==!0&&(i.enable(I),f[I]=!0)}function Wt(I){f[I]!==!1&&(i.disable(I),f[I]=!1)}function he(I,j){return p[I]!==j?(i.bindFramebuffer(I,j),p[I]=j,n&&(I===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=j),I===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=j)),!0):!1}function et(I,j){let tt=x,pt=!1;if(I)if(tt=_.get(j),tt===void 0&&(tt=[],_.set(j,tt)),I.isWebGLMultipleRenderTargets){let vt=I.texture;if(tt.length!==vt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,Ft=vt.length;Tt<Ft;Tt++)tt[Tt]=i.COLOR_ATTACHMENT0+Tt;tt.length=vt.length,pt=!0}}else tt[0]!==i.COLOR_ATTACHMENT0&&(tt[0]=i.COLOR_ATTACHMENT0,pt=!0);else tt[0]!==i.BACK&&(tt[0]=i.BACK,pt=!0);pt&&(e.isWebGL2?i.drawBuffers(tt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(tt))}function Et(I){return m!==I?(i.useProgram(I),m=I,!0):!1}let Dt={[bi]:i.FUNC_ADD,[Qu]:i.FUNC_SUBTRACT,[tf]:i.FUNC_REVERSE_SUBTRACT};if(n)Dt[Ml]=i.MIN,Dt[Sl]=i.MAX;else{let I=t.get("EXT_blend_minmax");I!==null&&(Dt[Ml]=I.MIN_EXT,Dt[Sl]=I.MAX_EXT)}let re={[Nr]:i.ZERO,[sr]:i.ONE,[ef]:i.SRC_COLOR,[is]:i.SRC_ALPHA,[cf]:i.SRC_ALPHA_SATURATE,[of]:i.DST_COLOR,[sf]:i.DST_ALPHA,[nf]:i.ONE_MINUS_SRC_COLOR,[ss]:i.ONE_MINUS_SRC_ALPHA,[af]:i.ONE_MINUS_DST_COLOR,[rf]:i.ONE_MINUS_DST_ALPHA,[lf]:i.CONSTANT_COLOR,[hf]:i.ONE_MINUS_CONSTANT_COLOR,[uf]:i.CONSTANT_ALPHA,[ff]:i.ONE_MINUS_CONSTANT_ALPHA};function Ot(I,j,tt,pt,vt,Tt,Ft,qt,kt,Yt){if(I===Ui){d===!0&&(Wt(i.BLEND),d=!1);return}if(d===!1&&(Qt(i.BLEND),d=!0),I!==Dr){if(I!==y||Yt!==z){if((g!==bi||M!==bi)&&(i.blendEquation(i.FUNC_ADD),g=bi,M=bi),Yt)switch(I){case Xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _l:i.blendFunc(i.ONE,i.ONE);break;case yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _l:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}v=null,b=null,E=null,B=null,S.set(0,0,0),T=0,y=I,z=Yt}return}vt=vt||j,Tt=Tt||tt,Ft=Ft||pt,(j!==g||vt!==M)&&(i.blendEquationSeparate(Dt[j],Dt[vt]),g=j,M=vt),(tt!==v||pt!==b||Tt!==E||Ft!==B)&&(i.blendFuncSeparate(re[tt],re[pt],re[Tt],re[Ft]),v=tt,b=pt,E=Tt,B=Ft),(qt.equals(S)===!1||kt!==T)&&(i.blendColor(qt.r,qt.g,qt.b,kt),S.copy(qt),T=kt),y=I,z=!1}function Se(I,j){I.side===Ln?Wt(i.CULL_FACE):Qt(i.CULL_FACE);let tt=I.side===cn;j&&(tt=!tt),ne(tt),I.blending===Xs&&I.transparent===!1?Ot(Ui):Ot(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),c.setFunc(I.depthFunc),c.setTest(I.depthTest),c.setMask(I.depthWrite),a.setMask(I.colorWrite);let pt=I.stencilWrite;l.setTest(pt),pt&&(l.setMask(I.stencilWriteMask),l.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),l.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ot(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Qt(i.SAMPLE_ALPHA_TO_COVERAGE):Wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(I){q!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),q=I)}function D(I){I!==Ku?(Qt(i.CULL_FACE),I!==k&&(I===vl?i.cullFace(i.BACK):I===Ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Wt(i.CULL_FACE),k=I}function A(I){I!==U&&(Y&&i.lineWidth(I),U=I)}function ot(I,j,tt){I?(Qt(i.POLYGON_OFFSET_FILL),(K!==j||P!==tt)&&(i.polygonOffset(j,tt),K=j,P=tt)):Wt(i.POLYGON_OFFSET_FILL)}function St(I){I?Qt(i.SCISSOR_TEST):Wt(i.SCISSOR_TEST)}function _t(I){I===void 0&&(I=i.TEXTURE0+Z-1),ht!==I&&(i.activeTexture(I),ht=I)}function yt(I,j,tt){tt===void 0&&(ht===null?tt=i.TEXTURE0+Z-1:tt=ht);let pt=dt[tt];pt===void 0&&(pt={type:void 0,texture:void 0},dt[tt]=pt),(pt.type!==I||pt.texture!==j)&&(ht!==tt&&(i.activeTexture(tt),ht=tt),i.bindTexture(I,j||Xt[I]),pt.type=I,pt.texture=j)}function Ct(){let I=dt[ht];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function At(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function zt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function R(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function F(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function O(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function w(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function V(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function G(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function H(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(I){wt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),wt.copy(I))}function lt(I){Lt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Lt.copy(I))}function mt(I,j){let tt=u.get(j);tt===void 0&&(tt=new WeakMap,u.set(j,tt));let pt=tt.get(I);pt===void 0&&(pt=i.getUniformBlockIndex(j,I.name),tt.set(I,pt))}function xt(I,j){let pt=u.get(j).get(I);h.get(j)!==pt&&(i.uniformBlockBinding(j,pt,I.__bindingPointIndex),h.set(j,pt))}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},ht=null,dt={},p={},_=new WeakMap,x=[],m=null,d=!1,y=null,g=null,v=null,b=null,M=null,E=null,B=null,S=new Zt(0,0,0),T=0,z=!1,q=null,k=null,U=null,K=null,P=null,wt.set(0,0,i.canvas.width,i.canvas.height),Lt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Qt,disable:Wt,bindFramebuffer:he,drawBuffers:et,useProgram:Et,setBlending:Ot,setMaterial:Se,setFlipSided:ne,setCullFace:D,setLineWidth:A,setPolygonOffset:ot,setScissorTest:St,activeTexture:_t,bindTexture:yt,unbindTexture:Ct,compressedTexImage2D:At,compressedTexImage3D:zt,texImage2D:G,texImage3D:H,updateUBOMapping:mt,uniformBlockBinding:xt,texStorage2D:w,texStorage3D:V,texSubImage2D:R,texSubImage3D:F,compressedTexSubImage2D:O,compressedTexSubImage3D:$,scissor:Q,viewport:lt,reset:st}}function Yg(i,t,e,n,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(D,A){return p?new OffscreenCanvas(D,A):Lo("canvas")}function x(D,A,ot,St){let _t=1;if((D.width>St||D.height>St)&&(_t=St/Math.max(D.width,D.height)),_t<1||A===!0)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap){let yt=A?Po:Math.floor,Ct=yt(_t*D.width),At=yt(_t*D.height);u===void 0&&(u=_(Ct,At));let zt=ot?_(Ct,At):u;return zt.width=Ct,zt.height=At,zt.getContext("2d").drawImage(D,0,0,Ct,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+Ct+"x"+At+")."),zt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),D;return D}function m(D){return hc(D.width)&&hc(D.height)}function d(D){return a?!1:D.wrapS!==$n||D.wrapT!==$n||D.minFilter!==gn&&D.minFilter!==xn}function y(D,A){return D.generateMipmaps&&A&&D.minFilter!==gn&&D.minFilter!==xn}function g(D){i.generateMipmap(D)}function v(D,A,ot,St,_t=!1){if(a===!1)return A;if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let yt=A;if(A===i.RED&&(ot===i.FLOAT&&(yt=i.R32F),ot===i.HALF_FLOAT&&(yt=i.R16F),ot===i.UNSIGNED_BYTE&&(yt=i.R8)),A===i.RED_INTEGER&&(ot===i.UNSIGNED_BYTE&&(yt=i.R8UI),ot===i.UNSIGNED_SHORT&&(yt=i.R16UI),ot===i.UNSIGNED_INT&&(yt=i.R32UI),ot===i.BYTE&&(yt=i.R8I),ot===i.SHORT&&(yt=i.R16I),ot===i.INT&&(yt=i.R32I)),A===i.RG&&(ot===i.FLOAT&&(yt=i.RG32F),ot===i.HALF_FLOAT&&(yt=i.RG16F),ot===i.UNSIGNED_BYTE&&(yt=i.RG8)),A===i.RGBA){let Ct=_t?To:ge.getTransfer(St);ot===i.FLOAT&&(yt=i.RGBA32F),ot===i.HALF_FLOAT&&(yt=i.RGBA16F),ot===i.UNSIGNED_BYTE&&(yt=Ct===Le?i.SRGB8_ALPHA8:i.RGBA8),ot===i.UNSIGNED_SHORT_4_4_4_4&&(yt=i.RGBA4),ot===i.UNSIGNED_SHORT_5_5_5_1&&(yt=i.RGB5_A1)}return(yt===i.R16F||yt===i.R32F||yt===i.RG16F||yt===i.RG32F||yt===i.RGBA16F||yt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function b(D,A,ot){return y(D,ot)===!0||D.isFramebufferTexture&&D.minFilter!==gn&&D.minFilter!==xn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function M(D){return D===gn||D===wl||D===Ea?i.NEAREST:i.LINEAR}function E(D){let A=D.target;A.removeEventListener("dispose",E),S(A),A.isVideoTexture&&h.delete(A)}function B(D){let A=D.target;A.removeEventListener("dispose",B),z(A)}function S(D){let A=n.get(D);if(A.__webglInit===void 0)return;let ot=D.source,St=f.get(ot);if(St){let _t=St[A.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&T(D),Object.keys(St).length===0&&f.delete(ot)}n.remove(D)}function T(D){let A=n.get(D);i.deleteTexture(A.__webglTexture);let ot=D.source,St=f.get(ot);delete St[A.__cacheKey],o.memory.textures--}function z(D){let A=D.texture,ot=n.get(D),St=n.get(A);if(St.__webglTexture!==void 0&&(i.deleteTexture(St.__webglTexture),o.memory.textures--),D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(ot.__webglFramebuffer[_t]))for(let yt=0;yt<ot.__webglFramebuffer[_t].length;yt++)i.deleteFramebuffer(ot.__webglFramebuffer[_t][yt]);else i.deleteFramebuffer(ot.__webglFramebuffer[_t]);ot.__webglDepthbuffer&&i.deleteRenderbuffer(ot.__webglDepthbuffer[_t])}else{if(Array.isArray(ot.__webglFramebuffer))for(let _t=0;_t<ot.__webglFramebuffer.length;_t++)i.deleteFramebuffer(ot.__webglFramebuffer[_t]);else i.deleteFramebuffer(ot.__webglFramebuffer);if(ot.__webglDepthbuffer&&i.deleteRenderbuffer(ot.__webglDepthbuffer),ot.__webglMultisampledFramebuffer&&i.deleteFramebuffer(ot.__webglMultisampledFramebuffer),ot.__webglColorRenderbuffer)for(let _t=0;_t<ot.__webglColorRenderbuffer.length;_t++)ot.__webglColorRenderbuffer[_t]&&i.deleteRenderbuffer(ot.__webglColorRenderbuffer[_t]);ot.__webglDepthRenderbuffer&&i.deleteRenderbuffer(ot.__webglDepthRenderbuffer)}if(D.isWebGLMultipleRenderTargets)for(let _t=0,yt=A.length;_t<yt;_t++){let Ct=n.get(A[_t]);Ct.__webglTexture&&(i.deleteTexture(Ct.__webglTexture),o.memory.textures--),n.remove(A[_t])}n.remove(A),n.remove(D)}let q=0;function k(){q=0}function U(){let D=q;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),q+=1,D}function K(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function P(D,A){let ot=n.get(D);if(D.isVideoTexture&&Se(D),D.isRenderTargetTexture===!1&&D.version>0&&ot.__version!==D.version){let St=D.image;if(St===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{wt(ot,D,A);return}}e.bindTexture(i.TEXTURE_2D,ot.__webglTexture,i.TEXTURE0+A)}function Z(D,A){let ot=n.get(D);if(D.version>0&&ot.__version!==D.version){wt(ot,D,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,ot.__webglTexture,i.TEXTURE0+A)}function Y(D,A){let ot=n.get(D);if(D.version>0&&ot.__version!==D.version){wt(ot,D,A);return}e.bindTexture(i.TEXTURE_3D,ot.__webglTexture,i.TEXTURE0+A)}function W(D,A){let ot=n.get(D);if(D.version>0&&ot.__version!==D.version){Lt(ot,D,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture,i.TEXTURE0+A)}let nt={[ac]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[cc]:i.MIRRORED_REPEAT},ht={[gn]:i.NEAREST,[wl]:i.NEAREST_MIPMAP_NEAREST,[Ea]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[Rf]:i.LINEAR_MIPMAP_NEAREST,[Sr]:i.LINEAR_MIPMAP_LINEAR},dt={[kf]:i.NEVER,[Xf]:i.ALWAYS,[Bf]:i.LESS,[au]:i.LEQUAL,[Hf]:i.EQUAL,[Wf]:i.GEQUAL,[Vf]:i.GREATER,[Gf]:i.NOTEQUAL};function J(D,A,ot){if(ot?(i.texParameteri(D,i.TEXTURE_WRAP_S,nt[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,nt[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,nt[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ht[A.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ht[A.minFilter])):(i.texParameteri(D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(A.wrapS!==$n||A.wrapT!==$n)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(D,i.TEXTURE_MAG_FILTER,M(A.magFilter)),i.texParameteri(D,i.TEXTURE_MIN_FILTER,M(A.minFilter)),A.minFilter!==gn&&A.minFilter!==xn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,dt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let St=t.get("EXT_texture_filter_anisotropic");if(A.magFilter===gn||A.minFilter!==Ea&&A.minFilter!==Sr||A.type===Ni&&t.has("OES_texture_float_linear")===!1||a===!1&&A.type===rs&&t.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||n.get(A).__currentAnisotropy)&&(i.texParameterf(D,St.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy)}}function gt(D,A){let ot=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",E));let St=A.source,_t=f.get(St);_t===void 0&&(_t={},f.set(St,_t));let yt=K(A);if(yt!==D.__cacheKey){_t[yt]===void 0&&(_t[yt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ot=!0),_t[yt].usedTimes++;let Ct=_t[D.__cacheKey];Ct!==void 0&&(_t[D.__cacheKey].usedTimes--,Ct.usedTimes===0&&T(A)),D.__cacheKey=yt,D.__webglTexture=_t[yt].texture}return ot}function wt(D,A,ot){let St=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(St=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(St=i.TEXTURE_3D);let _t=gt(D,A),yt=A.source;e.bindTexture(St,D.__webglTexture,i.TEXTURE0+ot);let Ct=n.get(yt);if(yt.version!==Ct.__version||_t===!0){e.activeTexture(i.TEXTURE0+ot);let At=ge.getPrimaries(ge.workingColorSpace),zt=A.colorSpace===kn?null:ge.getPrimaries(A.colorSpace),R=A.colorSpace===kn||At===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,R);let F=d(A)&&m(A.image)===!1,O=x(A.image,F,!1,s.maxTextureSize);O=ne(A,O);let $=m(O)||a,w=r.convert(A.format,A.colorSpace),V=r.convert(A.type),G=v(A.internalFormat,w,V,A.colorSpace,A.isVideoTexture);J(St,A,$);let H,Q=A.mipmaps,lt=a&&A.isVideoTexture!==!0&&G!==su,mt=Ct.__version===void 0||_t===!0,xt=b(A,O,$);if(A.isDepthTexture)G=i.DEPTH_COMPONENT,a?A.type===Ni?G=i.DEPTH_COMPONENT32F:A.type===ii?G=i.DEPTH_COMPONENT24:A.type===ts?G=i.DEPTH24_STENCIL8:G=i.DEPTH_COMPONENT16:A.type===Ni&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===es&&G===i.DEPTH_COMPONENT&&A.type!==Vc&&A.type!==ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=ii,V=r.convert(A.type)),A.format===Ks&&G===i.DEPTH_COMPONENT&&(G=i.DEPTH_STENCIL,A.type!==ts&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=ts,V=r.convert(A.type))),mt&&(lt?e.texStorage2D(i.TEXTURE_2D,1,G,O.width,O.height):e.texImage2D(i.TEXTURE_2D,0,G,O.width,O.height,0,w,V,null));else if(A.isDataTexture)if(Q.length>0&&$){lt&&mt&&e.texStorage2D(i.TEXTURE_2D,xt,G,Q[0].width,Q[0].height);for(let st=0,I=Q.length;st<I;st++)H=Q[st],lt?e.texSubImage2D(i.TEXTURE_2D,st,0,0,H.width,H.height,w,V,H.data):e.texImage2D(i.TEXTURE_2D,st,G,H.width,H.height,0,w,V,H.data);A.generateMipmaps=!1}else lt?(mt&&e.texStorage2D(i.TEXTURE_2D,xt,G,O.width,O.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,O.width,O.height,w,V,O.data)):e.texImage2D(i.TEXTURE_2D,0,G,O.width,O.height,0,w,V,O.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){lt&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,G,Q[0].width,Q[0].height,O.depth);for(let st=0,I=Q.length;st<I;st++)H=Q[st],A.format!==Zn?w!==null?lt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,H.width,H.height,O.depth,w,H.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,G,H.width,H.height,O.depth,0,H.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,H.width,H.height,O.depth,w,V,H.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,G,H.width,H.height,O.depth,0,w,V,H.data)}else{lt&&mt&&e.texStorage2D(i.TEXTURE_2D,xt,G,Q[0].width,Q[0].height);for(let st=0,I=Q.length;st<I;st++)H=Q[st],A.format!==Zn?w!==null?lt?e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,H.width,H.height,w,H.data):e.compressedTexImage2D(i.TEXTURE_2D,st,G,H.width,H.height,0,H.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?e.texSubImage2D(i.TEXTURE_2D,st,0,0,H.width,H.height,w,V,H.data):e.texImage2D(i.TEXTURE_2D,st,G,H.width,H.height,0,w,V,H.data)}else if(A.isDataArrayTexture)lt?(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,G,O.width,O.height,O.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,w,V,O.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,G,O.width,O.height,O.depth,0,w,V,O.data);else if(A.isData3DTexture)lt?(mt&&e.texStorage3D(i.TEXTURE_3D,xt,G,O.width,O.height,O.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,w,V,O.data)):e.texImage3D(i.TEXTURE_3D,0,G,O.width,O.height,O.depth,0,w,V,O.data);else if(A.isFramebufferTexture){if(mt)if(lt)e.texStorage2D(i.TEXTURE_2D,xt,G,O.width,O.height);else{let st=O.width,I=O.height;for(let j=0;j<xt;j++)e.texImage2D(i.TEXTURE_2D,j,G,st,I,0,w,V,null),st>>=1,I>>=1}}else if(Q.length>0&&$){lt&&mt&&e.texStorage2D(i.TEXTURE_2D,xt,G,Q[0].width,Q[0].height);for(let st=0,I=Q.length;st<I;st++)H=Q[st],lt?e.texSubImage2D(i.TEXTURE_2D,st,0,0,w,V,H):e.texImage2D(i.TEXTURE_2D,st,G,w,V,H);A.generateMipmaps=!1}else lt?(mt&&e.texStorage2D(i.TEXTURE_2D,xt,G,O.width,O.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,w,V,O)):e.texImage2D(i.TEXTURE_2D,0,G,w,V,O);y(A,$)&&g(St),Ct.__version=yt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Lt(D,A,ot){if(A.image.length!==6)return;let St=gt(D,A),_t=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+ot);let yt=n.get(_t);if(_t.version!==yt.__version||St===!0){e.activeTexture(i.TEXTURE0+ot);let Ct=ge.getPrimaries(ge.workingColorSpace),At=A.colorSpace===kn?null:ge.getPrimaries(A.colorSpace),zt=A.colorSpace===kn||Ct===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let R=A.isCompressedTexture||A.image[0].isCompressedTexture,F=A.image[0]&&A.image[0].isDataTexture,O=[];for(let st=0;st<6;st++)!R&&!F?O[st]=x(A.image[st],!1,!0,s.maxCubemapSize):O[st]=F?A.image[st].image:A.image[st],O[st]=ne(A,O[st]);let $=O[0],w=m($)||a,V=r.convert(A.format,A.colorSpace),G=r.convert(A.type),H=v(A.internalFormat,V,G,A.colorSpace),Q=a&&A.isVideoTexture!==!0,lt=yt.__version===void 0||St===!0,mt=b(A,$,w);J(i.TEXTURE_CUBE_MAP,A,w);let xt;if(R){Q&&lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,H,$.width,$.height);for(let st=0;st<6;st++){xt=O[st].mipmaps;for(let I=0;I<xt.length;I++){let j=xt[I];A.format!==Zn?V!==null?Q?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,I,0,0,j.width,j.height,V,j.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,I,H,j.width,j.height,0,j.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,I,0,0,j.width,j.height,V,G,j.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,I,H,j.width,j.height,0,V,G,j.data)}}}else{xt=A.mipmaps,Q&&lt&&(xt.length>0&&mt++,e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,H,O[0].width,O[0].height));for(let st=0;st<6;st++)if(F){Q?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,O[st].width,O[st].height,V,G,O[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,H,O[st].width,O[st].height,0,V,G,O[st].data);for(let I=0;I<xt.length;I++){let tt=xt[I].image[st].image;Q?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,I+1,0,0,tt.width,tt.height,V,G,tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,I+1,H,tt.width,tt.height,0,V,G,tt.data)}}else{Q?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,V,G,O[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,H,V,G,O[st]);for(let I=0;I<xt.length;I++){let j=xt[I];Q?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,I+1,0,0,V,G,j.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,I+1,H,V,G,j.image[st])}}}y(A,w)&&g(i.TEXTURE_CUBE_MAP),yt.__version=_t.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function It(D,A,ot,St,_t,yt){let Ct=r.convert(ot.format,ot.colorSpace),At=r.convert(ot.type),zt=v(ot.internalFormat,Ct,At,ot.colorSpace);if(!n.get(A).__hasExternalTextures){let F=Math.max(1,A.width>>yt),O=Math.max(1,A.height>>yt);_t===i.TEXTURE_3D||_t===i.TEXTURE_2D_ARRAY?e.texImage3D(_t,yt,zt,F,O,A.depth,0,Ct,At,null):e.texImage2D(_t,yt,zt,F,O,0,Ct,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Ot(A)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,_t,n.get(ot).__webglTexture,0,re(A)):(_t===i.TEXTURE_2D||_t>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,St,_t,n.get(ot).__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(D,A,ot){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer&&!A.stencilBuffer){let St=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(ot||Ot(A)){let _t=A.depthTexture;_t&&_t.isDepthTexture&&(_t.type===Ni?St=i.DEPTH_COMPONENT32F:_t.type===ii&&(St=i.DEPTH_COMPONENT24));let yt=re(A);Ot(A)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,St,A.width,A.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,St,A.width,A.height)}else i.renderbufferStorage(i.RENDERBUFFER,St,A.width,A.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,D)}else if(A.depthBuffer&&A.stencilBuffer){let St=re(A);ot&&Ot(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,i.DEPTH24_STENCIL8,A.width,A.height):Ot(A)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,i.DEPTH24_STENCIL8,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,D)}else{let St=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let _t=0;_t<St.length;_t++){let yt=St[_t],Ct=r.convert(yt.format,yt.colorSpace),At=r.convert(yt.type),zt=v(yt.internalFormat,Ct,At,yt.colorSpace),R=re(A);ot&&Ot(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,R,zt,A.width,A.height):Ot(A)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,R,zt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,zt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qt(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),P(A.depthTexture,0);let St=n.get(A.depthTexture).__webglTexture,_t=re(A);if(A.depthTexture.format===es)Ot(A)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,St,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,St,0);else if(A.depthTexture.format===Ks)Ot(A)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,St,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function Wt(D){let A=n.get(D),ot=D.isWebGLCubeRenderTarget===!0;if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(ot)throw new Error("target.depthTexture not supported in Cube render targets");Qt(A.__webglFramebuffer,D)}else if(ot){A.__webglDepthbuffer=[];for(let St=0;St<6;St++)e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[St]),A.__webglDepthbuffer[St]=i.createRenderbuffer(),Xt(A.__webglDepthbuffer[St],D,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=i.createRenderbuffer(),Xt(A.__webglDepthbuffer,D,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function he(D,A,ot){let St=n.get(D);A!==void 0&&It(St.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ot!==void 0&&Wt(D)}function et(D){let A=D.texture,ot=n.get(D),St=n.get(A);D.addEventListener("dispose",B),D.isWebGLMultipleRenderTargets!==!0&&(St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture()),St.__version=A.version,o.memory.textures++);let _t=D.isWebGLCubeRenderTarget===!0,yt=D.isWebGLMultipleRenderTargets===!0,Ct=m(D)||a;if(_t){ot.__webglFramebuffer=[];for(let At=0;At<6;At++)if(a&&A.mipmaps&&A.mipmaps.length>0){ot.__webglFramebuffer[At]=[];for(let zt=0;zt<A.mipmaps.length;zt++)ot.__webglFramebuffer[At][zt]=i.createFramebuffer()}else ot.__webglFramebuffer[At]=i.createFramebuffer()}else{if(a&&A.mipmaps&&A.mipmaps.length>0){ot.__webglFramebuffer=[];for(let At=0;At<A.mipmaps.length;At++)ot.__webglFramebuffer[At]=i.createFramebuffer()}else ot.__webglFramebuffer=i.createFramebuffer();if(yt)if(s.drawBuffers){let At=D.texture;for(let zt=0,R=At.length;zt<R;zt++){let F=n.get(At[zt]);F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&D.samples>0&&Ot(D)===!1){let At=yt?A:[A];ot.__webglMultisampledFramebuffer=i.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let zt=0;zt<At.length;zt++){let R=At[zt];ot.__webglColorRenderbuffer[zt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ot.__webglColorRenderbuffer[zt]);let F=r.convert(R.format,R.colorSpace),O=r.convert(R.type),$=v(R.internalFormat,F,O,R.colorSpace,D.isXRRenderTarget===!0),w=re(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,w,$,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,ot.__webglColorRenderbuffer[zt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(ot.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt(ot.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,St.__webglTexture),J(i.TEXTURE_CUBE_MAP,A,Ct);for(let At=0;At<6;At++)if(a&&A.mipmaps&&A.mipmaps.length>0)for(let zt=0;zt<A.mipmaps.length;zt++)It(ot.__webglFramebuffer[At][zt],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,zt);else It(ot.__webglFramebuffer[At],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);y(A,Ct)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){let At=D.texture;for(let zt=0,R=At.length;zt<R;zt++){let F=At[zt],O=n.get(F);e.bindTexture(i.TEXTURE_2D,O.__webglTexture),J(i.TEXTURE_2D,F,Ct),It(ot.__webglFramebuffer,D,F,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,0),y(F,Ct)&&g(i.TEXTURE_2D)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(a?At=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(At,St.__webglTexture),J(At,A,Ct),a&&A.mipmaps&&A.mipmaps.length>0)for(let zt=0;zt<A.mipmaps.length;zt++)It(ot.__webglFramebuffer[zt],D,A,i.COLOR_ATTACHMENT0,At,zt);else It(ot.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,At,0);y(A,Ct)&&g(At),e.unbindTexture()}D.depthBuffer&&Wt(D)}function Et(D){let A=m(D)||a,ot=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let St=0,_t=ot.length;St<_t;St++){let yt=ot[St];if(y(yt,A)){let Ct=D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,At=n.get(yt).__webglTexture;e.bindTexture(Ct,At),g(Ct),e.unbindTexture()}}}function Dt(D){if(a&&D.samples>0&&Ot(D)===!1){let A=D.isWebGLMultipleRenderTargets?D.texture:[D.texture],ot=D.width,St=D.height,_t=i.COLOR_BUFFER_BIT,yt=[],Ct=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(D),zt=D.isWebGLMultipleRenderTargets===!0;if(zt)for(let R=0;R<A.length;R++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+R,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+R,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let R=0;R<A.length;R++){yt.push(i.COLOR_ATTACHMENT0+R),D.depthBuffer&&yt.push(Ct);let F=At.__ignoreDepthValues!==void 0?At.__ignoreDepthValues:!1;if(F===!1&&(D.depthBuffer&&(_t|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&(_t|=i.STENCIL_BUFFER_BIT)),zt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[R]),F===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ct]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ct])),zt){let O=n.get(A[R]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,ot,St,0,0,ot,St,_t,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),zt)for(let R=0;R<A.length;R++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+R,i.RENDERBUFFER,At.__webglColorRenderbuffer[R]);let F=n.get(A[R]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+R,i.TEXTURE_2D,F,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}}function re(D){return Math.min(s.maxSamples,D.samples)}function Ot(D){let A=n.get(D);return a&&D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Se(D){let A=o.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function ne(D,A){let ot=D.colorSpace,St=D.format,_t=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||D.format===lc||ot!==Kn&&ot!==kn&&(ge.getTransfer(ot)===Le?a===!1?t.has("EXT_sRGB")===!0&&St===Zn?(D.format=lc,D.minFilter=xn,D.generateMipmaps=!1):A=Io.sRGBToLinear(A):(St!==Zn||_t!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ot)),A}this.allocateTextureUnit=U,this.resetTextureUnits=k,this.setTexture2D=P,this.setTexture2DArray=Z,this.setTexture3D=Y,this.setTextureCube=W,this.rebindTextures=he,this.setupRenderTarget=et,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=It,this.useMultisampledRTT=Ot}function $g(i,t,e){let n=e.isWebGL2;function s(r,o=kn){let a,c=ge.getTransfer(o);if(r===zi)return i.UNSIGNED_BYTE;if(r===Qh)return i.UNSIGNED_SHORT_4_4_4_4;if(r===tu)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Cf)return i.BYTE;if(r===Pf)return i.SHORT;if(r===Vc)return i.UNSIGNED_SHORT;if(r===jh)return i.INT;if(r===ii)return i.UNSIGNED_INT;if(r===Ni)return i.FLOAT;if(r===rs)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Lf)return i.ALPHA;if(r===Zn)return i.RGBA;if(r===If)return i.LUMINANCE;if(r===Df)return i.LUMINANCE_ALPHA;if(r===es)return i.DEPTH_COMPONENT;if(r===Ks)return i.DEPTH_STENCIL;if(r===lc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Nf)return i.RED;if(r===eu)return i.RED_INTEGER;if(r===Uf)return i.RG;if(r===nu)return i.RG_INTEGER;if(r===iu)return i.RGBA_INTEGER;if(r===Ta||r===Aa||r===Ra||r===Ca)if(c===Le)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Ta)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Aa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ra)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ca)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Ta)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Aa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ra)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ca)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===El||r===Tl||r===Al||r===Rl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===El)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Tl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Al)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Rl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===su)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Cl||r===Pl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Cl)return c===Le?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Pl)return c===Le?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ll||r===Il||r===Dl||r===Nl||r===Ul||r===Ol||r===zl||r===Fl||r===kl||r===Bl||r===Hl||r===Vl||r===Gl||r===Wl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Ll)return c===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Il)return c===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Dl)return c===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Nl)return c===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ul)return c===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ol)return c===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===zl)return c===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Fl)return c===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===kl)return c===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Bl)return c===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Hl)return c===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Vl)return c===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Gl)return c===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Wl)return c===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Pa||r===Xl||r===ql)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Pa)return c===Le?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Xl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ql)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Of||r===Yl||r===$l||r===Zl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Pa)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Yl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===$l)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Zl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ts?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Mc=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},In=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zg={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,_=.005;l.inputState.pinching&&f>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new In;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Sc=class extends ri{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,_=null,x=e.getContextAttributes(),m=null,d=null,y=[],g=[],v=new Kt,b=null,M=new vn;M.layers.enable(1),M.viewport=new We;let E=new vn;E.layers.enable(2),E.viewport=new We;let B=[M,E],S=new Mc;S.layers.enable(1),S.layers.enable(2);let T=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let gt=y[J];return gt===void 0&&(gt=new Mr,y[J]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(J){let gt=y[J];return gt===void 0&&(gt=new Mr,y[J]=gt),gt.getGripSpace()},this.getHand=function(J){let gt=y[J];return gt===void 0&&(gt=new Mr,y[J]=gt),gt.getHandSpace()};function q(J){let gt=g.indexOf(J.inputSource);if(gt===-1)return;let wt=y[gt];wt!==void 0&&(wt.update(J.inputSource,J.frame,l||o),wt.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",U);for(let J=0;J<y.length;J++){let gt=g[J];gt!==null&&(g[J]=null,y[J].disconnect(gt))}T=null,z=null,t.setRenderTarget(m),p=null,f=null,u=null,s=null,d=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",k),s.addEventListener("inputsourceschange",U),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let gt={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new Mn(p.framebufferWidth,p.framebufferHeight,{format:Zn,type:zi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let gt=null,wt=null,Lt=null;x.depth&&(Lt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=x.stencil?Ks:es,wt=x.stencil?ts:ii);let It={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(It),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),d=new Mn(f.textureWidth,f.textureHeight,{format:Zn,type:zi,depthTexture:new nr(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let Xt=t.properties.get(d);Xt.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),dt.setContext(s),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(J){for(let gt=0;gt<J.removed.length;gt++){let wt=J.removed[gt],Lt=g.indexOf(wt);Lt>=0&&(g[Lt]=null,y[Lt].disconnect(wt))}for(let gt=0;gt<J.added.length;gt++){let wt=J.added[gt],Lt=g.indexOf(wt);if(Lt===-1){for(let Xt=0;Xt<y.length;Xt++)if(Xt>=g.length){g.push(wt),Lt=Xt;break}else if(g[Xt]===null){g[Xt]=wt,Lt=Xt;break}if(Lt===-1)break}let It=y[Lt];It&&It.connect(wt)}}let K=new X,P=new X;function Z(J,gt,wt){K.setFromMatrixPosition(gt.matrixWorld),P.setFromMatrixPosition(wt.matrixWorld);let Lt=K.distanceTo(P),It=gt.projectionMatrix.elements,Xt=wt.projectionMatrix.elements,Qt=It[14]/(It[10]-1),Wt=It[14]/(It[10]+1),he=(It[9]+1)/It[5],et=(It[9]-1)/It[5],Et=(It[8]-1)/It[0],Dt=(Xt[8]+1)/Xt[0],re=Qt*Et,Ot=Qt*Dt,Se=Lt/(-Et+Dt),ne=Se*-Et;gt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ne),J.translateZ(Se),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();let D=Qt+Se,A=Wt+Se,ot=re-ne,St=Ot+(Lt-ne),_t=he*Wt/A*D,yt=et*Wt/A*D;J.projectionMatrix.makePerspective(ot,St,_t,yt,D,A),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function Y(J,gt){gt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(gt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;S.near=E.near=M.near=J.near,S.far=E.far=M.far=J.far,(T!==S.near||z!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),T=S.near,z=S.far);let gt=J.parent,wt=S.cameras;Y(S,gt);for(let Lt=0;Lt<wt.length;Lt++)Y(wt[Lt],gt);wt.length===2?Z(S,M,E):S.projectionMatrix.copy(M.projectionMatrix),W(J,S,gt)};function W(J,gt,wt){wt===null?J.matrix.copy(gt.matrixWorld):(J.matrix.copy(wt.matrixWorld),J.matrix.invert(),J.matrix.multiply(gt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(gt.projectionMatrix),J.projectionMatrixInverse.copy(gt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=wr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)};let nt=null;function ht(J,gt){if(h=gt.getViewerPose(l||o),_=gt,h!==null){let wt=h.views;p!==null&&(t.setRenderTargetFramebuffer(d,p.framebuffer),t.setRenderTarget(d));let Lt=!1;wt.length!==S.cameras.length&&(S.cameras.length=0,Lt=!0);for(let It=0;It<wt.length;It++){let Xt=wt[It],Qt=null;if(p!==null)Qt=p.getViewport(Xt);else{let he=u.getViewSubImage(f,Xt);Qt=he.viewport,It===0&&(t.setRenderTargetTextures(d,he.colorTexture,f.ignoreDepthValues?void 0:he.depthStencilTexture),t.setRenderTarget(d))}let Wt=B[It];Wt===void 0&&(Wt=new vn,Wt.layers.enable(It),Wt.viewport=new We,B[It]=Wt),Wt.matrix.fromArray(Xt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Xt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),It===0&&(S.matrix.copy(Wt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Lt===!0&&S.cameras.push(Wt)}}for(let wt=0;wt<y.length;wt++){let Lt=g[wt],It=y[wt];Lt!==null&&It!==void 0&&It.update(Lt,gt,l||o)}nt&&nt(J,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),_=null}let dt=new fu;dt.setAnimationLoop(ht),this.setAnimationLoop=function(J){nt=J},this.dispose=function(){}}};function Kg(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,uu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,g,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),_(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,y,g):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===cn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===cn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=t.get(d).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let g=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*g,e(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,y,g){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=g*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),t.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===cn&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jg(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,g){let v=g.program;n.uniformBlockBinding(y,v)}function l(y,g){let v=s[y.id];v===void 0&&(_(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));let b=g.program;n.updateUBOMapping(y,b);let M=t.render.frame;r[y.id]!==M&&(f(y),r[y.id]=M)}function h(y){let g=u();y.__bindingPointIndex=g;let v=i.createBuffer(),b=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let g=s[y.id],v=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let M=0,E=v.length;M<E;M++){let B=Array.isArray(v[M])?v[M]:[v[M]];for(let S=0,T=B.length;S<T;S++){let z=B[S];if(p(z,M,S,b)===!0){let q=z.__offset,k=Array.isArray(z.value)?z.value:[z.value],U=0;for(let K=0;K<k.length;K++){let P=k[K],Z=x(P);typeof P=="number"||typeof P=="boolean"?(z.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,q+U,z.__data)):P.isMatrix3?(z.__data[0]=P.elements[0],z.__data[1]=P.elements[1],z.__data[2]=P.elements[2],z.__data[3]=0,z.__data[4]=P.elements[3],z.__data[5]=P.elements[4],z.__data[6]=P.elements[5],z.__data[7]=0,z.__data[8]=P.elements[6],z.__data[9]=P.elements[7],z.__data[10]=P.elements[8],z.__data[11]=0):(P.toArray(z.__data,U),U+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,g,v,b){let M=y.value,E=g+"_"+v;if(b[E]===void 0)return typeof M=="number"||typeof M=="boolean"?b[E]=M:b[E]=M.clone(),!0;{let B=b[E];if(typeof M=="number"||typeof M=="boolean"){if(B!==M)return b[E]=M,!0}else if(B.equals(M)===!1)return B.copy(M),!0}return!1}function _(y){let g=y.uniforms,v=0,b=16;for(let E=0,B=g.length;E<B;E++){let S=Array.isArray(g[E])?g[E]:[g[E]];for(let T=0,z=S.length;T<z;T++){let q=S[T],k=Array.isArray(q.value)?q.value:[q.value];for(let U=0,K=k.length;U<K;U++){let P=k[U],Z=x(P),Y=v%b;Y!==0&&b-Y<Z.boundary&&(v+=b-Y),q.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=v,v+=Z.storage}}}let M=v%b;return M>0&&(v+=b-M),y.__size=v,y.__cache={},this}function x(y){let g={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(g.boundary=4,g.storage=4):y.isVector2?(g.boundary=8,g.storage=8):y.isVector3||y.isColor?(g.boundary=16,g.storage=12):y.isVector4?(g.boundary=16,g.storage=16):y.isMatrix3?(g.boundary=48,g.storage=48):y.isMatrix4?(g.boundary=64,g.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),g}function m(y){let g=y.target;g.removeEventListener("dispose",m);let v=o.indexOf(g.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[g.id]),delete s[g.id],delete r[g.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Cr=class{constructor(t={}){let{canvas:e=od(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let p=new Uint32Array(4),_=new Int32Array(4),x=null,m=null,d=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tn,this._useLegacyLights=!1,this.toneMapping=Oi,this.toneMappingExposure=1;let g=this,v=!1,b=0,M=0,E=null,B=-1,S=null,T=new We,z=new We,q=null,k=new Zt(0),U=0,K=e.width,P=e.height,Z=1,Y=null,W=null,nt=new We(0,0,K,P),ht=new We(0,0,K,P),dt=!1,J=new Ar,gt=!1,wt=!1,Lt=null,It=new Me,Xt=new Kt,Qt=new X,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function he(){return E===null?Z:1}let et=n;function Et(L,it){for(let ut=0;ut<L.length;ut++){let ft=L[ut],ct=e.getContext(ft,it);if(ct!==null)return ct}return null}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",I,!1),e.addEventListener("webglcontextcreationerror",j,!1),et===null){let it=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&it.shift(),et=Et(it,L),et===null)throw Et(it)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&et instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),et.getShaderPrecisionFormat===void 0&&(et.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Dt,re,Ot,Se,ne,D,A,ot,St,_t,yt,Ct,At,zt,R,F,O,$,w,V,G,H,Q,lt;function mt(){Dt=new g0(et),re=new h0(et,Dt,t),Dt.init(re),H=new $g(et,Dt,re),Ot=new qg(et,Dt,re),Se=new _0(et),ne=new Ng,D=new Yg(et,Dt,Ot,ne,re,H,Se),A=new f0(g),ot=new m0(g),St=new Ad(et,re),Q=new c0(et,Dt,St,re),_t=new x0(et,St,Se,Q),yt=new S0(et,_t,St,Se),w=new M0(et,re,D),F=new u0(ne),Ct=new Dg(g,A,ot,Dt,re,Q,F),At=new Kg(g,ne),zt=new Og,R=new Vg(Dt,re),$=new a0(g,A,ot,Ot,yt,f,c),O=new Xg(g,yt,re),lt=new Jg(et,Se,re,Ot),V=new l0(et,Dt,Se,re),G=new v0(et,Dt,Se,re),Se.programs=Ct.programs,g.capabilities=re,g.extensions=Dt,g.properties=ne,g.renderLists=zt,g.shadowMap=O,g.state=Ot,g.info=Se}mt();let xt=new Sc(g,et);this.xr=xt,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let L=Dt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Dt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(L){L!==void 0&&(Z=L,this.setSize(K,P,!1))},this.getSize=function(L){return L.set(K,P)},this.setSize=function(L,it,ut=!0){if(xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=L,P=it,e.width=Math.floor(L*Z),e.height=Math.floor(it*Z),ut===!0&&(e.style.width=L+"px",e.style.height=it+"px"),this.setViewport(0,0,L,it)},this.getDrawingBufferSize=function(L){return L.set(K*Z,P*Z).floor()},this.setDrawingBufferSize=function(L,it,ut){K=L,P=it,Z=ut,e.width=Math.floor(L*ut),e.height=Math.floor(it*ut),this.setViewport(0,0,L,it)},this.getCurrentViewport=function(L){return L.copy(T)},this.getViewport=function(L){return L.copy(nt)},this.setViewport=function(L,it,ut,ft){L.isVector4?nt.set(L.x,L.y,L.z,L.w):nt.set(L,it,ut,ft),Ot.viewport(T.copy(nt).multiplyScalar(Z).floor())},this.getScissor=function(L){return L.copy(ht)},this.setScissor=function(L,it,ut,ft){L.isVector4?ht.set(L.x,L.y,L.z,L.w):ht.set(L,it,ut,ft),Ot.scissor(z.copy(ht).multiplyScalar(Z).floor())},this.getScissorTest=function(){return dt},this.setScissorTest=function(L){Ot.setScissorTest(dt=L)},this.setOpaqueSort=function(L){Y=L},this.setTransparentSort=function(L){W=L},this.getClearColor=function(L){return L.copy($.getClearColor())},this.setClearColor=function(){$.setClearColor.apply($,arguments)},this.getClearAlpha=function(){return $.getClearAlpha()},this.setClearAlpha=function(){$.setClearAlpha.apply($,arguments)},this.clear=function(L=!0,it=!0,ut=!0){let ft=0;if(L){let ct=!1;if(E!==null){let Ht=E.texture.format;ct=Ht===iu||Ht===nu||Ht===eu}if(ct){let Ht=E.texture.type,Gt=Ht===zi||Ht===ii||Ht===Vc||Ht===ts||Ht===Qh||Ht===tu,ee=$.getClearColor(),jt=$.getClearAlpha(),$t=ee.r,oe=ee.g,ie=ee.b;Gt?(p[0]=$t,p[1]=oe,p[2]=ie,p[3]=jt,et.clearBufferuiv(et.COLOR,0,p)):(_[0]=$t,_[1]=oe,_[2]=ie,_[3]=jt,et.clearBufferiv(et.COLOR,0,_))}else ft|=et.COLOR_BUFFER_BIT}it&&(ft|=et.DEPTH_BUFFER_BIT),ut&&(ft|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",I,!1),e.removeEventListener("webglcontextcreationerror",j,!1),zt.dispose(),R.dispose(),ne.dispose(),A.dispose(),ot.dispose(),yt.dispose(),Q.dispose(),lt.dispose(),Ct.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",kt),xt.removeEventListener("sessionend",Yt),Lt&&(Lt.dispose(),Lt=null),fe.stop()};function st(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let L=Se.autoReset,it=O.enabled,ut=O.autoUpdate,ft=O.needsUpdate,ct=O.type;mt(),Se.autoReset=L,O.enabled=it,O.autoUpdate=ut,O.needsUpdate=ft,O.type=ct}function j(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function tt(L){let it=L.target;it.removeEventListener("dispose",tt),pt(it)}function pt(L){vt(L),ne.remove(L)}function vt(L){let it=ne.get(L).programs;it!==void 0&&(it.forEach(function(ut){Ct.releaseProgram(ut)}),L.isShaderMaterial&&Ct.releaseShaderCache(L))}this.renderBufferDirect=function(L,it,ut,ft,ct,Ht){it===null&&(it=Wt);let Gt=ct.isMesh&&ct.matrixWorld.determinant()<0,ee=Vn(L,it,ut,ft,ct);Ot.setMaterial(ft,Gt);let jt=ut.index,$t=1;if(ft.wireframe===!0){if(jt=_t.getWireframeAttribute(ut),jt===void 0)return;$t=2}let oe=ut.drawRange,ie=ut.attributes.position,me=oe.start*$t,De=(oe.start+oe.count)*$t;Ht!==null&&(me=Math.max(me,Ht.start*$t),De=Math.min(De,(Ht.start+Ht.count)*$t)),jt!==null?(me=Math.max(me,0),De=Math.min(De,jt.count)):ie!=null&&(me=Math.max(me,0),De=Math.min(De,ie.count));let Ge=De-me;if(Ge<0||Ge===1/0)return;Q.setup(ct,ft,ee,ut,jt);let Gn,Te=V;if(jt!==null&&(Gn=St.get(jt),Te=G,Te.setIndex(Gn)),ct.isMesh)ft.wireframe===!0?(Ot.setLineWidth(ft.wireframeLinewidth*he()),Te.setMode(et.LINES)):Te.setMode(et.TRIANGLES);else if(ct.isLine){let ce=ft.linewidth;ce===void 0&&(ce=1),Ot.setLineWidth(ce*he()),ct.isLineSegments?Te.setMode(et.LINES):ct.isLineLoop?Te.setMode(et.LINE_LOOP):Te.setMode(et.LINE_STRIP)}else ct.isPoints?Te.setMode(et.POINTS):ct.isSprite&&Te.setMode(et.TRIANGLES);if(ct.isBatchedMesh)Te.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else if(ct.isInstancedMesh)Te.renderInstances(me,Ge,ct.count);else if(ut.isInstancedBufferGeometry){let ce=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,fr=Math.min(ut.instanceCount,ce);Te.renderInstances(me,Ge,fr)}else Te.render(me,Ge)};function Tt(L,it,ut){L.transparent===!0&&L.side===Ln&&L.forceSinglePass===!1?(L.side=cn,L.needsUpdate=!0,On(L,it,ut),L.side=si,L.needsUpdate=!0,On(L,it,ut),L.side=Ln):On(L,it,ut)}this.compile=function(L,it,ut=null){ut===null&&(ut=L),m=R.get(ut),m.init(),y.push(m),ut.traverseVisible(function(ct){ct.isLight&&ct.layers.test(it.layers)&&(m.pushLight(ct),ct.castShadow&&m.pushShadow(ct))}),L!==ut&&L.traverseVisible(function(ct){ct.isLight&&ct.layers.test(it.layers)&&(m.pushLight(ct),ct.castShadow&&m.pushShadow(ct))}),m.setupLights(g._useLegacyLights);let ft=new Set;return L.traverse(function(ct){let Ht=ct.material;if(Ht)if(Array.isArray(Ht))for(let Gt=0;Gt<Ht.length;Gt++){let ee=Ht[Gt];Tt(ee,ut,ct),ft.add(ee)}else Tt(Ht,ut,ct),ft.add(Ht)}),y.pop(),m=null,ft},this.compileAsync=function(L,it,ut=null){let ft=this.compile(L,it,ut);return new Promise(ct=>{function Ht(){if(ft.forEach(function(Gt){ne.get(Gt).currentProgram.isReady()&&ft.delete(Gt)}),ft.size===0){ct(L);return}setTimeout(Ht,10)}Dt.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let Ft=null;function qt(L){Ft&&Ft(L)}function kt(){fe.stop()}function Yt(){fe.start()}let fe=new fu;fe.setAnimationLoop(qt),typeof self<"u"&&fe.setContext(self),this.setAnimationLoop=function(L){Ft=L,xt.setAnimationLoop(L),L===null?fe.stop():fe.start()},xt.addEventListener("sessionstart",kt),xt.addEventListener("sessionend",Yt),this.render=function(L,it){if(it!==void 0&&it.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(it),it=xt.getCamera()),L.isScene===!0&&L.onBeforeRender(g,L,it,E),m=R.get(L,y.length),m.init(),y.push(m),It.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),J.setFromProjectionMatrix(It),wt=this.localClippingEnabled,gt=F.init(this.clippingPlanes,wt),x=zt.get(L,d.length),x.init(),d.push(x),ye(L,it,0,g.sortObjects),x.finish(),g.sortObjects===!0&&x.sort(Y,W),this.info.render.frame++,gt===!0&&F.beginShadows();let ut=m.state.shadowsArray;if(O.render(ut,L,it),gt===!0&&F.endShadows(),this.info.autoReset===!0&&this.info.reset(),$.render(x,L),m.setupLights(g._useLegacyLights),it.isArrayCamera){let ft=it.cameras;for(let ct=0,Ht=ft.length;ct<Ht;ct++){let Gt=ft[ct];pe(x,L,Gt,Gt.viewport)}}else pe(x,L,it);E!==null&&(D.updateMultisampleRenderTarget(E),D.updateRenderTargetMipmap(E)),L.isScene===!0&&L.onAfterRender(g,L,it),Q.resetDefaultState(),B=-1,S=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,d.pop(),d.length>0?x=d[d.length-1]:x=null};function ye(L,it,ut,ft){if(L.visible===!1)return;if(L.layers.test(it.layers)){if(L.isGroup)ut=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(it);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||J.intersectsSprite(L)){ft&&Qt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(It);let Gt=yt.update(L),ee=L.material;ee.visible&&x.push(L,Gt,ee,ut,Qt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||J.intersectsObject(L))){let Gt=yt.update(L),ee=L.material;if(ft&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Qt.copy(L.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),Qt.copy(Gt.boundingSphere.center)),Qt.applyMatrix4(L.matrixWorld).applyMatrix4(It)),Array.isArray(ee)){let jt=Gt.groups;for(let $t=0,oe=jt.length;$t<oe;$t++){let ie=jt[$t],me=ee[ie.materialIndex];me&&me.visible&&x.push(L,Gt,me,ut,Qt.z,ie)}}else ee.visible&&x.push(L,Gt,ee,ut,Qt.z,null)}}let Ht=L.children;for(let Gt=0,ee=Ht.length;Gt<ee;Gt++)ye(Ht[Gt],it,ut,ft)}function pe(L,it,ut,ft){let ct=L.opaque,Ht=L.transmissive,Gt=L.transparent;m.setupLightsView(ut),gt===!0&&F.setGlobalState(g.clippingPlanes,ut),Ht.length>0&&be(ct,Ht,it,ut),ft&&Ot.viewport(T.copy(ft)),ct.length>0&&$e(ct,it,ut),Ht.length>0&&$e(Ht,it,ut),Gt.length>0&&$e(Gt,it,ut),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function be(L,it,ut,ft){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;let Ht=re.isWebGL2;Lt===null&&(Lt=new Mn(1,1,{generateMipmaps:!0,type:Dt.has("EXT_color_buffer_half_float")?rs:zi,minFilter:Sr,samples:Ht?4:0})),g.getDrawingBufferSize(Xt),Ht?Lt.setSize(Xt.x,Xt.y):Lt.setSize(Po(Xt.x),Po(Xt.y));let Gt=g.getRenderTarget();g.setRenderTarget(Lt),g.getClearColor(k),U=g.getClearAlpha(),U<1&&g.setClearColor(16777215,.5),g.clear();let ee=g.toneMapping;g.toneMapping=Oi,$e(L,ut,ft),D.updateMultisampleRenderTarget(Lt),D.updateRenderTargetMipmap(Lt);let jt=!1;for(let $t=0,oe=it.length;$t<oe;$t++){let ie=it[$t],me=ie.object,De=ie.geometry,Ge=ie.material,Gn=ie.group;if(Ge.side===Ln&&me.layers.test(ft.layers)){let Te=Ge.side;Ge.side=cn,Ge.needsUpdate=!0,sn(me,ut,ft,De,Ge,Gn),Ge.side=Te,Ge.needsUpdate=!0,jt=!0}}jt===!0&&(D.updateMultisampleRenderTarget(Lt),D.updateRenderTargetMipmap(Lt)),g.setRenderTarget(Gt),g.setClearColor(k,U),g.toneMapping=ee}function $e(L,it,ut){let ft=it.isScene===!0?it.overrideMaterial:null;for(let ct=0,Ht=L.length;ct<Ht;ct++){let Gt=L[ct],ee=Gt.object,jt=Gt.geometry,$t=ft===null?Gt.material:ft,oe=Gt.group;ee.layers.test(ut.layers)&&sn(ee,it,ut,jt,$t,oe)}}function sn(L,it,ut,ft,ct,Ht){L.onBeforeRender(g,it,ut,ft,ct,Ht),L.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ct.onBeforeRender(g,it,ut,ft,L,Ht),ct.transparent===!0&&ct.side===Ln&&ct.forceSinglePass===!1?(ct.side=cn,ct.needsUpdate=!0,g.renderBufferDirect(ut,it,ft,ct,L,Ht),ct.side=si,ct.needsUpdate=!0,g.renderBufferDirect(ut,it,ft,ct,L,Ht),ct.side=Ln):g.renderBufferDirect(ut,it,ft,ct,L,Ht),L.onAfterRender(g,it,ut,ft,ct,Ht)}function On(L,it,ut){it.isScene!==!0&&(it=Wt);let ft=ne.get(L),ct=m.state.lights,Ht=m.state.shadowsArray,Gt=ct.state.version,ee=Ct.getParameters(L,ct.state,Ht,it,ut),jt=Ct.getProgramCacheKey(ee),$t=ft.programs;ft.environment=L.isMeshStandardMaterial?it.environment:null,ft.fog=it.fog,ft.envMap=(L.isMeshStandardMaterial?ot:A).get(L.envMap||ft.environment),$t===void 0&&(L.addEventListener("dispose",tt),$t=new Map,ft.programs=$t);let oe=$t.get(jt);if(oe!==void 0){if(ft.currentProgram===oe&&ft.lightsStateVersion===Gt)return rn(L,ee),oe}else ee.uniforms=Ct.getUniforms(L),L.onBuild(ut,ee,g),L.onBeforeCompile(ee,g),oe=Ct.acquireProgram(ee,jt),$t.set(jt,oe),ft.uniforms=ee.uniforms;let ie=ft.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ie.clippingPlanes=F.uniform),rn(L,ee),ft.needsLights=fn(L),ft.lightsStateVersion=Gt,ft.needsLights&&(ie.ambientLightColor.value=ct.state.ambient,ie.lightProbe.value=ct.state.probe,ie.directionalLights.value=ct.state.directional,ie.directionalLightShadows.value=ct.state.directionalShadow,ie.spotLights.value=ct.state.spot,ie.spotLightShadows.value=ct.state.spotShadow,ie.rectAreaLights.value=ct.state.rectArea,ie.ltc_1.value=ct.state.rectAreaLTC1,ie.ltc_2.value=ct.state.rectAreaLTC2,ie.pointLights.value=ct.state.point,ie.pointLightShadows.value=ct.state.pointShadow,ie.hemisphereLights.value=ct.state.hemi,ie.directionalShadowMap.value=ct.state.directionalShadowMap,ie.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,ie.spotShadowMap.value=ct.state.spotShadowMap,ie.spotLightMatrix.value=ct.state.spotLightMatrix,ie.spotLightMap.value=ct.state.spotLightMap,ie.pointShadowMap.value=ct.state.pointShadowMap,ie.pointShadowMatrix.value=ct.state.pointShadowMatrix),ft.currentProgram=oe,ft.uniformsList=null,oe}function Re(L){if(L.uniformsList===null){let it=L.currentProgram.getUniforms();L.uniformsList=Ys.seqWithValue(it.seq,L.uniforms)}return L.uniformsList}function rn(L,it){let ut=ne.get(L);ut.outputColorSpace=it.outputColorSpace,ut.batching=it.batching,ut.instancing=it.instancing,ut.instancingColor=it.instancingColor,ut.skinning=it.skinning,ut.morphTargets=it.morphTargets,ut.morphNormals=it.morphNormals,ut.morphColors=it.morphColors,ut.morphTargetsCount=it.morphTargetsCount,ut.numClippingPlanes=it.numClippingPlanes,ut.numIntersection=it.numClipIntersection,ut.vertexAlphas=it.vertexAlphas,ut.vertexTangents=it.vertexTangents,ut.toneMapping=it.toneMapping}function Vn(L,it,ut,ft,ct){it.isScene!==!0&&(it=Wt),D.resetTextureUnits();let Ht=it.fog,Gt=ft.isMeshStandardMaterial?it.environment:null,ee=E===null?g.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Kn,jt=(ft.isMeshStandardMaterial?ot:A).get(ft.envMap||Gt),$t=ft.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,oe=!!ut.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),ie=!!ut.morphAttributes.position,me=!!ut.morphAttributes.normal,De=!!ut.morphAttributes.color,Ge=Oi;ft.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ge=g.toneMapping);let Gn=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Te=Gn!==void 0?Gn.length:0,ce=ne.get(ft),fr=m.state.lights;if(gt===!0&&(wt===!0||L!==S)){let Tn=L===S&&ft.id===B;F.setState(ft,L,Tn)}let Ae=!1;ft.version===ce.__version?(ce.needsLights&&ce.lightsStateVersion!==fr.state.version||ce.outputColorSpace!==ee||ct.isBatchedMesh&&ce.batching===!1||!ct.isBatchedMesh&&ce.batching===!0||ct.isInstancedMesh&&ce.instancing===!1||!ct.isInstancedMesh&&ce.instancing===!0||ct.isSkinnedMesh&&ce.skinning===!1||!ct.isSkinnedMesh&&ce.skinning===!0||ct.isInstancedMesh&&ce.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&ce.instancingColor===!1&&ct.instanceColor!==null||ce.envMap!==jt||ft.fog===!0&&ce.fog!==Ht||ce.numClippingPlanes!==void 0&&(ce.numClippingPlanes!==F.numPlanes||ce.numIntersection!==F.numIntersection)||ce.vertexAlphas!==$t||ce.vertexTangents!==oe||ce.morphTargets!==ie||ce.morphNormals!==me||ce.morphColors!==De||ce.toneMapping!==Ge||re.isWebGL2===!0&&ce.morphTargetsCount!==Te)&&(Ae=!0):(Ae=!0,ce.__version=ft.version);let Je=ce.currentProgram;Ae===!0&&(Je=On(ft,it,ct));let Xi=!1,di=!1,pi=!1,ke=Je.getUniforms(),Wn=ce.uniforms;if(Ot.useProgram(Je.program)&&(Xi=!0,di=!0,pi=!0),ft.id!==B&&(B=ft.id,di=!0),Xi||S!==L){ke.setValue(et,"projectionMatrix",L.projectionMatrix),ke.setValue(et,"viewMatrix",L.matrixWorldInverse);let Tn=ke.map.cameraPosition;Tn!==void 0&&Tn.setValue(et,Qt.setFromMatrixPosition(L.matrixWorld)),re.logarithmicDepthBuffer&&ke.setValue(et,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&ke.setValue(et,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,di=!0,pi=!0)}if(ct.isSkinnedMesh){ke.setOptional(et,ct,"bindMatrix"),ke.setOptional(et,ct,"bindMatrixInverse");let Tn=ct.skeleton;Tn&&(re.floatVertexTextures?(Tn.boneTexture===null&&Tn.computeBoneTexture(),ke.setValue(et,"boneTexture",Tn.boneTexture,D)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ct.isBatchedMesh&&(ke.setOptional(et,ct,"batchingTexture"),ke.setValue(et,"batchingTexture",ct._matricesTexture,D));let qi=ut.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0&&re.isWebGL2===!0)&&w.update(ct,ut,Je),(di||ce.receiveShadow!==ct.receiveShadow)&&(ce.receiveShadow=ct.receiveShadow,ke.setValue(et,"receiveShadow",ct.receiveShadow)),ft.isMeshGouraudMaterial&&ft.envMap!==null&&(Wn.envMap.value=jt,Wn.flipEnvMap.value=jt.isCubeTexture&&jt.isRenderTargetTexture===!1?-1:1),di&&(ke.setValue(et,"toneMappingExposure",g.toneMappingExposure),ce.needsLights&&Ce(Wn,pi),Ht&&ft.fog===!0&&At.refreshFogUniforms(Wn,Ht),At.refreshMaterialUniforms(Wn,ft,Z,P,Lt),Ys.upload(et,Re(ce),Wn,D)),ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(Ys.upload(et,Re(ce),Wn,D),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&ke.setValue(et,"center",ct.center),ke.setValue(et,"modelViewMatrix",ct.modelViewMatrix),ke.setValue(et,"normalMatrix",ct.normalMatrix),ke.setValue(et,"modelMatrix",ct.matrixWorld),ft.isShaderMaterial||ft.isRawShaderMaterial){let Tn=ft.uniformsGroups;for(let An=0,pl=Tn.length;An<pl;An++)if(re.isWebGL2){let Yi=Tn[An];lt.update(Yi,Je),lt.bind(Yi,Je)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Je}function Ce(L,it){L.ambientLightColor.needsUpdate=it,L.lightProbe.needsUpdate=it,L.directionalLights.needsUpdate=it,L.directionalLightShadows.needsUpdate=it,L.pointLights.needsUpdate=it,L.pointLightShadows.needsUpdate=it,L.spotLights.needsUpdate=it,L.spotLightShadows.needsUpdate=it,L.rectAreaLights.needsUpdate=it,L.hemisphereLights.needsUpdate=it}function fn(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(L,it,ut){ne.get(L.texture).__webglTexture=it,ne.get(L.depthTexture).__webglTexture=ut;let ft=ne.get(L);ft.__hasExternalTextures=!0,ft.__hasExternalTextures&&(ft.__autoAllocateDepthBuffer=ut===void 0,ft.__autoAllocateDepthBuffer||Dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ft.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(L,it){let ut=ne.get(L);ut.__webglFramebuffer=it,ut.__useDefaultFramebuffer=it===void 0},this.setRenderTarget=function(L,it=0,ut=0){E=L,b=it,M=ut;let ft=!0,ct=null,Ht=!1,Gt=!1;if(L){let jt=ne.get(L);jt.__useDefaultFramebuffer!==void 0?(Ot.bindFramebuffer(et.FRAMEBUFFER,null),ft=!1):jt.__webglFramebuffer===void 0?D.setupRenderTarget(L):jt.__hasExternalTextures&&D.rebindTextures(L,ne.get(L.texture).__webglTexture,ne.get(L.depthTexture).__webglTexture);let $t=L.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Gt=!0);let oe=ne.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(oe[it])?ct=oe[it][ut]:ct=oe[it],Ht=!0):re.isWebGL2&&L.samples>0&&D.useMultisampledRTT(L)===!1?ct=ne.get(L).__webglMultisampledFramebuffer:Array.isArray(oe)?ct=oe[ut]:ct=oe,T.copy(L.viewport),z.copy(L.scissor),q=L.scissorTest}else T.copy(nt).multiplyScalar(Z).floor(),z.copy(ht).multiplyScalar(Z).floor(),q=dt;if(Ot.bindFramebuffer(et.FRAMEBUFFER,ct)&&re.drawBuffers&&ft&&Ot.drawBuffers(L,ct),Ot.viewport(T),Ot.scissor(z),Ot.setScissorTest(q),Ht){let jt=ne.get(L.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+it,jt.__webglTexture,ut)}else if(Gt){let jt=ne.get(L.texture),$t=it||0;et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,jt.__webglTexture,ut||0,$t)}B=-1},this.readRenderTargetPixels=function(L,it,ut,ft,ct,Ht,Gt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ee=ne.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Gt!==void 0&&(ee=ee[Gt]),ee){Ot.bindFramebuffer(et.FRAMEBUFFER,ee);try{let jt=L.texture,$t=jt.format,oe=jt.type;if($t!==Zn&&H.convert($t)!==et.getParameter(et.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ie=oe===rs&&(Dt.has("EXT_color_buffer_half_float")||re.isWebGL2&&Dt.has("EXT_color_buffer_float"));if(oe!==zi&&H.convert(oe)!==et.getParameter(et.IMPLEMENTATION_COLOR_READ_TYPE)&&!(oe===Ni&&(re.isWebGL2||Dt.has("OES_texture_float")||Dt.has("WEBGL_color_buffer_float")))&&!ie){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=L.width-ft&&ut>=0&&ut<=L.height-ct&&et.readPixels(it,ut,ft,ct,H.convert($t),H.convert(oe),Ht)}finally{let jt=E!==null?ne.get(E).__webglFramebuffer:null;Ot.bindFramebuffer(et.FRAMEBUFFER,jt)}}},this.copyFramebufferToTexture=function(L,it,ut=0){let ft=Math.pow(2,-ut),ct=Math.floor(it.image.width*ft),Ht=Math.floor(it.image.height*ft);D.setTexture2D(it,0),et.copyTexSubImage2D(et.TEXTURE_2D,ut,0,0,L.x,L.y,ct,Ht),Ot.unbindTexture()},this.copyTextureToTexture=function(L,it,ut,ft=0){let ct=it.image.width,Ht=it.image.height,Gt=H.convert(ut.format),ee=H.convert(ut.type);D.setTexture2D(ut,0),et.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,ut.flipY),et.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ut.premultiplyAlpha),et.pixelStorei(et.UNPACK_ALIGNMENT,ut.unpackAlignment),it.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,ft,L.x,L.y,ct,Ht,Gt,ee,it.image.data):it.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,ft,L.x,L.y,it.mipmaps[0].width,it.mipmaps[0].height,Gt,it.mipmaps[0].data):et.texSubImage2D(et.TEXTURE_2D,ft,L.x,L.y,Gt,ee,it.image),ft===0&&ut.generateMipmaps&&et.generateMipmap(et.TEXTURE_2D),Ot.unbindTexture()},this.copyTextureToTexture3D=function(L,it,ut,ft,ct=0){if(g.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ht=L.max.x-L.min.x+1,Gt=L.max.y-L.min.y+1,ee=L.max.z-L.min.z+1,jt=H.convert(ft.format),$t=H.convert(ft.type),oe;if(ft.isData3DTexture)D.setTexture3D(ft,0),oe=et.TEXTURE_3D;else if(ft.isDataArrayTexture||ft.isCompressedArrayTexture)D.setTexture2DArray(ft,0),oe=et.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}et.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,ft.flipY),et.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ft.premultiplyAlpha),et.pixelStorei(et.UNPACK_ALIGNMENT,ft.unpackAlignment);let ie=et.getParameter(et.UNPACK_ROW_LENGTH),me=et.getParameter(et.UNPACK_IMAGE_HEIGHT),De=et.getParameter(et.UNPACK_SKIP_PIXELS),Ge=et.getParameter(et.UNPACK_SKIP_ROWS),Gn=et.getParameter(et.UNPACK_SKIP_IMAGES),Te=ut.isCompressedTexture?ut.mipmaps[ct]:ut.image;et.pixelStorei(et.UNPACK_ROW_LENGTH,Te.width),et.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Te.height),et.pixelStorei(et.UNPACK_SKIP_PIXELS,L.min.x),et.pixelStorei(et.UNPACK_SKIP_ROWS,L.min.y),et.pixelStorei(et.UNPACK_SKIP_IMAGES,L.min.z),ut.isDataTexture||ut.isData3DTexture?et.texSubImage3D(oe,ct,it.x,it.y,it.z,Ht,Gt,ee,jt,$t,Te.data):ut.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),et.compressedTexSubImage3D(oe,ct,it.x,it.y,it.z,Ht,Gt,ee,jt,Te.data)):et.texSubImage3D(oe,ct,it.x,it.y,it.z,Ht,Gt,ee,jt,$t,Te),et.pixelStorei(et.UNPACK_ROW_LENGTH,ie),et.pixelStorei(et.UNPACK_IMAGE_HEIGHT,me),et.pixelStorei(et.UNPACK_SKIP_PIXELS,De),et.pixelStorei(et.UNPACK_SKIP_ROWS,Ge),et.pixelStorei(et.UNPACK_SKIP_IMAGES,Gn),ct===0&&ft.generateMipmaps&&et.generateMipmap(oe),Ot.unbindTexture()},this.initTexture=function(L){L.isCubeTexture?D.setTextureCube(L,0):L.isData3DTexture?D.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?D.setTexture2DArray(L,0):D.setTexture2D(L,0),Ot.unbindTexture()},this.resetState=function(){b=0,M=0,E=null,Ot.reset(),Q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Wc?"display-p3":"srgb",e.unpackColorSpace=ge.workingColorSpace===$o?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===tn?ns:ru}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ns?tn:Kn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},wc=class extends Cr{};wc.prototype.isWebGL1Renderer=!0;var as=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var ci=class extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bs=new Me,Bh=new Me,_o=[],Hh=new Jn,jg=new Me,xr=new xe,vr=new oi,ki=class extends xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ci(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),Hh.copy(t.boundingBox).applyMatrix4(Bs),this.boundingBox.union(Hh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),vr.copy(t.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(n),t.ray.intersectsSphere(vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bs),Bh.multiplyMatrices(n,Bs),xr.matrixWorld=Bh,xr.raycast(t,_o);for(let o=0,a=_o.length;o<a;o++){let c=_o[o];c.instanceId=r,c.object=this,e.push(c)}_o.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ci(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Pr=class extends Fi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Vh=new X,Gh=new X,Wh=new Me,tc=new os,yo=new oi,Ec=class extends yn{constructor(t=new ln,e=new Pr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Vh.fromBufferAttribute(e,s-1),Gh.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Vh.distanceTo(Gh);t.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(s),yo.radius+=r,t.ray.intersectsSphere(yo)===!1)return;Wh.copy(s).invert(),tc.copy(t.ray).applyMatrix4(Wh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new X,h=new X,u=new X,f=new X,p=this.isLineSegments?2:1,_=n.index,m=n.attributes.position;if(_!==null){let d=Math.max(0,o.start),y=Math.min(_.count,o.start+o.count);for(let g=d,v=y-1;g<v;g+=p){let b=_.getX(g),M=_.getX(g+1);if(l.fromBufferAttribute(m,b),h.fromBufferAttribute(m,M),tc.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let B=t.ray.origin.distanceTo(f);B<t.near||B>t.far||e.push({distance:B,point:u.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,o.start),y=Math.min(m.count,o.start+o.count);for(let g=d,v=y-1;g<v;g+=p){if(l.fromBufferAttribute(m,g),h.fromBufferAttribute(m,g+1),tc.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let M=t.ray.origin.distanceTo(f);M<t.near||M>t.far||e.push({distance:M,point:u.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Xh=new X,qh=new X,ko=class extends Ec{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Xh.fromBufferAttribute(e,s),qh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xh.distanceTo(qh);t.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Si=class extends Bn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Kt:new X);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new X,s=[],r=[],o=[],a=new X,c=new Me;for(let p=0;p<=t;p++){let _=p/t;s[p]=this.getTangentAt(_,new X)}r[0]=new X,o[0]=new X;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(Qe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,_))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Qe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],p*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Yc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var bo=new X,ec=new Yc,nc=new Yc,ic=new Yc,Bo=class extends Tc{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(bo.subVectors(s[0],s[1]).add(s[0]),l=bo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=bo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),_<1e-4&&(_=x),m<1e-4&&(m=x),ec.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,_,x,m),nc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,_,x,m),ic.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,_,x,m)}else this.curveType==="catmullrom"&&(ec.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),nc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ic.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ec.calc(c),nc.calc(c),ic.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Ac=class i extends ln{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let g=new X,v=new X,b=new X;for(let M=0;M<e.length;M+=3)p(e[M+0],g),p(e[M+1],v),p(e[M+2],b),c(g,v,b,y)}function c(y,g,v,b){let M=b+1,E=[];for(let B=0;B<=M;B++){E[B]=[];let S=y.clone().lerp(v,B/M),T=g.clone().lerp(v,B/M),z=M-B;for(let q=0;q<=z;q++)q===0&&B===M?E[B][q]=S:E[B][q]=S.clone().lerp(T,q/z)}for(let B=0;B<M;B++)for(let S=0;S<2*(M-B)-1;S++){let T=Math.floor(S/2);S%2===0?(f(E[B][T+1]),f(E[B+1][T]),f(E[B][T])):(f(E[B][T+1]),f(E[B+1][T+1]),f(E[B+1][T]))}}function l(y){let g=new X;for(let v=0;v<r.length;v+=3)g.x=r[v+0],g.y=r[v+1],g.z=r[v+2],g.normalize().multiplyScalar(y),r[v+0]=g.x,r[v+1]=g.y,r[v+2]=g.z}function h(){let y=new X;for(let g=0;g<r.length;g+=3){y.x=r[g+0],y.y=r[g+1],y.z=r[g+2];let v=m(y)/2/Math.PI+.5,b=d(y)/Math.PI+.5;o.push(v,1-b)}_(),u()}function u(){for(let y=0;y<o.length;y+=6){let g=o[y+0],v=o[y+2],b=o[y+4],M=Math.max(g,v,b),E=Math.min(g,v,b);M>.9&&E<.1&&(g<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,g){let v=y*3;g.x=t[v+0],g.y=t[v+1],g.z=t[v+2]}function _(){let y=new X,g=new X,v=new X,b=new X,M=new Kt,E=new Kt,B=new Kt;for(let S=0,T=0;S<r.length;S+=9,T+=6){y.set(r[S+0],r[S+1],r[S+2]),g.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),M.set(o[T+0],o[T+1]),E.set(o[T+2],o[T+3]),B.set(o[T+4],o[T+5]),b.copy(y).add(g).add(v).divideScalar(3);let z=m(b);x(M,T+0,y,z),x(E,T+2,g,z),x(B,T+4,v,z)}}function x(y,g,v,b){b<0&&y.x===1&&(o[g]=y.x-1),v.x===0&&v.z===0&&(o[g]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Ho=class i extends Ac{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Vo=class i extends ln{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new X,f=new X,p=[],_=[],x=[],m=[];for(let d=0;d<=n;d++){let y=[],g=d/n,v=0;d===0&&o===0?v=.5/e:d===n&&c===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let M=b/e;u.x=-t*Math.cos(s+M*r)*Math.sin(o+g*a),u.y=t*Math.cos(o+g*a),u.z=t*Math.sin(s+M*r)*Math.sin(o+g*a),_.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(M+v,1-g),y.push(l++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){let g=h[d][y+1],v=h[d][y],b=h[d+1][y],M=h[d+1][y+1];(d!==0||o>0)&&p.push(g,v,M),(d!==n-1||c<Math.PI)&&p.push(v,b,M)}this.setIndex(p),this.setAttribute("position",new Xe(_,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Go=class extends Fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ou,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Mo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Qg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ir=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rc=class extends ir{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kl,endingEnd:Kl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jl:r=t,a=2*e-n;break;case jl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Jl:o=t,c=2*n-e;break;case jl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(n-e)/(s-e),x=_*_,m=x*_,d=-f*m+2*f*x-f*_,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*_+1,g=(-1-p)*m+(1.5+p)*x+.5*_,v=p*m-p*x;for(let b=0;b!==a;++b)r[b]=d*o[h+b]+y*o[l+b]+g*o[c+b]+v*o[u+b];return r}},Cc=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Pc=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mo(e,this.TimeBufferType),this.values=Mo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Mo(t.times,Array),values:Mo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case wo:e=this.InterpolantFactoryMethodDiscrete;break;case Eo:e=this.InterpolantFactoryMethodLinear;break;case La:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wo;case this.InterpolantFactoryMethodLinear:return Eo;case this.InterpolantFactoryMethodSmooth:return La}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Qg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===La,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,p=u+n;for(let _=0;_!==n;++_){let x=e[u+_];if(x!==e[f+_]||x!==e[p+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Eo;var cs=class extends jn{};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=wo;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends jn{};Lc.prototype.ValueTypeName="color";var Ic=class extends jn{};Ic.prototype.ValueTypeName="number";var Dc=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)_n.slerpFlat(r,0,o,l-a,o,l,c);return r}},Lr=class extends jn{InterpolantFactoryMethodLinear(t){return new Dc(this.times,this.values,this.getValueSize(),t)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.DefaultInterpolation=Eo;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends jn{};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=wo;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends jn{};Nc.prototype.ValueTypeName="vector";var Uc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],_=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null}}},t1=new Uc,Oc=class{constructor(t){this.manager=t!==void 0?t:t1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var zc=class extends yn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}};var sc=new Me,Yh=new X,$h=new X,Fc=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Yh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yh),$h.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($h),e.updateMatrixWorld(),sc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var kc=class extends Fc{constructor(){super(new Fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wo=class extends zc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new kc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var $c="\\[\\]\\.:\\/",e1=new RegExp("["+$c+"]","g"),Zc="[^"+$c+"]",n1="[^"+$c.replace("\\.","")+"]",i1=/((?:WC+[\/:])*)/.source.replace("WC",Zc),s1=/(WCOD+)?/.source.replace("WCOD",n1),r1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zc),o1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zc),a1=new RegExp("^"+i1+s1+r1+o1+"$"),c1=["material","materials","bones","map"],Bc=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(e1,"")}static parseTrackName(t){let e=a1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);c1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Bc;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var j1=new Float32Array(1);var Xo=class{constructor(t,e,n=0,s=1/0){this.ray=new os(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Hc(t,this,n,e),n.sort(Zh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Hc(t[s],this,n,e);return n.sort(Zh),n}};function Zh(i,t){return i.distance-t.distance}function Hc(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)Hc(s[r],t,e,!0)}}var Ir=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Qe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var vu={type:"change"},Kc={type:"start"},_u={type:"end"},Ko=new os,yu=new Pn,l1=Math.cos(70*cu.DEG2RAD),Jo=class extends ri{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qn.ROTATE,MIDDLE:Qn.DOLLY,RIGHT:Qn.PAN},this.touches={ONE:li.ROTATE,TWO:li.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(w){w.addEventListener("keydown",yt),this._domElementKeyEvents=w},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",yt),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(vu),n.update(),r=s.NONE},this.update=(function(){let w=new X,V=new _n().setFromUnitVectors(t.up,new X(0,1,0)),G=V.clone().invert(),H=new X,Q=new _n,lt=new X,mt=2*Math.PI;return function(st=null){let I=n.object.position;w.copy(I).sub(n.target),w.applyQuaternion(V),a.setFromVector3(w),n.autoRotate&&r===s.NONE&&z(S(st)),n.enableDamping?(a.theta+=c.theta*n.dampingFactor,a.phi+=c.phi*n.dampingFactor):(a.theta+=c.theta,a.phi+=c.phi);let j=n.minAzimuthAngle,tt=n.maxAzimuthAngle;isFinite(j)&&isFinite(tt)&&(j<-Math.PI?j+=mt:j>Math.PI&&(j-=mt),tt<-Math.PI?tt+=mt:tt>Math.PI&&(tt-=mt),j<=tt?a.theta=Math.max(j,Math.min(tt,a.theta)):a.theta=a.theta>(j+tt)/2?Math.max(j,a.theta):Math.min(tt,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&M||n.object.isOrthographicCamera?a.radius=W(a.radius):a.radius=W(a.radius*l),w.setFromSpherical(a),w.applyQuaternion(G),I.copy(n.target).add(w),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),h.set(0,0,0));let pt=!1;if(n.zoomToCursor&&M){let vt=null;if(n.object.isPerspectiveCamera){let Tt=w.length();vt=W(Tt*l);let Ft=Tt-vt;n.object.position.addScaledVector(v,Ft),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let Tt=new X(b.x,b.y,0);Tt.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/l)),n.object.updateProjectionMatrix(),pt=!0;let Ft=new X(b.x,b.y,0);Ft.unproject(n.object),n.object.position.sub(Ft).add(Tt),n.object.updateMatrixWorld(),vt=w.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;vt!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(vt).add(n.object.position):(Ko.origin.copy(n.object.position),Ko.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Ko.direction))<l1?t.lookAt(n.target):(yu.setFromNormalAndCoplanarPoint(n.object.up,n.target),Ko.intersectPlane(yu,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/l)),n.object.updateProjectionMatrix(),pt=!0);return l=1,M=!1,pt||H.distanceToSquared(n.object.position)>o||8*(1-Q.dot(n.object.quaternion))>o||lt.distanceToSquared(n.target)>0?(n.dispatchEvent(vu),H.copy(n.object.position),Q.copy(n.object.quaternion),lt.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",zt),n.domElement.removeEventListener("pointerdown",ne),n.domElement.removeEventListener("pointercancel",A),n.domElement.removeEventListener("wheel",_t),n.domElement.removeEventListener("pointermove",D),n.domElement.removeEventListener("pointerup",A),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",yt),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,o=1e-6,a=new Ir,c=new Ir,l=1,h=new X,u=new Kt,f=new Kt,p=new Kt,_=new Kt,x=new Kt,m=new Kt,d=new Kt,y=new Kt,g=new Kt,v=new X,b=new Kt,M=!1,E=[],B={};function S(w){return w!==null?2*Math.PI/60*n.autoRotateSpeed*w:2*Math.PI/60/60*n.autoRotateSpeed}function T(w){let V=Math.abs(w)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*V)}function z(w){c.theta-=w}function q(w){c.phi-=w}let k=(function(){let w=new X;return function(G,H){w.setFromMatrixColumn(H,0),w.multiplyScalar(-G),h.add(w)}})(),U=(function(){let w=new X;return function(G,H){n.screenSpacePanning===!0?w.setFromMatrixColumn(H,1):(w.setFromMatrixColumn(H,0),w.crossVectors(n.object.up,w)),w.multiplyScalar(G),h.add(w)}})(),K=(function(){let w=new X;return function(G,H){let Q=n.domElement;if(n.object.isPerspectiveCamera){let lt=n.object.position;w.copy(lt).sub(n.target);let mt=w.length();mt*=Math.tan(n.object.fov/2*Math.PI/180),k(2*G*mt/Q.clientHeight,n.object.matrix),U(2*H*mt/Q.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(k(G*(n.object.right-n.object.left)/n.object.zoom/Q.clientWidth,n.object.matrix),U(H*(n.object.top-n.object.bottom)/n.object.zoom/Q.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function P(w){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?l/=w:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Z(w){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?l*=w:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Y(w,V){if(!n.zoomToCursor)return;M=!0;let G=n.domElement.getBoundingClientRect(),H=w-G.left,Q=V-G.top,lt=G.width,mt=G.height;b.x=H/lt*2-1,b.y=-(Q/mt)*2+1,v.set(b.x,b.y,1).unproject(n.object).sub(n.object.position).normalize()}function W(w){return Math.max(n.minDistance,Math.min(n.maxDistance,w))}function nt(w){u.set(w.clientX,w.clientY)}function ht(w){Y(w.clientX,w.clientX),d.set(w.clientX,w.clientY)}function dt(w){_.set(w.clientX,w.clientY)}function J(w){f.set(w.clientX,w.clientY),p.subVectors(f,u).multiplyScalar(n.rotateSpeed);let V=n.domElement;z(2*Math.PI*p.x/V.clientHeight),q(2*Math.PI*p.y/V.clientHeight),u.copy(f),n.update()}function gt(w){y.set(w.clientX,w.clientY),g.subVectors(y,d),g.y>0?P(T(g.y)):g.y<0&&Z(T(g.y)),d.copy(y),n.update()}function wt(w){x.set(w.clientX,w.clientY),m.subVectors(x,_).multiplyScalar(n.panSpeed),K(m.x,m.y),_.copy(x),n.update()}function Lt(w){Y(w.clientX,w.clientY),w.deltaY<0?Z(T(w.deltaY)):w.deltaY>0&&P(T(w.deltaY)),n.update()}function It(w){let V=!1;switch(w.code){case n.keys.UP:w.ctrlKey||w.metaKey||w.shiftKey?q(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):K(0,n.keyPanSpeed),V=!0;break;case n.keys.BOTTOM:w.ctrlKey||w.metaKey||w.shiftKey?q(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):K(0,-n.keyPanSpeed),V=!0;break;case n.keys.LEFT:w.ctrlKey||w.metaKey||w.shiftKey?z(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):K(n.keyPanSpeed,0),V=!0;break;case n.keys.RIGHT:w.ctrlKey||w.metaKey||w.shiftKey?z(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):K(-n.keyPanSpeed,0),V=!0;break}V&&(w.preventDefault(),n.update())}function Xt(w){if(E.length===1)u.set(w.pageX,w.pageY);else{let V=$(w),G=.5*(w.pageX+V.x),H=.5*(w.pageY+V.y);u.set(G,H)}}function Qt(w){if(E.length===1)_.set(w.pageX,w.pageY);else{let V=$(w),G=.5*(w.pageX+V.x),H=.5*(w.pageY+V.y);_.set(G,H)}}function Wt(w){let V=$(w),G=w.pageX-V.x,H=w.pageY-V.y,Q=Math.sqrt(G*G+H*H);d.set(0,Q)}function he(w){n.enableZoom&&Wt(w),n.enablePan&&Qt(w)}function et(w){n.enableZoom&&Wt(w),n.enableRotate&&Xt(w)}function Et(w){if(E.length==1)f.set(w.pageX,w.pageY);else{let G=$(w),H=.5*(w.pageX+G.x),Q=.5*(w.pageY+G.y);f.set(H,Q)}p.subVectors(f,u).multiplyScalar(n.rotateSpeed);let V=n.domElement;z(2*Math.PI*p.x/V.clientHeight),q(2*Math.PI*p.y/V.clientHeight),u.copy(f)}function Dt(w){if(E.length===1)x.set(w.pageX,w.pageY);else{let V=$(w),G=.5*(w.pageX+V.x),H=.5*(w.pageY+V.y);x.set(G,H)}m.subVectors(x,_).multiplyScalar(n.panSpeed),K(m.x,m.y),_.copy(x)}function re(w){let V=$(w),G=w.pageX-V.x,H=w.pageY-V.y,Q=Math.sqrt(G*G+H*H);y.set(0,Q),g.set(0,Math.pow(y.y/d.y,n.zoomSpeed)),P(g.y),d.copy(y);let lt=(w.pageX+V.x)*.5,mt=(w.pageY+V.y)*.5;Y(lt,mt)}function Ot(w){n.enableZoom&&re(w),n.enablePan&&Dt(w)}function Se(w){n.enableZoom&&re(w),n.enableRotate&&Et(w)}function ne(w){n.enabled!==!1&&(E.length===0&&(n.domElement.setPointerCapture(w.pointerId),n.domElement.addEventListener("pointermove",D),n.domElement.addEventListener("pointerup",A)),R(w),w.pointerType==="touch"?Ct(w):ot(w))}function D(w){n.enabled!==!1&&(w.pointerType==="touch"?At(w):St(w))}function A(w){F(w),E.length===0&&(n.domElement.releasePointerCapture(w.pointerId),n.domElement.removeEventListener("pointermove",D),n.domElement.removeEventListener("pointerup",A)),n.dispatchEvent(_u),r=s.NONE}function ot(w){let V;switch(w.button){case 0:V=n.mouseButtons.LEFT;break;case 1:V=n.mouseButtons.MIDDLE;break;case 2:V=n.mouseButtons.RIGHT;break;default:V=-1}switch(V){case Qn.DOLLY:if(n.enableZoom===!1)return;ht(w),r=s.DOLLY;break;case Qn.ROTATE:if(w.ctrlKey||w.metaKey||w.shiftKey){if(n.enablePan===!1)return;dt(w),r=s.PAN}else{if(n.enableRotate===!1)return;nt(w),r=s.ROTATE}break;case Qn.PAN:if(w.ctrlKey||w.metaKey||w.shiftKey){if(n.enableRotate===!1)return;nt(w),r=s.ROTATE}else{if(n.enablePan===!1)return;dt(w),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Kc)}function St(w){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;J(w);break;case s.DOLLY:if(n.enableZoom===!1)return;gt(w);break;case s.PAN:if(n.enablePan===!1)return;wt(w);break}}function _t(w){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(w.preventDefault(),n.dispatchEvent(Kc),Lt(w),n.dispatchEvent(_u))}function yt(w){n.enabled===!1||n.enablePan===!1||It(w)}function Ct(w){switch(O(w),E.length){case 1:switch(n.touches.ONE){case li.ROTATE:if(n.enableRotate===!1)return;Xt(w),r=s.TOUCH_ROTATE;break;case li.PAN:if(n.enablePan===!1)return;Qt(w),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case li.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;he(w),r=s.TOUCH_DOLLY_PAN;break;case li.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;et(w),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Kc)}function At(w){switch(O(w),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;Et(w),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;Dt(w),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Ot(w),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Se(w),n.update();break;default:r=s.NONE}}function zt(w){n.enabled!==!1&&w.preventDefault()}function R(w){E.push(w.pointerId)}function F(w){delete B[w.pointerId];for(let V=0;V<E.length;V++)if(E[V]==w.pointerId){E.splice(V,1);return}}function O(w){let V=B[w.pointerId];V===void 0&&(V=new Kt,B[w.pointerId]=V),V.set(w.pageX,w.pageY)}function $(w){let V=w.pointerId===E[0]?E[1]:E[0];return B[V]}n.domElement.addEventListener("contextmenu",zt),n.domElement.addEventListener("pointerdown",ne),n.domElement.addEventListener("pointercancel",A),n.domElement.addEventListener("wheel",_t,{passive:!1}),this.update()}};var we={uT:{value:0},uN:{value:0},uGrow:{value:0},uFold:{value:0},uFocus:{value:new X(0,0,60)},uRect:{value:new We(-640,-570,500,500)},uCut:{value:new We(0,0,-1,0)},uHQ:{value:0},uDet:{value:new X(0,0,1)}},bu=`
attribute float aId; varying float vId; varying vec3 vW;
uniform float uT,uGrow,uFold; uniform vec3 uFocus,uDet;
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
`,Mu=`
vec3 transformed=vec3(position);
#ifdef INST
 #ifdef SWING
  transformed.x+=aSw*sin(uT*9.+iPh*40.)*iMv*max(0.,.75-position.y)*.55;
  transformed.y+=abs(cos(uT*9.+iPh*40.))*iMv*.04;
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
`,h1=`
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
 q=instanceMatrix*q; vId=fract(aId+iPh*.731);
#endif
 vW=(modelMatrix*q).xyz;}
`,u1=`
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
 if(t3.y<=t) return d.y>0.?vec3(1.,.98,.92)*(1.-.25*smoothstep(0.,1.6,length(p.xz-sz.xz*.5))):vec3(.55,.40,.30);
 if(t3.z<=t){ // back wall: a dark sofa and a picture at home, stocked shelves in a shop
  if(shop>.5){ float row=floor(p.y/.55); vec2 q=vec2(floor(p.x/.38),row); float k=h2(q+r*31.); vec3 g=.5+.5*cos(6.283*(k+vec3(0.,.33,.67))); return mix(g*.75+.22,vec3(.42,.30,.22),step(.8,fract(p.y/.55))); }
  float sofa=step(p.y,1.)*step(sz.x*.18,p.x)*step(p.x,sz.x*.82); float pic=step(1.5,p.y)*step(p.y,2.2)*step(sz.x*.36,p.x)*step(p.x,sz.x*.62);
  return mix(mix(w,vec3(.36,.30,.42),sofa),vec3(.30,.45,.52),pic)*.9; }
 return w*.78; }
`,f1=`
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
  if(kd<2.5||kd>7.5){ // homes, homes with a shop below, and (8) glass office fronts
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
  }
 }
#endif
`,d1=`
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
`;function Sn(i={}){let t=new Go({vertexColors:!0,roughness:i.rough??.78,metalness:i.metal??0,envMapIntensity:1,side:i.double?Ln:si});return t.defines=Object.assign(t.defines||{},i.defs||{}),t.onBeforeCompile=e=>{Object.assign(e.uniforms,we),e.vertexShader=bu+e.vertexShader.replace("#include <begin_vertex>",Mu).replace("#include <color_vertex>",`#include <color_vertex>
#ifdef INST
 vColor*=mix(vec3(1.),iCol,aTint);
#endif`).replace("#include <project_vertex>",`#include <project_vertex>
`+h1),e.fragmentShader=u1+e.fragmentShader.replace("#include <color_fragment>",f1).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 if(gR>=0.) roughnessFactor=gR;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 if(gM>=0.) metalnessFactor=gM;`).replace("#include <opaque_fragment>",d1)},t.customProgramCacheKey=()=>"pbr"+JSON.stringify(i.defs||{}),t}function Jc(i={}){let t=new Rr({depthPacking:Gc});return t.defines=Object.assign(t.defines||{},i.defs||{}),t.onBeforeCompile=e=>{Object.assign(e.uniforms,we),e.vertexShader=bu+e.vertexShader.replace("#include <begin_vertex>",Mu)},t.customProgramCacheKey=()=>"dep"+JSON.stringify(i.defs||{}),t}var us={blending:Dr,blendEquation:bi,blendSrc:is,blendDst:ss,blendSrcAlpha:Nr,blendDstAlpha:sr,transparent:!0,depthWrite:!1},Su={...us,blendDst:sr},jo=class{constructor(t,e){this.r=t,this.samples=e;let n={minFilter:xn,magFilter:xn};this.rt=new Mn(4,4,{...n,samples:e,depthTexture:new nr(4,4,ii)}),this.r2=new Mn(4,4,{...n,depthBuffer:!1});let s="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",r={depthTest:!1,depthWrite:!1};this.m=new Ue({uniforms:{tC:{value:this.rt.texture},tD:{value:this.rt.depthTexture},uR:{value:new Kt(1,1)},uNF:{value:new Kt(1,100)},uP:{value:1},uN:we.uN,uIn:{value:0},uInk:{value:0},tB:{value:null},uBl:{value:0},tD2:{value:null},tA:{value:null},uAO:{value:0},uTilt:{value:0},uPx:{value:1}},vertexShader:s,...r,fragmentShader:`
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
}`}),this.f=new Ue({uniforms:{t:{value:this.r2.texture},uR:this.m.uniforms.uR},vertexShader:s,...r,fragmentShader:`
varying vec2 v; uniform sampler2D t; uniform vec2 uR;
void main(){ vec2 px=1./uR; vec4 c=texture2D(t,v);
 float a=texture2D(t,v+vec2(-.5,-.5)*px).a,b=texture2D(t,v+vec2(.5,-.5)*px).a,d=texture2D(t,v+vec2(-.5,.5)*px).a,e=texture2D(t,v+vec2(.5,.5)*px).a;
 float lo=min(c.a,min(min(a,b),min(d,e))),hi=max(c.a,max(max(a,b),max(d,e)));
 if(hi-lo<.035){gl_FragColor=vec4(c.rgb,1.);return;}
 vec2 g=vec2(-((a+b)-(d+e)),(a+d)-(b+e)); float q=max((a+b+d+e)*.03,.008); g=clamp(g/(min(abs(g.x),abs(g.y))+q),-6.,6.)*px;
 vec3 m=.5*(texture2D(t,v+g*(1./3.-.5)).rgb+texture2D(t,v+g*(2./3.-.5)).rgb);
 vec4 n1=texture2D(t,v-g*.5),n2=texture2D(t,v+g*.5); vec3 n=m*.5+.25*(n1.rgb+n2.rgb); float l=dot(n,vec3(.299,.587,.114));
 gl_FragColor=vec4(l<lo||l>hi?m:n,1.); }`}),this.a1=new Mn(4,4,{...n,depthBuffer:!1}),this.ap=new Ue({uniforms:{tD:{value:this.rt.depthTexture},uR:this.m.uniforms.uR,uNF:this.m.uniforms.uNF,uPx:this.m.uniforms.uPx},vertexShader:s,...r,fragmentShader:`
varying vec2 v; uniform sampler2D tD; uniform vec2 uR,uNF; uniform float uPx;
float lz(vec2 u){float d=texture2D(tD,u).x*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-d*(uNF.y-uNF.x));}
void main(){ vec2 px=1./uR; float z=lz(v),w0=1./z,o=0.; vec2 g=mod(floor(gl_FragCoord.xy),4.); float n=(g.x+g.y*4.)/16.;
 for(int i=0;i<7;i++){ float a=(float(i)+n)*.4488,R=.3+1.9*fract(float(i)*.618+n); vec2 q=vec2(cos(a),sin(a))*clamp(R*uPx/z,1.5,60.)*px;
  float za=lz(v+q),zb=lz(v-q),dd=((1./za+1./zb)*.5-w0)*z*z/R; float jump=max(abs(za-z),abs(zb-z))/R; o+=clamp(dd-.05,0.,.8)*(1.-smoothstep(1.6,3.4,jump)); }
 gl_FragColor=vec4(clamp(o*.42,0.,.8)); }`}),this.a2=this.a1.clone(),this.a4=new Ue({uniforms:{t:{value:this.a1.texture},d:{value:new Kt}},vertexShader:s,...r,fragmentShader:"varying vec2 v;uniform sampler2D t;uniform vec2 d;void main(){gl_FragColor=(texture2D(t,v+d*vec2(-.5,-.5))+texture2D(t,v+d*vec2(1.5,-.5))+texture2D(t,v+d*vec2(-.5,1.5))+texture2D(t,v+d*vec2(1.5,1.5)))*.25;}"}),this.b1=new Mn(4,4,{...n,depthBuffer:!1,type:rs}),this.b2=this.b1.clone(),this.t1=this.b1.clone(),this.bloom=!1,this.tilt=0,this.ao=1,this.gl=1,this.aoOK=!0,this.cp=new Ue({uniforms:{t:{value:this.rt.texture}},vertexShader:s,...r,fragmentShader:"varying vec2 v;uniform sampler2D t;void main(){gl_FragColor=vec4(texture2D(t,v).rgb,1.);}"}),this.bp=new Ue({uniforms:{t:{value:this.rt.texture},uN:we.uN},vertexShader:s,...r,fragmentShader:"varying vec2 v;uniform sampler2D t;uniform float uN;void main(){vec3 c=texture2D(t,v).rgb;float l=max(c.r,max(c.g,c.b));float th=mix(.93,.55,uN);gl_FragColor=vec4(c*smoothstep(th,th+.25,l),1.);}"}),this.bb=new Ue({uniforms:{t:{value:null},d:{value:new Kt}},vertexShader:s,...r,fragmentShader:"varying vec2 v;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.07;gl_FragColor=vec4(c,1.);}"}),this.s=new as,this.q=new xe(new ai(2,2),this.m),this.q.frustumCulled=!1,this.s.add(this.q),this.c=new tr,this.smooth=!0}aa(t){this.samples=this.rt.samples=t,this.rt.dispose()}size(t,e,n){this.rt.setSize(t,e),this.r2.setSize(t,e),this.bw=Math.max(1,t>>2),this.bh=Math.max(1,e>>2),this.b1.setSize(this.bw,this.bh),this.b2.setSize(this.bw,this.bh),this.t1.setSize(this.bw,this.bh);for(let s of[this.a1,this.a2])s.setSize(Math.max(1,t>>1),Math.max(1,e>>1));this.a4.uniforms.d.value.set(1/this.a1.width,1/this.a1.height),this.m.uniforms.uR.value.set(t,e),this.m.uniforms.uP.value=n}render(t,e){this.m.uniforms.uNF.value.set(e.near,e.far);let n=this.r;n.setRenderTarget(this.rt),n.render(t,e);let s=this.m.uniforms,r=this.q,o=(a,c)=>{r.material=this.bb;for(let l=0;l<c;l++)this.bb.uniforms.t.value=a.texture,this.bb.uniforms.d.value.set((1+l)/this.bw,0),n.setRenderTarget(this.b2),n.render(this.s,this.c),this.bb.uniforms.t.value=this.b2.texture,this.bb.uniforms.d.value.set(0,(1+l)/this.bh),n.setRenderTarget(a),n.render(this.s,this.c)};s.uAO.value=this.bloom&&this.aoOK?this.ao:0,s.uPx.value=this.bh*2/Math.tan(e.fov*Math.PI/360),s.uTilt.value=this.bloom?this.tilt:0,s.uBl.value=this.bloom?.8*this.gl:0,this.bloom&&s.uAO.value>0&&(r.material=this.ap,n.setRenderTarget(this.a1),n.render(this.s,this.c),r.material=this.a4,n.setRenderTarget(this.a2),n.render(this.s,this.c),s.tA.value=this.a2.texture),this.bloom&&(r.material=this.bp,n.setRenderTarget(this.b1),n.render(this.s,this.c),o(this.b1,3),s.tB.value=this.b1.texture,this.tilt>0&&(r.material=this.cp,n.setRenderTarget(this.t1),n.render(this.s,this.c),o(this.t1,1),s.tD2.value=this.t1.texture)),this.q.material=this.m,n.setRenderTarget(this.smooth?this.r2:null),n.render(this.s,this.c),this.smooth&&(this.q.material=this.f,n.setRenderTarget(null),n.render(this.s,this.c))}};var zr=new Set,jc=[],Qc=!1,Ru=0,rl=0;function ol(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length;zr.size&&zr.clear(),Ru=rl=0;let r=Cu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a=0,c=0,l=0;if(n&&(r=_1(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let f=e;f<s;f+=e){let p=i[f],_=i[f+1];p<a&&(a=p),_<c&&(c=_),p>h&&(h=p),_>u&&(u=_)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}for(wu(r,o,a,c,l);jc.length;)wu(jc.pop(),o,a,c,l);return o}function Cu(i,t,e,n,s){let r=null,o=I1(i,t,e,n);if(Ru+=s?Math.abs(o):-Math.abs(o),s===o>0)for(let a=t;a<e;a+=n)r=Au(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Au(a/n|0,i[a],i[a+1],r);return r&&Fr(r,r.next)&&(Br(r),r=r.next),r}function ds(i,t=i){let e=t===i,n=i,s;do s=!1,n!==n.next&&(zr.size===0||!zr.has(n))&&(Fr(n,n.next)||Oe(n.prev,n,n.next)===0)?((e||n===t)&&(t=n.prev),Qc=!0,Br(n),n=n.prev,s=!0):(e||n!==t)&&(n=n.next,s=!e);while(s||n!==t);return t}function wu(i,t,e,n,s){s&&T1(i,e,n,s);let r=i,o=!1,a=s?p1(i):!1,c=0;for(;i.prev!==i.next;){let l=i.prev,h=i.next,u=Oe(l,i,h);if(u<0&&(a||(s?g1(i,e,n,s):m1(i)))){t.push(l.i,i.i,h.i),c-=u,Br(i),i=h,r=h;continue}if(a=!1,i=h,i===r){if(Qc=!1,i=ds(i),Qc){r=i;continue}if(!o){i=x1(i,t),r=i,o=!0;continue}v1(i);break}}rl+=c}function p1(i){let t=i;do{if(Oe(t.prev,t,t.next)>=0)return!1;t=t.next}while(t!==i);return!0}function m1(i){let t=i.prev,e=i,n=i.next,s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),p=Math.max(a,c,l),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=f&&_.y>=u&&_.y<=p&&!(s===_.x&&a===_.y)&&na(s,a,r,c,o,l,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function g1(i,t,e,n){let s=i.prev,r=i,o=i.next,a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(a,c,l),_=Math.min(h,u,f),x=Math.max(a,c,l),m=Math.max(h,u,f),d=il(p,_,t,e,n),y=il(x,m,t,e,n),g=i.prevZ;for(;g&&g.z>=d;){if(g.x>=p&&g.x<=x&&g.y>=_&&g.y<=m&&g!==o&&!(a===g.x&&h===g.y)&&na(a,h,c,u,l,f,g.x,g.y)&&Oe(g.prev,g,g.next)>=0)return!1;g=g.prevZ}let v=i.nextZ;for(;v&&v.z<=y;){if(v.x>=p&&v.x<=x&&v.y>=_&&v.y<=m&&v!==o&&!(a===v.x&&h===v.y)&&na(a,h,c,u,l,f,v.x,v.y)&&Oe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function x1(i,t){let e=i,n=!1;do{let s=e.prev,r=e.next.next;Iu(s,e,e.next,r,!1)&&kr(s,r)&&kr(r,s)&&(t.push(s.i,e.i,r.i),rl+=Math.abs(Oe(s,e,r)),Br(e),Br(e.next),e=i=r,n=!0),e=e.next}while(e!==i);return n?ds(e):e}function v1(i){let t=i;do{let e=t.next.next;for(;e!==t.prev;){if(t.i!==e.i&&C1(t,e)){let n=Du(t,e);t=ds(t,t.next),n=ds(n,n.next),jc.push(n,t);return}e=e.next}t=t.next}while(t!==i)}var tl=!1;function _1(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Cu(i,a,c,n,!1);l===l.next&&zr.add(l),s.push(R1(l))}s.sort(y1),M1(i.length/n,t.length),Lu(e,e),tl=!0;for(let r=0;r<s.length;r++)e=b1(s[r],e);return tl=!1,ds(e)}function y1(i,t){return i.x-t.x||i.y-t.y||(i.next.y-i.y)/(i.next.x-i.x)-(t.next.y-t.y)/(t.next.x-t.x)}function b1(i,t){let e=w1(i,t);if(!e)return t;let n=Du(e,i),s=n.next;Lu(e,s.next),ds(n.prev,n);let r=e.prev;return Oe(r,e,i)===0&&(r.x-e.x)*(i.x-e.x)+(r.y-e.y)*(i.y-e.y)<0?e:ds(e,e.next)}var Pu=16,Ve=new Float64Array(0),ea=0,el=[],nl=[];function M1(i,t){let e=Math.ceil((i+2*t)/Pu)+t+2;Ve.length<e*4&&(Ve=new Float64Array(e*4)),ea=0}function Lu(i,t){let e=i;do{let n=ea++;el[n]=e;let s=e.x,r=e.y,o=e.x,a=e.y,c=0;do{let h=e.next;e.z=n,h.x<s&&(s=h.x),h.x>o&&(o=h.x),h.y<r&&(r=h.y),h.y>a&&(a=h.y),e=h}while(++c<Pu&&e!==t);nl[n]=e;let l=n*4;Ve[l]=s,Ve[l+1]=r,Ve[l+2]=o,Ve[l+3]=a}while(e!==t)}function S1(i,t){let e=i.z*4;t.x<Ve[e]&&(Ve[e]=t.x),t.y<Ve[e+1]&&(Ve[e+1]=t.y),t.x>Ve[e+2]&&(Ve[e+2]=t.x),t.y>Ve[e+3]&&(Ve[e+3]=t.y)}function Eu(i){let t=nl[i];for(;t.prev.next!==t;)t=t.next;return nl[i]=t,t}function Tu(i){let t=el[i];for(;t.prev.next!==t;)t=t.next;return el[i]=t,t}function w1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Fr(i,e))return e;for(let f=0,p=0;f<ea;f++,p+=4){if(s<Ve[p+1]||s>Ve[p+3]||Ve[p]>n||Ve[p+2]<=r)continue;let _=Eu(f);e=Tu(f);do{if(Fr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let x=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(x<=n&&x>r&&(r=x,o=e.x<e.next.x?e:e.next,x===n))return o}e=e.next}while(e!==_)}if(!o)return null;let a=o.x,c=o.y,l=Math.min(s,c),h=Math.max(s,c),u=1/0;for(let f=0,p=0;f<ea;f++,p+=4){if(Ve[p+2]<a||Ve[p]>n||Ve[p+3]<l||Ve[p+1]>h)continue;let _=Eu(f);e=Tu(f);do{if(n>=e.x&&e.x>=a&&n!==e.x&&na(s<c?n:r,s,a,c,s<c?r:n,s,e.x,e.y)){let x=Math.abs(s-e.y)/(n-e.x);(kr(e,i)||e.y===s&&e.next.y===s&&e.next.x>n)&&(x<u||x===u&&(e.x>o.x||e.x===o.x&&E1(o,e)))&&(o=e,u=x)}e=e.next}while(e!==_)}return o}function E1(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}var Dn=[],ar=[],fs=new Uint32Array(0),Ur=new Uint32Array(0),Or=new Uint32Array(256);function T1(i,t,e,n){let s=i,r=0;do s.z=il(s.x,s.y,t,e,n),Dn[r++]=s,s=s.next;while(s!==i);A1(r);let o=null;for(let a=0;a<r;a++){let c=Dn[a];c.prevZ=o,o&&(o.nextZ=c),o=c}o.nextZ=null,Dn.fill(null,0,r),ar.fill(null,0,r)}function A1(i){if(i<=32){for(let t=1;t<i;t++){let e=Dn[t],n=e.z,s=t-1;for(;s>=0&&Dn[s].z>n;)Dn[s+1]=Dn[s],s--;Dn[s+1]=e}return}fs.length<i&&(fs=new Uint32Array(i),Ur=new Uint32Array(i),ar=new Array(i));for(let t=0;t<i;t++)fs[t]=Dn[t].z;Qo(i,Dn,fs,ar,Ur,0),Qo(i,ar,Ur,Dn,fs,8),Qo(i,Dn,fs,ar,Ur,16),Qo(i,ar,Ur,Dn,fs,24)}function Qo(i,t,e,n,s,r){Or.fill(0);for(let a=0;a<i;a++)Or[e[a]>>>r&255]++;let o=0;for(let a=0;a<256;a++){let c=Or[a];Or[a]=o,o+=c}for(let a=0;a<i;a++){let c=e[a],l=Or[c>>>r&255]++;n[l]=t[a],s[l]=c}}function il(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function R1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function na(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function C1(i,t){let e=Fr(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0;return i.next.i!==t.i&&(e||kr(i,t)&&kr(t,i)&&(Oe(i.prev,i,t.prev)!==0||Oe(i,t.prev,t)!==0))&&!P1(i,t)&&(e||L1(i,t))}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Fr(i,t){return i.x===t.x&&i.y===t.y}function Iu(i,t,e,n,s=!0){let r=Oe(i,t,e),o=Oe(i,t,n),a=Oe(e,n,i),c=Oe(e,n,t);return(r>0&&o<0||r<0&&o>0)&&(a>0&&c<0||a<0&&c>0)?!0:s?!!(r===0&&ta(i,e,t)||o===0&&ta(i,n,t)||a===0&&ta(e,i,n)||c===0&&ta(e,t,n)):!1}function ta(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function P1(i,t){let e=Math.min(i.x,t.x),n=Math.max(i.x,t.x),s=Math.min(i.y,t.y),r=Math.max(i.y,t.y),o=i;do{let a=o.next;if(o.x>n&&a.x>n||o.x<e&&a.x<e||o.y>r&&a.y>r||o.y<s&&a.y<s){o=a;continue}if(o.i!==i.i&&a.i!==i.i&&o.i!==t.i&&a.i!==t.i&&Iu(o,a,i,t))return!0;o=a}while(o!==i);return!1}function kr(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function L1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do{let o=e.next;e.y>r!=o.y>r&&s<(o.x-e.x)*(r-e.y)/(o.y-e.y)+e.x&&(n=!n),e=o}while(e!==i);return n}function Du(i,t){let e=sl(i.i,i.x,i.y),n=sl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Au(i,t,e,n){let s=sl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Br(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ),tl&&S1(i.prev,i.next)}function sl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function I1(i,t,e,n){let s=i[t+1],r=0;for(let o=t,a=e-n;o<e;o+=n)r+=(i[a]-i[o])*(i[o+1]-s+(i[a+1]-s)),a=o;return r}var ia=new Zt,al={},ps=i=>Array.isArray(i)?i:al[i]?al[i]:(ia.set(i),al[i]=[ia.r,ia.g,ia.b]),cl=1,hi=()=>(cl=(cl*.61803398875+.137)%1,.04+cl*.92),Vt=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[],this.w=[],this.ct=[],this.x=[],this.t=[],this.sw=[],this.ctr=[9999,0],this.tint=0,this.swing=0,this.M=null,this.bev=0,this.fine=[]}at(t,e){return this.ctr=[t,e],this}xf(t=0,e=0,n=0,s=0){return this.M=[t,e,n,Math.cos(s),Math.sin(s)],this}v(t,e,n,s,r,o,a,c,l){let h=this.M;if(h){let u=t*h[3]+n*h[4],f=-t*h[4]+n*h[3];t=u+h[0],e+=h[1],n=f+h[2];let p=s*h[3]+o*h[4],_=-s*h[4]+o*h[3];s=p,o=_}return this.p.push(t,e,n),this.n.push(s,r,o),this.c.push(a[0],a[1],a[2]),this.i.push(c),this.ct.push(this.ctr[0],this.ctr[1]),this.t.push(this.tint),this.sw.push(this.swing),l?this.w.push(l[0],l[1],l[2],l[3]):this.w.push(0,0,0,0),this.p.length/3-1}quad(t,e,n,s,r,o={}){let a=e[0]-t[0],c=e[1]-t[1],l=e[2]-t[2],h=s[0]-t[0],u=s[1]-t[1],f=s[2]-t[2],p=c*f-l*u,_=l*h-a*f,x=a*u-c*h,m=Math.hypot(p,_,x)||1;p/=m,_/=m,x/=m,o.n&&([p,_,x]=o.n),r=ps(r);let d=o.id??hi(),y=o.w||[],g=this.v(...t,p,_,x,r,d,y[0]),v=this.v(...e,p,_,x,r,d,y[1]),b=this.v(...n,p,_,x,r,d,y[2]),M=this.v(...s,p,_,x,r,d,y[3]);return this.x.push(g,v,b,g,b,M),this}tri(t,e,n,s,r={}){let o=e[0]-t[0],a=e[1]-t[1],c=e[2]-t[2],l=n[0]-t[0],h=n[1]-t[1],u=n[2]-t[2],f=a*u-c*h,p=c*l-o*u,_=o*h-a*l,x=Math.hypot(f,p,_)||1;s=ps(s);let m=r.id??hi(),d=[f/x,p/x,_/x];return this.x.push(this.v(...t,...d,s,m),this.v(...e,...d,s,m),this.v(...n,...d,s,m)),this}box(t,e,n,s,r,o,a,c={}){let l=c.r||0,h=Math.cos(l),u=Math.sin(l),f=s/2,p=o/2,_=e,x=e+r,m=f*(c.tx??1),d=p*(c.tz??1),y=c.sh||0,g=(B,S,T)=>[t+B*h+T*u,S,n-B*u+T*h],v=c.top||a,b=c.win||0,M=Math.round(c.seed??Math.random()*90);if(this.bev&&!b&&c.topId===void 0&&!c.bot){let B=Math.min(this.bev,Math.min(s,r,o)*.24);if(B>.012){let S=[g(-f,_,p),g(f,_,p),g(f,_,-p),g(-f,_,-p),g(-m+y,x,d),g(m+y,x,d),g(m+y,x,-d),g(-m+y,x,-d)],T=[[0,1,5,4,a],[1,2,6,5,c.front||a],[2,3,7,6,a],[3,0,4,7,c.back||a],[4,5,6,7,v]],z=hi(),q={},k=[],U=(P,Z,Y)=>{let W=Math.hypot(Z[0]-P[0],Z[1]-P[1],Z[2]-P[2])||1,nt=Math.min(Y,W*.4)/W;return[(Z[0]-P[0])*nt,(Z[1]-P[1])*nt,(Z[2]-P[2])*nt]};T.forEach((P,Z)=>{let[Y,W,,nt]=P.slice(0,4).map(It=>S[It]),ht=[W[0]-Y[0],W[1]-Y[1],W[2]-Y[2]],dt=[nt[0]-Y[0],nt[1]-Y[1],nt[2]-Y[2]],J=[ht[1]*dt[2]-ht[2]*dt[1],ht[2]*dt[0]-ht[0]*dt[2],ht[0]*dt[1]-ht[1]*dt[0]],gt=Math.hypot(...J)||1;J=J.map(It=>It/gt),k.push(J);let wt=ps(P[4]),Lt=[0,1,2,3].map(It=>{let Xt=S[P[It]],Qt=S[P[(It+1)%4]],Wt=S[P[(It+3)%4]],he=Z<4&&It<2,et=he?It===0?U(Xt,Qt,B):[0,0,0]:U(Xt,Qt,B),Et=he?It===1?U(Xt,Wt,B):[0,0,0]:U(Xt,Wt,B),Dt=[Xt[0]+et[0]+Et[0],Xt[1]+et[1]+Et[1],Xt[2]+et[2]+Et[2]];return q[Z+"_"+P[It]]=this.v(...Dt,...J,wt,z)});this.x.push(Lt[0],Lt[1],Lt[2],Lt[0],Lt[2],Lt[3])});let K=(P,Z,Y,W)=>{let nt=q[P+"_"+W],ht=q[P+"_"+Y],dt=q[Z+"_"+Y],J=q[Z+"_"+W];this.x.push(nt,ht,dt,nt,dt,J)};K(0,1,1,5),K(1,2,2,6),K(2,3,3,7),K(3,0,0,4),K(0,4,5,4),K(1,4,6,5),K(2,4,7,6),K(3,4,4,7);for(let[P,Z,Y]of[[4,3,0],[5,0,1],[6,1,2],[7,2,3]])this.x.push(q[Z+"_"+P],q[Y+"_"+P],q["4_"+P]);return this}}let E=B=>b?[[0,0,M,b],[B,0,M,b],[B,r,M,b],[0,r,M,b]]:null;return this.quad(g(-f,_,p),g(f,_,p),g(m+y,x,d),g(-m+y,x,d),a,{w:E(s)}),this.quad(g(f,_,-p),g(-f,_,-p),g(-m+y,x,-d),g(m+y,x,-d),a,{w:E(s)}),this.quad(g(f,_,p),g(f,_,-p),g(m+y,x,-d),g(m+y,x,d),c.front||a,{w:E(o)}),this.quad(g(-f,_,-p),g(-f,_,p),g(-m+y,x,d),g(-m+y,x,-d),c.back||a,{w:E(o)}),this.quad(g(-m+y,x,d),g(m+y,x,d),g(m+y,x,-d),g(-m+y,x,-d),v,c.topId!==void 0?{id:c.topId}:{}),c.bot&&this.quad(g(-f,_,-p),g(f,_,-p),g(f,_,p),g(-f,_,p),a),this}bevel(t,e,n,s,r={}){let o=0,a=t.length;for(let v=0;v<a;v++){let[b,M]=t[(v+a-1)%a],[E,B]=t[v];o+=b*B-E*M}o>0&&(t=t.slice().reverse());let c=r.b||.35,l=[];for(let v=0;v<a;v++){let b=t[(v+a-1)%a],M=t[v],E=t[(v+1)%a],B=Math.hypot(M[0]-b[0],M[1]-b[1]),S=Math.hypot(E[0]-M[0],E[1]-M[1]);if(B<.05||S<.05)continue;let T=Math.min(c,B*.3),z=Math.min(c,S*.3),q=((M[0]-b[0])*(E[1]-M[1])-(M[1]-b[1])*(E[0]-M[0]))/(B*S);if(Math.abs(q)<.17){l.push(M);continue}l.push([M[0]-(M[0]-b[0])/B*T,M[1]-(M[1]-b[1])/B*T],[M[0]+(E[0]-M[0])/S*z,M[1]+(E[1]-M[1])/S*z])}let h=l.length;if(h<3)return this.prism(t,e,n,s,r);let u=(v,b)=>f(v,v.map((M,E)=>{let B=v[(E+h-1)%h],S=v[(E+1)%h],T=M[0]-B[0],z=M[1]-B[1],q=S[0]-M[0],k=S[1]-M[1],U=Math.hypot(T,z)||1,K=Math.hypot(q,k)||1;T/=U,z/=U,q/=K,k/=K;let P=z+k,Z=-(T+q),Y=Math.hypot(P,Z)||1,W=Math.max(.35,(z*P-T*Z)/Y);return[M[0]+P/Y*b/W,M[1]+Z/Y*b/W]})),f=(v,b)=>{for(let M=0;M<h;M++){let E=(M+1)%h;(v[E][0]-v[M][0])*(b[E][0]-b[M][0])+(v[E][1]-v[M][1])*(b[E][1]-b[M][1])<=0&&(b[M]=b[E]=[(b[M][0]+b[E][0])/2,(b[M][1]+b[E][1])/2])}return b},p=u(l,c),_=r.win||0,x=r.cw??.1,m=2.9+x*2.6,d=Math.round(r.seed??Math.random()*90)+x,y=n-c,g=0;for(let v=0;v<h;v++){let[b,M]=l[v],[E,B]=l[(v+1)%h],S=Math.hypot(E-b,B-M);if(S<.02)continue;let T=typeof s=="function"?s(v):s,z=S>1.6?_:0,q=Math.max(1,Math.round(S/m)),k=g*m,U=(g+q)*m;z&&r.out&&r.out.push({x:b,z:M,tx:(E-b)/S,tz:(B-M)/S,l:S,nc:q,cell:g}),this.quad([b,e,M],[E,e,B],[E,y,B],[b,y,M],T,{w:z?[[k,e,d,z],[U,e,d,z],[U,y,d,z],[k,y,d,z]]:null}),z&&(g+=q);let K=p[v],P=p[(v+1)%h];this.quad([b,y,M],[E,y,B],[P[0],n,P[1]],[K[0],n,K[1]],r.top||T,{})}if(r.top!==null&&this.flat(p,n,r.top||s,r.topW),r.par){let v=this.x.length,b=r.par,M=u(l,c+.24);for(let E=0;E<h;E++){let B=(E+1)%h,S=p[E],T=p[B],z=M[E],q=M[B];this.quad([S[0],n,S[1]],[T[0],n,T[1]],[T[0],n+b,T[1]],[S[0],n+b,S[1]],r.top||s),this.quad([q[0],n,q[1]],[z[0],n,z[1]],[z[0],n+b,z[1]],[q[0],n+b,q[1]],r.top||s),this.quad([S[0],n+b,S[1]],[T[0],n+b,T[1]],[q[0],n+b,q[1]],[z[0],n+b,z[1]],r.cap||"#ffffff")}this.fine.push([v,this.x.length])}return this}prism(t,e,n,s,r={}){let o=0,a=t.length;for(let u=0;u<a;u++){let[f,p]=t[(u+a-1)%a],[_,x]=t[u];o+=f*x-_*p}o>0&&(t=t.slice().reverse());let c=r.win||0,l=Math.round(r.seed??Math.random()*90),h=0;for(let u=0;u<a;u++){let[f,p]=t[u],[_,x]=t[(u+1)%a],m=Math.hypot(_-f,x-p);if(m<.05)continue;let d=typeof s=="function"?s(u):s;this.quad([f,e,p],[_,e,x],[_,n,x],[f,n,p],d,{w:c?[[h,e,l,c],[h+m,e,l,c],[h+m,n,l,c],[h,n,l,c]]:null}),h+=Math.ceil(m/3)*3}return r.top!==null&&this.flat(t,n,r.top||s,r.topW),this}court(t,e,n,s,r={}){let o=wi(t),a=t.map(([f,p])=>[o[0]+(f-o[0])*e,o[1]+(p-o[1])*e]),c=t.length,l=0;for(let f=0;f<c;f++){let[p,_]=t[(f+c-1)%c],[x,m]=t[f];l+=p*m-x*_}this.prism(t,0,n,s,{...r,top:null});let h=hi(),u=hi();this.flat(a,.3,"#b9d29a");for(let f=0;f<c;f++){let p=(f+1)%c,_=t[f],x=t[p],m=a[f],d=a[p],y=Math.hypot(d[0]-m[0],d[1]-m[1]),g=[[_[0],n,_[1]],[x[0],n,x[1]],[d[0],n,d[1]],[m[0],n,m[1]]],v=[[d[0],0,d[1]],[m[0],0,m[1]],[m[0],n,m[1]],[d[0],n,d[1]]],b=[[0,0,44,1],[y,0,44,1],[y,n,44,1],[0,n,44,1]];l>0?(this.quad(g[1],g[0],g[3],g[2],r.top,{id:h}),this.quad(v[1],v[0],v[3],v[2],s,{w:b,id:u})):(this.quad(...g,r.top,{id:h}),this.quad(...v,s,{w:b,id:u}))}return this}flat(t,e,n,s,r){let o=t.flat(),a=ol(o);n=ps(n),r=r??hi();let c=this.p.length/3;for(let[l,h]of t)this.v(l,typeof e=="function"?e(l,h):e,h,0,1,0,n,r,s);for(let l=0;l<a.length;l+=3){let[h,u,f]=[a[l],a[l+1],a[l+2]],[p,_]=t[h],[x,m]=t[u],[d,y]=t[f];(x-p)*(y-_)-(m-_)*(d-p)<0?this.x.push(c+h,c+u,c+f):this.x.push(c+h,c+f,c+u)}return this}cyl(t,e,n,s,r,o,a,c,l={}){c=ps(c);let h=hi(),u=l.axis,f=(x,m,d)=>{let y=Math.cos(x)*m,g=Math.sin(x)*m;return u==="z"?[t+y,e+g,n+d]:u==="x"?[t+d,e+y,n+g]:[t+y,e+d,n+g]},p=x=>{let m=Math.cos(x),d=Math.sin(x);return u==="z"?[m,d,0]:u==="x"?[0,m,d]:[m,0,d]},_=this.p.length/3;for(let x=0;x<=a;x++){let m=x/a*Math.PI*2;this.v(...f(m,s,0),...p(m),c,h),this.v(...f(m,r,o),...p(m),c,h)}for(let x=0;x<a;x++){let m=_+x*2;u?this.x.push(m,m+2,m+1,m+1,m+2,m+3):this.x.push(m,m+1,m+2,m+1,m+3,m+2)}if(l.cap!==!1){let x=ps(l.capCol||c),m=hi();for(let[d,y,g]of u?[[0,s,-1],[o,r,1]]:[[o,r,1]]){if(y<.01)continue;let v=u==="z"?[0,0,g]:u==="x"?[g,0,0]:[0,1,0],b=this.v(...f(0,0,d),...v,x,m);for(let M=0;M<=a;M++)this.v(...f(M/a*Math.PI*2,y,d),...v,x,m);for(let M=1;M<=a;M++)(u==="z"||u==="x"?g>0:!1)?this.x.push(b,b+M,b+M+1):this.x.push(b,b+M+1,b+M)}}return this}blob(t,e,n,s,r,o,a,c=1,l=1){a=ps(a);let h=new Ho(1,l),u=h.attributes.position,f=hi(),p=this.p.length/3;for(let _=0;_<u.count;_++){let x=u.getX(_),m=u.getY(_),d=u.getZ(_),y=c===0?1:1+.13*Math.sin(x*5+c)*Math.cos(d*4+c*2)+.08*Math.sin(m*7+c);this.v(t+x*s*y,e+m*r*y,n+d*o*y,x,m,d,a,f),this.x.push(p+_)}return this}ribbon(t,e,n,s,r,o){let a=hn(t,e/2,o),c=hn(t,-e/2,o);r=r??hi();for(let l=0;l<t.length-1;l++)this.quad([a[l][0],n,a[l][1]],[c[l][0],n,c[l][1]],[c[l+1][0],n,c[l+1][1]],[a[l+1][0],n,a[l+1][1]],s,{n:[0,1,0],id:r});return this}disc(t,e,n,s,r,o,a){let c=[];for(let l=0;l<r;l++)c.push([t+Math.cos(l/r*6.2832)*s,n+Math.sin(l/r*6.2832)*s]);return this.flat(c,e,o,null,a)}build(t){let e=new ln,n=(s,r,o,a=Float32Array)=>e.setAttribute(s,new He(new a(r),o));return n("position",this.p,3),n("normal",this.n,3),n("color",this.c,3),n("aId",this.i,1),t?(n("aTint",this.t,1),n("aSw",this.sw,1)):(n("aW",this.w,4),n("aC",this.ct,2)),e.setIndex(this.p.length/3>65535?new He(new Uint32Array(this.x),1):new He(new Uint16Array(this.x),1)),e}};function hn(i,t,e){let n=i.length,s=[];for(let r=0;r<n;r++){let o=i[r?r-1:e?n-2:0],a=i[r],c=i[r<n-1?r+1:e?1:n-1],l=a[0]-o[0],h=a[1]-o[1],u=c[0]-a[0],f=c[1]-a[1],p=Math.hypot(l,h),_=Math.hypot(u,f);p<1e-6?(l=u/_,h=f/_):(l/=p,h/=p),_<1e-6?(u=l,f=h):(u/=_,f/=_);let x=l+u,m=h+f,d=Math.hypot(x,m)||1;x/=d,m/=d;let y=Math.min(1.8,1/Math.max(.3,x*l+m*h));s.push([a[0]+m*t*y,a[1]-x*t*y])}return s}var ms=i=>{let t=[],e=0,n=0;for(let s=0;s<i.length;s+=2)e+=i[s],n+=i[s+1],t.push([e/2,n/2]);return t},wi=i=>{let t=0,e=0,n=0;for(let s=0;s<i.length;s++){let[r,o]=i[(s+i.length-1)%i.length],[a,c]=i[s],l=r*c-a*o;t+=l,e+=(r+a)*l,n+=(o+c)*l}return Math.abs(t)<1e-6?i[0]:[e/(3*t),n/(3*t),Math.abs(t/2)]},gs=i=>()=>(i=Math.imul(i^i>>>15,1|i),i^=i+Math.imul(i^i>>>7,61|i),((i^i>>>14)>>>0)/4294967296);var D1="#2b2a33",vs="#b4d0dc",le="#ffffff",Nn=(i,t,e,n,s=.22)=>{i.tint=0,i.cyl(t,n,e-s/2,n,n,s,9,D1,{axis:"z",capCol:"#8d8c94"})};function Hr(i,t,e,n,s,r,o){i.tint=1,i.box(0,n,0,t,s,e,r||le,o),i.tint=0}var cr=(i,t,e,n,s,r={})=>{let o=i.tint;i.tint=r.tint?1:0,i.box(t,e,n,.28,.55,.42,s),i.tint=0,i.blob(t+.02,e+.72,n,.15,.17,.14,"#8a5a3c",1,0),i.blob(t-.02,e+.8,n,.155,.12,.15,"#26202a",2,0),r.legs!==!1&&i.box(t+.25,e-.05,n,.5,.16,.36,r.pant||"#5b6377"),i.tint=o},un={car(){let i=new Vt;i.bev=.07,Hr(i,4.2,1.72,.32,.62,le,{tx:.98,tz:.95}),i.tint=0,i.box(-.25,.94,0,2.5,.56,1.6,vs,{tx:.68,tz:.84}),i.tint=1,i.box(-.27,1.49,0,1.66,.06,1.33,le),i.tint=0,i.box(2.08,.62,0,.06,.14,1.4,"#fff2c4"),i.box(-2.08,.62,0,.06,.14,1.4,"#d2473f"),i.box(2.06,.36,0,.1,.16,1.6,"#55545e"),i.box(-2.06,.36,0,.1,.16,1.6,"#55545e");for(let t of[1.35,-1.3])for(let e of[.78,-.78])Nn(i,t,e,.32);return i},micro(){let i=new Vt;i.bev=.07,Hr(i,4.6,1.75,.36,.75,le),i.tint=0,i.box(-.12,1.11,0,4.2,.62,1.66,vs,{tx:.9,tz:.9}),i.tint=1,i.box(-.15,1.72,0,3.75,.1,1.5,le);for(let t of[-1.1,.3])i.box(t,1.11,0,.1,.62,1.68,le,{tz:.92});i.tint=0,i.box(2.29,.62,0,.05,.16,1.4,"#fff2c4"),i.box(-2.29,.7,0,.05,.3,1.5,"#d2473f");for(let t of[1.45,-1.4])for(let e of[.8,-.8])Nn(i,t,e,.33);return i},cng(){let i=new Vt;i.bev=.07,i.tint=1,i.box(-.35,.3,0,1.9,.62,1.32,le),i.box(.95,.3,0,.75,.8,.95,le,{tx:.55,tz:.7}),i.box(-.3,1.62,0,2.05,.1,1.3,le,{tx:.94,tz:.9}),i.box(-1.24,.9,0,.1,.75,1.3,le),i.tint=0,i.box(.68,1,0,.06,.62,1.15,vs);for(let t of[.63,-.63]){for(let e=0;e<5;e++)i.box(-1+e*.38,.92,t,.05,.72,.04,"#2f5e41");i.box(-.25,1.24,t,1.7,.05,.04,"#2f5e41")}return cr(i,.28,.75,0,"#7a8fb0"),i.box(1.3,.72,0,.06,.16,.3,"#fff2c4"),i.box(-1.32,.48,0,.05,.14,1.1,"#d2473f"),Nn(i,1.12,0,.24,.16),Nn(i,-.95,.6,.26),Nn(i,-.95,-.6,.26),i},rick(){let i=new Vt;i.bev=.07;let t="#4a4754";i.cyl(1.35,.42,-.03,.42,.42,.06,14,"#5c5966",{axis:"z",capCol:"#cfc9b8"});for(let n of[.56,-.62])i.cyl(-.6,.42,n,.42,.42,.06,14,"#5c5966",{axis:"z",capCol:"#cfc9b8"});i.box(.35,.55,0,2,.06,.06,t),i.box(1.3,.5,0,.08,.72,.06,t),i.box(1.22,1.18,0,.06,.05,.55,t),i.box(.62,.85,0,.3,.08,.2,"#26202a"),i.box(-.62,.5,0,.85,.2,1.02,"#c33b4c",{front:"#e9b23c"}),i.box(-.68,.7,0,.55,.22,.95,"#3f7fae"),i.box(-.98,.7,0,.1,.7,.95,"#e25d8a"),i.tint=1;let e=[[-1.12,.95],[-1.2,1.5],[-1.02,1.92],[-.6,2.08],[-.12,1.98]];for(let n=0;n<4;n++){let[s,r]=e[n],[o,a]=e[n+1];i.quad([s,r,-.54],[s,r,.54],[o,a,.54],[o,a,-.54],n%2?"#ffffff":"#ffd9a8"),i.quad([s,r,.54],[s,r,-.54],[o,a,-.54],[o,a,.54],"#f3e6d8");for(let c of[.54,-.54]){let l=[[s,r,c],[-.62,.95,c],[o,a,c]];c>0?i.tri(l[0],l[1],l[2],"#ffe7c9"):i.tri(l[0],l[2],l[1],"#ffe7c9"),c>0?i.tri(l[0],l[2],l[1],"#ffe7c9"):i.tri(l[0],l[1],l[2],"#ffe7c9")}}return i.tint=0,i.box(-1.06,.5,0,.04,.42,.9,"#f2c54b"),cr(i,-.62,.92,.22,"#d8607e",{pant:"#7d4a78"}),cr(i,-.62,.92,-.22,"#5f9a86"),i.box(.66,.95,0,.3,.6,.38,"#e8e2d2",{sh:.16}),i.blob(.9,1.72,0,.15,.17,.14,"#7a4c31",1,0),i.blob(.88,1.8,0,.155,.11,.15,"#26202a",2,0),i.box(1.02,1.32,0,.5,.08,.4,"#7a4c31"),i.box(.68,.4,.1,.14,.55,.12,"#3f6f9c"),i.box(.8,.32,-.1,.14,.62,.12,"#3f6f9c"),i},auto(){let i=new Vt;i.bev=.07,i.tint=1,i.box(-.3,.34,0,2,.3,1.1,le),i.box(1,.34,0,.5,.95,.8,le,{tx:.5}),i.box(-.3,1.72,0,2.3,.08,1.15,le),i.tint=0;for(let[t,e]of[[.75,.5],[.75,-.5],[-1.3,.5],[-1.3,-.5]])i.box(t,.6,e,.05,1.14,.05,"#6b6876");return cr(i,.4,.72,0,"#8d9cc0"),cr(i,-.55,.72,.25,"#c96f4a"),cr(i,-.55,.72,-.25,"#87a95f"),i.box(-1,.64,0,.14,.7,1.05,"#b3364c"),Nn(i,1.15,0,.26,.12),Nn(i,-.95,.5,.28,.14),Nn(i,-.95,-.5,.28,.14),i},bus(){let i=new Vt;i.bev=.07,Hr(i,9.6,2.42,.5,.95,le),i.tint=0,i.box(0,1.45,0,9.5,.92,2.36,vs),i.tint=1,i.box(0,2.37,0,9.6,.42,2.42,le);for(let t=-4;t<=4;t++)i.box(t*1.05,1.45,0,.12,.92,2.42,le);i.tint=0,i.box(0,1.02,0,9.62,.2,2.44,"#f4ead0"),i.box(4.72,1.3,0,.2,1.15,2.2,"#8fa9ba"),i.box(4.8,.72,0,.08,.22,2,"#fff2c4"),i.box(-4.8,.8,0,.06,.3,2.1,"#d2473f"),i.box(2.9,.5,-1.22,.95,1.86,.06,"#4c4a58"),i.box(-1,2.79,0,3,.22,1.6,"#d9d2c2"),i.box(4.7,.42,0,.3,.24,2.4,"#55545e");for(let t of[3.1,-2.9])for(let e of[1.08,-1.08])Nn(i,t,e,.5,.3);return i.box(2.2,1,-1.32,.24,.9,.22,"#3f7fae"),i.blob(2.2,2.05,-1.34,.14,.16,.13,"#7a4c31",1,0),i},truck(){let i=new Vt;i.bev=.07,Hr(i,1.7,2.1,.6,1.5,le,{});let t=i.p;for(let e=0;e<t.length;e+=3)t[e]+=2.5;i.tint=0,i.box(3.2,1.35,0,.4,.6,1.8,vs),i.box(-.75,.75,0,4.7,.2,2.2,"#7b5b45"),i.tint=0;for(let e of[1.06,-1.06])i.box(-.75,.95,e,4.7,.85,.1,"#d9a441");i.box(-3.05,.95,0,.1,.85,2.2,"#c2573f"),i.box(1.55,.95,0,.1,1.1,2.2,"#4f8a6d"),i.box(-.8,.95,0,4.3,.62,1.9,"#b79a6d");for(let e of[2.5,-1.9])for(let n of[.95,-.95])Nn(i,e,n,.46,.28);return i},moto(){let i=new Vt;return i.bev=.07,Nn(i,.62,0,.3,.1),Nn(i,-.6,0,.3,.12),i.tint=1,i.box(.12,.5,0,.62,.28,.26,le,{tx:.8}),i.tint=0,i.box(-.42,.62,0,.72,.14,.26,"#26202a"),i.box(.55,.55,0,.08,.5,.08,"#6b6876"),i.box(.5,1,0,.06,.05,.62,"#6b6876"),i.box(-.18,.76,0,.26,.56,.4,"#4a6d8c",{sh:.1}),i.box(.14,.66,0,.44,.16,.34,"#5b6377"),i.box(.18,1.08,0,.46,.08,.5,"#4a6d8c"),i.tint=1,i.blob(-.04,1.5,0,.19,.2,.18,le,1,1),i.tint=0,i.box(-.56,.78,0,.24,.5,.38,"#c96f4a"),i.blob(-.54,1.43,0,.15,.17,.14,"#3b2a2a",1,0),i},amb(){let i=new Vt;i.bev=.07,Hr(i,4.9,1.8,.38,.85,le),i.tint=1,i.box(-.2,1.23,0,4.4,.95,1.74,le,{tx:.92,tz:.94}),i.tint=0,i.box(2,1.25,0,.3,.55,1.6,vs),i.box(0,.8,0,4.92,.16,1.82,"#d2473f"),i.box(1,2.18,0,.3,.16,1,"#d2473f");for(let t of[.89,-.89])i.box(-.8,1.35,t,.16,.56,.03,"#2f9e68"),i.box(-.8,1.55,t,.56,.16,.03,"#2f9e68");for(let t of[1.5,-1.5])for(let e of[.82,-.82])Nn(i,t,e,.35);return i},person(){let i=new Vt;return i.bev=.07,i.swing=.6,i.cyl(0,0,0,.2,.19,.8,8,"#4d5570",{cap:!1}),i.swing=0,i.tint=1,i.cyl(0,.74,0,.27,.15,.72,8,le),i.tint=0,i.blob(.01,1.6,0,.17,.185,.17,"#8a5a3c",0,1),i.blob(-.03,1.68,0,.178,.14,.178,"#26202a",0,1),i},woman(){let i=new Vt;return i.bev=.07,i.swing=.4,i.tint=1,i.cyl(0,0,0,.32,.15,1.42,9,le),i.swing=0,i.tint=0,i.blob(.03,1.55,0,.155,.17,.155,"#94623f",0,1),i.tint=1,i.blob(-.035,1.59,0,.185,.19,.185,"#f0f0f0",0,1),i},student(){let i=new Vt;return i.bev=.07,i.swing=.6,i.cyl(0,0,0,.18,.17,.64,8,"#33405f",{cap:!1}),i.swing=0,i.cyl(0,.6,0,.22,.13,.56,8,"#ffffff"),i.tint=1,i.box(-.2,.66,0,.18,.4,.3,le),i.tint=0,i.blob(.01,1.3,0,.155,.165,.155,"#8a5a3c",0,1),i.blob(-.03,1.37,0,.162,.125,.162,"#26202a",0,1),i},dog(){let i=new Vt;return i.bev=.07,i.tint=1,i.box(0,.3,0,.62,.25,.22,le),i.box(.36,.46,0,.22,.22,.18,le),i.tint=0,i.box(.5,.47,0,.12,.1,.1,"#3a3036"),i.tint=1,i.box(.32,.66,.06,.06,.1,.05,"#c9c0b4"),i.box(.32,.66,-.06,.06,.1,.05,"#c9c0b4"),i.box(-.36,.5,0,.07,.28,.06,le,{sh:-.08}),i.swing=.6,i.box(.24,0,.07,.07,.32,.06,le),i.box(-.24,0,-.07,.07,.32,.06,le),i.swing=-.6,i.box(.24,0,-.07,.07,.32,.06,le),i.box(-.24,0,.07,.07,.32,.06,le),i},coach(){let i=new Vt;i.bev=.07,i.box(0,.1,0,19.2,.7,2.5,"#6f7280"),i.box(0,.8,0,19.4,1,2.8,"#e9ebe8"),i.box(0,1.8,0,19.3,.95,2.74,"#5d7686"),i.box(0,2.75,0,19.4,.55,2.8,"#e9ebe8",{tz:.86}),i.box(0,1.55,0,19.44,.18,2.84,"#1f8a55"),i.box(0,.95,0,19.44,.1,2.84,"#d0453c");for(let t of[-7.2,-2.4,2.4,7.2])for(let e of[1.39,-1.39])i.box(t,.85,e,1.5,1.95,.05,"#d5d9d6"),i.box(t,1.7,e,1.1,.95,.07,"#5d7686");return i.box(-4,3.3,0,3,.3,1.7,"#c9ccc9"),i.box(4,3.3,0,3,.3,1.7,"#c9ccc9"),i},nose(){let i=new Vt;return i.bev=.07,i.box(0,.8,0,1.1,2.4,2.7,"#e9ebe8",{sh:-0,tx:.35,tz:.86}),i.box(.2,1.7,0,.9,1,2.3,"#33414d",{tx:.5}),i.box(.46,1,0,.2,.22,2.2,"#fff2c4"),i.box(.2,1.42,0,.85,.18,2.74,"#1f8a55",{tx:.9}),i},tree(){let i=new Vt;return i.bev=.07,i.box(0,0,0,.34,3,.34,"#7b6152",{tx:.7,tz:.7}),i.tint=1,i.blob(0,4.2,0,2.2,1.7,2.1,"#dcebcf",1,1),i.blob(1.3,4.3,-.6,1.2,1,1.2,le,6,1),i.blob(-.4,4.4,1.3,1.25,1.05,1.2,le,7,1),i.blob(.9,5.3,.5,1.5,1.25,1.5,"#f4fff0",3,1),i.blob(-1,4.9,-.7,1.3,1.1,1.3,"#e9f6e2",5,1),i},palm(){let i=new Vt;i.bev=.07,i.cyl(0,0,0,.2,.13,7,6,"#94816b"),i.tint=1;for(let t=0;t<9;t++){let e=t/9*6.283,n=Math.cos(e),s=Math.sin(e),r=7,o=[n*1.5,r+.55,s*1.5],a=[n*2.9,r-.55,s*2.9],c=.34;for(let l of[1,-1]){let h=[0,r,0],u=[o[0]-s*c*l,o[1],o[2]+n*c*l],f=[o[0]+s*c*l,o[1],o[2]-n*c*l];i.quad(h,u,a,f,le)}}return i},pole(){let i=new Vt;return i.bev=.07,i.box(0,0,0,.22,8.2,.22,"#a7a29a",{tx:.7,tz:.7}),i.box(0,7.2,0,.12,.12,1.7,"#8d877f"),i.box(0,6.4,0,.12,.12,1.2,"#8d877f"),i.box(.15,5,0,.3,.5,.34,"#c9c3b6"),i},lamp(){let i=new Vt;return i.bev=.07,i.cyl(0,0,0,.1,.07,7.4,6,"#77767f"),i.box(.8,7.3,0,1.7,.08,.1,"#77767f"),i.box(1.6,7.18,0,.6,.12,.26,"#ffedb0"),i},tank(){let i=new Vt;return i.bev=.07,i.cyl(0,0,0,.62,.62,1.3,10,"#4a4852",{cap:!1}),i.cyl(0,1.3,0,.62,.2,.3,10,"#5a5863"),i},stall(){let i=new Vt;i.bev=.07,i.box(0,0,0,2.2,.95,1.3,"#8a6a4e"),i.box(0,.95,0,2.3,.06,1.4,"#c39a6b");for(let[t,e]of[[1,.6],[1,-.6],[-1,.6],[-1,-.6]])i.box(t,.95,e,.07,1.35,.07,"#7b5b45");i.tint=1,i.box(0,2.3,0,2.9,.1,2.1,le,{tx:.9}),i.tint=0,i.cyl(.5,1,.2,.17,.15,.3,8,"#c9ccc9");for(let t=0;t<5;t++)i.cyl(-.7+t*.22,1,.4,.05,.06,.14,6,"#e8c08a");return i.box(-.4,1.4,-.55,1.2,.6,.12,"#e2574c"),i.box(0,.42,1.5,2.2,.08,.34,"#a77b52"),i.box(-.9,0,1.5,.08,.42,.3,"#7b5b45"),i.box(.9,0,1.5,.08,.42,.3,"#7b5b45"),i.box(-.35,.5,1.5,.28,.6,.4,"#7a8fb0"),i.blob(-.35,1.28,1.5,.14,.17,.14,"#8a5a3c",1,0),i.box(.45,.5,1.5,.28,.6,.4,"#b7604f"),i.blob(.45,1.28,1.5,.14,.17,.14,"#6f4630",1,0),i},cart(){let i=new Vt;return i.bev=.07,i.box(0,.7,0,1.7,.5,.95,"#e3b23c",{front:"#c33b4c"}),i.box(0,1.2,0,1.6,.42,.85,"#cfe0e6"),i.cyl(-.5,.36,.5,.36,.36,.05,12,"#5c5966",{axis:"z",capCol:"#cfc9b8"}),i.cyl(-.5,.36,-.55,.36,.36,.05,12,"#5c5966",{axis:"z",capCol:"#cfc9b8"}),i.box(.7,0,0,.08,.7,.08,"#7b5b45"),i.box(0,1.2,0,.06,1.2,.06,"#7b5b45"),i.tint=1,i.cyl(0,2.3,0,1.35,.05,.5,8,le),i.tint=0,i.blob(.2,1.7,.1,.35,.2,.3,"#e8c793",4,1),i}},xs=(i,t,e,n,s,r,o,a=0,c)=>()=>{let l=new Vt;return l.tint=1,l.box(0,e,0,i,n,t,le),l.tint=0,l.box(a,s,0,o,r,t*.92,vs),c&&(l.tint=1,l.box(a,s+r,0,o,.1,t*.94,le)),l},Vr={car:xs(4.2,1.72,.2,.74,.94,.58,2.1,-.25,1),micro:xs(4.6,1.75,.2,.9,1.1,.68,4,-.1,1),cng:xs(2.5,1.32,.2,.75,.95,.7,1.9,-.2,1),auto:xs(2.6,1.1,.3,.4,.7,1,1.9,-.2,1),bus:xs(9.6,2.42,.3,1.15,1.45,.92,9.5,0,1),truck:xs(6.4,2.1,.4,1.4,1.35,.6,1.4,2.5),amb:xs(4.9,1.8,.2,1.05,1.25,.9,4.2,-.2,1),rick(){let i=new Vt;return i.box(.2,.3,0,2.2,.3,.8,"#4a4754"),i.tint=1,i.box(-.7,.7,0,1,1.35,1,le,{tx:.8}),i.tint=0,i.box(.7,.5,0,.4,1.3,.4,"#e8e2d2"),i},moto(){let i=new Vt;return i.tint=1,i.box(0,.15,0,1.6,.55,.3,le),i.tint=0,i.box(-.2,.7,0,.4,.95,.4,"#4a6d8c"),i},person(){let i=new Vt;return i.box(0,0,0,.34,.78,.34,"#4d5570"),i.tint=1,i.box(0,.74,0,.46,.72,.5,le,{tx:.6,tz:.6}),i.tint=0,i.box(0,1.44,0,.28,.36,.28,"#3a2a2a"),i},woman(){let i=new Vt;return i.tint=1,i.box(0,0,0,.58,1.4,.58,le,{tx:.5,tz:.5}),i.box(-.02,1.4,0,.32,.36,.32,"#f0f0f0"),i.tint=0,i},student(){let i=new Vt;return i.box(0,0,0,.32,.62,.32,"#33405f"),i.box(0,.6,0,.4,.56,.4,"#ffffff",{tx:.6,tz:.6}),i.box(0,1.14,0,.28,.33,.28,"#3a2a2a"),i},tree(){let i=new Vt;return i.box(0,0,0,.34,3,.34,"#7b6152"),i.tint=1,i.blob(0,4.3,0,2.4,2,2.3,le,1,0),i.blob(.4,5.3,0,1.7,1.5,1.7,"#f4fff0",3,0),i}},Nu={heli(i){let t=new Vt;t.blob(.4,1.75,0,2.5,1.25,1.15,i,0,2),t.blob(1.55,1.95,0,1.5,.98,1,"#bfe0ec",0,2),t.box(.2,2.75,0,1.7,.45,.8,i,{tx:.7}),t.box(.2,3,0,.18,.3,.18,"#6b7486"),t.box(-4.2,1.7,0,5,.52,.5,i),t.box(-6.5,2,0,.9,1.7,.14,i,{tx:.6,sh:-.3}),t.box(-5.8,1.95,0,.6,.1,2,"#ffffff"),t.box(-.2,1.35,0,3.2,.16,2.36,"#ffffff");for(let e of[1.05,-1.05]){t.box(.3,0,e,4,.12,.14,"#4b5263");for(let n of[-.8,1.3])t.box(n,.1,e*.9,.1,.9,.1,"#4b5263")}return t},rotor(){let i=new Vt;for(let t of[0,Math.PI/2])i.xf(0,0,0,t),i.box(0,0,0,11.4,.07,.34,"#4b5263",{bot:1});return i.M=null,i.cyl(0,-.1,0,.28,.2,.3,8,"#6b7486"),i},tail(){let i=new Vt;return i.box(0,-.95,0,.16,1.9,.06,"#4b5263"),i.box(0,-.08,0,1.9,.16,.06,"#4b5263"),i},plane(i){let t=new Vt,e="#ffffff";t.cyl(-13,2.3,0,1.9,1.9,26,18,e,{axis:"x"}),t.blob(13,2.3,0,3.6,1.9,1.9,e,0,2),t.cyl(-21,2.3,0,.4,1.9,8.02,18,e,{axis:"x"}),t.box(14.7,2.75,0,1,.5,1.9,"#5f7f92",{tx:.5,tz:.8});for(let n of[1.9,-1.9])for(let s=0;s<22;s++)Math.abs(s-14.5)>0&&t.box(-10.5+s*1,2.55,n,.34,.5,.06,"#7fa3b5");t.box(-1,1.35,0,27,.5,3.5,i);for(let n of[1,-1]){let s=(r,o,a,c,l)=>{let[h,u,f]=r,[p,_,x]=o,m=[h,a,f*n],d=[u,a,f*n],y=[_,c,x*n],g=[p,c,x*n];n>0?t.quad(m,g,y,d,l):t.quad(d,y,g,m,l);let v=b=>[b[0],b[1]-.22,b[2]];n>0?t.quad(v(d),v(y),v(g),v(m),"#d9dee2"):t.quad(v(m),v(g),v(y),v(d),"#d9dee2"),t.quad(v(d),v(y),y,d,"#eceff1"),t.quad(v(y),v(d),d,y,"#eceff1")};s([-3,4.6,1.4],[-7.6,-4.9,17],1.7,2.9,"#eef1f3"),s([-19.6,-16.2,.4],[-21.6,-19.9,6.2],3.2,3.6,"#eef1f3"),t.cyl(-.2,1,n*5.6,.95,.85,3.6,12,i,{axis:"x",capCol:"#4b5263"}),t.box(1,1.7,n*5.6,2,.5,.3,e)}return t.box(-18.6,3.6,0,4.4,6,.32,i,{tx:.5,sh:-2.2}),t}},ui={car:["\u09AA\u09CD\u09B0\u09BE\u0987\u09AD\u09C7\u099F \u0995\u09BE\u09B0","Private car",["\u0997","\u0995","\u0996"],42,4.4,5,1],micro:["\u09AE\u09BE\u0987\u0995\u09CD\u09B0\u09CB\u09AC\u09BE\u09B8","Microbus",["\u099A"],38,4.8,10,1],cng:["\u09B8\u09BF\u098F\u09A8\u099C\u09BF \u0985\u099F\u09CB\u09B0\u09BF\u0995\u09B6\u09BE","CNG auto-rickshaw",["\u09A5"],32,3,3,1.05],rick:["\u09B0\u09BF\u0995\u09B6\u09BE","Rickshaw",null,12,3,2,1.12],auto:["\u09AC\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09BF \u09B0\u09BF\u0995\u09B6\u09BE","Battery rickshaw",null,19,3,5,1.08],bus:["\u09B2\u09CB\u0995\u09BE\u09B2 \u09AC\u09BE\u09B8","Local bus",["\u09AC"],32,10,42,1],truck:["\u099F\u09CD\u09B0\u09BE\u0995","Truck",["\u099F"],28,7,2,1],moto:["\u09AE\u09CB\u099F\u09B0\u09B8\u09BE\u0987\u0995\u09C7\u09B2","Motorcycle",["\u09B2","\u09B9"],46,2,2,1.1],amb:["\u0985\u09CD\u09AF\u09BE\u09AE\u09CD\u09AC\u09C1\u09B2\u09C7\u09A8\u09CD\u09B8","Ambulance",["\u099B"],44,5.2,5,1]};var Ei="#ffffff",Hi="#c99a66",Vi="#8a6345",Uu={cloth:["\u0995\u09BE\u09AA\u09A1\u09BC\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","Clothes rack","\u0997\u09C7\u099E\u09CD\u099C\u09BF, \u09B6\u09BE\u09B0\u09CD\u099F, \u09A5\u09CD\u09B0\u09BF \u09AA\u09BF\u09B8","T-shirts, shirts, three-piece sets"],fruit:["\u09AB\u09B2\u09C7\u09B0 \u09AD\u09CD\u09AF\u09BE\u09A8","Fruit van","\u0995\u09AE\u09B2\u09BE, \u0986\u09AA\u09C7\u09B2, \u09AA\u09C7\u09AF\u09BC\u09BE\u09B0\u09BE, \u0995\u09B2\u09BE","Oranges, apples, guavas, bananas"],shoe:["\u099C\u09C1\u09A4\u09BE \u09B8\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09C7\u09B2","Shoe stall","\u09B8\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09C7\u09B2, \u0995\u09C7\u09A1\u09B8, \u09A8\u09BE\u0997\u09B0\u09BE","Sandals, sneakers, nagra"],tea:["\u099F\u0982 \u09A6\u09CB\u0995\u09BE\u09A8","Tea stall","\u09A6\u09C1\u09A7 \u099A\u09BE, \u09B0\u0982 \u099A\u09BE, \u09AC\u09BF\u09B8\u09CD\u0995\u09C1\u099F","Milk tea, black tea, biscuits"],cover:["\u09AE\u09CB\u09AC\u09BE\u0987\u09B2\u09C7\u09B0 \u0995\u09AD\u09BE\u09B0","Phone covers","\u0995\u09AD\u09BE\u09B0, \u099A\u09BE\u09B0\u09CD\u099C\u09BE\u09B0, \u0987\u09AF\u09BC\u09BE\u09B0\u09AB\u09CB\u09A8","Covers, chargers, earphones"],jhal:["\u099D\u09BE\u09B2\u09AE\u09C1\u09A1\u09BC\u09BF","Jhalmuri","\u099D\u09BE\u09B2\u09AE\u09C1\u09A1\u09BC\u09BF, \u099A\u09BE\u09A8\u09BE\u099A\u09C1\u09B0, \u099B\u09CB\u09B2\u09BE","Spicy puffed rice, chanachur, chickpeas"],juice:["\u0986\u0996\u09C7\u09B0 \u09B0\u09B8","Sugarcane juice","\u09AC\u09B0\u09AB \u09A6\u09C7\u0993\u09AF\u09BC\u09BE \u0986\u0996\u09C7\u09B0 \u09B0\u09B8","Cold sugarcane juice"],bag:["\u09AC\u09CD\u09AF\u09BE\u0997\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","Bags","\u09AD\u09CD\u09AF\u09BE\u09A8\u09BF\u099F\u09BF \u09AC\u09CD\u09AF\u09BE\u0997, \u09B8\u09CD\u0995\u09C1\u09B2 \u09AC\u09CD\u09AF\u09BE\u0997","Handbags, school bags"],fuchka:["\u09AB\u09C1\u099A\u0995\u09BE \u099A\u099F\u09AA\u099F\u09BF","Fuchka cart","\u09AB\u09C1\u099A\u0995\u09BE, \u099A\u099F\u09AA\u099F\u09BF, \u09A6\u0987 \u09AB\u09C1\u099A\u0995\u09BE","Fuchka, chotpoti, yoghurt fuchka"],watch:["\u0998\u09A1\u09BC\u09BF \u0993 \u099A\u09B6\u09AE\u09BE","Watches and sunglasses","\u0998\u09A1\u09BC\u09BF, \u09B0\u09CB\u09A6\u099A\u09B6\u09AE\u09BE, \u09AC\u09C7\u09B2\u09CD\u099F","Watches, sunglasses, belts"],veg:["\u09B8\u09AC\u099C\u09BF\u09B0 \u09AD\u09CD\u09AF\u09BE\u09A8","Vegetable van","\u099F\u09AE\u09C7\u099F\u09CB, \u09B2\u09BE\u0989, \u09B6\u09BF\u09AE, \u09A7\u09A8\u09C7\u09AA\u09BE\u09A4\u09BE","Tomatoes, gourds, beans, coriander"],kebab:["\u0995\u09BE\u09AC\u09BE\u09AC \u0993 \u099A\u09BE\u09AA","Kebab grill","\u09B6\u09BF\u0995 \u0995\u09BE\u09AC\u09BE\u09AC, \u0997\u09B0\u09C1\u09B0 \u099A\u09BE\u09AA, \u09B2\u09C1\u099A\u09BF","Seekh kebab, beef chap, luchi"],toy:["\u0996\u09C7\u09B2\u09A8\u09BE\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","Toys and balloons","\u09AC\u09C7\u09B2\u09C1\u09A8, \u0997\u09BE\u09A1\u09BC\u09BF, \u09AA\u09C1\u09A4\u09C1\u09B2","Balloons, cars, dolls"],dab:["\u09A1\u09BE\u09AC\u09C7\u09B0 \u09AD\u09CD\u09AF\u09BE\u09A8","Green coconuts","\u0995\u099A\u09BF \u09A1\u09BE\u09AC","Fresh green coconuts"],rice:["\u09AD\u09BE\u09A4\u09C7\u09B0 \u09B9\u09CB\u099F\u09C7\u09B2","Street kitchen","\u09AD\u09BE\u09A4, \u09A1\u09BE\u09B2, \u09AD\u09B0\u09CD\u09A4\u09BE, \u09AE\u09BE\u099B","Rice, dal, bhorta, fish"],book:["\u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u09AC\u0987","Second-hand books","\u0997\u09B2\u09CD\u09AA, \u0989\u09AA\u09A8\u09CD\u09AF\u09BE\u09B8, \u0997\u09BE\u0987\u09A1, \u09AE\u09CD\u09AF\u09BE\u0997\u09BE\u099C\u09BF\u09A8","Novels, stories, guides, magazines"]},ze=(i,t,e,n,s)=>{let r=s?-.35:0;i.cyl(t,Math.max(0,r),e,.2,.17,.75,7,"#4d5570"),i.cyl(t,.7+r,e,.24,.15,.66,7,n),i.blob(t,1.52+r,e,.155,.17,.155,"#8a5a3c",0,1),i.blob(t-.02,1.6+r,e,.165,.12,.165,"#26202a",0,1)},_s=(i,t,e,n=2.5,s=1.35)=>{i.box(t,.4,e,.06,n-.1,.06,Vi),i.tint=1;let r=[t,n+.45,e];for(let o=0;o<8;o++){let a=o/8*6.2832,c=(o+1)/8*6.2832,l=[t+Math.cos(c)*s,n,e+Math.sin(c)*s],h=[t+Math.cos(a)*s,n,e+Math.sin(a)*s];i.tri(l,h,r,o%2?Ei:"#fff3d6",{id:.3+o%2*.2}),i.tri(h,l,r,"#e9e4da",{id:.3+o%2*.2})}i.tint=0},lr=(i,t=2.6,e=1.9,n=2.35)=>{for(let o of[e/2-.1,.1-e/2])for(let a of[t/2-.1,.1-t/2])i.box(o,0,a,.06,n+(o>0?-.2:.1),.06,Vi);i.tint=1;let s=[[e/2+.3,n-.25],[-e/2,n+.15]],r=(o,a,c)=>[s[o][0],s[o][1]+c,a];i.quad(r(0,t/2,.05),r(0,-t/2,.05),r(1,-t/2,.05),r(1,t/2,.05),Ei),i.quad(r(1,t/2,0),r(1,-t/2,0),r(0,-t/2,0),r(0,t/2,0),"#e3ded2"),i.quad(r(0,t/2,-.28),r(0,-t/2,-.28),r(0,-t/2,.05),r(0,t/2,.05),Ei),i.tint=0},sa=(i,t=.75,e=2.2,n=1,s=Hi)=>{i.box(0,t,0,n,.1,e,s);for(let r of[n/2-.08,.08-n/2])for(let o of[e/2-.1,.1-e/2])i.box(r,0,o,.08,t,.08,Vi)},Gr=(i,t=Hi)=>{i.box(0,.62,0,1.15,.12,2.1,t),i.box(.56,.74,0,.05,.16,2.1,t),i.box(-.56,.74,0,.05,.16,2.1,t);for(let[e,n]of[[.62,.5],[-.62,.5]])i.cyl(e-.03,.36,n,.36,.36,.06,12,"#3a3a45",{axis:"x",capCol:"#d9d4c6"});i.cyl(-.03,.3,-.85,.3,.3,.06,12,"#3a3a45",{axis:"x",capCol:"#d9d4c6"})},ti=(i,t,e,n,s=.13,r=.8)=>{for(let[o,a,c]of[[0,0,0],[.22,.05,0],[-.05,.22,0],[.2,.27,0],[.1,.13,.17]])i.blob(t+o-.1,r+s*.6+c,e+a-.1,s*1.12,s*1.12,s*1.12,n,0,0)},N1=i=>{let t=new Vt,e=/fruit|shoe|jhal|juice|fuchka|watch|dab/.test(i);return t.box(0,0,0,1.1,.85,2.1,{cloth:"#e58fb0",fruit:"#f29a3a",tea:"#7fb3cf",juice:"#69b08d",fuchka:"#f6cb4f",veg:"#8fbf58",kebab:"#3a3a45",dab:"#8fbf58",cover:"#2f3b68"}[i]||Hi),i!=="toy"&&i!=="veg"&&i!=="cover"&&(t.tint=1,e?t.cyl(-.3,2.4,0,1.35,.05,.5,7,Ei,{cap:!1}):t.box(0,2.3,0,2,.12,2.6,Ei),t.tint=0),t.box(-.85,0,.3,.36,1.7,.4,"#5b6f9a"),t};function ll(i,t){if(t)return N1(i);let e=new Vt,n=["#ef6a5a","#5b9bc4","#f6cb4f","#69b08d","#e58fb0","#f29a56","#8f7fc0"];if(i==="cloth"){lr(e),e.box(0,1.62,0,.05,.05,2.2,"#6b6876");for(let s=0;s<7;s++)e.box(0,.82,s*.32-.96,.42,.8,.13,n[s],{tx:.72});sa(e,.5,2.1,.7);for(let s=0;s<4;s++)e.box(0,.6,s*.5-.75,.5,.12+s%2*.07,.4,n[(s*2+1)%7]);ze(e,-.75,.6,"#f4f0e6")}else if(i==="fruit")Gr(e),ti(e,.25,-.75,"#f29a3a"),ti(e,.25,-.2,"#d8433a"),ti(e,.25,.35,"#a9cf5e"),ti(e,-.2,-.5,"#f6cb4f"),ti(e,-.2,.1,"#f29a3a"),ti(e,.1,.85,"#d8433a",.11),_s(e,-.35,0,2.6,1.45),ze(e,-.95,.4,"#7fb3cf");else if(i==="shoe"){e.box(0,0,0,1.3,.3,2.3,Ei),e.box(-.35,.3,0,.55,.3,2.3,Ei);for(let s=0;s<6;s++)for(let[r,o]of[[.3,.3],[-.35,.6]])e.box(r,o,s*.37-.98,.3,.1,.1,n[(s+(o>.5?3:0))%7]),e.box(r,o,s*.37-.84,.3,.1,.1,n[(s+(o>.5?3:0))%7]);_s(e,-.5,.7,2.5,1.2),ze(e,-1,-.3,"#ef6a5a",1)}else if(i==="tea"){lr(e,2.4,1.9),e.box(-.1,0,0,.9,.9,2,"#7fb3cf"),e.box(-.1,.9,0,1,.07,2.1,Hi),e.cyl(0,.97,-.55,.2,.16,.32,9,"#d9dcdc"),e.cyl(0,.97,-.05,.17,.13,.28,9,"#d9dcdc");for(let s=0;s<4;s++)e.cyl(.2,.97,.25+s*.17,.05,.06,.13,6,"#d98f4a");for(let s=0;s<5;s++)e.cyl(-.38,1,.1+s*.2,.08,.08,.28,7,n[s]);ze(e,-.8,0,"#f4f0e6"),e.box(1.5,.4,0,.34,.07,2.1,Hi);for(let s of[.9,-.9])e.box(1.5,0,s,.28,.4,.08,Vi);ze(e,1.5,.55,"#69b08d",1),ze(e,1.5,-.45,"#ef6a5a",1)}else if(i==="cover"){sa(e,.7,2,.8,Ei),e.box(-.35,.8,0,.06,1.35,2,"#2f3b68");for(let s=0;s<3;s++)for(let r=0;r<6;r++)e.box(-.3,.92+s*.4,r*.31-.78,.04,.3,.17,n[(r+s*2)%7]);for(let s=0;s<5;s++)e.box(.15,.8,s*.38-.76,.4,.06,.24,n[(s+3)%7]);ze(e,-.85,.5,"#f6cb4f")}else if(i==="jhal"){e.cyl(0,0,0,.3,.42,.8,9,Hi),e.cyl(0,.8,0,.62,.66,.12,14,"#f0e2c4"),e.cyl(0,.9,0,.36,.1,.35,10,"#fbeecb");for(let s=0;s<6;s++)e.cyl(Math.cos(s)*.47,.92,Math.sin(s)*.47,.08,.08,.2,7,n[s]);ze(e,-.8,0,"#69b08d"),_s(e,-.45,-.5,2.45,1.1)}else if(i==="juice"){Gr(e,"#69b08d"),e.box(0,.74,.3,.8,.55,.8,"#ef6a5a");for(let s of[1.3,1.52])e.cyl(-.25,s,.3,.11,.11,.55,10,"#d9dcdc",{axis:"x"});e.cyl(-.45,1.42,.3,.42,.42,.05,14,"#f6cb4f",{axis:"x"});for(let s=0;s<7;s++)e.box(-.3+s%3*.1,.8+(s/3|0)*.09,-.62,.07,.07,1.2,"#b9c96a");for(let s=0;s<3;s++)e.cyl(.4,.74,-.2-s*.22,.07,.09,.2,7,"#e2ecae");_s(e,-.4,-.3,2.6,1.3),ze(e,-1,.3,"#f29a56")}else if(i==="bag"){lr(e);for(let s of[1.75,1.15])for(let r=0;r<5;r++)e.box(-.1,s-.42,r*.46-.92,.2,.42,.36,n[(r*2+(s>1.5?0:3))%7]),e.box(-.1,s,r*.46-.92,.04,.2,.18,Vi);e.box(.2,0,0,.8,.35,2.2,Ei);for(let s=0;s<4;s++)e.box(.2,.35,s*.5-.75,.5,.36,.36,n[(s+2)%7]);ze(e,-.8,.2,"#8f7fc0")}else if(i==="fuchka"){Gr(e,"#f6cb4f"),e.box(-.05,.74,.1,.9,.62,1.3,"#dcebee"),e.blob(-.05,.98,.1,.36,.3,.55,"#eebf6e",4,1),e.box(.35,.74,-.75,.4,.18,.4,"#ef6a5a"),e.cyl(-.15,.74,-.75,.26,.3,.3,10,"#d9dcdc"),_s(e,-.1,.1,2.65,1.5),ze(e,-1,.1,"#ef6a5a");for(let s of[.6,-.6])e.cyl(1.4,0,s,.18,.2,.42,8,n[s>0?1:0]);ze(e,1.4,.6,"#e58fb0",1)}else if(i==="watch"){sa(e,.8,1.7,.8,"#2f3b68"),e.quad([.4,.92,.8],[.4,.92,-.8],[-.4,1.35,-.8],[-.4,1.35,.8],"#fffdf4");for(let s=0;s<3;s++)for(let r=0;r<6;r++)e.box(.22-s*.22,.99+s*.12,r*.26-.65,.1,.06,.14,s===1?"#26202a":n[r]);ze(e,-.8,0,"#fffdf4"),_s(e,-.5,.7,2.45,1.1)}else if(i==="veg"){Gr(e),ti(e,.3,-.8,"#e04b3c",.12),ti(e,.3,-.3,"#7fb04f",.13),ti(e,-.15,-.75,"#8a5aa8",.13);for(let s=0;s<5;s++)e.cyl(-.35,.82,.05+s*.17,.08,.06,.7,7,"#a9cf5e",{axis:"x"});ti(e,.35,.8,"#f4efe2",.12),ti(e,-.2,.95,"#69b04f",.12),ze(e,-1,0,"#c9a27a")}else if(i==="kebab"){lr(e,2.6,2),e.box(.1,.5,-.5,.8,.28,1.4,"#3a3a45"),e.box(.1,.78,-.5,.66,.05,1.25,"#ff8a4a");for(let s=0;s<6;s++)e.box(.1,.87,-1.05+s*.22,.85,.07,.07,"#9a4a2c");for(let s of[-1.1,.1])e.box(.1,0,s,.7,.5,.08,"#3a3a45");e.cyl(0,0,.75,.4,.45,.55,10,"#3a3a45"),e.cyl(0,.55,.75,.5,.5,.06,14,"#5a5a66"),e.cyl(0,.6,.75,.3,.3,.05,10,"#f6cb4f"),ze(e,-.8,0,"#fffdf4"),e.box(1.7,.68,0,.7,.06,1.8,"#dcebee"),e.box(1.7,0,0,.1,.68,.1,Vi),ze(e,2.3,.4,"#5b9bc4",1),ze(e,2.3,-.4,"#f6cb4f",1)}else if(i==="toy"){e.box(0,0,0,1.1,.12,2,"#7fb3cf");for(let s=0;s<5;s++)e.box(.2,.12,s*.4-.8,.34,.2,.22,n[s]),e.blob(-.25,.3,s*.4-.8,.15,.18,.15,n[(s+3)%7],0,1);ze(e,-.8,0,"#f6cb4f");for(let s=0;s<7;s++){let r=s/7*6.28;e.box(-.8+Math.cos(r)*.13,1.5,.3+Math.sin(r)*.13,.02,.9,.02,"#6b6876"),e.blob(-.8+Math.cos(r)*.36,2.55+s%3*.24,.3+Math.sin(r)*.36,.22,.27,.22,n[s],0,1)}}else if(i==="dab"){Gr(e);for(let s=0;s<14;s++)e.blob(s%3*.34-.34+(s>8?.15:0),.92+(s>8?.26:0),(s%9/3|0)*.42-.75+(s>8?.2:0),.2,.23,.2,s%4?"#8fbf58":"#a9cf5e",0,1);ze(e,-.95,.5,"#69b08d"),_s(e,-.4,.75,2.5,1.2)}else if(i==="rice"){lr(e,3,2.2,2.5),sa(e,.75,2.4,.8);for(let s=0;s<4;s++)e.cyl(0,.85,s*.58-.87,.22,.26,.24,10,"#d9dcdc"),e.cyl(0,1.06,s*.58-.87,.22,.2,.05,10,["#fffdf4","#f6cb4f","#69b08d","#d9763a"][s]);ze(e,-.8,.4,"#ef6a5a"),e.box(1.7,.7,0,.7,.06,2.2,"#f8dcc6");for(let s of[.9,-.9])e.box(1.7,0,s,.5,.7,.08,Vi);e.box(2.35,.4,0,.3,.06,2.2,Hi);for(let s of[.9,-.9])e.box(2.35,0,s,.25,.4,.08,Vi);ze(e,2.35,.6,"#7fb3cf",1),ze(e,2.35,-.4,"#fffdf4",1)}else if(i==="book"){lr(e,3.6,1.8,2.3),e.box(0,0,0,1.2,.65,3.4,Hi);for(let s=0;s<2;s++)for(let r=0;r<9;r++)e.box(.25-s*.5,.65,r*.37-1.48,.42,.14+(r*5+s*3)%4*.09,.3,n[(r+s*2)%7]);ze(e,-.95,.8,"#fffdf4")}return e}var Hn=[{id:"circle",n:1,x:-4,z:-16,r:52,az:28,el:38,d:135,h:24,t:["\u0997\u09CB\u09B2\u099A\u09A4\u09CD\u09AC\u09B0","The Circle"]},{id:"metro",n:2,x:-37,z:-148,r:26,az:58,el:25,d:205,h:27,t:["\u09AE\u09C7\u099F\u09CD\u09B0\u09CB \u09B8\u09CD\u099F\u09C7\u09B6\u09A8","Metro Station"]},{id:"stadium",n:3,x:-513,z:3,r:60,az:40,el:34,d:340,h:34,t:["\u09B6\u09C7\u09B0-\u0987-\u09AC\u09BE\u0982\u09B2\u09BE \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE","Sher-e-Bangla Stadium"]},{id:"benarasi",n:4,x:152,z:-372,r:34,az:12,el:38,d:125,h:18,t:["\u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF \u09AA\u09B2\u09CD\u09B2\u09C0","Benarasi Palli"]},{id:"shah-ali",n:5,x:42,z:28,r:12,az:-52,el:30,d:140,h:38,t:["\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE","Shah Ali Plaza"]},{id:"fire-service",n:6,x:-184,z:-28,r:30,az:26,el:34,d:150,h:25,t:["\u09AB\u09BE\u09AF\u09BC\u09BE\u09B0 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8","Fire Service"]},{id:"furniture",n:7,x:104,z:250,r:24,fx:54,fz:262,az:62,el:30,d:105,h:16,t:["\u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0 \u09AA\u09BE\u09A1\u09BC\u09BE","Furniture Row"]},{id:"abu-taleb",n:8,x:62,z:-323,r:12,az:24,el:36,d:110,h:24,t:["\u09B6\u09B9\u09C0\u09A6 \u0986\u09AC\u09C1 \u09A4\u09BE\u09B2\u09C7\u09AC \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC","Shaheed Abu Taleb High School"]},{id:"bmis",n:9,x:-2,z:272,r:9,az:24,el:40,d:112,h:20,t:["\u09AC\u09CD\u09AF\u09BE\u09AA\u099F\u09BF\u09B8\u09CD\u099F \u09AE\u09BF\u09B6\u09A8 \u09B8\u09CD\u0995\u09C1\u09B2","Baptist Mission School"]},{id:"radda",n:10,x:113,z:-64,r:12,az:18,el:34,d:95,h:22,t:["\u09B0\u09BE\u09A1\u09CD\u09A1\u09BE","RADDA"]},{id:"swimming",n:11,x:-323,z:-3,r:26,az:48,el:44,d:150,h:16,t:["\u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u09B8\u09C1\u0987\u09AE\u09BF\u0982 \u0995\u09AE\u09AA\u09CD\u09B2\u09C7\u0995\u09CD\u09B8","National Swimming Complex"]},{id:"indoor",n:12,x:-228,z:-519,r:26,az:22,el:32,d:180,h:26,t:["\u09B8\u09CB\u09B9\u09B0\u09BE\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A6\u09C0 \u0987\u09A8\u09A1\u09CB\u09B0","Suhrawardi Indoor Stadium"]},{id:"adarsha",n:13,x:214,z:48,r:34,fx:215,fz:62,az:16,el:38,d:135,h:20,t:["\u0986\u09A6\u09B0\u09CD\u09B6 \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC","Adarsha High School"]},{id:"meena",n:14,x:62,z:277,r:14,az:30,el:34,d:110,h:26,t:["\u09AE\u09C0\u09A8\u09BE \u09AC\u09BE\u099C\u09BE\u09B0","Meena Bazar"]},{id:"thana",n:15,x:-564,z:284,r:16,az:36,el:34,d:130,h:36,t:["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09AE\u09A1\u09C7\u09B2 \u09A5\u09BE\u09A8\u09BE","Mirpur Model Thana"]},{id:"girls",n:16,x:278,z:-52,r:18,az:20,el:36,d:120,h:17,t:["\u0997\u09BE\u09B0\u09CD\u09B2\u09B8 \u0986\u0987\u09A1\u09BF\u09AF\u09BC\u09BE\u09B2","Girls Ideal"]},{id:"health",n:17,x:-122,z:47,r:12,az:30,el:34,d:110,h:26,t:["\u09AE\u09C7\u09A1\u09BF\u09A8\u09CB\u09AD\u09BE \u0986\u09B0 \u09AA\u09AA\u09C1\u09B2\u09BE\u09B0","Medinova and Popular"]},{id:"stadium-market",n:18,x:-572,z:105,r:12,az:50,el:32,d:150,h:24,t:["\u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE \u09AE\u09BE\u09B0\u09CD\u0995\u09C7\u099F","Stadium Market"]},{id:"convention",n:19,x:-490,z:216,r:12,az:34,el:34,d:120,h:27,t:["\u0995\u09A8\u09AD\u09C7\u09A8\u09B6\u09A8 \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0","Convention Centre"]},{id:"fs-square",n:20,x:20,z:-74,r:20,az:26,el:26,d:150,h:52,t:["\u098F\u09AB\u098F\u09B8 \u09B8\u09CD\u0995\u09AF\u09BC\u09BE\u09B0","FS Square"]}],ra=(i,t,e,n=11)=>{i.cyl(t,0,e,.09,.06,n,6,"#8d877f");for(let s of[0,1]){let r=[t+.1,n-2.1,e],o=[t+3.4,n-2.1,e+.5],a=[t+3.4,n-.1,e+.5],c=[t+.1,n-.1,e];s?i.quad(r,o,a,c,"#11684a"):i.quad(o,r,c,a,"#11684a");for(let l of[.03,-.03]){let h=[];for(let u=0;u<10;u++){let f=u/10*6.283*(l>0?1:-1);h.push([t+1.6+Math.cos(f)*.66,n-1.1+Math.sin(f)*.66,e+.23+l+Math.cos(f)*.1])}for(let u=1;u<9;u++)i.tri(h[0],h[u],h[u+1],"#d6322f",{id:.5})}}},Wr=(i,t,e,n,s,r,o)=>{let a=hn(t,e/2),c=hn(t,-e/2),l=Math.random(),h=Math.random(),u=Math.random();for(let f=0;f<t.length-1;f++){let p=a[f],_=c[f],x=a[f+1],m=c[f+1];i.quad([p[0],s,p[1]],[_[0],s,_[1]],[m[0],s,m[1]],[x[0],s,x[1]],r,{id:l}),i.quad([_[0],n,_[1]],[m[0],n,m[1]],[m[0],s,m[1]],[_[0],s,_[1]],o||r,{id:h}),i.quad([x[0],n,x[1]],[p[0],n,p[1]],[p[0],s,p[1]],[x[0],s,x[1]],o||r,{id:h}),i.quad([_[0],n,_[1]],[p[0],n,p[1]],[x[0],n,x[1]],[m[0],n,m[1]],o||r,{id:u})}},Ou=(i,t,e,n)=>{let s=Math.cos(n),r=Math.sin(n),o=0;for(let a=0;a<i.length;a++){let[c,l]=i[a],[h,u]=i[(a+1)%i.length],f=h-c,p=u-l,_=s*p-r*f;if(Math.abs(_)<1e-9)continue;let x=((c-t)*p-(l-e)*f)/_,m=((c-t)*r-(l-e)*s)/_;x>0&&m>=0&&m<=1&&(o=Math.max(o,x))}return o},ys=12.1,ve=[4.6,16.2];function zu(i,t,e,n){i.at(9999,0);let s=t.metro;Wr(i,s,9.6,10.4,11.9,"#cfcac0","#ded8ca");for(let g of[4.7,-4.7])Wr(i,hn(s,g),.3,11.9,13,"#fbfaf4","#efece2");for(let g of[2.1+.72,2.1-.72,-2.1+.72,-2.1-.72])Wr(i,hn(s,g),.16,11.9,12.1,"#77757f");let r=0;for(let g=0;g<s.length-1;g++){let[v,b]=s[g],[M,E]=s[g+1],B=Math.hypot(M-v,E-b),S=Math.atan2(-(E-b),M-v);for(;r<B;){let T=r/B,z=v+(M-v)*T,q=b+(E-b)*T;if(q>-565&&q<495&&!(q>-232&&q<-62)&&(i.cyl(z,0,q,1.15,1.05,8.2,12,"#ece8dc"),i.xf(z,0,q,S),i.box(0,8.2,0,2.6,2.2,3,"#ece8dc",{tz:2.7,r:0}),i.M=null),i.xf(z,0,q,S),!(q>-240&&q<-54)&&q>-565&&q<495){for(let k of[4.55,-4.55])i.box(0,11.9,k,.22,6.6,.22,"#8f9aa1");i.box(0,18.3,0,.2,.22,9.3,"#8f9aa1")}i.M=null,r+=29}r-=B}let o=[-58.7,-233],a=[-16,-62],c=Math.hypot(a[0]-o[0],a[1]-o[1]),l=Math.atan2(-(a[1]-o[1]),a[0]-o[0]),h=(o[0]+a[0])/2,u=(o[1]+a[1])/2;i.at(h,u).xf(h,0,u,l),n.at(h,u).xf(h,0,u,l);let f=c/2-2,p="#f7f5ee";for(let g=-f+6;g<=f-5;g+=13.4){for(let v of[9.4,-9.4])i.cyl(g,0,v,.8,.8,6.6,10,"#e6e2d6");i.box(g,5.8,0,1.4,1,23,"#e6e2d6")}i.box(0,6.7,0,f*2-6,.7,25,p,{top:"#eef0ee"});let _=f-27.6;for(let g of[1,-1]){for(let[v,b]of[[-f+4,-_-1.7],[-_+1.7,_-1.7],[_+1.7,f-4]])i.box((v+b)/2,7.4,g*12.1,b-v,1.05,.3,"#1f8a55"),i.box((v+b)/2,8.45,g*12.1,b-v,.1,.4,"#dfe6e2");for(let v=-f+4;v<=f-3.9;v+=(f*2-8)/26)i.box(v,7.4,g*12.1,.16,3.4,.2,"#dfe6e2");i.box(0,10.7,g*11.9,f*2-6,.8,1,p);for(let[v,b]of[[-f+4,-_-1.7],[-_+1.7,_-1.7],[_+1.7,f-4]])n.quad([v,8.55,g*12.1],[b,8.55,g*12.1],[b,10.7,g*12.1],[v,10.7,g*12.1],"#9fd3dc",{n:[0,0,g]})}for(let g of[1,-1])i.box(g*(f-4),7.4,0,.4,3.3,24,p);for(let g of[1,-1]){let v="#ece8dc",b="#f3f1ea",M=.2+g*.03,E=(S,T,z,q)=>i.box((S+T)/2,11.5,g*(z+q)/2,T-S,1.4,q-z,v,{top:b,topId:M}),B=f-4;E(-B,B,4.4,7.2),E(-B,B,9.2,12),E(-B,-ve[1],7.2,9.2),E(-ve[0],ve[0],7.2,9.2),E(ve[1],B,7.2,9.2),i.box(0,12.905,g*5.5,f*2-10,.03,.45,"#f6cb4f");for(let S=-f+4;S<=f-3.9;S+=(f*2-8)/26)i.box(S,12.9,g*11.9,.1,1.75,.12,"#e9efee");n.quad([-f+4,12.95,g*11.9],[f-4,12.95,g*11.9],[f-4,14.6,g*11.9],[-f+4,14.6,g*11.9],"#a5dbe2",{n:[0,0,g]}),i.box(0,14.6,g*11.9,f*2-8,.09,.16,"#1f8a55")}for(let g=-f+8;g<=f-7;g+=13.4)for(let v of[1,-1])i.box(g,12.9,v*10.6,.35,4.4,.35,"#7d8891");let x=9,m=g=>{let v=g/x*2-1;return[v*13.6,17.2+4.4*Math.cos(v*1.45)]},d=f-5;for(let g=0;g<x;g++){let[v,b]=m(g),[M,E]=m(g+1),B=g%2?"#f3f7f5":"#ffffff";if(g===4){n.quad([-d,E,M],[-d,b,v],[d,b,v],[d,E,M],"#a9dfe8",{n:[0,1,0]});continue}i.quad([-d,E,M],[-d,b,v],[d,b,v],[d,E,M],B,{id:.3+g*.01}),i.quad([-d,b,v],[-d,E,M],[d,E,M],[d,b,v],"#dfe6e2",{id:.7})}for(let g=-d;g<=d+.1;g+=d/6)for(let v=0;v<x;v++){let[b,M]=m(v),[E,B]=m(v+1);i.quad([g-.15,B+.12,E],[g-.15,M+.12,b],[g+.15,M+.12,b],[g+.15,B+.12,E],"#1f8a55",{id:.55})}for(let[g,v,b]of[[f-26,15,1],[-f+26,15,-1],[f-26,-15,1],[-f+26,-15,-1]]){for(let M=0;M<12;M++)i.box(g+b*M*1.05,7.4-(M+1)*.617,v,1.1,.617,3,"#ece8dc",{top:"#efe9da"});for(let M of[1.6,-1.6]){let S=[g-b*.5,7.4,v+M],T=[g+b*12,.6,v+M],z=[g+b*12,.6+1,v+M],q=[g-b*.5,7.4+1,v+M];n.quad(S,T,z,q,"#a9dfe8",{n:[0,0,1]})}i.box(g+b*5.4,6.2,v,14,.16,3.8,"#1f8a55",{r:0});for(let M of[.6,11])for(let E of[1.6,-1.6])i.box(g+b*M,M>5?.2:6.7,v+E,.14,M>5?6:-.4,.14,"#7d8891")}i.M=null,n.M=null;let y=(g,v)=>[h+g*Math.cos(l)+v*Math.sin(l),u-g*Math.sin(l)+v*Math.cos(l)];for(let[g,v]of[[0,1],[0,-1],[48,1],[-48,-1]]){let b=y(g,v*12.35);e({t:"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6",e:"Mirpur 10",x:b[0],y:9,z:b[1],w:17,h:2.6,r:l+(v<0?Math.PI:0),bg:"#f7f5ec",fg:"#17614a",ctr:[h,u]})}return{cx:h,cz:u,r:l,L:c}}function Fu(i,t,e,n){let s=t.sp,r=t.ar,o=h=>{let u=Hn.find(f=>f.id===h);return i.at(u.fx??u.x,u.fz??u.z),u};o("circle");let a=[];for(let h=0;h<28;h++){let u=h/28*6.2832;a.push([-4+Math.cos(u)*9.6,-16+Math.sin(u)*9.6])}i.prism(a,0,.45,"#e9e2cf",{top:"#a9c58c"}),i.disc(-4,.47,-16,6.4,24,"#c2d6a0"),i.disc(-4,.49,-16,3.4,20,"#dcb98e");for(let h=0;h<14;h++){let u=h/14*6.2832;i.blob(-4+Math.cos(u)*7.9,.9,-16+Math.sin(u)*7.9,.8,.7,.8,h%3?"#7fae6a":"#e07a8c",h,0)}i.box(8.5,0,-40,2.4,2.6,2.4,"#e9ecee",{r:.5}),i.box(8.5,2.6,-40,3,.3,3,"#3f6f9c",{r:.5});let c="#c7ccd0",l="#e6e2d6";for(let h of[[[-22,-25],[17,-4]],[[7,-37],[-15,3]]]){Wr(i,h,3.4,5.6,6.1,l,c);for(let x of[1.7,-1.7])Wr(i,hn(h,x),.12,6.1,7.3,"#b7473f","#cf5a4f");let[u,f]=h[0],[p,_]=h[1];for(let x of[.03,.24,.76,.97]){let m=u+(p-u)*x,d=f+(_-f)*x;i.cyl(m,0,d,.38,.38,5.6,8,c)}}for(let[h,u,f,p]of[[17,-4,20.5,12],[-15,3,-27,7],[-22,-25,-34,-22],[7,-37,18,-39.5],[7,-37,3,-52]]){let _=Math.hypot(f-h,p-u),x=Math.atan2(-(p-u),f-h),m=Math.round(_/.9);for(let d=0;d<m;d++){let y=(d+.5)/m;i.box(h+(f-h)*y,5.7*(1-y),u+(p-u)*y,.95,.4,2.4,l,{r:x})}}o("stadium");{let _=v=>v/72*6.2832,x=[],m=[];for(let v=0;v<=72;v++)x.push(Ou(r.pitch,-513,2,_(v))*1.03+2),m.push(Math.max(x[v]+16,Ou(r.stadium,-513,2,_(v))));let d=(v,b,M)=>[-513+Math.cos(_(v))*b,M,2+Math.sin(_(v))*b],y=[];for(let v=0;v<72;v++){let b=d(v,x[v]-.5,0);y.push([b[0],b[2]])}i.flat(y,.3,"#a5c97f");for(let v=9;v>0;v--){let b=[];for(let M=0;M<72;M++){let E=d(M,(x[M]-7)*v/9.5,0);b.push([E[0],E[2]])}i.flat(b,.3+(10-v)*.02,v%2?"#9cc275":"#b1d28c",null,.5+v%2*.004)}let g=[];for(let v=0;v<=72;v++){let b=d(v,x[v]-7,0);g.push([b[0],b[2]])}i.ribbon(g,.7,.56,"#fffdf4"),i.box(-511,.55,2,3.2,.06,22,"#e2cda0",{r:.42});for(let v of[1,-1])i.box(-511+v*9.2*Math.sin(.42),.6,2+v*9.2*Math.cos(.42),.5,.8,.12,"#7b5b45",{r:.42});for(let v=0;v<72;v++){let b=Math.floor(v/4),M=v%12===5,B=M?"#f8f4e8":["#c8504a","#2f7d5b","#e0a93f","#4b7ba6"][b%4];for(let z=0;z<7;z++){let q=z/7,k=(z+1)/7,U=1.6+q*q*13,K=1.6+k*k*13,P=x[v]+(m[v]-x[v])*q,Z=x[v]+(m[v]-x[v])*k,Y=x[v+1]+(m[v+1]-x[v+1])*q,W=x[v+1]+(m[v+1]-x[v+1])*k,nt=6,ht=[[v*nt,0,1,6],[v*nt+nt,0,1,6],[v*nt+nt,4,1,6],[v*nt,4,1,6]];i.quad(d(v,P,U),d(v+1,Y,U),d(v+1,W,K),d(v,Z,K),B,{w:ht,id:.12+b%7*.1+(M?.05:0)+(z>3?.03:0)})}let S=14.6;i.quad(d(v,m[v],0),d(v+1,m[v+1],0).map((z,q)=>z),d(v+1,m[v+1],S+1.4),d(v,m[v],S+1.4),"#f8f4e8",{n:[Math.cos(_(v)),0,Math.sin(_(v))],id:.33});let T=i.x.length;for(let z=T-6;z<T;z+=3){let q=i.x[z+1];i.x[z+1]=i.x[z+2],i.x[z+2]=q}if(i.quad(d(v,x[v],0),d(v+1,x[v+1],0),d(v+1,x[v+1],1.7),d(v,x[v],1.7),v%2?"#f4efe0":"#3f6f9c",{id:.44}),v%2===0){let z=d(v,m[v]+.2,0);i.box(z[0],0,z[2],1.2,15.4,.8,"#cfc9ba",{r:-_(v)})}if(v>24&&v<47||v<9||v>64){let z=x[v]+(m[v]-x[v])*.28,q=x[v+1]+(m[v+1]-x[v+1])*.28,k=20.5,U=18.2;if(i.quad(d(v+1,q,k),d(v,z,k),d(v,m[v]+1.5,U),d(v+1,m[v+1]+1.5,U),"#ffffff",{id:.81+v%2*.004}),i.quad(d(v,z,k-.2),d(v+1,q,k-.2),d(v+1,m[v+1]+1.5,U-.2),d(v,m[v]+1.5,U-.2),"#f3f1e8",{id:.81+v%2*.004}),v%3===0){let K=d(v,m[v]-1.5,0);i.box(K[0],13,K[2],.4,6,.4,"#7d8891")}}}for(let v=0;v<6;v++){let b=.5+v/6*6.2832,M=Math.round(b/6.2832*72)%72,E=m[M]+4,B=-513+Math.cos(b)*E,S=2+Math.sin(b)*E,T=-b;i.xf(B,0,S,T);for(let[z,q]of[[.9,.9],[.9,-.9],[-.9,.9],[-.9,-.9]])i.box(z,0,q,.3,40,.3,"#7d8891",{tx:1,tz:1});for(let z=4;z<40;z+=4.5)i.box(0,z,0,2.1,.22,2.1,"#7d8891");i.box(-.8,39.5,0,.8,7,9.5,"#5b6470",{back:"#fff6cf"});for(let z=0;z<4;z++)for(let q=-2;q<=2;q++)i.box(-1.3,40.2+z*1.6,q*1.8,.3,1.1,1.3,"#fffbe6",{win:5});i.M=null,n.flood.push([B,43,S])}e({t:"\u09B6\u09C7\u09B0-\u0987-\u09AC\u09BE\u0982\u09B2\u09BE \u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u0995\u09CD\u09B0\u09BF\u0995\u09C7\u099F \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE",x:-409,y:11.5,z:66,w:34,h:4,r:1.02,bg:"#17614a",fg:"#fff8dc",ctr:[-513,3],single:1}),ra(i,-404,86,13)}o("benarasi");{let h=Math.atan2(92,-22);i.xf(163.5,0,-318,h);for(let m of[5.4,-5.4])i.box(0,0,m,1.5,6.4,1.5,"#b5324a"),i.box(0,6.4,m,1.9,.5,1.9,"#e9b23c"),i.blob(0,7.6,m,.7,.9,.7,"#e9b23c",1,1);i.box(0,5.2,0,1.1,2,10.8,"#7d2742"),i.box(0,7.2,0,1.2,.3,11.2,"#e9b23c"),i.M=null;let u=Math.hypot(22,92),f=-22/u,p=-92/u;for(let m of[1,-1])e({t:"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF \u09AA\u09B2\u09CD\u09B2\u09C0",x:163.5-f*.62*m,y:6.2,z:-318-p*.62*m,w:9.6,h:1.7,r:h+(m>0?-Math.PI/2:Math.PI/2),bg:"#7d2742",fg:"#ffe08a",ctr:[152,-372]});let _=["#c5283d","#d9478a","#7b2d8b","#1f7a6b","#e08a1e","#2f5fa8","#b01e55","#0f8a5f","#e5b92f"],x=0;for(let m=12;m<96;m+=9){let d=161-22*m/95,y=-328-92*m/95,g=-p,v=f;for(let b=-2;b<=2;b++){let M=d+g*b*1.75,E=y+v*b*1.75,B=.72,S=6.4-Math.abs(b)*.12,T=S-2.3-x*7%5*.16,z=_[x++%9],q=[M-g*B,T,E-v*B],k=[M+g*B,T,E+v*B],U=[M+g*B,S,E+v*B],K=[M-g*B,S,E-v*B];i.quad(q,k,U,K,z),i.quad(k,q,K,U,z);let P=Z=>[Z[0],Z[1]===T?T+.35:Z[1],Z[2]];for(let Z of[.03,-.03]){let Y=W=>[W[0]+f*Z,W[1],W[2]+p*Z];Z>0?i.quad(Y(q),Y(k),Y(P(k)),Y(P(q)),"#f2cf6a"):i.quad(Y(k),Y(q),Y(P(q)),Y(P(k)),"#f2cf6a")}}i.box(d,6.45,y,.06,.06,9.4,"#6b6876",{r:Math.atan2(-v,g)+Math.PI/2})}i.xf(176,0,-352,.25);for(let[m,d]of[[-3,2.2],[3,2.2],[-3,-2.2],[3,-2.2]])i.box(m,0,d,.2,3.4,.2,"#7b5b45");i.quad([-3.6,3.1,2.9],[3.6,3.1,2.9],[3.6,4.3,0],[-3.6,4.3,0],"#a9b6bd",{w:[[0,0,1,3],[7,0,1,3],[7,3,1,3],[0,3,1,3]]}),i.quad([3.6,3.1,-2.9],[-3.6,3.1,-2.9],[-3.6,4.3,0],[3.6,4.3,0],"#a9b6bd",{w:[[0,0,1,3],[7,0,1,3],[7,3,1,3],[0,3,1,3]]}),i.box(0,.5,0,4,.08,1.4,"#c5283d"),i.box(1.2,.58,0,1.4,.03,1.4,"#f2cf6a");for(let m of[-2,0,2])i.box(m,0,.8,.14,2,.14,"#7b5b45"),i.box(m,0,-.8,.14,2,.14,"#7b5b45"),i.box(m,2,0,.14,.14,1.8,"#7b5b45");i.box(-2.7,.3,0,.5,.7,.5,"#4a6d8c"),i.blob(-2.7,1.25,0,.16,.18,.15,"#8a5a3c",1,0),i.M=null}o("shah-ali"),i.bevel(s.shahali,0,30,"#e8cfae",{win:2,seed:12,top:"#e2d7c1"});{let h=s.shahali,u=wi(h),f=p=>h.map(([_,x])=>[u[0]+(_-u[0])*p,u[1]+(x-u[1])*p]);for(let p of[4.2,11,20])i.prism(f(1.015),p,p+.7,"#b5473f",{top:"#b5473f"});i.prism(f(1.01),30,31.2,"#b5473f",{top:null}),i.box(42,30,22,9,4,8,"#dcd3c0",{r:.23,win:1}),i.box(52,30,40,6,3,6,"#dcd3c0",{r:.23}),e({t:"\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE",e:"Shah Ali Plaza",x:27.7,y:27,z:16.1,w:19,h:4.4,r:Math.atan2(6.5,21)+Math.PI,bg:"#7d2027",fg:"#ffe9b8",ctr:[42,28]}),e({t:"\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE",x:22.6,y:24.5,z:40.4,w:26,h:4.6,r:Math.atan2(-40.5,10),bg:"#7d2027",fg:"#ffe9b8",ctr:[42,28]}),e({t:"\u09B6\u09AA\u09BF\u0982 \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0",x:22.4,y:13.6,z:40.5,w:30,h:2.6,r:Math.atan2(-40.5,10),bg:"#1f5f8a",fg:"#ffffff",ctr:[42,28]})}o("fire-service"),i.bevel(s.fire,0,17,"#e9d9c3",{win:1,seed:40,top:"#e2d7c1"}),i.box(-186,0,14.5,26,6,7,"#e9e2d3",{r:.21});for(let h=-2;h<=2;h++){let u=-186+Math.cos(.21)*h*5+Math.sin(.21)*3.6,f=14.5-Math.sin(.21)*h*5+Math.cos(.21)*3.6;i.box(u,0,f,4,4.4,.2,h===0||h===1?"#4a4452":"#c4362f",{r:.21})}i.box(-207,0,-30,5,24,5,"#d9c9ae",{win:1,seed:9}),i.box(-207,24,-30,6.2,.8,6.2,"#c4362f");for(let h=3;h<24;h+=3.4)i.box(-203.9,h,-30,1.2,.2,4,"#c4362f");e({t:"\u09AB\u09BE\u09AF\u09BC\u09BE\u09B0 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8 \u0993 \u09B8\u09BF\u09AD\u09BF\u09B2 \u09A1\u09BF\u09AB\u09C7\u09A8\u09CD\u09B8",x:-185.2,y:5.35,z:18.1,w:22,h:1.7,r:.21,bg:"#c4362f",fg:"#fff8dc",ctr:[-184,-28]});for(let[h,u,f]of[[-229,0,1.4],[-196,-28,.2]]){i.xf(h,.15,u,f),i.box(2.7,.5,0,1.7,2,2.2,"#d8362e"),i.box(3.4,1.3,0,.5,.8,2,"#9fb6c4"),i.box(-.9,.5,0,5.2,2,2.2,"#d8362e"),i.box(-.9,1.1,0,5.24,.22,2.24,"#fff8dc"),i.box(-.3,2.6,.3,6,.22,.8,"#d9d9d2"),i.box(2.8,2.5,0,.5,.25,1.2,"#3f6fc0");for(let p of[2.6,-2])for(let _ of[1,-1])i.cyl(p,.5,_*1-.14,.5,.5,.28,10,"#2b2a33",{axis:"z",capCol:"#8d8c94"});i.M=null}{let h=o("furniture"),u=[[84,201],[90,215],[142,329]],f=x=>{let m=u[0],d=u[1],y=Math.hypot(6,14);x>y&&(x-=y,m=u[1],d=u[2],y=Math.hypot(52,114));let g=x/y,v=(d[0]-m[0])/y,b=(d[1]-m[1])/y;return[m[0]+(d[0]-m[0])*g+b*7.7,m[1]+(d[1]-m[1])*g-v*7.7,Math.atan2(-b,v)]},p=["#9c6238","#7a4a2b","#b98350","#6d3f2c"],_=["#c44a4f","#3f7f8f","#d9a441","#6b5b95"];for(let x=0;x<17;x++){let[m,d,y]=f(8+x*7);i.xf(m,.15,d,y);let g=p[x%4],v=_[x*3%4];switch(x%5){case 0:i.box(0,.1,0,2.6,.5,1.1,v),i.box(0,.1,.5,2.6,1.15,.3,v),i.box(1.35,.1,0,.3,.8,1.2,v),i.box(-1.35,.1,0,.3,.8,1.2,v);break;case 1:i.box(0,0,0,2.2,.5,1.9,g,{top:"#f4ead0"}),i.box(-1.1,0,0,.14,1.6,2,g),i.box(1.1,0,0,.14,.8,2,g),i.box(-.75,.5,.45,.5,.18,.7,"#fffdf4"),i.box(-.75,.5,-.45,.5,.18,.7,"#fffdf4");break;case 2:i.box(0,0,.2,1.8,2.5,.7,g),i.box(-.44,.2,-.17,.8,2.1,.06,"#d9b68c"),i.box(.44,.2,-.17,.8,2.1,.06,"#d9b68c");break;case 3:for(let b=0;b<4;b++)i.box(b*.5-.8,0,b*.12,1,2.3,.09,p[b],{r:.15});break;default:i.box(0,.75,0,2,.1,1.1,g);for(let[b,M]of[[.8,.4],[.8,-.4],[-.8,.4],[-.8,-.4]])i.box(b,0,M,.1,.75,.1,g);for(let b of[1,-1])for(let M of[-.5,.5])i.box(M,.3,b*.95,.45,.1,.45,g),i.box(M,.3,b*1.17,.45,.8,.07,g)}i.M=null}}o("abu-taleb"),i.bevel(s.abutaleb,0,15.6,"#f1d9a4",{win:1,seed:21,top:"#e2d7c1"}),i.bevel(s.abutaleb2,0,12.4,"#e7c98f",{win:1,seed:22,top:"#e2d7c1"}),ra(i,58,-298,11),e({t:"\u09B6\u09B9\u09C0\u09A6 \u0986\u09AC\u09C1 \u09A4\u09BE\u09B2\u09C7\u09AC \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC",x:68,y:11.6,z:-310.4,w:24,h:2.4,r:.252,bg:"#fff8dc",fg:"#7d2027",ctr:[62,-323]}),o("bmis"),i.court(s.bmis,.5,9.3,"#cfe0d2",{win:1,seed:25,top:"#e2d7c1"}),i.blob(-6,2.6,270,1.8,1.6,1.8,"#86b06c",2,1),i.box(-6,0,270,.3,1.6,.3,"#7b6152"),i.blob(3,2.4,273,1.5,1.4,1.5,"#9cc07a",4,1),i.box(3,0,273,.3,1.4,.3,"#7b6152"),ra(i,26,262,10),e({t:"\u09AC\u09CD\u09AF\u09BE\u09AA\u099F\u09BF\u09B8\u09CD\u099F \u09AE\u09BF\u09B6\u09A8 \u0987\u09A8\u09CD\u099F\u09BF\u0997\u09CD\u09B0\u09C7\u099F\u09C7\u09A1 \u09B8\u09CD\u0995\u09C1\u09B2",x:2.6,y:7.6,z:284.9,w:24,h:2,r:.39,bg:"#2f5f8a",fg:"#ffffff",ctr:[-2,272]}),i.at(-149,190),i.bevel(s.church,0,7.5,"#f3ece0",{win:1,seed:30,top:"#d9d2c2"}),i.xf(-151,7.5,181,.27),i.quad([-20,0,7],[20,0,7],[20,5,0],[-20,5,0],"#b5594a"),i.quad([20,0,-7],[-20,0,-7],[-20,5,0],[20,5,0],"#b5594a"),i.tri([20,0,7],[20,0,-7],[20,5,0],"#f3ece0"),i.tri([-20,0,-7],[-20,0,7],[-20,5,0],"#f3ece0"),i.M=null,i.box(-131,0,178,4.4,15,4.4,"#f3ece0",{r:.27}),i.box(-131,15,178,4.8,4,4.8,"#b5594a",{r:.27,tx:.02,tz:.02}),i.box(-131,18.6,178,.3,3,.3,"#6b6876"),i.box(-131,20.2,178,1.7,.3,.3,"#6b6876",{r:.27}),o("radda"),i.bevel([[101,-74],[101,-52],[125,-48.5],[125.5,-58],[122.5,-78]],0,12.4,"#dbe8ea",{win:1,seed:50,top:"#e2d7c1"}),i.box(113,12.4,-64,7,3,6,"#dbe8ea"),i.box(113,0,-48.2,7,3.6,3,"#f7f5ee");for(let h of[0])i.box(120.2,9.2,-48.9,3.6,1.1,.3,"#1f8a55",{r:-.14}),i.box(120.2,7.95,-48.9,1.1,3.6,.3,"#1f8a55",{r:-.14});e({t:"\u09B0\u09BE\u09A1\u09CD\u09A1\u09BE \u098F\u09AE\u09B8\u09BF\u098F\u0987\u099A-\u098F\u09AB\u09AA\u09BF \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0",x:109.5,y:8.8,z:-50.4,w:14,h:2.2,r:-.144,bg:"#ffffff",fg:"#17614a",ctr:[113,-64]}),o("swimming");for(let h of["stand1","stand2"])if(s[h]){let u=s[h];i.prism(u,0,6.2,"#dfe6e6",{top:"#c9d6d8"});let f=[-323,-4];for(let p=1;p<4;p++)i.prism(u.map(([_,x])=>{let m=_-f[0],d=x-f[1],y=Math.hypot(m,d);return[_-m/y*-p*0,x]}).map(([_,x])=>[_,x]),6.2,6.21,"#c9d6d8",{top:null})}i.flat(r.swim,.22,"#e6ded0"),t.areas.filter(h=>h[0]==="pool").forEach(([,h],u)=>{let f=wi(h);if(!(Math.hypot(f[0]+323,f[1])>70)&&(i.flat(h,.34,"#8fd0dc",[0,0,1,4]),i.ribbon([...h,h[0]],1.2,.4,"#f7f5ec"),f[2]>900)){let[p,_,x,m]=h;for(let d=1;d<8;d++){let y=d/8,g=(M,E)=>[M[0]+(E[0]-M[0])*y,M[1]+(E[1]-M[1])*y],v=g(p,_),b=g(m,x);i.ribbon([v,b],.28,.42,d%2?"#d8574e":"#f7f5ec")}}}),i.box(-303,0,8,2.4,10,2.4,"#f8f4e8",{r:.5});for(let h of[3,5,7.5,10])i.box(-306,h,9.6,6,.25,2,"#4b7ba6",{r:.5});e({t:"\u09B8\u09C8\u09AF\u09BC\u09A6 \u09A8\u099C\u09B0\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE \u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u09B8\u09C1\u0987\u09AE\u09BF\u0982 \u0995\u09AE\u09AA\u09CD\u09B2\u09C7\u0995\u09CD\u09B8",x:-305,y:4.2,z:37.6,w:26,h:2.4,r:-.05,bg:"#1f5f8a",fg:"#ffffff",ctr:[-323,-3]}),o("indoor");{let[h,u,f,p]=s.indoor;i.bevel(s.indoor,0,11,"#f8f1e0",{win:0,top:"#e2d7c1"});let _=10,x=(d,y,g)=>[d[0]+(y[0]-d[0])*g,d[1]+(y[1]-d[1])*g],m=d=>11+9.5*Math.sin(Math.PI*d)**.8;for(let d=0;d<_;d++){let y=d/_,g=(d+1)/_,v=x(h,u,y),b=x(h,u,g),M=x(p,f,g),E=x(p,f,y);i.quad([E[0],m(y),E[1]],[M[0],m(g),M[1]],[b[0],m(g),b[1]],[v[0],m(y),v[1]],d%2?"#7fa7b5":"#92b7c2",{id:.2+d*.055,w:[[0,y*70,1,3],[0,g*70,1,3],[80,g*70,1,3],[80,y*70,1,3]]}),i.quad([E[0],11,E[1]],[M[0],11,M[1]],[M[0],m(g),M[1]],[E[0],m(y),E[1]],"#f3ece0",{id:.77}),i.quad([b[0],11,b[1]],[v[0],11,v[1]],[v[0],m(y),v[1]],[b[0],m(g),b[1]],"#f3ece0",{id:.78})}for(let[d,y]of[[p,f],[h,u]])for(let g=0;g<=8;g++){let v=x(d,y,g/8);i.box(v[0],0,v[1],1.3,11.6,1.3,"#b5594a",{r:.23})}i.box(-219,0,-474,22,5,9,"#efe8d8",{r:.23,win:2}),e({t:"\u09B6\u09B9\u09C0\u09A6 \u09B8\u09CB\u09B9\u09B0\u09BE\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A6\u09C0 \u0987\u09A8\u09A1\u09CB\u09B0 \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE",x:-217.6,y:9,z:-479.2,w:34,h:2.8,r:.228,bg:"#17614a",fg:"#fff8dc",ctr:[-228,-519]})}o("adarsha"),i.bevel([[177,39],[176,18],[251.5,15],[252,29.5],[190,32],[190.5,38]],0,13.3,"#f8dcc6",{win:1,seed:33,top:"#ddd3bf"}),i.bevel([[202.5,112],[232.5,113],[232,123],[202.5,122]],0,7.1,"#e9efd2",{win:1,seed:34,top:"#ddd3bf"});for(let h of[3.4,6.5,9.6])i.box(221,h,31.2,60,.22,1.5,"#fffdf4",{r:.024});for(let h=0;h<13;h++)i.box(191.6+h*4.9,0,32.7-h*.118,.3,9.8,.3,"#fffdf4");ra(i,220,42,12),i.disc(221,.3,42,2.4,16,"#f8dcc6");for(let h=0;h<5;h++)for(let u=0;u<9;u++){let f=208+u*2.6,p=50+h*2.2;i.cyl(f,.2,p,.3,.26,.8,7,"#33405f",{cap:!1}),i.cyl(f,1,p,.3,.17,.75,7,"#ffffff"),i.blob(f,1.95,p,.22,.22,.22,h%2?"#8a5a3c":"#26202a",0,1)}for(let h of[70,102]){for(let u of[217.5,224.5])i.box(u,.2,h,.16,2.4,.16,"#ffffff");i.box(221,2.5,h,7.2,.16,.16,"#ffffff")}e({t:"\u0986\u09A6\u09B0\u09CD\u09B6 \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC",e:"Adarsha High School",x:222,y:11.9,z:31,w:22,h:2.5,r:.035,bg:"#1c7a5c",fg:"#fff8dc",ctr:[215,62]}),e({t:"\u0986\u09A6\u09B0\u09CD\u09B6 \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC",x:214,y:5.6,z:3,w:11,h:1.7,r:Math.PI,bg:"#1c7a5c",fg:"#fff8dc",ctr:[215,62]})}var en="#ffffff",ul=(i,t,e,n,s,r=.02)=>{let[o,a]=n?[[t,e+r],[t,e-r]]:[[t-r,e],[t+r,e]];i.quad([o[0],.04,o[1]],[a[0],.04,a[1]],[a[0],.92,a[1]],[o[0],.92,o[1]],s),i.quad([a[0],.04,a[1]],[o[0],.04,o[1]],[o[0],.92,o[1]],[a[0],.92,a[1]],s)},hl={balc(){let i=new Vt;i.bev=.05,i.tint=1,i.box(0,-.16,.56,2.5,.2,1.14,en),i.box(0,.04,1.07,2.5,.8,.11,en),i.bev=0;for(let t of[1,-1])i.box(t*1.195,.04,.54,.11,.8,1,en);return i.tint=0,i.box(0,.84,1.07,2.56,.07,.17,"#fbf7ec"),i},grill(){let i=new Vt;i.bev=.04,i.tint=1,i.box(0,-.16,.52,2.5,.2,1.06,en),i.bev=0,i.tint=0;let t="#4b4350";for(let e=0;e<12;e++)ul(i,-1.2+e*2.4/11,1,0,t);for(let e of[1,-1])for(let n=0;n<4;n++)ul(i,e*1.2,.12+n*.24,1,t);i.box(0,.92,1,2.46,.06,.07,t);for(let e of[1,-1])i.box(e*1.2,.92,.5,.07,.06,1,t);return i},shade(){let i=new Vt;return i.tint=1,i.box(0,0,.27,1,.11,.56,en),i},ac(){let i=new Vt;i.bev=.05,i.box(0,0,.3,.86,.58,.34,"#f4f2ec"),i.bev=0,i.cyl(-.12,.29,.47,.22,.22,.02,12,"#5d6068",{axis:"z",capCol:"#8b9098"}),i.cyl(-.12,.29,.492,.05,.05,.01,6,"#40434b",{axis:"z"});for(let t of[.3,-.3])i.box(t,-.08,.24,.05,.08,.46,"#8a8f96");return i.box(.5,-.9,.06,.05,1.2,.05,"#e6e2d8"),i},tank(){let i=new Vt;i.bev=.05,i.box(0,0,0,1.7,.5,1.7,"#cfc8ba"),i.bev=0,i.tint=1;let t=.5;for(let e=0;e<3;e++)i.cyl(0,t,0,.66,.66,.4,14,en,{cap:!1}),i.cyl(0,t+.4,0,.66,.61,.04,14,en,{cap:!1}),i.cyl(0,t+.44,0,.61,.66,.04,14,en,{cap:!1}),t+=.48;return i.cyl(0,t,0,.66,.24,.3,14,en),i.cyl(0,t+.3,0,.22,.2,.1,10,en),i},solar(){let i=new Vt;for(let t of[-1.02,0,1.02])i.quad([t-.48,.25,.8],[t+.48,.25,.8],[t+.48,1,-.7],[t-.48,1,-.7],"#27406b"),i.quad([t+.48,.25,.8],[t-.48,.25,.8],[t-.48,1,-.7],[t+.48,1,-.7],"#c9ced4"),i.quad([t-.02,.262,.8],[t+.02,.262,.8],[t+.02,1.012,-.7],[t-.02,1.012,-.7],"#9fb4d2"),i.quad([t-.48,.637,.05],[t+.48,.637,.05],[t+.48,.657,.01],[t-.48,.657,.01],"#9fb4d2");for(let t of[1.4,-1.4])i.box(t,0,-.66,.06,1,.06,"#9aa1a8"),i.box(t,0,.72,.06,.28,.06,"#9aa1a8");return i},plant(){let i=new Vt;return i.cyl(0,0,0,.2,.28,.42,8,"#c0633f",{capCol:"#5a4334"}),i.tint=1,i.blob(0,.82,0,.42,.5,.42,en,2,1),i.blob(.2,1.12,.1,.26,.3,.26,"#f2fbe8",4,0),i},wash(){let i=new Vt;for(let e of[2,-2])i.box(e,0,0,.07,1.9,.07,"#8a8f96");return i.box(0,1.8,0,4,.025,.025,"#e8e4da"),["#ffffff","#e2574c","#f2c54b","#ffffff","#5b9bc4"].forEach((e,n)=>{let s=-1.5+n*.74,r=.75+n%3*.18;i.tint=n===1||n===4?1:0,i.quad([s-.28,1.8-r,.1],[s+.28,1.8-r,.04],[s+.28,1.8,0],[s-.28,1.8,0],e),i.quad([s+.28,1.8-r,.04],[s-.28,1.8-r,.1],[s-.28,1.8,0],[s+.28,1.8,0],e)}),i},stub(){let i=new Vt;i.box(0,0,0,.34,.7,.34,"#c4bdb0");for(let[t,e]of[[.1,.1],[.1,-.1],[-.1,.1],[-.1,-.1]])i.box(t,.7,e,.035,.7,.035,"#9a5a3c");return i},dish(){let i=new Vt;return i.box(0,0,0,.07,.9,.07,"#8a8f96"),i.cyl(0,1.05,.05,.12,.5,.2,14,"#e9ebea",{axis:"z",capCol:"#cfd3d4"}),i.box(0,1.03,.2,.04,.04,.5,"#8a8f96"),i}},ku={balc(){let i=new Vt;return i.tint=1,i.box(0,-.16,.56,2.5,1,1.14,en),i},grill(){let i=new Vt;i.tint=1,i.box(0,-.16,.52,2.5,.2,1.06,en),i.tint=0;let t="#4b4350";for(let e=0;e<6;e++)ul(i,-1.2+e*.48,1,0,t,.035);return i.quad([-1.23,.88,1.02],[1.23,.88,1.02],[1.23,.98,1.02],[-1.23,.98,1.02],t),i},ac(){let i=new Vt;return i.box(0,0,.3,.86,.58,.34,"#e4e2dc"),i},tank(){let i=new Vt;return i.box(0,0,0,1.7,.5,1.7,"#cfc8ba"),i.tint=1,i.cyl(0,.5,0,.66,.66,1.44,8,en,{cap:!1}),i.cyl(0,1.94,0,.66,.2,.35,8,en),i},plant(){let i=new Vt;return i.cyl(0,0,0,.2,.28,.42,5,"#c0633f"),i.tint=1,i.blob(0,.85,0,.45,.55,.45,en,2,0),i}},U1=["#2c2b33","#2c2b33","#2f6fae","#2c2b33","#e7e3d6"],Bu=["#5f9a4c","#7fb35c","#4d8a55","#9abf5e"],O1=["#e2574c","#5b9bc4","#f2a03d","#9b5fa5","#3f9f86"],oa=class{constructor(t,e){this.L={},this.G=new Map,this.scene=t,this.inst=e;for(let n in hl)this.L[n]=[];this.at=[1e9,0,0]}add(t,e,n,s,r,o=en,a=1,c=1,l=1){this.L[t].push([e,n,s,r,a,c,l,o])}dress(t,e){let n=gs(77),s=(p,_,x)=>{let m=!1;for(let d=0,y=p.length-1;d<p.length;y=d++)p[d][1]>x!=p[y][1]>x&&_<(p[y][0]-p[d][0])*(x-p[d][1])/(p[y][1]-p[d][1])+p[d][0]&&(m=!m);return m},r=p=>"#"+new Zt(p).multiplyScalar(.86).getHexString();for(let p of e){let _=Math.floor((p.h-.5)/3.1),x=n(),m=n()<.5?"balc":"grill",d=n()<.45?"#fbf6ea":r(p.col),y=.25+n()*.5,g=n()*.3,v=x<.5;if(!p.glass)for(let q of p.walls){let k=-q.tz,U=q.tx,K=Math.atan2(k,U),P=q.l/q.nc,Z=(dt,J)=>[q.x+q.tx*dt+k*J,q.z+q.tz*dt+U*J];if(q.l<2.6)continue;let Y=Z(q.l/2,1.7),W=!t.inB(...Y),nt=p.sign.reduce((dt,J)=>J.nx*k+J.nz*U>.9?Math.max(dt,J.rows):dt,0);if(!W)continue;let ht=[];if(_>1){for(let dt=0;dt<q.nc;dt++)if(n()<y&&(dt===0||!ht[dt-1]||n()<.3)){let J=Z((dt+.5)*P,1.5);ht[dt]=!t.inB(...J)}}for(let dt=1;dt<_;dt++)if(!(dt<=nt)){if(v){let[J,gt]=Z(q.l/2,0);this.add("shade",J,dt*3.1+2.56,gt,K,d,q.l-.5,1,1)}for(let J=0;J<q.nc;J++){let[gt,wt]=Z((J+.5)*P,0);if(ht[J]){if(this.add(m,gt,dt*3.1,wt,K,d,P*.84/2.5,1,1),n()<.28){let[Lt,It]=Z((J+.5)*P+(n()-.5)*P*.5,.72);this.add("plant",Lt,dt*3.1+.04,It,0,Bu[n()*4|0],.6,.75,.6)}}else if(n()<g){let[Lt,It]=Z((J+.5)*P,0);this.add("ac",Lt,dt*3.1+.24,It,K)}}}}let[b,M]=p.c,E=(q,k)=>{for(let U=0;U<q;U++){let K=Math.sqrt(p.A)*.55,P=b+(n()-.5)*2*K,Z=M+(n()-.5)*2*K;if([[k,k],[k,-k],[-k,k],[-k,-k]].every(Y=>s(p.P,P+Y[0],Z+Y[1]))&&!(p.hut&&Math.hypot(P-p.hut[0],Z-p.hut[1])<p.hut[2]+k)&&!(p.huts||[]).some(Y=>Math.hypot(P-Y[0],Z-Y[1])<Y[2]+k)&&!B.some(Y=>Math.hypot(Y[0]-P,Y[1]-Z)<Y[2]+k))return B.push([P,Z,k]),[P,Z]}return null},B=[],S=p.walls.length?Math.atan2(-p.walls[0].tz,p.walls[0].tx):0,T=p.A>150,z;for(let q=0;q<(T?2:1);q++)n()<.82&&(z=E(6,1.2))&&this.add("tank",z[0],p.h,z[1],S,U1[n()*5|0]);if(_>3&&n()<.42&&(z=E(6,1.9))&&(this.add("solar",z[0],p.h,z[1],S),T&&(z=E(4,1.9))&&this.add("solar",z[0],p.h,z[1],S)),n()<.4&&(z=E(6,2.2))&&this.add("wash",z[0],p.h,z[1],S+(n()<.5?Math.PI/2:0),O1[n()*5|0]),n()<.38)for(let q=0,k=2+n()*5|0;q<k;q++)(z=E(3,.5))&&this.add("plant",z[0],p.h,z[1],0,Bu[n()*4|0],1,.8+n()*.7,1);if(n()<.3&&(z=E(4,.6))&&this.add("dish",z[0],p.h,z[1],n()*6),!p.glass&&!p.land&&n()<.22&&p.A>60)for(let q of p.P){let k=Math.hypot(b-q[0],M-q[1])||1,U=q[0]+(b-q[0])/k*1.1,K=q[1]+(M-q[1])/k*1.1;s(p.P,U,K)&&this.add("stub",U,p.h,K,S)}}this.n=0;let o=new Js,a=new _n,c=new Me,l=new X,h=new X,u=new X(0,1,0),f=new Zt;this.M={};for(let p in hl){let _=this.L[p],x=hl[p]().build(1),m=new Map;if(this.n+=_.length,!_.length)continue;let d=new Float32Array(_.length*16),y=new Float32Array(_.length*3);_.forEach((M,E)=>{a.setFromAxisAngle(u,M[3]),c.compose(l.set(M[0],M[1],M[2]),a,h.set(M[4],M[5],M[6])),c.toArray(d,E*16),f.set(M[7]),y.set([f.r,f.g,f.b],E*3);let B=Math.floor(M[0]/40)+","+Math.floor(M[2]/40);(m.get(B)||m.set(B,[]).get(B)).push(E)});let g=this.inst(x,Math.min(_.length,6e3),this.scene,{defs:{INST:1,TANK:1,DET:1},cast:!0});g.count=0;let v=null,b=0;if(ku[p]){let M=ku[p]().build(1);b=M.index.count/3,v=this.inst(M,Math.min(_.length,6e3),this.scene,{defs:{INST:1,TANK:1,DET:1},cast:!0}),v.count=0}this.M[p]={mesh:g,far:v,mats:d,cols:y,cells:m,tris:x.index.count/3,ft:b}}this.L=null}focus(t,e,n){if(n===this.at[2]&&(!n||Math.hypot(t-this.at[0],e-this.at[1])<n*.09))return!1;this.at=[t,e,n],we.uDet.value.set(t,e,Math.max(n,1)),this.tris=0;let s=n*n*.9,r=o=>o?Math.min(n*.42,110)**2:1e9;for(let o in this.M){let a=this.M[o],{mats:c,cols:l,cells:h}=a,u=[a.mesh,a.far].filter(Boolean),f=[0,0],p=r(a.far);if(n)for(let _=Math.floor((t-n)/40);_<=Math.floor((t+n)/40);_++)for(let x=Math.floor((e-n)/40);x<=Math.floor((e+n)/40);x++){let m=h.get(_+","+x);if(m)for(let d of m){let y=d*16,g=c[y+12]-t,v=c[y+14]-e,b=g*g+v*v;if(b>s)continue;let M=b<p?0:1,E=u[M],B=f[M];B>=E.instanceMatrix.count||(E.instanceMatrix.array.set(c.subarray(y,y+16),B*16),E.geometry.attributes.iCol.array.set(l.subarray(d*3,d*3+3),B*3),f[M]++)}}u.forEach((_,x)=>{_.count=f[x],_.visible=f[x]>0,_.instanceMatrix.needsUpdate=_.geometry.attributes.iCol.needsUpdate=!0}),this.tris+=f[0]*a.tris+f[1]*a.ft}return!0}};var z1=[-640,-570,500,500],aa='"Hind Siliguri",sans-serif';var Hu=(i,t,e,n)=>{let s=n[0]-e[0],r=n[1]-e[1],o=s*s+r*r,a=o?Math.max(0,Math.min(1,((i-e[0])*s+(t-e[1])*r)/o)):0;return[Math.hypot(i-e[0]-a*s,t-e[1]-a*r),a]};function wn(i,t,e,n={}){let s=new ki(i,Sn({defs:{INST:1,...n.defs||{}}}),t),r=new Float32Array(t*3).fill(1),o=new Float32Array(t),a=new Float32Array(t);for(let c=0;c<t;c++)o[c]=Math.random();if(i.setAttribute("iCol",new ci(r,3)),i.setAttribute("iPh",new ci(o,1)),n.defs&&n.defs.SWING){let c=new ci(a,1);c.setUsage(hs),i.setAttribute("iMv",c)}return s.frustumCulled=!1,s.receiveShadow=!0,s.castShadow=!!n.cast,n.cast&&(s.customDepthMaterial=Jc({defs:{INST:1,...n.defs||{}}})),n.dyn&&s.instanceMatrix.setUsage(hs),e.add(s),s}var fl=[];function ca(i,t,e,n){let s=t.build(1),r=new ki(s,i.material,i.count);for(let o of["iCol","iPh","iMv"])i.geometry.attributes[o]&&s.setAttribute(o,i.geometry.attributes[o]);return r.instanceMatrix=i.instanceMatrix,r.frustumCulled=!1,r.receiveShadow=i.receiveShadow,r.castShadow=i.castShadow,r.customDepthMaterial=i.customDepthMaterial,r.visible=!1,i.parent.add(r),fl.push([i,r,e,n]),r}var Vu=new Me,Gu=new _n,F1=new X(0,1,0),k1=new X,B1=new X,nn=(i,t,e,n,s,r,o=1,a)=>{Gu.setFromAxisAngle(F1,r),Vu.compose(k1.set(e,n,s),Gu,B1.set(o,a||o,o)),i.setMatrixAt(t,Vu)};function Wu(i,t,e){let n=gs(1010),s=ms(t.nodes),r=t.names,o={nodes:s,names:r,anim:[]},a={flood:[],lamp:[]},c=o.edges=t.edges.map(R=>({a:R[0],b:R[1],ty:R[2],w:R[3],ow:R[4],n:R[5],jn:R[6],big:R[7],P:[R[0],...R.slice(8),R[1]].map(F=>s[F])})),l=new Vt,[h,u,f,p]=z1,_=27,x=(R,F,O)=>l.quad([R[0],-_,R[1]],[F[0],-_,F[1]],[F[0],0,F[1]],[R[0],0,R[1]],"#f0dfbd",{w:[[0,-_,1,7],[O,-_,1,7],[O,0,1,7],[0,0,1,7]]});x([h,p],[f,p],f-h),x([f,p],[f,u],p-u),x([f,u],[h,u],f-h),x([h,u],[h,p],p-u),l.quad([h,0,p],[f,0,p],[f,0,u],[h,0,u],"#e8d9bd",{id:.01});for(let[R,F,O]of[[h,t.l5[0],-1],[f,t.l5[1],1]])for(let $ of[-8,8]){let w=(V,G,H)=>{let Q=[];for(let lt=0;lt<24;lt++){let mt=lt/24*6.2832;Q.push([R+O*G,-15+Math.cos(mt)*V,F+$+Math.sin(mt)*V])}for(let lt=1;lt<23;lt++)O>0?l.tri(Q[0],Q[lt],Q[lt+1],H,{id:V/10}):l.tri(Q[0],Q[lt+1],Q[lt],H,{id:V/10})};w(4.4,.15,"#cfcabd"),w(3.6,.3,"#5a5563"),w(1.2,.4,"#8a8593")}let m=new xe(l.build(),Sn({defs:{WIN:1}}));m.receiveShadow=!0,m.renderOrder=-10,i.add(m);let d=new Vt,y=.15,g=o.areas=t.areas.map(R=>[R[0],ms(R[1])]);t.areas=g,t.ar=Object.fromEntries(Object.entries(t.ar).map(([R,F])=>[R,ms(F)])),t.sp=Object.fromEntries(Object.entries(t.sp).map(([R,F])=>[R,ms(F)])),t.metro=ms(t.metro);let v={park:"#a9cc7c",play:"#d9cc8e",pitch:"#9fca70",grave:"#b2cd8c",yard:"#e3cfa2",water:"#5fb6c9",tank:"#d5cebf"};for(let[R,F]of g)v[R]&&d.flat(F,y,v[R]);d.flat(t.ar.stadium.map(([R,F])=>[-513+(R+513)*1.12,3+(F-3)*1.12]),y,"#f6eed9"),d.flat(t.ar.swim,y,"#f3ecda"),d.flat([[-238,24],[-150,6],[-168,-78],[-250,-62]],y,"#f6eed9");let b=R=>R[0]>h+.5&&R[0]<f-.5&&R[1]>u+.5&&R[1]<p-.5,M=R=>[Math.max(h,Math.min(f,R[0])),Math.max(u,Math.min(p,R[1]))],E=(R,F,O,$)=>{let w=hn(R,F/2).map(M),V=hn(R,-F/2).map(M);for(let G=0;G<R.length-1;G++)d.quad([w[G][0],y,w[G][1]],[V[G][0],y,V[G][1]],[V[G+1][0],y,V[G+1][1]],[w[G+1][0],y,w[G+1][1]],O,{n:[0,1,0],id:$})},B=(R,F,O,$)=>{let w=[];for(let V=0;V<12;V++)w.push(M([R[0]+Math.cos(V/12*6.2832)*F,R[1]+Math.sin(V/12*6.2832)*F]));d.flat(w,y,O,null,$)},S=R=>R.ty===0||R.ty===2||R.ty===1,T=R=>R.ty===0?7:5;for(let R of c)if(S(R)){E(R.P,R.w+T(R),"#dcc8a3",.2);for(let F of R.P)B(F,(R.w+T(R))/2,"#dcc8a3",.2)}for(let R of c){let F=S(R)?"#8f8b96":"#a8a2a5",O=.42;if(E(R.P,R.w,F,O),!S(R))for(let $ of R.P)B($,R.w/2,F,O)}for(let R of c)if(S(R)){E(R.P,R.w,"#8f8b96",.42);for(let F of R.P)b(F)&&B(F,R.w/2,"#8f8b96",.42)}B([-4,-16],22,"#8f8b96",.42);let z=(R,F,O,$,w,V="#ffffff")=>{let G=hn(R,F),H=$;for(let Q=0;Q<G.length-1;Q++){let[lt,mt]=G[Q],[xt,st]=G[Q+1],I=Math.hypot(xt-lt,st-mt);if(I<.1)continue;let j=(xt-lt)/I,tt=(st-mt)/I;for(;H<I;){let pt=Math.min(H+O,I),vt=[lt+j*H,mt+tt*H],Tt=[lt+j*pt,mt+tt*pt];b(vt)&&b(Tt)&&d.quad([vt[0]+tt*w,y,vt[1]-j*w],[vt[0]-tt*w,y,vt[1]+j*w],[Tt[0]-tt*w,y,Tt[1]+j*w],[Tt[0]+tt*w,y,Tt[1]-j*w],V,{n:[0,1,0],id:.43}),H+=O+$}H-=I}};for(let R of c)if(!R.jn&&R.ty<=2){if(R.P.reduce(($,w,V)=>V?$+Math.hypot(w[0]-R.P[V-1][0],w[1]-R.P[V-1][1]):0,0)<14)continue;let O=R.ow?Math.max(1,Math.round(R.w/3.4)):2;for(let $=1;$<O;$++)z(R.P,R.w/2-R.w*$/O,3,5,.12)}for(let R of c)if(R.ty===0&&!R.jn)for(let F of[0,1]){let O=F?R.P.slice().reverse():R.P;if(Math.hypot(O[0][0]+4,O[0][1]+16)>24)continue;let $=17,w=0;for(;w<O.length-1;){let lt=Math.hypot(O[w+1][0]-O[w][0],O[w+1][1]-O[w][1]);if($<lt)break;$-=lt,w++}if(w>=O.length-1)continue;let V=Math.hypot(O[w+1][0]-O[w][0],O[w+1][1]-O[w][1]),G=(O[w+1][0]-O[w][0])/V,H=(O[w+1][1]-O[w][1])/V,Q=[O[w][0]+G*$,O[w][1]+H*$];for(let lt=-R.w/2+.6;lt<R.w/2-.3;lt+=1.15){let mt=[Q[0]-H*lt,Q[1]+G*lt],xt=.3,st=1.7;d.quad([mt[0]-G*st-H*xt,y,mt[1]-H*st+G*xt],[mt[0]+G*st-H*xt,y,mt[1]+H*st+G*xt],[mt[0]+G*st+H*xt,y,mt[1]+H*st-G*xt],[mt[0]-G*st+H*xt,y,mt[1]-H*st-G*xt],"#ffffff",{n:[0,1,0],id:.43})}}let q=Sn({double:!0});q.depthWrite=!1;let k=new xe(d.build(),q);k.receiveShadow=!0,k.renderOrder=-9,i.add(k);let U=new Vt,K=["#f4e6c6","#f0d08c","#eeb77c","#e79a7c","#f3ead9","#bcd3a0","#8fc3b4","#a9cbe0","#f1c4b4","#c5634a","#d9c3df","#f6efe2","#e8d3a8","#b9704f","#cfe0dc","#ecd9b8"],P=["#d9d0bf","#cdc6b8","#e4dac6","#c9826a","#bfc7b4"],Z=["#a9bfc6","#c9785a","#8fb0ba","#7fa58c"],Y=t.shop||[],W=(R,F,O)=>Y.some($=>Math.abs($[0]-R)<O&&Math.abs($[1]-F)<O),nt=[],ht=[],dt=[],J=o.walls=[],gt=c.filter(S),wt=c.filter(R=>S(R)||/বেনারসি|ফলপট্টি|এভিনিউ|মেইন/.test((r[R.n]||[""])[0])),Lt=(R,F,O,$)=>{let w=[1e9];for(let V of O)for(let G=0;G<V.P.length-1;G++){let H=V.P[G],Q=V.P[G+1];if(Math.min(H[0],Q[0])-$>R||Math.max(H[0],Q[0])+$<R||Math.min(H[1],Q[1])-$>F||Math.max(H[1],Q[1])+$<F)continue;let[lt,mt]=Hu(R,F,H,Q);lt-V.w/2<w[0]&&(w=[lt-V.w/2,V,H[0]+(Q[0]-H[0])*mt,H[1]+(Q[1]-H[1])*mt])}return w};o.near=Lt,o.blds=[];let It=[],Xt=R=>It.push([Math.min(...R.map(F=>F[0])),Math.max(...R.map(F=>F[0])),Math.min(...R.map(F=>F[1])),Math.max(...R.map(F=>F[1])),R]);for(let R in t.sp)/stand/.test(R)||Xt(t.sp[R]);Xt([[177,39],[176,18],[251.5,15],[252,29.5],[190,32],[190.5,38]]);let Qt=o.inB=(R,F)=>{for(let[O,$,w,V,G]of It){if(R<O||R>$||F<w||F>V)continue;let H=!1;for(let Q=0,lt=G.length-1;Q<G.length;lt=Q++)G[Q][1]>F!=G[lt][1]>F&&R<(G[lt][0]-G[Q][0])*(F-G[Q][1])/(G[lt][1]-G[Q][1])+G[Q][0]&&(H=!H);if(H)return!0}return!1},Wt=[],he=new Map,et=(R,F,O)=>{let $=R.reduce((H,Q)=>H+Math.hypot(Q[0]-F,Q[1]-O),0)/R.length,w=13*3.1+1,V=32,G=H=>Array.from({length:V},(Q,lt)=>{let mt=-lt/V*6.2832;return[F+Math.cos(mt)*H,O+Math.sin(mt)*H]});U.at(F,O),U.bevel(G($+1.6),0,6.2,"#efe7d8",{win:2,seed:7,cw:.1,top:"#e6dccb",b:.2}),U.bevel(G($),6.2,w,"#3b6694",{top:"#e9ecea",cap:"#f4f4f0",b:.3,par:.9});for(let H=6.2+3.1;H<w-1;H+=3.1)U.cyl(F,H-.14,O,$+.14,$+.14,.3,V,"#f4f6f6",{cap:!1});for(let H=0;H<72;H++){let Q=H/72*6.2832,lt=new Zt().setHSL(H/12%1,1,.56),mt=F+Math.cos(Q)*($+.2),xt=O+Math.sin(Q)*($+.2);U.box(mt,6.4,xt,.1,w-6.7,.1,"#"+lt.getHexString(),{r:-Q,win:5})}for(let H of[1,-1]){let Q=(-4-F)*H,lt=(-16-O)*H,mt=Math.hypot(Q,lt);dt.push({t:"FS SQUARE",x:F+Q/mt*($-.4),y:w+1.1,z:O+lt/mt*($-.4),w:12,h:2.3,r:Math.atan2(Q/mt,lt/mt),bg:"#ffffff",fg:"#d8262e",ctr:[F,O],single:1})}o.fsq=[F,O,$+.06,6.2,w],o.blds.push([F,O,$,w])};for(let R of t.b){let F=ms(R.slice(2)),[O,$,w]=wi(F),V=R[0],G=V*3.1+(w<38?.1:.9),H=n()*90;if(Math.abs(O-20)<4&&Math.abs($+74)<4){et(F,O,$);continue}if(Math.hypot(O+4,$+16)<20||w<36||Math.abs(O-212)<9&&Math.abs($-25)<7||Math.abs(O-217)<4&&Math.abs($-117.5)<4||V===1&&w<52)continue;U.at(O,$),Xt(F),o.blds.push([O,$,Math.sqrt(w)*.7,G]);let Q=Lt(O,$,wt,34),lt=W(O,$,Math.sqrt(w)*.75+7),mt=Q[0]<24||lt;if(V===1&&w<60)U.prism(F,0,2.7,Z[H*7%4|0],{win:3,seed:H,top:Z[H*3%4|0]});else{let xt=R[1]?"#e6ecd9":K[H*13%16|0],st=[],I=!R[1]&&V>=7&&w>170&&Q[0]<24&&H%1<.34,j=(H*3|0)%5*.1;U.bevel(F,0,G,I?"#dfe4e4":xt,{win:I?8:mt?2:1,seed:H,cw:I?.1:j,out:st,top:P[H*5%5|0],cap:I?"#dfe0db":"#ece2d0",b:Math.min(.45,.2+G*.012),par:G>6?.9:0});let tt={P:F,c:[O,$],h:G,col:xt,A:w,walls:st,glass:I,sign:[]};if(Wt.push(tt),w>95&&n()<.72){let pt=2.8+n()*1.2,vt=F[0],Tt=F[1],Ft=Math.atan2(-(Tt[1]-vt[1]),Tt[0]-vt[0]);n(),U.bev=.14,U.box(O,G,$,pt+1,2.5,pt,xt,{r:Ft,top:"#e4dac6"}),U.box(O,G+2.5,$,pt+1.5,.18,pt+.5,"#efe6d3",{r:Ft}),U.bev=0;let qt=pt/2+.03;U.box(O+Math.sin(Ft)*qt,G,$+Math.cos(Ft)*qt,.95,2,.08,"#6e4a3a",{r:Ft}),tt.hut=[O,$,pt*.85]}if(R[1]){U.blob(O,G+1.2,$,2.6,2.6,2.6,"#8fb8a4",0,2),U.box(O,G+3.4,$,.16,1.5,.16,"#c9a23f");let pt=F[0];U.cyl(O+(pt[0]-O)*.8,G,$+(pt[1]-$)*.8,.8,.65,9,8,"#e6ecd9"),U.blob(O+(pt[0]-O)*.8,G+9.4,$+(pt[1]-$)*.8,.95,1.2,.95,"#8fb8a4",0,1)}}if(mt){let xt=lt&&Q[0]>24?Lt(O,$,c,40):Q,st=null;if(xt[1])for(let I=0;I<F.length;I++){let j=F[I],tt=F[(I+1)%F.length],pt=Math.hypot(tt[0]-j[0],tt[1]-j[1]);if(pt<4)continue;let vt=(j[0]+tt[0])/2,Tt=(j[1]+tt[1])/2,Ft=Lt(vt,Tt,[xt[1]],40),qt=-(tt[1]-j[1])/pt,kt=(tt[0]-j[0])/pt;(vt-O)*qt+(Tt-$)*kt<0&&(qt=-qt,kt=-kt),((Ft[2]-vt)*qt+(Ft[3]-Tt)*kt)/(Math.hypot(Ft[2]-vt,Ft[3]-Tt)||1)>.75&&(!st||Ft[0]<st.d)&&(st={d:Ft[0],mx:vt,mz:Tt,nx:qt,nz:kt,l:pt,h:G,cx:O,cz:$,e:xt[1],tx:(tt[0]-j[0])/pt,tz:(tt[1]-j[1])/pt})}st&&st.d<22&&(st.main=Q[0]<24,J.push(st))}}{let R=t.sp.shahali,[F,O]=wi(R);for(let $=0;$<R.length;$++){let w=R[$],V=R[($+1)%R.length],G=Math.hypot(V[0]-w[0],V[1]-w[1]);if(G<7)continue;let H=(w[0]+V[0])/2,Q=(w[1]+V[1])/2,lt=(V[0]-w[0])/G,mt=(V[1]-w[1])/G,xt=-mt,st=lt;if(Qt(H+xt,Q+st)&&(xt=-xt,st=-st),Qt(H+xt*2,Q+st*2))continue;let I=Lt(H,Q,gt,60);I[1]&&J.push({d:I[0],mx:H,mz:Q,nx:xt,nz:st,l:G,h:8,cx:42,cz:28,e:I[1],tx:lt,tz:mt,main:1,y0:3.2})}}let Et={gen:["\u099A\u09BE","\u09AB\u09BE\u09B0\u09CD\u09AE\u09C7\u09B8\u09BF","\u09AE\u09BF\u09B7\u09CD\u099F\u09BF","\u09AE\u09CB\u09AC\u09BE\u0987\u09B2","\u09AC\u09BF\u09B0\u09BF\u09AF\u09BC\u09BE\u09A8\u09BF","\u099C\u09C1\u09A4\u09BE","\u09AC\u0987\u0998\u09B0","\u09B8\u09C7\u09B2\u09C1\u09A8","\u09AB\u09C1\u099A\u0995\u09BE","\u0995\u09A8\u09AB\u09C7\u0995\u09B6\u09A8\u09BE\u09B0\u09BF","\u099F\u09C7\u0987\u09B2\u09BE\u09B0\u09CD\u09B8","\u099A\u09B6\u09AE\u09BE","\u0995\u09BE\u09AC\u09BE\u09AC","\u09AB\u099F\u09CB\u0995\u09AA\u09BF","\u09B9\u09CB\u099F\u09C7\u09B2","\u0998\u09A1\u09BC\u09BF","\u09AC\u09CD\u09AF\u09BE\u0982\u0995","\u0995\u09CB\u099A\u09BF\u0982","\u09A1\u09C7\u09A8\u09CD\u099F\u09BE\u09B2","\u0995\u09AE\u09CD\u09AA\u09BF\u0989\u099F\u09BE\u09B0","\u09AE\u09BE\u09AF\u09BC\u09C7\u09B0 \u09A6\u09CB\u09AF\u09BC\u09BE \u09B8\u09CD\u099F\u09CB\u09B0","\u09A8\u09BF\u0989 \u09AE\u09A6\u09BF\u09A8\u09BE \u09AB\u09BE\u09B0\u09CD\u09AE\u09C7\u09B8\u09BF","\u09AC\u09BF\u09B8\u09AE\u09BF\u09B2\u09CD\u09B2\u09BE\u09B9 \u09B9\u09CB\u099F\u09C7\u09B2","\u0986\u09B2\u09CD\u09B2\u09BE\u09B9\u09B0 \u09A6\u09BE\u09A8 \u09AD\u09CD\u09AF\u09BE\u09B0\u09BE\u0987\u099F\u09BF\u099C","\u09B0\u09B9\u09AE\u09BE\u09A8\u09BF\u09AF\u09BC\u09BE \u09AE\u09BF\u09B7\u09CD\u099F\u09BE\u09A8\u09CD\u09A8","\u09A2\u09BE\u0995\u09BE \u099F\u09C7\u09B2\u09BF\u0995\u09AE","\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09A8\u09BF\u0995\u09CD\u09B8","\u09A8\u09BF\u0989 \u09B8\u09CD\u099F\u09BE\u09B0 \u099F\u09C7\u0987\u09B2\u09BE\u09B0\u09CD\u09B8","\u099C\u09A8\u09A8\u09C0 \u09AE\u09C7\u09A1\u09BF\u0995\u09C7\u09B2 \u09B9\u09B2","\u09B8\u09A4\u09A4\u09BE \u099C\u09C7\u09A8\u09BE\u09B0\u09C7\u09B2 \u09B8\u09CD\u099F\u09CB\u09B0","\u09B9\u09BE\u099C\u09C0 \u09AC\u09BF\u09B0\u09BF\u09AF\u09BC\u09BE\u09A8\u09BF \u0998\u09B0","\u09AC\u09BE\u09AC\u09BE\u09B0 \u09A6\u09CB\u09AF\u09BC\u09BE \u09AB\u099F\u09CB\u0995\u09AA\u09BF","\u09B0\u09C2\u09AA\u09B8\u09C0 \u09AC\u09BF\u0989\u099F\u09BF \u09AA\u09BE\u09B0\u09CD\u09B2\u09BE\u09B0","\u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u099C\u09CB\u09A8","\u09B6\u09BE\u09AA\u09B2\u09BE \u0995\u09CD\u09B2\u09A5 \u09B8\u09CD\u099F\u09CB\u09B0","\u09B8\u09CB\u09A8\u09BE\u09B0 \u09AC\u09BE\u0982\u09B2\u09BE \u09B9\u09BE\u09B0\u09CD\u09A1\u0993\u09AF\u09BC\u09CD\u09AF\u09BE\u09B0","\u09A8\u09C2\u09B0 \u0985\u09AA\u099F\u09BF\u0995\u09CD\u09B8","\u09AE\u09A1\u09BE\u09B0\u09CD\u09A8 \u09B9\u09C7\u09AF\u09BC\u09BE\u09B0 \u0995\u09BE\u099F\u09BF\u0982","\u09A4\u09BE\u099C \u0997\u09CD\u09B2\u09BE\u09B8 \u09B9\u09BE\u0989\u09B8","\u0986\u09B2 \u0986\u09AE\u09BF\u09A8 \u099F\u09CD\u09B0\u09C7\u09A1\u09BE\u09B0\u09CD\u09B8","\u099C\u09AE\u099C\u09AE \u0995\u09BE\u09AC\u09BE\u09AC","\u09AE\u09BE \u099C\u09C1\u09AF\u09BC\u09C7\u09B2\u09BE\u09B0\u09CD\u09B8","\u09AC\u09BE\u0982\u09B2\u09BE \u09B8\u09CD\u09AF\u09BE\u09A8\u09BF\u099F\u09BE\u09B0\u09BF","\u09B8\u09CD\u09AE\u09BE\u09B0\u09CD\u099F \u09AE\u09CB\u09AC\u09BE\u0987\u09B2 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8","\u09B8\u09C1\u09B0\u09AE\u09BE \u09B2\u09BE\u0987\u09AC\u09CD\u09B0\u09C7\u09B0\u09BF","\u09A8\u09BF\u0989 \u09A2\u09BE\u0995\u09BE \u09AC\u09C7\u0995\u09BE\u09B0\u09BF","\u0995\u09BF\u09A1\u09B8 \u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09B2\u09CD\u09A1","\u0997\u09CD\u09B0\u09BE\u09AE\u09C0\u09A3 \u099A\u09C7\u0995","\u09A8\u09BE\u09B9\u09BE\u09B0 \u09AB\u09C1\u09A1 \u0995\u09B0\u09CD\u09A8\u09BE\u09B0","\u098F\u0995\u09CD\u09B8\u09AA\u09CD\u09B0\u09C7\u09B8 \u0995\u09C1\u09B0\u09BF\u09AF\u09BC\u09BE\u09B0","\u0986\u09A6\u09B0\u09CD\u09B6 \u0995\u09CD\u09B2\u09BF\u09A8\u09BF\u0995","\u09B8\u09BF\u099F\u09BF \u09AA\u09C7\u0987\u09A8\u09CD\u099F\u09B8","\u09B0\u0999\u09A7\u09A8\u09C1 \u0996\u09C7\u09B2\u09A8\u09BE \u0998\u09B0","\u09AB\u09CD\u09B0\u09C7\u09B6 \u099C\u09C1\u09B8 \u09AC\u09BE\u09B0","\u09AA\u09CD\u09B0\u09BF\u09A8\u09CD\u09B8 \u099F\u09BF \u09B8\u09CD\u099F\u09B2","\u09A8\u09BF\u0989 \u09AE\u09BE\u09B0\u09CD\u0995\u09C7\u099F \u09B6\u09C1"],sari:["\u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF","\u099C\u09BE\u09AE\u09A6\u09BE\u09A8\u09BF","\u0995\u09BE\u09A4\u09BE\u09A8","\u09B6\u09BE\u09A1\u09BC\u09BF \u0998\u09B0","\u09AC\u09BF\u09AF\u09BC\u09C7\u09B0 \u09AC\u09BE\u099C\u09BE\u09B0","\u09B8\u09BF\u09B2\u09CD\u0995","\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF \u0995\u09C1\u099F\u09BF\u09B0","\u09B0\u09BE\u099C\u0995\u09A8\u09CD\u09AF\u09BE \u09B6\u09BE\u09A1\u09BC\u09BF","\u09B2\u09BE\u09B2 \u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF","\u09AC\u09A7\u09C2 \u09B8\u09BE\u099C","\u09A4\u09BE\u0981\u09A4 \u09AC\u09BF\u09B2\u09BE\u09B8"],fur:["\u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0","\u09B8\u09CB\u09AB\u09BE","\u09A6\u09B0\u099C\u09BE","\u0996\u09BE\u099F","\u0986\u09B2\u09AE\u09BE\u09B0\u09BF","\u09A1\u09CB\u09B0","\u09A8\u09BF\u0989 \u09B9\u09BE\u09A4\u09BF\u09B2 \u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0","\u0995\u09BE\u09A0 \u0998\u09B0","\u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09AF\u09BC\u0995 \u09B8\u09CB\u09AB\u09BE"],fruit:["\u09AB\u09B2\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","\u0986\u09AE","\u0995\u09BE\u0981\u099A\u09BE\u09AC\u09BE\u099C\u09BE\u09B0"]};o.shops=[];let Dt=[["#d8433a","#ffffff"],["#1c7a5c","#fff3c4"],["#2a6f9e","#ffffff"],["#f6cb4f","#7d2027"],["#8c2f4c","#ffe9ad"],["#fffdf4","#c4362f"],["#ef8a45","#ffffff"],["#2f3b68","#ffe2b0"],["#fffdf4","#1c7a5c"]],re=["#e2574c","#f2c54b","#5aa7a0","#7fb3cf","#f29a72","#9cc27a"],Ot=R=>dt.push(R),Se=R=>Math.atan2(R.nx,R.nz);for(let R of Y){let F=null,O=27;for(let $ of J){let w=Math.max(-$.l/2,Math.min($.l/2,(R[0]-$.mx)*$.tx+(R[1]-$.mz)*$.tz)),V=Math.hypot(R[0]-$.mx-$.tx*w,R[1]-$.mz-$.tz*w)+($.q?$.q.length*.7:0),G=Math.max(1,Math.floor($.l/4.4))*Math.max(1,Math.min(4,Math.floor(($.h-1.5)/3.1)));V<O&&(!$.q||$.q.length<G)&&(O=V,F=$,F.u0=w)}F?(F.q=F.q||[]).push(R):o.lost=(o.lost||0)+1}J.forEach((R,F)=>{let O=Se(R);if(R.q){let $=Math.max(1,Math.floor(R.l/4.4)),w=Math.min($,R.q.length),V=Math.min(8.4,R.l/w*.9);R.q.sort((G,H)=>(G[0]-H[0])*R.tx+(G[1]-H[1])*R.tz).forEach((G,H)=>{let Q=Math.floor(H/$),lt=Math.min($,R.q.length-Q*$),mt=(H%$+.5)/lt*R.l-R.l/2,xt=R.mx+R.tx*mt,st=R.mz+R.tz*mt,I=(R.y0||3.62)+Q*3.1,j=Math.min(8.4,R.l/lt*.9);Ot({t:G[3]||G[4],e:G[3]&&G[4]&&j>5?G[4]:"",x:xt,y:I,z:st,w:j,h:j>5?1.5:1.2,r:O,c:Dt[(G[0]*7+G[1]*13+9e4)%9],ctr:[R.cx,R.cz],k:1}),o.shops.push({kind:"s",x:xt+R.nx*.4,z:st+R.nz*.4,y:I,q:G,h:Math.atan2(-R.nz,R.nx),r:j*.5,nx:R.nx,nz:R.nz})})}else if(R.l>4.5&&(n()<(R.main?.9:.5)||R.y0)){let $=(r[R.e.n]||[""])[0],w=/বেনারসি/.test($)||R.mz<-330&&R.mx>20&&R.mx<220?"sari":R.mz>150&&Math.abs(R.mx-95)<90&&R.e.ty===0?"fur":/ফলপট্টি/.test($)?"fruit":"gen",V=Et[w],G=(F*7+(n()*3|0))%V.length;Ot({t:V[G],x:R.mx,y:R.y0||3.62,z:R.mz,w:Math.min(R.l*.8,7),h:1.2,r:O,c:Dt[G*5%9],ctr:[R.cx,R.cz],k:1})}if(R.main&&R.l>5&&n()<.5){let $=Math.min(R.l*.9,9),w=re[n()*6|0];U.at(R.cx,R.cz);let V=(lt,mt,xt)=>[R.mx+R.tx*lt+R.nx*mt,xt,R.mz+R.tz*lt+R.nz*mt],G=R.tx*R.nz-R.tz*R.nx>0?1:-1,H=-$/2*G,Q=$/2*G;U.quad(V(H,1.5,2.42),V(Q,1.5,2.42),V(Q,.06,2.92),V(H,.06,2.92),w),U.quad(V(H,1.5,2.2),V(Q,1.5,2.2),V(Q,1.5,2.42),V(H,1.5,2.42),w)}});{let R=new Map(Wt.map(F=>[F.c[0]+","+F.c[1],F]));for(let F of J){let O=R.get(F.cx+","+F.cz);O&&O.sign.push({nx:F.nx,nz:F.nz,rows:F.q?Math.ceil(F.q.length/Math.max(1,Math.floor(F.l/4.4))):1})}}{let R=($,w,V)=>{let G=1e9;for(let H of c)if(!(H===V||H.jn&&!1))for(let Q=0;Q<H.P.length-1;Q++){let lt=H.P[Q],mt=H.P[Q+1],xt=H.w/2+2;Math.min(lt[0],mt[0])-xt>$||Math.max(lt[0],mt[0])+xt<$||Math.min(lt[1],mt[1])-xt>w||Math.max(lt[1],mt[1])+xt<w||(G=Math.min(G,Hu($,w,lt,mt)[0]-H.w/2))}return G},F=0,O=U.x.length;for(let $ of c)if(S($)&&!$.jn&&$.ty!==1)for(let w of[1,-1]){let V=hn($.P,w*($.w/2+.14));for(let G=0;G<V.length-1;G++){let[H,Q]=V[G],[lt,mt]=V[G+1],xt=Math.hypot(lt-H,mt-Q),st=Math.max(1,Math.round(xt/3));if(xt<1)continue;let I=Math.atan2(-(mt-Q),lt-H);for(let j=0;j<st;j++){let tt=(j+.5)/st,pt=H+(lt-H)*tt,vt=Q+(mt-Q)*tt;!b([pt-2,vt-2])||!b([pt+2,vt+2])||R(pt,vt,$)<.35||Math.hypot(pt+4,vt+16)<27||U.at(pt,vt).box(pt,.1,vt,xt/st-.04,.24,.28,(F++>>1)%2?"#f4efe2":$.ty===0?"#e9b93f":"#d8d0c0",{r:I})}}}U.fine.push([O,U.x.length])}U.bev=.09;let ne=o.glass=new Vt;if(o.fsq){let[R,F,O,$,w]=o.fsq;ne.at(R,F),ne.cyl(R,$,F,O,O,w-$,40,"#6f9fc8",{cap:!1}),ne.M=null}Fu(U,t,Ot,a),o.st=zu(U,t,Ot,ne),U.bev=0;{let R=U.build(),F=R.index.array,O=5,$=Array.from({length:(O*O+1)*2},()=>[]),w=new Uint8Array(F.length),V=U.p,G=U.ct;o.bmat=Sn({defs:{WIN:1}}),o.bcut=Sn({defs:{WIN:1,CUT:1}});let H=Jc();o.blocks=[];for(let[Q,lt]of U.fine)w.fill(1,Q,lt);for(let Q=0;Q<F.length;Q+=3){let lt=F[Q],mt=O*O,xt=G[lt*2]>9e3?V[lt*3]:G[lt*2],st=G[lt*2]>9e3?V[lt*3+2]:G[lt*2+1];G[lt*2]<9e3,mt=Math.min(O-1,Math.max(0,Math.floor((xt+640)/1140*O)))+O*Math.min(O-1,Math.max(0,Math.floor((st+570)/1070*O))),$[mt+(w[Q]?O*O+1:0)].push(F[Q],F[Q+1],F[Q+2])}for(let Q of $){if(!Q.length)continue;let lt=$.indexOf(Q)>O*O,mt=new ln;for(let j in R.attributes)mt.setAttribute(j,R.attributes[j]);mt.setIndex(new He(new Uint32Array(Q),1));let xt=new Jn,st=new X;for(let j of Q)xt.expandByPoint(st.set(V[j*3],V[j*3+1],V[j*3+2]));xt.min.y=0,xt.max.y*=1.12,mt.boundingBox=xt,mt.boundingSphere=xt.getBoundingSphere(new oi);let I=new xe(mt,o.bmat);I.castShadow=I.receiveShadow=!0,I.customDepthMaterial=H,I.userData.fine=lt,I.userData.c=xt.getCenter(new X),i.add(I),o.blocks.push(I)}}o.tris=U.x.length/3;{let R=Sn({defs:{WIN:1,GLASS:1},double:!0,rough:.08});Object.assign(R,us);let F=new xe(ne.build(),R);F.renderOrder=3,F.frustumCulled=!1,i.add(F)}{let R=document.createElement("canvas"),F=4096,O=e?2048:3072,$=e?42:52;R.width=O,R.height=F;let w=R.getContext("2d");w.fillStyle="#fff",w.fillRect(0,0,O,F);let V=0,G=0,H=0,Q={},lt=new Vt,mt=[];w.textAlign="center",w.textBaseline="middle",dt.sort((tt,pt)=>(tt.k||0)-(pt.k||0));for(let tt of dt){let pt=tt.bg||tt.c[0],vt=tt.fg||tt.c[1],Tt=tt.k?Math.max(2,Math.min(6,Math.round(tt.w/tt.h/2)*2)):Math.round(tt.w/tt.h*2)/2,Ft=tt.t+pt+Tt+(tt.e||""),qt=Q[Ft];if(!qt){let Re=tt.k?$:e?90:118,rn=Math.min(O-8,Math.round(Re*Tt));if(V+rn>O-2&&(V=0,G+=H+2,H=0),H=Math.max(H,Re),G+Re>F-2){o.missed=(o.missed||0)+1;continue}else{w.save(),w.translate(V,G),w.fillStyle=pt,w.fillRect(0,0,rn,Re),w.fillStyle=vt;let Vn=!!tt.e,Ce=Re*(Vn?.52:.66);w.font=`700 ${Ce}px ${aa}`;let fn=w.measureText(tt.t).width,L=rn-Re*.3;fn>L&&(Ce*=L/fn,w.font=`700 ${Ce}px ${aa}`),w.fillText(tt.t,rn/2,Re*(Vn?.38:.53)),Vn&&(w.font=`600 ${Re*.22}px ${aa}`,w.fillText(tt.e,rn/2,Re*.78,rn-Re*.3)),w.restore(),qt=Q[Ft]=[V/O,1-(G+Re)/F,(V+rn)/O,1-G/F],V+=rn+2}}lt.at(...tt.ctr);let kt=Math.sin(tt.r),Yt=Math.cos(tt.r),fe=Yt,ye=-kt,pe=tt.w/2,be=tt.h/2,$e=tt.x+kt*.22,sn=tt.z+Yt*.22,On=[[0,0,1,5],[0,0,1,5],[0,0,1,5],[0,0,1,5]];lt.quad([$e-fe*pe,tt.y-be,sn-ye*pe],[$e+fe*pe,tt.y-be,sn+ye*pe],[$e+fe*pe,tt.y+be,sn+ye*pe],[$e-fe*pe,tt.y+be,sn-ye*pe],"#ffffff",{w:On}),mt.push(qt[0],qt[1],qt[2],qt[1],qt[2],qt[3],qt[0],qt[3])}let xt=new Si(R);xt.anisotropy=8,xt.generateMipmaps=!0;let st=Sn({defs:{WIN:1}});st.map=xt;let I=lt.build();I.setAttribute("uv",new He(new Float32Array(mt),2));let j=new xe(I,st);j.frustumCulled=!1,j.receiveShadow=!0,i.add(j),o.signs=dt.length,o.atlasY=G}{let R=document.createElement("canvas");R.width=1024,R.height=2048;let F=R.getContext("2d");F.textAlign="center",F.textBaseline="middle";let O={},$=0,w=[],V=[],G=[],H={},Q=c.filter(I=>I.n>=0&&!I.jn).map(I=>{let j=0;for(let tt=1;tt<I.P.length;tt++)j+=Math.hypot(I.P[tt][0]-I.P[tt-1][0],I.P[tt][1]-I.P[tt-1][1]);return{e:I,L:j}}).sort((I,j)=>j.L-I.L);for(let{e:I,L:j}of Q){let tt=r[I.n];if(!tt[0])continue;let pt=I.ty<=2,vt=pt?6.4:3.6;if($>40&&O[I.n]===void 0)continue;let Tt=O[I.n];if(Tt===void 0){Tt=O[I.n]={i:$++,w:0},F.font=`600 34px ${aa}`;let Ce=Math.min(1e3,F.measureText(tt[0]).width+8);Tt.w=Ce,F.fillStyle="#ffffff",F.fillText(tt[0],Ce/2,Tt.i*48+25,1e3)}let Ft=vt*Tt.w/48;if(j<Ft*1.05)continue;let qt=I.P.length>2?I.P[I.P.length/2|0]:[(I.P[0][0]+I.P[1][0])/2,(I.P[0][1]+I.P[1][1])/2],kt=I.P[0],Yt=I.P[1];for(let Ce=0;Ce<I.P.length-1;Ce++)Math.hypot(I.P[Ce+1][0]-I.P[Ce][0],I.P[Ce+1][1]-I.P[Ce][1])>Math.hypot(Yt[0]-kt[0],Yt[1]-kt[1])&&(kt=I.P[Ce],Yt=I.P[Ce+1]);let fe=(kt[0]+Yt[0])/2,ye=(kt[1]+Yt[1])/2;if((H[I.n]||[]).some(Ce=>Math.hypot(Ce[0]-fe,Ce[1]-ye)<190))continue;(H[I.n]=H[I.n]||[]).push([fe,ye]);let pe=Yt[0]-kt[0],be=Yt[1]-kt[1],$e=Math.hypot(pe,be);pe/=$e,be/=$e,(pe<0||Math.abs(pe)<.12&&be>0)&&(pe=-pe,be=-be);let sn=-be,On=pe,Re=w.length/3;for(let[Ce,fn]of[[-1,1],[1,1],[1,-1],[-1,-1]])w.push(fe+pe*Ce*Ft/2+sn*fn*vt/2,.17,ye+be*Ce*Ft/2+On*fn*vt/2);let rn=1-(Tt.i+1)*48/2048,Vn=1-Tt.i*48/2048;V.push(0,rn,Tt.w/1024,rn,Tt.w/1024,Vn,0,Vn),G.push(Re,Re+1,Re+2,Re,Re+2,Re+3)}let lt=new ln;lt.setAttribute("position",new Xe(w,3)),lt.setAttribute("uv",new Xe(V,2)),lt.setIndex(G);let mt=new Si(R);mt.anisotropy=8;let xt=o.roadText=new js({map:mt,side:Ln,...us}),st=new xe(lt,xt);st.renderOrder=-8,st.frustumCulled=!1,i.add(st)}let D=[...Object.values(t.sp),t.ar.swim,...g.filter(R=>R[0]==="pool"||R[0]==="water"||R[0]==="pitch").map(R=>R[1]),[[-10,-240],[-80,-240],[-80,-55],[0,-55]],[[97,-82],[130,-44]]].map(R=>[Math.min(...R.map(F=>F[0])),Math.max(...R.map(F=>F[0])),Math.min(...R.map(F=>F[1])),Math.max(...R.map(F=>F[1]))]),A=(R,F,O)=>{if(Math.hypot(R+513,F-3)<118)return!1;for(let $ of D)if(R>$[0]-O&&R<$[1]+O&&F>$[2]-O&&F<$[3]+O)return!1;for(let $ of o.blds)if(Math.abs($[0]-R)<$[2]+O&&Math.abs($[1]-F)<$[2]+O)return!1;return!0},ot=[],St=[],_t=[],yt=[],Ct=[],At=["#86bb5b","#6da84f","#a5cc62","#5f9d57","#93bd6c"];for(let[R,F]of g)if(/park|grave|yard|play/.test(R)){let O=F.map(G=>G[0]),$=F.map(G=>G[1]),w=wi(F)[2],V=Math.min(26,w/(R==="park"?42:120)|0);for(let G=0;G<V;G++){let H=Math.min(...O)+n()*(Math.max(...O)-Math.min(...O)),Q=Math.min(...$)+n()*(Math.max(...$)-Math.min(...$)),lt=!1;for(let mt=0,xt=F.length-1;mt<F.length;xt=mt++)F[mt][1]>Q!=F[xt][1]>Q&&H<(F[xt][0]-F[mt][0])*(Q-F[mt][1])/(F[xt][1]-F[mt][1])+F[mt][0]&&(lt=!lt);lt&&!(H>199&&H<243&&Q>43&&Q<105)&&ot.push([H,Q,.7+n()*.6])}}for(let R of c){let F=8+n()*10,O=hn(R.P,R.w/2+(S(R)?2.4:.5)),$=null;for(let w=0;w<O.length-1;w++){let[V,G]=O[w],[H,Q]=O[w+1],lt=Math.hypot(H-V,Q-G);for(;F<lt;){let mt=F/lt,xt=V+(H-V)*mt,st=G+(Q-G)*mt;if(b([xt-2,st-2])&&b([xt+2,st+2])&&!R.jn){if(S(R))Math.hypot(xt+4,st+16)<42||(n()<.5&&A(xt,st,.4)&&!(st>195&&st<335&&xt>80&&xt<160)&&ot.push([xt,st,.62+n()*.4]),yt.push([xt,st,Math.atan2(-(Q-G),H-V)-Math.PI/2]));else if(R.ty<6&&R.w>3){let j=[xt,st,Math.atan2(-(Q-G),H-V)];_t.push(j),$&&Math.hypot($[0]-xt,$[1]-st)<42&&Ct.push([$,j]),$=j}}F+=S(R)?30:32}F-=lt}}for(let R=0;R<1500&&!e||R<900;R++){let F=h+n()*(f-h),O=u+n()*(p-u);A(F,O,1.4)&&Lt(F,O,c,8)[0]>1.6&&(n()<.22?St:ot).push([F,O,.7+n()*.55])}for(let R=0;R<26;R++){let F=R/26*6.283;ot.push([-513+Math.cos(F)*131,3+Math.sin(F)*137,.75+n()*.3])}let zt=(R,F,O,$)=>{let w=wn(R,F.length,i,{defs:{INST:1,FOLD:1},cast:!0,...$});return F.forEach((V,G)=>{nn(w,G,V[0],.1,V[1],V[2]!==void 0&&$&&$.rot?V[2]:n()*6.28,$&&$.rot?1:V[2]||1);let H=new Zt(O?O[n()*O.length|0]:"#fff");w.geometry.attributes.iCol.setXYZ(G,H.r,H.g,H.b)}),w};o.trees_=zt(un.tree().build(1),ot,At),ca(o.trees_,Vr.tree(),190,1e9),zt(un.palm().build(1),St,["#7fae55","#6b9d4c"]),o.polesM=zt(un.pole().build(1),_t,null,{rot:1});{let R=[];for(let[O,$]of Ct){let w=Math.hypot($[0]-O[0],$[1]-O[1]);for(let[V,G]of[[.75,7.32],[0,7.32],[-.75,7.32],[.5,6.5]]){let H=mt=>[mt[0]+Math.sin(mt[2])*V,mt[1]+Math.cos(mt[2])*V],Q=H(O),lt=H($);for(let mt=0;mt<7;mt++)for(let xt of[mt/7,(mt+1)/7])R.push(Q[0]+(lt[0]-Q[0])*xt,G-4*xt*(1-xt)*w*.028,Q[1]+(lt[1]-Q[1])*xt)}}let F=new ln;F.setAttribute("position",new Xe(R,3)),o.wires=new ko(F,new Pr({color:"#2f2c3a",...us,opacity:.5})),o.wires.frustumCulled=!1,o.wires.renderOrder=4,i.add(o.wires)}o.lampsM=zt(un.lamp().build(1),yt,null,{rot:1,cast:!1}),o.det=new oa(i,wn);for(let[R,F,O]of[["shahali",30,[[42,22,7],[52,40,6]]],["fire",17,[]],["abutaleb",15.6,[]],["abutaleb2",12.4,[]]]){let $=t.sp[R],[w,V,G]=wi($);for(let H=0;H<(R==="shahali"?4:1);H++)Wt.push({P:$,c:[w,V],h:F,col:"#e8cfae",A:G,walls:[],sign:[],huts:O,land:1})}o.det.dress(o,Wt),o.dressed=Wt;{let R=wn(un.tank().build(1),Math.max(1,nt.length),i,{defs:{INST:1,TANK:1}});R.visible=!0,nt.forEach((F,O)=>nn(R,O,F[0],F[1],F[2],0,F[3])),o.tanks=R}{let R=Uu,F={},O=o.stalls=[];for(let j in R)F[j]=[];let $=Object.keys(R),w=["#ef6a5a","#f6cb4f","#5aa7a0","#7fb3cf","#f29a72","#9cc27a","#e58fb0"],V=[...yt,...ot],G=(j,tt)=>V.some(pt=>Math.abs(pt[0]-j)<2&&Math.abs(pt[1]-tt)<2)||O.some(pt=>Math.hypot(pt.x-j,pt.z-tt)<3.3)||[[0,0],[1.3,0],[-1.3,0],[0,1.3],[0,-1.3]].some(pt=>Qt(j+pt[0],tt+pt[1])),H=t.metro,Q=(j,tt)=>tt>-236&&tt<-58&&j>-84&&j<4,lt=(j,tt,pt,vt)=>{let Tt={kind:"h",ty:j,x:tt,z:pt,h:vt,i:F[j].length,id:O.length,n:R[j]};return F[j].push(Tt),O.push(Tt),Tt},mt=0,xt=["cloth","fruit","shoe","tea","cover","jhal","cloth","juice","bag","fuchka","watch","cloth","veg","kebab","toy","shoe","dab","fruit","rice","cover"];for(let j of c)if(!(j.jn||!S(j)||j.ty===1))for(let tt of j.ow?[1]:[1,-1]){let pt=hn(j.P,tt*(j.w/2+(j.ty===0?2.55:1.9))),vt=3+n()*4;for(let Tt=0;Tt<pt.length-1;Tt++){let[Ft,qt]=pt[Tt],[kt,Yt]=pt[Tt+1],fe=Math.hypot(kt-Ft,Yt-qt);for(;vt<fe;){let ye=vt/fe,pe=Ft+(kt-Ft)*ye,be=qt+(Yt-qt)*ye,$e=Math.hypot(pe+4,be+16),sn=pe>100&&pe<190&&be<-290,Re=pe>60&&be>185&&be<345||$e<45?0:$e<230?.8:sn?.5:.28;n()<Re&&b([pe-3,be-3])&&b([pe+3,be+3])&&!Q(pe,be)&&!G(pe,be)&&lt(xt[mt++%20],pe,be,Math.atan2(-(Yt-qt),kt-Ft)+(tt>0?-Math.PI/2:Math.PI/2)),vt+=4.4+n()*2.4}vt-=fe}}for(let[j,tt]of[[-428,141],[30,-300],[-94,-300],[330,-372],[-300,262],[258,118],[440,-120],[-560,262],[-240,-350],[120,420],[-360,-470]]){let pt=Lt(j,tt,c,60);if(!pt[1])continue;let vt=Math.hypot(j-pt[2],tt-pt[3])||1,Tt=pt[1].w/2+(S(pt[1])?2.2:1.2),Ft=pt[2]+(j-pt[2])/vt*Tt,qt=pt[3]+(tt-pt[3])/vt*Tt;G(Ft,qt)||lt(["tea","fuchka","rice"][mt++%3],Ft,qt,Math.atan2(-(pt[3]-qt),pt[2]-Ft))}let st=hn([[-399,121],[-382,110],[-330,77],[-292,58]],8.3);for(let j=0;j<9;j++){let tt=j*6.2,pt=0;for(;pt<2&&tt>Math.hypot(st[pt+1][0]-st[pt][0],st[pt+1][1]-st[pt][1]);)tt-=Math.hypot(st[pt+1][0]-st[pt][0],st[pt+1][1]-st[pt][1]),pt++;let vt=st[pt+1][0]-st[pt][0],Tt=st[pt+1][1]-st[pt][1],Ft=Math.hypot(vt,Tt);lt("book",st[pt][0]+vt/Ft*tt,st[pt][1]+Tt/Ft*tt,Math.atan2(-Tt,vt)-Math.PI/2)}o.near_=[];for(let j in F)if(F[j].length){let tt=F[j],pt=(Ft,qt)=>wn(Ft.build(1),tt.length,i,{defs:{INST:1,FOLD:1},cast:qt}),vt=pt(ll(j),!0),Tt=pt(ll(j,1),!0);o.near_.push([tt,vt,Tt])}let I=new Zt;o.focus=(j,tt,pt)=>{for(let[vt,Tt,Ft]of o.near_){let qt=0,kt=0;for(let Yt of vt){let fe=Math.hypot(Yt.x-j,Yt.z-tt)<pt,ye=fe?Tt:Ft,pe=fe?qt++:kt++;nn(ye,pe,Yt.x,.15,Yt.z,Yt.h),I.set(w[Yt.id*5%7]),ye.geometry.attributes.iCol.setXYZ(pe,I.r,I.g,I.b)}for(let[Yt,fe]of[[Tt,qt],[Ft,kt]])Yt.count=fe,Yt.instanceMatrix.needsUpdate=!0,Yt.geometry.attributes.iCol.needsUpdate=!0}},o.focus(0,0,0),o.stallM=o.near_.flatMap(j=>[j[1],j[2]])}return o.lamps=yt,o.flood=a.flood,o.trees=ot,o.counts={b:t.b.length,trees:ot.length+St.length,stalls:o.stalls.length,shops:o.shops.length,lost:o.lost||0,lamps:yt.length},o}var Xu='"Hind Siliguri",sans-serif',qu=(i,t)=>{let e=Math.sin(t.r),n=Math.cos(t.r),s=n,r=-e,o=t.w/2,a=t.h/2,c=[0,0,1,t.dim?0:5];i.quad([t.x-s*o,t.y-a,t.z-r*o],[t.x+s*o,t.y-a,t.z+r*o],[t.x+s*o,t.y+a,t.z+r*o],[t.x-s*o,t.y+a,t.z-r*o],"#ffffff",{w:[c,c,c,c]})},Yu=(i,t,e)=>{let n=new Si(e);n.anisotropy=8;let s=Sn({defs:{WIN:1,ROOM:1}});s.map=n;let r=i.build();r.setAttribute("uv",new He(new Float32Array(t),2));let o=new xe(r,s);return o.frustumCulled=!1,o};function bn(i,t,e,n,s,r,o=700){i.font=`${o} ${r}px ${Xu}`;let a=i.measureText(t).width;a>s&&(i.font=`${o} ${r*s/a}px ${Xu}`),i.fillText(t,e,n)}function hr(i,t=1024,e=1024,n=90){let s=document.createElement("canvas");s.width=t,s.height=e;let r=s.getContext("2d");r.textAlign="center",r.textBaseline="middle";let o=new Vt,a=[],c={},l=0,h=0;for(let u of i){let f=Math.min(t-4,Math.round(n*u.w/u.h)),p=[u.t,u.e,u.bg,f].join(),_=c[p];if(!_){if(l+f>t-2&&(l=0,h+=n+2),h+n>e){console.warn("sign sheet full",u.t);continue}r.save(),r.beginPath(),r.rect(l,h,f,n),r.clip(),r.fillStyle=u.bg,r.fillRect(l,h,f,n),r.fillStyle=u.fg,u.draw?u.draw(r,l,h,f,n):(bn(r,u.t,l+f/2,h+n*(u.e?.38:.54),f-n*.3,n*(u.e?.5:.62)),u.e&&bn(r,u.e,l+f/2,h+n*.78,f-n*.3,n*.24,600)),r.restore(),_=c[p]=[l/t,1-(h+n)/e,(l+f)/t,1-h/e],l+=f+2}for(let x of u.both?[u.r,u.r+Math.PI]:[u.r]){let m=u.both?.06:0;qu(o,{...u,r:x,x:u.x+Math.sin(x)*m,z:u.z+Math.cos(x)*m}),a.push(_[0],_[1],_[2],_[1],_[2],_[3],_[0],_[3])}}return Yu(o,a,s)}var Gi=class{constructor(t,e,n){let s=this.c=document.createElement("canvas");s.width=t,s.height=e,this.g=s.getContext("2d"),this.g.textBaseline="middle";let r=new Vt,o=[];for(let a of n)qu(r,a),o.push(0,0,1,0,1,1,0,1);this.mesh=Yu(r,o,s),this.k=""}set(t,e){t!==this.k&&(this.k=t,this.g.save(),e(this.g,this.c.width,this.c.height),this.g.restore(),this.mesh.material.map.needsUpdate=!0)}};var la=[-640,-570,500,500],H1="\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF",Un=i=>String(i).replace(/\d/g,t=>H1[t]),ei=i=>i[Math.random()*i.length|0],ae=Math.random,V1=[[[-155,-570],"\u09AA\u09B2\u09CD\u09B2\u09AC\u09C0","Pallabi"],[[205,500],"\u09AB\u09BE\u09B0\u09CD\u09AE\u0997\u09C7\u099F","Farmgate"],[[-640,290],"\u0997\u09BE\u09AC\u09A4\u09B2\u09C0","Gabtoli"],[[500,55],"\u0995\u099A\u09C1\u0995\u09CD\u09B7\u09C7\u09A4","Kachukhet"]],ha=class{constructor(t,e,n,s){this.scene=t,this.gd=[],this.T=e,this.lite=s;let r=e.edges,o=this.DE=[],a=this.out={};r.forEach((P,Z)=>{let Y=W=>{let nt=W?P.P.slice().reverse():P.P,ht=[0];for(let J=1;J<nt.length;J++)ht.push(ht[J-1]+Math.hypot(nt[J][0]-nt[J-1][0],nt[J][1]-nt[J-1][1]));let dt={i:o.length,e:P,u:Z,a:W?P.b:P.a,b:W?P.a:P.b,P:nt,L:ht,len:ht[ht.length-1],ty:P.ty,w:P.w,ow:P.ow,n:P.n,jn:P.jn,big:P.big,v:[]};o.push(dt),(a[dt.a]=a[dt.a]||[]).push(dt)};Y(!1),P.ow||Y(!0)});let c=P=>Math.min(P[0]-la[0],la[2]-P[0],P[1]-la[1],la[3]-P[1])<1;this.ent=o.filter(P=>c(P.P[0])&&P.big&&P.len>6),this.exi=o.filter(P=>c(P.P[P.P.length-1])&&P.big);let l=P=>Z=>{let Y=Z?P.P[P.P.length-1]:P.P[0],W=null,nt=90;for(let ht of V1){let dt=Math.hypot(ht[0][0]-Y[0],ht[0][1]-Y[1]);dt<nt&&P.ty===0&&(nt=dt,W=ht)}return W};this.arm=(P,Z)=>l(P)(Z),this.entMain=this.ent.filter(P=>P.ty===0),this.exiMain=this.exi.filter(P=>P.ty===0);let h=[-4,-16];for(let P of o)if(!P.jn&&(a[P.b]||[]).some(Z=>Z.jn)){let Z=P.P[0],Y=Math.atan2(Z[1]-h[1],Z[0]-h[0]);P.sig=P.ty===0?Math.round((Y+Math.PI)/(Math.PI/2))%4:-1}let u=s?{bus:9,car:24,micro:5,cng:17,rick:34,auto:12,truck:3,moto:14,amb:1}:{bus:16,car:42,micro:8,cng:30,rick:46,auto:14,truck:4,moto:22,amb:2};this.V=[],this.meshes={},this.S=1.14;let f=document.createElement("canvas");f.width=2048,f.height=1824,this.pc=f;let p=f.getContext("2d"),_=0,x={car:["#f4f2ea","#d9dadb","#c3392f","#51606e","#f4f2ea","#8c97a1","#2e3b57","#e9e4d2"],micro:["#f4f2ea","#cfd4d6","#e9e4d2"],cng:["#3f9f5a","#4bab62","#379052"],rick:["#e25d8a","#3f7fae","#e5b92f","#3f9f7f","#d8574e","#8a5fb0","#e07a2e"],auto:["#3f7fae","#d8574e","#e5b92f","#3f9f7f"],bus:["#c4504a","#3f7fae","#4f9a6b","#e0a43f","#7f6fae","#d9d4c4"],truck:["#e0a43f","#c4504a","#3f7fae"],moto:["#2e3b57","#c4362f","#26202a","#3f7fae"],amb:["#fbfaf5"]};for(let P in u){let Z=u[P],Y=this.meshes[P]=wn(un[P]().build(1),Z,t,{defs:{INST:1,CLIPR:1},dyn:1});ca(Y,Vr[P](),330,1e9);for(let W=0;W<Z;W++){let nt=ei(x[P]),ht=new Zt(nt);Y.geometry.attributes.iCol.setXYZ(W,ht.r,ht.g,ht.b);let dt={kind:"v",k:P,m:Y,i:W,col:nt,id:this.V.length,vmax:ui[P][3]/3.6*(.86+ae()*.24),v:0,trip:0,x:0,z:0,h:0,L:ui[P][4]*1.12,scale:ui[P][6]*this.S};dt.pax=P==="bus"?14+(ae()*34|0):P==="rick"?2:P==="amb"?3:P==="truck"?2:1+(ae()*ui[P][5]|0),dt.pi=_++,this.plate(p,dt),this.spawn(dt,!0),this.V.push(dt)}}this.plates(t,f);let m=this.np=s?140:300;this.P=[];let d=["person","person","woman","student"],y={person:0,woman:0,student:0},g=[];for(let P=0;P<m;P++){let Z=P%9===8?"student":P%2?"woman":"person";g.push(Z),y[Z]++}this.pm={};let v={person:["#6f8fb8","#c96f4a","#e8e2d2","#87a95f","#4d5f86","#b7604f","#d9b14a","#f4f0e6","#74747f"],woman:["#d8607e","#7b4c98","#2f8a7c","#e07a2e","#3a3646","#c5283d","#4f7fae","#d9a441","#95b36a"],student:["#c4362f","#3f7fae","#e5b92f","#8a5fb0"]};for(let P in y)this.pm[P]=wn(un[P]().build(1),y[P],t,{defs:{INST:1,SWING:1,CLIPR:1},dyn:1}),ca(this.pm[P],Vr[P](),190,900);let b={person:0,woman:0,student:0},M=this.walk=o.filter(P=>P.big&&!P.jn&&P.len>14&&P.ty!==1),E=M.map(P=>P.len*(P.ty===0?5:P.ty===2?3:P.n>=0?1.2:.6)),B=0;this.wc=E.map(P=>B+=P),this.ws=B;let S=[["\u099A\u09BE \u0996\u09C7\u09A4\u09C7 \u09AF\u09BE\u099A\u09CD\u099B\u09C7\u09A8","off for a cup of tea"],["\u0985\u09AB\u09BF\u09B8\u09C7\u09B0 \u09AA\u09A5\u09C7","on the way to the office"],["\u09AC\u09BE\u099C\u09BE\u09B0 \u0995\u09B0\u09C7 \u09AB\u09BF\u09B0\u099B\u09C7\u09A8","coming home from the bazaar"],["\u09AE\u09C7\u099F\u09CD\u09B0\u09CB \u09A7\u09B0\u09AC\u09C7\u09A8","catching the metro"],["\u09AB\u09C1\u099A\u0995\u09BE\u09B0 \u0996\u09CB\u0981\u099C\u09C7","looking for fuchka"],["\u09AC\u09A8\u09CD\u09A7\u09C1\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE","waiting for a friend"],["\u0996\u09C7\u09B2\u09BE \u09A6\u09C7\u0996\u09A4\u09C7 \u09AF\u09BE\u099A\u09CD\u099B\u09C7\u09A8","going to the match"],["\u09B6\u09BE\u09A1\u09BC\u09BF \u09A6\u09C7\u0996\u09A4\u09C7 \u098F\u09B8\u09C7\u099B\u09C7\u09A8","here to look at saris"],["\u09AB\u09CB\u09A8\u09C7 \u0995\u09A5\u09BE \u09AC\u09B2\u099B\u09C7\u09A8","on the phone"],["\u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0\u09C7\u09B0 \u09A6\u09BE\u09AE \u0995\u09B0\u099B\u09C7\u09A8","bargaining over a sofa"]];g.forEach((P,Z)=>{let Y=this.pm[P],W=b[P]++,nt=new Zt(ei(v[P]));Y.geometry.attributes.iCol.setXYZ(W,nt.r,nt.g,nt.b);let ht={kind:"p",k:P,m:Y,i:W,sp:.85+ae()*.55,scale:P==="student"?1.25:1.3,act:P==="student"?["\u09B8\u09CD\u0995\u09C1\u09B2 \u09A5\u09C7\u0995\u09C7 \u09AB\u09BF\u09B0\u099B\u09C7","walking home from school"]:ei(S),id:Z,trip:0};if(Z%5===0){let dt=ei(e.stalls),J=1.35+ae()*.5,gt=(ae()-.5)*1.8;ht.still=1,ht.x=dt.x+Math.cos(dt.h)*J+Math.sin(dt.h)*gt,ht.z=dt.z-Math.sin(dt.h)*J+Math.cos(dt.h)*gt,ht.h=dt.h+Math.PI,ht.act=[dt.n[0]+", \u09A6\u09B0\u09A6\u09BE\u09AE \u099A\u09B2\u099B\u09C7","bargaining at the "+dt.n[1].toLowerCase()]}else if(Z%11===0){let dt=e.st,J=(ae()-.5)*124,gt=(ae()<.5?1:-1)*(5.6+ae()*3.6);ht.still=2,ht.y=12.9,ht.scale=1.02;{let wt=Math.abs(J);wt>3.5&&wt<18&&(gt=Math.sign(gt)*(5.6+ae()*.9))}ht.x=dt.cx+J*Math.cos(dt.r)+gt*Math.sin(dt.r),ht.z=dt.cz-J*Math.sin(dt.r)+gt*Math.cos(dt.r),ht.h=dt.r+(gt>0?1.57:-1.57),ht.act=["\u099F\u09CD\u09B0\u09C7\u09A8\u09C7\u09B0 \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE\u09AF\u09BC","waiting for the train"]}else this.stroll(ht);this.P.push(ht)});let T=[["\u09B2\u09BE\u09B2\u09C1","Lalu","#c98a52"],["\u0995\u09BE\u09B2\u09C1","Kalu","#4a4452"],["\u09AD\u09C1\u09B2\u09C1","Bhulu","#d9b98c"],["\u099F\u09BE\u0987\u0997\u09BE\u09B0","Tiger","#b8713a"],["\u09AC\u09BE\u0998\u09BE","Bagha","#a86a3c"],["\u09AE\u09BF\u09A0\u09C1","Mithu","#efe3cc"],["\u099F\u09AE\u09BF","Tommy","#8c6a4f"],["\u099D\u09A8\u09CD\u099F\u09C1","Jhontu","#6e5a52"],["\u09AA\u09C1\u099F\u09BF","Puti","#f4ecdc"]],z=[[-20,-58],[150,-372],[104,262],[-150,24],[-405,128],[30,-320],[-110,-300],[240,126],[12,262]],q=[["\u0998\u09C1\u09AE\u09BE\u099A\u09CD\u099B\u09C7","fast asleep"],["\u09B9\u09C7\u0981\u099F\u09C7 \u09AC\u09C7\u09A1\u09BC\u09BE\u099A\u09CD\u099B\u09C7","out for a stroll"],["\u0995\u09BF\u099B\u09C1 \u098F\u0995\u099F\u09BE \u09B6\u09C1\u0981\u0995\u099B\u09C7","sniffing at something"]];this.dm=wn(un.dog().build(1),9,t,{defs:{INST:1,SWING:1,CLIPR:1},dyn:1}),this.dogs=T.map((P,Z)=>{let Y=new Zt(P[2]);this.dm.geometry.attributes.iCol.setXYZ(Z,Y.r,Y.g,Y.b);let W={kind:"d",m:this.dm,i:Z,n:P,home:z[Z],sp:1.1,scale:1.55,acts:q,st:0,tm:0,trip:0,id:Z};return this.stroll(W,z[Z]),W}),this.startGame=P=>{let Z=["#c98a52","#4a4452","#d9b98c","#b8713a","#efe3cc","#8c6a4f","#6e5a52","#f4ecdc","#a86a3c","#2f2a30"];this.gm||(this.gm=wn(un.dog().build(1),P,t,{defs:{INST:1,SWING:1,CLIPR:1},dyn:1})),this.gd=Array.from({length:P},(Y,W)=>{let nt=new Zt(Z[W%Z.length]);this.gm.geometry.attributes.iCol.setXYZ(W,nt.r,nt.g,nt.b);let ht={kind:"g",m:this.gm,i:W,sp:1.2,scale:2.2,st:1,tm:ae()*4,trip:0,id:W,gone:0,jt:0};return this.stroll(ht),ht}),this.gm.geometry.attributes.iCol.needsUpdate=!0,this.gm.visible=!0},this.endGame=()=>{this.gd=[],this.gm&&(this.gm.visible=!1)};let k=n.metro,U=[0];for(let P=1;P<k.length;P++)U.push(U[P-1]+Math.hypot(k[P][0]-k[P-1][0],k[P][1]-k[P-1][1]));this.ml=U[U.length-1],this.mP=k,this.mL=U;let K=0;{let P=e.st,Z=1e9;for(let Y=0;Y<this.ml;Y+=1){let W=this.rail(Y,0),nt=Math.hypot(W[0]-P.cx,W[1]-P.cz);nt<Z&&(Z=nt,K=Y)}}this.stop=K,this.cm=wn(un.coach().build(1),12,t,{defs:{INST:1,CLIPR:1},dyn:1,cast:!1}),this.nm=wn(un.nose().build(1),4,t,{defs:{INST:1,CLIPR:1},dyn:1}),this.trains=[0,1].map(P=>({kind:"t",i:P,dir:P?-1:1,s:0,v:0,trip:0,t:P?34:4,st:"wait",pax:600+(ae()*900|0),id:P})),this.trains.forEach(P=>{P.s=P.dir>0?-70:this.ml+70}),this.sky(t),this.time=0,this.glow(t,e),this.fuel=this.V.length}plate(t,e){let n=e.pi%10*204,s=(e.pi/10|0)*96,r=ui[e.k],o=()=>10+(ae()*89|0),a=()=>1e3+(ae()*8999|0),c,l,h="#fdfcf6",u="#1c1a26";if(r[2]){let f=ei(r[2]),p=e.k==="bus"||e.k==="cng"||e.k==="truck";c="\u09A2\u09BE\u0995\u09BE \u09AE\u09C7\u099F\u09CD\u09B0\u09CB-"+f,l=Un(o())+"-"+Un(a()),p&&(h="#17734c",u="#fffef4")}else c=e.k==="rick"?"\u09B0\u09BF\u0995\u09B6\u09BE \xB7 \u09A2\u09BE\u0995\u09BE":"\u0985\u099F\u09CB \xB7 \u09AE\u09BF\u09B0\u09AA\u09C1\u09B0",l=Un(1e4+(ae()*89999|0)),h="#f2c54b",u="#7d2027";e.plate=[c,l,h,u],t.fillStyle=h,t.fillRect(n,s,202,94),t.strokeStyle=u,t.lineWidth=3,t.strokeRect(n+5,s+5,192,84),t.fillStyle=u,t.textAlign="center",t.textBaseline="middle",t.font='700 29px "Hind Siliguri",sans-serif',t.fillText(c,n+101,s+30,184),t.font='700 42px "Hind Siliguri",sans-serif',t.fillText(l,n+101,s+66,184)}plates(t,e){let n=this.V.length*2,s=new ai(.96,.455),r=new Float32Array(n*4);this.V.forEach((l,h)=>{let u=l.pi%10*204/2048,f=1-((l.pi/10|0)*96+94)/1824;for(let p of[0,1])r.set([u,f,202/2048,94/1824],(h*2+p)*4)}),s.setAttribute("iU",new ci(r,4));let o=new Si(e);o.anisotropy=4;let a=new Ue({uniforms:{t:{value:o},uN:we.uN,uRect:we.uRect},vertexShader:"attribute vec4 iU;varying vec2 v;varying vec3 w;void main(){v=iU.xy+uv*iU.zw;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"uniform sampler2D t;uniform float uN;uniform vec4 uRect;varying vec2 v;varying vec3 w;void main(){if(w.x<uRect.x||w.x>uRect.z||w.z<uRect.y||w.z>uRect.w)discard;vec3 c=texture2D(t,v).rgb;gl_FragColor=vec4(c*mix(1.,.72,uN),.93);}"});this.plm=new ki(s,a,n),this.plm.frustumCulled=!1,this.plm.instanceMatrix.setUsage(hs),t.add(this.plm);let c={car:[2.12,.5],micro:[2.33,.5],cng:[1.35,.42],rick:[1.27,.62],auto:[1.33,.5],bus:[4.88,.62],truck:[3.42,.8],moto:[.95,.5],amb:[2.5,.55]};this.V.forEach(l=>{l.po=c[l.k]})}glow(t,e){let n=(s,r,o,a)=>{let c=new ai(1,1);c.rotateX(-Math.PI/2);let l=o?Su:us,h=new Ue({uniforms:{c:{value:new Zt(r)},a:{value:1},uRect:we.uRect,uG:we.uGrow},vertexShader:"varying vec2 v;varying vec3 w;void main(){v=uv*2.-1.;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"uniform vec3 c;uniform float a;uniform vec4 uRect;varying vec2 v;varying vec3 w;void main(){if(w.x<uRect.x||w.x>uRect.z||w.z<uRect.y||w.z>uRect.w)discard;float d=1.-smoothstep("+(o?"0.,1.":".55,1.")+",length(v));gl_FragColor=vec4(c,d*a);}",...l,depthTest:!0}),u=new ki(c,h,s);return u.frustumCulled=!1,u.renderOrder=a,t.add(u),u};this.nV=this.V.length,this.sh=n(this.nV+this.P.length+9+this.air.length,"#4b4668",0,5),this.sh.material.uniforms.a.value=.34,this.sh.instanceMatrix.setUsage(hs),this.head=n(this.nV,"#ffdf9a",1,6),this.head.instanceMatrix.setUsage(hs),this.pool=n(e.lamps.length,"#ffc76b",1,6);{let s=e.walls.filter(r=>r.main||r.q);this.spill=n(s.length,"#ffb861",1,6),s.forEach((r,o)=>this.mat(this.spill,o,r.mx+r.nx*2.4,r.mz+r.nz*2.4,Math.atan2(-r.tz,r.tx),r.l*1.35,9,.23))}e.lamps.forEach((s,r)=>nn(this.pool,r,s[0]+Math.cos(s[2])*1.8,.22,s[1]-Math.sin(s[2])*1.8,0,17))}rail(t,e){let n=this.mP,s=this.mL,r=0;for(;r<s.length-2&&t>s[r+1];)r++;let o=(t-s[r])/(s[r+1]-s[r]),a=(n[r+1][0]-n[r][0])/(s[r+1]-s[r]),c=(n[r+1][1]-n[r][1])/(s[r+1]-s[r]);return[n[r][0]+(n[r+1][0]-n[r][0])*o+c*e,n[r][1]+(n[r+1][1]-n[r][1])*o-a*e,Math.atan2(-c,a)]}coach(t,e){let n=this.rail(t-7,e),s=this.rail(t+7,e);return[(n[0]+s[0])/2,(n[1]+s[1])/2,Math.atan2(-(s[1]-n[1]),s[0]-n[0])]}eta(t){let e=this.trains[t>0?0:1];if(e.st==="dwell")return 0;let n=Math.abs(this.stop-(e.dir>0?-70:this.ml+70))/14.5+6;return e.st==="wait"?e.t+n:e.done?(e.dir>0?this.ml-e.s:e.s)/17+28+n:Math.abs(this.stop-e.s)/14.5+4}stroll(t,e){let n;if(e){n=null;let r=1e9;for(let o of this.walk){let a=o.P[o.P.length>>1],c=Math.hypot(a[0]-e[0],a[1]-e[1]);c<r&&(r=c,n=o)}}else{let r=ae()*this.ws,o=0;for(;this.wc[o]<r;)o++;n=this.walk[o]}t.d=n,t.s=ae()*n.len,t.dir=ae()<.5?1:-1,t.side=n.ow||ae()<.5?1:-1,t.off=n.w/2+(n.ty===0?.35+ae()*.85:n.ty===2?.8+ae()*1.4:-.3-ae()*.5);let s=this.at(n,t.s,t.off*t.side);t.x=s[0],t.z=s[1],t.h=s[2],t.tm=3+ae()*20,t.go=1}at(t,e,n){let s=t.L,r=t.P,o=0;for(;o<s.length-2&&e>s[o+1];)o++;let a=s[o+1]-s[o]||1,c=(e-s[o])/a,l=(r[o+1][0]-r[o][0])/a,h=(r[o+1][1]-r[o][1])/a;return[r[o][0]+(r[o+1][0]-r[o][0])*c+h*n,r[o][1]+(r[o+1][1]-r[o][1])*c-l*n,Math.atan2(-h,l)]}route(t,e,n,s){let r=new Map,o=new Map,a=[[0,t]];r.set(t,0);let c=u=>u.len/[9,7,7,5,3.6,3,3][u.ty]*(1+u.i*37%10*.02);for(;a.length;){let u=0;for(let _=1;_<a.length;_++)a[_][0]<a[u][0]&&(u=_);let[f,p]=a.splice(u,1)[0];if(p===e)break;if(!(f>r.get(p)))for(let _ of this.out[p.b]||[]){if(_.u===p.u&&this.out[p.b].length>1||_.ty>n)continue;let x=f+c(_);x<(r.get(_)??1e9)&&(r.set(_,x),o.set(_,p),a.push([x,_]))}}if(!r.has(e))return null;let l=[e],h=e;for(;h!==t;)h=o.get(h),l.push(h);return l.reverse()}spawn(t,e){let n=t.k==="bus"||t.k==="truck",s=n||t.k==="micro"||t.k==="amb"||t.k==="car"&&t.i%3||t.k==="moto"&&t.i%2||t.k==="cng"&&t.i%2,r=n?3:5,o=null;for(let c=0;c<14&&!o;c++)if(s){let l=ei(this.entMain.length?this.entMain:this.ent),h=ei(this.exiMain);if(Math.hypot(l.P[0][0]-h.P[h.P.length-1][0],l.P[0][1]-h.P[h.P.length-1][1])<60)continue;o=this.route(l,h,r),o&&(t.from=this.arm(l,0),t.to=this.arm(h,1),t.thru=1)}else{let l=this.pool0=this.pool0||this.DE.filter(f=>f.big&&!f.jn&&f.ty!==6&&f.ty!==1),h=t.d&&!e?t.d:ei(l),u=ei(l);if(h===u)continue;o=this.route(h,u,r),o&&o.length<3&&(o=null),o&&(t.from=t.to=null,t.thru=0,t.dst=u.n)}if(o||(o=[ei(this.entMain)],t.thru=1),t.r=o,t.ri=0,t.d=o[0],t.lane=n||t.k==="rick"?0:ae(),e){let c=0;for(let h of o)c+=h.len;let l=ae()*c*.9;for(;t.ri<o.length-1&&l>t.d.len;)l-=t.d.len,t.d=o[++t.ri];t.s=Math.min(l,t.d.len-.1)}else t.thru&&(t.s=0);let a=this.at(t.d,t.s,this.lo(t,t.d));(e||t.thru)&&(t.x=a[0],t.z=a[1],t.h=a[2]),t.v=t.vmax*.5}lo(t,e){let n=e.w;if(e.ow){let s=Math.max(1,Math.floor(n/3)),r=Math.min(s-1,Math.floor(t.lane*s));return s===1?0:n/2-n*(r+.5)/s}return n>8?n/2-(t.lane<.55?1.7:Math.min(4.6,n/2-1.6)):n*.24}green(t){return t<0||Math.floor(this.time/17)%2===t%2}step(t){this.time+=t;let e=this.V;for(let s of this.DE)s.v.length&&(s.v.length=0);for(let s of e)s.d.v.push(s);for(let s of e){let r=s.d,o=60,a=this.lo(s,r);for(let g of r.v)if(g!==s&&g.s>s.s-.01&&(g.s>s.s||g.id<s.id)&&Math.abs(this.lo(g,r)-a)<1.7){let v=g.s-s.s-(g.L+s.L)/2;v<o&&(o=v)}let c=s.r[s.ri+1],l=r.len-s.s;if(c&&l<34){let g=this.lo(s,c);for(let v of c.v)if(v!==s&&v.s<30&&Math.abs(this.lo(v,c)-g)<1.9){let b=l+v.s-(v.L+s.L)/2;b<o&&b>-2&&(o=b)}}let h=!1;if(s.ghost>0&&(s.ghost-=t,o=14),c&&c.jn&&!r.jn&&r.sig!==void 0&&!this.green(r.sig)){h=l<90;let g=l-9-s.L/2;g>-3&&g<o&&(o=g)}let u=s.vmax*[1,.8,.8,.7,.52,.4,.4][r.ty];if(r.jn&&(u=Math.min(u,6)),c&&l<12){let g=r.P,v=c.P,b=Math.atan2(g[g.length-1][1]-g[g.length-2][1],g[g.length-1][0]-g[g.length-2][0]),M=Math.atan2(v[1][1]-v[0][1],v[1][0]-v[0][0]),E=Math.abs(b-M);E>Math.PI&&(E=2*Math.PI-E),E>.5&&(u=Math.min(u,3.4))}u=Math.min(u,Math.max(0,(o-1.1)*.85)),s.v+=Math.max(-7*t,Math.min(2.4*t,u-s.v)),s.v<.02&&(s.v=0),s.v===0?(s.wait=(s.wait||0)+t,s.wait>(r.big&&l<120&&r.sig!==void 0?40:14)&&!h&&(s.ghost=3.5,s.wait=0)):s.wait=0;let f=s.v*t;for(s.s+=f,s.trip+=f;s.s>=s.d.len;)if(s.ri<s.r.length-1)s.s-=s.d.len,s.d=s.r[++s.ri];else{s.thru&&(s.gone=1),s.s=Math.min(s.s,s.d.len);let g=s.d;this.spawn(s,!1),s.thru||(s.d=s.r[0],s.s=s.d===g?s.d.len:0,s.d===g&&s.r.length>1&&(s.ri=1,s.d=s.r[1],s.s=0));break}let p=this.at(s.d,s.s,this.lo(s,s.d));s.gone&&(s.x=p[0],s.z=p[1],s.h=p[2],s.gone=0,s.left=this.time);let _=1-Math.exp(-t*5.5),x=s.x,m=s.z;s.x+=(p[0]-s.x)*_,s.z+=(p[1]-s.z)*_;let d=s.x-x,y=s.z-m;if(Math.hypot(d,y)>.004){let v=(s.v>.6?Math.atan2(-y,d):p[2])-s.h;v=Math.atan2(Math.sin(v),Math.cos(v)),s.h+=v*(1-Math.exp(-t*6))}}for(let s of this.P)s.still||(s.tm-=t,s.tm<0&&(s.go=s.go&&ae()<.3?0:1,s.tm=s.go?6+ae()*24:2+ae()*5),s.go&&this.stepWalk(s,t));for(let s of this.gd){if(s.gone){s.jt+=t;continue}if(s.tm-=t,s.tm<0){let r=ae();s.st=r<.2?0:r<.62?1:2,s.tm=s.st===2?2.5+ae()*4:3+ae()*6,s.sp=s.st===2?5.5:1.2}s.st&&this.stepWalk(s,t)}for(let s of this.dogs)s.tm-=t,s.tm<0&&(s.st=ae()<.3?0:ae()<.75?1:2,s.tm=s.st===1?7+ae()*9:5+ae()*9),s.st===1&&this.stepWalk(s,t);this.fly(t);let n=this.trains;for(let s of n){if(s.t-=t,s.st==="wait")s.t<=0&&(s.st="run",s.s=s.dir>0?-118/2-12:this.ml+118/2+12,s.v=15,s.done=0,s.pax=600+(ae()*1200|0),s.trip=0);else if(s.st==="run"){let a=(this.stop-s.s)*s.dir,c=17;!s.done&&a>-1&&(c=Math.min(17,Math.sqrt(Math.max(0,2*.95*a)))),s.v+=Math.max(-1.3*t,Math.min(1*t,c-s.v)),!s.done&&a<.35&&(s.v=0,s.st="dwell",s.t=13,s.done=1),s.s+=s.v*t*s.dir,s.trip+=s.v*t,(s.dir>0&&s.s>this.ml+118/2+8||s.dir<0&&s.s<-118/2-8)&&(s.st="wait",s.t=s.ride?.5:22+ae()*8)}else s.t<=0&&(s.st="run");let o=this.rail(Math.max(0,Math.min(this.ml,s.s)),0);s.x=o[0],s.z=o[1],s.y=ys+1.6,s.h=o[2]+(s.dir<0?Math.PI:0)}}stepWalk(t,e){let n=t.d;if(t.s+=t.sp*e*t.dir,t.trip+=t.sp*e,t.s>n.len||t.s<0){let u=t.dir>0?n.b:n.a,f=this.DE.filter(_=>(_.a===u||_.b===u)&&_!==n&&_.u!==n.u&&_.big&&!_.jn&&_.ty!==1&&_.ty!==0==(n.ty!==0)),p=t.home&&Math.hypot(t.x-t.home[0],t.z-t.home[1])>90;if(f.length&&ae()<.8&&!p){let _=ei(f);t.d=_,t.dir=_.a===u?1:-1,t.s=t.dir>0?0:_.len,t.side=_.ow?1:t.side,t.off=_.w/2+(_.ty===0?.9+ae()*2.2:_.ty===2?1+ae():-.3-ae()*.5)}else t.dir*=-1,t.s=Math.max(0,Math.min(n.len,t.s))}let s=this.at(t.d,Math.max(0,Math.min(t.d.len,t.s)),t.off*t.side),r=1-Math.exp(-e*3),o=s[0]-t.x,a=s[1]-t.z,c=Math.min(1,2.6*t.sp*e/(Math.hypot(o,a)*r+1e-6));t.x+=o*r*c,t.z+=a*r*c;let h=s[2]+(t.dir<0?Math.PI:0)-t.h;h=Math.atan2(Math.sin(h),Math.cos(h)),t.h+=h*(1-Math.exp(-e*5))}sync(t,e=0){let s=0;for(let c of this.V){nn(c.m,c.i,c.x,.16,c.z,c.h,c.scale);let l=Math.cos(c.h),h=Math.sin(c.h),u=c.po,f=c.scale;nn(this.plm,c.id*2,c.x+l*(u[0]+.03)*f,.16+u[1]*f,c.z-h*(u[0]+.03)*f,c.h+Math.PI/2,1),nn(this.plm,c.id*2+1,c.x-l*(u[0]+.03)*f,.16+u[1]*f,c.z+h*(u[0]+.03)*f,c.h-Math.PI/2,1);let p=c.k==="bus"||c.k==="truck"?3.3:c.k==="moto"?1:2.2;this.mat(this.sh,s++,c.x,c.z,c.h,c.L*1.14,p),t>.02&&this.mat(this.head,c.id,c.x+l*(c.L*.5+3.6),c.z-h*(c.L*.5+3.6),c.h,c.k==="rick"?.01:9,4.2,.2)}for(let c of this.P)nn(c.m,c.i,c.x,c.y||.16,c.z,c.h,c.scale),c.m.geometry.attributes.iMv.array[c.i]=c.still||!c.go?0:1,c.y?this.mat(this.sh,s++,0,0,0,.001,.001):this.mat(this.sh,s++,c.x,c.z,0,.95,.95);for(let c of this.gd){let l=c.gone?Math.min(1,c.jt*2.5):0;nn(c.m,c.i,c.x,c.gone&&l>=1?-99:.16+Math.sin(l*Math.PI)*3,c.z,c.h+l*6,c.scale*(1-l*.6),c.st===0&&!c.gone?c.scale*.62:c.scale*(1-l*.6)),c.m.geometry.attributes.iMv.array[c.i]=c.st&&!c.gone?1:0}for(let c of this.dogs)nn(c.m,c.i,c.x,.16,c.z,c.h,c.scale,c.st===0?c.scale*.62:c.scale),c.m.geometry.attributes.iMv.array[c.i]=c.st===1?1:0,this.mat(this.sh,s++,c.x,c.z,c.h,1.5,.8);let r=0,o=0,a=this.hide||[-1,-1];for(let c of this.trains){let l=c.st!=="wait",h=c.dir>0?2.1:-2.1;for(let u=0;u<6;u++){let f=c.s+(u-2.5)*19.8,p=u===0||u===5,_=u===0?-1:1;if(l&&r!==a[0]){let x=this.coach(f,h);nn(this.cm,r,x[0],ys,x[1],x[2],1)}else nn(this.cm,r,0,-99,0,0,.001);if(p){if(l&&o!==a[1]){let x=this.coach(f,h);nn(this.nm,o,x[0]+Math.cos(x[2])*_*10.2,ys,x[1]-Math.sin(x[2])*_*10.2,x[2]+(_<0?Math.PI:0),1)}else nn(this.nm,o,0,-99,0,0,.001);o++}r++}}for(let c of this.air){let l=c.g;if(l.visible=c.st==="fly",l.visible){l.position.set(c.x,c.y,c.z),l.rotation.set(0,0,0),l.rotateY(c.h),l.rotateZ(c.pit),l.rotateX(c.bank),l.scale.setScalar(c.sc);for(let h of c.rot)h.rotateY(c.spin);for(let h of c.rot2)h.rotateZ(c.spin);this.mat(this.sh,s++,c.x+c.y*.2,c.z-c.y*.2,c.h,c.ty==="heli"?12:44,c.ty==="heli"?7:30)}else this.mat(this.sh,s++,0,0,0,.001,.001)}for(let c in this.meshes)this.meshes[c].instanceMatrix.needsUpdate=!0;for(let c in this.pm)this.pm[c].instanceMatrix.needsUpdate=!0,this.pm[c].geometry.attributes.iMv.needsUpdate=!0;this.dm.instanceMatrix.needsUpdate=!0,this.dm.geometry.attributes.iMv.needsUpdate=!0,this.cm.instanceMatrix.needsUpdate=this.nm.instanceMatrix.needsUpdate=this.plm.instanceMatrix.needsUpdate=this.sh.instanceMatrix.needsUpdate=!0,this.head.visible=this.pool.visible=this.spill.visible=t>.02,this.spill.material.uniforms.a.value=t*.5,this.head.material.uniforms.a.value=t*.5,this.pool.material.uniforms.a.value=t*(.34+e*.4),t>.02&&(this.head.instanceMatrix.needsUpdate=!0),this.sh.material.uniforms.a.value=.34*(1-t*.5)}mat(t,e,n,s,r,o,a,c=.19){let l=t.instanceMatrix.array,h=e*16,u=Math.cos(r),f=Math.sin(r);l[h]=u*o,l[h+1]=0,l[h+2]=-f*o,l[h+3]=0,l[h+4]=0,l[h+5]=1,l[h+6]=0,l[h+7]=0,l[h+8]=f*a,l[h+9]=0,l[h+10]=u*a,l[h+11]=0,l[h+12]=n,l[h+13]=c,l[h+14]=s,l[h+15]=1}sky(t){let e=[{ty:"heli",reg:"S2-KAK",col:"#ef6a5a",op:["\u0995\u09BE\u0995 \u09B9\u09C7\u09B2\u09BF \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8","Kaak Heli Service"],job:["\u099F\u09CD\u09B0\u09BE\u09AB\u09BF\u0995 \u09A6\u09C7\u0996\u099B\u09C7","watching the traffic"],crew:[["\u09AA\u09BE\u0987\u09B2\u099F","Pilot","\u0995\u09CD\u09AF\u09BE\u09AA\u09CD\u099F\u09C7\u09A8 \u0986\u09B0\u09BF\u09AB \u09B9\u09BE\u09B8\u09A8\u09BE\u09A4","Capt. Arif Hasnat","KH-\u09E7\u09E6\u09E7"],["\u09B8\u09B9-\u09AA\u09BE\u0987\u09B2\u099F","Co-pilot","\u09A8\u09BE\u09AC\u09BF\u09B2\u09BE \u09B0\u09B9\u09BF\u09AE","Nabila Rahim","KH-\u09E7\u09E7\u09EA"]],t:9},{ty:"heli",reg:"S2-CIL",col:"#5b9bc4",op:["\u099A\u09BF\u09B2 \u098F\u09AD\u09BF\u09AF\u09BC\u09C7\u09B6\u09A8","Cheel Aviation"],job:["\u0986\u0995\u09BE\u09B6 \u09A5\u09C7\u0995\u09C7 \u099B\u09AC\u09BF \u09A4\u09C1\u09B2\u099B\u09C7","filming from the air"],crew:[["\u09AA\u09BE\u0987\u09B2\u099F","Pilot","\u0995\u09CD\u09AF\u09BE\u09AA\u09CD\u099F\u09C7\u09A8 \u09A4\u09BE\u09A8\u09BF\u09AF\u09BC\u09BE \u09B8\u09B0\u0995\u09BE\u09B0","Capt. Tania Sarkar","CA-\u09E6\u09ED"],["\u0995\u09CD\u09AF\u09BE\u09AE\u09C7\u09B0\u09BE","Camera","\u09B0\u09BE\u0995\u09BF\u09AC \u09AE\u09CB\u09B2\u09CD\u09B2\u09BE","Rakib Molla","CA-\u09E8\u09E9"]],t:58},{ty:"plane",reg:"S2-DOS",col:"#1c7a5c",op:["\u098F\u09AF\u09BC\u09BE\u09B0 \u09A6\u09B6 \u09A8\u09AE\u09CD\u09AC\u09B0","Air Dosh Number"],job:["\u09AB\u09CD\u09B2\u09BE\u0987\u099F \u09A1\u09BF\u098F\u09A8 \u09E7\u09E6, \u09A8\u09BE\u09AE\u09BE\u09B0 \u09AA\u09A5\u09C7","flight DN 10, on its way down"],crew:[["\u0995\u09CD\u09AF\u09BE\u09AA\u09CD\u099F\u09C7\u09A8","Captain","\u0987\u09AE\u09B0\u09BE\u09A8 \u09B6\u09BF\u0995\u09A6\u09BE\u09B0","Imran Shikder","DN-\u09E6\u09E6\u09E7"],["\u09AB\u09BE\u09B0\u09CD\u09B8\u09CD\u099F \u0985\u09AB\u09BF\u09B8\u09BE\u09B0","First officer","\u09B8\u09BE\u09A6\u09BF\u09AF\u09BC\u09BE \u099C\u09BE\u09B9\u09BE\u09A8","Sadia Jahan","DN-\u09E6\u09E7\u09EE"],["\u0995\u09C7\u09AC\u09BF\u09A8 \u0995\u09CD\u09B0\u09C1","Cabin crew","\u09B0\u09C1\u09AE\u09BF \u09B9\u0995","Rumi Haque","DN-\u09E7\u09E6\u09EB"],["\u0995\u09C7\u09AC\u09BF\u09A8 \u0995\u09CD\u09B0\u09C1","Cabin crew","\u09AA\u09B2\u09BE\u09B6 \u09A6\u09A4\u09CD\u09A4","Palash Datta","DN-\u09E7\u09E7\u09E6"]],t:26}];this.air=e.map((n,s)=>{let r=n.g=new In,o=Sn({defs:{WIN:1}}),a=(l,h)=>{let u=new xe(Nu[l](n.col).build(),o);return u.frustumCulled=!1,h.add(u),u};if(a(n.ty,r),n.rot=[],n.rot2=[],n.ty==="heli"){let l=new In;l.position.set(.2,3.15,0),a("rotor",l),r.add(l),n.rot.push(l);let h=new In;h.position.set(-6.4,2.5,.3),a("tail",h),r.add(h),n.rot2.push(h)}let c=n.ty==="heli"?[-3.6,1.93,.27,2.6,.5]:[6.5,2.75,1.97,7.5,1.2];return r.add(hr([1,-1].map(l=>({t:n.ty==="heli"?n.reg:"\u098F\u09AF\u09BC\u09BE\u09B0 \u09A6\u09B6 \u09A8\u09AE\u09CD\u09AC\u09B0",x:c[0],y:c[1],z:c[2]*l,w:c[3],h:c[4],r:l>0?0:Math.PI,bg:n.ty==="heli"?n.col:"#ffffff",fg:n.ty==="heli"?"#ffffff":n.col})).concat(n.ty==="heli"?[]:[1,-1].map(l=>({t:n.reg,x:-12.5,y:2.75,z:1.75*l,w:4.2,h:.8,r:l>0?0:Math.PI,bg:"#ffffff",fg:"#26262e"}))),512,256,80)),r.visible=!1,t.add(r),Object.assign(n,{kind:"a",id:s,st:"wait",sc:n.ty==="heli"?1.7:1.35,spd:n.ty==="heli"?30:74,x:0,y:200,z:0,h:0,pit:0,bank:0,trip:0,spin:0,pax:n.ty==="plane"?132:2})})}launch(t){let e=ae()*6.283,n=(c,l,h)=>new X(c,l,h),s=[-60,-30],r;if(t.ty==="plane"){let c=2.36+(ae()-.5)*.5,l=(ae()-.5)*420,h=[Math.cos(c),Math.sin(c)],u=[-h[1],h[0]],f=(p,_,x=0)=>n(s[0]+h[0]*p+u[0]*(l+x),_,s[1]+h[1]*p+u[1]*(l+x));r=[f(-2300,420),f(-900,330,30),f(300,270,30),f(1300,220),f(2400,170,-60)]}else{let c=[[-4,-16],[-513,3],[120,-330],[-20,210]][ae()*4|0],l=84+ae()*40,h=58+ae()*40;r=[n(s[0]+Math.cos(e)*1250,l+60,s[1]+Math.sin(e)*1250),n(s[0]+Math.cos(e)*620,l+20,s[1]+Math.sin(e)*620)];let u=e+.7;for(let p=0;p<=7;p++){let _=u+p*.785;r.push(n(c[0]+Math.cos(_)*h,l,c[1]+Math.sin(_)*h))}let f=u+7*.785+.5;r.push(n(s[0]+Math.cos(f)*700,l+25,s[1]+Math.sin(f)*700),n(s[0]+Math.cos(f)*1350,l+80,s[1]+Math.sin(f)*1350))}t.path=new Bo(r,!1,"centripetal"),t.path.arcLengthDivisions=300,t.len=t.path.getLength(),t.s=0,t.trip=0,t.st="fly",t.v=t.spd,t.bank=t.pit=0;let o=t.path.getPointAt(0),a=t.path.getTangentAt(0);t.x=o.x,t.y=o.y,t.z=o.z,t.h=Math.atan2(-a.z,a.x)}fly(t){for(let e of this.air){if(e.st==="wait"){e.t-=t,e.t<=0&&this.launch(e);continue}if(e.s+=e.v*t,e.trip+=e.v*t,e.spin=t*24,e.s>=e.len){e.st="wait",e.t=e.ty==="heli"?40+ae()*50:55+ae()*60;continue}let n=e.s/e.len,s=e.path.getPointAt(n),r=e.path.getTangentAt(n);e.x=s.x,e.y=s.y,e.z=s.z;let a=Math.atan2(-r.z,r.x)-e.h;a=Math.atan2(Math.sin(a),Math.cos(a));let c=a/Math.max(t,.001);e.h+=a;let l=1-Math.exp(-t*1.6);e.bank+=(Math.max(-.42,Math.min(.42,-c*(e.ty==="heli"?.55:2.2)))-e.bank)*l,e.pit+=((e.ty==="heli"?-.1:r.y*.6+.03)-e.pit)*l,e.y+=e.ty==="heli"?Math.sin(this.time*1.1+e.id)*.8:0}}nextTrain(){let t=1e9,e=1;for(let n of this.trains){let s=n.st==="wait"?n.t+46:n.done?n.st==="dwell"?0:1e9:Math.max(1,Math.abs(this.stop-n.s)/14+6);s<t&&(t=s,e=n.dir)}return[t,e]}};var Ee=.84,ua=3.1,dl=[-7.2,-2.4,2.4,7.2],G1="#a9e650",fa="#f8f7fb",Ti="#c3c9d0",bs="#17614a",$u=X,Xr=["#ef6a5a","#5b9bc4","#f6cb4f","#69b08d","#e58fb0","#f29a56","#8f7fc0","#fffdf4","#3f6f9c","#7d2742"],ur=[["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0","Uttara North"],["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0","Uttara Center"],["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u09A6\u0995\u09CD\u09B7\u09BF\u09A3","Uttara South"],["\u09AA\u09B2\u09CD\u09B2\u09AC\u09C0","Pallabi"],["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E7","Mirpur 11"],["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6","Mirpur 10"],["\u0995\u09BE\u099C\u09C0\u09AA\u09BE\u09A1\u09BC\u09BE","Kazipara"],["\u09B6\u09C7\u0993\u09A1\u09BC\u09BE\u09AA\u09BE\u09A1\u09BC\u09BE","Shewrapara"],["\u0986\u0997\u09BE\u09B0\u0997\u09BE\u0981\u0993","Agargaon"],["\u09AC\u09BF\u099C\u09AF\u09BC \u09B8\u09B0\u09A3\u09BF","Bijoy Sarani"],["\u09AB\u09BE\u09B0\u09CD\u09AE\u0997\u09C7\u099F","Farmgate"],["\u0995\u09BE\u09B0\u0993\u09AF\u09BC\u09BE\u09A8 \u09AC\u09BE\u099C\u09BE\u09B0","Karwan Bazar"],["\u09B6\u09BE\u09B9\u09AC\u09BE\u0997","Shahbagh"],["\u09A2\u09BE\u0995\u09BE \u09AC\u09BF\u09B6\u09CD\u09AC\u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC","Dhaka University"],["\u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6 \u09B8\u099A\u09BF\u09AC\u09BE\u09B2\u09AF\u09BC","Bangladesh Secretariat"],["\u09AE\u09A4\u09BF\u099D\u09BF\u09B2","Motijheel"]],W1=["#8a5a3c","#a5714b","#74492f","#b98358"],da=(i,t,e,n,s,r={})=>{let o=r.skin||W1[Math.abs(Math.round(t*7+n*13))%4];if(r.sit){let h=r.sit;if(r.lady)i.cyl(t,e+.06,n+h*.36,.24,.2,.42,8,s),i.box(t,e+.42,n+h*.2,.36,.16,.46,s);else for(let u of[.1,-.1])i.box(t+u,e,n+h*.42,.13,.46,.14,"#4d5570"),i.box(t+u,e+.42,n+h*.2,.15,.15,.5,"#4d5570");i.cyl(t,e+.46,n,.22,.14,.58,8,s),i.blob(t,e+1.2,n,.145,.16,.145,o,0,1),r.lady?i.blob(t,e+1.23,n-h*.035,.165,.175,.165,r.scarf||s,0,1):i.blob(t,e+1.28,n-h*.02,.155,.11,.155,"#26202a",0,1);return}r.lady?i.cyl(t,e,n,.28,.14,1.3,9,s):(i.cyl(t,e,n,.17,.16,.78,8,"#4d5570"),i.cyl(t,e+.72,n,.23,.13,.62,8,s)),i.blob(t,e+1.47,n,.145,.16,.145,o,0,1);let a=r.h||0,c=-Math.cos(a)*.035,l=Math.sin(a)*.035;r.lady?i.blob(t+c,e+1.5,n+l,.168,.18,.168,r.scarf||"#f6f0e6",0,1):i.blob(t+c,e+1.55,n+l,.155,.115,.155,"#26202a",0,1)},X1=(i,t,e,n)=>{let s=(o,a,c)=>[t+c,e+Math.cos(o)*a,n+Math.sin(o)*a];for(let o=0;o<9;o++){let a=o/9*6.2832,c=(o+1)/9*6.2832;i.quad(s(a,.055,.008),s(c,.055,.008),s(c,.082,.008),s(a,.082,.008),"#ffffff",{id:.37}),i.quad(s(c,.055,-.008),s(a,.055,-.008),s(a,.082,-.008),s(c,.082,-.008),"#ffffff",{id:.37})}},ma=i=>{let t=new xe(i.build(),Sn({defs:{WIN:1,ROOM:1}}));return t.frustumCulled=!1,t};function q1(){let i=new Vt,t=[[-9.55,-7.9],[-6.5,-3.1],[-1.7,1.7],[3.1,6.5],[7.9,9.55]];i.box(0,Ee-.06,0,19.2,.06,2.7,"#d9d6e2"),i.box(0,ua,0,19.2,.06,2.8,"#fbfafd",{bot:1});for(let e of[1,-1]){for(let[n,s]of t){let r=(n+s)/2,o=s-n;i.box(r,Ee,e*1.38,o,.92,.08,fa),i.box(r,2.56,e*1.38,o,.56,.08,fa);for(let a of[n+.06,s-.06])i.box(a,1.74,e*1.38,.12,.84,.08,"#eceaf2");if(o>3){i.box(r,Ee,e*1.18,o-.1,.38,.32,"#e2dfea");for(let a=0;a<7;a++){let c=r-1.41+a*.47;i.box(c,Ee+.38,e*1.08,.45,.07,.5,G1),i.box(c,Ee+.45,e*1.31,.45,.46,.07,"#94da3e")}for(let a of[n,s])i.box(a,Ee+.32,e*1.08,.04,.78,.52,"#fdfcff"),i.cyl(a,Ee,e*.82,.022,.022,ua-Ee,7,Ti)}}for(let n of dl){for(let s of[-.35,.35]){i.box(n+s,Ee,e*1.39,.69,.92,.05,"#eceaf2");for(let r of[-.31,.31])i.box(n+s+r,Ee+.92,e*1.39,.07,.84,.05,"#eceaf2")}i.box(n,2.6,e*1.37,1.38,.52,.1,"#fdfcff"),i.box(n,Ee,e*1.13,1.36,.012,.1,"#f6cb4f")}i.cyl(-9.2,2.62,e*.62,.02,.02,18.4,6,Ti,{axis:"x"});for(let n=-8.9;n<9;n+=.52)i.box(n,2.4,e*.62,.02,.22,.03,"#efeaf6"),X1(i,n,2.33,e*.62);i.box(0,3.04,e*.5,18.8,.06,.13,"#fffef0",{win:5});for(let n of[1,-1])i.box(n*9.58,Ee,e*.96,.08,ua-Ee,.82,fa)}for(let e of[-4.8,0,4.8])i.cyl(e,Ee,0,.022,.022,ua-Ee,7,Ti),i.box(e+1.2,3.05,0,1.5,.05,.4,"#e2dfea");for(let e of[1,-1])i.box(e*9.58,Ee,0,.06,1,1.1,"#eceaf2"),i.box(e*9.58,Ee+1,0,.05,.85,1.1,"#bcd9e4"),i.box(e*9.58,Ee+1.85,0,.08,.42,1.1,fa);return ma(i)}function Y1(i){let t=new Vt,e=gs(700+i*31),n=()=>i===1||e()<.42,s=()=>Xr[e()*Xr.length|0],r=()=>["#f6f0e6","#e58fb0","#7fb3cf","#3a3646","#f6cb4f"][e()*5|0];for(let o of[-4.8,0,4.8])for(let a of[1,-1])for(let c=0;c<7;c++)e()<(o===0?.2:.62)&&da(t,o-1.41+c*.47,Ee,a*1.08,s(),{sit:-a,lady:n(),scarf:r()});for(let o=0;o<7;o++){let a=[-8.4,-6.9,-5.4,3.3,5.2,6.8,8.3][o]+e()*.5;e()<.75&&da(t,a,Ee,(e()<.5?1:-1)*(.42+e()*.2),s(),{lady:n(),scarf:r(),h:e()*6})}return ma(t)}function $1(){let i=new Vt,t="#5a6377",e="#eef0f3";i.box(9.6,Ee-.06,0,3.1,.06,2.75,"#8d93a3"),i.box(9.6,2.98,0,3.1,.06,2.8,"#f3f4f7",{bot:1}),i.box(8.05,Ee,0,.08,2.2,2.75,e);for(let n of[1,-1]){i.box(9.6,Ee,n*1.38,3.1,1,.08,e),i.box(9.6,2.66,n*1.38,3.1,.34,.08,e);for(let s of[8.2,9.55])i.box(s,1.8,n*1.38,.16,.9,.08,e);i.box(11,1.55,n*1.3,.14,1.45,.16,"#dfe3e8")}i.box(11.05,Ee,0,.1,.78,2.75,e),i.box(11.02,2.74,0,.14,.26,2.75,"#dfe3e8"),i.box(10.55,Ee,0,.95,.66,2.55,t,{top:"#707a90"}),i.box(10.78,1.5,0,.42,.16,2.5,"#4b5263",{top:"#667087"});for(let n of[-.5,.28])i.box(10.5,1.5,n,.08,.38,.66,"#2f3543");i.box(10.25,1.5,.92,.3,.05,.26,"#3b4252"),i.box(10.27,1.55,.92,.05,.17,.05,Ti),i.box(10.27,1.71,.92,.09,.09,.17,"#d8433a");for(let n=0;n<6;n++)i.cyl(10.22+n%2*.11,1.5,-1.12+(n/2|0)*.12,.032,.032,.03,8,["#69b08d","#f6cb4f","#ef6a5a"][n%3]);return i.box(10.2,1.5,-.1,.16,.03,.5,"#3b4252"),ma(i)}var pa=class{constructor(t,e,n,s,r,o){Object.assign(this,{scene:t,T:e,sim:n,D:s,cam:r,api:o,on:null,yaw:0,pitch:0,yv:0,pv:0,p:new $u,keys:{},mv:0,veil:0,blink:0,tm:0}),this.car=new In,this.car.visible=!1,t.add(this.car),this.m4=new Me,this.buildStation()}buildStation(){let t=this.T.st,e=t.L/2-2,n=new Vt,s=[],r=Math.cos(t.r),o=Math.sin(t.r);this.H=e,this.w=(y,g)=>[t.cx+y*r+g*o,t.cz-y*o+g*r],this.l=(y,g)=>(y-=t.cx,g-=t.cz,[y*r-g*o,y*o+g*r]);let a=y=>{let g=this.w(y.x,y.z);s.push({...y,x:g[0],z:g[1],r:t.r+y.r})},c={bg:bs,fg:"#ffffff"},l={bg:"#fffdf4",fg:"#2b2940"};n.xf(t.cx,0,t.cz,t.r);for(let y of[1,-1]){for(let v=0;v<10;v++){let b=-7.6+v*1.7;if(n.box(y*24,7.4,b,1.7,1.02,.3,"#eef0f2",{top:"#cfd6da"}),n.box(y*24.6,7.4+1.02,b,.28,.06,.2,v%2?"#69d08d":"#ef6a5a",{win:5}),v<9)for(let M of[.32,-.32])n.box(y*24,7.4+.35,b+.85+M*1.25,.05,.55,.42,"#ef8a7a")}for(let v of[10,-10])n.box(y*24,7.4,v,.08,1.1,3.6,"#dcebee"),n.box(y*24,7.4+1.1,v,.12,.07,3.6,Ti);for(let v=0;v<4;v++){let b=y*(34+v*2.5);n.box(b,7.4,-11.3,1.7,2.1,.7,"#c3c9ce"),n.box(b,7.4+1.05,-10.93,1.5,.1,.16,"#9aa3aa"),n.box(b-.25,7.4+1.22,-10.94,.62,.44,.04,"#d9f1fb",{win:5}),n.box(b+.42,7.4+1.2,-10.94,.3,.3,.04,"#2f3543"),n.box(b,7.4+.55,-10.94,1.3,.3,.04,bs),a({t:"\u099F\u09BF\u0995\u09C7\u099F \u09AC\u09BF\u0995\u09CD\u09B0\u09AF\u09BC \u09AE\u09C7\u09B6\u09BF\u09A8",e:"Ticket Vending Machine",x:b,y:7.4+1.9,z:-10.92,w:1.64,h:.34,r:0,...c})}n.box(y*38,7.4,10.6,9,1.05,2,"#f7f5ee",{top:"#e2dfea"}),n.box(y*38,7.4+2.3,10.4,9.4,.6,2.5,bs);for(let v=-2;v<=2;v++)n.box(y*38+v*2.2,7.4+1.05,9.7,.1,1.25,.1,Ti);for(let v of[-1.5,.5])da(n,y*38+v*2.2,7.4,11,"#69b08d",{lady:v<0,scarf:"#fffdf4"});a({t:"\u099F\u09BF\u0995\u09C7\u099F \u0995\u09BE\u0989\u09A8\u09CD\u099F\u09BE\u09B0",e:"Ticket Office",x:y*38,y:7.4+2.6,z:9.13,w:6,h:.52,r:Math.PI,...c}),a({t:"\u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE\u09C7 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE\u09B0 \u09AA\u09A5",e:"To the platforms",x:y*25.2,y:10,z:0,w:5.4,h:.8,r:y*Math.PI/2,...c}),a({t:"\u09AC\u09C7\u09B0 \u09B9\u0993\u09AF\u09BC\u09BE\u09B0 \u09AA\u09A5",e:"Way out",x:y*22.8,y:10,z:0,w:4.2,h:.8,r:-y*Math.PI/2,bg:"#f6cb4f",fg:"#2b2940"});for(let v of[1,-1]){let M=ve[1]-ve[0];for(let B=0;B<22;B++){let S=y*(ve[1]-(B+.5)*M/22),T=(B+1)*5.5/22;n.box(S,7.4+T-.3,v*8.7,M/22+.02,.3,.95,"#f3f1ea",{bot:1}),n.box(S,7.4+T-.3,v*7.7,M/22+.02,.3,.95,B%2?"#8b93a5":"#7b8397",{bot:1})}for(let B of[7.22,8.2,9.18]){let S=(z,q)=>[y*z,q,v*B],T=[S(ve[1],7.5),S(ve[0],13),S(ve[0],13.9),S(ve[1],8.4)];n.quad(T[0],T[1],T[2],T[3],"#dcebee",{id:.4}),n.quad(T[1],T[0],T[3],T[2],"#dcebee",{id:.4})}n.box(y*(ve[0]+ve[1])/2,12.9,v*7.12,M,1.05,.07,"#dcebee"),n.box(y*(ve[0]+ve[1])/2,12.9,v*9.28,M,1.05,.07,"#dcebee"),n.box(y*(ve[1]+.05),12.9,v*8.2,.07,1.05,2.2,"#dcebee");let E=v<0?["\u09AE\u09A4\u09BF\u099D\u09BF\u09B2 \u0985\u09AD\u09BF\u09AE\u09C1\u0996\u09C0","Towards Motijheel"]:["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0 \u0985\u09AD\u09BF\u09AE\u09C1\u0996\u09C0","Towards Uttara North"];a({t:E[0],e:E[1],x:y*17.4,y:10.1,z:v*8.2,w:3.6,h:.7,r:y*Math.PI/2,...l})}n.box(y*58,7.4,-11.2,4,2.6,1.4,"#ef8a45",{top:"#fffdf4"}),n.box(y*58,7.4+.95,-10.45,3.6,1.1,.06,"#dcebee");for(let v=0;v<8;v++)n.box(y*58-1.5+v*.42,7.4+1.05,-10.7,.26,.3+v%3*.1,.2,Xr[v]);a({t:"\u099A\u09BE \u0993 \u09A8\u09BE\u09B8\u09CD\u09A4\u09BE",e:"Tea and snacks",x:y*58,y:7.4+2.3,z:-10.4,w:3.4,h:.5,r:0,bg:"#fffdf4",fg:"#c4362f"})}for(let y=-73.7;y<75;y+=13.4)for(let g of[5.9,-5.9])n.cyl(y,7.4,g,.42,.42,4.1,12,"#f7f5ee",{cap:!1});for(let y=-72;y<74;y+=8)for(let g of[3.2,-3.2,10.4,-10.4])n.box(y,Math.abs(g)<4?10.3:11.4,g,4.6,.07,.22,"#fffef0",{win:5,bot:1});a({t:"line",x:0,y:9.1,z:-11.75,w:26,h:2,r:0,bg:"#fffdf4",fg:bs,draw:(y,g,v,b,M)=>{y.fillStyle=bs,y.textAlign="left",bn(y,"\u098F\u09AE\u0986\u09B0\u099F\u09BF \u09B2\u09BE\u0987\u09A8 \u09EC",g+20,v+M*.16,400,M*.2),y.textAlign="center",y.fillRect(g+50,v+M*.52,b-100,M*.05),ur.forEach((E,B)=>{let S=g+50+B*(b-100)/15;y.fillStyle=B===5?"#d8433a":"#fff",y.strokeStyle=bs,y.lineWidth=4,y.beginPath(),y.arc(S,v+M*.545,B===5?11:7,0,7),y.fill(),y.stroke(),y.fillStyle=B===5?"#d8433a":"#2b2940",bn(y,E[0],S,v+M*(B%2?.82:.36),b/9,B===5?21:16)})}});let h=new Set;for(let y=0;y<6;y++)for(let g of dl)h.add(+((y-2.5)*19.8+g).toFixed(2));let u=[...h].sort((y,g)=>y-g);for(let y of[1,-1]){let g=-64,v=(b,M)=>{M-b<.3||(n.box((b+M)/2,12.9,y*4.62,M-b,.55,.14,"#eef0f2"),n.box((b+M)/2,13.45,y*4.62,M-b,.85,.06,"#d9ecf3"),n.box((b+M)/2,14.3,y*4.62,M-b,.08,.14,Ti))};for(let b of u)v(g,b-.95),n.box(b,12.9,y*4.6,1.8,1.3,.06,"#f7fafb"),n.box(b,13.45,y*4.6,1.5,.55,.09,"#c9e4ee"),n.box(b,12.91,y*5.5,1.8,.03,.44,"#69b08d"),g=b+.95;v(g,64);for(let b of[-52,-38,-26,26,38,52]){n.box(b,13.3,y*9.9,2.6,.09,.5,"#5aa7a0"),n.box(b,13.4,y*10.12,2.6,.5,.07,"#5aa7a0");for(let M of[1,-1])n.box(b+M,12.9,y*9.9,.1,.4,.4,Ti);da(n,b+.6,12.9,y*9.95,Xr[Math.abs(b)%9],{sit:-y,lady:b<0,scarf:"#f6f0e6"})}for(let b of[-60,-31,31,60])a({t:"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6",e:"Mirpur 10",x:b,y:15.6,z:y*7.4,w:4.6,h:.95,r:Math.PI/2,both:1,...c}),n.box(b,16.1,y*7.4,.08,2.6,.08,Ti);for(let b of[-68,68])a({t:y<0?"\u09AE\u09A4\u09BF\u099D\u09BF\u09B2":"\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0",e:y<0?"Motijheel":"Uttara North",x:b,y:14.9,z:y*11.7,w:5,h:1.1,r:y>0?Math.PI:0,...l})}n.M=null;let f=this.station=new In;f.add(ma(n),hr(s,2048,1024,112)),this.scene.add(f);let p=(y,g)=>g.map(([v,b])=>{let M=this.w(v,y*7.4);return{x:M[0]+Math.sin(t.r+b)*.08,y:15.4,z:M[1]+Math.cos(t.r+b)*.08,w:3.4,h:.9,r:t.r+b}}),_=[[-18,Math.PI/2],[-18,-Math.PI/2],[18,Math.PI/2],[18,-Math.PI/2],[45,Math.PI/2],[45,-Math.PI/2],[-45,Math.PI/2],[-45,-Math.PI/2]];this.led=[-1,1].map(y=>{let g=new Gi(512,136,p(y,_));return f.add(g.mesh),g}),this.clock=new Gi(256,256,[-1,1].flatMap(y=>[[-10,1],[-10,-1]].map(([g,v])=>{let b=this.w(g,y*6.2),M=t.r+v*Math.PI/2;return{x:b[0]+Math.sin(M)*.07,y:15.7,z:b[1]+Math.cos(M)*.07,w:1.3,h:1.3,r:M}}))),f.add(this.clock.mesh);let x=this.api.lite?14:26;this.cr=[],this.cm={person:wn(un.person().build(1),x,this.scene,{defs:{INST:1,SWING:1,ROOM:1},dyn:1}),woman:wn(un.woman().build(1),x,this.scene,{defs:{INST:1,SWING:1,ROOM:1},dyn:1})};let m=gs(77),d={person:0,woman:0};for(let y=0;y<x;y++){let g=y%2?"woman":"person",v=m()<.5?1:-1,b=m()<.5?1:-1,M=-6.75+(m()*9|0)*1.7,E=b*(y%3?8.7:7.7),B=(m()-.5)*90,S=[[v*(56+m()*12),7.4,(m()-.5)*18],[v*(34+m()*8),7.4,m()<.5?-9.6:8.2],[v*28,7.4,M],[v*21,7.4,M],[v*ve[1],7.4,E],[v*ve[0],12.9,E],[v*2.6,12.9,b*6.3],[B,12.9,b*(5.9+m()*.8)]],T=new Zt(Xr[m()*10|0]);this.cm[g].geometry.attributes.iCol.setXYZ(d[g],T.r,T.g,T.b),this.cr.push({m:this.cm[g],i:d[g]++,L:S,s:m()*7,d:m()<.5?1:-1,v:1.05+m()*.4,w:0,h:0})}for(let y in this.cm)this.cm[y].count=d[y]}crowd(t){for(let e of this.cr){let n=Math.max(0,Math.min(e.L.length-2,Math.floor(e.s))),s=e.L[n],r=e.L[n+1],o=Math.hypot(r[0]-s[0],r[1]-s[1],r[2]-s[2])||1;e.w>0?e.w-=t:(e.s+=e.d*e.v*t/o,(e.s>=e.L.length-1||e.s<=0)&&(e.s=Math.max(0,Math.min(e.L.length-1.001,e.s)),e.d*=-1,e.w=3+Math.random()*14));let a=e.s-n,c=s[0]+(r[0]-s[0])*a,l=s[2]+(r[2]-s[2])*a,h=s[1]+(r[1]-s[1])*a,u=this.w(c,l),p=Math.atan2(-(r[2]-s[2])*e.d,(r[0]-s[0])*e.d)+this.T.st.r-e.h;p=Math.atan2(Math.sin(p),Math.cos(p)),e.h+=p*(1-Math.exp(-t*6));let _=this.cam.position,x=this.on==="station"&&Math.abs(_.x-u[0])<1.5&&Math.abs(_.z-u[1])<1.5&&Math.abs(_.y-1.6-h)<2;nn(e.m,e.i,u[0],h,u[1],e.h,x?.001:1),e.m.geometry.attributes.iMv.array[e.i]=e.w>0?0:1}for(let e in this.cm)this.cm[e].instanceMatrix.needsUpdate=!0,this.cm[e].geometry.attributes.iMv.needsUpdate=!0}boards(){let t=this.sim,e=s=>(s=Math.max(0,Math.round(s)),`${s/60|0}:${String(s%60).padStart(2,"0")}`);this.led.forEach((s,r)=>{let o=t.eta(r?-1:1),a=o<=0?"\u098F\u0996\u09A8":this.api.bn(e(o)),c=a;s.set(c,(l,h,u)=>{l.fillStyle="#15171c",l.fillRect(0,0,h,u),l.fillStyle="#ff9d3c",l.textAlign="left",bn(l,r?"\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0":"\u09AE\u09A4\u09BF\u099D\u09BF\u09B2",18,u*.33,h*.62,54),bn(l,r?"Uttara North":"Motijheel",18,u*.76,h*.6,32,600),l.textAlign="right",bn(l,a,h-18,u*.52,h*.34,62)})});let n=this.api.dhaka();this.clock.set(n.join(),(s,r)=>{s.fillStyle="#26262e",s.fillRect(0,0,r,r),s.fillStyle="#fffef8",s.beginPath(),s.arc(r/2,r/2,r*.47,0,7),s.fill(),s.fillStyle="#26262e",s.textAlign="center";for(let o=1;o<=12;o++){let a=o/6*Math.PI;bn(s,this.api.bn(o),r/2+Math.sin(a)*r*.37,r/2-Math.cos(a)*r*.37,60,32)}s.strokeStyle="#26262e",s.lineCap="round";for(let[o,a,c]of[[(n[0]%12+n[1]/60)/6*Math.PI,.22,11],[n[1]/30*Math.PI,.33,7]])s.lineWidth=c,s.beginPath(),s.moveTo(r/2,r/2),s.lineTo(r/2+Math.sin(o)*r*a,r/2-Math.cos(o)*r*a),s.stroke()})}buildCar(){if(this.shell)return;let t=[],e=(o,a,c)=>t.push({x:o,y:c.y||2.82,z:a*1.325,w:c.w||2.6,h:c.h||.36,r:a>0?Math.PI:0,...c}),n=[["\u09A6\u09B0\u099C\u09BE\u09AF\u09BC \u09B9\u09C7\u09B2\u09BE\u09A8 \u09A6\u09C7\u09AC\u09C7\u09A8 \u09A8\u09BE","Do not lean on the doors","#fffdf4","#c4362f"],["\u09AC\u09AF\u09BC\u09B8\u09CD\u0995 \u0993 \u0997\u09B0\u09CD\u09AD\u09AC\u09A4\u09C0\u09A6\u09C7\u09B0 \u09AC\u09B8\u09A4\u09C7 \u09A6\u09BF\u09A8","Please give up your seat","#dff3e6",bs],["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6, \u0995\u09BE\u0997\u099C\u09C7\u09B0 \u09B6\u09B9\u09B0","Mirpur 10 in miniature","#7d2742","#ffe9ad"]],s=0;for(let o of[1,-1])for(let a of[-4.8,0,4.8]){let c=n[s++%3];e(a,o,{t:c[0],e:c[1],bg:c[2],fg:c[3]})}this.shell=q1(),this.shell.add(hr(t,1024,512,92));let r=[];for(let o of[1,-1])for(let a of dl)r.push({x:a,y:2.82,z:o*1.31,w:1.36,h:.3,r:o>0?Math.PI:0});this.next=new Gi(512,112,r),this.shell.add(this.next.mesh),this.car.add(this.shell),this.pax={},this.lady=hr([1,-1].map(o=>({t:"\u09AE\u09B9\u09BF\u09B2\u09BE \u0995\u09CB\u099A",e:"Women's coach",x:o*9.5,y:2.9,z:0,w:1.7,h:.34,r:-o*Math.PI/2,bg:"#e25d8a",fg:"#ffffff"})),512,128,100),this.car.add(this.lady),this.cab=$1(),this.dash=new Gi(512,256,[{x:10.45,y:1.7,z:-.5,w:.6,h:.3,r:-Math.PI/2}]),this.dash2=new Gi(512,256,[{x:10.45,y:1.7,z:.28,w:.6,h:.3,r:-Math.PI/2}]),this.cab.add(this.dash.mesh,this.dash2.mesh),this.car.add(this.cab)}setCoach(t){this.n=t;for(let n in this.pax)this.pax[n].visible=!1;this.pax[t]||this.car.add(this.pax[t]=Y1(t));let e=this.on==="cab";this.pax[t].visible=!e,this.shell.visible=!e,this.lady.visible=!e&&t===1,this.cab.visible=e,this.k=this.tr.dir>0?6-t:t-1,this.sim.hide=[this.tr.i*6+this.k,e||t===1?this.tr.i*2+(this.tr.dir>0?1:0):-1]}enter(t,e={}){if((this.on==="coach"||this.on==="cab")&&(this.tr&&(this.tr.ride=0),this.sim.hide=null),this.on=t,this.keys={},this.mv=0,this.yv=this.pv=0,this.car.visible=!1,this.auto=null,this.fov=62,t==="coach"||t==="cab"){this.buildCar(),this.car.visible=!0;let n=this.tr=e.train||this.tr||this.sim.trains[0];n.ride=1,n.st==="wait"&&(n.t=0,this.sim.step(.02)),t==="cab"?(this.setCoach(1),this.p.set(8.95,Ee+1.42,0),this.yaw=0,this.pitch=-.07,this.fov=66):(this.setCoach(e.n||this.n||3),this.p.set(e.x??-2.6,Ee+1.5,e.z??-.12),this.yaw=e.yaw??.42,this.pitch=-.05)}else if(t==="station"){let n={hall:[47,7.4,1,Math.PI,0],ticket:[43.5,7.4,-5.4,Math.PI/2+.42,.02],gate:[31,7.4,-1,Math.PI,0],south:[-2,12.9,-6.6,.32,0],north:[2,12.9,6.6,Math.PI-.32,0]}[e.at||"hall"];this.at=e.at||"hall",this.p.set(n[0],n[1],n[2]),this.yaw=n[3],this.pitch=n[4],this.fov=64}else{let n=e.stall||this.sim.T.stalls.filter(a=>Math.hypot(a.x+4,a.z+16)<90).sort((a,c)=>Math.hypot(a.x-40,a.z+10)-Math.hypot(c.x-40,c.z+10))[0]||this.T.stalls[0],s=Math.cos(n.h),r=-Math.sin(n.h);this.p.set(n.x+s*2.6+r*7,.15,n.z+r*2.6-s*7);let o=Math.atan2(-(n.z-this.p.z),n.x-this.p.x);this.yaw=o,this.pitch=-.03,this.fov=58}this.vy=this.p.y,this.since=0}leave(){let t=this.focus();return this.tr&&(this.tr.ride=0),this.sim.hide=null,this.on=null,this.car.visible=!1,this.veil=0,t}focus(){return{x:this.cam.position.x,y:this.cam.position.y,z:this.cam.position.z}}look(t,e){let n=this.fov/62*.0034;this.yaw+=t*n,this.pitch=Math.max(-1.15,Math.min(1.15,this.pitch+e*n)),this.yv=t*n,this.pv=0}floor(t,e,n){let s=Math.abs(t),r=Math.abs(e),o=this.H;if(r>7.25&&r<9.15&&s>ve[0]-.2&&s<ve[1]+.2){let a=12.9-(Math.max(ve[0],Math.min(ve[1],s))-ve[0])/(ve[1]-ve[0])*5.5;return Math.abs(a-n)<.75||n<9&&s>13.5?a:null}return n>11.5?r>5&&r<11.5&&s<o-6&&!(r>6.9&&r<9.5&&s>ve[0]+.1&&s<ve[1]+.4)?12.9:null:s>o-6||r>11.4||r>6.95&&r<9.45&&s>ve[0]&&s<ve[1]-.3?null:7.4}update(t){this.tm+=t,this.since=(this.since||0)+t;let e=this.on;if((e==="station"||this.near)&&(this.crowd(t),this.bt=(this.bt||0)-t,this.bt<0&&(this.bt=.5,this.boards())),!e)return;let n=this.keys,s=(n.w||n.arrowup?1:0)-(n.s||n.arrowdown?1:0)+this.mv,r=(n.d?1:0)-(n.a?1:0),o=(n.q||n.arrowleft?1:0)-(n.e||n.arrowright?1:0);this.yaw+=o*t*1.5,this.drag||(this.yaw+=this.yv*t*22,this.yv*=Math.exp(-t*6)),this.wh=(this.wh||0)*Math.exp(-t*5);let a=(e==="street"?4.2:e==="coach"?1.7:3.1)*t,c=Math.max(-1.6,Math.min(1.6,s+this.wh)),l=Math.cos(this.yaw),h=Math.sin(this.yaw),u=(l*c+h*r)*a,f=(-h*c+l*r)*a,p=Math.hypot(u,f)>1e-4;this.step=p?(this.step||0)+Math.hypot(u,f):0;let _=this.cam;if(e==="coach"||e==="cab"){let x=this.tr;e==="coach"&&(this.p.x+=u,this.p.z=Math.max(-.6,Math.min(.6,this.p.z+f)),this.p.x>9.1&&(this.n>1?(this.setCoach(this.n-1),this.p.x=-9,this.api.hud()):this.p.x=9.1),this.p.x<-9.1&&(this.n<6?(this.setCoach(this.n+1),this.p.x=9,this.api.hud()):this.p.x=-9.1));let m=x.s+(this.k-2.5)*19.8,d=this.sim.coach(m,x.dir>0?2.1:-2.1),y=d[2]+(x.dir<0?Math.PI:0),g=Math.cos(y),v=Math.sin(y);this.car.position.set(d[0],ys,d[1]),this.car.rotation.set(0,y,0);let b=Math.min(1,x.v/14),M=(Math.sin(this.tm*11)*.004+Math.sin(this.tm*6.3)*.005)*b,E=Math.sin(this.tm*3.1)*.008*b,B=this.p.x,S=this.p.z+E;_.position.set(d[0]+B*g+S*v,ys+this.p.y+M,d[1]-B*v+S*g),this.aim(this.yaw+y);let T=x.dir>0?this.sim.ml-m:m,z=x.dir>0?m:this.sim.ml-m,q=x.st==="wait"?1:Math.max(1-Math.max(0,T-18)/42,1-Math.max(0,z-4)/34);this.veil=Math.max(0,Math.min(1,q));let k=x.done&&x.st!=="dwell",U=x.done&&x.st!=="dwell"?x.dir>0?ur[6]:ur[4]:ur[5],K=U[0]+x.st;if(this.next.set(K,(P,Z,Y)=>{P.fillStyle="#15171c",P.fillRect(0,0,Z,Y),P.textAlign="center",P.fillStyle="#ff9d3c",bn(P,x.st==="dwell"?"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6":"\u09AA\u09B0\u09C7\u09B0 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8 "+U[0],Z/2,Y*.36,Z-24,48),P.fillStyle="#ffd9a0",bn(P,x.st==="dwell"?"This is Mirpur 10":"Next: "+U[1],Z/2,Y*.78,Z-24,28,600)}),this.nx=U,e==="cab"){let P=Math.round(x.v*3.6),Z=x.done?0:Math.max(0,Math.round((this.sim.stop-x.s)*x.dir));this.dash.set(""+P,(Y,W,nt)=>{Y.fillStyle="#10141d",Y.fillRect(0,0,W,nt),Y.textAlign="center",Y.fillStyle="#e9fbff",bn(Y,this.api.bn(P),W*.36,nt*.45,W*.5,150),Y.fillStyle="#7fd9b3",bn(Y,"\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE",W*.36,nt*.85,W*.5,40,600);for(let ht=0;ht<12;ht++)Y.fillStyle=ht<P/6?ht>9?"#ef6a5a":"#7fd9b3":"#29303f",Y.fillRect(W*.74,nt*.9-ht*17,80,12)}),this.dash2.set(U[0]+Z+x.st,(Y,W,nt)=>{Y.fillStyle="#10141d",Y.fillRect(0,0,W,nt),Y.textAlign="center",Y.fillStyle="#ff9d3c",bn(Y,U[0],W/2,nt*.3,W-40,72),Y.fillStyle="#e9fbff",bn(Y,x.st==="dwell"?"\u09A6\u09B0\u099C\u09BE \u0996\u09CB\u09B2\u09BE":Z?this.api.bn(Z)+" \u09AE\u09BF":"\u099A\u09B2\u099B\u09C7",W/2,nt*.72,W-40,62,600)})}}else if(e==="station"){let x=this.p,m=(y,g)=>{let v=this.floor(y,g,x.y);return v===null?!1:(x.x=y,x.z=g,x.y=v,!0)};p&&(m(x.x+u,x.z+f)||m(x.x+u,x.z)||m(x.x,x.z+f)),this.vy+=(x.y-this.vy)*(1-Math.exp(-t*12));let d=this.w(x.x,x.z);_.position.set(d[0],this.vy+1.6+Math.sin(this.step*5)*.018,d[1]),this.aim(this.yaw+this.T.st.r),this.veil=0}else{let x=this.p,m=(d,y)=>{let g=this.T.near(d,y,this.T.edges,16);return g[1]&&g[0]<(g[1].ty<=2?3.3:.5)&&!this.T.inB(d,y)&&!this.T.stalls.some(v=>Math.abs(v.x-d)<1.3&&Math.abs(v.z-y)<1.3&&Math.hypot(v.x-d,v.z-y)<1.15)};if(p){for(let[d,y]of[[x.x+u,x.z+f],[x.x+u,x.z],[x.x,x.z+f]])if(m(d,y)||!m(x.x,x.z)){x.x=d,x.z=y;break}}_.position.set(x.x,2.05+Math.sin(this.step*3.6)*.025,x.z),this.aim(this.yaw),this.veil=0}}aim(t){let e=Math.cos(this.pitch),n=this.cam.position;this.dir=this.dir||new $u,this.dir.set(Math.cos(t)*e,Math.sin(this.pitch),-Math.sin(t)*e),this.cam.up.set(0,1,0),this.cam.lookAt(n.x+this.dir.x,n.y+this.dir.y,n.z+this.dir.z)}};var ga=class{constructor(){this.on=!1,this.c=null,this.t=0,this.next={horn:1.5,bell:3,crow:6,talk:0}}start(){if(!this.c){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=this.out=e.createGain(),s=e.createDynamicsCompressor();n.gain.value=0,s.threshold.value=-20,s.ratio.value=5,n.connect(s),s.connect(e.destination);let r=e.sampleRate*4,o=this.brown=e.createBuffer(2,r,e.sampleRate);for(let x=0;x<2;x++){let m=o.getChannelData(x),d=0;for(let g=0;g<r;g++)d=(d+.02*(Math.random()*2-1))/1.02,m[g]=d*3.4;let y=4e3;for(let g=0;g<y;g++){let v=g/y;m[g]=m[g]*v+m[r-y+g]*(1-v)}}let a=this.white=e.createBuffer(1,e.sampleRate,e.sampleRate),c=a.getChannelData(0);for(let x=0;x<c.length;x++)c[x]=Math.random()*2-1;let l=e.createBuffer(2,e.sampleRate*1.6,e.sampleRate);for(let x=0;x<2;x++){let m=l.getChannelData(x);for(let d=0;d<m.length;d++)m[d]=(Math.random()*2-1)*Math.pow(1-d/m.length,3.2)*(d<900?d/900:1)}let h=this.rv=e.createConvolver();h.buffer=l;let u=e.createGain();u.gain.value=.55,h.connect(u),this.bus=e.createGain(),this.mute=e.createBiquadFilter(),this.mute.type="lowpass",this.mute.frequency.value=9e3,this.bus.connect(this.mute),this.mute.connect(n),u.connect(this.mute);let f=(x,m,d,y,g,v=this.bus)=>{let b=e.createBufferSource();b.buffer=x,b.loop=!0;let M=e.createBiquadFilter();M.type=m,M.frequency.value=d,M.Q.value=y;let E=e.createGain();return E.gain.value=g,b.connect(M),M.connect(E),E.connect(v),b.start(0,Math.random()*3),{a:M,v:E}};this.low=f(o,"lowpass",260,.4,.5),this.mid=f(o,"bandpass",720,.5,.24),this.people=f(o,"bandpass",1350,.9,.1),this.rail=f(o,"bandpass",420,.8,0,n),this.whine=e.createOscillator(),this.whine.type="triangle",this.whine.frequency.value=180,this.wg=e.createGain(),this.wg.gain.value=0,this.whine.connect(this.wg),this.wg.connect(n),this.whine.start(),this.rot=f(o,"lowpass",520,.7,0,n);let p=e.createOscillator();p.type="sawtooth",p.frequency.value=13;let _=this.rl=e.createGain();_.gain.value=0,p.connect(_),_.connect(this.rot.v.gain),p.start(),this.jet=f(o,"bandpass",640,.4,0,n)}this.c.resume(),this.on=!0,this.fade(.5,2.2)}stop(){this.on=!1,this.fade(0,.4),setTimeout(()=>{!this.on&&this.c&&this.c.suspend()},600)}fade(t,e){if(!this.c)return;let n=this.out.gain,s=this.c.currentTime;n.cancelScheduledValues(s),n.setValueAtTime(n.value,s),n.linearRampToValueAtTime(t,s+e)}tone(t,e){let n=this.c,s=n.currentTime+(e.at||0),r=n.createGain(),o=n.createStereoPanner?n.createStereoPanner():null,a=n.createBiquadFilter();a.type="lowpass",a.frequency.value=e.lp||2400,r.gain.setValueAtTime(0,s),r.gain.linearRampToValueAtTime(e.g,s+(e.a||.015)),r.gain.setValueAtTime(e.g,s+e.d-(e.r||.05)),r.gain.exponentialRampToValueAtTime(4e-4,s+e.d);for(let c of t){let l=n.createOscillator();l.type=e.type||"square",l.frequency.setValueAtTime(c,s),e.to&&l.frequency.linearRampToValueAtTime(c*e.to,s+e.d);let h=n.createGain();h.gain.value=1/t.length,l.connect(h),h.connect(a),l.start(s),l.stop(s+e.d+.05)}a.connect(r),o?(o.pan.value=e.pan??Math.random()*1.5-.75,r.connect(o),o.connect(e.dry?this.out:this.bus),o.connect(this.rv)):(r.connect(this.bus),r.connect(this.rv))}horn(t){let e=Math.random(),n=.012+t*.022,s=Math.random()*1.6-.8,r=1+(Math.random()-.5)*.08;if(e<.38)for(let o=0,a=1+(Math.random()*3|0);o<a;o++)this.tone([402*r,508*r],{g:n,d:.13+Math.random()*.12,at:o*.24,pan:s,lp:1900,type:"sawtooth"});else if(e<.7)for(let o=0,a=2+(Math.random()*2|0);o<a;o++)this.tone([620*r],{g:n*.8,d:.1,at:o*.17,pan:s,lp:1700});else if(e<.9)this.tone([233*r,294*r],{g:n*1.25,d:.55+Math.random()*.5,pan:s,lp:1100,type:"sawtooth",a:.04,r:.12});else for(let o=0;o<4;o++)this.tone([[470,590][o%2]*r],{g:n*.7,d:.2,at:o*.2,pan:s,lp:1500})}bell(t){let e=Math.random()*1.6-.8,n=.008+t*.02,s=2300+Math.random()*500;for(let r=0;r<4+(Math.random()*4|0);r++)this.tone([s,s*2.76],{type:"sine",g:n*(1-r*.08),d:.34,a:.002,r:.32,at:r*.085,pan:e,lp:9e3})}crow(){let t=Math.random()*1.8-.9,e=1+(Math.random()*3|0);for(let n=0;n<e;n++)this.tone([690,731,1385],{type:"sawtooth",g:.012,d:.26,a:.03,r:.12,to:.8,at:n*.42,pan:t,lp:2100})}cricket(){let t=Math.random()*1.8-.9;for(let e=0;e<5;e++)this.tone([4350+Math.random()*120],{type:"sine",g:.0045,d:.045,a:.008,r:.025,at:e*.062,pan:t,lp:9e3})}chime(){this.on&&[659,523,587,392].forEach((t,e)=>this.tone([t,t*2.01],{type:"sine",g:.05,d:.9,a:.006,r:.8,at:e*.32,pan:0,dry:1,lp:5e3}))}update(t,e){if(!this.on||!this.c)return;let n=this.c.currentTime,s=(c,l,h=.35)=>c.setTargetAtTime(l,n,h),r=e.near,o=e.night;s(this.mute.frequency,e.inside==="car"?520:e.inside==="hall"?1800:9e3);let a=e.inside==="car"?.55:1;s(this.low.v.gain,(.26+r*.34)*(1-o*.35)*a),s(this.mid.v.gain,(.05+r*.2)*(1-o*.45)*a),s(this.people.v.gain,(.015+r*.12+(e.inside==="hall"?.22:0))*(1-o*.5)),s(this.rail.v.gain,Math.min(.6,e.rail*.55)),s(this.wg.gain,e.inside==="car"?.006+e.v*.0012:e.rail*.006),s(this.whine.frequency,110+e.v*23,.15),s(this.rail.a.frequency,260+e.v*34),s(this.rot.v.gain,e.heli*.42),s(this.rl.gain,e.heli*.4),s(this.jet.v.gain,e.jet*.55);for(let c in this.next)this.next[c]-=t;this.next.horn<0&&(this.horn(r),this.next.horn=(1.2+Math.random()*6.5)*(1+o*1.6)*(1.5-r*.6)),this.next.bell<0&&(this.bell(r),this.next.bell=4+Math.random()*9+o*9),this.next.crow<0&&(o>.5?this.cricket():this.crow(),this.next.crow=o>.5?.7+Math.random()*1.6:7+Math.random()*15)}};ge.enabled=!1;var Jt=i=>document.querySelector(i),Ai=i=>[...document.querySelectorAll(i)],Fe=document.documentElement,va=matchMedia("(pointer:coarse)").matches,_a=Math.min(innerWidth,innerHeight)<620,Wi=va||_a,fi=matchMedia("(prefers-reduced-motion:reduce)").matches,ya=(i,t)=>{try{return localStorage.getItem(i)||t}catch{return t}},xa=(i,t)=>{try{localStorage.setItem(i,t)}catch{}},qr=ya("town-lang","bn"),bt=(i,t)=>qr==="bn"?i:t,_e=i=>qr==="bn"?Un(i):String(i),Ri=Jt("#stage"),En=Jt("#c"),ba=Jt("#load"),Z1=23.80695,K1=90.36865,Ms=i=>{try{/fardinraafi\.com$/.test(location.hostname)&&navigator.sendBeacon&&navigator.sendBeacon("/api/track",new Blob([JSON.stringify({e:i})],{type:"application/json"}))}catch{}},Yr=null;try{Yr=En.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"})}catch{}Yr?J1().catch(i=>{console.error(i),Fe.classList.add("no3d"),ba.remove()}):(Fe.classList.add("no3d"),ba.remove());async function J1(){let i=document.fonts?Promise.race([Promise.all(['700 40px "Hind Siliguri"','600 40px "Hind Siliguri"'].map(C=>document.fonts.load(C,"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6 Mirpur"))),new Promise(C=>setTimeout(C,4e3))]):0,t=await(await fetch(En.dataset.src)).json();await i,await new Promise(C=>setTimeout(C,30));let e=new Cr({canvas:En,context:Yr,antialias:!1});e.outputColorSpace=Kn,e.info.autoReset=!0,e.shadowMap.enabled=!0,e.shadowMap.type=qo,e.shadowMap.autoUpdate=!1;let n=new as,s=new vn(32,1,2,4e3),r=new Zt("#f3ecdc"),o=new Zt("#0f1329");n.background=r.clone();let a=new Wo("#ffffff",Math.PI);a.position.set(-420,620,380),a.target.position.set(-70,0,-35),a.castShadow=!0;let c=a.shadow.camera;c.left=-760,c.right=760,c.top=620,c.bottom=-620,c.near=50,c.far=1700,a.shadow.mapSize.set(Wi?2048:4096,Wi?2048:4096),a.shadow.bias=-6e-4,a.shadow.normalBias=.9,n.add(a,a.target);let l=Wu(n,t,Wi),h=new ha(n,l,t,Wi),u=new jo(e,0),f=Wi;{let C=Yr.getExtension("WEBGL_debug_renderer_info"),N=C?String(Yr.getParameter(C.UNMASKED_RENDERER_WEBGL)):"";Wi||(f=!/nvidia|geforce|rtx|radeon rx|apple m|apple gpu|arc\(tm\)|arc a/i.test(N))}u.aa(f?0:4),u.aoOK=!matchMedia("(pointer: coarse)").matches;{let C=new er(e),N=new as;N.add(new xe(new Vo(50,32,24),new Ue({side:cn,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;void main(){vec3 d=normalize(p);vec3 c=mix(mix(vec3(.62,.55,.47),vec3(.40,.37,.36),clamp(-d.y*1.4,0.,1.)),mix(vec3(.96,.93,.85),vec3(.36,.60,.90),pow(clamp(d.y,0.,1.),.55)),smoothstep(-.05,.05,d.y));c+=vec3(1.,.86,.6)*2.5*smoothstep(.93,1.,dot(d,normalize(vec3(-350.,620.,415.))));gl_FragColor=vec4(c,1.);}"}))),n.environment=C.fromScene(N,.02).texture,C.dispose()}let p=!0,_=C=>{p=C,u.bloom=C,we.uHQ.value=C?1:0,a.shadow.radius=C?2.4:1,a.shadow.bias=C?-.0016:-6e-4,a.shadow.normalBias=C?1.6:.9,e.shadowMap.needsUpdate=!0;let N=Jt("#b-hq");N&&(N.setAttribute("aria-pressed",C),N.dataset.q=C?"HD":"SD"),K=1};{let C=new xe(new ai(1900,1850).rotateX(-Math.PI/2),new Ue({transparent:!0,depthWrite:!1,uniforms:{uN:we.uN},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float uN;void main(){vec2 q=max(abs(v)-vec2(.60,.58),0.);float d=1.-smoothstep(0.,.17,length(q));gl_FragColor=vec4(mix(vec3(.52,.46,.42),vec3(.03,.04,.10),uN),d*.36);}",blending:Dr,blendSrc:is,blendDst:ss,blendSrcAlpha:Nr,blendDstAlpha:sr}));C.position.set(-55,-27.5,-18),C.renderOrder=-20,n.add(C)}let x=new Jo(s,En);Object.assign(x,{enableDamping:!0,dampingFactor:.08,minDistance:16,maxDistance:2300,maxPolarAngle:1.47,minPolarAngle:.05,zoomSpeed:1.1,rotateSpeed:.55,panSpeed:.9,screenSpacePanning:!1,zoomToCursor:!1}),x.mouseButtons={LEFT:Qn.ROTATE,MIDDLE:Qn.DOLLY,RIGHT:Qn.PAN},x.touches={ONE:li.ROTATE,TWO:li.DOLLY_PAN};let m=0,d=0,y=0;Ri.addEventListener("wheel",C=>{if(C.target!==En)return;C.preventDefault(),C.stopPropagation();let N=Math.max(-160,Math.min(160,C.deltaY*(C.deltaMode?32:1)));if(k.on){k.wh=Math.max(-2.2,Math.min(2.2,(k.wh||0)-N*.012));return}W&&!W.b.live&&(W=null,x.enabled=!0);let at=Ri.getBoundingClientRect();d=C.clientX-at.left,y=C.clientY-at.top,m=Math.max(-1.4,Math.min(1.4,m+N*.0017)),Fe.classList.add("used")},{capture:!0,passive:!1});let g=1,v=1,b=1,M=Math.min(devicePixelRatio||1,Wi?1.75:2),E=(C,N,at,Mt,Nt,rt)=>{let Pt=Mt*Math.PI/180,Ut=Nt*Math.PI/180;return{t:new X(C,N,at),p:new X(C+Math.sin(Pt)*Math.cos(Ut)*rt,N+Math.sin(Ut)*rt,at+Math.cos(Pt)*Math.cos(Ut)*rt)}},B=()=>Math.max(1,1.28/(g/v)),S=()=>E(g/v<.8?-14:-34,0,g/v<.8?-30:-46,30,g/v<.8?44:35,430*(g/v<.8?1.35:Math.max(1,1.6/(g/v)))),T=()=>E(g/v>1.3?-118:-70,0,g/v<.8?-60:34,24,g/v<.8?46:39,1760*(g/v<.8?Math.min(1.16,B()):B())),z=()=>{let C=Ri.getBoundingClientRect();g=Math.max(1,C.width),v=Math.max(1,Ri.clientHeight),s.aspect=g/v,s.updateProjectionMatrix(),e.setPixelRatio(b),e.setSize(g,v,!1),u.size(Math.round(g*b),Math.round(v*b),b),K=1},q=()=>{try{let C=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZone:"Asia/Dhaka"}).format(new Date).split(":");return[+C[0],+C[1]]}catch{return[10,10]}},k=new pa(n,l,h,t,s,{lite:Wi,bn:Un,dhaka:q,hud:()=>lt()}),U=new ga,K=1;b=M,z(),_(p);{let C=Jt("#b-hq");C&&(C.onclick=()=>_(!p))}addEventListener("resize",z);let P=T();s.position.copy(P.p),x.target.copy(P.t),x.update();let Z=!0,Y=0,W=null,nt=(C,N=1500,at)=>{W={a:{t:x.target.clone(),p:s.position.clone()},b:C,k:0,ms:fi?1:N,cb:at},x.enabled=!1},ht=C=>C<.5?4*C*C*C:1-Math.pow(-2*C+2,3)/2,dt=()=>{try{return+new Intl.DateTimeFormat("en-GB",{hour:"numeric",hourCycle:"h23",timeZone:"Asia/Dhaka"}).format(new Date)}catch{return 12}},J=0,gt=0,wt=(C,N)=>{gt=C?1:0,N&&(J=gt),Fe.classList.toggle("night",!!C),Jt("#b-day").setAttribute("aria-pressed",!!C),K=1};wt(0,1);let Lt=Jt("#live"),It="",Xt=()=>{let C=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Dhaka"}).format(new Date),[N]=h.nextTrain(),at=N<=0?bt("\u099F\u09CD\u09B0\u09C7\u09A8 \u098F\u0996\u09A8 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7","train at the platform"):bt(`\u09AA\u09B0\u09C7\u09B0 \u09AE\u09C7\u099F\u09CD\u09B0\u09CB ${Un(Math.round(N))} \u09B8\u09C7\u0995\u09C7\u09A8\u09CD\u09A1\u09C7`,`next metro in ${Math.round(N)} s`);Lt.textContent=bt(`\u09A2\u09BE\u0995\u09BE\u09AF\u09BC \u098F\u0996\u09A8 ${Un(C)}, \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09AF\u09BC ${Un(h.V.length)}\u099F\u09BF \u0997\u09BE\u09A1\u09BC\u09BF \u0993 ${Un(h.P.length)} \u099C\u09A8 \u09AE\u09BE\u09A8\u09C1\u09B7, ${at}`,`${C} in Dhaka, ${h.V.length} vehicles and ${h.P.length} people out, ${at}`)};setInterval(()=>{Xi&&Xt()},1e3);let Qt=Jt("#marks"),Wt=Hn.map(C=>{let N=document.createElement("button");return N.className="mk",N.type="button",N.innerHTML=`<i>${Un(C.n)}</i><span></span>`,N.onclick=()=>me(C.id),Qt.append(N),{l:C,b:N,v:new X(C.x,C.h,C.z)}}),he=()=>Wt.forEach(C=>{C.b.lastChild.textContent=bt(...C.l.t),C.b.setAttribute("aria-label",C.l.t.join(", "))}),et=new X,Et=null,Dt=!1,re=Jt("#card"),Ot=new Set(JSON.parse(ya("town-dogs","[]")||"[]")),Se=new X,ne=(C,N)=>{let at=l.near(C,N,l.edges.filter(Mt=>Mt.n>=0),30);return at[1]&&at[0]<6?l.names[at[1].n]:null},D=(C,N)=>{let at=null,Mt=1e9;for(let Nt of Hn){let rt=Math.hypot(Nt.x-C,Nt.z-N);rt<Mt&&(Mt=rt,at=Nt)}return[at,Mt]},A=(C,N)=>`<div><dt>${C}</dt><dd>${N}</dd></div>`,ot=0,St="";function _t(C){if(!Et)return;let N=Et,at,Mt="",Nt=[],rt="",Pt="",Ut="",Bt=ne(N.x,N.z),[te,se]=D(N.x,N.z),Be=Bt?bt(Bt[0]||Bt[1],Bt[1]):bt(te.t[0]+"\u09B0 \u0995\u09BE\u099B\u09C7","near "+te.t[1]);if(N.kind==="v"){let Ne=ui[N.k];at=bt(Ne[0],Ne[1]),rt=`<p class="plate" style="background:${N.plate[2]};color:${N.plate[3]}"><span>${N.plate[0]}</span><b>${N.plate[1]}</b></p>`;let dn=Math.round(N.v*3.6);Nt=[[bt("\u0997\u09A4\u09BF","Speed"),`<b id="spd">${_e(dn)}</b> ${bt("\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE","km/h")}`],[bt("\u098F\u0996\u09A8 \u0986\u099B\u09C7","Now on"),Be],[bt("\u09AF\u09BE\u099A\u09CD\u099B\u09C7","Heading for"),N.to?bt(N.to[1],N.to[2]):N.dst>=0&&l.names[N.dst]?bt(l.names[N.dst][0]||l.names[N.dst][1],l.names[N.dst][1]):bt("\u09AA\u09BE\u09B6\u09C7\u09B0 \u0997\u09B2\u09BF","a side lane")],[bt("\u09AF\u09BE\u09A4\u09CD\u09B0\u09C0","On board"),_e(N.pax)],[bt("\u099A\u09B2\u09C7\u099B\u09C7","Travelled"),yt(N.trip)]],Mt=dn<1?bt("\u099C\u09CD\u09AF\u09BE\u09AE\u09C7 \u09A6\u09BE\u0981\u09A1\u09BC\u09BF\u09AF\u09BC\u09C7","stuck in traffic"):bt("\u099A\u09B2\u099B\u09C7","moving")}else if(N.kind==="p")at=bt("\u09AA\u09A5\u099A\u09BE\u09B0\u09C0","Passer-by"),Mt=bt(...N.act),Nt=[[bt("\u098F\u0996\u09A8 \u0986\u099B\u09C7\u09A8","Now on"),Be],[bt("\u09B9\u09C7\u0981\u099F\u09C7\u099B\u09C7\u09A8","Walked"),yt(N.trip)]];else if(N.kind==="d")at=bt(N.n[0],N.n[1]),Mt=bt(...N.acts[N.st]),Nt=[[bt("\u098F\u09B2\u09BE\u0995\u09BE","Patch"),bt(te.t[0],te.t[1])],[bt("\u0998\u09C1\u09B0\u09C7\u099B\u09C7","Wandered"),yt(N.trip)],[bt("\u0995\u09C1\u0995\u09C1\u09B0 \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8","Dogs found"),`${_e(Ot.size)} / ${_e(9)}`]],Ot.size===9&&(Mt=bt("\u09B8\u09AC\u09BE\u0987\u0995\u09C7 \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8! \u09AA\u09BE\u09A1\u09BC\u09BE\u09B0 \u0995\u09C1\u0995\u09C1\u09B0\u09C7\u09B0\u09BE \u0986\u09AA\u09A8\u09BE\u0995\u09C7 \u099A\u09BF\u09A8\u09C7 \u09AB\u09C7\u09B2\u09C7\u099B\u09C7\u0964","You found all nine. The whole para knows you now."));else if(N.kind==="s"){let Ne=N.q,dn=t.kinds[Ne[2]];at=bt(Ne[3]||Ne[4],Ne[4]||Ne[3]),Mt=Ne[3]&&Ne[4]?bt(Ne[4],Ne[3]):"",Nt=[[bt("\u09A7\u09B0\u09A8","Type"),bt(dn[0],dn[1])],[bt("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Road"),Be]],Pt=bt("\u09A8\u09BE\u09AE\u099F\u09BE \u0993\u09AA\u09C7\u09A8\u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u099F\u09AE\u09CD\u09AF\u09BE\u09AA \u09A5\u09C7\u0995\u09C7 \u09A8\u09C7\u0993\u09AF\u09BC\u09BE\u0964 \u09A6\u09CB\u0995\u09BE\u09A8 \u09AC\u09A6\u09B2\u09C7 \u0997\u09BF\u09AF\u09BC\u09C7 \u09A5\u09BE\u0995\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964","The name comes from OpenStreetMap. The shop may have changed since.")}else if(N.kind==="h")at=bt(N.n[0],N.n[1]),Mt=bt(N.n[2],N.n[3]),Nt=[[bt("\u09AB\u09C1\u099F\u09AA\u09BE\u09A4","Footpath"),Be]],Pt=bt("\u09A6\u09CB\u0995\u09BE\u09A8\u0997\u09C1\u09B2\u09CB \u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6-\u098F\u09B0 \u09AB\u09C1\u099F\u09AA\u09BE\u09A4\u09C7\u09B0 \u09AE\u09A4\u09CB \u0995\u09B0\u09C7 \u09B8\u09BE\u099C\u09BE\u09A8\u09CB, \u0995\u09CB\u09A8\u09CB \u09A8\u09BF\u09B0\u09CD\u09A6\u09BF\u09B7\u09CD\u099F \u09A6\u09CB\u0995\u09BE\u09A8 \u09A8\u09AF\u09BC\u0964","Set out the way the Mirpur 10 footpath looks, not a particular stall.");else if(N.kind==="a"){at=bt(...N.op),Mt=N.st==="fly"?bt(...N.job):bt("\u09A8\u09C7\u09AE\u09C7 \u0997\u09C7\u099B\u09C7","landed");let Ne=[["\u09AA\u09C2\u09B0\u09CD\u09AC","east"],["\u0989\u09A4\u09CD\u09A4\u09B0-\u09AA\u09C2\u09B0\u09CD\u09AC","north-east"],["\u0989\u09A4\u09CD\u09A4\u09B0","north"],["\u0989\u09A4\u09CD\u09A4\u09B0-\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","north-west"],["\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","west"],["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3-\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","south-west"],["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3","south"],["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3-\u09AA\u09C2\u09B0\u09CD\u09AC","south-east"]][(Math.round(N.h/.7854)%8+8)%8];rt=`<p class="plate" style="background:${N.col};color:#fff"><span>${bt("\u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09C7\u09B6\u09A8","Registration")} *</span><b>${N.reg}</b></p>`,Nt=[[bt("\u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),`${_e(Math.round(N.y))} ${bt("\u09AE\u09BF","m")}`],[bt("\u0997\u09A4\u09BF","Speed"),`${_e(Math.round(N.v*3.6))} ${bt("\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE","km/h")}`],[bt("\u09AF\u09BE\u099A\u09CD\u099B\u09C7","Heading"),bt(...Ne)],...N.crew.map(dn=>[bt(dn[0],dn[1]),`${bt(dn[2],dn[3])}<small>${bt("\u09AC\u09CD\u09AF\u09BE\u099C","Badge")} ${qr==="bn"?dn[4]:dn[4].replace(/[০-৯]/g,Zu=>"\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF".indexOf(Zu))}</small>`])],Pt=bt("* \u0995\u09BE\u09B2\u09CD\u09AA\u09A8\u09BF\u0995\u0964 \u09A8\u09BE\u09AE, \u09AC\u09CD\u09AF\u09BE\u099C \u0986\u09B0 \u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09C7\u09B6\u09A8 \u09A8\u09AE\u09CD\u09AC\u09B0 \u09AC\u09BE\u09A8\u09BE\u09A8\u09CB, \u09AC\u09BE\u09B8\u09CD\u09A4\u09AC\u09C7\u09B0 \u0995\u09BE\u09B0\u0993 \u09A8\u09AF\u09BC\u0964","* Fictional (kalponik). Names, badges and registration are made up and belong to no real person or aircraft.")}else at=bt("\u09AE\u09C7\u099F\u09CD\u09B0\u09CB\u09B0\u09C7\u09B2, \u098F\u09AE\u0986\u09B0\u099F\u09BF \u09B2\u09BE\u0987\u09A8 \u09EC","Metro, MRT Line 6"),Mt=N.st==="dwell"?bt("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7 \u09A6\u09BE\u0981\u09A1\u09BC\u09BF\u09AF\u09BC\u09C7","stopped at Mirpur 10"):bt("\u099A\u09B2\u099B\u09C7","moving"),Nt=[[bt("\u0997\u09A4\u09BF","Speed"),`<b>${_e(Math.round(N.v*3.6))}</b> ${bt("\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE","km/h")}`],[bt("\u09AF\u09BE\u099A\u09CD\u099B\u09C7","Heading for"),N.dir>0?bt("\u0995\u09BE\u099C\u09C0\u09AA\u09BE\u09A1\u09BC\u09BE","Kazipara"):bt("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E7","Mirpur 11")],[bt("\u09AF\u09BE\u09A4\u09CD\u09B0\u09C0","On board"),_e(N.pax)]],Ut=`<div class="bogie"><p>${bt("\u0995\u09CB\u09A8 \u0995\u09CB\u099A\u09C7 \u0989\u09A0\u09AC\u09C7\u09A8?","Which coach?")}</p><button type="button" data-cab>${bt("\u099A\u09BE\u09B2\u0995","Driver")}</button>${[1,2,3,4,5,6].map(Ne=>`<button type="button" data-n="${Ne}"${Ne===1?' class="w"':""}>${_e(Ne)}</button>`).join("")}</div>`;let qe=`${rt}<h2>${at}</h2><p class="st">${Mt}</p><dl>${Nt.map(Ne=>A(...Ne)).join("")}</dl>${Ut}${Pt?`<p class="note">${Pt}</p>`:""}`,zn=N.kind==="t"?qe.replace(/<b>.*?<\/b>/,""):qe;if(N.kind!=="t"||St!==zn)Jt("#card-b").innerHTML=qe,St=zn;else{let Ne=Jt("#card-b dd b"),dn=qe.match(/<dd><b>(.*?)<\/b>/);Ne&&dn&&(Ne.textContent=dn[1])}Jt("#c-follow").hidden=N.kind==="s"||N.kind==="h"||k.on,Jt("#c-follow").textContent=Dt?bt("\u099B\u09C7\u09A1\u09BC\u09C7 \u09A6\u09BF\u09A8","Stop following"):bt("\u09AA\u09BF\u099B\u09C1 \u09A8\u09BF\u09A8","Follow"),Jt("#c-next").textContent=bt("\u09AA\u09B0\u09C7\u09B0\u099F\u09BF","Next")}let yt=C=>C<1e3?`${_e(Math.round(C))} ${bt("\u09AE\u09BF","m")}`:`${_e((C/1e3).toFixed(1))} ${bt("\u0995\u09BF\u09AE\u09BF","km")}`;Jt("#card-b").addEventListener("click",C=>{let N=C.target.closest("button");if(!N||!Et)return;let at=Et;N.dataset.n?V("coach",{train:at,n:+N.dataset.n}):V("cab",{train:at})});function Ct(C,N=!0){if($t&&De(!0),j(!1),St="",Et=C,re.hidden=!C,Fe.classList.toggle("carded",!!C),!C){Dt=!1;return}if(C.kind==="d"&&!Ot.has(C.id)&&(Ot.add(C.id),xa("town-dogs",JSON.stringify([...Ot])),R()),C.kind==="s"||C.kind==="h"){if(Dt=!1,!k.on){let at=C.kind==="s"?[C.nx,C.nz]:[Math.cos(C.h),-Math.sin(C.h)],Mt=C.kind==="s"?C.y:1.2,Nt=C.kind==="s"?17:10,rt=C.kind==="s"?.32:.5;nt({t:new X(C.x,Mt,C.z),p:new X(C.x+(at[0]+at[1]*rt)*Nt,Mt+Nt*.34,C.z+(at[1]-at[0]*rt)*Nt)},1300)}}else At(N&&!k.on);_t()}function At(C){if(Dt=C&&!!Et,Dt){let N=Et,at=(N.y||0)+1.4,Mt=N.kind==="a"?N.ty==="heli"?52:120:N.kind==="t"?95:N.kind==="v"?N.k==="bus"||N.k==="truck"?42:26:N.kind==="d"?14:18;g/v<.8&&(N.kind==="a"||N.kind==="t")&&(Mt*=1.55),Z=!0;let Nt=N.kind==="a"?N.h+2.3:N.kind==="t"?N.h+2.5:N.h+Math.PI+.42,rt=new X(Math.cos(Nt),0,-Math.sin(Nt)),Pt=N.kind==="a"?.36:N.kind==="t"?.42:.52,Ut={t:new X(N.x,at,N.z),p:new X(N.x+rt.x*Math.cos(Pt)*Mt,at+Math.sin(Pt)*Mt,N.z+rt.z*Math.cos(Pt)*Mt)};Ut.live=N,nt(Ut,1300)}_t()}Jt("#c-follow").onclick=()=>At(!Dt),Jt("#c-close").onclick=()=>Ct(null),Jt("#c-next").onclick=zt;function zt(){if(!Et)return Ct(h.V.find(Mt=>Mt.k==="rick"&&Mt.v>1)||h.V[0]);let C=Et.kind==="v"?h.V:Et.kind==="p"?h.P:Et.kind==="d"?h.dogs:Et.kind==="s"?l.shops:Et.kind==="h"?l.stalls:Et.kind==="a"?h.air.filter(Mt=>Mt.st==="fly"||Mt===Et):h.trains.filter(Mt=>Mt.st!=="wait");if(!C.length)return;let N=C.indexOf(Et),at=Et.kind==="v"?Et.k:0;for(let Mt=1;Mt<=C.length;Mt++){let Nt=C[(N+Mt)%C.length];if(!at||Nt.k===at){Ct(Nt);return}}}let R=()=>{Jt("#b-dog b").textContent=`${_e(Ot.size)}/${_e(9)}`,Jt("#b-dog").setAttribute("aria-label",bt(`\u09AA\u09A5\u09C7\u09B0 \u0995\u09C1\u0995\u09C1\u09B0 \u0996\u09C1\u0981\u099C\u09C1\u09A8, \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8 ${Ot.size} / \u09EF`,`Find the street dogs, ${Ot.size} of 9 found`))};Jt("#b-dog").onclick=()=>{let C=h.dogs.filter(N=>!Ot.has(N.id));Ct((C.length?C:h.dogs)[Math.random()*(C.length||9)|0])};let F=Jt("#veil"),O=Jt("#ride"),$=0,w=C=>{j(!1),F.classList.add("on"),clearTimeout($),$=setTimeout(()=>{C(),$=setTimeout(()=>F.classList.remove("on"),140)},fi?30:280)};function V(C,N={}){w(()=>{Ct(null),$t&&De(!0),W=null,Dt=!1,x.enabled=!1,k.enter(C,N),Fe.classList.add("inside"),Fe.dataset.in=C,Gt.hidden=!0,lt(),history.replaceState(null,"","#"+{coach:"coach",cab:"driver",station:"station",street:"footpath"}[C])}),Ms("tool:town-"+C)}function G(){w(()=>{let C=k.on,N=k.tr,at=k.leave();Fe.classList.remove("inside"),delete Fe.dataset.in,Ct(null),s.up.set(0,1,0),x.enabled=!0;let Mt=C==="coach"||C==="cab"?E(N.x,13,N.z,58,26,150):C==="station"?E(l.st.cx,6,l.st.cz,58,28,190):E(at.x,0,at.z,28,40,120);x.target.copy(Mt.t),s.position.copy(Mt.p),Z=!0,history.replaceState(null,"",location.pathname),lt()})}let H=null,Q=(C,N,at,Mt,Nt="")=>`<button type="button" data-k="${C}"${Mt!==void 0?` aria-pressed="${!!Mt}"`:""}${Nt?` class="${Nt}"`:""}>${bt(N,at)}</button>`;function lt(){let C=k.on;if(!C){O.hidden=!0;return}O.hidden=!1;let N="";C==="coach"||C==="cab"?N=`<span class="g"><em>${bt("\u0995\u09CB\u099A","Coach")}</em>${Q("cab","\u099A\u09BE\u09B2\u0995","Driver",C==="cab")}${[1,2,3,4,5,6].map(at=>`<button type="button" data-n="${at}" aria-pressed="${C==="coach"&&k.n===at}" aria-label="${bt("\u0995\u09CB\u099A","Coach")} ${_e(at)}">${_e(at)}</button>`).join("")}</span><span class="g">${C==="coach"?Q("l","\u09AC\u09BE\u0981 \u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Left window")+Q("r","\u09A1\u09BE\u09A8 \u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Right window"):""}${Q("off","\u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7 \u09A8\u09BE\u09AE\u09C1\u09A8","Get off here",void 0,"dw")}</span>`:C==="station"?N=`<span class="g">${Q("hall","\u099F\u09BF\u0995\u09BF\u099F \u0998\u09B0","Ticket hall",k.at==="hall")}${Q("ticket","\u099F\u09BF\u0995\u09BF\u099F \u09AE\u09C7\u09B6\u09BF\u09A8","Ticket machines",k.at==="ticket")}${Q("south","\u09AE\u09A4\u09BF\u099D\u09BF\u09B2\u09C7\u09B0 \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE","Motijheel platform",k.at==="south")}${Q("north","\u0989\u09A4\u09CD\u09A4\u09B0\u09BE\u09B0 \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE","Uttara platform",k.at==="north")}</span><span class="g">${Q("board",H?"\u099F\u09CD\u09B0\u09C7\u09A8 \u098F\u09B2\u09C7\u0987 \u0989\u09A0\u09AC\u09C7\u09A8":"\u099F\u09CD\u09B0\u09C7\u09A8\u09C7 \u0989\u09A0\u09C1\u09A8",H?"Boarding when it stops":"Board the train",!!H)}</span>`:N=`<span class="g">${Q("stall","\u09AA\u09B0\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","Next stall")}${Q("st","\u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7 \u09A2\u09C1\u0995\u09C1\u09A8","Into the station")}</span>`,O.innerHTML=N+Q("x","\u09AE\u09BE\u09A8\u099A\u09BF\u09A4\u09CD\u09B0\u09C7 \u09AB\u09BF\u09B0\u09C1\u09A8","Back to the map",void 0,"out"),Jt("#say").dataset.k=""}O.addEventListener("click",C=>{let N=C.target.closest("button");if(!N)return;let at=N.dataset.k;if(qt(),N.dataset.n)return w(()=>{k.enter("coach",{train:k.tr,n:+N.dataset.n}),lt()});if(at==="cab")return V("cab",{train:k.tr});if(at==="l"||at==="r"){let Mt=Math.PI/2*(at==="l"?1:-1);return w(()=>{k.p.set(.3,k.p.y,at==="l"?.35:-.35),k.yaw=Mt,k.pitch=-.06})}if(at==="off")return V("station",{at:k.tr.dir>0?"south":"north"});if(at==="x")return H=null,G();if(at==="st")return V("station");if(at==="stall"){let Mt=l.stalls.filter(rt=>Math.hypot(rt.x+4,rt.z+16)<230),Nt=Mt.indexOf(k.stall);return k.stall=Mt[(Nt+1+(Math.random()*6|0))%Mt.length],w(()=>k.enter("street",{stall:k.stall}))}if(at==="board"){let Mt=k.p.y>11.5?k.p.z<0?1:-1:h.eta(1)<h.eta(-1)?1:-1;if(H=H?null:{dir:Mt},H){let Nt=h.trains[Mt>0?0:1];if(Nt.st==="wait"&&(Nt.t=Math.min(Nt.t,.1)),k.p.y<11.5)return w(()=>{k.enter("station",{at:Mt>0?"south":"north"}),lt()})}return lt()}w(()=>{k.enter("station",{at}),lt()})});let mt="";function xt(){let C=k.on,N=Jt("#say"),at="";if(C==="coach"||C==="cab"){let Mt=k.tr,Nt=Mt.st+Mt.done;Fe.classList.toggle("dwell",Mt.st==="dwell"),Nt!==mt&&(Mt.st==="dwell"&&U.chime(),mt=Nt);let rt=Mt.dir>0?["\u09AE\u09A4\u09BF\u099D\u09BF\u09B2","Motijheel"]:["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0","Uttara North"],Pt=k.nx||ur[5];at=k.veil>.7?bt("\u09AE\u09CD\u09AF\u09BE\u09AA \u098F\u0996\u09BE\u09A8\u09C7\u0987 \u09B6\u09C7\u09B7\u0964 \u099F\u09CD\u09B0\u09C7\u09A8 \u0986\u09AC\u09BE\u09B0 \u0998\u09C1\u09B0\u09C7 \u0986\u09B8\u099B\u09C7\u0964","The map ends here. The train is coming round again."):Mt.st==="dwell"?bt("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6\u0964 \u09A6\u09B0\u099C\u09BE \u09AC\u09BE\u0981 \u09A6\u09BF\u0995\u09C7 \u0996\u09C1\u09B2\u09C7\u099B\u09C7\u0964","Mirpur 10. Doors are open on the left."):bt(`\u09AA\u09B0\u09C7\u09B0 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8 ${Pt[0]}, ${Un(Math.round(Mt.v*3.6))} \u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE`,`Next station ${Pt[1]}, ${Math.round(Mt.v*3.6)} km/h`),C==="coach"&&k.n===1&&(at+=bt(" \xB7 \u09AE\u09B9\u09BF\u09B2\u09BE \u0995\u09CB\u099A"," \xB7 women's coach"))}else if(C==="station"){let Mt=h.eta(1),Nt=h.eta(-1),rt=Pt=>Pt<=0?bt("\u098F\u0996\u09A8 \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE\u09C7","at the platform"):bt(`${Un(Math.round(Pt))} \u09B8\u09C7\u0995\u09C7\u09A8\u09CD\u09A1\u09C7`,`in ${Math.round(Pt)} s`);if(at=bt(`\u09AE\u09A4\u09BF\u099D\u09BF\u09B2\u09C7\u09B0 \u099F\u09CD\u09B0\u09C7\u09A8 ${rt(Mt)}, \u0989\u09A4\u09CD\u09A4\u09B0\u09BE\u09B0 \u099F\u09CD\u09B0\u09C7\u09A8 ${rt(Nt)}`,`Motijheel train ${rt(Mt)}, Uttara train ${rt(Nt)}`),H&&h.trains[H.dir>0?0:1].st==="dwell"){let Pt=h.trains[H.dir>0?0:1];H=null,V("coach",{train:Pt,n:3})}}else at=bt("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6-\u098F\u09B0 \u09AB\u09C1\u099F\u09AA\u09BE\u09A4\u0964 \u09A6\u09CB\u0995\u09BE\u09A8\u09C7 \u0995\u09CD\u09B2\u09BF\u0995 \u0995\u09B0\u09B2\u09C7 \u09A8\u09BE\u09AE \u09A6\u09C7\u0996\u09BE \u09AF\u09BE\u09AC\u09C7\u0964","The Mirpur 10 footpath. Click a shop to see its name.");k.since<6&&C!=="cab"&&(at=va?bt("\u0986\u0999\u09C1\u09B2 \u099F\u09C7\u09A8\u09C7 \u099A\u09BE\u09B0\u09A6\u09BF\u0995\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8, \u09A4\u09C0\u09B0\u09C7 \u099A\u09BE\u09AA \u09A6\u09BF\u09AF\u09BC\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Drag to look around, hold the arrows to walk"):bt("\u099F\u09C7\u09A8\u09C7 \u099A\u09BE\u09B0\u09A6\u09BF\u0995\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8, W A S D \u09AC\u09BE \u09B8\u09CD\u0995\u09CD\u09B0\u09B2 \u0995\u09B0\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Drag to look around, W A S D or scroll to walk")),N.textContent!==at&&(N.textContent=at)}{let C=Jt("#walk");for(let N of C.querySelectorAll("button")){let at=+N.dataset.d;N.addEventListener("pointerdown",Mt=>{Mt.preventDefault(),k.mv=at;try{N.setPointerCapture(Mt.pointerId)}catch{}});for(let Mt of["pointerup","pointercancel","lostpointercapture"])N.addEventListener(Mt,()=>{k.mv=0});N.addEventListener("contextmenu",Mt=>Mt.preventDefault())}}let st=Jt("#menu"),I=Jt("#b-ex");function j(C){st.hidden!==!C&&(st.hidden=!C,I.setAttribute("aria-expanded",C),Fe.classList.toggle("menued",C))}I.onclick=()=>{qt(),$t&&De(!0),Et&&Ct(null),j(st.hidden)};let tt=C=>{j(!1);let N=h.air.find(at=>at.ty===C&&at.st==="fly"&&at.s<at.len*.75);N||(N=h.air.find(at=>at.ty===C&&at.st==="wait")||h.air.find(at=>at.ty===C),h.launch(N),N.s=N.len*(C==="heli"?.16:.3),h.fly(.02)),Ct(N),Ms("tool:town-"+C)},pt={coach:()=>{let C=h.trains.filter(N=>N.st!=="wait"&&!(N.done&&N.st==="run"));V("coach",{train:C[0]||h.trains[0],n:3})},cab:()=>{let C=h.trains.filter(N=>N.st!=="wait"&&!(N.done&&N.st==="run"));V("cab",{train:C[0]||h.trains[0]})},station:()=>V("station"),street:()=>V("street"),heli:()=>tt("heli"),plane:()=>tt("plane")};Ai("[data-act]").forEach(C=>{C.onclick=()=>{qt(),pt[C.dataset.act]()}});let vt=!1,Tt=Jt("#b-snd"),Ft=()=>{Tt.setAttribute("aria-pressed",U.on),Fe.classList.toggle("snd",U.on)};function qt(){vt||ya("town-sound","1")==="0"||(vt=!0,U.start(),Ft())}Tt.onclick=()=>{vt=!0,U.on?U.stop():U.start(),xa("town-sound",U.on?"1":"0"),Ft()};let kt={on:0,n:0,pts:0,t0:0,last:0,combo:0,iv:0},Yt=10,fe=Jt("#kk-hud"),ye=Jt("#kk-win"),pe=C=>`${_e(Math.floor(C/60))}:${_e(String(Math.floor(C%60)).padStart(2,"0"))}`,be=()=>{kt.on&&(Jt("#kk-n").textContent=`${_e(kt.n)}/${_e(Yt)}`,Jt("#kk-p").textContent=_e(kt.pts),Jt("#kk-t").textContent=pe((performance.now()-kt.t0)/1e3))};function $e(){k.on&&G(),Ct(null),$t&&De(!0),ye.hidden=!0,h.startGame(24),Object.assign(kt,{on:1,n:0,pts:0,t0:performance.now(),last:0,combo:0}),Fe.classList.add("kk"),fe.hidden=!1,fe.classList.remove("brief"),setTimeout(()=>fe.classList.add("brief"),7e3),be(),clearInterval(kt.iv),kt.iv=setInterval(be,250),nt(E(-30,0,-30,25,58,520),1400),Ms("tool:kutta-khoj")}function sn(){kt.on=0,clearInterval(kt.iv),h.endGame(),Fe.classList.remove("kk"),fe.hidden=!0,K=1}function On(C,N,at){let Mt=performance.now();C.gone=1,C.jt=0,kt.combo=kt.last&&Mt-kt.last<9e3?kt.combo+1:0,kt.last=Mt;let Nt=100+(C.st===2?50:0)+kt.combo*25;kt.pts+=Nt,kt.n++,be();let rt=document.createElement("b");rt.className="kk-pop",rt.textContent="+"+_e(Nt)+(C.st===2?bt(" \u09A6\u09CC\u09A1\u09BC\u09C7!"," on the run!"):"")+(kt.combo?` \xD7${_e(kt.combo+1)}`:""),rt.style.left=Math.max(110,Math.min(g-110,N))+"px",rt.style.top=at+"px",Ri.appendChild(rt),setTimeout(()=>rt.remove(),1300),kt.n>=Yt&&setTimeout(Re,700)}function Re(){let C=(performance.now()-kt.t0)/1e3,N=+ya("town-kk-best","0");kt.pts>N&&xa("town-kk-best",String(kt.pts)),sn(),Jt("#kk-ws").textContent=bt(`${_e(kt.pts)} \u09AA\u09AF\u09BC\u09C7\u09A8\u09CD\u099F, \u09B8\u09AE\u09AF\u09BC ${pe(C)}`,`${_e(kt.pts)} points in ${pe(C)}`),Jt("#kk-wb").textContent=kt.pts>N?bt("\u09A8\u09A4\u09C1\u09A8 \u09B8\u09C7\u09B0\u09BE \u09B8\u09CD\u0995\u09CB\u09B0!","A new best score!"):bt(`\u0986\u09AA\u09A8\u09BE\u09B0 \u09B8\u09C7\u09B0\u09BE: ${_e(N)} \u09AA\u09AF\u09BC\u09C7\u09A8\u09CD\u099F`,`Your best: ${_e(N)} points`),ye.hidden=!1,Ms("tool:kutta-khoj-win")}function rn(){let C=h.gd.filter(at=>!at.gone);if(!C.length)return;let N=C.sort((at,Mt)=>Mt.st-at.st)[0];kt.pts=Math.max(0,kt.pts-50),be(),nt(E(N.x+(Math.random()-.5)*40,0,N.z+(Math.random()-.5)*40,25,55,150),1100)}Jt("#b-kk").onclick=()=>kt.on?sn():$e(),Jt("#kk-x").onclick=sn,Jt("#kk-h").onclick=rn,Jt("#kk-again").onclick=$e,Jt("#kk-close").onclick=()=>{ye.hidden=!0};function Vn(C,N){let at=null,Mt=1e9,Nt=(rt,Pt,Ut)=>{if(et.set(rt.x,Pt,rt.z).project(s),et.z>1)return;let Bt=(et.x*.5+.5)*g,te=(-et.y*.5+.5)*v,se=Math.hypot(Bt-C,te-N),Be=s.position.distanceTo(et.set(rt.x,Pt,rt.z)),qe=Ut*v/(2*Math.tan(s.fov*Math.PI/360)*Be),zn=Math.max(va?24:13,qe);se<zn&&se/zn*40+Be*.02<Mt&&(Mt=se/zn*40+Be*.02,at=rt)};for(let rt of h.V)Nt(rt,1.2,rt.L*.55);if(s.position.distanceTo(x.target)<420)for(let rt of h.P)Nt(rt,(rt.y||0)+1,1.1);for(let rt of h.dogs)Nt(rt,.6,1.4);if(kt.on)for(let rt of h.gd)rt.gone||Nt(rt,.8,2.4);for(let rt of h.air)rt.st==="fly"&&Nt(rt,rt.y+3,rt.ty==="heli"?9:24);if(k.on||s.position.distanceTo(x.target)<300){for(let rt of l.stalls)Nt(rt,1.3,1.25);if(!at)for(let rt of l.shops)(s.position.x-rt.x)*rt.nx+(s.position.z-rt.z)*rt.nz>1&&Nt(rt,rt.y,1.15)}for(let rt of h.trains)if(rt.st!=="wait")for(let Pt=-2;Pt<=2;Pt++){let Ut=h.rail(Math.max(0,Math.min(h.ml,rt.s+Pt*22)),0),Bt={x:Ut[0],z:Ut[1]},te=at;Nt(Bt,15,11),at===Bt?at=rt:at=te===at?at:te}return at}let Ce=C=>{if(C.kind!=="s"&&C.kind!=="h")return!0;et.set(C.x,C.kind==="s"?C.y:1.4,C.z).sub(s.position);let N=et.length();fn.set(s.position,et.normalize()),fn.far=N-2.5;let at=fn.intersectObjects(l.blocks,!1);return fn.far=1/0,!at.length},fn=new Xo,L=new Pn(new X(0,1,0),0),it=new Kt,ut=(C,N)=>(it.set(C/g*2-1,-(N/v)*2+1),fn.setFromCamera(it,s),fn.ray.intersectPlane(L,new X)),ft=null,ct=null;En.addEventListener("pointerdown",C=>{if(qt(),j(!1),k.on){ct=[C.clientX,C.clientY,C.pointerId],k.drag=1,k.yv=0;try{En.setPointerCapture(C.pointerId)}catch{}}ft=[C.clientX,C.clientY,performance.now()],W&&!W.b.live&&(W=null,x.enabled=!0),Fe.classList.add("used")}),En.addEventListener("pointermove",C=>{!k.on||!ct||ct[2]!==C.pointerId||(k.look(C.clientX-ct[0],C.clientY-ct[1]),ct[0]=C.clientX,ct[1]=C.clientY)});let Ht=()=>{ct=null,k.drag=0};En.addEventListener("pointercancel",Ht),addEventListener("pointerup",Ht),En.addEventListener("pointerup",C=>{if(!ft||Math.hypot(C.clientX-ft[0],C.clientY-ft[1])>7||performance.now()-ft[2]>600)return;let N=Ri.getBoundingClientRect(),at=C.clientX-N.left,Mt=C.clientY-N.top,Nt=Vn(at,Mt);if(Nt&&Nt.kind==="g")return On(Nt,at,Mt);if(Nt&&Ce(Nt))return Ct(Nt);if(k.on)return Et?Ct(null):0;let rt=ut(at,Mt);if(rt){let[Pt,Ut]=D(rt.x,rt.z);if(Ut<Math.max(24,Pt.id==="stadium"?95:32)&&s.position.distanceTo(x.target)<900)return me(Pt.id)}Et&&Ct(null)}),En.addEventListener("dblclick",C=>{if(k.on)return;let N=Ri.getBoundingClientRect(),at=ut(C.clientX-N.left,C.clientY-N.top);if(at&&Math.abs(at.x+70)<600&&Math.abs(at.z+35)<560){let Mt=Math.max(90,s.position.distanceTo(x.target)*.45),Nt=s.position.clone().sub(x.target).normalize().multiplyScalar(Mt);nt({t:at,p:at.clone().add(Nt)},900)}});let Gt=Jt("#tip");if(!va){let C=0;En.addEventListener("pointermove",N=>{if(N.buttons||performance.now()-C<60){N.buttons&&(Gt.hidden=!0);return}C=performance.now();let at=Ri.getBoundingClientRect(),Mt=N.clientX-at.left,Nt=N.clientY-at.top,rt=Vn(Mt,Nt);En.style.cursor=rt?"pointer":"";let Pt="";if(rt)Pt=rt.kind==="v"?`${bt(ui[rt.k][0],ui[rt.k][1])}, ${rt.plate[0]} ${rt.plate[1]}`:rt.kind==="g"?bt("\u0995\u09C1\u0995\u09C1\u09B0! \u099F\u09CD\u09AF\u09BE\u09AA \u0995\u09B0\u09C7 \u09A7\u09B0\u09C1\u09A8","A dog! Tap to catch it"):rt.kind==="d"?bt(rt.n[0],rt.n[1]):rt.kind==="t"?bt("\u09AE\u09C7\u099F\u09CD\u09B0\u09CB\u09B0\u09C7\u09B2","Metro train"):rt.kind==="s"?bt(rt.q[3]||rt.q[4],rt.q[4]||rt.q[3]):rt.kind==="h"?bt(rt.n[0],rt.n[1]):rt.kind==="a"?`${bt(rt.op[0],rt.op[1])}, ${rt.reg}`:bt(...rt.act);else if(!k.on&&s.position.distanceTo(x.target)<900){let Ut=ut(Mt,Nt);if(Ut){let Bt=l.near(Ut.x,Ut.z,l.edges,12);if(Bt[1]&&Bt[0]<.5&&Bt[1].n>=0){let te=l.names[Bt[1].n];Pt=te[0]?`${te[0]}, ${te[1]}`:te[1]}}}Gt.hidden=!Pt,Pt&&(Gt.textContent=Pt,Gt.style.transform=`translate(${Math.min(g-230,Mt+14)}px,${Nt+16}px)`)}),En.addEventListener("pointerleave",()=>{Gt.hidden=!0})}let ee=Jt("#panel"),jt=Jt("#panel-b"),$t=null,oe=0,ie=0;function me(C,N=!0){let at=Hn.find(se=>se.id===C);if(!at)return;if(k.on){w(()=>{k.leave(),Fe.classList.remove("inside"),x.enabled=!0,lt();let se=E(at.x,0,at.z,at.az,at.el+8,at.d*2);x.target.copy(se.t),s.position.copy(se.p),me(C,N)});return}j(!1),Ct(null);let Mt=Jt("#story-"+C);jt.innerHTML="";let Nt=Mt.cloneNode(!0);Nt.removeAttribute("id"),Nt.querySelectorAll("[id]").forEach(se=>se.removeAttribute("id")),Nt.querySelectorAll(".tomap").forEach(se=>se.remove());{let se={metro:[["station","\u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u09AF\u09BE\u09A8","Go inside the station"],["coach","\u099F\u09CD\u09B0\u09C7\u09A8\u09C7 \u0989\u09A0\u09C1\u09A8","Ride the train"],["cab","\u099A\u09BE\u09B2\u0995\u09C7\u09B0 \u0986\u09B8\u09A8\u09C7 \u09AC\u09B8\u09C1\u09A8","Take the driver's seat"]],circle:[["street","\u09AB\u09C1\u099F\u09AA\u09BE\u09A4\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Walk the footpath"],["heli","\u09B9\u09C7\u09B2\u09BF\u0995\u09AA\u09CD\u099F\u09BE\u09B0 \u09A5\u09C7\u0995\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Follow a helicopter"]]}[C];if(se){let Be=document.createElement("div");Be.className="doit",Be.innerHTML=se.map(qe=>`<button type="button" data-a="${qe[0]}" data-bn="${qe[1]}" data-en="${qe[2]}">${bt(qe[1],qe[2])}</button>`).join(""),Be.onclick=qe=>{let zn=qe.target.closest("button");zn&&(qt(),zn.dataset.a==="heli"&&De(!0),pt[zn.dataset.a]())},Nt.querySelector("header").after(Be)}}jt.append(Nt),jt.append(Ge(at)),ee.hidden=!1,$t=C,Fe.classList.add("paneled"),jt.scrollTop=0,Ai("#strip a").forEach(se=>{let Be=se.dataset.l===C;se.toggleAttribute("aria-current",Be)}),we.uFocus.value.set(at.fx??at.x,at.fz??at.z,at.r),oe=1;let rt=g>900,Pt=at.d*(g/v<.8?1.75:1.08),Ut=E(at.x,Math.min(12,at.h*.3),at.z,at.az,at.el,Pt),Bt=Ut.t.clone().sub(Ut.p).setY(0).normalize(),te=new X(-Bt.z,0,Bt.x);if(rt){let se=Pt*.17;Ut.t.addScaledVector(te,se),Ut.p.addScaledVector(te,se)}else{let se=Pt*.24;Ut.t.addScaledVector(Bt,-se),Ut.p.addScaledVector(Bt,-se)}nt(Ut,1700),N&&history.replaceState(null,"","#"+C),Ms("tool:town-"+C.slice(0,18))}function De(C){$t&&(ee.hidden=!0,$t=null,Fe.classList.remove("paneled"),oe=0,Ai("#strip a").forEach(N=>N.removeAttribute("aria-current")),C||nt(T(),1500),history.replaceState(null,"",location.pathname))}function Ge(C){let N=(Z1-C.z/110750).toFixed(5),at=(K1+C.x/101800).toFixed(5),Mt=document.createElement("section");Mt.className="where";let Nt=t.poi.map(Bt=>[Math.hypot(Bt[0]-C.x,Bt[1]-C.z),Bt]).filter(Bt=>Bt[0]>14&&Bt[0]<320&&/school|health|faith|bank|food|bus|hall/.test(Bt[1][2])).sort((Bt,te)=>Bt[0]-te[0]),rt=[],Pt={};for(let[Bt,te]of Nt)if(Pt[te[2]]=(Pt[te[2]]||0)+1,!(Pt[te[2]]>2)&&(rt.push([Bt,te]),rt.length>6))break;let Ut=Hn.filter(Bt=>Bt!==C).map(Bt=>[Math.hypot(Bt.x-C.x,Bt.z-C.z),Bt]).sort((Bt,te)=>Bt[0]-te[0]).slice(0,3);return Mt.innerHTML=`<h3>${bt("\u0995\u09CB\u09A5\u09BE\u09AF\u09BC","Where it is")}</h3><p>${_e(N)}, ${_e(at)}</p><button type="button" class="osm">${bt("\u0993\u09AA\u09C7\u09A8\u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u099F\u09AE\u09CD\u09AF\u09BE\u09AA\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Show on OpenStreetMap")}</button><h3>${bt("\u09B9\u09BE\u0981\u099F\u09BE \u09A6\u09C2\u09B0\u09A4\u09CD\u09AC\u09C7","Within a short walk")}</h3><ul class="near">${Ut.map(([Bt,te])=>`<li><button type="button" data-go="${te.id}">${bt(...te.t)}</button><span>${_e(Math.round(Bt/5)*5)} ${bt("\u09AE\u09BF","m")}</span></li>`).join("")}${rt.map(([Bt,te])=>`<li><span>${Gn(bt(te[4]||te[3],te[3]))}</span><span>${_e(Math.round(Bt/5)*5)} ${bt("\u09AE\u09BF","m")}</span></li>`).join("")}</ul>`,Mt.querySelectorAll("[data-go]").forEach(Bt=>Bt.onclick=()=>me(Bt.dataset.go)),Mt.querySelector(".osm").onclick=Bt=>{let se=document.createElement("iframe");se.title="OpenStreetMap",se.loading="lazy",se.src=`https://www.openstreetmap.org/export/embed.html?bbox=${+at-.0016*1.4}%2C${+N-.0016}%2C${+at+.0016*1.4}%2C${+N+.0016}&layer=mapnik&marker=${N}%2C${at}`,Bt.target.replaceWith(se)},Mt}let Gn=C=>C.replace(/[&<>"]/g,N=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[N]);Jt("#b-more").onclick=C=>{C.preventDefault(),Jt("#stories").scrollIntoView({behavior:fi?"auto":"smooth"})},Jt("#p-close").onclick=()=>De();let Te=C=>{let N=Hn.findIndex(at=>at.id===$t);me(Hn[(N+C+Hn.length)%Hn.length].id)};Jt("#p-next").onclick=()=>Te(1),Jt("#p-prev").onclick=()=>Te(-1),Ai("#strip a[data-l]").forEach(C=>C.onclick=N=>{N.preventDefault(),me(C.dataset.l)}),Ai(".tomap").forEach(C=>{C.hidden=!1,C.onclick=()=>{scrollTo({top:0,behavior:fi?"auto":"smooth"}),me(C.dataset.l)}});let ce=C=>{let N=s.position.clone().sub(x.target),at=Math.max(x.minDistance,Math.min(x.maxDistance,N.length()*C));nt({t:x.target.clone(),p:x.target.clone().add(N.setLength(at))},380)};Jt("#b-in").onclick=()=>ce(.6),Jt("#b-out").onclick=()=>ce(1.65);let fr=()=>{if(k.on)return G();j(!1),Ct(null),$t?De():nt(T(),1400)};Jt("#b-home").onclick=fr,Jt("#b-day").onclick=()=>{wt(!gt),Ms("tool:town-night")};function Ae(C){if(qr=C,Fe.dataset.l=C,xa("town-lang",C),Ai("#b-lang button").forEach(N=>N.setAttribute("aria-pressed",N.dataset.v===C)),Ai("[data-bn]").forEach(N=>{N.textContent=C==="bn"?N.dataset.bn:N.dataset.en}),Ai("[data-abn]").forEach(N=>{let at=C==="bn"?N.dataset.abn:N.dataset.aen;N.setAttribute("aria-label",at),N.title=at}),he(),R(),Xt(),St="",_t(),lt(),$t){let N=jt.scrollTop,at=$t,Mt=W,Nt=Hn.find(rt=>rt.id===at);jt.lastChild.replaceWith(Ge(Nt)),jt.scrollTop=N}}Ai("#b-lang button").forEach(C=>C.onclick=()=>Ae(C.dataset.v));let Je={};addEventListener("keydown",C=>{if(C.metaKey||C.ctrlKey||C.altKey||/input|textarea|select/i.test(C.target.tagName)||scrollY>v*.6)return;let N=C.key.toLowerCase();if(k.on){if(N==="escape")return G();/^(w|a|s|d|q|e|arrow.*)$/.test(N)&&(k.keys[N]=1,C.preventDefault());return}if(N==="escape"&&!st.hidden)return j(!1);if(["w","a","s","d","q","e"].includes(N))Je[N]=1,Dt&&At(!1),W&&!W.b.live&&(W=null,x.enabled=!0);else if(N==="f"&&Et)At(!Dt);else if(N==="n")Et?zt():wt(!gt);else if(N==="escape")Et?Ct(null):$t&&De();else if(N==="+"||N==="=")ce(.7);else if(N==="-")ce(1.4);else return;Fe.classList.add("used")}),addEventListener("keyup",C=>{Je[C.key.toLowerCase()]=0,k.keys[C.key.toLowerCase()]=0}),addEventListener("blur",()=>{for(let C in Je)Je[C]=0;k.keys={}}),x.addEventListener("start",()=>{Z=!1,Dt&&W&&W.b.live&&(W=null,x.enabled=!0)}),Ae(qr),Ms("tool:mirpur-10");let Xi=!0,di=!0,pi=performance.now(),ke=16,Wn=0,qi=0;new IntersectionObserver(C=>{di=C[0].isIntersecting,Xi=di&&!document.hidden,pi=performance.now()},{threshold:.02}).observe(Ri),document.addEventListener("visibilitychange",()=>{Xi=di&&!document.hidden,pi=performance.now()}),we.uGrow.value=fi?1.2:0;let An=fi?1.2:0,pl=0,Yi=()=>{e.shadowMap.needsUpdate=!0};for(let C=0;C<40;C++)h.step(.1);let $r=[0,0,0],ml=0,Ma=!1,Sa=0,Ss=new X(-70,0,-35),Pe=new X;function wa(C){if(An<1.2&&(An=Math.min(1.2,An+C/2.1),we.uGrow.value=An,Yi()),ie+=(oe-ie)*(1-Math.exp(-C*(fi?60:4.2))),Math.abs(oe-ie)<.002&&(ie=oe),ie!==we.uFold.value&&(we.uFold.value=ie,Yi()),J!==gt&&(J+=(gt-J)*(1-Math.exp(-C*3.2)),Math.abs(J-gt)<.004&&(J=gt)),we.uN.value=J,n.background.copy(r).lerp(o,J),l.roadText.color.setRGB(1-J*.45,1-J*.42,1-J*.3),we.uT.value+=C,h.step(Math.min(C,.05)),h.sync(J,Math.min(1,s.position.distanceTo(x.target)/1400)),k.near=!k.on&&s.position.distanceTo(x.target)<420&&Math.hypot(x.target.x-l.st.cx,x.target.z-l.st.cz)<260,k.update(C),F.style.opacity=k.on&&k.veil>0?k.veil:"",!k.on){if(W){W.k=Math.min(1,W.k+C*1e3/W.ms);let rt=ht(W.k);if(W.b.live){let Ut=W.b.live,Bt=(Ut.y||0)+1.4;Pe.set(Ut.x,Bt,Ut.z).sub(W.b.t),W.b.t.add(Pe),W.b.p.add(Pe)}x.target.lerpVectors(W.a.t,W.b.t,rt),s.position.lerpVectors(W.a.p,W.b.p,rt);let Pt=Math.sin(Math.PI*rt)*Math.min(70,W.a.t.distanceTo(W.b.t)*.16);if(s.position.y+=Pt,s.lookAt(x.target),W.k>=1){let Ut=W.cb;W=null,x.enabled=!0,Ut&&Ut()}}else if(Dt&&Et){if(Pe.set(Et.x,(Et.y||0)+1.4,Et.z).sub(x.target),Et.kind==="a"&&Et.st!=="fly")Ct(null),nt(S(),2200);else if(Pe.length()>60)At(!0);else if(x.target.add(Pe),s.position.add(Pe),Z&&Et.kind==="v"&&Et.v>1){Pe.copy(s.position).sub(x.target);let rt=Et.h+Math.PI+.42,Pt=Math.atan2(-Pe.z,Pe.x),Ut=rt-Pt;Ut=Math.atan2(Math.sin(Ut),Math.cos(Ut)),Pe.applyAxisAngle(s.up,Ut*(1-Math.exp(-C*.9))),s.position.copy(x.target).add(Pe)}}if(!W){let rt=(Je.w?1:0)-(Je.s?1:0),Pt=(Je.d?1:0)-(Je.a?1:0),Ut=(Je.q?1:0)-(Je.e?1:0);if(rt||Pt){let Bt=x.target.clone().sub(s.position).setY(0).normalize(),te=s.position.distanceTo(x.target)*C*.75;Pe.set(Bt.x*rt-Bt.z*Pt,0,Bt.z*rt+Bt.x*Pt).multiplyScalar(te),x.target.add(Pe),s.position.add(Pe)}if(Ut&&(Pe.copy(s.position).sub(x.target).applyAxisAngle(s.up,Ut*C*1.2),s.position.copy(x.target).add(Pe)),m){let Bt=Math.abs(m)<.002?m:m*(1-Math.exp(-C*10));m-=Bt;let te=Math.exp(Bt),se=s.position.distanceTo(x.target),Be=Math.max(x.minDistance,Math.min(x.maxDistance,se*te));te=Be/se;let qe=Dt||te>1?null:ut(d,y);(!qe||qe.distanceTo(x.target)>se*1.1)&&(qe=x.target),Pe.copy(x.target).sub(qe).multiplyScalar(te).add(qe),te>1&&Be>700&&!Dt&&Pe.lerp(T().t,Math.min(1,(te-1)*1.6));let zn=s.position.clone().sub(x.target).multiplyScalar(te);x.target.copy(Pe),s.position.copy(Pe).add(zn)}if(!(Dt&&Et&&Et.kind==="a")){let Bt=Math.max(-660,Math.min(520,x.target.x)),te=Math.max(-590,Math.min(520,x.target.z)),se=Math.max(0,Math.min(30,x.target.y));Pe.set(Bt,se,te).sub(x.target),Pe.lengthSq()>0&&(x.target.add(Pe),s.position.add(Pe))}x.update()}}let N;if(k.on)N=96,s.fov=Math.min(88,k.fov*(g/v<1?1.28:1)),s.near=.07,s.far=1900,s.clearViewOffset(),s.updateProjectionMatrix(),x.target.set(s.position.x+k.dir.x*34,0,s.position.z+k.dir.z*34);else{N=s.position.distanceTo(x.target),s.fov=32,s.near=Math.max(.5,Math.min(24,N*.04)),s.far=N+2600;let rt=_a&&Et?v*.17:0;Y+=(rt-Y)*(1-Math.exp(-C*5)),Math.abs(Y)>.5?s.setViewOffset(g,v,0,Y,g,v):(s.clearViewOffset(),s.updateProjectionMatrix())}let at=Et&&(Et.kind==="s"||Et.kind==="h");if(Et&&!k.on&&(Dt||at)){s.updateMatrixWorld(),et.set(Et.x+(Et.kind==="s"?Et.nx*1.4:0),Et.kind==="s"?Et.y:(Et.y||0)+1.2,Et.z+(Et.kind==="s"?Et.nz*1.4:0)).applyMatrix4(s.matrixWorldInverse);let rt=at?5.2:Et.kind==="t"||Et.kind==="a"?0:Et.kind==="v"?Et.L*.5+3.5:3.6;we.uCut.value.set(et.x,et.y,et.z,we.uCut.value.w+(rt-we.uCut.value.w)*(1-Math.exp(-C*4)))}else we.uCut.value.w*=Math.exp(-C*6);{let rt=N<330&&An>=1.2,Pt=x.target,Ut=rt?Math.max(75,Math.min(230,N*1.7)):0;(rt?!Ma||Math.hypot(Pt.x-Ss.x,Pt.z-Ss.z)>Ut*.22||Ut>Sa*1.3||Ut<Sa*.6:Ma)&&(Sa=Ut,Ma=rt,Ss.set(rt?Pt.x:-70,0,rt?Pt.z:-35),c.left=rt?-Ut:-760,c.right=rt?Ut:760,c.top=rt?Ut:620,c.bottom=rt?-Ut:-620,c.updateProjectionMatrix(),a.target.position.copy(Ss),a.position.set(Ss.x-350,620,Ss.z+415),a.target.updateMatrixWorld(),a.updateMatrixWorld(),a.shadow.normalBias=rt?Ut*.0016:.9,Yi())}l.tanks.visible=N<1100,l.lampsM.visible=N<800,l.polesM.visible=N<620;{let rt=An>=1.2&&ie<.02?Math.max(0,Math.min(1,(520-N)/260))*.55:0;l.wires.visible=rt>.01,l.wires.material.opacity=rt}{let rt=x.target,Pt=p?640:330;l.det.focus(rt.x,rt.z,N<Pt&&An>=1?p?270:150:0)&&Yi()}u.tilt=k.on||Dt?0:Math.max(0,Math.min(1,(N-60)/120))*(N>800?.8-Math.min(.5,(N-800)/1400):.8);let Mt=k.on&&k.on!=="street";u.gl=Mt?.25:1,u.ao=Mt?0:k.on?.45:N>500?Math.max(.3,1-(N-500)/1100):1;for(let rt of l.stallM)rt.visible=N<900;h.plm.visible=N<420;for(let[rt,Pt,Ut,Bt]of fl)rt.visible=N<Ut,Pt.visible=N>=Ut&&N<Bt;{let rt=x.target,Pt=N<260?150:0;(Pt!==$r[2]||Pt&&Math.hypot(rt.x-$r[0],rt.z-$r[1])>30)&&($r=[rt.x,rt.z,Pt],l.focus(rt.x,rt.z,Pt))}h.dm.visible=N<700,k.station.visible=k.on?Math.hypot(s.position.x-l.st.cx,s.position.z-l.st.cz)<420:N<360;for(let rt in k.cm)k.cm[rt].visible=k.station.visible&&N<260;u.m.uniforms.uIn.value=k.on==="coach"||k.on==="cab"||k.on==="station"?1:0;{let rt=we.uCut.value.w>.02,Pt=rt?l.bcut:l.bmat;for(let Ut of l.blocks)Ut.userData.fine&&(Ut.visible=N<(p?1100:380)),Ut.userData.d=Ut.userData.c.distanceToSquared(s.position),Ut.material!==Pt&&(Ut.material=Pt);l.blocks.slice().sort((Ut,Bt)=>Ut.userData.d-Bt.userData.d).forEach((Ut,Bt)=>{Ut.renderOrder=-7+Bt*.01})}u.render(n,s),Fe.classList.toggle("zoomed",N<700);let Nt=N<760;for(let rt of Wt){et.copy(rt.v).project(s);let Pt=(et.x*.5+.5)*g,Ut=(-et.y*.5+.5)*v,Bt=et.z<1&&Pt>-40&&Pt<g+40&&Ut>0&&Ut<v&&!Dt&&!$t&&!k.on;rt.b.style.visibility=Bt?"":"hidden",Bt&&(rt.b.style.transform=`translate(${Pt.toFixed(1)}px,${Ut.toFixed(1)}px)`,rt.b.classList.toggle("nm",Nt&&!_a))}k.on&&(ml-=C)<0&&(ml=.3,xt());{let rt=k.on?3:s.position.distanceTo(x.target),Pt=h.air,Ut=se=>se.st==="fly"?Math.hypot(se.x-s.position.x,se.y-s.position.y,se.z-s.position.z):1e9,Bt=h.trains.reduce((se,Be)=>Be.st==="wait"?se:Math.min(se,Math.hypot(Be.x-s.position.x,13-s.position.y,Be.z-s.position.z)),1e9),te=k.on==="coach"||k.on==="cab";U.update(C,{near:Math.max(0,Math.min(1,1-(rt-20)/620)),night:J,inside:te?"car":k.on==="station"?"hall":"",rail:te?Math.min(1,k.tr.v/15):Math.max(0,1-Bt/110)*.7,v:te?k.tr.v:13,heli:Math.max(...Pt.map(se=>se.ty==="heli"?Math.max(0,1-Ut(se)/420)**2:0))*(te?.3:1),jet:Math.max(...Pt.map(se=>se.ty==="plane"?Math.max(0,1-Ut(se)/1100)**1.5:0))*(te?.3:1)})}Et&&performance.now()-ot>400&&(ot=performance.now(),_t())}function gl(C){if(requestAnimationFrame(gl),!Xi||window.__hold)return;let N=Math.max(0,Math.min(.1,(C-pi)/1e3));if(pi=C,wa(N),ke+=(N*1e3-ke)*.05,Wn+=N,Wn>1.6&&(Wn=0,An>=1.2&&!W)){let at=Math.min(1,M);ke>25?(u.samples?u.aa(0):b>at+.01?(b=Math.max(at,b*.86),z()):ke>40&&b>.72&&(b=Math.max(.72,b*.88),z()),qi=-4):ke<13&&b<M&&qi++>3&&(qi=0,b=Math.min(M,b*1.12),z())}}window.__town={kk:kt,kkStart:$e,kkCatch:On,kkStop:sn,ins:k,inside:V,outside:G,snd:U,menu:j,air:tt,arrive:S,hud:lt,insTick:xt,T:l,sim:h,comp:u,scene:n,frame:wa,cam:s,ctl:x,go:nt,openL:me,closeL:De,select:Ct,setNight:wt,setLang:Ae,pose:E,renderer:e,resize:z,U:we,setPR:C=>{b=M=C,z()},end:()=>{W&&(W.k=.9999),Y=_a&&Et?v*.17:0,we.uCut.value.w=Et&&(Dt||Et.kind==="s"||Et.kind==="h")?5.2:0,ie=oe,J=gt,An=1.19}},wa(.001),ba.classList.add("gone"),setTimeout(()=>ba.remove(),900),Fe.classList.add("ready"),pi=performance.now(),requestAnimationFrame(gl);let Zr=location.hash.slice(1),xl={coach:"coach",driver:"cab",station:"station",footpath:"street"};Hn.some(C=>C.id===Zr)?setTimeout(()=>me(Zr,!1),fi?0:2300):xl[Zr]?setTimeout(()=>pt[xl[Zr]](),fi?0:2e3):fi||setTimeout(()=>{!Fe.classList.contains("used")&&!$t&&!Et&&!W&&!k.on&&st.hidden&&scrollY<80&&nt(S(),3600)},2500)}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
