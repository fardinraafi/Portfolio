(()=>{var Jn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ai={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Bu=0,al=1,ku=2;var Vo=1,Hu=2,xi=3,ni=0,an=1,Pn=2;var Ii=0,ks=1,cl=2,ll=3,hl=4,Rr=5,_i=100,Vu=101,Gu=102,ul=103,fl=104,Cr=200,Qs=201,Wu=202,Xu=203,ts=204,es=205,qu=206,Yu=207,$u=208,Zu=209,Ku=210,Ju=211,ju=212,Qu=213,tf=214,ef=0,nf=1,sf=2,vo=3,rf=4,of=5,af=6,cf=7,Bh=0,lf=1,hf=2,Di=0,uf=1,ff=2,df=3,pf=4,mf=5,gf=6;var kh=300,Gs=301,Ws=302,Ka=303,Ja=304,Go=306,ja=1e3,qn=1001,Qa=1002,gn=1003,dl=1004;var ga=1005;var xn=1006,xf=1007;var _r=1008;var Ni=1009,_f=1010,vf=1011,Dc=1012,Hh=1013,ei=1014,Li=1015,ns=1016,Vh=1017,Gh=1018,Ji=1020,yf=1021,Yn=1023,bf=1024,Mf=1025,ji=1026,Xs=1027,Sf=1028,Wh=1029,wf=1030,Xh=1031,qh=1033,xa=33776,_a=33777,va=33778,ya=33779,pl=35840,ml=35841,gl=35842,xl=35843,Yh=36196,_l=37492,vl=37496,yl=37808,bl=37809,Ml=37810,Sl=37811,wl=37812,El=37813,Tl=37814,Al=37815,Rl=37816,Cl=37817,Pl=37818,Ll=37819,Il=37820,Dl=37821,ba=36492,Nl=36494,Ul=36495,Ef=36283,Ol=36284,zl=36285,Fl=36286;var yo=2300,bo=2301,Ma=2302,Bl=2400,kl=2401,Hl=2402;var $h=3e3,Qi=3001,Tf=3200,Nc=3201,Zh=0,Af=1,kn="",en="srgb",$n="srgb-linear",Uc="display-p3",Wo="display-p3-linear",Mo="linear",Ce="srgb",So="rec709",wo="p3";var vs=7680;var Vl=519,Rf=512,Cf=513,Pf=514,Kh=515,Lf=516,If=517,Df=518,Nf=519,Gl=35044,as=35048;var Wl="300 es",tc=1035,vi=2e3,Eo=2001,ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xl=1234567,pr=Math.PI/180,vr=180/Math.PI;function tr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function Qe(i,t,e){return Math.max(t,Math.min(e,i))}function Oc(i,t){return(i%t+t)%t}function Uf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Of(i,t,e){return i!==t?(e-i)/(t-i):0}function mr(i,t,e){return(1-e)*i+e*t}function zf(i,t,e,n){return mr(i,t,1-Math.exp(-e*n))}function Ff(i,t=1){return t-Math.abs(Oc(i,t*2)-t)}function Bf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function kf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Hf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Vf(i,t){return i+Math.random()*(t-i)}function Gf(i){return i*(.5-Math.random())}function Wf(i){i!==void 0&&(Xl=i);let t=Xl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xf(i){return i*pr}function qf(i){return i*vr}function ec(i){return(i&i-1)===0&&i!==0}function Yf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function To(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $f(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),v=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*v,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*v,a*l);break;case"ZYZ":i.set(c*v,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Os(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Jh={DEG2RAD:pr,RAD2DEG:vr,generateUUID:tr,clamp:Qe,euclideanModulo:Oc,mapLinear:Uf,inverseLerp:Of,lerp:mr,damp:zf,pingpong:Ff,smoothstep:Bf,smootherstep:kf,randInt:Hf,randFloat:Vf,randFloatSpread:Gf,seededRandom:Wf,degToRad:Xf,radToDeg:qf,isPowerOfTwo:ec,ceilPowerOfTwo:Yf,floorPowerOfTwo:To,setQuaternionFromProperEuler:$f,normalize:pn,denormalize:Os},Yt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},de=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],v=n[8],g=s[0],m=s[3],d=s[6],y=s[1],x=s[4],_=s[7],b=s[2],M=s[5],E=s[8];return r[0]=o*g+a*y+c*b,r[3]=o*m+a*x+c*M,r[6]=o*d+a*_+c*E,r[1]=l*g+h*y+u*b,r[4]=l*m+h*x+u*M,r[7]=l*d+h*_+u*E,r[2]=f*g+p*y+v*b,r[5]=f*m+p*x+v*M,r[8]=f*d+p*_+v*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,v=e*u+n*f+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return t[0]=u*g,t[1]=(s*l-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=f*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=p*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Sa.makeScale(t,e)),this}rotate(t){return this.premultiply(Sa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Sa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Sa=new de;function jh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zf(){let i=Ao("canvas");return i.style.display="block",i}var ql={};function gr(i){i in ql||(ql[i]=!0,console.warn(i))}var Yl=new de().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),$l=new de().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),qr={[$n]:{transfer:Mo,primaries:So,toReference:i=>i,fromReference:i=>i},[en]:{transfer:Ce,primaries:So,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Wo]:{transfer:Mo,primaries:wo,toReference:i=>i.applyMatrix3($l),fromReference:i=>i.applyMatrix3(Yl)},[Uc]:{transfer:Ce,primaries:wo,toReference:i=>i.convertSRGBToLinear().applyMatrix3($l),fromReference:i=>i.applyMatrix3(Yl).convertLinearToSRGB()}},Kf=new Set([$n,Wo]),_e={enabled:!0,_workingColorSpace:$n,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Kf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=qr[t].toReference,s=qr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return qr[i].primaries},getTransfer:function(i){return i===kn?Mo:qr[i].transfer}};function Hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ys,Ro=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ys===void 0&&(ys=Ao("canvas")),ys.width=t.width,ys.height=t.height;let n=ys.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ys}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ao("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hs(e[n]/255)*255):e[n]=Hs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jf=0,Co=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=tr(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ea(s[o].image)):r.push(Ea(s[o]))}else r=Ea(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ea(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jf=0,Hn=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qn,s=qn,r=xn,o=_r,a=Yn,c=Ni,l=i.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=tr(),this.name="",this.source=new Co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Qi?en:kn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ja:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ja:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===en?Qi:$h}set encoding(t){gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Qi?en:kn}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=kh;Hn.DEFAULT_ANISOTROPY=1;var Ve=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],v=c[9],g=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(v+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,_=(p+1)/2,b=(d+1)/2,M=(h+f)/4,E=(u+g)/4,k=(v+m)/4;return x>_&&x>b?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=M/n,r=E/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=k/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=E/r,s=k/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-v)*(m-v)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-v)/y,this.y=(u-g)/y,this.z=(f-h)/y,this.w=Math.acos((l+p+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nc=class extends ii{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(gr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Qi?en:kn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Hn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Co(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Po=class extends Hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ic=class extends Hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],v=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=v,t[e+3]=g;return}if(u!==g||c!==f||l!==p||h!==v){let m=1-a,d=c*f+l*p+h*v+u*g,y=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){let b=Math.sqrt(x),M=Math.atan2(b,d*y);m=Math.sin(m*M)/b,a=Math.sin(a*M)/b}let _=a*y;if(c=c*m+f*_,l=l*m+p*_,h=h*m+v*_,u=u*m+g*_,m===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],v=r[o+3];return t[e]=a*v+h*u+c*p-l*f,t[e+1]=c*v+h*f+l*u-a*p,t[e+2]=l*v+h*p+a*f-c*u,t[e+3]=h*v-a*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),p=c(s/2),v=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*v,this._y=l*p*u-f*h*v,this._z=l*h*v+f*p*u,this._w=l*h*u-f*p*v;break;case"YXZ":this._x=f*h*u+l*p*v,this._y=l*p*u-f*h*v,this._z=l*h*v-f*p*u,this._w=l*h*u+f*p*v;break;case"ZXY":this._x=f*h*u-l*p*v,this._y=l*p*u+f*h*v,this._z=l*h*v+f*p*u,this._w=l*h*u-f*p*v;break;case"ZYX":this._x=f*h*u-l*p*v,this._y=l*p*u+f*h*v,this._z=l*h*v-f*p*u,this._w=l*h*u+f*p*v;break;case"YZX":this._x=f*h*u+l*p*v,this._y=l*p*u+f*h*v,this._z=l*h*v-f*p*u,this._w=l*h*u-f*p*v;break;case"XZY":this._x=f*h*u-l*p*v,this._y=l*p*u-f*h*v,this._z=l*h*v+f*p*u,this._w=l*h*u+f*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ta.copy(this).projectOnVector(t),this.sub(Ta)}reflect(t){return this.sub(Ta.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ta=new W,Zl=new vn,Zn=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yr.copy(n.boundingBox)),Yr.applyMatrix4(t.matrixWorld),this.union(Yr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cr),$r.subVectors(this.max,cr),bs.subVectors(t.a,cr),Ms.subVectors(t.b,cr),Ss.subVectors(t.c,cr),Ti.subVectors(Ms,bs),Ai.subVectors(Ss,Ms),Xi.subVectors(bs,Ss);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Xi.z,Xi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Xi.z,0,-Xi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Xi.y,Xi.x,0];return!Aa(e,bs,Ms,Ss,$r)||(e=[1,0,0,0,1,0,0,0,1],!Aa(e,bs,Ms,Ss,$r))?!1:(Zr.crossVectors(Ti,Ai),e=[Zr.x,Zr.y,Zr.z],Aa(e,bs,Ms,Ss,$r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},fi=[new W,new W,new W,new W,new W,new W,new W,new W],Gn=new W,Yr=new Zn,bs=new W,Ms=new W,Ss=new W,Ti=new W,Ai=new W,Xi=new W,cr=new W,$r=new W,Zr=new W,qi=new W;function Aa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qi.fromArray(i,r);let a=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),c=t.dot(qi),l=e.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Qf=new Zn,lr=new W,Ra=new W,si=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lr.subVectors(t,this.center);let e=lr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(lr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lr.copy(t.center).add(Ra)),this.expandByPoint(lr.copy(t.center).sub(Ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},di=new W,Ca=new W,Kr=new W,Ri=new W,Pa=new W,Jr=new W,La=new W,is=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ca.copy(t).add(e).multiplyScalar(.5),Kr.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(Ca);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Kr),a=Ri.dot(this.direction),c=-Ri.dot(Kr),l=Ri.lengthSq(),h=Math.abs(1-o*o),u,f,p,v;if(h>0)if(u=o*c-a,f=o*a-c,v=r*h,u>=0)if(f>=-v)if(f<=v){let g=1/h;u*=g,f*=g,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-v?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=v?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ca).addScaledVector(Kr,f),p}intersectSphere(t,e){di.subVectors(t.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,s,r){Pa.subVectors(e,t),Jr.subVectors(n,t),La.crossVectors(Pa,Jr);let o=this.direction.dot(La),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,t);let c=a*this.direction.dot(Jr.crossVectors(Ri,Jr));if(c<0)return null;let l=a*this.direction.dot(Pa.cross(Ri));if(l<0||c+l>o)return null;let h=-a*Ri.dot(La);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,p,v,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,p,v,g,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,p,v,g,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=v,d[11]=g,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),o=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,v=a*h,g=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+v*l,e[5]=f-g*l,e[9]=-a*c,e[2]=g-f*l,e[6]=v+p*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,p=c*u,v=l*h,g=l*u;e[0]=f+g*a,e[4]=v*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-v,e[6]=g+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,p=c*u,v=l*h,g=l*u;e[0]=f-g*a,e[4]=-o*u,e[8]=v+p*a,e[1]=p+v*a,e[5]=o*h,e[9]=g-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,p=o*u,v=a*h,g=a*u;e[0]=c*h,e[4]=v*l-p,e[8]=f*l+g,e[1]=c*u,e[5]=g*l+f,e[9]=p*l-v,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*l,v=a*c,g=a*l;e[0]=c*h,e[4]=g-f*u,e[8]=v*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+v,e[10]=f-g*u}else if(t.order==="XZY"){let f=o*c,p=o*l,v=a*c,g=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+g,e[5]=o*h,e[9]=p*u-v,e[2]=v*u-p,e[6]=a*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(td,t,ed)}lookAt(t,e,n){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Ci.crossVectors(n,An),Ci.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Ci.crossVectors(n,An)),Ci.normalize(),jr.crossVectors(An,Ci),s[0]=Ci.x,s[4]=jr.x,s[8]=An.x,s[1]=Ci.y,s[5]=jr.y,s[9]=An.y,s[2]=Ci.z,s[6]=jr.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],v=n[2],g=n[6],m=n[10],d=n[14],y=n[3],x=n[7],_=n[11],b=n[15],M=s[0],E=s[4],k=s[8],S=s[12],T=s[1],z=s[5],X=s[9],B=s[13],N=s[2],K=s[6],P=s[10],Z=s[14],Y=s[3],q=s[7],st=s[11],ut=s[15];return r[0]=o*M+a*T+c*N+l*Y,r[4]=o*E+a*z+c*K+l*q,r[8]=o*k+a*X+c*P+l*st,r[12]=o*S+a*B+c*Z+l*ut,r[1]=h*M+u*T+f*N+p*Y,r[5]=h*E+u*z+f*K+p*q,r[9]=h*k+u*X+f*P+p*st,r[13]=h*S+u*B+f*Z+p*ut,r[2]=v*M+g*T+m*N+d*Y,r[6]=v*E+g*z+m*K+d*q,r[10]=v*k+g*X+m*P+d*st,r[14]=v*S+g*B+m*Z+d*ut,r[3]=y*M+x*T+_*N+b*Y,r[7]=y*E+x*z+_*K+b*q,r[11]=y*k+x*X+_*P+b*st,r[15]=y*S+x*B+_*Z+b*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],v=t[3],g=t[7],m=t[11],d=t[15];return v*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*p-n*c*p)+g*(+e*c*p-e*l*f+r*o*f-s*o*p+s*l*h-r*c*h)+m*(+e*l*u-e*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+d*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],v=t[12],g=t[13],m=t[14],d=t[15],y=u*m*l-g*f*l+g*c*p-a*m*p-u*c*d+a*f*d,x=v*f*l-h*m*l-v*c*p+o*m*p+h*c*d-o*f*d,_=h*g*l-v*u*l+v*a*p-o*g*p-h*a*d+o*u*d,b=v*u*c-h*g*c-v*a*f+o*g*f+h*a*m-o*u*m,M=e*y+n*x+s*_+r*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/M;return t[0]=y*E,t[1]=(g*f*r-u*m*r-g*s*p+n*m*p+u*s*d-n*f*d)*E,t[2]=(a*m*r-g*c*r+g*s*l-n*m*l-a*s*d+n*c*d)*E,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*p-n*c*p)*E,t[4]=x*E,t[5]=(h*m*r-v*f*r+v*s*p-e*m*p-h*s*d+e*f*d)*E,t[6]=(v*c*r-o*m*r-v*s*l+e*m*l+o*s*d-e*c*d)*E,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*p+e*c*p)*E,t[8]=_*E,t[9]=(v*u*r-h*g*r-v*n*p+e*g*p+h*n*d-e*u*d)*E,t[10]=(o*g*r-v*a*r+v*n*l-e*g*l-o*n*d+e*a*d)*E,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*p-e*a*p)*E,t[12]=b*E,t[13]=(h*g*s-v*u*s+v*n*f-e*g*f-h*n*m+e*u*m)*E,t[14]=(v*a*s-o*g*s-v*n*c+e*g*c+o*n*m-e*a*m)*E,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,v=r*u,g=o*h,m=o*u,d=a*u,y=c*l,x=c*h,_=c*u,b=n.x,M=n.y,E=n.z;return s[0]=(1-(g+d))*b,s[1]=(p+_)*b,s[2]=(v-x)*b,s[3]=0,s[4]=(p-_)*M,s[5]=(1-(f+d))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(v+x)*E,s[9]=(m-y)*E,s[10]=(1-(f+g))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ws.set(s[0],s[1],s[2]).length(),o=ws.set(s[4],s[5],s[6]).length(),a=ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Wn.copy(this);let l=1/r,h=1/o,u=1/a;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,e.setFromRotationMatrix(Wn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=vi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,v;if(a===vi)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Eo)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=vi){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,p=(n+s)*h,v,g;if(a===vi)v=(o+r)*u,g=-2*u;else if(a===Eo)v=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=g,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ws=new W,Wn=new Me,td=new W(0,0,0),ed=new W(1,1,1),Ci=new W,jr=new W,An=new W,Kl=new Me,Jl=new vn,qs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jl.setFromEuler(this),this.setFromQuaternion(Jl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qs.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nd=0,jl=new W,Es=new vn,pi=new Me,Qr=new W,hr=new W,id=new W,sd=new vn,Ql=new W(1,0,0),th=new W(0,1,0),eh=new W(0,0,1),rd={type:"added"},od={type:"removed"},yn=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new qs,n=new vn,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new de}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(Ql,t)}rotateY(t){return this.rotateOnAxis(th,t)}rotateZ(t){return this.rotateOnAxis(eh,t)}translateOnAxis(t,e){return jl.copy(t).applyQuaternion(this.quaternion),this.position.add(jl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ql,t)}translateY(t){return this.translateOnAxis(th,t)}translateZ(t){return this.translateOnAxis(eh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qr.copy(t):Qr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(hr,Qr,this.up):pi.lookAt(Qr,hr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(pi),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(rd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(od)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,t,id),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,sd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};yn.DEFAULT_UP=new W(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new W,mi=new W,Ia=new W,gi=new W,Ts=new W,As=new W,nh=new W,Da=new W,Na=new W,Ua=new W,to=!1,zs=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xn.subVectors(s,e),mi.subVectors(n,e),Ia.subVectors(t,e);let o=Xn.dot(Xn),a=Xn.dot(mi),c=Xn.dot(Ia),l=mi.dot(mi),h=mi.dot(Ia),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-a*h)*f,v=(o*h-a*c)*f;return r.set(1-p-v,v,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getUV(t,e,n,s,r,o,a,c){return to===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),to=!0),this.getInterpolation(t,e,n,s,r,o,a,c)}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gi.x),c.addScaledVector(o,gi.y),c.addScaledVector(a,gi.z),c)}static isFrontFacing(t,e,n,s){return Xn.subVectors(n,e),mi.subVectors(t,e),Xn.cross(mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Xn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return to===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),to=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ts.subVectors(s,n),As.subVectors(r,n),Da.subVectors(t,n);let c=Ts.dot(Da),l=As.dot(Da);if(c<=0&&l<=0)return e.copy(n);Na.subVectors(t,s);let h=Ts.dot(Na),u=As.dot(Na);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ts,o);Ua.subVectors(t,r);let p=Ts.dot(Ua),v=As.dot(Ua);if(v>=0&&p<=v)return e.copy(r);let g=p*l-c*v;if(g<=0&&l>=0&&v<=0)return a=l/(l-v),e.copy(n).addScaledVector(As,a);let m=h*v-p*u;if(m<=0&&u-h>=0&&p-v>=0)return nh.subVectors(r,s),a=(u-h)/(u-h+(p-v)),e.copy(s).addScaledVector(nh,a);let d=1/(m+g+f);return o=g*d,a=f*d,e.copy(n).addScaledVector(Ts,o).addScaledVector(As,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},eo={h:0,s:0,l:0};function Oa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=Oc(t,1),e=Qe(e,0,1),n=Qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Oa(o,r,t+1/3),this.g=Oa(o,r,t),this.b=Oa(o,r,t-1/3)}return _e.toWorkingColorSpace(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=Qh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}copyLinearToSRGB(t){return this.r=wa(t.r),this.g=wa(t.g),this.b=wa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return _e.fromWorkingColorSpace(on.copy(this),t),Math.round(Qe(on.r*255,0,255))*65536+Math.round(Qe(on.g*255,0,255))*256+Math.round(Qe(on.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.fromWorkingColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=en){_e.fromWorkingColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(eo);let n=mr(Pi.h,eo.h,e),s=mr(Pi.s,eo.s,e),r=mr(Pi.l,eo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new $t;$t.NAMES=Qh;var ad=0,Ui=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=ks,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ts,this.blendDst=es,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ts&&(n.blendSrc=this.blendSrc),this.blendDst!==es&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ys=class extends Ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ye=new W,no=new Yt,Be=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)no.fromBufferAttribute(this,e),no.applyMatrix3(t),this.setXY(e,no.x,no.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Os(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Os(e,this.array)),e}setX(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Os(e,this.array)),e}setY(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Os(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Os(e,this.array)),e}setW(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array),s=pn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array),s=pn(s,this.array),r=pn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Gl&&(t.usage=this.usage),t}};var Lo=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Io=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ge=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}};var cd=0,Bn=new Me,za=new yn,Rs=new W,Rn=new Zn,ur=new Zn,je=new W,cn=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jh(t)?Io:Lo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return za.lookAt(t),za.updateMatrix(),this.applyMatrix4(za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ge(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ur.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(Rn.min,ur.min),Rn.expandByPoint(je),je.addVectors(Rn.max,ur.max),Rn.expandByPoint(je)):(Rn.expandByPoint(ur.min),Rn.expandByPoint(ur.max))}Rn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)je.fromBufferAttribute(a,l),c&&(Rs.fromBufferAttribute(t,l),je.add(Rs)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let T=0;T<a;T++)l[T]=new W,h[T]=new W;let u=new W,f=new W,p=new W,v=new Yt,g=new Yt,m=new Yt,d=new W,y=new W;function x(T,z,X){u.fromArray(s,T*3),f.fromArray(s,z*3),p.fromArray(s,X*3),v.fromArray(o,T*2),g.fromArray(o,z*2),m.fromArray(o,X*2),f.sub(u),p.sub(u),g.sub(v),m.sub(v);let B=1/(g.x*m.y-m.x*g.y);isFinite(B)&&(d.copy(f).multiplyScalar(m.y).addScaledVector(p,-g.y).multiplyScalar(B),y.copy(p).multiplyScalar(g.x).addScaledVector(f,-m.x).multiplyScalar(B),l[T].add(d),l[z].add(d),l[X].add(d),h[T].add(y),h[z].add(y),h[X].add(y))}let _=this.groups;_.length===0&&(_=[{start:0,count:n.length}]);for(let T=0,z=_.length;T<z;++T){let X=_[T],B=X.start,N=X.count;for(let K=B,P=B+N;K<P;K+=3)x(n[K+0],n[K+1],n[K+2])}let b=new W,M=new W,E=new W,k=new W;function S(T){E.fromArray(r,T*3),k.copy(E);let z=l[T];b.copy(z),b.sub(E.multiplyScalar(E.dot(z))).normalize(),M.crossVectors(k,z);let B=M.dot(h[T])<0?-1:1;c[T*4]=b.x,c[T*4+1]=b.y,c[T*4+2]=b.z,c[T*4+3]=B}for(let T=0,z=_.length;T<z;++T){let X=_[T],B=X.start,N=X.count;for(let K=B,P=B+N;K<P;K+=3)S(n[K+0]),S(n[K+1]),S(n[K+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new W,r=new W,o=new W,a=new W,c=new W,l=new W,h=new W,u=new W;if(t)for(let f=0,p=t.count;f<p;f+=3){let v=t.getX(f+0),g=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),p=0,v=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?p=c[g]*a.data.stride+a.offset:p=c[g]*h;for(let d=0;d<h;d++)f[v++]=l[p++]}return new Be(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ih=new Me,Yi=new is,io=new si,sh=new W,Cs=new W,Ps=new W,Ls=new W,Fa=new W,so=new W,ro=new Yt,oo=new Yt,ao=new Yt,rh=new W,oh=new W,ah=new W,co=new W,lo=new W,ve=class extends yn{constructor(t=new cn,e=new Ys){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){so.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Fa.fromBufferAttribute(u,t),o?so.addScaledVector(Fa,h):so.addScaledVector(Fa.sub(e),h))}e.add(so)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(io.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(io,sh)===null||Yi.origin.distanceToSquared(sh)>(t.far-t.near)**2))&&(ih.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(ih),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,g=f.length;v<g;v++){let m=f[v],d=o[m.materialIndex],y=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,b=x;_<b;_+=3){let M=a.getX(_),E=a.getX(_+1),k=a.getX(_+2);s=ho(this,d,t,n,l,h,u,M,E,k),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=v,d=g;m<d;m+=3){let y=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);s=ho(this,o,t,n,l,h,u,y,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,g=f.length;v<g;v++){let m=f[v],d=o[m.materialIndex],y=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,b=x;_<b;_+=3){let M=_,E=_+1,k=_+2;s=ho(this,d,t,n,l,h,u,M,E,k),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let m=v,d=g;m<d;m+=3){let y=m,x=m+1,_=m+2;s=ho(this,o,t,n,l,h,u,y,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ld(i,t,e,n,s,r,o,a){let c;if(t.side===an?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ni,a),c===null)return null;lo.copy(a),lo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(lo);return l<e.near||l>e.far?null:{distance:l,point:lo.clone(),object:i}}function ho(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Cs),i.getVertexPosition(c,Ps),i.getVertexPosition(l,Ls);let h=ld(i,t,e,n,Cs,Ps,Ls,co);if(h){s&&(ro.fromBufferAttribute(s,a),oo.fromBufferAttribute(s,c),ao.fromBufferAttribute(s,l),h.uv=zs.getInterpolation(co,Cs,Ps,Ls,ro,oo,ao,new Yt)),r&&(ro.fromBufferAttribute(r,a),oo.fromBufferAttribute(r,c),ao.fromBufferAttribute(r,l),h.uv1=zs.getInterpolation(co,Cs,Ps,Ls,ro,oo,ao,new Yt),h.uv2=h.uv1),o&&(rh.fromBufferAttribute(o,a),oh.fromBufferAttribute(o,c),ah.fromBufferAttribute(o,l),h.normal=zs.getInterpolation(co,Cs,Ps,Ls,rh,oh,ah,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new W,materialIndex:0};zs.getNormal(Cs,Ps,Ls,u.normal),h.face=u}return h}var br=class i extends cn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,p=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(u,2));function v(g,m,d,y,x,_,b,M,E,k,S){let T=_/E,z=b/k,X=_/2,B=b/2,N=M/2,K=E+1,P=k+1,Z=0,Y=0,q=new W;for(let st=0;st<P;st++){let ut=st*z-B;for(let ft=0;ft<K;ft++){let J=ft*T-X;q[g]=J*y,q[m]=ut*x,q[d]=N,l.push(q.x,q.y,q.z),q[g]=0,q[m]=0,q[d]=M>0?1:-1,h.push(q.x,q.y,q.z),u.push(ft/E),u.push(1-st/k),Z+=1}}for(let st=0;st<k;st++)for(let ut=0;ut<E;ut++){let ft=f+ut+K*st,J=f+ut+K*(st+1),gt=f+(ut+1)+K*(st+1),wt=f+(ut+1)+K*st;c.push(ft,J,wt),c.push(J,gt,wt),Y+=6}a.addGroup(p,Y,S),p+=Y,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function $s(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=$s(i[e]);for(let s in n)t[s]=n[s]}return t}function hd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function tu(i){return i.getRenderTarget()===null?i.outputColorSpace:_e.workingColorSpace}var ud={clone:$s,merge:mn},fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends Ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fd,this.fragmentShader=dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=hd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Zs=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_n=class extends Zs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Is=-90,Ds=1,sc=class extends yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(Is,Ds,t,e);s.layers=this.layers,this.add(s);let r=new _n(Is,Ds,t,e);r.layers=this.layers,this.add(r);let o=new _n(Is,Ds,t,e);o.layers=this.layers,this.add(o);let a=new _n(Is,Ds,t,e);a.layers=this.layers,this.add(a);let c=new _n(Is,Ds,t,e);c.layers=this.layers,this.add(c);let l=new _n(Is,Ds,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Do=class extends Hn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Gs,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rc=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(gr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Qi?en:kn),this.texture=new Do(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new br(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Ii});r.uniforms.tEquirect.value=e;let o=new ve(s,r),a=e.minFilter;return e.minFilter===_r&&(e.minFilter=xn),new sc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ba=new W,pd=new W,md=new de,Cn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ba.subVectors(n,e).cross(pd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ba),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||md.getNormalMatrix(t),s=this.coplanarPoint(Ba).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$i=new si,uo=new W,Mr=class{constructor(t=new Cn,e=new Cn,n=new Cn,s=new Cn,r=new Cn,o=new Cn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],p=s[8],v=s[9],g=s[10],m=s[11],d=s[12],y=s[13],x=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,m-p,_-d).normalize(),n[1].setComponents(c+r,f+l,m+p,_+d).normalize(),n[2].setComponents(c+o,f+h,m+v,_+y).normalize(),n[3].setComponents(c-o,f-h,m-v,_-y).normalize(),n[4].setComponents(c-a,f-u,m-g,_-x).normalize(),e===vi)n[5].setComponents(c+a,f+u,m+g,_+x).normalize();else if(e===Eo)n[5].setComponents(a,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){return $i.center.set(0,0,0),$i.radius=.7071067811865476,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(uo.x=s.normal.x>0?t.max.x:t.min.x,uo.y=s.normal.y>0?t.max.y:t.min.y,uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function eu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gd(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,f=l.usage,p=u.byteLength,v=i.createBuffer();i.bindBuffer(h,v),i.bufferData(h,u,f),l.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)g=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:v,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function r(l,h,u){let f=h.array,p=h._updateRange,v=h.updateRanges;if(i.bindBuffer(u,l),p.count===-1&&v.length===0&&i.bufferSubData(u,0,f),v.length!==0){for(let g=0,m=v.length;g<m;g++){let d=v[g];e?i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}p.count!==-1&&(e?i.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):i.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var ri=class i extends cn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,p=[],v=[],g=[],m=[];for(let d=0;d<h;d++){let y=d*f-o;for(let x=0;x<l;x++){let _=x*u-r;v.push(_,-y,0),g.push(0,0,1),m.push(x/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<a;y++){let x=y+l*d,_=y+l*(d+1),b=y+1+l*(d+1),M=y+1+l*d;p.push(x,_,M),p.push(_,b,M)}this.setIndex(p),this.setAttribute("position",new Ge(v,3)),this.setAttribute("normal",new Ge(g,3)),this.setAttribute("uv",new Ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_d=`#ifdef USE_ALPHAHASH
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
#endif`,vd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Md=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sd=`#ifdef USE_AOMAP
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
#endif`,wd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ed=`#ifdef USE_BATCHING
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
#endif`,Td=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Ad=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pd=`#ifdef USE_IRIDESCENCE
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
#endif`,Ld=`#ifdef USE_BUMPMAP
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
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,kd=`#define PI 3.141592653589793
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
} // validated`,Hd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vd=`vec3 transformedNormal = objectNormal;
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
#endif`,Gd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yd="gl_FragColor = linearToOutputTexel( gl_FragColor );",$d=`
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
}`,Zd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,np=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sp=`#ifdef USE_GRADIENTMAP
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
}`,rp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lp=`uniform bool receiveShadow;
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
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mp=`PhysicalMaterial material;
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
#endif`,gp=`struct PhysicalMaterial {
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
}`,xp=`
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
#endif`,_p=`#if defined( RE_IndirectDiffuse )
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
#endif`,vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Sp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ap=`#if defined( USE_POINTS_UV )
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
#endif`,Rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lp=`#ifdef USE_MORPHNORMALS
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
#endif`,Ip=`#ifdef USE_MORPHTARGETS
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
#endif`,Dp=`#ifdef USE_MORPHTARGETS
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
#endif`,Np=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bp=`#ifdef USE_NORMALMAP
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
#endif`,kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,em=`float getShadowMask() {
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
}`,nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,im=`#ifdef USE_SKINNING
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
#endif`,sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hm=`#ifdef USE_TRANSMISSION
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
#endif`,um=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xm=`uniform sampler2D t2D;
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`#include <common>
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
}`,Sm=`#if DEPTH_PACKING == 3200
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
}`,wm=`#define DISTANCE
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
}`,Em=`#define DISTANCE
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Am=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`uniform float scale;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Im=`#define LAMBERT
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
}`,Dm=`#define LAMBERT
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
}`,Nm=`#define MATCAP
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
}`,Um=`#define MATCAP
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
}`,Om=`#define NORMAL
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
}`,zm=`#define NORMAL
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
}`,Fm=`#define PHONG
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
}`,Bm=`#define PHONG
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
}`,km=`#define STANDARD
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
}`,Hm=`#define STANDARD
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
}`,Vm=`#define TOON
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
}`,Gm=`#define TOON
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
}`,Wm=`uniform float size;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,Ym=`uniform vec3 color;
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
}`,$m=`uniform float rotation;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:xd,alphahash_pars_fragment:_d,alphamap_fragment:vd,alphamap_pars_fragment:yd,alphatest_fragment:bd,alphatest_pars_fragment:Md,aomap_fragment:Sd,aomap_pars_fragment:wd,batching_pars_vertex:Ed,batching_vertex:Td,begin_vertex:Ad,beginnormal_vertex:Rd,bsdfs:Cd,iridescence_fragment:Pd,bumpmap_pars_fragment:Ld,clipping_planes_fragment:Id,clipping_planes_pars_fragment:Dd,clipping_planes_pars_vertex:Nd,clipping_planes_vertex:Ud,color_fragment:Od,color_pars_fragment:zd,color_pars_vertex:Fd,color_vertex:Bd,common:kd,cube_uv_reflection_fragment:Hd,defaultnormal_vertex:Vd,displacementmap_pars_vertex:Gd,displacementmap_vertex:Wd,emissivemap_fragment:Xd,emissivemap_pars_fragment:qd,colorspace_fragment:Yd,colorspace_pars_fragment:$d,envmap_fragment:Zd,envmap_common_pars_fragment:Kd,envmap_pars_fragment:Jd,envmap_pars_vertex:jd,envmap_physical_pars_fragment:hp,envmap_vertex:Qd,fog_vertex:tp,fog_pars_vertex:ep,fog_fragment:np,fog_pars_fragment:ip,gradientmap_pars_fragment:sp,lightmap_fragment:rp,lightmap_pars_fragment:op,lights_lambert_fragment:ap,lights_lambert_pars_fragment:cp,lights_pars_begin:lp,lights_toon_fragment:up,lights_toon_pars_fragment:fp,lights_phong_fragment:dp,lights_phong_pars_fragment:pp,lights_physical_fragment:mp,lights_physical_pars_fragment:gp,lights_fragment_begin:xp,lights_fragment_maps:_p,lights_fragment_end:vp,logdepthbuf_fragment:yp,logdepthbuf_pars_fragment:bp,logdepthbuf_pars_vertex:Mp,logdepthbuf_vertex:Sp,map_fragment:wp,map_pars_fragment:Ep,map_particle_fragment:Tp,map_particle_pars_fragment:Ap,metalnessmap_fragment:Rp,metalnessmap_pars_fragment:Cp,morphcolor_vertex:Pp,morphnormal_vertex:Lp,morphtarget_pars_vertex:Ip,morphtarget_vertex:Dp,normal_fragment_begin:Np,normal_fragment_maps:Up,normal_pars_fragment:Op,normal_pars_vertex:zp,normal_vertex:Fp,normalmap_pars_fragment:Bp,clearcoat_normal_fragment_begin:kp,clearcoat_normal_fragment_maps:Hp,clearcoat_pars_fragment:Vp,iridescence_pars_fragment:Gp,opaque_fragment:Wp,packing:Xp,premultiplied_alpha_fragment:qp,project_vertex:Yp,dithering_fragment:$p,dithering_pars_fragment:Zp,roughnessmap_fragment:Kp,roughnessmap_pars_fragment:Jp,shadowmap_pars_fragment:jp,shadowmap_pars_vertex:Qp,shadowmap_vertex:tm,shadowmask_pars_fragment:em,skinbase_vertex:nm,skinning_pars_vertex:im,skinning_vertex:sm,skinnormal_vertex:rm,specularmap_fragment:om,specularmap_pars_fragment:am,tonemapping_fragment:cm,tonemapping_pars_fragment:lm,transmission_fragment:hm,transmission_pars_fragment:um,uv_pars_fragment:fm,uv_pars_vertex:dm,uv_vertex:pm,worldpos_vertex:mm,background_vert:gm,background_frag:xm,backgroundCube_vert:_m,backgroundCube_frag:vm,cube_vert:ym,cube_frag:bm,depth_vert:Mm,depth_frag:Sm,distanceRGBA_vert:wm,distanceRGBA_frag:Em,equirect_vert:Tm,equirect_frag:Am,linedashed_vert:Rm,linedashed_frag:Cm,meshbasic_vert:Pm,meshbasic_frag:Lm,meshlambert_vert:Im,meshlambert_frag:Dm,meshmatcap_vert:Nm,meshmatcap_frag:Um,meshnormal_vert:Om,meshnormal_frag:zm,meshphong_vert:Fm,meshphong_frag:Bm,meshphysical_vert:km,meshphysical_frag:Hm,meshtoon_vert:Vm,meshtoon_frag:Gm,points_vert:Wm,points_frag:Xm,shadow_vert:qm,shadow_frag:Ym,sprite_vert:$m,sprite_frag:Zm},Rt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},ti={basic:{uniforms:mn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:mn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new $t(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:mn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:mn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:mn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new $t(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:mn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:mn([Rt.points,Rt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:mn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:mn([Rt.common,Rt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:mn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:mn([Rt.sprite,Rt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:mn([Rt.common,Rt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:mn([Rt.lights,Rt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};ti.physical={uniforms:mn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var fo={r:0,b:0,g:0};function Km(i,t,e,n,s,r,o){let a=new $t(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function v(m,d){let y=!1,x=d.isScene===!0?d.background:null;x&&x.isTexture&&(x=(d.backgroundBlurriness>0?e:t).get(x)),x===null?g(a,c):x&&x.isColor&&(g(x,1),y=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Go)?(h===void 0&&(h=new ve(new br(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:$s(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=_e.getTransfer(x.colorSpace)!==Ce,(u!==x||f!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,p=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ve(new ri(2,2),new Ne({name:"BackgroundMaterial",uniforms:$s(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=_e.getTransfer(x.colorSpace)!==Ce,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,d){m.getRGB(fo,tu(i)),n.buffers.color.setClear(fo.r,fo.g,fo.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(m,d=1){a.set(m),c=d,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,g(a,c)},render:v}}function Jm(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function u(N,K,P,Z,Y){let q=!1;if(o){let st=g(Z,P,K);l!==st&&(l=st,p(l.object)),q=d(N,Z,P,Y),q&&y(N,Z,P,Y)}else{let st=K.wireframe===!0;(l.geometry!==Z.id||l.program!==P.id||l.wireframe!==st)&&(l.geometry=Z.id,l.program=P.id,l.wireframe=st,q=!0)}Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(q||h)&&(h=!1,k(N,K,P,Z),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(N){return n.isWebGL2?i.bindVertexArray(N):r.bindVertexArrayOES(N)}function v(N){return n.isWebGL2?i.deleteVertexArray(N):r.deleteVertexArrayOES(N)}function g(N,K,P){let Z=P.wireframe===!0,Y=a[N.id];Y===void 0&&(Y={},a[N.id]=Y);let q=Y[K.id];q===void 0&&(q={},Y[K.id]=q);let st=q[Z];return st===void 0&&(st=m(f()),q[Z]=st),st}function m(N){let K=[],P=[],Z=[];for(let Y=0;Y<s;Y++)K[Y]=0,P[Y]=0,Z[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:P,attributeDivisors:Z,object:N,attributes:{},index:null}}function d(N,K,P,Z){let Y=l.attributes,q=K.attributes,st=0,ut=P.getAttributes();for(let ft in ut)if(ut[ft].location>=0){let gt=Y[ft],wt=q[ft];if(wt===void 0&&(ft==="instanceMatrix"&&N.instanceMatrix&&(wt=N.instanceMatrix),ft==="instanceColor"&&N.instanceColor&&(wt=N.instanceColor)),gt===void 0||gt.attribute!==wt||wt&&gt.data!==wt.data)return!0;st++}return l.attributesNum!==st||l.index!==Z}function y(N,K,P,Z){let Y={},q=K.attributes,st=0,ut=P.getAttributes();for(let ft in ut)if(ut[ft].location>=0){let gt=q[ft];gt===void 0&&(ft==="instanceMatrix"&&N.instanceMatrix&&(gt=N.instanceMatrix),ft==="instanceColor"&&N.instanceColor&&(gt=N.instanceColor));let wt={};wt.attribute=gt,gt&&gt.data&&(wt.data=gt.data),Y[ft]=wt,st++}l.attributes=Y,l.attributesNum=st,l.index=Z}function x(){let N=l.newAttributes;for(let K=0,P=N.length;K<P;K++)N[K]=0}function _(N){b(N,0)}function b(N,K){let P=l.newAttributes,Z=l.enabledAttributes,Y=l.attributeDivisors;P[N]=1,Z[N]===0&&(i.enableVertexAttribArray(N),Z[N]=1),Y[N]!==K&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](N,K),Y[N]=K)}function M(){let N=l.newAttributes,K=l.enabledAttributes;for(let P=0,Z=K.length;P<Z;P++)K[P]!==N[P]&&(i.disableVertexAttribArray(P),K[P]=0)}function E(N,K,P,Z,Y,q,st){st===!0?i.vertexAttribIPointer(N,K,P,Y,q):i.vertexAttribPointer(N,K,P,Z,Y,q)}function k(N,K,P,Z){if(n.isWebGL2===!1&&(N.isInstancedMesh||Z.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let Y=Z.attributes,q=P.getAttributes(),st=K.defaultAttributeValues;for(let ut in q){let ft=q[ut];if(ft.location>=0){let J=Y[ut];if(J===void 0&&(ut==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),ut==="instanceColor"&&N.instanceColor&&(J=N.instanceColor)),J!==void 0){let gt=J.normalized,wt=J.itemSize,Lt=e.get(J);if(Lt===void 0)continue;let It=Lt.buffer,Wt=Lt.type,Zt=Lt.bytesPerElement,Vt=n.isWebGL2===!0&&(Wt===i.INT||Wt===i.UNSIGNED_INT||J.gpuType===Hh);if(J.isInterleavedBufferAttribute){let he=J.data,nt=he.stride,Et=J.offset;if(he.isInstancedInterleavedBuffer){for(let Dt=0;Dt<ft.locationSize;Dt++)b(ft.location+Dt,he.meshPerAttribute);N.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Dt=0;Dt<ft.locationSize;Dt++)_(ft.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,It);for(let Dt=0;Dt<ft.locationSize;Dt++)E(ft.location+Dt,wt/ft.locationSize,Wt,gt,nt*Zt,(Et+wt/ft.locationSize*Dt)*Zt,Vt)}else{if(J.isInstancedBufferAttribute){for(let he=0;he<ft.locationSize;he++)b(ft.location+he,J.meshPerAttribute);N.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let he=0;he<ft.locationSize;he++)_(ft.location+he);i.bindBuffer(i.ARRAY_BUFFER,It);for(let he=0;he<ft.locationSize;he++)E(ft.location+he,wt/ft.locationSize,Wt,gt,wt*Zt,wt/ft.locationSize*he*Zt,Vt)}}else if(st!==void 0){let gt=st[ut];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(ft.location,gt);break;case 3:i.vertexAttrib3fv(ft.location,gt);break;case 4:i.vertexAttrib4fv(ft.location,gt);break;default:i.vertexAttrib1fv(ft.location,gt)}}}}M()}function S(){X();for(let N in a){let K=a[N];for(let P in K){let Z=K[P];for(let Y in Z)v(Z[Y].object),delete Z[Y];delete K[P]}delete a[N]}}function T(N){if(a[N.id]===void 0)return;let K=a[N.id];for(let P in K){let Z=K[P];for(let Y in Z)v(Z[Y].object),delete Z[Y];delete K[P]}delete a[N.id]}function z(N){for(let K in a){let P=a[K];if(P[N.id]===void 0)continue;let Z=P[N.id];for(let Y in Z)v(Z[Y].object),delete Z[Y];delete P[N.id]}}function X(){B(),h=!0,l!==c&&(l=c,p(l.object))}function B(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:X,resetDefaultState:B,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:z,initAttributes:x,enableAttribute:_,disableUnusedAttributes:M}}function jm(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,f){if(f===0)return;let p,v;if(s)p=i,v="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),v="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[v](r,h,u,f),e.update(u,r,f)}function l(h,u,f){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<f;v++)this.render(h[v],u[v]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g];e.update(v,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Qm(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,_=o||t.has("OES_texture_float"),b=x&&_,M=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:_,floatVertexTextures:b,maxSamples:M}}function t0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Cn,a=new de,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let v=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||v===null||v.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,x=y*4,_=d.clippingState||null;c.value=_,_=h(v,f,x,p);for(let b=0;b!==x;++b)_[b]=e[b];d.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,v){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=c.value,v!==!0||m===null){let d=p+g*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let x=0,_=p;x!==g;++x,_+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function e0(i){let t=new WeakMap;function e(o,a){return a===Ka?o.mapping=Gs:a===Ja&&(o.mapping=Ws),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ka||a===Ja)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new rc(c.height/2);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var No=class extends Zs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fs=4,ch=[.125,.215,.35,.446,.526,.582],Ki=20,ka=new No,lh=new $t,Ha=null,Va=0,Ga=0,Zi=(1+Math.sqrt(5))/2,Ns=1/Zi,hh=[new W(1,1,1),new W(-1,1,1),new W(1,1,-1),new W(-1,1,-1),new W(0,Zi,Ns),new W(0,Zi,-Ns),new W(Ns,0,Zi),new W(-Ns,0,Zi),new W(Zi,Ns,0),new W(-Zi,Ns,0)],Ks=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ha=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ha,Va,Ga),t.scissorTest=!1,po(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gs||t.mapping===Ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ha=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:ns,format:Yn,colorSpace:$n,depthBuffer:!1},s=uh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=n0(r)),this._blurMaterial=i0(r,t,e)}return s}_compileMaterial(t){let e=new ve(this._lodPlanes[0],t);this._renderer.compile(e,ka)}_sceneToCubeUV(t,e,n,s){let a=new _n(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(lh),h.toneMapping=Di,h.autoClear=!1;let p=new Ys({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),v=new ve(new br,p),g=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,g=!0):(p.color.copy(lh),g=!0);for(let d=0;d<6;d++){let y=d%3;y===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):y===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let x=this._cubeSize;po(s,y*x,d>2?x:0,x,x),h.setRenderTarget(s),g&&h.render(v,a),h.render(t,a)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Gs||t.mapping===Ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ve(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;po(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ka)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=hh[(s-1)%hh.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ve(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ki-1),g=r/v,m=isFinite(r)?1+Math.floor(h*g):Ki;m>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ki}`);let d=[],y=0;for(let E=0;E<Ki;++E){let k=E/g,S=Math.exp(-k*k/2);d.push(S),E===0?y+=S:E<m&&(y+=2*S)}for(let E=0;E<d.length;E++)d[E]=d[E]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=v,f.mipInt.value=x-n;let _=this._sizeLods[s],b=3*_*(s>x-Fs?s-x+Fs:0),M=4*(this._cubeSize-_);po(e,b,M,3*_,2*_),c.setRenderTarget(e),c.render(u,ka)}};function n0(i){let t=[],e=[],n=[],s=i,r=i-Fs+1+ch.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Fs?c=ch[o-i+Fs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,v=6,g=3,m=2,d=1,y=new Float32Array(g*v*p),x=new Float32Array(m*v*p),_=new Float32Array(d*v*p);for(let M=0;M<p;M++){let E=M%3*2/3-1,k=M>2?0:-1,S=[E,k,0,E+2/3,k,0,E+2/3,k+1,0,E,k,0,E+2/3,k+1,0,E,k+1,0];y.set(S,g*v*M),x.set(f,m*v*M);let T=[M,M,M,M,M,M];_.set(T,d*v*M)}let b=new cn;b.setAttribute("position",new Be(y,g)),b.setAttribute("uv",new Be(x,m)),b.setAttribute("faceIndex",new Be(_,d)),t.push(b),s>Fs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function uh(i,t,e){let n=new Sn(i,t,e);return n.texture.mapping=Go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function po(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function i0(i,t,e){let n=new Float32Array(Ki),s=new W(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zc(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function fh(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zc(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function dh(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function zc(){return`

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
	`}function s0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ka||c===Ja,h=c===Gs||c===Ws;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Ks(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Ks(i));let f=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function r0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function o0(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let v in f.attributes)t.remove(f.attributes[v]);for(let v in f.morphAttributes){let g=f.morphAttributes[v];for(let m=0,d=g.length;m<d;m++)t.remove(g[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let v in f)t.update(f[v],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let v in p){let g=p[v];for(let m=0,d=g.length;m<d;m++)t.update(g[m],i.ARRAY_BUFFER)}}function l(u){let f=[],p=u.index,v=u.attributes.position,g=0;if(p!==null){let y=p.array;g=p.version;for(let x=0,_=y.length;x<_;x+=3){let b=y[x+0],M=y[x+1],E=y[x+2];f.push(b,M,M,E,E,b)}}else if(v!==void 0){let y=v.array;g=v.version;for(let x=0,_=y.length/3-1;x<_;x+=3){let b=x+0,M=x+1,E=x+2;f.push(b,M,M,E,E,b)}}else return;let m=new(jh(f)?Io:Lo)(f,1);m.version=g;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function a0(i,t,e,n){let s=n.isWebGL2,r;function o(p){r=p}let a,c;function l(p){a=p.type,c=p.bytesPerElement}function h(p,v){i.drawElements(r,v,a,p*c),e.update(v,r,1)}function u(p,v,g){if(g===0)return;let m,d;if(s)m=i,d="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](r,v,a,p*c,g),e.update(v,r,g)}function f(p,v,g){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<g;d++)this.render(p[d]/c,v[d]);else{m.multiDrawElementsWEBGL(r,v,0,a,p,0,g);let d=0;for(let y=0;y<g;y++)d+=v[y];e.update(d,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function c0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function l0(i,t){return i[0]-t[0]}function h0(i,t){return Math.abs(t[1])-Math.abs(i[1])}function u0(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new Ve,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let f=l.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=p!==void 0?p.length:0,g=r.get(h);if(g===void 0||g.count!==v){let N=function(){X.dispose(),r.delete(h),h.removeEventListener("dispose",N)};g!==void 0&&g.texture.dispose();let y=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,_=h.morphAttributes.color!==void 0,b=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],k=0;y===!0&&(k=1),x===!0&&(k=2),_===!0&&(k=3);let S=h.attributes.position.count*k,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let z=new Float32Array(S*T*4*v),X=new Po(z,S,T,v);X.type=Li,X.needsUpdate=!0;let B=k*4;for(let K=0;K<v;K++){let P=b[K],Z=M[K],Y=E[K],q=S*T*4*K;for(let st=0;st<P.count;st++){let ut=st*B;y===!0&&(o.fromBufferAttribute(P,st),z[q+ut+0]=o.x,z[q+ut+1]=o.y,z[q+ut+2]=o.z,z[q+ut+3]=0),x===!0&&(o.fromBufferAttribute(Z,st),z[q+ut+4]=o.x,z[q+ut+5]=o.y,z[q+ut+6]=o.z,z[q+ut+7]=0),_===!0&&(o.fromBufferAttribute(Y,st),z[q+ut+8]=o.x,z[q+ut+9]=o.y,z[q+ut+10]=o.z,z[q+ut+11]=Y.itemSize===4?o.w:1)}}g={count:v,texture:X,size:new Yt(S,T)},r.set(h,g),h.addEventListener("dispose",N)}let m=0;for(let y=0;y<f.length;y++)m+=f[y];let d=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",d),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}else{let p=f===void 0?0:f.length,v=n[h.id];if(v===void 0||v.length!==p){v=[];for(let x=0;x<p;x++)v[x]=[x,0];n[h.id]=v}for(let x=0;x<p;x++){let _=v[x];_[0]=x,_[1]=f[x]}v.sort(h0);for(let x=0;x<8;x++)x<p&&v[x][1]?(a[x][0]=v[x][0],a[x][1]=v[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(l0);let g=h.morphAttributes.position,m=h.morphAttributes.normal,d=0;for(let x=0;x<8;x++){let _=a[x],b=_[0],M=_[1];b!==Number.MAX_SAFE_INTEGER&&M?(g&&h.getAttribute("morphTarget"+x)!==g[b]&&h.setAttribute("morphTarget"+x,g[b]),m&&h.getAttribute("morphNormal"+x)!==m[b]&&h.setAttribute("morphNormal"+x,m[b]),s[x]=M,d+=M):(g&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let y=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(i,"morphTargetBaseInfluence",y),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function f0(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Js=class extends Hn{constructor(t,e,n,s,r,o,a,c,l,h){if(h=h!==void 0?h:ji,h!==ji&&h!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ji&&(n=ei),n===void 0&&h===Xs&&(n=Ji),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:gn,this.minFilter=c!==void 0?c:gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},nu=new Hn,iu=new Js(1,1);iu.compareFunction=Kh;var su=new Po,ru=new ic,ou=new Do,ph=[],mh=[],gh=new Float32Array(16),xh=new Float32Array(9),_h=new Float32Array(4);function er(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ph[s];if(r===void 0&&(r=new Float32Array(s),ph[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xo(i,t){let e=mh[t];e===void 0&&(e=new Int32Array(t),mh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function d0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function p0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function m0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function g0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function x0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,n))return;_h.set(n),i.uniformMatrix2fv(this.addr,!1,_h),Ke(e,n)}}function _0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,n))return;xh.set(n),i.uniformMatrix3fv(this.addr,!1,xh),Ke(e,n)}}function v0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,n))return;gh.set(n),i.uniformMatrix4fv(this.addr,!1,gh),Ke(e,n)}}function y0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function b0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function M0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function S0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function w0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function E0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function T0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function A0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function R0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?iu:nu;e.setTexture2D(t||r,s)}function C0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ru,s)}function P0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ou,s)}function L0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||su,s)}function I0(i){switch(i){case 5126:return d0;case 35664:return p0;case 35665:return m0;case 35666:return g0;case 35674:return x0;case 35675:return _0;case 35676:return v0;case 5124:case 35670:return y0;case 35667:case 35671:return b0;case 35668:case 35672:return M0;case 35669:case 35673:return S0;case 5125:return w0;case 36294:return E0;case 36295:return T0;case 36296:return A0;case 35678:case 36198:case 36298:case 36306:case 35682:return R0;case 35679:case 36299:case 36307:return C0;case 35680:case 36300:case 36308:case 36293:return P0;case 36289:case 36303:case 36311:case 36292:return L0}}function D0(i,t){i.uniform1fv(this.addr,t)}function N0(i,t){let e=er(t,this.size,2);i.uniform2fv(this.addr,e)}function U0(i,t){let e=er(t,this.size,3);i.uniform3fv(this.addr,e)}function O0(i,t){let e=er(t,this.size,4);i.uniform4fv(this.addr,e)}function z0(i,t){let e=er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function F0(i,t){let e=er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function B0(i,t){let e=er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function k0(i,t){i.uniform1iv(this.addr,t)}function H0(i,t){i.uniform2iv(this.addr,t)}function V0(i,t){i.uniform3iv(this.addr,t)}function G0(i,t){i.uniform4iv(this.addr,t)}function W0(i,t){i.uniform1uiv(this.addr,t)}function X0(i,t){i.uniform2uiv(this.addr,t)}function q0(i,t){i.uniform3uiv(this.addr,t)}function Y0(i,t){i.uniform4uiv(this.addr,t)}function $0(i,t,e){let n=this.cache,s=t.length,r=Xo(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||nu,r[o])}function Z0(i,t,e){let n=this.cache,s=t.length,r=Xo(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ru,r[o])}function K0(i,t,e){let n=this.cache,s=t.length,r=Xo(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ou,r[o])}function J0(i,t,e){let n=this.cache,s=t.length,r=Xo(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||su,r[o])}function j0(i){switch(i){case 5126:return D0;case 35664:return N0;case 35665:return U0;case 35666:return O0;case 35674:return z0;case 35675:return F0;case 35676:return B0;case 5124:case 35670:return k0;case 35667:case 35671:return H0;case 35668:case 35672:return V0;case 35669:case 35673:return G0;case 5125:return W0;case 36294:return X0;case 36295:return q0;case 36296:return Y0;case 35678:case 36198:case 36298:case 36306:case 35682:return $0;case 35679:case 36299:case 36307:return Z0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return J0}}var oc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=I0(e.type)}},ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=j0(e.type)}},cc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Wa=/(\w+)(\])?(\[|\.)?/g;function vh(i,t){i.seq.push(t),i.map[t.id]=t}function Q0(i,t,e){let n=i.name,s=n.length;for(Wa.lastIndex=0;;){let r=Wa.exec(n),o=Wa.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){vh(e,l===void 0?new oc(a,i,t):new ac(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new cc(a),vh(e,u)),e=u}}}var Vs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Q0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function yh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var tg=37297,eg=0;function ng(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function ig(i){let t=_e.getPrimaries(_e.workingColorSpace),e=_e.getPrimaries(i),n;switch(t===e?n="":t===wo&&e===So?n="LinearDisplayP3ToLinearSRGB":t===So&&e===wo&&(n="LinearSRGBToLinearDisplayP3"),i){case $n:case Wo:return[n,"LinearTransferOETF"];case en:case Uc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function bh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ng(i.getShaderSource(t),o)}else return s}function sg(i,t){let e=ig(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function rg(i,t){let e;switch(t){case uf:e="Linear";break;case ff:e="Reinhard";break;case df:e="OptimizedCineon";break;case pf:e="ACESFilmic";break;case gf:e="AgX";break;case mf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function og(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Bs).join(`
`)}function ag(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Bs).join(`
`)}function cg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function lg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Bs(i){return i!==""}function Mh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function lc(i){return i.replace(hg,fg)}var ug=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function fg(i,t){let e=fe[t];if(e===void 0){let n=ug.get(t);if(n!==void 0)e=fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return lc(e)}var dg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wh(i){return i.replace(dg,pg)}function pg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eh(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function mg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xi&&(t="SHADOWMAP_TYPE_VSM"),t}function gg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Gs:case Ws:t="ENVMAP_TYPE_CUBE";break;case Go:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ws&&(t="ENVMAP_MODE_REFRACTION"),t}function _g(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bh:t="ENVMAP_BLENDING_MULTIPLY";break;case lf:t="ENVMAP_BLENDING_MIX";break;case hf:t="ENVMAP_BLENDING_ADD";break}return t}function vg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function yg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=mg(e),l=gg(e),h=xg(e),u=_g(e),f=vg(e),p=e.isWebGL2?"":og(e),v=ag(e),g=cg(r),m=s.createProgram(),d,y,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bs).join(`
`),d.length>0&&(d+=`
`),y=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bs).join(`
`),y.length>0&&(y+=`
`)):(d=[Eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),y=[p,Eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?fe.tonemapping_pars_fragment:"",e.toneMapping!==Di?rg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,sg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bs).join(`
`)),o=lc(o),o=Mh(o,e),o=Sh(o,e),a=lc(a),a=Mh(a,e),a=Sh(a,e),o=wh(o),a=wh(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,d=[v,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let _=x+d+o,b=x+y+a,M=yh(s,s.VERTEX_SHADER,_),E=yh(s,s.FRAGMENT_SHADER,b);s.attachShader(m,M),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function k(X){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(m).trim(),N=s.getShaderInfoLog(M).trim(),K=s.getShaderInfoLog(E).trim(),P=!0,Z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,E);else{let Y=bh(s,M,"vertex"),q=bh(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+B+`
`+Y+`
`+q)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(N===""||K==="")&&(Z=!1);Z&&(X.diagnostics={runnable:P,programLog:B,vertexShader:{log:N,prefix:d},fragmentShader:{log:K,prefix:y}})}s.deleteShader(M),s.deleteShader(E),S=new Vs(s,m),T=lg(s,m)}let S;this.getUniforms=function(){return S===void 0&&k(this),S};let T;this.getAttributes=function(){return T===void 0&&k(this),T};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(m,tg)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=eg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=E,this}var bg=0,hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new uc(t),e.set(t,n)),n}},uc=class{constructor(t){this.id=bg++,this.code=t,this.usedTimes=0}};function Mg(i,t,e,n,s,r,o){let a=new yr,c=new hc,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return S===0?"uv":`uv${S}`}function m(S,T,z,X,B){let N=X.fog,K=B.geometry,P=S.isMeshStandardMaterial?X.environment:null,Z=(S.isMeshStandardMaterial?e:t).get(S.envMap||P),Y=Z&&Z.mapping===Go?Z.image.height:null,q=v[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let st=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ut=st!==void 0?st.length:0,ft=0;K.morphAttributes.position!==void 0&&(ft=1),K.morphAttributes.normal!==void 0&&(ft=2),K.morphAttributes.color!==void 0&&(ft=3);let J,gt,wt,Lt;if(q){let ce=ti[q];J=ce.vertexShader,gt=ce.fragmentShader}else J=S.vertexShader,gt=S.fragmentShader,c.update(S),wt=c.getVertexShaderID(S),Lt=c.getFragmentShaderID(S);let It=i.getRenderTarget(),Wt=B.isInstancedMesh===!0,Zt=B.isBatchedMesh===!0,Vt=!!S.map,he=!!S.matcap,nt=!!Z,Et=!!S.aoMap,Dt=!!S.lightMap,ee=!!S.bumpMap,Ut=!!S.normalMap,Se=!!S.displacementMap,Jt=!!S.emissiveMap,D=!!S.metalnessMap,A=!!S.roughnessMap,rt=S.anisotropy>0,bt=S.clearcoat>0,vt=S.iridescence>0,yt=S.sheen>0,Ct=S.transmission>0,At=rt&&!!S.anisotropyMap,Ot=bt&&!!S.clearcoatMap,R=bt&&!!S.clearcoatNormalMap,F=bt&&!!S.clearcoatRoughnessMap,O=vt&&!!S.iridescenceMap,$=vt&&!!S.iridescenceThicknessMap,w=yt&&!!S.sheenColorMap,V=yt&&!!S.sheenRoughnessMap,G=!!S.specularMap,H=!!S.specularColorMap,Q=!!S.specularIntensityMap,at=Ct&&!!S.transmissionMap,mt=Ct&&!!S.thicknessMap,xt=!!S.gradientMap,it=!!S.alphaMap,I=S.alphaTest>0,j=!!S.alphaHash,tt=!!S.extensions,dt=!!K.attributes.uv1,_t=!!K.attributes.uv2,Tt=!!K.attributes.uv3,zt=Di;return S.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(zt=i.toneMapping),{isWebGL2:h,shaderID:q,shaderType:S.type,shaderName:S.name,vertexShader:J,fragmentShader:gt,defines:S.defines,customVertexShaderID:wt,customFragmentShaderID:Lt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Zt,instancing:Wt,instancingColor:Wt&&B.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:$n,map:Vt,matcap:he,envMap:nt,envMapMode:nt&&Z.mapping,envMapCubeUVHeight:Y,aoMap:Et,lightMap:Dt,bumpMap:ee,normalMap:Ut,displacementMap:f&&Se,emissiveMap:Jt,normalMapObjectSpace:Ut&&S.normalMapType===Af,normalMapTangentSpace:Ut&&S.normalMapType===Zh,metalnessMap:D,roughnessMap:A,anisotropy:rt,anisotropyMap:At,clearcoat:bt,clearcoatMap:Ot,clearcoatNormalMap:R,clearcoatRoughnessMap:F,iridescence:vt,iridescenceMap:O,iridescenceThicknessMap:$,sheen:yt,sheenColorMap:w,sheenRoughnessMap:V,specularMap:G,specularColorMap:H,specularIntensityMap:Q,transmission:Ct,transmissionMap:at,thicknessMap:mt,gradientMap:xt,opaque:S.transparent===!1&&S.blending===ks,alphaMap:it,alphaTest:I,alphaHash:j,combine:S.combine,mapUv:Vt&&g(S.map.channel),aoMapUv:Et&&g(S.aoMap.channel),lightMapUv:Dt&&g(S.lightMap.channel),bumpMapUv:ee&&g(S.bumpMap.channel),normalMapUv:Ut&&g(S.normalMap.channel),displacementMapUv:Se&&g(S.displacementMap.channel),emissiveMapUv:Jt&&g(S.emissiveMap.channel),metalnessMapUv:D&&g(S.metalnessMap.channel),roughnessMapUv:A&&g(S.roughnessMap.channel),anisotropyMapUv:At&&g(S.anisotropyMap.channel),clearcoatMapUv:Ot&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:R&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:O&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:$&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:w&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:V&&g(S.sheenRoughnessMap.channel),specularMapUv:G&&g(S.specularMap.channel),specularColorMapUv:H&&g(S.specularColorMap.channel),specularIntensityMapUv:Q&&g(S.specularIntensityMap.channel),transmissionMapUv:at&&g(S.transmissionMap.channel),thicknessMapUv:mt&&g(S.thicknessMap.channel),alphaMapUv:it&&g(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ut||rt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,vertexUv1s:dt,vertexUv2s:_t,vertexUv3s:Tt,pointsUvs:B.isPoints===!0&&!!K.attributes.uv&&(Vt||it),fog:!!N,useFog:S.fog===!0,fogExp2:N&&N.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:B.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:ft,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:zt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Vt&&S.map.isVideoTexture===!0&&_e.getTransfer(S.map.colorSpace)===Ce,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Pn,flipSided:S.side===an,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:tt&&S.extensions.derivatives===!0,extensionFragDepth:tt&&S.extensions.fragDepth===!0,extensionDrawBuffers:tt&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:tt&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:tt&&S.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function d(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let z in S.defines)T.push(z),T.push(S.defines[z]);return S.isRawShaderMaterial===!1&&(y(T,S),x(T,S),T.push(i.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function y(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function x(S,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),S.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),S.push(a.mask)}function _(S){let T=v[S.type],z;if(T){let X=ti[T];z=ud.clone(X.uniforms)}else z=S.uniforms;return z}function b(S,T){let z;for(let X=0,B=l.length;X<B;X++){let N=l[X];if(N.cacheKey===T){z=N,++z.usedTimes;break}}return z===void 0&&(z=new yg(i,T,S,r),l.push(z)),z}function M(S){if(--S.usedTimes===0){let T=l.indexOf(S);l[T]=l[l.length-1],l.pop(),S.destroy()}}function E(S){c.remove(S)}function k(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:b,releaseProgram:M,releaseShaderCache:E,programs:l,dispose:k}}function Sg(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function wg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Th(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ah(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,p,v,g,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=v,d.renderOrder=u.renderOrder,d.z=g,d.group=m),t++,d}function a(u,f,p,v,g,m){let d=o(u,f,p,v,g,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(u,f,p,v,g,m){let d=o(u,f,p,v,g,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||wg),n.length>1&&n.sort(f||Th),s.length>1&&s.sort(f||Th)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Eg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ah,i.set(n,[o])):s>=r.length?(o=new Ah,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Tg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new $t};break;case"SpotLight":e={position:new W,direction:new W,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Ag(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Rg=0;function Cg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Pg(i,t){let e=new Tg,n=Ag(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new W);let r=new W,o=new Me,a=new Me;function c(h,u){let f=0,p=0,v=0;for(let X=0;X<9;X++)s.probe[X].set(0,0,0);let g=0,m=0,d=0,y=0,x=0,_=0,b=0,M=0,E=0,k=0,S=0;h.sort(Cg);let T=u===!0?Math.PI:1;for(let X=0,B=h.length;X<B;X++){let N=h[X],K=N.color,P=N.intensity,Z=N.distance,Y=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)f+=K.r*P*T,p+=K.g*P*T,v+=K.b*P*T;else if(N.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(N.sh.coefficients[q],P);S++}else if(N.isDirectionalLight){let q=e.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity*T),N.castShadow){let st=N.shadow,ut=n.get(N);ut.shadowBias=st.bias,ut.shadowNormalBias=st.normalBias,ut.shadowRadius=st.radius,ut.shadowMapSize=st.mapSize,s.directionalShadow[g]=ut,s.directionalShadowMap[g]=Y,s.directionalShadowMatrix[g]=N.shadow.matrix,_++}s.directional[g]=q,g++}else if(N.isSpotLight){let q=e.get(N);q.position.setFromMatrixPosition(N.matrixWorld),q.color.copy(K).multiplyScalar(P*T),q.distance=Z,q.coneCos=Math.cos(N.angle),q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),q.decay=N.decay,s.spot[d]=q;let st=N.shadow;if(N.map&&(s.spotLightMap[E]=N.map,E++,st.updateMatrices(N),N.castShadow&&k++),s.spotLightMatrix[d]=st.matrix,N.castShadow){let ut=n.get(N);ut.shadowBias=st.bias,ut.shadowNormalBias=st.normalBias,ut.shadowRadius=st.radius,ut.shadowMapSize=st.mapSize,s.spotShadow[d]=ut,s.spotShadowMap[d]=Y,M++}d++}else if(N.isRectAreaLight){let q=e.get(N);q.color.copy(K).multiplyScalar(P),q.halfWidth.set(N.width*.5,0,0),q.halfHeight.set(0,N.height*.5,0),s.rectArea[y]=q,y++}else if(N.isPointLight){let q=e.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity*T),q.distance=N.distance,q.decay=N.decay,N.castShadow){let st=N.shadow,ut=n.get(N);ut.shadowBias=st.bias,ut.shadowNormalBias=st.normalBias,ut.shadowRadius=st.radius,ut.shadowMapSize=st.mapSize,ut.shadowCameraNear=st.camera.near,ut.shadowCameraFar=st.camera.far,s.pointShadow[m]=ut,s.pointShadowMap[m]=Y,s.pointShadowMatrix[m]=N.shadow.matrix,b++}s.point[m]=q,m++}else if(N.isHemisphereLight){let q=e.get(N);q.skyColor.copy(N.color).multiplyScalar(P*T),q.groundColor.copy(N.groundColor).multiplyScalar(P*T),s.hemi[x]=q,x++}}y>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_FLOAT_1,s.rectAreaLTC2=Rt.LTC_FLOAT_2):(s.rectAreaLTC1=Rt.LTC_HALF_1,s.rectAreaLTC2=Rt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_FLOAT_1,s.rectAreaLTC2=Rt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_HALF_1,s.rectAreaLTC2=Rt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=p,s.ambient[2]=v;let z=s.hash;(z.directionalLength!==g||z.pointLength!==m||z.spotLength!==d||z.rectAreaLength!==y||z.hemiLength!==x||z.numDirectionalShadows!==_||z.numPointShadows!==b||z.numSpotShadows!==M||z.numSpotMaps!==E||z.numLightProbes!==S)&&(s.directional.length=g,s.spot.length=d,s.rectArea.length=y,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=_,s.directionalShadowMap.length=_,s.pointShadow.length=b,s.pointShadowMap.length=b,s.spotShadow.length=M,s.spotShadowMap.length=M,s.directionalShadowMatrix.length=_,s.pointShadowMatrix.length=b,s.spotLightMatrix.length=M+E-k,s.spotLightMap.length=E,s.numSpotLightShadowsWithMaps=k,s.numLightProbes=S,z.directionalLength=g,z.pointLength=m,z.spotLength=d,z.rectAreaLength=y,z.hemiLength=x,z.numDirectionalShadows=_,z.numPointShadows=b,z.numSpotShadows=M,z.numSpotMaps=E,z.numLightProbes=S,s.version=Rg++)}function l(h,u){let f=0,p=0,v=0,g=0,m=0,d=u.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let _=h[y];if(_.isDirectionalLight){let b=s.directional[f];b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(d),f++}else if(_.isSpotLight){let b=s.spot[v];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(d),b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(d),v++}else if(_.isRectAreaLight){let b=s.rectArea[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(d),a.identity(),o.copy(_.matrixWorld),o.premultiply(d),a.extractRotation(o),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let b=s.point[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(d),p++}else if(_.isHemisphereLight){let b=s.hemi[m];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(d),m++}}}return{setup:c,setupView:l,state:s}}function Rh(i,t){let e=new Pg(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Lg(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new Rh(i,t),e.set(r,[c])):o>=a.length?(c=new Rh(i,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var Sr=class extends Ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fc=class extends Ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ig=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dg=`uniform sampler2D shadow_pass;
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
}`;function Ng(i,t,e){let n=new Mr,s=new Yt,r=new Yt,o=new Ve,a=new Sr({depthPacking:Nc}),c=new fc,l={},h=e.maxTextureSize,u={[ni]:an,[an]:ni,[Pn]:Pn},f=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:Ig,fragmentShader:Dg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let v=new cn;v.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ve(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vo;let d=this.type;this.render=function(M,E,k){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let S=i.getRenderTarget(),T=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Ii),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let B=d!==xi&&this.type===xi,N=d===xi&&this.type!==xi;for(let K=0,P=M.length;K<P;K++){let Z=M[K],Y=Z.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let q=Y.getFrameExtents();if(s.multiply(q),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,Y.mapSize.y=r.y)),Y.map===null||B===!0||N===!0){let ut=this.type!==xi?{minFilter:gn,magFilter:gn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Sn(s.x,s.y,ut),Y.map.texture.name=Z.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let st=Y.getViewportCount();for(let ut=0;ut<st;ut++){let ft=Y.getViewport(ut);o.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),X.viewport(o),Y.updateMatrices(Z,ut),n=Y.getFrustum(),_(E,k,Y.camera,Z,this.type)}Y.isPointLightShadow!==!0&&this.type===xi&&y(Y,k),Y.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(S,T,z)};function y(M,E){let k=t.update(g);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Sn(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(E,null,k,f,g,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(E,null,k,p,g,null)}function x(M,E,k,S){let T=null,z=k.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(z!==void 0)T=z;else if(T=k.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let X=T.uuid,B=E.uuid,N=l[X];N===void 0&&(N={},l[X]=N);let K=N[B];K===void 0&&(K=T.clone(),N[B]=K,E.addEventListener("dispose",b)),T=K}if(T.visible=E.visible,T.wireframe=E.wireframe,S===xi?T.side=E.shadowSide!==null?E.shadowSide:E.side:T.side=E.shadowSide!==null?E.shadowSide:u[E.side],T.alphaMap=E.alphaMap,T.alphaTest=E.alphaTest,T.map=E.map,T.clipShadows=E.clipShadows,T.clippingPlanes=E.clippingPlanes,T.clipIntersection=E.clipIntersection,T.displacementMap=E.displacementMap,T.displacementScale=E.displacementScale,T.displacementBias=E.displacementBias,T.wireframeLinewidth=E.wireframeLinewidth,T.linewidth=E.linewidth,k.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let X=i.properties.get(T);X.light=k}return T}function _(M,E,k,S,T){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&T===xi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,M.matrixWorld);let B=t.update(M),N=M.material;if(Array.isArray(N)){let K=B.groups;for(let P=0,Z=K.length;P<Z;P++){let Y=K[P],q=N[Y.materialIndex];if(q&&q.visible){let st=x(M,q,S,T);M.onBeforeShadow(i,M,E,k,B,st,Y),i.renderBufferDirect(k,null,B,st,M,Y),M.onAfterShadow(i,M,E,k,B,st,Y)}}}else if(N.visible){let K=x(M,N,S,T);M.onBeforeShadow(i,M,E,k,B,K,null),i.renderBufferDirect(k,null,B,K,M,null),M.onAfterShadow(i,M,E,k,B,K,null)}}let X=M.children;for(let B=0,N=X.length;B<N;B++)_(X[B],E,k,S,T)}function b(M){M.target.removeEventListener("dispose",b);for(let k in l){let S=l[k],T=M.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}function Ug(i,t,e){let n=e.isWebGL2;function s(){let I=!1,j=new Ve,tt=null,dt=new Ve(0,0,0,0);return{setMask:function(_t){tt!==_t&&!I&&(i.colorMask(_t,_t,_t,_t),tt=_t)},setLocked:function(_t){I=_t},setClear:function(_t,Tt,zt,Xt,ce){ce===!0&&(_t*=Xt,Tt*=Xt,zt*=Xt),j.set(_t,Tt,zt,Xt),dt.equals(j)===!1&&(i.clearColor(_t,Tt,zt,Xt),dt.copy(j))},reset:function(){I=!1,tt=null,dt.set(-1,0,0,0)}}}function r(){let I=!1,j=null,tt=null,dt=null;return{setTest:function(_t){_t?Zt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(_t){j!==_t&&!I&&(i.depthMask(_t),j=_t)},setFunc:function(_t){if(tt!==_t){switch(_t){case ef:i.depthFunc(i.NEVER);break;case nf:i.depthFunc(i.ALWAYS);break;case sf:i.depthFunc(i.LESS);break;case vo:i.depthFunc(i.LEQUAL);break;case rf:i.depthFunc(i.EQUAL);break;case of:i.depthFunc(i.GEQUAL);break;case af:i.depthFunc(i.GREATER);break;case cf:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=_t}},setLocked:function(_t){I=_t},setClear:function(_t){dt!==_t&&(i.clearDepth(_t),dt=_t)},reset:function(){I=!1,j=null,tt=null,dt=null}}}function o(){let I=!1,j=null,tt=null,dt=null,_t=null,Tt=null,zt=null,Xt=null,ce=null;return{setTest:function(qt){I||(qt?Zt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(qt){j!==qt&&!I&&(i.stencilMask(qt),j=qt)},setFunc:function(qt,ue,Ee){(tt!==qt||dt!==ue||_t!==Ee)&&(i.stencilFunc(qt,ue,Ee),tt=qt,dt=ue,_t=Ee)},setOp:function(qt,ue,Ee){(Tt!==qt||zt!==ue||Xt!==Ee)&&(i.stencilOp(qt,ue,Ee),Tt=qt,zt=ue,Xt=Ee)},setLocked:function(qt){I=qt},setClear:function(qt){ce!==qt&&(i.clearStencil(qt),ce=qt)},reset:function(){I=!1,j=null,tt=null,dt=null,_t=null,Tt=null,zt=null,Xt=null,ce=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,u=new WeakMap,f={},p={},v=new WeakMap,g=[],m=null,d=!1,y=null,x=null,_=null,b=null,M=null,E=null,k=null,S=new $t(0,0,0),T=0,z=!1,X=null,B=null,N=null,K=null,P=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,q=0,st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(st)[1]),Y=q>=1):st.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),Y=q>=2);let ut=null,ft={},J=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),wt=new Ve().fromArray(J),Lt=new Ve().fromArray(gt);function It(I,j,tt,dt){let _t=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(I,Tt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<tt;zt++)n&&(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)?i.texImage3D(j,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(j+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return Tt}let Wt={};Wt[i.TEXTURE_2D]=It(i.TEXTURE_2D,i.TEXTURE_2D,1),Wt[i.TEXTURE_CUBE_MAP]=It(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Wt[i.TEXTURE_2D_ARRAY]=It(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Wt[i.TEXTURE_3D]=It(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Zt(i.DEPTH_TEST),c.setFunc(vo),Jt(!1),D(al),Zt(i.CULL_FACE),Ut(Ii);function Zt(I){f[I]!==!0&&(i.enable(I),f[I]=!0)}function Vt(I){f[I]!==!1&&(i.disable(I),f[I]=!1)}function he(I,j){return p[I]!==j?(i.bindFramebuffer(I,j),p[I]=j,n&&(I===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=j),I===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=j)),!0):!1}function nt(I,j){let tt=g,dt=!1;if(I)if(tt=v.get(j),tt===void 0&&(tt=[],v.set(j,tt)),I.isWebGLMultipleRenderTargets){let _t=I.texture;if(tt.length!==_t.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,zt=_t.length;Tt<zt;Tt++)tt[Tt]=i.COLOR_ATTACHMENT0+Tt;tt.length=_t.length,dt=!0}}else tt[0]!==i.COLOR_ATTACHMENT0&&(tt[0]=i.COLOR_ATTACHMENT0,dt=!0);else tt[0]!==i.BACK&&(tt[0]=i.BACK,dt=!0);dt&&(e.isWebGL2?i.drawBuffers(tt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(tt))}function Et(I){return m!==I?(i.useProgram(I),m=I,!0):!1}let Dt={[_i]:i.FUNC_ADD,[Vu]:i.FUNC_SUBTRACT,[Gu]:i.FUNC_REVERSE_SUBTRACT};if(n)Dt[ul]=i.MIN,Dt[fl]=i.MAX;else{let I=t.get("EXT_blend_minmax");I!==null&&(Dt[ul]=I.MIN_EXT,Dt[fl]=I.MAX_EXT)}let ee={[Cr]:i.ZERO,[Qs]:i.ONE,[Wu]:i.SRC_COLOR,[ts]:i.SRC_ALPHA,[Ku]:i.SRC_ALPHA_SATURATE,[$u]:i.DST_COLOR,[qu]:i.DST_ALPHA,[Xu]:i.ONE_MINUS_SRC_COLOR,[es]:i.ONE_MINUS_SRC_ALPHA,[Zu]:i.ONE_MINUS_DST_COLOR,[Yu]:i.ONE_MINUS_DST_ALPHA,[Ju]:i.CONSTANT_COLOR,[ju]:i.ONE_MINUS_CONSTANT_COLOR,[Qu]:i.CONSTANT_ALPHA,[tf]:i.ONE_MINUS_CONSTANT_ALPHA};function Ut(I,j,tt,dt,_t,Tt,zt,Xt,ce,qt){if(I===Ii){d===!0&&(Vt(i.BLEND),d=!1);return}if(d===!1&&(Zt(i.BLEND),d=!0),I!==Rr){if(I!==y||qt!==z){if((x!==_i||M!==_i)&&(i.blendEquation(i.FUNC_ADD),x=_i,M=_i),qt)switch(I){case ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cl:i.blendFunc(i.ONE,i.ONE);break;case ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}_=null,b=null,E=null,k=null,S.set(0,0,0),T=0,y=I,z=qt}return}_t=_t||j,Tt=Tt||tt,zt=zt||dt,(j!==x||_t!==M)&&(i.blendEquationSeparate(Dt[j],Dt[_t]),x=j,M=_t),(tt!==_||dt!==b||Tt!==E||zt!==k)&&(i.blendFuncSeparate(ee[tt],ee[dt],ee[Tt],ee[zt]),_=tt,b=dt,E=Tt,k=zt),(Xt.equals(S)===!1||ce!==T)&&(i.blendColor(Xt.r,Xt.g,Xt.b,ce),S.copy(Xt),T=ce),y=I,z=!1}function Se(I,j){I.side===Pn?Vt(i.CULL_FACE):Zt(i.CULL_FACE);let tt=I.side===an;j&&(tt=!tt),Jt(tt),I.blending===ks&&I.transparent===!1?Ut(Ii):Ut(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),c.setFunc(I.depthFunc),c.setTest(I.depthTest),c.setMask(I.depthWrite),a.setMask(I.colorWrite);let dt=I.stencilWrite;l.setTest(dt),dt&&(l.setMask(I.stencilWriteMask),l.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),l.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),rt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Zt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(I){X!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),X=I)}function D(I){I!==Bu?(Zt(i.CULL_FACE),I!==B&&(I===al?i.cullFace(i.BACK):I===ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),B=I}function A(I){I!==N&&(Y&&i.lineWidth(I),N=I)}function rt(I,j,tt){I?(Zt(i.POLYGON_OFFSET_FILL),(K!==j||P!==tt)&&(i.polygonOffset(j,tt),K=j,P=tt)):Vt(i.POLYGON_OFFSET_FILL)}function bt(I){I?Zt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function vt(I){I===void 0&&(I=i.TEXTURE0+Z-1),ut!==I&&(i.activeTexture(I),ut=I)}function yt(I,j,tt){tt===void 0&&(ut===null?tt=i.TEXTURE0+Z-1:tt=ut);let dt=ft[tt];dt===void 0&&(dt={type:void 0,texture:void 0},ft[tt]=dt),(dt.type!==I||dt.texture!==j)&&(ut!==tt&&(i.activeTexture(tt),ut=tt),i.bindTexture(I,j||Wt[I]),dt.type=I,dt.texture=j)}function Ct(){let I=ft[ut];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function At(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ot(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function R(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function F(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function O(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function w(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function V(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function G(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function H(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(I){wt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),wt.copy(I))}function at(I){Lt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Lt.copy(I))}function mt(I,j){let tt=u.get(j);tt===void 0&&(tt=new WeakMap,u.set(j,tt));let dt=tt.get(I);dt===void 0&&(dt=i.getUniformBlockIndex(j,I.name),tt.set(I,dt))}function xt(I,j){let dt=u.get(j).get(I);h.get(j)!==dt&&(i.uniformBlockBinding(j,dt,I.__bindingPointIndex),h.set(j,dt))}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},ut=null,ft={},p={},v=new WeakMap,g=[],m=null,d=!1,y=null,x=null,_=null,b=null,M=null,E=null,k=null,S=new $t(0,0,0),T=0,z=!1,X=null,B=null,N=null,K=null,P=null,wt.set(0,0,i.canvas.width,i.canvas.height),Lt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Zt,disable:Vt,bindFramebuffer:he,drawBuffers:nt,useProgram:Et,setBlending:Ut,setMaterial:Se,setFlipSided:Jt,setCullFace:D,setLineWidth:A,setPolygonOffset:rt,setScissorTest:bt,activeTexture:vt,bindTexture:yt,unbindTexture:Ct,compressedTexImage2D:At,compressedTexImage3D:Ot,texImage2D:G,texImage3D:H,updateUBOMapping:mt,uniformBlockBinding:xt,texStorage2D:w,texStorage3D:V,texSubImage2D:R,texSubImage3D:F,compressedTexSubImage2D:O,compressedTexSubImage3D:$,scissor:Q,viewport:at,reset:it}}function Og(i,t,e,n,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,A){return p?new OffscreenCanvas(D,A):Ao("canvas")}function g(D,A,rt,bt){let vt=1;if((D.width>bt||D.height>bt)&&(vt=bt/Math.max(D.width,D.height)),vt<1||A===!0)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap){let yt=A?To:Math.floor,Ct=yt(vt*D.width),At=yt(vt*D.height);u===void 0&&(u=v(Ct,At));let Ot=rt?v(Ct,At):u;return Ot.width=Ct,Ot.height=At,Ot.getContext("2d").drawImage(D,0,0,Ct,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+Ct+"x"+At+")."),Ot}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),D;return D}function m(D){return ec(D.width)&&ec(D.height)}function d(D){return a?!1:D.wrapS!==qn||D.wrapT!==qn||D.minFilter!==gn&&D.minFilter!==xn}function y(D,A){return D.generateMipmaps&&A&&D.minFilter!==gn&&D.minFilter!==xn}function x(D){i.generateMipmap(D)}function _(D,A,rt,bt,vt=!1){if(a===!1)return A;if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let yt=A;if(A===i.RED&&(rt===i.FLOAT&&(yt=i.R32F),rt===i.HALF_FLOAT&&(yt=i.R16F),rt===i.UNSIGNED_BYTE&&(yt=i.R8)),A===i.RED_INTEGER&&(rt===i.UNSIGNED_BYTE&&(yt=i.R8UI),rt===i.UNSIGNED_SHORT&&(yt=i.R16UI),rt===i.UNSIGNED_INT&&(yt=i.R32UI),rt===i.BYTE&&(yt=i.R8I),rt===i.SHORT&&(yt=i.R16I),rt===i.INT&&(yt=i.R32I)),A===i.RG&&(rt===i.FLOAT&&(yt=i.RG32F),rt===i.HALF_FLOAT&&(yt=i.RG16F),rt===i.UNSIGNED_BYTE&&(yt=i.RG8)),A===i.RGBA){let Ct=vt?Mo:_e.getTransfer(bt);rt===i.FLOAT&&(yt=i.RGBA32F),rt===i.HALF_FLOAT&&(yt=i.RGBA16F),rt===i.UNSIGNED_BYTE&&(yt=Ct===Ce?i.SRGB8_ALPHA8:i.RGBA8),rt===i.UNSIGNED_SHORT_4_4_4_4&&(yt=i.RGBA4),rt===i.UNSIGNED_SHORT_5_5_5_1&&(yt=i.RGB5_A1)}return(yt===i.R16F||yt===i.R32F||yt===i.RG16F||yt===i.RG32F||yt===i.RGBA16F||yt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function b(D,A,rt){return y(D,rt)===!0||D.isFramebufferTexture&&D.minFilter!==gn&&D.minFilter!==xn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function M(D){return D===gn||D===dl||D===ga?i.NEAREST:i.LINEAR}function E(D){let A=D.target;A.removeEventListener("dispose",E),S(A),A.isVideoTexture&&h.delete(A)}function k(D){let A=D.target;A.removeEventListener("dispose",k),z(A)}function S(D){let A=n.get(D);if(A.__webglInit===void 0)return;let rt=D.source,bt=f.get(rt);if(bt){let vt=bt[A.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&T(D),Object.keys(bt).length===0&&f.delete(rt)}n.remove(D)}function T(D){let A=n.get(D);i.deleteTexture(A.__webglTexture);let rt=D.source,bt=f.get(rt);delete bt[A.__cacheKey],o.memory.textures--}function z(D){let A=D.texture,rt=n.get(D),bt=n.get(A);if(bt.__webglTexture!==void 0&&(i.deleteTexture(bt.__webglTexture),o.memory.textures--),D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(rt.__webglFramebuffer[vt]))for(let yt=0;yt<rt.__webglFramebuffer[vt].length;yt++)i.deleteFramebuffer(rt.__webglFramebuffer[vt][yt]);else i.deleteFramebuffer(rt.__webglFramebuffer[vt]);rt.__webglDepthbuffer&&i.deleteRenderbuffer(rt.__webglDepthbuffer[vt])}else{if(Array.isArray(rt.__webglFramebuffer))for(let vt=0;vt<rt.__webglFramebuffer.length;vt++)i.deleteFramebuffer(rt.__webglFramebuffer[vt]);else i.deleteFramebuffer(rt.__webglFramebuffer);if(rt.__webglDepthbuffer&&i.deleteRenderbuffer(rt.__webglDepthbuffer),rt.__webglMultisampledFramebuffer&&i.deleteFramebuffer(rt.__webglMultisampledFramebuffer),rt.__webglColorRenderbuffer)for(let vt=0;vt<rt.__webglColorRenderbuffer.length;vt++)rt.__webglColorRenderbuffer[vt]&&i.deleteRenderbuffer(rt.__webglColorRenderbuffer[vt]);rt.__webglDepthRenderbuffer&&i.deleteRenderbuffer(rt.__webglDepthRenderbuffer)}if(D.isWebGLMultipleRenderTargets)for(let vt=0,yt=A.length;vt<yt;vt++){let Ct=n.get(A[vt]);Ct.__webglTexture&&(i.deleteTexture(Ct.__webglTexture),o.memory.textures--),n.remove(A[vt])}n.remove(A),n.remove(D)}let X=0;function B(){X=0}function N(){let D=X;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),X+=1,D}function K(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function P(D,A){let rt=n.get(D);if(D.isVideoTexture&&Se(D),D.isRenderTargetTexture===!1&&D.version>0&&rt.__version!==D.version){let bt=D.image;if(bt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{wt(rt,D,A);return}}e.bindTexture(i.TEXTURE_2D,rt.__webglTexture,i.TEXTURE0+A)}function Z(D,A){let rt=n.get(D);if(D.version>0&&rt.__version!==D.version){wt(rt,D,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,rt.__webglTexture,i.TEXTURE0+A)}function Y(D,A){let rt=n.get(D);if(D.version>0&&rt.__version!==D.version){wt(rt,D,A);return}e.bindTexture(i.TEXTURE_3D,rt.__webglTexture,i.TEXTURE0+A)}function q(D,A){let rt=n.get(D);if(D.version>0&&rt.__version!==D.version){Lt(rt,D,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture,i.TEXTURE0+A)}let st={[ja]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},ut={[gn]:i.NEAREST,[dl]:i.NEAREST_MIPMAP_NEAREST,[ga]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[xf]:i.LINEAR_MIPMAP_NEAREST,[_r]:i.LINEAR_MIPMAP_LINEAR},ft={[Rf]:i.NEVER,[Nf]:i.ALWAYS,[Cf]:i.LESS,[Kh]:i.LEQUAL,[Pf]:i.EQUAL,[Df]:i.GEQUAL,[Lf]:i.GREATER,[If]:i.NOTEQUAL};function J(D,A,rt){if(rt?(i.texParameteri(D,i.TEXTURE_WRAP_S,st[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,st[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,st[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ut[A.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ut[A.minFilter])):(i.texParameteri(D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(A.wrapS!==qn||A.wrapT!==qn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(D,i.TEXTURE_MAG_FILTER,M(A.magFilter)),i.texParameteri(D,i.TEXTURE_MIN_FILTER,M(A.minFilter)),A.minFilter!==gn&&A.minFilter!==xn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ft[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let bt=t.get("EXT_texture_filter_anisotropic");if(A.magFilter===gn||A.minFilter!==ga&&A.minFilter!==_r||A.type===Li&&t.has("OES_texture_float_linear")===!1||a===!1&&A.type===ns&&t.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||n.get(A).__currentAnisotropy)&&(i.texParameterf(D,bt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy)}}function gt(D,A){let rt=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",E));let bt=A.source,vt=f.get(bt);vt===void 0&&(vt={},f.set(bt,vt));let yt=K(A);if(yt!==D.__cacheKey){vt[yt]===void 0&&(vt[yt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,rt=!0),vt[yt].usedTimes++;let Ct=vt[D.__cacheKey];Ct!==void 0&&(vt[D.__cacheKey].usedTimes--,Ct.usedTimes===0&&T(A)),D.__cacheKey=yt,D.__webglTexture=vt[yt].texture}return rt}function wt(D,A,rt){let bt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(bt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(bt=i.TEXTURE_3D);let vt=gt(D,A),yt=A.source;e.bindTexture(bt,D.__webglTexture,i.TEXTURE0+rt);let Ct=n.get(yt);if(yt.version!==Ct.__version||vt===!0){e.activeTexture(i.TEXTURE0+rt);let At=_e.getPrimaries(_e.workingColorSpace),Ot=A.colorSpace===kn?null:_e.getPrimaries(A.colorSpace),R=A.colorSpace===kn||At===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,R);let F=d(A)&&m(A.image)===!1,O=g(A.image,F,!1,s.maxTextureSize);O=Jt(A,O);let $=m(O)||a,w=r.convert(A.format,A.colorSpace),V=r.convert(A.type),G=_(A.internalFormat,w,V,A.colorSpace,A.isVideoTexture);J(bt,A,$);let H,Q=A.mipmaps,at=a&&A.isVideoTexture!==!0&&G!==Yh,mt=Ct.__version===void 0||vt===!0,xt=b(A,O,$);if(A.isDepthTexture)G=i.DEPTH_COMPONENT,a?A.type===Li?G=i.DEPTH_COMPONENT32F:A.type===ei?G=i.DEPTH_COMPONENT24:A.type===Ji?G=i.DEPTH24_STENCIL8:G=i.DEPTH_COMPONENT16:A.type===Li&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===ji&&G===i.DEPTH_COMPONENT&&A.type!==Dc&&A.type!==ei&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=ei,V=r.convert(A.type)),A.format===Xs&&G===i.DEPTH_COMPONENT&&(G=i.DEPTH_STENCIL,A.type!==Ji&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=Ji,V=r.convert(A.type))),mt&&(at?e.texStorage2D(i.TEXTURE_2D,1,G,O.width,O.height):e.texImage2D(i.TEXTURE_2D,0,G,O.width,O.height,0,w,V,null));else if(A.isDataTexture)if(Q.length>0&&$){at&&mt&&e.texStorage2D(i.TEXTURE_2D,xt,G,Q[0].width,Q[0].height);for(let it=0,I=Q.length;it<I;it++)H=Q[it],at?e.texSubImage2D(i.TEXTURE_2D,it,0,0,H.width,H.height,w,V,H.data):e.texImage2D(i.TEXTURE_2D,it,G,H.width,H.height,0,w,V,H.data);A.generateMipmaps=!1}else at?(mt&&e.texStorage2D(i.TEXTURE_2D,xt,G,O.width,O.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,O.width,O.height,w,V,O.data)):e.texImage2D(i.TEXTURE_2D,0,G,O.width,O.height,0,w,V,O.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){at&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,G,Q[0].width,Q[0].height,O.depth);for(let it=0,I=Q.length;it<I;it++)H=Q[it],A.format!==Yn?w!==null?at?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,H.width,H.height,O.depth,w,H.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,G,H.width,H.height,O.depth,0,H.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,H.width,H.height,O.depth,w,V,H.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,G,H.width,H.height,O.depth,0,w,V,H.data)}else{at&&mt&&e.texStorage2D(i.TEXTURE_2D,xt,G,Q[0].width,Q[0].height);for(let it=0,I=Q.length;it<I;it++)H=Q[it],A.format!==Yn?w!==null?at?e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,H.width,H.height,w,H.data):e.compressedTexImage2D(i.TEXTURE_2D,it,G,H.width,H.height,0,H.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?e.texSubImage2D(i.TEXTURE_2D,it,0,0,H.width,H.height,w,V,H.data):e.texImage2D(i.TEXTURE_2D,it,G,H.width,H.height,0,w,V,H.data)}else if(A.isDataArrayTexture)at?(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,G,O.width,O.height,O.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,w,V,O.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,G,O.width,O.height,O.depth,0,w,V,O.data);else if(A.isData3DTexture)at?(mt&&e.texStorage3D(i.TEXTURE_3D,xt,G,O.width,O.height,O.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,w,V,O.data)):e.texImage3D(i.TEXTURE_3D,0,G,O.width,O.height,O.depth,0,w,V,O.data);else if(A.isFramebufferTexture){if(mt)if(at)e.texStorage2D(i.TEXTURE_2D,xt,G,O.width,O.height);else{let it=O.width,I=O.height;for(let j=0;j<xt;j++)e.texImage2D(i.TEXTURE_2D,j,G,it,I,0,w,V,null),it>>=1,I>>=1}}else if(Q.length>0&&$){at&&mt&&e.texStorage2D(i.TEXTURE_2D,xt,G,Q[0].width,Q[0].height);for(let it=0,I=Q.length;it<I;it++)H=Q[it],at?e.texSubImage2D(i.TEXTURE_2D,it,0,0,w,V,H):e.texImage2D(i.TEXTURE_2D,it,G,w,V,H);A.generateMipmaps=!1}else at?(mt&&e.texStorage2D(i.TEXTURE_2D,xt,G,O.width,O.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,w,V,O)):e.texImage2D(i.TEXTURE_2D,0,G,w,V,O);y(A,$)&&x(bt),Ct.__version=yt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Lt(D,A,rt){if(A.image.length!==6)return;let bt=gt(D,A),vt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+rt);let yt=n.get(vt);if(vt.version!==yt.__version||bt===!0){e.activeTexture(i.TEXTURE0+rt);let Ct=_e.getPrimaries(_e.workingColorSpace),At=A.colorSpace===kn?null:_e.getPrimaries(A.colorSpace),Ot=A.colorSpace===kn||Ct===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let R=A.isCompressedTexture||A.image[0].isCompressedTexture,F=A.image[0]&&A.image[0].isDataTexture,O=[];for(let it=0;it<6;it++)!R&&!F?O[it]=g(A.image[it],!1,!0,s.maxCubemapSize):O[it]=F?A.image[it].image:A.image[it],O[it]=Jt(A,O[it]);let $=O[0],w=m($)||a,V=r.convert(A.format,A.colorSpace),G=r.convert(A.type),H=_(A.internalFormat,V,G,A.colorSpace),Q=a&&A.isVideoTexture!==!0,at=yt.__version===void 0||bt===!0,mt=b(A,$,w);J(i.TEXTURE_CUBE_MAP,A,w);let xt;if(R){Q&&at&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,H,$.width,$.height);for(let it=0;it<6;it++){xt=O[it].mipmaps;for(let I=0;I<xt.length;I++){let j=xt[I];A.format!==Yn?V!==null?Q?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,I,0,0,j.width,j.height,V,j.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,I,H,j.width,j.height,0,j.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,I,0,0,j.width,j.height,V,G,j.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,I,H,j.width,j.height,0,V,G,j.data)}}}else{xt=A.mipmaps,Q&&at&&(xt.length>0&&mt++,e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,H,O[0].width,O[0].height));for(let it=0;it<6;it++)if(F){Q?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,O[it].width,O[it].height,V,G,O[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,H,O[it].width,O[it].height,0,V,G,O[it].data);for(let I=0;I<xt.length;I++){let tt=xt[I].image[it].image;Q?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,I+1,0,0,tt.width,tt.height,V,G,tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,I+1,H,tt.width,tt.height,0,V,G,tt.data)}}else{Q?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,V,G,O[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,H,V,G,O[it]);for(let I=0;I<xt.length;I++){let j=xt[I];Q?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,I+1,0,0,V,G,j.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,I+1,H,V,G,j.image[it])}}}y(A,w)&&x(i.TEXTURE_CUBE_MAP),yt.__version=vt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function It(D,A,rt,bt,vt,yt){let Ct=r.convert(rt.format,rt.colorSpace),At=r.convert(rt.type),Ot=_(rt.internalFormat,Ct,At,rt.colorSpace);if(!n.get(A).__hasExternalTextures){let F=Math.max(1,A.width>>yt),O=Math.max(1,A.height>>yt);vt===i.TEXTURE_3D||vt===i.TEXTURE_2D_ARRAY?e.texImage3D(vt,yt,Ot,F,O,A.depth,0,Ct,At,null):e.texImage2D(vt,yt,Ot,F,O,0,Ct,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Ut(A)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,vt,n.get(rt).__webglTexture,0,ee(A)):(vt===i.TEXTURE_2D||vt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,bt,vt,n.get(rt).__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(D,A,rt){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer&&!A.stencilBuffer){let bt=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(rt||Ut(A)){let vt=A.depthTexture;vt&&vt.isDepthTexture&&(vt.type===Li?bt=i.DEPTH_COMPONENT32F:vt.type===ei&&(bt=i.DEPTH_COMPONENT24));let yt=ee(A);Ut(A)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,bt,A.width,A.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,bt,A.width,A.height)}else i.renderbufferStorage(i.RENDERBUFFER,bt,A.width,A.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,D)}else if(A.depthBuffer&&A.stencilBuffer){let bt=ee(A);rt&&Ut(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,i.DEPTH24_STENCIL8,A.width,A.height):Ut(A)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,i.DEPTH24_STENCIL8,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,D)}else{let bt=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let vt=0;vt<bt.length;vt++){let yt=bt[vt],Ct=r.convert(yt.format,yt.colorSpace),At=r.convert(yt.type),Ot=_(yt.internalFormat,Ct,At,yt.colorSpace),R=ee(A);rt&&Ut(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,R,Ot,A.width,A.height):Ut(A)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,R,Ot,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ot,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Zt(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),P(A.depthTexture,0);let bt=n.get(A.depthTexture).__webglTexture,vt=ee(A);if(A.depthTexture.format===ji)Ut(A)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,bt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,bt,0);else if(A.depthTexture.format===Xs)Ut(A)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,bt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,bt,0);else throw new Error("Unknown depthTexture format")}function Vt(D){let A=n.get(D),rt=D.isWebGLCubeRenderTarget===!0;if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(rt)throw new Error("target.depthTexture not supported in Cube render targets");Zt(A.__webglFramebuffer,D)}else if(rt){A.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[bt]),A.__webglDepthbuffer[bt]=i.createRenderbuffer(),Wt(A.__webglDepthbuffer[bt],D,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=i.createRenderbuffer(),Wt(A.__webglDepthbuffer,D,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function he(D,A,rt){let bt=n.get(D);A!==void 0&&It(bt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),rt!==void 0&&Vt(D)}function nt(D){let A=D.texture,rt=n.get(D),bt=n.get(A);D.addEventListener("dispose",k),D.isWebGLMultipleRenderTargets!==!0&&(bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture()),bt.__version=A.version,o.memory.textures++);let vt=D.isWebGLCubeRenderTarget===!0,yt=D.isWebGLMultipleRenderTargets===!0,Ct=m(D)||a;if(vt){rt.__webglFramebuffer=[];for(let At=0;At<6;At++)if(a&&A.mipmaps&&A.mipmaps.length>0){rt.__webglFramebuffer[At]=[];for(let Ot=0;Ot<A.mipmaps.length;Ot++)rt.__webglFramebuffer[At][Ot]=i.createFramebuffer()}else rt.__webglFramebuffer[At]=i.createFramebuffer()}else{if(a&&A.mipmaps&&A.mipmaps.length>0){rt.__webglFramebuffer=[];for(let At=0;At<A.mipmaps.length;At++)rt.__webglFramebuffer[At]=i.createFramebuffer()}else rt.__webglFramebuffer=i.createFramebuffer();if(yt)if(s.drawBuffers){let At=D.texture;for(let Ot=0,R=At.length;Ot<R;Ot++){let F=n.get(At[Ot]);F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&D.samples>0&&Ut(D)===!1){let At=yt?A:[A];rt.__webglMultisampledFramebuffer=i.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let Ot=0;Ot<At.length;Ot++){let R=At[Ot];rt.__webglColorRenderbuffer[Ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,rt.__webglColorRenderbuffer[Ot]);let F=r.convert(R.format,R.colorSpace),O=r.convert(R.type),$=_(R.internalFormat,F,O,R.colorSpace,D.isXRRenderTarget===!0),w=ee(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,w,$,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,rt.__webglColorRenderbuffer[Ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(rt.__webglDepthRenderbuffer=i.createRenderbuffer(),Wt(rt.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,bt.__webglTexture),J(i.TEXTURE_CUBE_MAP,A,Ct);for(let At=0;At<6;At++)if(a&&A.mipmaps&&A.mipmaps.length>0)for(let Ot=0;Ot<A.mipmaps.length;Ot++)It(rt.__webglFramebuffer[At][Ot],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ot);else It(rt.__webglFramebuffer[At],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);y(A,Ct)&&x(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){let At=D.texture;for(let Ot=0,R=At.length;Ot<R;Ot++){let F=At[Ot],O=n.get(F);e.bindTexture(i.TEXTURE_2D,O.__webglTexture),J(i.TEXTURE_2D,F,Ct),It(rt.__webglFramebuffer,D,F,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,0),y(F,Ct)&&x(i.TEXTURE_2D)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(a?At=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(At,bt.__webglTexture),J(At,A,Ct),a&&A.mipmaps&&A.mipmaps.length>0)for(let Ot=0;Ot<A.mipmaps.length;Ot++)It(rt.__webglFramebuffer[Ot],D,A,i.COLOR_ATTACHMENT0,At,Ot);else It(rt.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,At,0);y(A,Ct)&&x(At),e.unbindTexture()}D.depthBuffer&&Vt(D)}function Et(D){let A=m(D)||a,rt=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let bt=0,vt=rt.length;bt<vt;bt++){let yt=rt[bt];if(y(yt,A)){let Ct=D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,At=n.get(yt).__webglTexture;e.bindTexture(Ct,At),x(Ct),e.unbindTexture()}}}function Dt(D){if(a&&D.samples>0&&Ut(D)===!1){let A=D.isWebGLMultipleRenderTargets?D.texture:[D.texture],rt=D.width,bt=D.height,vt=i.COLOR_BUFFER_BIT,yt=[],Ct=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(D),Ot=D.isWebGLMultipleRenderTargets===!0;if(Ot)for(let R=0;R<A.length;R++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+R,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+R,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let R=0;R<A.length;R++){yt.push(i.COLOR_ATTACHMENT0+R),D.depthBuffer&&yt.push(Ct);let F=At.__ignoreDepthValues!==void 0?At.__ignoreDepthValues:!1;if(F===!1&&(D.depthBuffer&&(vt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&(vt|=i.STENCIL_BUFFER_BIT)),Ot&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[R]),F===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ct]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ct])),Ot){let O=n.get(A[R]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,rt,bt,0,0,rt,bt,vt,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ot)for(let R=0;R<A.length;R++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+R,i.RENDERBUFFER,At.__webglColorRenderbuffer[R]);let F=n.get(A[R]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+R,i.TEXTURE_2D,F,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}}function ee(D){return Math.min(s.maxSamples,D.samples)}function Ut(D){let A=n.get(D);return a&&D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Se(D){let A=o.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function Jt(D,A){let rt=D.colorSpace,bt=D.format,vt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||D.format===tc||rt!==$n&&rt!==kn&&(_e.getTransfer(rt)===Ce?a===!1?t.has("EXT_sRGB")===!0&&bt===Yn?(D.format=tc,D.minFilter=xn,D.generateMipmaps=!1):A=Ro.sRGBToLinear(A):(bt!==Yn||vt!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",rt)),A}this.allocateTextureUnit=N,this.resetTextureUnits=B,this.setTexture2D=P,this.setTexture2DArray=Z,this.setTexture3D=Y,this.setTextureCube=q,this.rebindTextures=he,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=It,this.useMultisampledRTT=Ut}function zg(i,t,e){let n=e.isWebGL2;function s(r,o=kn){let a,c=_e.getTransfer(o);if(r===Ni)return i.UNSIGNED_BYTE;if(r===Vh)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Gh)return i.UNSIGNED_SHORT_5_5_5_1;if(r===_f)return i.BYTE;if(r===vf)return i.SHORT;if(r===Dc)return i.UNSIGNED_SHORT;if(r===Hh)return i.INT;if(r===ei)return i.UNSIGNED_INT;if(r===Li)return i.FLOAT;if(r===ns)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===yf)return i.ALPHA;if(r===Yn)return i.RGBA;if(r===bf)return i.LUMINANCE;if(r===Mf)return i.LUMINANCE_ALPHA;if(r===ji)return i.DEPTH_COMPONENT;if(r===Xs)return i.DEPTH_STENCIL;if(r===tc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Sf)return i.RED;if(r===Wh)return i.RED_INTEGER;if(r===wf)return i.RG;if(r===Xh)return i.RG_INTEGER;if(r===qh)return i.RGBA_INTEGER;if(r===xa||r===_a||r===va||r===ya)if(c===Ce)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===xa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===_a)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===va)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ya)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===xa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===_a)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===va)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ya)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===pl||r===ml||r===gl||r===xl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===pl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ml)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===gl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===xl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Yh)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===_l||r===vl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===_l)return c===Ce?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===vl)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===yl||r===bl||r===Ml||r===Sl||r===wl||r===El||r===Tl||r===Al||r===Rl||r===Cl||r===Pl||r===Ll||r===Il||r===Dl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===yl)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===bl)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ml)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Sl)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===wl)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===El)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Tl)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Al)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Rl)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Cl)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Pl)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ll)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Il)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Dl)return c===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ba||r===Nl||r===Ul)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===ba)return c===Ce?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Nl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ul)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ef||r===Ol||r===zl||r===Fl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===ba)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Ol)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===zl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Fl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ji?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var dc=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ln=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fg={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),d=this._getHandJoint(l,g);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,v=.005;l.inputState.pinching&&f>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pc=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,v=null,g=e.getContextAttributes(),m=null,d=null,y=[],x=[],_=new Yt,b=null,M=new _n;M.layers.enable(1),M.viewport=new Ve;let E=new _n;E.layers.enable(2),E.viewport=new Ve;let k=[M,E],S=new dc;S.layers.enable(1),S.layers.enable(2);let T=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let gt=y[J];return gt===void 0&&(gt=new xr,y[J]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(J){let gt=y[J];return gt===void 0&&(gt=new xr,y[J]=gt),gt.getGripSpace()},this.getHand=function(J){let gt=y[J];return gt===void 0&&(gt=new xr,y[J]=gt),gt.getHandSpace()};function X(J){let gt=x.indexOf(J.inputSource);if(gt===-1)return;let wt=y[gt];wt!==void 0&&(wt.update(J.inputSource,J.frame,l||o),wt.dispatchEvent({type:J.type,data:J.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",N);for(let J=0;J<y.length;J++){let gt=x[J];gt!==null&&(x[J]=null,y[J].disconnect(gt))}T=null,z=null,t.setRenderTarget(m),p=null,f=null,u=null,s=null,d=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",N),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let gt={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new Sn(p.framebufferWidth,p.framebufferHeight,{format:Yn,type:Ni,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let gt=null,wt=null,Lt=null;g.depth&&(Lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=g.stencil?Xs:ji,wt=g.stencil?Ji:ei);let It={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(It),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),d=new Sn(f.textureWidth,f.textureHeight,{format:Yn,type:Ni,depthTexture:new Js(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let Wt=t.properties.get(d);Wt.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function N(J){for(let gt=0;gt<J.removed.length;gt++){let wt=J.removed[gt],Lt=x.indexOf(wt);Lt>=0&&(x[Lt]=null,y[Lt].disconnect(wt))}for(let gt=0;gt<J.added.length;gt++){let wt=J.added[gt],Lt=x.indexOf(wt);if(Lt===-1){for(let Wt=0;Wt<y.length;Wt++)if(Wt>=x.length){x.push(wt),Lt=Wt;break}else if(x[Wt]===null){x[Wt]=wt,Lt=Wt;break}if(Lt===-1)break}let It=y[Lt];It&&It.connect(wt)}}let K=new W,P=new W;function Z(J,gt,wt){K.setFromMatrixPosition(gt.matrixWorld),P.setFromMatrixPosition(wt.matrixWorld);let Lt=K.distanceTo(P),It=gt.projectionMatrix.elements,Wt=wt.projectionMatrix.elements,Zt=It[14]/(It[10]-1),Vt=It[14]/(It[10]+1),he=(It[9]+1)/It[5],nt=(It[9]-1)/It[5],Et=(It[8]-1)/It[0],Dt=(Wt[8]+1)/Wt[0],ee=Zt*Et,Ut=Zt*Dt,Se=Lt/(-Et+Dt),Jt=Se*-Et;gt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Jt),J.translateZ(Se),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();let D=Zt+Se,A=Vt+Se,rt=ee-Jt,bt=Ut+(Lt-Jt),vt=he*Vt/A*D,yt=nt*Vt/A*D;J.projectionMatrix.makePerspective(rt,bt,vt,yt,D,A),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function Y(J,gt){gt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(gt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;S.near=E.near=M.near=J.near,S.far=E.far=M.far=J.far,(T!==S.near||z!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),T=S.near,z=S.far);let gt=J.parent,wt=S.cameras;Y(S,gt);for(let Lt=0;Lt<wt.length;Lt++)Y(wt[Lt],gt);wt.length===2?Z(S,M,E):S.projectionMatrix.copy(M.projectionMatrix),q(J,S,gt)};function q(J,gt,wt){wt===null?J.matrix.copy(gt.matrixWorld):(J.matrix.copy(wt.matrixWorld),J.matrix.invert(),J.matrix.multiply(gt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(gt.projectionMatrix),J.projectionMatrixInverse.copy(gt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=vr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)};let st=null;function ut(J,gt){if(h=gt.getViewerPose(l||o),v=gt,h!==null){let wt=h.views;p!==null&&(t.setRenderTargetFramebuffer(d,p.framebuffer),t.setRenderTarget(d));let Lt=!1;wt.length!==S.cameras.length&&(S.cameras.length=0,Lt=!0);for(let It=0;It<wt.length;It++){let Wt=wt[It],Zt=null;if(p!==null)Zt=p.getViewport(Wt);else{let he=u.getViewSubImage(f,Wt);Zt=he.viewport,It===0&&(t.setRenderTargetTextures(d,he.colorTexture,f.ignoreDepthValues?void 0:he.depthStencilTexture),t.setRenderTarget(d))}let Vt=k[It];Vt===void 0&&(Vt=new _n,Vt.layers.enable(It),Vt.viewport=new Ve,k[It]=Vt),Vt.matrix.fromArray(Wt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Wt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),It===0&&(S.matrix.copy(Vt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Lt===!0&&S.cameras.push(Vt)}}for(let wt=0;wt<y.length;wt++){let Lt=x[wt],It=y[wt];Lt!==null&&It!==void 0&&It.update(Lt,gt,l||o)}st&&st(J,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),v=null}let ft=new eu;ft.setAnimationLoop(ut),this.setAnimationLoop=function(J){st=J},this.dispose=function(){}}};function Bg(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,tu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,x,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),v(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),g(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,y,x):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===an&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===an&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=t.get(d).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let x=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*x,e(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,y,x){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=x*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),t.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===an&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,d){d.matcap&&(m.matcap.value=d.matcap)}function g(m,d){let y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kg(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,x){let _=x.program;n.uniformBlockBinding(y,_)}function l(y,x){let _=s[y.id];_===void 0&&(v(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",m));let b=x.program;n.updateUBOMapping(y,b);let M=t.render.frame;r[y.id]!==M&&(f(y),r[y.id]=M)}function h(y){let x=u();y.__bindingPointIndex=x;let _=i.createBuffer(),b=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let x=s[y.id],_=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let M=0,E=_.length;M<E;M++){let k=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,T=k.length;S<T;S++){let z=k[S];if(p(z,M,S,b)===!0){let X=z.__offset,B=Array.isArray(z.value)?z.value:[z.value],N=0;for(let K=0;K<B.length;K++){let P=B[K],Z=g(P);typeof P=="number"||typeof P=="boolean"?(z.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,X+N,z.__data)):P.isMatrix3?(z.__data[0]=P.elements[0],z.__data[1]=P.elements[1],z.__data[2]=P.elements[2],z.__data[3]=0,z.__data[4]=P.elements[3],z.__data[5]=P.elements[4],z.__data[6]=P.elements[5],z.__data[7]=0,z.__data[8]=P.elements[6],z.__data[9]=P.elements[7],z.__data[10]=P.elements[8],z.__data[11]=0):(P.toArray(z.__data,N),N+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,x,_,b){let M=y.value,E=x+"_"+_;if(b[E]===void 0)return typeof M=="number"||typeof M=="boolean"?b[E]=M:b[E]=M.clone(),!0;{let k=b[E];if(typeof M=="number"||typeof M=="boolean"){if(k!==M)return b[E]=M,!0}else if(k.equals(M)===!1)return k.copy(M),!0}return!1}function v(y){let x=y.uniforms,_=0,b=16;for(let E=0,k=x.length;E<k;E++){let S=Array.isArray(x[E])?x[E]:[x[E]];for(let T=0,z=S.length;T<z;T++){let X=S[T],B=Array.isArray(X.value)?X.value:[X.value];for(let N=0,K=B.length;N<K;N++){let P=B[N],Z=g(P),Y=_%b;Y!==0&&b-Y<Z.boundary&&(_+=b-Y),X.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=_,_+=Z.storage}}}let M=_%b;return M>0&&(_+=b-M),y.__size=_,y.__cache={},this}function g(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var wr=class{constructor(t={}){let{canvas:e=Zf(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let p=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,d=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this._useLegacyLights=!1,this.toneMapping=Di,this.toneMappingExposure=1;let x=this,_=!1,b=0,M=0,E=null,k=-1,S=null,T=new Ve,z=new Ve,X=null,B=new $t(0),N=0,K=e.width,P=e.height,Z=1,Y=null,q=null,st=new Ve(0,0,K,P),ut=new Ve(0,0,K,P),ft=!1,J=new Mr,gt=!1,wt=!1,Lt=null,It=new Me,Wt=new Yt,Zt=new W,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function he(){return E===null?Z:1}let nt=n;function Et(C,et){for(let ot=0;ot<C.length;ot++){let pt=C[ot],ht=e.getContext(pt,et);if(ht!==null)return ht}return null}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",I,!1),e.addEventListener("webglcontextcreationerror",j,!1),nt===null){let et=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&et.shift(),nt=Et(et,C),nt===null)throw Et(et)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&nt instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),nt.getShaderPrecisionFormat===void 0&&(nt.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Dt,ee,Ut,Se,Jt,D,A,rt,bt,vt,yt,Ct,At,Ot,R,F,O,$,w,V,G,H,Q,at;function mt(){Dt=new r0(nt),ee=new Qm(nt,Dt,t),Dt.init(ee),H=new zg(nt,Dt,ee),Ut=new Ug(nt,Dt,ee),Se=new c0(nt),Jt=new Sg,D=new Og(nt,Dt,Ut,Jt,ee,H,Se),A=new e0(x),rt=new s0(x),bt=new gd(nt,ee),Q=new Jm(nt,Dt,bt,ee),vt=new o0(nt,bt,Se,Q),yt=new f0(nt,vt,bt,Se),w=new u0(nt,ee,D),F=new t0(Jt),Ct=new Mg(x,A,rt,Dt,ee,Q,F),At=new Bg(x,Jt),Ot=new Eg,R=new Lg(Dt,ee),$=new Km(x,A,rt,Ut,yt,f,c),O=new Ng(x,yt,ee),at=new kg(nt,Se,ee,Ut),V=new jm(nt,Dt,Se,ee),G=new a0(nt,Dt,Se,ee),Se.programs=Ct.programs,x.capabilities=ee,x.extensions=Dt,x.properties=Jt,x.renderLists=Ot,x.shadowMap=O,x.state=Ut,x.info=Se}mt();let xt=new pc(x,nt);this.xr=xt,this.getContext=function(){return nt},this.getContextAttributes=function(){return nt.getContextAttributes()},this.forceContextLoss=function(){let C=Dt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Dt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(C){C!==void 0&&(Z=C,this.setSize(K,P,!1))},this.getSize=function(C){return C.set(K,P)},this.setSize=function(C,et,ot=!0){if(xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=C,P=et,e.width=Math.floor(C*Z),e.height=Math.floor(et*Z),ot===!0&&(e.style.width=C+"px",e.style.height=et+"px"),this.setViewport(0,0,C,et)},this.getDrawingBufferSize=function(C){return C.set(K*Z,P*Z).floor()},this.setDrawingBufferSize=function(C,et,ot){K=C,P=et,Z=ot,e.width=Math.floor(C*ot),e.height=Math.floor(et*ot),this.setViewport(0,0,C,et)},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(st)},this.setViewport=function(C,et,ot,pt){C.isVector4?st.set(C.x,C.y,C.z,C.w):st.set(C,et,ot,pt),Ut.viewport(T.copy(st).multiplyScalar(Z).floor())},this.getScissor=function(C){return C.copy(ut)},this.setScissor=function(C,et,ot,pt){C.isVector4?ut.set(C.x,C.y,C.z,C.w):ut.set(C,et,ot,pt),Ut.scissor(z.copy(ut).multiplyScalar(Z).floor())},this.getScissorTest=function(){return ft},this.setScissorTest=function(C){Ut.setScissorTest(ft=C)},this.setOpaqueSort=function(C){Y=C},this.setTransparentSort=function(C){q=C},this.getClearColor=function(C){return C.copy($.getClearColor())},this.setClearColor=function(){$.setClearColor.apply($,arguments)},this.getClearAlpha=function(){return $.getClearAlpha()},this.setClearAlpha=function(){$.setClearAlpha.apply($,arguments)},this.clear=function(C=!0,et=!0,ot=!0){let pt=0;if(C){let ht=!1;if(E!==null){let Bt=E.texture.format;ht=Bt===qh||Bt===Xh||Bt===Wh}if(ht){let Bt=E.texture.type,Gt=Bt===Ni||Bt===ei||Bt===Dc||Bt===Ji||Bt===Vh||Bt===Gh,jt=$.getClearColor(),ne=$.getClearAlpha(),Qt=jt.r,se=jt.g,re=jt.b;Gt?(p[0]=Qt,p[1]=se,p[2]=re,p[3]=ne,nt.clearBufferuiv(nt.COLOR,0,p)):(v[0]=Qt,v[1]=se,v[2]=re,v[3]=ne,nt.clearBufferiv(nt.COLOR,0,v))}else pt|=nt.COLOR_BUFFER_BIT}et&&(pt|=nt.DEPTH_BUFFER_BIT),ot&&(pt|=nt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt.clear(pt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",I,!1),e.removeEventListener("webglcontextcreationerror",j,!1),Ot.dispose(),R.dispose(),Jt.dispose(),A.dispose(),rt.dispose(),yt.dispose(),Q.dispose(),at.dispose(),Ct.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",ce),xt.removeEventListener("sessionend",qt),Lt&&(Lt.dispose(),Lt=null),ue.stop()};function it(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let C=Se.autoReset,et=O.enabled,ot=O.autoUpdate,pt=O.needsUpdate,ht=O.type;mt(),Se.autoReset=C,O.enabled=et,O.autoUpdate=ot,O.needsUpdate=pt,O.type=ht}function j(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function tt(C){let et=C.target;et.removeEventListener("dispose",tt),dt(et)}function dt(C){_t(C),Jt.remove(C)}function _t(C){let et=Jt.get(C).programs;et!==void 0&&(et.forEach(function(ot){Ct.releaseProgram(ot)}),C.isShaderMaterial&&Ct.releaseShaderCache(C))}this.renderBufferDirect=function(C,et,ot,pt,ht,Bt){et===null&&(et=Vt);let Gt=ht.isMesh&&ht.matrixWorld.determinant()<0,jt=sn(C,et,ot,pt,ht);Ut.setMaterial(pt,Gt);let ne=ot.index,Qt=1;if(pt.wireframe===!0){if(ne=vt.getWireframeAttribute(ot),ne===void 0)return;Qt=2}let se=ot.drawRange,re=ot.attributes.position,Te=se.start*Qt,$e=(se.start+se.count)*Qt;Bt!==null&&(Te=Math.max(Te,Bt.start*Qt),$e=Math.min($e,(Bt.start+Bt.count)*Qt)),ne!==null?(Te=Math.max(Te,0),$e=Math.min($e,ne.count)):re!=null&&(Te=Math.max(Te,0),$e=Math.min($e,re.count));let ze=$e-Te;if(ze<0||ze===1/0)return;Q.setup(ht,pt,jt,ot,ne);let Tn,Pe=V;if(ne!==null&&(Tn=bt.get(ne),Pe=G,Pe.setIndex(Tn)),ht.isMesh)pt.wireframe===!0?(Ut.setLineWidth(pt.wireframeLinewidth*he()),Pe.setMode(nt.LINES)):Pe.setMode(nt.TRIANGLES);else if(ht.isLine){let ie=pt.linewidth;ie===void 0&&(ie=1),Ut.setLineWidth(ie*he()),ht.isLineSegments?Pe.setMode(nt.LINES):ht.isLineLoop?Pe.setMode(nt.LINE_LOOP):Pe.setMode(nt.LINE_STRIP)}else ht.isPoints?Pe.setMode(nt.POINTS):ht.isSprite&&Pe.setMode(nt.TRIANGLES);if(ht.isBatchedMesh)Pe.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else if(ht.isInstancedMesh)Pe.renderInstances(Te,ze,ht.count);else if(ot.isInstancedBufferGeometry){let ie=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Wr=Math.min(ot.instanceCount,ie);Pe.renderInstances(Te,ze,Wr)}else Pe.render(Te,ze)};function Tt(C,et,ot){C.transparent===!0&&C.side===Pn&&C.forceSinglePass===!1?(C.side=an,C.needsUpdate=!0,On(C,et,ot),C.side=ni,C.needsUpdate=!0,On(C,et,ot),C.side=Pn):On(C,et,ot)}this.compile=function(C,et,ot=null){ot===null&&(ot=C),m=R.get(ot),m.init(),y.push(m),ot.traverseVisible(function(ht){ht.isLight&&ht.layers.test(et.layers)&&(m.pushLight(ht),ht.castShadow&&m.pushShadow(ht))}),C!==ot&&C.traverseVisible(function(ht){ht.isLight&&ht.layers.test(et.layers)&&(m.pushLight(ht),ht.castShadow&&m.pushShadow(ht))}),m.setupLights(x._useLegacyLights);let pt=new Set;return C.traverse(function(ht){let Bt=ht.material;if(Bt)if(Array.isArray(Bt))for(let Gt=0;Gt<Bt.length;Gt++){let jt=Bt[Gt];Tt(jt,ot,ht),pt.add(jt)}else Tt(Bt,ot,ht),pt.add(Bt)}),y.pop(),m=null,pt},this.compileAsync=function(C,et,ot=null){let pt=this.compile(C,et,ot);return new Promise(ht=>{function Bt(){if(pt.forEach(function(Gt){Jt.get(Gt).currentProgram.isReady()&&pt.delete(Gt)}),pt.size===0){ht(C);return}setTimeout(Bt,10)}Dt.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let zt=null;function Xt(C){zt&&zt(C)}function ce(){ue.stop()}function qt(){ue.start()}let ue=new eu;ue.setAnimationLoop(Xt),typeof self<"u"&&ue.setContext(self),this.setAnimationLoop=function(C){zt=C,xt.setAnimationLoop(C),C===null?ue.stop():ue.start()},xt.addEventListener("sessionstart",ce),xt.addEventListener("sessionend",qt),this.render=function(C,et){if(et!==void 0&&et.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(et),et=xt.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,et,E),m=R.get(C,y.length),m.init(),y.push(m),It.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),J.setFromProjectionMatrix(It),wt=this.localClippingEnabled,gt=F.init(this.clippingPlanes,wt),g=Ot.get(C,d.length),g.init(),d.push(g),Ee(C,et,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(Y,q),this.info.render.frame++,gt===!0&&F.beginShadows();let ot=m.state.shadowsArray;if(O.render(ot,C,et),gt===!0&&F.endShadows(),this.info.autoReset===!0&&this.info.reset(),$.render(g,C),m.setupLights(x._useLegacyLights),et.isArrayCamera){let pt=et.cameras;for(let ht=0,Bt=pt.length;ht<Bt;ht++){let Gt=pt[ht];me(g,C,Gt,Gt.viewport)}}else me(g,C,et);E!==null&&(D.updateMultisampleRenderTarget(E),D.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(x,C,et),Q.resetDefaultState(),k=-1,S=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,d.pop(),d.length>0?g=d[d.length-1]:g=null};function Ee(C,et,ot,pt){if(C.visible===!1)return;if(C.layers.test(et.layers)){if(C.isGroup)ot=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(et);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||J.intersectsSprite(C)){pt&&Zt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(It);let Gt=yt.update(C),jt=C.material;jt.visible&&g.push(C,Gt,jt,ot,Zt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||J.intersectsObject(C))){let Gt=yt.update(C),jt=C.material;if(pt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Zt.copy(C.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),Zt.copy(Gt.boundingSphere.center)),Zt.applyMatrix4(C.matrixWorld).applyMatrix4(It)),Array.isArray(jt)){let ne=Gt.groups;for(let Qt=0,se=ne.length;Qt<se;Qt++){let re=ne[Qt],Te=jt[re.materialIndex];Te&&Te.visible&&g.push(C,Gt,Te,ot,Zt.z,re)}}else jt.visible&&g.push(C,Gt,jt,ot,Zt.z,null)}}let Bt=C.children;for(let Gt=0,jt=Bt.length;Gt<jt;Gt++)Ee(Bt[Gt],et,ot,pt)}function me(C,et,ot,pt){let ht=C.opaque,Bt=C.transmissive,Gt=C.transparent;m.setupLightsView(ot),gt===!0&&F.setGlobalState(x.clippingPlanes,ot),Bt.length>0&&be(ht,Bt,et,ot),pt&&Ut.viewport(T.copy(pt)),ht.length>0&&He(ht,et,ot),Bt.length>0&&He(Bt,et,ot),Gt.length>0&&He(Gt,et,ot),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function be(C,et,ot,pt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;let Bt=ee.isWebGL2;Lt===null&&(Lt=new Sn(1,1,{generateMipmaps:!0,type:Dt.has("EXT_color_buffer_half_float")?ns:Ni,minFilter:_r,samples:Bt?4:0})),x.getDrawingBufferSize(Wt),Bt?Lt.setSize(Wt.x,Wt.y):Lt.setSize(To(Wt.x),To(Wt.y));let Gt=x.getRenderTarget();x.setRenderTarget(Lt),x.getClearColor(B),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear();let jt=x.toneMapping;x.toneMapping=Di,He(C,ot,pt),D.updateMultisampleRenderTarget(Lt),D.updateRenderTargetMipmap(Lt);let ne=!1;for(let Qt=0,se=et.length;Qt<se;Qt++){let re=et[Qt],Te=re.object,$e=re.geometry,ze=re.material,Tn=re.group;if(ze.side===Pn&&Te.layers.test(pt.layers)){let Pe=ze.side;ze.side=an,ze.needsUpdate=!0,Xe(Te,ot,pt,$e,ze,Tn),ze.side=Pe,ze.needsUpdate=!0,ne=!0}}ne===!0&&(D.updateMultisampleRenderTarget(Lt),D.updateRenderTargetMipmap(Lt)),x.setRenderTarget(Gt),x.setClearColor(B,N),x.toneMapping=jt}function He(C,et,ot){let pt=et.isScene===!0?et.overrideMaterial:null;for(let ht=0,Bt=C.length;ht<Bt;ht++){let Gt=C[ht],jt=Gt.object,ne=Gt.geometry,Qt=pt===null?Gt.material:pt,se=Gt.group;jt.layers.test(ot.layers)&&Xe(jt,et,ot,ne,Qt,se)}}function Xe(C,et,ot,pt,ht,Bt){C.onBeforeRender(x,et,ot,pt,ht,Bt),C.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ht.onBeforeRender(x,et,ot,pt,C,Bt),ht.transparent===!0&&ht.side===Pn&&ht.forceSinglePass===!1?(ht.side=an,ht.needsUpdate=!0,x.renderBufferDirect(ot,et,pt,ht,C,Bt),ht.side=ni,ht.needsUpdate=!0,x.renderBufferDirect(ot,et,pt,ht,C,Bt),ht.side=Pn):x.renderBufferDirect(ot,et,pt,ht,C,Bt),C.onAfterRender(x,et,ot,pt,ht,Bt)}function On(C,et,ot){et.isScene!==!0&&(et=Vt);let pt=Jt.get(C),ht=m.state.lights,Bt=m.state.shadowsArray,Gt=ht.state.version,jt=Ct.getParameters(C,ht.state,Bt,et,ot),ne=Ct.getProgramCacheKey(jt),Qt=pt.programs;pt.environment=C.isMeshStandardMaterial?et.environment:null,pt.fog=et.fog,pt.envMap=(C.isMeshStandardMaterial?rt:A).get(C.envMap||pt.environment),Qt===void 0&&(C.addEventListener("dispose",tt),Qt=new Map,pt.programs=Qt);let se=Qt.get(ne);if(se!==void 0){if(pt.currentProgram===se&&pt.lightsStateVersion===Gt)return tn(C,jt),se}else jt.uniforms=Ct.getUniforms(C),C.onBuild(ot,jt,x),C.onBeforeCompile(jt,x),se=Ct.acquireProgram(jt,ne),Qt.set(ne,se),pt.uniforms=jt.uniforms;let re=pt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(re.clippingPlanes=F.uniform),tn(C,jt),pt.needsLights=un(C),pt.lightsStateVersion=Gt,pt.needsLights&&(re.ambientLightColor.value=ht.state.ambient,re.lightProbe.value=ht.state.probe,re.directionalLights.value=ht.state.directional,re.directionalLightShadows.value=ht.state.directionalShadow,re.spotLights.value=ht.state.spot,re.spotLightShadows.value=ht.state.spotShadow,re.rectAreaLights.value=ht.state.rectArea,re.ltc_1.value=ht.state.rectAreaLTC1,re.ltc_2.value=ht.state.rectAreaLTC2,re.pointLights.value=ht.state.point,re.pointLightShadows.value=ht.state.pointShadow,re.hemisphereLights.value=ht.state.hemi,re.directionalShadowMap.value=ht.state.directionalShadowMap,re.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,re.spotShadowMap.value=ht.state.spotShadowMap,re.spotLightMatrix.value=ht.state.spotLightMatrix,re.spotLightMap.value=ht.state.spotLightMap,re.pointShadowMap.value=ht.state.pointShadowMap,re.pointShadowMatrix.value=ht.state.pointShadowMatrix),pt.currentProgram=se,pt.uniformsList=null,se}function xe(C){if(C.uniformsList===null){let et=C.currentProgram.getUniforms();C.uniformsList=Vs.seqWithValue(et.seq,C.uniforms)}return C.uniformsList}function tn(C,et){let ot=Jt.get(C);ot.outputColorSpace=et.outputColorSpace,ot.batching=et.batching,ot.instancing=et.instancing,ot.instancingColor=et.instancingColor,ot.skinning=et.skinning,ot.morphTargets=et.morphTargets,ot.morphNormals=et.morphNormals,ot.morphColors=et.morphColors,ot.morphTargetsCount=et.morphTargetsCount,ot.numClippingPlanes=et.numClippingPlanes,ot.numIntersection=et.numClipIntersection,ot.vertexAlphas=et.vertexAlphas,ot.vertexTangents=et.vertexTangents,ot.toneMapping=et.toneMapping}function sn(C,et,ot,pt,ht){et.isScene!==!0&&(et=Vt),D.resetTextureUnits();let Bt=et.fog,Gt=pt.isMeshStandardMaterial?et.environment:null,jt=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:$n,ne=(pt.isMeshStandardMaterial?rt:A).get(pt.envMap||Gt),Qt=pt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,se=!!ot.attributes.tangent&&(!!pt.normalMap||pt.anisotropy>0),re=!!ot.morphAttributes.position,Te=!!ot.morphAttributes.normal,$e=!!ot.morphAttributes.color,ze=Di;pt.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ze=x.toneMapping);let Tn=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Pe=Tn!==void 0?Tn.length:0,ie=Jt.get(pt),Wr=m.state.lights;if(gt===!0&&(wt===!0||C!==S)){let fn=C===S&&pt.id===k;F.setState(pt,C,fn)}let Ae=!1;pt.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==Wr.state.version||ie.outputColorSpace!==jt||ht.isBatchedMesh&&ie.batching===!1||!ht.isBatchedMesh&&ie.batching===!0||ht.isInstancedMesh&&ie.instancing===!1||!ht.isInstancedMesh&&ie.instancing===!0||ht.isSkinnedMesh&&ie.skinning===!1||!ht.isSkinnedMesh&&ie.skinning===!0||ht.isInstancedMesh&&ie.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&ie.instancingColor===!1&&ht.instanceColor!==null||ie.envMap!==ne||pt.fog===!0&&ie.fog!==Bt||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==F.numPlanes||ie.numIntersection!==F.numIntersection)||ie.vertexAlphas!==Qt||ie.vertexTangents!==se||ie.morphTargets!==re||ie.morphNormals!==Te||ie.morphColors!==$e||ie.toneMapping!==ze||ee.isWebGL2===!0&&ie.morphTargetsCount!==Pe)&&(Ae=!0):(Ae=!0,ie.__version=pt.version);let zn=ie.currentProgram;Ae===!0&&(zn=On(pt,et,ht));let ar=!1,ui=!1,Gi=!1,Ie=zn.getUniforms(),ge=ie.uniforms;if(Ut.useProgram(zn.program)&&(ar=!0,ui=!0,Gi=!0),pt.id!==k&&(k=pt.id,ui=!0),ar||S!==C){Ie.setValue(nt,"projectionMatrix",C.projectionMatrix),Ie.setValue(nt,"viewMatrix",C.matrixWorldInverse);let fn=Ie.map.cameraPosition;fn!==void 0&&fn.setValue(nt,Zt.setFromMatrixPosition(C.matrixWorld)),ee.logarithmicDepthBuffer&&Ie.setValue(nt,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(pt.isMeshPhongMaterial||pt.isMeshToonMaterial||pt.isMeshLambertMaterial||pt.isMeshBasicMaterial||pt.isMeshStandardMaterial||pt.isShaderMaterial)&&Ie.setValue(nt,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,ui=!0,Gi=!0)}if(ht.isSkinnedMesh){Ie.setOptional(nt,ht,"bindMatrix"),Ie.setOptional(nt,ht,"bindMatrixInverse");let fn=ht.skeleton;fn&&(ee.floatVertexTextures?(fn.boneTexture===null&&fn.computeBoneTexture(),Ie.setValue(nt,"boneTexture",fn.boneTexture,D)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ht.isBatchedMesh&&(Ie.setOptional(nt,ht,"batchingTexture"),Ie.setValue(nt,"batchingTexture",ht._matricesTexture,D));let Wi=ot.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0&&ee.isWebGL2===!0)&&w.update(ht,ot,zn),(ui||ie.receiveShadow!==ht.receiveShadow)&&(ie.receiveShadow=ht.receiveShadow,Ie.setValue(nt,"receiveShadow",ht.receiveShadow)),pt.isMeshGouraudMaterial&&pt.envMap!==null&&(ge.envMap.value=ne,ge.flipEnvMap.value=ne.isCubeTexture&&ne.isRenderTargetTexture===!1?-1:1),ui&&(Ie.setValue(nt,"toneMappingExposure",x.toneMappingExposure),ie.needsLights&&pe(ge,Gi),Bt&&pt.fog===!0&&At.refreshFogUniforms(ge,Bt),At.refreshMaterialUniforms(ge,pt,Z,P,Lt),Vs.upload(nt,xe(ie),ge,D)),pt.isShaderMaterial&&pt.uniformsNeedUpdate===!0&&(Vs.upload(nt,xe(ie),ge,D),pt.uniformsNeedUpdate=!1),pt.isSpriteMaterial&&Ie.setValue(nt,"center",ht.center),Ie.setValue(nt,"modelViewMatrix",ht.modelViewMatrix),Ie.setValue(nt,"normalMatrix",ht.normalMatrix),Ie.setValue(nt,"modelMatrix",ht.matrixWorld),pt.isShaderMaterial||pt.isRawShaderMaterial){let fn=pt.uniformsGroups;for(let Ei=0,Xr=fn.length;Ei<Xr;Ei++)if(ee.isWebGL2){let L=fn[Ei];at.update(L,zn),at.bind(L,zn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return zn}function pe(C,et){C.ambientLightColor.needsUpdate=et,C.lightProbe.needsUpdate=et,C.directionalLights.needsUpdate=et,C.directionalLightShadows.needsUpdate=et,C.pointLights.needsUpdate=et,C.pointLightShadows.needsUpdate=et,C.spotLights.needsUpdate=et,C.spotLightShadows.needsUpdate=et,C.rectAreaLights.needsUpdate=et,C.hemisphereLights.needsUpdate=et}function un(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,et,ot){Jt.get(C.texture).__webglTexture=et,Jt.get(C.depthTexture).__webglTexture=ot;let pt=Jt.get(C);pt.__hasExternalTextures=!0,pt.__hasExternalTextures&&(pt.__autoAllocateDepthBuffer=ot===void 0,pt.__autoAllocateDepthBuffer||Dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),pt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,et){let ot=Jt.get(C);ot.__webglFramebuffer=et,ot.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(C,et=0,ot=0){E=C,b=et,M=ot;let pt=!0,ht=null,Bt=!1,Gt=!1;if(C){let ne=Jt.get(C);ne.__useDefaultFramebuffer!==void 0?(Ut.bindFramebuffer(nt.FRAMEBUFFER,null),pt=!1):ne.__webglFramebuffer===void 0?D.setupRenderTarget(C):ne.__hasExternalTextures&&D.rebindTextures(C,Jt.get(C.texture).__webglTexture,Jt.get(C.depthTexture).__webglTexture);let Qt=C.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Gt=!0);let se=Jt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(se[et])?ht=se[et][ot]:ht=se[et],Bt=!0):ee.isWebGL2&&C.samples>0&&D.useMultisampledRTT(C)===!1?ht=Jt.get(C).__webglMultisampledFramebuffer:Array.isArray(se)?ht=se[ot]:ht=se,T.copy(C.viewport),z.copy(C.scissor),X=C.scissorTest}else T.copy(st).multiplyScalar(Z).floor(),z.copy(ut).multiplyScalar(Z).floor(),X=ft;if(Ut.bindFramebuffer(nt.FRAMEBUFFER,ht)&&ee.drawBuffers&&pt&&Ut.drawBuffers(C,ht),Ut.viewport(T),Ut.scissor(z),Ut.setScissorTest(X),Bt){let ne=Jt.get(C.texture);nt.framebufferTexture2D(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_CUBE_MAP_POSITIVE_X+et,ne.__webglTexture,ot)}else if(Gt){let ne=Jt.get(C.texture),Qt=et||0;nt.framebufferTextureLayer(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0,ne.__webglTexture,ot||0,Qt)}k=-1},this.readRenderTargetPixels=function(C,et,ot,pt,ht,Bt,Gt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=Jt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Gt!==void 0&&(jt=jt[Gt]),jt){Ut.bindFramebuffer(nt.FRAMEBUFFER,jt);try{let ne=C.texture,Qt=ne.format,se=ne.type;if(Qt!==Yn&&H.convert(Qt)!==nt.getParameter(nt.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let re=se===ns&&(Dt.has("EXT_color_buffer_half_float")||ee.isWebGL2&&Dt.has("EXT_color_buffer_float"));if(se!==Ni&&H.convert(se)!==nt.getParameter(nt.IMPLEMENTATION_COLOR_READ_TYPE)&&!(se===Li&&(ee.isWebGL2||Dt.has("OES_texture_float")||Dt.has("WEBGL_color_buffer_float")))&&!re){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=C.width-pt&&ot>=0&&ot<=C.height-ht&&nt.readPixels(et,ot,pt,ht,H.convert(Qt),H.convert(se),Bt)}finally{let ne=E!==null?Jt.get(E).__webglFramebuffer:null;Ut.bindFramebuffer(nt.FRAMEBUFFER,ne)}}},this.copyFramebufferToTexture=function(C,et,ot=0){let pt=Math.pow(2,-ot),ht=Math.floor(et.image.width*pt),Bt=Math.floor(et.image.height*pt);D.setTexture2D(et,0),nt.copyTexSubImage2D(nt.TEXTURE_2D,ot,0,0,C.x,C.y,ht,Bt),Ut.unbindTexture()},this.copyTextureToTexture=function(C,et,ot,pt=0){let ht=et.image.width,Bt=et.image.height,Gt=H.convert(ot.format),jt=H.convert(ot.type);D.setTexture2D(ot,0),nt.pixelStorei(nt.UNPACK_FLIP_Y_WEBGL,ot.flipY),nt.pixelStorei(nt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ot.premultiplyAlpha),nt.pixelStorei(nt.UNPACK_ALIGNMENT,ot.unpackAlignment),et.isDataTexture?nt.texSubImage2D(nt.TEXTURE_2D,pt,C.x,C.y,ht,Bt,Gt,jt,et.image.data):et.isCompressedTexture?nt.compressedTexSubImage2D(nt.TEXTURE_2D,pt,C.x,C.y,et.mipmaps[0].width,et.mipmaps[0].height,Gt,et.mipmaps[0].data):nt.texSubImage2D(nt.TEXTURE_2D,pt,C.x,C.y,Gt,jt,et.image),pt===0&&ot.generateMipmaps&&nt.generateMipmap(nt.TEXTURE_2D),Ut.unbindTexture()},this.copyTextureToTexture3D=function(C,et,ot,pt,ht=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Bt=C.max.x-C.min.x+1,Gt=C.max.y-C.min.y+1,jt=C.max.z-C.min.z+1,ne=H.convert(pt.format),Qt=H.convert(pt.type),se;if(pt.isData3DTexture)D.setTexture3D(pt,0),se=nt.TEXTURE_3D;else if(pt.isDataArrayTexture||pt.isCompressedArrayTexture)D.setTexture2DArray(pt,0),se=nt.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}nt.pixelStorei(nt.UNPACK_FLIP_Y_WEBGL,pt.flipY),nt.pixelStorei(nt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pt.premultiplyAlpha),nt.pixelStorei(nt.UNPACK_ALIGNMENT,pt.unpackAlignment);let re=nt.getParameter(nt.UNPACK_ROW_LENGTH),Te=nt.getParameter(nt.UNPACK_IMAGE_HEIGHT),$e=nt.getParameter(nt.UNPACK_SKIP_PIXELS),ze=nt.getParameter(nt.UNPACK_SKIP_ROWS),Tn=nt.getParameter(nt.UNPACK_SKIP_IMAGES),Pe=ot.isCompressedTexture?ot.mipmaps[ht]:ot.image;nt.pixelStorei(nt.UNPACK_ROW_LENGTH,Pe.width),nt.pixelStorei(nt.UNPACK_IMAGE_HEIGHT,Pe.height),nt.pixelStorei(nt.UNPACK_SKIP_PIXELS,C.min.x),nt.pixelStorei(nt.UNPACK_SKIP_ROWS,C.min.y),nt.pixelStorei(nt.UNPACK_SKIP_IMAGES,C.min.z),ot.isDataTexture||ot.isData3DTexture?nt.texSubImage3D(se,ht,et.x,et.y,et.z,Bt,Gt,jt,ne,Qt,Pe.data):ot.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),nt.compressedTexSubImage3D(se,ht,et.x,et.y,et.z,Bt,Gt,jt,ne,Pe.data)):nt.texSubImage3D(se,ht,et.x,et.y,et.z,Bt,Gt,jt,ne,Qt,Pe),nt.pixelStorei(nt.UNPACK_ROW_LENGTH,re),nt.pixelStorei(nt.UNPACK_IMAGE_HEIGHT,Te),nt.pixelStorei(nt.UNPACK_SKIP_PIXELS,$e),nt.pixelStorei(nt.UNPACK_SKIP_ROWS,ze),nt.pixelStorei(nt.UNPACK_SKIP_IMAGES,Tn),ht===0&&pt.generateMipmaps&&nt.generateMipmap(se),Ut.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?D.setTextureCube(C,0):C.isData3DTexture?D.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?D.setTexture2DArray(C,0):D.setTexture2D(C,0),Ut.unbindTexture()},this.resetState=function(){b=0,M=0,E=null,Ut.reset(),Q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Uc?"display-p3":"srgb",e.unpackColorSpace=_e.workingColorSpace===Wo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===en?Qi:$h}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Qi?en:$n}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},mc=class extends wr{};mc.prototype.isWebGL1Renderer=!0;var ss=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var oi=class extends Be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Us=new Me,Ch=new Me,mo=[],Ph=new Zn,Hg=new Me,fr=new ve,dr=new si,Oi=class extends ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oi(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),Ph.copy(t.boundingBox).applyMatrix4(Us),this.boundingBox.union(Ph)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),dr.copy(t.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dr.copy(this.boundingSphere),dr.applyMatrix4(n),t.ray.intersectsSphere(dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),Ch.multiplyMatrices(n,Us),fr.matrixWorld=Ch,fr.raycast(t,mo);for(let o=0,a=mo.length;o<a;o++){let c=mo[o];c.instanceId=r,c.object=this,e.push(c)}mo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new oi(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Er=class extends Ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Lh=new W,Ih=new W,Dh=new Me,Xa=new is,go=new si,gc=class extends yn{constructor(t=new cn,e=new Er){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Lh.fromBufferAttribute(e,s-1),Ih.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Lh.distanceTo(Ih);t.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(s),go.radius+=r,t.ray.intersectsSphere(go)===!1)return;Dh.copy(s).invert(),Xa.copy(t.ray).applyMatrix4(Dh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new W,h=new W,u=new W,f=new W,p=this.isLineSegments?2:1,v=n.index,m=n.attributes.position;if(v!==null){let d=Math.max(0,o.start),y=Math.min(v.count,o.start+o.count);for(let x=d,_=y-1;x<_;x+=p){let b=v.getX(x),M=v.getX(x+1);if(l.fromBufferAttribute(m,b),h.fromBufferAttribute(m,M),Xa.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let k=t.ray.origin.distanceTo(f);k<t.near||k>t.far||e.push({distance:k,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,o.start),y=Math.min(m.count,o.start+o.count);for(let x=d,_=y-1;x<_;x+=p){if(l.fromBufferAttribute(m,x),h.fromBufferAttribute(m,x+1),Xa.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let M=t.ray.origin.distanceTo(f);M<t.near||M>t.far||e.push({distance:M,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Nh=new W,Uh=new W,Uo=class extends gc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Nh.fromBufferAttribute(e,s),Uh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Nh.distanceTo(Uh);t.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var yi=class extends Hn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},xc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Yt:new W);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new W,s=[],r=[],o=[],a=new W,c=new Me;for(let p=0;p<=t;p++){let v=p/t;s[p]=this.getTangentAt(v,new W)}r[0]=new W,o[0]=new W;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(Qe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,v))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Qe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],p*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Fc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var xo=new W,qa=new Fc,Ya=new Fc,$a=new Fc,Oo=class extends xc{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(xo.subVectors(s[0],s[1]).add(s[0]),l=xo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(xo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);g<1e-4&&(g=1),v<1e-4&&(v=g),m<1e-4&&(m=g),qa.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,v,g,m),Ya.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,v,g,m),$a.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,v,g,m)}else this.curveType==="catmullrom"&&(qa.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ya.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),$a.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(qa.calc(c),Ya.calc(c),$a.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var _c=class i extends cn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Ge(r,3)),this.setAttribute("normal",new Ge(r.slice(),3)),this.setAttribute("uv",new Ge(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let x=new W,_=new W,b=new W;for(let M=0;M<e.length;M+=3)p(e[M+0],x),p(e[M+1],_),p(e[M+2],b),c(x,_,b,y)}function c(y,x,_,b){let M=b+1,E=[];for(let k=0;k<=M;k++){E[k]=[];let S=y.clone().lerp(_,k/M),T=x.clone().lerp(_,k/M),z=M-k;for(let X=0;X<=z;X++)X===0&&k===M?E[k][X]=S:E[k][X]=S.clone().lerp(T,X/z)}for(let k=0;k<M;k++)for(let S=0;S<2*(M-k)-1;S++){let T=Math.floor(S/2);S%2===0?(f(E[k][T+1]),f(E[k+1][T]),f(E[k][T])):(f(E[k][T+1]),f(E[k+1][T+1]),f(E[k+1][T]))}}function l(y){let x=new W;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(y),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){let y=new W;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let _=m(y)/2/Math.PI+.5,b=d(y)/Math.PI+.5;o.push(_,1-b)}v(),u()}function u(){for(let y=0;y<o.length;y+=6){let x=o[y+0],_=o[y+2],b=o[y+4],M=Math.max(x,_,b),E=Math.min(x,_,b);M>.9&&E<.1&&(x<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,x){let _=y*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function v(){let y=new W,x=new W,_=new W,b=new W,M=new Yt,E=new Yt,k=new Yt;for(let S=0,T=0;S<r.length;S+=9,T+=6){y.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),M.set(o[T+0],o[T+1]),E.set(o[T+2],o[T+3]),k.set(o[T+4],o[T+5]),b.copy(y).add(x).add(_).divideScalar(3);let z=m(b);g(M,T+0,y,z),g(E,T+2,x,z),g(k,T+4,_,z)}}function g(y,x,_,b){b<0&&y.x===1&&(o[x]=y.x-1),_.x===0&&_.z===0&&(o[x]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var zo=class i extends _c{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Fo=class i extends cn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new W,f=new W,p=[],v=[],g=[],m=[];for(let d=0;d<=n;d++){let y=[],x=d/n,_=0;d===0&&o===0?_=.5/e:d===n&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let M=b/e;u.x=-t*Math.cos(s+M*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+M*r)*Math.sin(o+x*a),v.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),m.push(M+_,1-x),y.push(l++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){let x=h[d][y+1],_=h[d][y],b=h[d+1][y],M=h[d+1][y+1];(d!==0||o>0)&&p.push(x,_,M),(d!==n-1||c<Math.PI)&&p.push(_,b,M)}this.setIndex(p),this.setAttribute("position",new Ge(v,3)),this.setAttribute("normal",new Ge(g,3)),this.setAttribute("uv",new Ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Bo=class extends Ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zh,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function _o(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Vg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var js=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vc=class extends js{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bl,endingEnd:Bl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case kl:r=t,a=2*e-n;break;case Hl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kl:o=t,c=2*n-e;break;case Hl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,v=(n-e)/(s-e),g=v*v,m=g*v,d=-f*m+2*f*g-f*v,y=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*v+1,x=(-1-p)*m+(1.5+p)*g+.5*v,_=p*m-p*g;for(let b=0;b!==a;++b)r[b]=d*o[h+b]+y*o[l+b]+x*o[c+b]+_*o[u+b];return r}},yc=class extends js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},bc=class extends js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_o(e,this.TimeBufferType),this.values=_o(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_o(t.times,Array),values:_o(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case yo:e=this.InterpolantFactoryMethodDiscrete;break;case bo:e=this.InterpolantFactoryMethodLinear;break;case Ma:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yo;case this.InterpolantFactoryMethodLinear:return bo;case this.InterpolantFactoryMethodSmooth:return Ma}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Vg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ma,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,p=u+n;for(let v=0;v!==n;++v){let g=e[u+v];if(g!==e[f+v]||g!==e[p+v]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=bo;var rs=class extends Kn{};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=yo;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends Kn{};Mc.prototype.ValueTypeName="color";var Sc=class extends Kn{};Sc.prototype.ValueTypeName="number";var wc=class extends js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)vn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Tr=class extends Kn{InterpolantFactoryMethodLinear(t){return new wc(this.times,this.values,this.getValueSize(),t)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.DefaultInterpolation=bo;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Kn{};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=yo;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Ec=class extends Kn{};Ec.prototype.ValueTypeName="vector";var Tc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],v=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null}}},Gg=new Tc,Ac=class{constructor(t){this.manager=t!==void 0?t:Gg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ac.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rc=class extends yn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}};var Za=new Me,Oh=new W,zh=new W,Cc=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Oh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oh),zh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zh),e.updateMatrixWorld(),Za.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Za),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Za)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Pc=class extends Cc{constructor(){super(new No(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ko=class extends Rc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new Pc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Bc="\\[\\]\\.:\\/",Wg=new RegExp("["+Bc+"]","g"),kc="[^"+Bc+"]",Xg="[^"+Bc.replace("\\.","")+"]",qg=/((?:WC+[\/:])*)/.source.replace("WC",kc),Yg=/(WCOD+)?/.source.replace("WCOD",Xg),$g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kc),Zg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kc),Kg=new RegExp("^"+qg+Yg+$g+Zg+"$"),Jg=["material","materials","bones","map"],Lc=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wg,"")}static parseTrackName(t){let e=Kg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Lc;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var H1=new Float32Array(1);var Ho=class{constructor(t,e,n=0,s=1/0){this.ray=new is(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Ic(t,this,n,e),n.sort(Fh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ic(t[s],this,n,e);return n.sort(Fh),n}};function Fh(i,t){return i.distance-t.distance}function Ic(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)Ic(s[r],t,e,!0)}}var Ar=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Qe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var au={type:"change"},Hc={type:"start"},cu={type:"end"},qo=new is,lu=new Cn,jg=Math.cos(70*Jh.DEG2RAD),Yo=class extends ii{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Jn.ROTATE,MIDDLE:Jn.DOLLY,RIGHT:Jn.PAN},this.touches={ONE:ai.ROTATE,TWO:ai.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(w){w.addEventListener("keydown",yt),this._domElementKeyEvents=w},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",yt),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(au),n.update(),r=s.NONE},this.update=(function(){let w=new W,V=new vn().setFromUnitVectors(t.up,new W(0,1,0)),G=V.clone().invert(),H=new W,Q=new vn,at=new W,mt=2*Math.PI;return function(it=null){let I=n.object.position;w.copy(I).sub(n.target),w.applyQuaternion(V),a.setFromVector3(w),n.autoRotate&&r===s.NONE&&z(S(it)),n.enableDamping?(a.theta+=c.theta*n.dampingFactor,a.phi+=c.phi*n.dampingFactor):(a.theta+=c.theta,a.phi+=c.phi);let j=n.minAzimuthAngle,tt=n.maxAzimuthAngle;isFinite(j)&&isFinite(tt)&&(j<-Math.PI?j+=mt:j>Math.PI&&(j-=mt),tt<-Math.PI?tt+=mt:tt>Math.PI&&(tt-=mt),j<=tt?a.theta=Math.max(j,Math.min(tt,a.theta)):a.theta=a.theta>(j+tt)/2?Math.max(j,a.theta):Math.min(tt,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&M||n.object.isOrthographicCamera?a.radius=q(a.radius):a.radius=q(a.radius*l),w.setFromSpherical(a),w.applyQuaternion(G),I.copy(n.target).add(w),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),h.set(0,0,0));let dt=!1;if(n.zoomToCursor&&M){let _t=null;if(n.object.isPerspectiveCamera){let Tt=w.length();_t=q(Tt*l);let zt=Tt-_t;n.object.position.addScaledVector(_,zt),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let Tt=new W(b.x,b.y,0);Tt.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/l)),n.object.updateProjectionMatrix(),dt=!0;let zt=new W(b.x,b.y,0);zt.unproject(n.object),n.object.position.sub(zt).add(Tt),n.object.updateMatrixWorld(),_t=w.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;_t!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(_t).add(n.object.position):(qo.origin.copy(n.object.position),qo.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(qo.direction))<jg?t.lookAt(n.target):(lu.setFromNormalAndCoplanarPoint(n.object.up,n.target),qo.intersectPlane(lu,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/l)),n.object.updateProjectionMatrix(),dt=!0);return l=1,M=!1,dt||H.distanceToSquared(n.object.position)>o||8*(1-Q.dot(n.object.quaternion))>o||at.distanceToSquared(n.target)>0?(n.dispatchEvent(au),H.copy(n.object.position),Q.copy(n.object.quaternion),at.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",Ot),n.domElement.removeEventListener("pointerdown",Jt),n.domElement.removeEventListener("pointercancel",A),n.domElement.removeEventListener("wheel",vt),n.domElement.removeEventListener("pointermove",D),n.domElement.removeEventListener("pointerup",A),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",yt),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,o=1e-6,a=new Ar,c=new Ar,l=1,h=new W,u=new Yt,f=new Yt,p=new Yt,v=new Yt,g=new Yt,m=new Yt,d=new Yt,y=new Yt,x=new Yt,_=new W,b=new Yt,M=!1,E=[],k={};function S(w){return w!==null?2*Math.PI/60*n.autoRotateSpeed*w:2*Math.PI/60/60*n.autoRotateSpeed}function T(w){let V=Math.abs(w)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*V)}function z(w){c.theta-=w}function X(w){c.phi-=w}let B=(function(){let w=new W;return function(G,H){w.setFromMatrixColumn(H,0),w.multiplyScalar(-G),h.add(w)}})(),N=(function(){let w=new W;return function(G,H){n.screenSpacePanning===!0?w.setFromMatrixColumn(H,1):(w.setFromMatrixColumn(H,0),w.crossVectors(n.object.up,w)),w.multiplyScalar(G),h.add(w)}})(),K=(function(){let w=new W;return function(G,H){let Q=n.domElement;if(n.object.isPerspectiveCamera){let at=n.object.position;w.copy(at).sub(n.target);let mt=w.length();mt*=Math.tan(n.object.fov/2*Math.PI/180),B(2*G*mt/Q.clientHeight,n.object.matrix),N(2*H*mt/Q.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(B(G*(n.object.right-n.object.left)/n.object.zoom/Q.clientWidth,n.object.matrix),N(H*(n.object.top-n.object.bottom)/n.object.zoom/Q.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function P(w){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?l/=w:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Z(w){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?l*=w:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Y(w,V){if(!n.zoomToCursor)return;M=!0;let G=n.domElement.getBoundingClientRect(),H=w-G.left,Q=V-G.top,at=G.width,mt=G.height;b.x=H/at*2-1,b.y=-(Q/mt)*2+1,_.set(b.x,b.y,1).unproject(n.object).sub(n.object.position).normalize()}function q(w){return Math.max(n.minDistance,Math.min(n.maxDistance,w))}function st(w){u.set(w.clientX,w.clientY)}function ut(w){Y(w.clientX,w.clientX),d.set(w.clientX,w.clientY)}function ft(w){v.set(w.clientX,w.clientY)}function J(w){f.set(w.clientX,w.clientY),p.subVectors(f,u).multiplyScalar(n.rotateSpeed);let V=n.domElement;z(2*Math.PI*p.x/V.clientHeight),X(2*Math.PI*p.y/V.clientHeight),u.copy(f),n.update()}function gt(w){y.set(w.clientX,w.clientY),x.subVectors(y,d),x.y>0?P(T(x.y)):x.y<0&&Z(T(x.y)),d.copy(y),n.update()}function wt(w){g.set(w.clientX,w.clientY),m.subVectors(g,v).multiplyScalar(n.panSpeed),K(m.x,m.y),v.copy(g),n.update()}function Lt(w){Y(w.clientX,w.clientY),w.deltaY<0?Z(T(w.deltaY)):w.deltaY>0&&P(T(w.deltaY)),n.update()}function It(w){let V=!1;switch(w.code){case n.keys.UP:w.ctrlKey||w.metaKey||w.shiftKey?X(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):K(0,n.keyPanSpeed),V=!0;break;case n.keys.BOTTOM:w.ctrlKey||w.metaKey||w.shiftKey?X(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):K(0,-n.keyPanSpeed),V=!0;break;case n.keys.LEFT:w.ctrlKey||w.metaKey||w.shiftKey?z(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):K(n.keyPanSpeed,0),V=!0;break;case n.keys.RIGHT:w.ctrlKey||w.metaKey||w.shiftKey?z(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):K(-n.keyPanSpeed,0),V=!0;break}V&&(w.preventDefault(),n.update())}function Wt(w){if(E.length===1)u.set(w.pageX,w.pageY);else{let V=$(w),G=.5*(w.pageX+V.x),H=.5*(w.pageY+V.y);u.set(G,H)}}function Zt(w){if(E.length===1)v.set(w.pageX,w.pageY);else{let V=$(w),G=.5*(w.pageX+V.x),H=.5*(w.pageY+V.y);v.set(G,H)}}function Vt(w){let V=$(w),G=w.pageX-V.x,H=w.pageY-V.y,Q=Math.sqrt(G*G+H*H);d.set(0,Q)}function he(w){n.enableZoom&&Vt(w),n.enablePan&&Zt(w)}function nt(w){n.enableZoom&&Vt(w),n.enableRotate&&Wt(w)}function Et(w){if(E.length==1)f.set(w.pageX,w.pageY);else{let G=$(w),H=.5*(w.pageX+G.x),Q=.5*(w.pageY+G.y);f.set(H,Q)}p.subVectors(f,u).multiplyScalar(n.rotateSpeed);let V=n.domElement;z(2*Math.PI*p.x/V.clientHeight),X(2*Math.PI*p.y/V.clientHeight),u.copy(f)}function Dt(w){if(E.length===1)g.set(w.pageX,w.pageY);else{let V=$(w),G=.5*(w.pageX+V.x),H=.5*(w.pageY+V.y);g.set(G,H)}m.subVectors(g,v).multiplyScalar(n.panSpeed),K(m.x,m.y),v.copy(g)}function ee(w){let V=$(w),G=w.pageX-V.x,H=w.pageY-V.y,Q=Math.sqrt(G*G+H*H);y.set(0,Q),x.set(0,Math.pow(y.y/d.y,n.zoomSpeed)),P(x.y),d.copy(y);let at=(w.pageX+V.x)*.5,mt=(w.pageY+V.y)*.5;Y(at,mt)}function Ut(w){n.enableZoom&&ee(w),n.enablePan&&Dt(w)}function Se(w){n.enableZoom&&ee(w),n.enableRotate&&Et(w)}function Jt(w){n.enabled!==!1&&(E.length===0&&(n.domElement.setPointerCapture(w.pointerId),n.domElement.addEventListener("pointermove",D),n.domElement.addEventListener("pointerup",A)),R(w),w.pointerType==="touch"?Ct(w):rt(w))}function D(w){n.enabled!==!1&&(w.pointerType==="touch"?At(w):bt(w))}function A(w){F(w),E.length===0&&(n.domElement.releasePointerCapture(w.pointerId),n.domElement.removeEventListener("pointermove",D),n.domElement.removeEventListener("pointerup",A)),n.dispatchEvent(cu),r=s.NONE}function rt(w){let V;switch(w.button){case 0:V=n.mouseButtons.LEFT;break;case 1:V=n.mouseButtons.MIDDLE;break;case 2:V=n.mouseButtons.RIGHT;break;default:V=-1}switch(V){case Jn.DOLLY:if(n.enableZoom===!1)return;ut(w),r=s.DOLLY;break;case Jn.ROTATE:if(w.ctrlKey||w.metaKey||w.shiftKey){if(n.enablePan===!1)return;ft(w),r=s.PAN}else{if(n.enableRotate===!1)return;st(w),r=s.ROTATE}break;case Jn.PAN:if(w.ctrlKey||w.metaKey||w.shiftKey){if(n.enableRotate===!1)return;st(w),r=s.ROTATE}else{if(n.enablePan===!1)return;ft(w),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Hc)}function bt(w){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;J(w);break;case s.DOLLY:if(n.enableZoom===!1)return;gt(w);break;case s.PAN:if(n.enablePan===!1)return;wt(w);break}}function vt(w){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(w.preventDefault(),n.dispatchEvent(Hc),Lt(w),n.dispatchEvent(cu))}function yt(w){n.enabled===!1||n.enablePan===!1||It(w)}function Ct(w){switch(O(w),E.length){case 1:switch(n.touches.ONE){case ai.ROTATE:if(n.enableRotate===!1)return;Wt(w),r=s.TOUCH_ROTATE;break;case ai.PAN:if(n.enablePan===!1)return;Zt(w),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case ai.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;he(w),r=s.TOUCH_DOLLY_PAN;break;case ai.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;nt(w),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Hc)}function At(w){switch(O(w),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;Et(w),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;Dt(w),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Ut(w),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Se(w),n.update();break;default:r=s.NONE}}function Ot(w){n.enabled!==!1&&w.preventDefault()}function R(w){E.push(w.pointerId)}function F(w){delete k[w.pointerId];for(let V=0;V<E.length;V++)if(E[V]==w.pointerId){E.splice(V,1);return}}function O(w){let V=k[w.pointerId];V===void 0&&(V=new Yt,k[w.pointerId]=V),V.set(w.pageX,w.pageY)}function $(w){let V=w.pointerId===E[0]?E[1]:E[0];return k[V]}n.domElement.addEventListener("contextmenu",Ot),n.domElement.addEventListener("pointerdown",Jt),n.domElement.addEventListener("pointercancel",A),n.domElement.addEventListener("wheel",vt,{passive:!1}),this.update()}};var we={uT:{value:0},uN:{value:0},uGrow:{value:0},uFold:{value:0},uFocus:{value:new W(0,0,60)},uRect:{value:new Ve(-640,-570,500,500)},uCut:{value:new Ve(0,0,-1,0)},uHQ:{value:0},uDet:{value:new W(0,0,1)}},hu=`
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
`,uu=`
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
`,Qg=`
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
 q=instanceMatrix*q; vId=fract(aId+iPh*.731);
#endif
 vW=(modelMatrix*q).xyz;}
`,t1=`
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
`,e1=`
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
`,n1=`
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
`;function wn(i={}){let t=new Bo({vertexColors:!0,roughness:i.rough??.78,metalness:i.metal??0,envMapIntensity:1,side:i.double?Pn:ni});return t.defines=Object.assign(t.defines||{},i.defs||{}),t.onBeforeCompile=e=>{Object.assign(e.uniforms,we),e.vertexShader=hu+e.vertexShader.replace("#include <begin_vertex>",uu).replace("#include <color_vertex>",`#include <color_vertex>
#ifdef INST
 vColor*=mix(vec3(1.),iCol,aTint);
#endif`).replace("#include <project_vertex>",`#include <project_vertex>
`+Qg),e.fragmentShader=t1+e.fragmentShader.replace("#include <color_fragment>",e1).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 if(gR>=0.) roughnessFactor=gR;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 if(gM>=0.) metalnessFactor=gM;`).replace("#include <opaque_fragment>",n1)},t.customProgramCacheKey=()=>"pbr"+JSON.stringify(i.defs||{}),t}function Vc(i={}){let t=new Sr({depthPacking:Nc});return t.defines=Object.assign(t.defines||{},i.defs||{}),t.onBeforeCompile=e=>{Object.assign(e.uniforms,we),e.vertexShader=hu+e.vertexShader.replace("#include <begin_vertex>",uu)},t.customProgramCacheKey=()=>"dep"+JSON.stringify(i.defs||{}),t}var cs={blending:Rr,blendEquation:_i,blendSrc:ts,blendDst:es,blendSrcAlpha:Cr,blendDstAlpha:Qs,transparent:!0,depthWrite:!1},fu={...cs,blendDst:Qs},$o=class{constructor(t,e){this.r=t,this.samples=e;let n={minFilter:xn,magFilter:xn};this.rt=new Sn(4,4,{...n,samples:e,depthTexture:new Js(4,4,ei)}),this.r2=new Sn(4,4,{...n,depthBuffer:!1});let s="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",r={depthTest:!1,depthWrite:!1};this.m=new Ne({uniforms:{tC:{value:this.rt.texture},tD:{value:this.rt.depthTexture},uR:{value:new Yt(1,1)},uNF:{value:new Yt(1,100)},uP:{value:1},uN:we.uN,uIn:{value:0},uInk:{value:0},tB:{value:null},uBl:{value:0},tD2:{value:null},tA:{value:null},uAO:{value:0},uTilt:{value:0},uPx:{value:1}},vertexShader:s,...r,fragmentShader:`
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
}`}),this.f=new Ne({uniforms:{t:{value:this.r2.texture},uR:this.m.uniforms.uR},vertexShader:s,...r,fragmentShader:`
varying vec2 v; uniform sampler2D t; uniform vec2 uR;
void main(){ vec2 px=1./uR; vec4 c=texture2D(t,v);
 float a=texture2D(t,v+vec2(-.5,-.5)*px).a,b=texture2D(t,v+vec2(.5,-.5)*px).a,d=texture2D(t,v+vec2(-.5,.5)*px).a,e=texture2D(t,v+vec2(.5,.5)*px).a;
 float lo=min(c.a,min(min(a,b),min(d,e))),hi=max(c.a,max(max(a,b),max(d,e)));
 if(hi-lo<.035){gl_FragColor=vec4(c.rgb,1.);return;}
 vec2 g=vec2(-((a+b)-(d+e)),(a+d)-(b+e)); float q=max((a+b+d+e)*.03,.008); g=clamp(g/(min(abs(g.x),abs(g.y))+q),-6.,6.)*px;
 vec3 m=.5*(texture2D(t,v+g*(1./3.-.5)).rgb+texture2D(t,v+g*(2./3.-.5)).rgb);
 vec4 n1=texture2D(t,v-g*.5),n2=texture2D(t,v+g*.5); vec3 n=m*.5+.25*(n1.rgb+n2.rgb); float l=dot(n,vec3(.299,.587,.114));
 gl_FragColor=vec4(l<lo||l>hi?m:n,1.); }`}),this.a1=new Sn(4,4,{...n,depthBuffer:!1}),this.ap=new Ne({uniforms:{tD:{value:this.rt.depthTexture},uR:this.m.uniforms.uR,uNF:this.m.uniforms.uNF,uPx:this.m.uniforms.uPx},vertexShader:s,...r,fragmentShader:`
varying vec2 v; uniform sampler2D tD; uniform vec2 uR,uNF; uniform float uPx;
float lz(vec2 u){float d=texture2D(tD,u).x*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-d*(uNF.y-uNF.x));}
void main(){ vec2 px=1./uR; float z=lz(v),w0=1./z,o=0.; vec2 g=mod(floor(gl_FragCoord.xy),4.); float n=(g.x+g.y*4.)/16.;
 for(int i=0;i<7;i++){ float a=(float(i)+n)*.4488,R=.3+1.9*fract(float(i)*.618+n); vec2 q=vec2(cos(a),sin(a))*clamp(R*uPx/z,1.5,60.)*px;
  float za=lz(v+q),zb=lz(v-q),dd=((1./za+1./zb)*.5-w0)*z*z/R; float jump=max(abs(za-z),abs(zb-z))/R; o+=clamp(dd-.05,0.,.8)*(1.-smoothstep(1.6,3.4,jump)); }
 gl_FragColor=vec4(clamp(o*.42,0.,.8)); }`}),this.a2=this.a1.clone(),this.a4=new Ne({uniforms:{t:{value:this.a1.texture},d:{value:new Yt}},vertexShader:s,...r,fragmentShader:"varying vec2 v;uniform sampler2D t;uniform vec2 d;void main(){gl_FragColor=(texture2D(t,v+d*vec2(-.5,-.5))+texture2D(t,v+d*vec2(1.5,-.5))+texture2D(t,v+d*vec2(-.5,1.5))+texture2D(t,v+d*vec2(1.5,1.5)))*.25;}"}),this.b1=new Sn(4,4,{...n,depthBuffer:!1,type:ns}),this.b2=this.b1.clone(),this.t1=this.b1.clone(),this.bloom=!1,this.tilt=0,this.ao=1,this.gl=1,this.aoOK=!0,this.cp=new Ne({uniforms:{t:{value:this.rt.texture}},vertexShader:s,...r,fragmentShader:"varying vec2 v;uniform sampler2D t;void main(){gl_FragColor=vec4(texture2D(t,v).rgb,1.);}"}),this.bp=new Ne({uniforms:{t:{value:this.rt.texture},uN:we.uN},vertexShader:s,...r,fragmentShader:"varying vec2 v;uniform sampler2D t;uniform float uN;void main(){vec3 c=texture2D(t,v).rgb;float l=max(c.r,max(c.g,c.b));float th=mix(.93,.55,uN);gl_FragColor=vec4(c*smoothstep(th,th+.25,l),1.);}"}),this.bb=new Ne({uniforms:{t:{value:null},d:{value:new Yt}},vertexShader:s,...r,fragmentShader:"varying vec2 v;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.07;gl_FragColor=vec4(c,1.);}"}),this.s=new ss,this.q=new ve(new ri(2,2),this.m),this.q.frustumCulled=!1,this.s.add(this.q),this.c=new Zs,this.smooth=!0}aa(t){this.samples=this.rt.samples=t,this.rt.dispose()}size(t,e,n){this.rt.setSize(t,e),this.r2.setSize(t,e),this.bw=Math.max(1,t>>2),this.bh=Math.max(1,e>>2),this.b1.setSize(this.bw,this.bh),this.b2.setSize(this.bw,this.bh),this.t1.setSize(this.bw,this.bh);for(let s of[this.a1,this.a2])s.setSize(Math.max(1,t>>1),Math.max(1,e>>1));this.a4.uniforms.d.value.set(1/this.a1.width,1/this.a1.height),this.m.uniforms.uR.value.set(t,e),this.m.uniforms.uP.value=n}render(t,e){this.m.uniforms.uNF.value.set(e.near,e.far);let n=this.r;n.setRenderTarget(this.rt),n.render(t,e);let s=this.m.uniforms,r=this.q,o=(a,c)=>{r.material=this.bb;for(let l=0;l<c;l++)this.bb.uniforms.t.value=a.texture,this.bb.uniforms.d.value.set((1+l)/this.bw,0),n.setRenderTarget(this.b2),n.render(this.s,this.c),this.bb.uniforms.t.value=this.b2.texture,this.bb.uniforms.d.value.set(0,(1+l)/this.bh),n.setRenderTarget(a),n.render(this.s,this.c)};s.uAO.value=this.bloom&&this.aoOK?this.ao:0,s.uPx.value=this.bh*2/Math.tan(e.fov*Math.PI/360),s.uTilt.value=this.bloom?this.tilt:0,s.uBl.value=this.bloom?.8*this.gl:0,this.bloom&&s.uAO.value>0&&(r.material=this.ap,n.setRenderTarget(this.a1),n.render(this.s,this.c),r.material=this.a4,n.setRenderTarget(this.a2),n.render(this.s,this.c),s.tA.value=this.a2.texture),this.bloom&&(r.material=this.bp,n.setRenderTarget(this.b1),n.render(this.s,this.c),o(this.b1,3),s.tB.value=this.b1.texture,this.tilt>0&&(r.material=this.cp,n.setRenderTarget(this.t1),n.render(this.s,this.c),o(this.t1,1),s.tD2.value=this.t1.texture)),this.q.material=this.m,n.setRenderTarget(this.smooth?this.r2:null),n.render(this.s,this.c),this.smooth&&(this.q.material=this.f,n.setRenderTarget(null),n.render(this.s,this.c))}};var Ir=new Set,Gc=[],Wc=!1,xu=0,Kc=0;function Jc(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length;Ir.size&&Ir.clear(),xu=Kc=0;let r=_u(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a=0,c=0,l=0;if(n&&(r=c1(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let f=e;f<s;f+=e){let p=i[f],v=i[f+1];p<a&&(a=p),v<c&&(c=v),p>h&&(h=p),v>u&&(u=v)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}for(du(r,o,a,c,l);Gc.length;)du(Gc.pop(),o,a,c,l);return o}function _u(i,t,e,n,s){let r=null,o=b1(i,t,e,n);if(xu+=s?Math.abs(o):-Math.abs(o),s===o>0)for(let a=t;a<e;a+=n)r=gu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=gu(a/n|0,i[a],i[a+1],r);return r&&Dr(r,r.next)&&(Ur(r),r=r.next),r}function hs(i,t=i){let e=t===i,n=i,s;do s=!1,n!==n.next&&(Ir.size===0||!Ir.has(n))&&(Dr(n,n.next)||Ue(n.prev,n,n.next)===0)?((e||n===t)&&(t=n.prev),Wc=!0,Ur(n),n=n.prev,s=!0):(e||n!==t)&&(n=n.next,s=!e);while(s||n!==t);return t}function du(i,t,e,n,s){s&&m1(i,e,n,s);let r=i,o=!1,a=s?i1(i):!1,c=0;for(;i.prev!==i.next;){let l=i.prev,h=i.next,u=Ue(l,i,h);if(u<0&&(a||(s?r1(i,e,n,s):s1(i)))){t.push(l.i,i.i,h.i),c-=u,Ur(i),i=h,r=h;continue}if(a=!1,i=h,i===r){if(Wc=!1,i=hs(i),Wc){r=i;continue}if(!o){i=o1(i,t),r=i,o=!0;continue}a1(i);break}}Kc+=c}function i1(i){let t=i;do{if(Ue(t.prev,t,t.next)>=0)return!1;t=t.next}while(t!==i);return!0}function s1(i){let t=i.prev,e=i,n=i.next,s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),p=Math.max(a,c,l),v=n.next;for(;v!==t;){if(v.x>=h&&v.x<=f&&v.y>=u&&v.y<=p&&!(s===v.x&&a===v.y)&&jo(s,a,r,c,o,l,v.x,v.y)&&Ue(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function r1(i,t,e,n){let s=i.prev,r=i,o=i.next,a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(a,c,l),v=Math.min(h,u,f),g=Math.max(a,c,l),m=Math.max(h,u,f),d=$c(p,v,t,e,n),y=$c(g,m,t,e,n),x=i.prevZ;for(;x&&x.z>=d;){if(x.x>=p&&x.x<=g&&x.y>=v&&x.y<=m&&x!==o&&!(a===x.x&&h===x.y)&&jo(a,h,c,u,l,f,x.x,x.y)&&Ue(x.prev,x,x.next)>=0)return!1;x=x.prevZ}let _=i.nextZ;for(;_&&_.z<=y;){if(_.x>=p&&_.x<=g&&_.y>=v&&_.y<=m&&_!==o&&!(a===_.x&&h===_.y)&&jo(a,h,c,u,l,f,_.x,_.y)&&Ue(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function o1(i,t){let e=i,n=!1;do{let s=e.prev,r=e.next.next;bu(s,e,e.next,r,!1)&&Nr(s,r)&&Nr(r,s)&&(t.push(s.i,e.i,r.i),Kc+=Math.abs(Ue(s,e,r)),Ur(e),Ur(e.next),e=i=r,n=!0),e=e.next}while(e!==i);return n?hs(e):e}function a1(i){let t=i;do{let e=t.next.next;for(;e!==t.prev;){if(t.i!==e.i&&_1(t,e)){let n=Mu(t,e);t=hs(t,t.next),n=hs(n,n.next),Gc.push(n,t);return}e=e.next}t=t.next}while(t!==i)}var Xc=!1;function c1(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=_u(i,a,c,n,!1);l===l.next&&Ir.add(l),s.push(x1(l))}s.sort(l1),u1(i.length/n,t.length),yu(e,e),Xc=!0;for(let r=0;r<s.length;r++)e=h1(s[r],e);return Xc=!1,hs(e)}function l1(i,t){return i.x-t.x||i.y-t.y||(i.next.y-i.y)/(i.next.x-i.x)-(t.next.y-t.y)/(t.next.x-t.x)}function h1(i,t){let e=d1(i,t);if(!e)return t;let n=Mu(e,i),s=n.next;yu(e,s.next),hs(n.prev,n);let r=e.prev;return Ue(r,e,i)===0&&(r.x-e.x)*(i.x-e.x)+(r.y-e.y)*(i.y-e.y)<0?e:hs(e,e.next)}var vu=16,ke=new Float64Array(0),Jo=0,qc=[],Yc=[];function u1(i,t){let e=Math.ceil((i+2*t)/vu)+t+2;ke.length<e*4&&(ke=new Float64Array(e*4)),Jo=0}function yu(i,t){let e=i;do{let n=Jo++;qc[n]=e;let s=e.x,r=e.y,o=e.x,a=e.y,c=0;do{let h=e.next;e.z=n,h.x<s&&(s=h.x),h.x>o&&(o=h.x),h.y<r&&(r=h.y),h.y>a&&(a=h.y),e=h}while(++c<vu&&e!==t);Yc[n]=e;let l=n*4;ke[l]=s,ke[l+1]=r,ke[l+2]=o,ke[l+3]=a}while(e!==t)}function f1(i,t){let e=i.z*4;t.x<ke[e]&&(ke[e]=t.x),t.y<ke[e+1]&&(ke[e+1]=t.y),t.x>ke[e+2]&&(ke[e+2]=t.x),t.y>ke[e+3]&&(ke[e+3]=t.y)}function pu(i){let t=Yc[i];for(;t.prev.next!==t;)t=t.next;return Yc[i]=t,t}function mu(i){let t=qc[i];for(;t.prev.next!==t;)t=t.next;return qc[i]=t,t}function d1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Dr(i,e))return e;for(let f=0,p=0;f<Jo;f++,p+=4){if(s<ke[p+1]||s>ke[p+3]||ke[p]>n||ke[p+2]<=r)continue;let v=pu(f);e=mu(f);do{if(Dr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=n&&g>r&&(r=g,o=e.x<e.next.x?e:e.next,g===n))return o}e=e.next}while(e!==v)}if(!o)return null;let a=o.x,c=o.y,l=Math.min(s,c),h=Math.max(s,c),u=1/0;for(let f=0,p=0;f<Jo;f++,p+=4){if(ke[p+2]<a||ke[p]>n||ke[p+3]<l||ke[p+1]>h)continue;let v=pu(f);e=mu(f);do{if(n>=e.x&&e.x>=a&&n!==e.x&&jo(s<c?n:r,s,a,c,s<c?r:n,s,e.x,e.y)){let g=Math.abs(s-e.y)/(n-e.x);(Nr(e,i)||e.y===s&&e.next.y===s&&e.next.x>n)&&(g<u||g===u&&(e.x>o.x||e.x===o.x&&p1(o,e)))&&(o=e,u=g)}e=e.next}while(e!==v)}return o}function p1(i,t){return Ue(i.prev,i,t.prev)<0&&Ue(t.next,i,i.next)<0}var In=[],nr=[],ls=new Uint32Array(0),Pr=new Uint32Array(0),Lr=new Uint32Array(256);function m1(i,t,e,n){let s=i,r=0;do s.z=$c(s.x,s.y,t,e,n),In[r++]=s,s=s.next;while(s!==i);g1(r);let o=null;for(let a=0;a<r;a++){let c=In[a];c.prevZ=o,o&&(o.nextZ=c),o=c}o.nextZ=null,In.fill(null,0,r),nr.fill(null,0,r)}function g1(i){if(i<=32){for(let t=1;t<i;t++){let e=In[t],n=e.z,s=t-1;for(;s>=0&&In[s].z>n;)In[s+1]=In[s],s--;In[s+1]=e}return}ls.length<i&&(ls=new Uint32Array(i),Pr=new Uint32Array(i),nr=new Array(i));for(let t=0;t<i;t++)ls[t]=In[t].z;Zo(i,In,ls,nr,Pr,0),Zo(i,nr,Pr,In,ls,8),Zo(i,In,ls,nr,Pr,16),Zo(i,nr,Pr,In,ls,24)}function Zo(i,t,e,n,s,r){Lr.fill(0);for(let a=0;a<i;a++)Lr[e[a]>>>r&255]++;let o=0;for(let a=0;a<256;a++){let c=Lr[a];Lr[a]=o,o+=c}for(let a=0;a<i;a++){let c=e[a],l=Lr[c>>>r&255]++;n[l]=t[a],s[l]=c}}function $c(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function x1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function jo(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function _1(i,t){let e=Dr(i,t)&&Ue(i.prev,i,i.next)>0&&Ue(t.prev,t,t.next)>0;return i.next.i!==t.i&&(e||Nr(i,t)&&Nr(t,i)&&(Ue(i.prev,i,t.prev)!==0||Ue(i,t.prev,t)!==0))&&!v1(i,t)&&(e||y1(i,t))}function Ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Dr(i,t){return i.x===t.x&&i.y===t.y}function bu(i,t,e,n,s=!0){let r=Ue(i,t,e),o=Ue(i,t,n),a=Ue(e,n,i),c=Ue(e,n,t);return(r>0&&o<0||r<0&&o>0)&&(a>0&&c<0||a<0&&c>0)?!0:s?!!(r===0&&Ko(i,e,t)||o===0&&Ko(i,n,t)||a===0&&Ko(e,i,n)||c===0&&Ko(e,t,n)):!1}function Ko(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function v1(i,t){let e=Math.min(i.x,t.x),n=Math.max(i.x,t.x),s=Math.min(i.y,t.y),r=Math.max(i.y,t.y),o=i;do{let a=o.next;if(o.x>n&&a.x>n||o.x<e&&a.x<e||o.y>r&&a.y>r||o.y<s&&a.y<s){o=a;continue}if(o.i!==i.i&&a.i!==i.i&&o.i!==t.i&&a.i!==t.i&&bu(o,a,i,t))return!0;o=a}while(o!==i);return!1}function Nr(i,t){return Ue(i.prev,i,i.next)<0?Ue(i,t,i.next)>=0&&Ue(i,i.prev,t)>=0:Ue(i,t,i.prev)<0||Ue(i,i.next,t)<0}function y1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do{let o=e.next;e.y>r!=o.y>r&&s<(o.x-e.x)*(r-e.y)/(o.y-e.y)+e.x&&(n=!n),e=o}while(e!==i);return n}function Mu(i,t){let e=Zc(i.i,i.x,i.y),n=Zc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function gu(i,t,e,n){let s=Zc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ur(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ),Xc&&f1(i.prev,i.next)}function Zc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function b1(i,t,e,n){let s=i[t+1],r=0;for(let o=t,a=e-n;o<e;o+=n)r+=(i[a]-i[o])*(i[o+1]-s+(i[a+1]-s)),a=o;return r}var Qo=new $t,jc={},us=i=>Array.isArray(i)?i:jc[i]?jc[i]:(Qo.set(i),jc[i]=[Qo.r,Qo.g,Qo.b]),Qc=1,ci=()=>(Qc=(Qc*.61803398875+.137)%1,.04+Qc*.92),Ht=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[],this.w=[],this.ct=[],this.x=[],this.t=[],this.sw=[],this.ctr=[9999,0],this.tint=0,this.swing=0,this.M=null,this.bev=0,this.fine=[]}at(t,e){return this.ctr=[t,e],this}xf(t=0,e=0,n=0,s=0){return this.M=[t,e,n,Math.cos(s),Math.sin(s)],this}v(t,e,n,s,r,o,a,c,l){let h=this.M;if(h){let u=t*h[3]+n*h[4],f=-t*h[4]+n*h[3];t=u+h[0],e+=h[1],n=f+h[2];let p=s*h[3]+o*h[4],v=-s*h[4]+o*h[3];s=p,o=v}return this.p.push(t,e,n),this.n.push(s,r,o),this.c.push(a[0],a[1],a[2]),this.i.push(c),this.ct.push(this.ctr[0],this.ctr[1]),this.t.push(this.tint),this.sw.push(this.swing),l?this.w.push(l[0],l[1],l[2],l[3]):this.w.push(0,0,0,0),this.p.length/3-1}quad(t,e,n,s,r,o={}){let a=e[0]-t[0],c=e[1]-t[1],l=e[2]-t[2],h=s[0]-t[0],u=s[1]-t[1],f=s[2]-t[2],p=c*f-l*u,v=l*h-a*f,g=a*u-c*h,m=Math.hypot(p,v,g)||1;p/=m,v/=m,g/=m,o.n&&([p,v,g]=o.n),r=us(r);let d=o.id??ci(),y=o.w||[],x=this.v(...t,p,v,g,r,d,y[0]),_=this.v(...e,p,v,g,r,d,y[1]),b=this.v(...n,p,v,g,r,d,y[2]),M=this.v(...s,p,v,g,r,d,y[3]);return this.x.push(x,_,b,x,b,M),this}tri(t,e,n,s,r={}){let o=e[0]-t[0],a=e[1]-t[1],c=e[2]-t[2],l=n[0]-t[0],h=n[1]-t[1],u=n[2]-t[2],f=a*u-c*h,p=c*l-o*u,v=o*h-a*l,g=Math.hypot(f,p,v)||1;s=us(s);let m=r.id??ci(),d=[f/g,p/g,v/g];return this.x.push(this.v(...t,...d,s,m),this.v(...e,...d,s,m),this.v(...n,...d,s,m)),this}box(t,e,n,s,r,o,a,c={}){let l=c.r||0,h=Math.cos(l),u=Math.sin(l),f=s/2,p=o/2,v=e,g=e+r,m=f*(c.tx??1),d=p*(c.tz??1),y=c.sh||0,x=(k,S,T)=>[t+k*h+T*u,S,n-k*u+T*h],_=c.top||a,b=c.win||0,M=Math.round(c.seed??Math.random()*90);if(this.bev&&!b&&c.topId===void 0&&!c.bot){let k=Math.min(this.bev,Math.min(s,r,o)*.24);if(k>.012){let S=[x(-f,v,p),x(f,v,p),x(f,v,-p),x(-f,v,-p),x(-m+y,g,d),x(m+y,g,d),x(m+y,g,-d),x(-m+y,g,-d)],T=[[0,1,5,4,a],[1,2,6,5,c.front||a],[2,3,7,6,a],[3,0,4,7,c.back||a],[4,5,6,7,_]],z=ci(),X={},B=[],N=(P,Z,Y)=>{let q=Math.hypot(Z[0]-P[0],Z[1]-P[1],Z[2]-P[2])||1,st=Math.min(Y,q*.4)/q;return[(Z[0]-P[0])*st,(Z[1]-P[1])*st,(Z[2]-P[2])*st]};T.forEach((P,Z)=>{let[Y,q,,st]=P.slice(0,4).map(It=>S[It]),ut=[q[0]-Y[0],q[1]-Y[1],q[2]-Y[2]],ft=[st[0]-Y[0],st[1]-Y[1],st[2]-Y[2]],J=[ut[1]*ft[2]-ut[2]*ft[1],ut[2]*ft[0]-ut[0]*ft[2],ut[0]*ft[1]-ut[1]*ft[0]],gt=Math.hypot(...J)||1;J=J.map(It=>It/gt),B.push(J);let wt=us(P[4]),Lt=[0,1,2,3].map(It=>{let Wt=S[P[It]],Zt=S[P[(It+1)%4]],Vt=S[P[(It+3)%4]],he=Z<4&&It<2,nt=he?It===0?N(Wt,Zt,k):[0,0,0]:N(Wt,Zt,k),Et=he?It===1?N(Wt,Vt,k):[0,0,0]:N(Wt,Vt,k),Dt=[Wt[0]+nt[0]+Et[0],Wt[1]+nt[1]+Et[1],Wt[2]+nt[2]+Et[2]];return X[Z+"_"+P[It]]=this.v(...Dt,...J,wt,z)});this.x.push(Lt[0],Lt[1],Lt[2],Lt[0],Lt[2],Lt[3])});let K=(P,Z,Y,q)=>{let st=X[P+"_"+q],ut=X[P+"_"+Y],ft=X[Z+"_"+Y],J=X[Z+"_"+q];this.x.push(st,ut,ft,st,ft,J)};K(0,1,1,5),K(1,2,2,6),K(2,3,3,7),K(3,0,0,4),K(0,4,5,4),K(1,4,6,5),K(2,4,7,6),K(3,4,4,7);for(let[P,Z,Y]of[[4,3,0],[5,0,1],[6,1,2],[7,2,3]])this.x.push(X[Z+"_"+P],X[Y+"_"+P],X["4_"+P]);return this}}let E=k=>b?[[0,0,M,b],[k,0,M,b],[k,r,M,b],[0,r,M,b]]:null;return this.quad(x(-f,v,p),x(f,v,p),x(m+y,g,d),x(-m+y,g,d),a,{w:E(s)}),this.quad(x(f,v,-p),x(-f,v,-p),x(-m+y,g,-d),x(m+y,g,-d),a,{w:E(s)}),this.quad(x(f,v,p),x(f,v,-p),x(m+y,g,-d),x(m+y,g,d),c.front||a,{w:E(o)}),this.quad(x(-f,v,-p),x(-f,v,p),x(-m+y,g,d),x(-m+y,g,-d),c.back||a,{w:E(o)}),this.quad(x(-m+y,g,d),x(m+y,g,d),x(m+y,g,-d),x(-m+y,g,-d),_,c.topId!==void 0?{id:c.topId}:{}),c.bot&&this.quad(x(-f,v,-p),x(f,v,-p),x(f,v,p),x(-f,v,p),a),this}bevel(t,e,n,s,r={}){let o=0,a=t.length;for(let _=0;_<a;_++){let[b,M]=t[(_+a-1)%a],[E,k]=t[_];o+=b*k-E*M}o>0&&(t=t.slice().reverse());let c=r.b||.35,l=[];for(let _=0;_<a;_++){let b=t[(_+a-1)%a],M=t[_],E=t[(_+1)%a],k=Math.hypot(M[0]-b[0],M[1]-b[1]),S=Math.hypot(E[0]-M[0],E[1]-M[1]);if(k<.05||S<.05)continue;let T=Math.min(c,k*.3),z=Math.min(c,S*.3),X=((M[0]-b[0])*(E[1]-M[1])-(M[1]-b[1])*(E[0]-M[0]))/(k*S);if(Math.abs(X)<.17){l.push(M);continue}l.push([M[0]-(M[0]-b[0])/k*T,M[1]-(M[1]-b[1])/k*T],[M[0]+(E[0]-M[0])/S*z,M[1]+(E[1]-M[1])/S*z])}let h=l.length;if(h<3)return this.prism(t,e,n,s,r);let u=(_,b)=>f(_,_.map((M,E)=>{let k=_[(E+h-1)%h],S=_[(E+1)%h],T=M[0]-k[0],z=M[1]-k[1],X=S[0]-M[0],B=S[1]-M[1],N=Math.hypot(T,z)||1,K=Math.hypot(X,B)||1;T/=N,z/=N,X/=K,B/=K;let P=z+B,Z=-(T+X),Y=Math.hypot(P,Z)||1,q=Math.max(.35,(z*P-T*Z)/Y);return[M[0]+P/Y*b/q,M[1]+Z/Y*b/q]})),f=(_,b)=>{for(let M=0;M<h;M++){let E=(M+1)%h;(_[E][0]-_[M][0])*(b[E][0]-b[M][0])+(_[E][1]-_[M][1])*(b[E][1]-b[M][1])<=0&&(b[M]=b[E]=[(b[M][0]+b[E][0])/2,(b[M][1]+b[E][1])/2])}return b},p=u(l,c),v=r.win||0,g=r.cw??.1,m=2.9+g*2.6,d=Math.round(r.seed??Math.random()*90)+g,y=n-c,x=0;for(let _=0;_<h;_++){let[b,M]=l[_],[E,k]=l[(_+1)%h],S=Math.hypot(E-b,k-M);if(S<.02)continue;let T=typeof s=="function"?s(_):s,z=S>1.6?v:0,X=Math.max(1,Math.round(S/m)),B=x*m,N=(x+X)*m;z&&r.out&&r.out.push({x:b,z:M,tx:(E-b)/S,tz:(k-M)/S,l:S,nc:X,cell:x}),this.quad([b,e,M],[E,e,k],[E,y,k],[b,y,M],T,{w:z?[[B,e,d,z],[N,e,d,z],[N,y,d,z],[B,y,d,z]]:null}),z&&(x+=X);let K=p[_],P=p[(_+1)%h];this.quad([b,y,M],[E,y,k],[P[0],n,P[1]],[K[0],n,K[1]],r.top||T,{})}if(r.top!==null&&this.flat(p,n,r.top||s,r.topW),r.par){let _=this.x.length,b=r.par,M=u(l,c+.24);for(let E=0;E<h;E++){let k=(E+1)%h,S=p[E],T=p[k],z=M[E],X=M[k];this.quad([S[0],n,S[1]],[T[0],n,T[1]],[T[0],n+b,T[1]],[S[0],n+b,S[1]],r.top||s),this.quad([X[0],n,X[1]],[z[0],n,z[1]],[z[0],n+b,z[1]],[X[0],n+b,X[1]],r.top||s),this.quad([S[0],n+b,S[1]],[T[0],n+b,T[1]],[X[0],n+b,X[1]],[z[0],n+b,z[1]],r.cap||"#ffffff")}this.fine.push([_,this.x.length])}return this}prism(t,e,n,s,r={}){let o=0,a=t.length;for(let u=0;u<a;u++){let[f,p]=t[(u+a-1)%a],[v,g]=t[u];o+=f*g-v*p}o>0&&(t=t.slice().reverse());let c=r.win||0,l=Math.round(r.seed??Math.random()*90),h=0;for(let u=0;u<a;u++){let[f,p]=t[u],[v,g]=t[(u+1)%a],m=Math.hypot(v-f,g-p);if(m<.05)continue;let d=typeof s=="function"?s(u):s;this.quad([f,e,p],[v,e,g],[v,n,g],[f,n,p],d,{w:c?[[h,e,l,c],[h+m,e,l,c],[h+m,n,l,c],[h,n,l,c]]:null}),h+=Math.ceil(m/3)*3}return r.top!==null&&this.flat(t,n,r.top||s,r.topW),this}court(t,e,n,s,r={}){let o=bi(t),a=t.map(([f,p])=>[o[0]+(f-o[0])*e,o[1]+(p-o[1])*e]),c=t.length,l=0;for(let f=0;f<c;f++){let[p,v]=t[(f+c-1)%c],[g,m]=t[f];l+=p*m-g*v}this.prism(t,0,n,s,{...r,top:null});let h=ci(),u=ci();this.flat(a,.3,"#b9d29a");for(let f=0;f<c;f++){let p=(f+1)%c,v=t[f],g=t[p],m=a[f],d=a[p],y=Math.hypot(d[0]-m[0],d[1]-m[1]),x=[[v[0],n,v[1]],[g[0],n,g[1]],[d[0],n,d[1]],[m[0],n,m[1]]],_=[[d[0],0,d[1]],[m[0],0,m[1]],[m[0],n,m[1]],[d[0],n,d[1]]],b=[[0,0,44,1],[y,0,44,1],[y,n,44,1],[0,n,44,1]];l>0?(this.quad(x[1],x[0],x[3],x[2],r.top,{id:h}),this.quad(_[1],_[0],_[3],_[2],s,{w:b,id:u})):(this.quad(...x,r.top,{id:h}),this.quad(..._,s,{w:b,id:u}))}return this}flat(t,e,n,s,r){let o=t.flat(),a=Jc(o);n=us(n),r=r??ci();let c=this.p.length/3;for(let[l,h]of t)this.v(l,typeof e=="function"?e(l,h):e,h,0,1,0,n,r,s);for(let l=0;l<a.length;l+=3){let[h,u,f]=[a[l],a[l+1],a[l+2]],[p,v]=t[h],[g,m]=t[u],[d,y]=t[f];(g-p)*(y-v)-(m-v)*(d-p)<0?this.x.push(c+h,c+u,c+f):this.x.push(c+h,c+f,c+u)}return this}cyl(t,e,n,s,r,o,a,c,l={}){c=us(c);let h=ci(),u=l.axis,f=(g,m,d)=>{let y=Math.cos(g)*m,x=Math.sin(g)*m;return u==="z"?[t+y,e+x,n+d]:u==="x"?[t+d,e+y,n+x]:[t+y,e+d,n+x]},p=g=>{let m=Math.cos(g),d=Math.sin(g);return u==="z"?[m,d,0]:u==="x"?[0,m,d]:[m,0,d]},v=this.p.length/3;for(let g=0;g<=a;g++){let m=g/a*Math.PI*2;this.v(...f(m,s,0),...p(m),c,h),this.v(...f(m,r,o),...p(m),c,h)}for(let g=0;g<a;g++){let m=v+g*2;u?this.x.push(m,m+2,m+1,m+1,m+2,m+3):this.x.push(m,m+1,m+2,m+1,m+3,m+2)}if(l.cap!==!1){let g=us(l.capCol||c),m=ci();for(let[d,y,x]of u?[[0,s,-1],[o,r,1]]:[[o,r,1]]){if(y<.01)continue;let _=u==="z"?[0,0,x]:u==="x"?[x,0,0]:[0,1,0],b=this.v(...f(0,0,d),..._,g,m);for(let M=0;M<=a;M++)this.v(...f(M/a*Math.PI*2,y,d),..._,g,m);for(let M=1;M<=a;M++)(u==="z"||u==="x"?x>0:!1)?this.x.push(b,b+M,b+M+1):this.x.push(b,b+M+1,b+M)}}return this}blob(t,e,n,s,r,o,a,c=1,l=1){a=us(a);let h=new zo(1,l),u=h.attributes.position,f=ci(),p=this.p.length/3;for(let v=0;v<u.count;v++){let g=u.getX(v),m=u.getY(v),d=u.getZ(v),y=c===0?1:1+.13*Math.sin(g*5+c)*Math.cos(d*4+c*2)+.08*Math.sin(m*7+c);this.v(t+g*s*y,e+m*r*y,n+d*o*y,g,m,d,a,f),this.x.push(p+v)}return this}ribbon(t,e,n,s,r,o){let a=ln(t,e/2,o),c=ln(t,-e/2,o);r=r??ci();for(let l=0;l<t.length-1;l++)this.quad([a[l][0],n,a[l][1]],[c[l][0],n,c[l][1]],[c[l+1][0],n,c[l+1][1]],[a[l+1][0],n,a[l+1][1]],s,{n:[0,1,0],id:r});return this}disc(t,e,n,s,r,o,a){let c=[];for(let l=0;l<r;l++)c.push([t+Math.cos(l/r*6.2832)*s,n+Math.sin(l/r*6.2832)*s]);return this.flat(c,e,o,null,a)}build(t){let e=new cn,n=(s,r,o,a=Float32Array)=>e.setAttribute(s,new Be(new a(r),o));return n("position",this.p,3),n("normal",this.n,3),n("color",this.c,3),n("aId",this.i,1),t?(n("aTint",this.t,1),n("aSw",this.sw,1)):(n("aW",this.w,4),n("aC",this.ct,2)),e.setIndex(this.p.length/3>65535?new Be(new Uint32Array(this.x),1):new Be(new Uint16Array(this.x),1)),e}};function ln(i,t,e){let n=i.length,s=[];for(let r=0;r<n;r++){let o=i[r?r-1:e?n-2:0],a=i[r],c=i[r<n-1?r+1:e?1:n-1],l=a[0]-o[0],h=a[1]-o[1],u=c[0]-a[0],f=c[1]-a[1],p=Math.hypot(l,h),v=Math.hypot(u,f);p<1e-6?(l=u/v,h=f/v):(l/=p,h/=p),v<1e-6?(u=l,f=h):(u/=v,f/=v);let g=l+u,m=h+f,d=Math.hypot(g,m)||1;g/=d,m/=d;let y=Math.min(1.8,1/Math.max(.3,g*l+m*h));s.push([a[0]+m*t*y,a[1]-g*t*y])}return s}var fs=i=>{let t=[],e=0,n=0;for(let s=0;s<i.length;s+=2)e+=i[s],n+=i[s+1],t.push([e/2,n/2]);return t},bi=i=>{let t=0,e=0,n=0;for(let s=0;s<i.length;s++){let[r,o]=i[(s+i.length-1)%i.length],[a,c]=i[s],l=r*c-a*o;t+=l,e+=(r+a)*l,n+=(o+c)*l}return Math.abs(t)<1e-6?i[0]:[e/(3*t),n/(3*t),Math.abs(t/2)]},ds=i=>()=>(i=Math.imul(i^i>>>15,1|i),i^=i+Math.imul(i^i>>>7,61|i),((i^i>>>14)>>>0)/4294967296);var M1="#2b2a33",ms="#b4d0dc",ae="#ffffff",Dn=(i,t,e,n,s=.22)=>{i.tint=0,i.cyl(t,n,e-s/2,n,n,s,9,M1,{axis:"z",capCol:"#8d8c94"})};function Or(i,t,e,n,s,r,o){i.tint=1,i.box(0,n,0,t,s,e,r||ae,o),i.tint=0}var ir=(i,t,e,n,s,r={})=>{let o=i.tint;i.tint=r.tint?1:0,i.box(t,e,n,.28,.55,.42,s),i.tint=0,i.blob(t+.02,e+.72,n,.15,.17,.14,"#8a5a3c",1,0),i.blob(t-.02,e+.8,n,.155,.12,.15,"#26202a",2,0),r.legs!==!1&&i.box(t+.25,e-.05,n,.5,.16,.36,r.pant||"#5b6377"),i.tint=o},bn={car(){let i=new Ht;i.bev=.07,Or(i,4.2,1.72,.32,.62,ae,{tx:.98,tz:.95}),i.tint=0,i.box(-.25,.94,0,2.5,.56,1.6,ms,{tx:.68,tz:.84}),i.tint=1,i.box(-.27,1.49,0,1.66,.06,1.33,ae),i.tint=0,i.box(2.08,.62,0,.06,.14,1.4,"#fff2c4"),i.box(-2.08,.62,0,.06,.14,1.4,"#d2473f"),i.box(2.06,.36,0,.1,.16,1.6,"#55545e"),i.box(-2.06,.36,0,.1,.16,1.6,"#55545e");for(let t of[1.35,-1.3])for(let e of[.78,-.78])Dn(i,t,e,.32);return i},micro(){let i=new Ht;i.bev=.07,Or(i,4.6,1.75,.36,.75,ae),i.tint=0,i.box(-.12,1.11,0,4.2,.62,1.66,ms,{tx:.9,tz:.9}),i.tint=1,i.box(-.15,1.72,0,3.75,.1,1.5,ae);for(let t of[-1.1,.3])i.box(t,1.11,0,.1,.62,1.68,ae,{tz:.92});i.tint=0,i.box(2.29,.62,0,.05,.16,1.4,"#fff2c4"),i.box(-2.29,.7,0,.05,.3,1.5,"#d2473f");for(let t of[1.45,-1.4])for(let e of[.8,-.8])Dn(i,t,e,.33);return i},cng(){let i=new Ht;i.bev=.07,i.tint=1,i.box(-.35,.3,0,1.9,.62,1.32,ae),i.box(.95,.3,0,.75,.8,.95,ae,{tx:.55,tz:.7}),i.box(-.3,1.62,0,2.05,.1,1.3,ae,{tx:.94,tz:.9}),i.box(-1.24,.9,0,.1,.75,1.3,ae),i.tint=0,i.box(.68,1,0,.06,.62,1.15,ms);for(let t of[.63,-.63]){for(let e=0;e<5;e++)i.box(-1+e*.38,.92,t,.05,.72,.04,"#2f5e41");i.box(-.25,1.24,t,1.7,.05,.04,"#2f5e41")}return ir(i,.28,.75,0,"#7a8fb0"),i.box(1.3,.72,0,.06,.16,.3,"#fff2c4"),i.box(-1.32,.48,0,.05,.14,1.1,"#d2473f"),Dn(i,1.12,0,.24,.16),Dn(i,-.95,.6,.26),Dn(i,-.95,-.6,.26),i},rick(){let i=new Ht;i.bev=.07;let t="#4a4754";i.cyl(1.35,.42,-.03,.42,.42,.06,14,"#5c5966",{axis:"z",capCol:"#cfc9b8"});for(let n of[.56,-.62])i.cyl(-.6,.42,n,.42,.42,.06,14,"#5c5966",{axis:"z",capCol:"#cfc9b8"});i.box(.35,.55,0,2,.06,.06,t),i.box(1.3,.5,0,.08,.72,.06,t),i.box(1.22,1.18,0,.06,.05,.55,t),i.box(.62,.85,0,.3,.08,.2,"#26202a"),i.box(-.62,.5,0,.85,.2,1.02,"#c33b4c",{front:"#e9b23c"}),i.box(-.68,.7,0,.55,.22,.95,"#3f7fae"),i.box(-.98,.7,0,.1,.7,.95,"#e25d8a"),i.tint=1;let e=[[-1.12,.95],[-1.2,1.5],[-1.02,1.92],[-.6,2.08],[-.12,1.98]];for(let n=0;n<4;n++){let[s,r]=e[n],[o,a]=e[n+1];i.quad([s,r,-.54],[s,r,.54],[o,a,.54],[o,a,-.54],n%2?"#ffffff":"#ffd9a8"),i.quad([s,r,.54],[s,r,-.54],[o,a,-.54],[o,a,.54],"#f3e6d8");for(let c of[.54,-.54]){let l=[[s,r,c],[-.62,.95,c],[o,a,c]];c>0?i.tri(l[0],l[1],l[2],"#ffe7c9"):i.tri(l[0],l[2],l[1],"#ffe7c9"),c>0?i.tri(l[0],l[2],l[1],"#ffe7c9"):i.tri(l[0],l[1],l[2],"#ffe7c9")}}return i.tint=0,i.box(-1.06,.5,0,.04,.42,.9,"#f2c54b"),ir(i,-.62,.92,.22,"#d8607e",{pant:"#7d4a78"}),ir(i,-.62,.92,-.22,"#5f9a86"),i.box(.66,.95,0,.3,.6,.38,"#e8e2d2",{sh:.16}),i.blob(.9,1.72,0,.15,.17,.14,"#7a4c31",1,0),i.blob(.88,1.8,0,.155,.11,.15,"#26202a",2,0),i.box(1.02,1.32,0,.5,.08,.4,"#7a4c31"),i.box(.68,.4,.1,.14,.55,.12,"#3f6f9c"),i.box(.8,.32,-.1,.14,.62,.12,"#3f6f9c"),i},auto(){let i=new Ht;i.bev=.07,i.tint=1,i.box(-.3,.34,0,2,.3,1.1,ae),i.box(1,.34,0,.5,.95,.8,ae,{tx:.5}),i.box(-.3,1.72,0,2.3,.08,1.15,ae),i.tint=0;for(let[t,e]of[[.75,.5],[.75,-.5],[-1.3,.5],[-1.3,-.5]])i.box(t,.6,e,.05,1.14,.05,"#6b6876");return ir(i,.4,.72,0,"#8d9cc0"),ir(i,-.55,.72,.25,"#c96f4a"),ir(i,-.55,.72,-.25,"#87a95f"),i.box(-1,.64,0,.14,.7,1.05,"#b3364c"),Dn(i,1.15,0,.26,.12),Dn(i,-.95,.5,.28,.14),Dn(i,-.95,-.5,.28,.14),i},bus(){let i=new Ht;i.bev=.07,Or(i,9.6,2.42,.5,.95,ae),i.tint=0,i.box(0,1.45,0,9.5,.92,2.36,ms),i.tint=1,i.box(0,2.37,0,9.6,.42,2.42,ae);for(let t=-4;t<=4;t++)i.box(t*1.05,1.45,0,.12,.92,2.42,ae);i.tint=0,i.box(0,1.02,0,9.62,.2,2.44,"#f4ead0"),i.box(4.72,1.3,0,.2,1.15,2.2,"#8fa9ba"),i.box(4.8,.72,0,.08,.22,2,"#fff2c4"),i.box(-4.8,.8,0,.06,.3,2.1,"#d2473f"),i.box(2.9,.5,-1.22,.95,1.86,.06,"#4c4a58"),i.box(-1,2.79,0,3,.22,1.6,"#d9d2c2"),i.box(4.7,.42,0,.3,.24,2.4,"#55545e");for(let t of[3.1,-2.9])for(let e of[1.08,-1.08])Dn(i,t,e,.5,.3);return i.box(2.2,1,-1.32,.24,.9,.22,"#3f7fae"),i.blob(2.2,2.05,-1.34,.14,.16,.13,"#7a4c31",1,0),i},truck(){let i=new Ht;i.bev=.07,Or(i,1.7,2.1,.6,1.5,ae,{});let t=i.p;for(let e=0;e<t.length;e+=3)t[e]+=2.5;i.tint=0,i.box(3.2,1.35,0,.4,.6,1.8,ms),i.box(-.75,.75,0,4.7,.2,2.2,"#7b5b45"),i.tint=0;for(let e of[1.06,-1.06])i.box(-.75,.95,e,4.7,.85,.1,"#d9a441");i.box(-3.05,.95,0,.1,.85,2.2,"#c2573f"),i.box(1.55,.95,0,.1,1.1,2.2,"#4f8a6d"),i.box(-.8,.95,0,4.3,.62,1.9,"#b79a6d");for(let e of[2.5,-1.9])for(let n of[.95,-.95])Dn(i,e,n,.46,.28);return i},moto(){let i=new Ht;return i.bev=.07,Dn(i,.62,0,.3,.1),Dn(i,-.6,0,.3,.12),i.tint=1,i.box(.12,.5,0,.62,.28,.26,ae,{tx:.8}),i.tint=0,i.box(-.42,.62,0,.72,.14,.26,"#26202a"),i.box(.55,.55,0,.08,.5,.08,"#6b6876"),i.box(.5,1,0,.06,.05,.62,"#6b6876"),i.box(-.18,.76,0,.26,.56,.4,"#4a6d8c",{sh:.1}),i.box(.14,.66,0,.44,.16,.34,"#5b6377"),i.box(.18,1.08,0,.46,.08,.5,"#4a6d8c"),i.tint=1,i.blob(-.04,1.5,0,.19,.2,.18,ae,1,1),i.tint=0,i.box(-.56,.78,0,.24,.5,.38,"#c96f4a"),i.blob(-.54,1.43,0,.15,.17,.14,"#3b2a2a",1,0),i},amb(){let i=new Ht;i.bev=.07,Or(i,4.9,1.8,.38,.85,ae),i.tint=1,i.box(-.2,1.23,0,4.4,.95,1.74,ae,{tx:.92,tz:.94}),i.tint=0,i.box(2,1.25,0,.3,.55,1.6,ms),i.box(0,.8,0,4.92,.16,1.82,"#d2473f"),i.box(1,2.18,0,.3,.16,1,"#d2473f");for(let t of[.89,-.89])i.box(-.8,1.35,t,.16,.56,.03,"#2f9e68"),i.box(-.8,1.55,t,.56,.16,.03,"#2f9e68");for(let t of[1.5,-1.5])for(let e of[.82,-.82])Dn(i,t,e,.35);return i},person(){let i=new Ht;return i.bev=.07,i.swing=.6,i.cyl(0,0,0,.2,.19,.8,8,"#4d5570",{cap:!1}),i.swing=0,i.tint=1,i.cyl(0,.74,0,.27,.15,.72,8,ae),i.tint=0,i.blob(.01,1.6,0,.17,.185,.17,"#8a5a3c",0,1),i.blob(-.03,1.68,0,.178,.14,.178,"#26202a",0,1),i},woman(){let i=new Ht;return i.bev=.07,i.swing=.4,i.tint=1,i.cyl(0,0,0,.32,.15,1.42,9,ae),i.swing=0,i.tint=0,i.blob(.03,1.55,0,.155,.17,.155,"#94623f",0,1),i.tint=1,i.blob(-.035,1.59,0,.185,.19,.185,"#f0f0f0",0,1),i},student(){let i=new Ht;return i.bev=.07,i.swing=.6,i.cyl(0,0,0,.18,.17,.64,8,"#33405f",{cap:!1}),i.swing=0,i.cyl(0,.6,0,.22,.13,.56,8,"#ffffff"),i.tint=1,i.box(-.2,.66,0,.18,.4,.3,ae),i.tint=0,i.blob(.01,1.3,0,.155,.165,.155,"#8a5a3c",0,1),i.blob(-.03,1.37,0,.162,.125,.162,"#26202a",0,1),i},dog(){let i=new Ht;return i.bev=.07,i.tint=1,i.box(0,.3,0,.62,.25,.22,ae),i.box(.36,.46,0,.22,.22,.18,ae),i.tint=0,i.box(.5,.47,0,.12,.1,.1,"#3a3036"),i.tint=1,i.box(.32,.66,.06,.06,.1,.05,"#c9c0b4"),i.box(.32,.66,-.06,.06,.1,.05,"#c9c0b4"),i.box(-.36,.5,0,.07,.28,.06,ae,{sh:-.08}),i.swing=.6,i.box(.24,0,.07,.07,.32,.06,ae),i.box(-.24,0,-.07,.07,.32,.06,ae),i.swing=-.6,i.box(.24,0,-.07,.07,.32,.06,ae),i.box(-.24,0,.07,.07,.32,.06,ae),i},coach(){let i=new Ht;i.bev=.07,i.box(0,.1,0,19.2,.7,2.5,"#6f7280"),i.box(0,.8,0,19.4,1,2.8,"#e9ebe8"),i.box(0,1.8,0,19.3,.95,2.74,"#5d7686"),i.box(0,2.75,0,19.4,.55,2.8,"#e9ebe8",{tz:.86}),i.box(0,1.55,0,19.44,.18,2.84,"#1f8a55"),i.box(0,.95,0,19.44,.1,2.84,"#d0453c");for(let t of[-7.2,-2.4,2.4,7.2])for(let e of[1.39,-1.39])i.box(t,.85,e,1.5,1.95,.05,"#d5d9d6"),i.box(t,1.7,e,1.1,.95,.07,"#5d7686");return i.box(-4,3.3,0,3,.3,1.7,"#c9ccc9"),i.box(4,3.3,0,3,.3,1.7,"#c9ccc9"),i},nose(){let i=new Ht;return i.bev=.07,i.box(0,.8,0,1.1,2.4,2.7,"#e9ebe8",{sh:-0,tx:.35,tz:.86}),i.box(.2,1.7,0,.9,1,2.3,"#33414d",{tx:.5}),i.box(.46,1,0,.2,.22,2.2,"#fff2c4"),i.box(.2,1.42,0,.85,.18,2.74,"#1f8a55",{tx:.9}),i},tree(){let i=new Ht;return i.bev=.07,i.box(0,0,0,.34,3,.34,"#7b6152",{tx:.7,tz:.7}),i.tint=1,i.blob(0,4.2,0,2.2,1.7,2.1,"#dcebcf",1,1),i.blob(1.3,4.3,-.6,1.2,1,1.2,ae,6,1),i.blob(-.4,4.4,1.3,1.25,1.05,1.2,ae,7,1),i.blob(.9,5.3,.5,1.5,1.25,1.5,"#f4fff0",3,1),i.blob(-1,4.9,-.7,1.3,1.1,1.3,"#e9f6e2",5,1),i},palm(){let i=new Ht;i.bev=.07,i.cyl(0,0,0,.2,.13,7,6,"#94816b"),i.tint=1;for(let t=0;t<9;t++){let e=t/9*6.283,n=Math.cos(e),s=Math.sin(e),r=7,o=[n*1.5,r+.55,s*1.5],a=[n*2.9,r-.55,s*2.9],c=.34;for(let l of[1,-1]){let h=[0,r,0],u=[o[0]-s*c*l,o[1],o[2]+n*c*l],f=[o[0]+s*c*l,o[1],o[2]-n*c*l];i.quad(h,u,a,f,ae)}}return i},pole(){let i=new Ht;return i.bev=.07,i.box(0,0,0,.22,8.2,.22,"#a7a29a",{tx:.7,tz:.7}),i.box(0,7.2,0,.12,.12,1.7,"#8d877f"),i.box(0,6.4,0,.12,.12,1.2,"#8d877f"),i.box(.15,5,0,.3,.5,.34,"#c9c3b6"),i},lamp(){let i=new Ht;return i.bev=.07,i.cyl(0,0,0,.1,.07,7.4,6,"#77767f"),i.box(.8,7.3,0,1.7,.08,.1,"#77767f"),i.box(1.6,7.18,0,.6,.12,.26,"#ffedb0"),i},tank(){let i=new Ht;return i.bev=.07,i.cyl(0,0,0,.62,.62,1.3,10,"#4a4852",{cap:!1}),i.cyl(0,1.3,0,.62,.2,.3,10,"#5a5863"),i},stall(){let i=new Ht;i.bev=.07,i.box(0,0,0,2.2,.95,1.3,"#8a6a4e"),i.box(0,.95,0,2.3,.06,1.4,"#c39a6b");for(let[t,e]of[[1,.6],[1,-.6],[-1,.6],[-1,-.6]])i.box(t,.95,e,.07,1.35,.07,"#7b5b45");i.tint=1,i.box(0,2.3,0,2.9,.1,2.1,ae,{tx:.9}),i.tint=0,i.cyl(.5,1,.2,.17,.15,.3,8,"#c9ccc9");for(let t=0;t<5;t++)i.cyl(-.7+t*.22,1,.4,.05,.06,.14,6,"#e8c08a");return i.box(-.4,1.4,-.55,1.2,.6,.12,"#e2574c"),i.box(0,.42,1.5,2.2,.08,.34,"#a77b52"),i.box(-.9,0,1.5,.08,.42,.3,"#7b5b45"),i.box(.9,0,1.5,.08,.42,.3,"#7b5b45"),i.box(-.35,.5,1.5,.28,.6,.4,"#7a8fb0"),i.blob(-.35,1.28,1.5,.14,.17,.14,"#8a5a3c",1,0),i.box(.45,.5,1.5,.28,.6,.4,"#b7604f"),i.blob(.45,1.28,1.5,.14,.17,.14,"#6f4630",1,0),i},cart(){let i=new Ht;return i.bev=.07,i.box(0,.7,0,1.7,.5,.95,"#e3b23c",{front:"#c33b4c"}),i.box(0,1.2,0,1.6,.42,.85,"#cfe0e6"),i.cyl(-.5,.36,.5,.36,.36,.05,12,"#5c5966",{axis:"z",capCol:"#cfc9b8"}),i.cyl(-.5,.36,-.55,.36,.36,.05,12,"#5c5966",{axis:"z",capCol:"#cfc9b8"}),i.box(.7,0,0,.08,.7,.08,"#7b5b45"),i.box(0,1.2,0,.06,1.2,.06,"#7b5b45"),i.tint=1,i.cyl(0,2.3,0,1.35,.05,.5,8,ae),i.tint=0,i.blob(.2,1.7,.1,.35,.2,.3,"#e8c793",4,1),i}},ps=(i,t,e,n,s,r,o,a=0,c)=>()=>{let l=new Ht;return l.tint=1,l.box(0,e,0,i,n,t,ae),l.tint=0,l.box(a,s,0,o,r,t*.92,ms),c&&(l.tint=1,l.box(a,s+r,0,o,.1,t*.94,ae)),l},zr={car:ps(4.2,1.72,.2,.74,.94,.58,2.1,-.25,1),micro:ps(4.6,1.75,.2,.9,1.1,.68,4,-.1,1),cng:ps(2.5,1.32,.2,.75,.95,.7,1.9,-.2,1),auto:ps(2.6,1.1,.3,.4,.7,1,1.9,-.2,1),bus:ps(9.6,2.42,.3,1.15,1.45,.92,9.5,0,1),truck:ps(6.4,2.1,.4,1.4,1.35,.6,1.4,2.5),amb:ps(4.9,1.8,.2,1.05,1.25,.9,4.2,-.2,1),rick(){let i=new Ht;return i.box(.2,.3,0,2.2,.3,.8,"#4a4754"),i.tint=1,i.box(-.7,.7,0,1,1.35,1,ae,{tx:.8}),i.tint=0,i.box(.7,.5,0,.4,1.3,.4,"#e8e2d2"),i},moto(){let i=new Ht;return i.tint=1,i.box(0,.15,0,1.6,.55,.3,ae),i.tint=0,i.box(-.2,.7,0,.4,.95,.4,"#4a6d8c"),i},person(){let i=new Ht;return i.box(0,0,0,.34,.78,.34,"#4d5570"),i.tint=1,i.box(0,.74,0,.46,.72,.5,ae,{tx:.6,tz:.6}),i.tint=0,i.box(0,1.44,0,.28,.36,.28,"#3a2a2a"),i},woman(){let i=new Ht;return i.tint=1,i.box(0,0,0,.58,1.4,.58,ae,{tx:.5,tz:.5}),i.box(-.02,1.4,0,.32,.36,.32,"#f0f0f0"),i.tint=0,i},student(){let i=new Ht;return i.box(0,0,0,.32,.62,.32,"#33405f"),i.box(0,.6,0,.4,.56,.4,"#ffffff",{tx:.6,tz:.6}),i.box(0,1.14,0,.28,.33,.28,"#3a2a2a"),i},tree(){let i=new Ht;return i.box(0,0,0,.34,3,.34,"#7b6152"),i.tint=1,i.blob(0,4.3,0,2.4,2,2.3,ae,1,0),i.blob(.4,5.3,0,1.7,1.5,1.7,"#f4fff0",3,0),i}},Su={heli(i){let t=new Ht;t.blob(.4,1.75,0,2.5,1.25,1.15,i,0,2),t.blob(1.55,1.95,0,1.5,.98,1,"#bfe0ec",0,2),t.box(.2,2.75,0,1.7,.45,.8,i,{tx:.7}),t.box(.2,3,0,.18,.3,.18,"#6b7486"),t.box(-4.2,1.7,0,5,.52,.5,i),t.box(-6.5,2,0,.9,1.7,.14,i,{tx:.6,sh:-.3}),t.box(-5.8,1.95,0,.6,.1,2,"#ffffff"),t.box(-.2,1.35,0,3.2,.16,2.36,"#ffffff");for(let e of[1.05,-1.05]){t.box(.3,0,e,4,.12,.14,"#4b5263");for(let n of[-.8,1.3])t.box(n,.1,e*.9,.1,.9,.1,"#4b5263")}return t},rotor(){let i=new Ht;for(let t of[0,Math.PI/2])i.xf(0,0,0,t),i.box(0,0,0,11.4,.07,.34,"#4b5263",{bot:1});return i.M=null,i.cyl(0,-.1,0,.28,.2,.3,8,"#6b7486"),i},tail(){let i=new Ht;return i.box(0,-.95,0,.16,1.9,.06,"#4b5263"),i.box(0,-.08,0,1.9,.16,.06,"#4b5263"),i},plane(i){let t=new Ht,e="#ffffff";t.cyl(-13,2.3,0,1.9,1.9,26,18,e,{axis:"x"}),t.blob(13,2.3,0,3.6,1.9,1.9,e,0,2),t.cyl(-21,2.3,0,.4,1.9,8.02,18,e,{axis:"x"}),t.box(14.7,2.75,0,1,.5,1.9,"#5f7f92",{tx:.5,tz:.8});for(let n of[1.9,-1.9])for(let s=0;s<22;s++)Math.abs(s-14.5)>0&&t.box(-10.5+s*1,2.55,n,.34,.5,.06,"#7fa3b5");t.box(-1,1.35,0,27,.5,3.5,i);for(let n of[1,-1]){let s=(r,o,a,c,l)=>{let[h,u,f]=r,[p,v,g]=o,m=[h,a,f*n],d=[u,a,f*n],y=[v,c,g*n],x=[p,c,g*n];n>0?t.quad(m,x,y,d,l):t.quad(d,y,x,m,l);let _=b=>[b[0],b[1]-.22,b[2]];n>0?t.quad(_(d),_(y),_(x),_(m),"#d9dee2"):t.quad(_(m),_(x),_(y),_(d),"#d9dee2"),t.quad(_(d),_(y),y,d,"#eceff1"),t.quad(_(y),_(d),d,y,"#eceff1")};s([-3,4.6,1.4],[-7.6,-4.9,17],1.7,2.9,"#eef1f3"),s([-19.6,-16.2,.4],[-21.6,-19.9,6.2],3.2,3.6,"#eef1f3"),t.cyl(-.2,1,n*5.6,.95,.85,3.6,12,i,{axis:"x",capCol:"#4b5263"}),t.box(1,1.7,n*5.6,2,.5,.3,e)}return t.box(-18.6,3.6,0,4.4,6,.32,i,{tx:.5,sh:-2.2}),t}},li={car:["\u09AA\u09CD\u09B0\u09BE\u0987\u09AD\u09C7\u099F \u0995\u09BE\u09B0","Private car",["\u0997","\u0995","\u0996"],42,4.4,5,1],micro:["\u09AE\u09BE\u0987\u0995\u09CD\u09B0\u09CB\u09AC\u09BE\u09B8","Microbus",["\u099A"],38,4.8,10,1],cng:["\u09B8\u09BF\u098F\u09A8\u099C\u09BF \u0985\u099F\u09CB\u09B0\u09BF\u0995\u09B6\u09BE","CNG auto-rickshaw",["\u09A5"],32,3,3,1.05],rick:["\u09B0\u09BF\u0995\u09B6\u09BE","Rickshaw",null,12,3,2,1.12],auto:["\u09AC\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09BF \u09B0\u09BF\u0995\u09B6\u09BE","Battery rickshaw",null,19,3,5,1.08],bus:["\u09B2\u09CB\u0995\u09BE\u09B2 \u09AC\u09BE\u09B8","Local bus",["\u09AC"],32,10,42,1],truck:["\u099F\u09CD\u09B0\u09BE\u0995","Truck",["\u099F"],28,7,2,1],moto:["\u09AE\u09CB\u099F\u09B0\u09B8\u09BE\u0987\u0995\u09C7\u09B2","Motorcycle",["\u09B2","\u09B9"],46,2,2,1.1],amb:["\u0985\u09CD\u09AF\u09BE\u09AE\u09CD\u09AC\u09C1\u09B2\u09C7\u09A8\u09CD\u09B8","Ambulance",["\u099B"],44,5.2,5,1]};var Mi="#ffffff",Fi="#c99a66",Bi="#8a6345",wu={cloth:["\u0995\u09BE\u09AA\u09A1\u09BC\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","Clothes rack","\u0997\u09C7\u099E\u09CD\u099C\u09BF, \u09B6\u09BE\u09B0\u09CD\u099F, \u09A5\u09CD\u09B0\u09BF \u09AA\u09BF\u09B8","T-shirts, shirts, three-piece sets"],fruit:["\u09AB\u09B2\u09C7\u09B0 \u09AD\u09CD\u09AF\u09BE\u09A8","Fruit van","\u0995\u09AE\u09B2\u09BE, \u0986\u09AA\u09C7\u09B2, \u09AA\u09C7\u09AF\u09BC\u09BE\u09B0\u09BE, \u0995\u09B2\u09BE","Oranges, apples, guavas, bananas"],shoe:["\u099C\u09C1\u09A4\u09BE \u09B8\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09C7\u09B2","Shoe stall","\u09B8\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09C7\u09B2, \u0995\u09C7\u09A1\u09B8, \u09A8\u09BE\u0997\u09B0\u09BE","Sandals, sneakers, nagra"],tea:["\u099F\u0982 \u09A6\u09CB\u0995\u09BE\u09A8","Tea stall","\u09A6\u09C1\u09A7 \u099A\u09BE, \u09B0\u0982 \u099A\u09BE, \u09AC\u09BF\u09B8\u09CD\u0995\u09C1\u099F","Milk tea, black tea, biscuits"],cover:["\u09AE\u09CB\u09AC\u09BE\u0987\u09B2\u09C7\u09B0 \u0995\u09AD\u09BE\u09B0","Phone covers","\u0995\u09AD\u09BE\u09B0, \u099A\u09BE\u09B0\u09CD\u099C\u09BE\u09B0, \u0987\u09AF\u09BC\u09BE\u09B0\u09AB\u09CB\u09A8","Covers, chargers, earphones"],jhal:["\u099D\u09BE\u09B2\u09AE\u09C1\u09A1\u09BC\u09BF","Jhalmuri","\u099D\u09BE\u09B2\u09AE\u09C1\u09A1\u09BC\u09BF, \u099A\u09BE\u09A8\u09BE\u099A\u09C1\u09B0, \u099B\u09CB\u09B2\u09BE","Spicy puffed rice, chanachur, chickpeas"],juice:["\u0986\u0996\u09C7\u09B0 \u09B0\u09B8","Sugarcane juice","\u09AC\u09B0\u09AB \u09A6\u09C7\u0993\u09AF\u09BC\u09BE \u0986\u0996\u09C7\u09B0 \u09B0\u09B8","Cold sugarcane juice"],bag:["\u09AC\u09CD\u09AF\u09BE\u0997\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","Bags","\u09AD\u09CD\u09AF\u09BE\u09A8\u09BF\u099F\u09BF \u09AC\u09CD\u09AF\u09BE\u0997, \u09B8\u09CD\u0995\u09C1\u09B2 \u09AC\u09CD\u09AF\u09BE\u0997","Handbags, school bags"],fuchka:["\u09AB\u09C1\u099A\u0995\u09BE \u099A\u099F\u09AA\u099F\u09BF","Fuchka cart","\u09AB\u09C1\u099A\u0995\u09BE, \u099A\u099F\u09AA\u099F\u09BF, \u09A6\u0987 \u09AB\u09C1\u099A\u0995\u09BE","Fuchka, chotpoti, yoghurt fuchka"],watch:["\u0998\u09A1\u09BC\u09BF \u0993 \u099A\u09B6\u09AE\u09BE","Watches and sunglasses","\u0998\u09A1\u09BC\u09BF, \u09B0\u09CB\u09A6\u099A\u09B6\u09AE\u09BE, \u09AC\u09C7\u09B2\u09CD\u099F","Watches, sunglasses, belts"],veg:["\u09B8\u09AC\u099C\u09BF\u09B0 \u09AD\u09CD\u09AF\u09BE\u09A8","Vegetable van","\u099F\u09AE\u09C7\u099F\u09CB, \u09B2\u09BE\u0989, \u09B6\u09BF\u09AE, \u09A7\u09A8\u09C7\u09AA\u09BE\u09A4\u09BE","Tomatoes, gourds, beans, coriander"],kebab:["\u0995\u09BE\u09AC\u09BE\u09AC \u0993 \u099A\u09BE\u09AA","Kebab grill","\u09B6\u09BF\u0995 \u0995\u09BE\u09AC\u09BE\u09AC, \u0997\u09B0\u09C1\u09B0 \u099A\u09BE\u09AA, \u09B2\u09C1\u099A\u09BF","Seekh kebab, beef chap, luchi"],toy:["\u0996\u09C7\u09B2\u09A8\u09BE\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","Toys and balloons","\u09AC\u09C7\u09B2\u09C1\u09A8, \u0997\u09BE\u09A1\u09BC\u09BF, \u09AA\u09C1\u09A4\u09C1\u09B2","Balloons, cars, dolls"],dab:["\u09A1\u09BE\u09AC\u09C7\u09B0 \u09AD\u09CD\u09AF\u09BE\u09A8","Green coconuts","\u0995\u099A\u09BF \u09A1\u09BE\u09AC","Fresh green coconuts"],rice:["\u09AD\u09BE\u09A4\u09C7\u09B0 \u09B9\u09CB\u099F\u09C7\u09B2","Street kitchen","\u09AD\u09BE\u09A4, \u09A1\u09BE\u09B2, \u09AD\u09B0\u09CD\u09A4\u09BE, \u09AE\u09BE\u099B","Rice, dal, bhorta, fish"],book:["\u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u09AC\u0987","Second-hand books","\u0997\u09B2\u09CD\u09AA, \u0989\u09AA\u09A8\u09CD\u09AF\u09BE\u09B8, \u0997\u09BE\u0987\u09A1, \u09AE\u09CD\u09AF\u09BE\u0997\u09BE\u099C\u09BF\u09A8","Novels, stories, guides, magazines"]},Oe=(i,t,e,n,s)=>{let r=s?-.35:0;i.cyl(t,Math.max(0,r),e,.2,.17,.75,7,"#4d5570"),i.cyl(t,.7+r,e,.24,.15,.66,7,n),i.blob(t,1.52+r,e,.155,.17,.155,"#8a5a3c",0,1),i.blob(t-.02,1.6+r,e,.165,.12,.165,"#26202a",0,1)},gs=(i,t,e,n=2.5,s=1.35)=>{i.box(t,.4,e,.06,n-.1,.06,Bi),i.tint=1;let r=[t,n+.45,e];for(let o=0;o<8;o++){let a=o/8*6.2832,c=(o+1)/8*6.2832,l=[t+Math.cos(c)*s,n,e+Math.sin(c)*s],h=[t+Math.cos(a)*s,n,e+Math.sin(a)*s];i.tri(l,h,r,o%2?Mi:"#fff3d6",{id:.3+o%2*.2}),i.tri(h,l,r,"#e9e4da",{id:.3+o%2*.2})}i.tint=0},sr=(i,t=2.6,e=1.9,n=2.35)=>{for(let o of[e/2-.1,.1-e/2])for(let a of[t/2-.1,.1-t/2])i.box(o,0,a,.06,n+(o>0?-.2:.1),.06,Bi);i.tint=1;let s=[[e/2+.3,n-.25],[-e/2,n+.15]],r=(o,a,c)=>[s[o][0],s[o][1]+c,a];i.quad(r(0,t/2,.05),r(0,-t/2,.05),r(1,-t/2,.05),r(1,t/2,.05),Mi),i.quad(r(1,t/2,0),r(1,-t/2,0),r(0,-t/2,0),r(0,t/2,0),"#e3ded2"),i.quad(r(0,t/2,-.28),r(0,-t/2,-.28),r(0,-t/2,.05),r(0,t/2,.05),Mi),i.tint=0},ta=(i,t=.75,e=2.2,n=1,s=Fi)=>{i.box(0,t,0,n,.1,e,s);for(let r of[n/2-.08,.08-n/2])for(let o of[e/2-.1,.1-e/2])i.box(r,0,o,.08,t,.08,Bi)},Fr=(i,t=Fi)=>{i.box(0,.62,0,1.15,.12,2.1,t),i.box(.56,.74,0,.05,.16,2.1,t),i.box(-.56,.74,0,.05,.16,2.1,t);for(let[e,n]of[[.62,.5],[-.62,.5]])i.cyl(e-.03,.36,n,.36,.36,.06,12,"#3a3a45",{axis:"x",capCol:"#d9d4c6"});i.cyl(-.03,.3,-.85,.3,.3,.06,12,"#3a3a45",{axis:"x",capCol:"#d9d4c6"})},jn=(i,t,e,n,s=.13,r=.8)=>{for(let[o,a,c]of[[0,0,0],[.22,.05,0],[-.05,.22,0],[.2,.27,0],[.1,.13,.17]])i.blob(t+o-.1,r+s*.6+c,e+a-.1,s*1.12,s*1.12,s*1.12,n,0,0)},S1=i=>{let t=new Ht,e=/fruit|shoe|jhal|juice|fuchka|watch|dab/.test(i);return t.box(0,0,0,1.1,.85,2.1,{cloth:"#e58fb0",fruit:"#f29a3a",tea:"#7fb3cf",juice:"#69b08d",fuchka:"#f6cb4f",veg:"#8fbf58",kebab:"#3a3a45",dab:"#8fbf58",cover:"#2f3b68"}[i]||Fi),i!=="toy"&&i!=="veg"&&i!=="cover"&&(t.tint=1,e?t.cyl(-.3,2.4,0,1.35,.05,.5,7,Mi,{cap:!1}):t.box(0,2.3,0,2,.12,2.6,Mi),t.tint=0),t.box(-.85,0,.3,.36,1.7,.4,"#5b6f9a"),t};function tl(i,t){if(t)return S1(i);let e=new Ht,n=["#ef6a5a","#5b9bc4","#f6cb4f","#69b08d","#e58fb0","#f29a56","#8f7fc0"];if(i==="cloth"){sr(e),e.box(0,1.62,0,.05,.05,2.2,"#6b6876");for(let s=0;s<7;s++)e.box(0,.82,s*.32-.96,.42,.8,.13,n[s],{tx:.72});ta(e,.5,2.1,.7);for(let s=0;s<4;s++)e.box(0,.6,s*.5-.75,.5,.12+s%2*.07,.4,n[(s*2+1)%7]);Oe(e,-.75,.6,"#f4f0e6")}else if(i==="fruit")Fr(e),jn(e,.25,-.75,"#f29a3a"),jn(e,.25,-.2,"#d8433a"),jn(e,.25,.35,"#a9cf5e"),jn(e,-.2,-.5,"#f6cb4f"),jn(e,-.2,.1,"#f29a3a"),jn(e,.1,.85,"#d8433a",.11),gs(e,-.35,0,2.6,1.45),Oe(e,-.95,.4,"#7fb3cf");else if(i==="shoe"){e.box(0,0,0,1.3,.3,2.3,Mi),e.box(-.35,.3,0,.55,.3,2.3,Mi);for(let s=0;s<6;s++)for(let[r,o]of[[.3,.3],[-.35,.6]])e.box(r,o,s*.37-.98,.3,.1,.1,n[(s+(o>.5?3:0))%7]),e.box(r,o,s*.37-.84,.3,.1,.1,n[(s+(o>.5?3:0))%7]);gs(e,-.5,.7,2.5,1.2),Oe(e,-1,-.3,"#ef6a5a",1)}else if(i==="tea"){sr(e,2.4,1.9),e.box(-.1,0,0,.9,.9,2,"#7fb3cf"),e.box(-.1,.9,0,1,.07,2.1,Fi),e.cyl(0,.97,-.55,.2,.16,.32,9,"#d9dcdc"),e.cyl(0,.97,-.05,.17,.13,.28,9,"#d9dcdc");for(let s=0;s<4;s++)e.cyl(.2,.97,.25+s*.17,.05,.06,.13,6,"#d98f4a");for(let s=0;s<5;s++)e.cyl(-.38,1,.1+s*.2,.08,.08,.28,7,n[s]);Oe(e,-.8,0,"#f4f0e6"),e.box(1.5,.4,0,.34,.07,2.1,Fi);for(let s of[.9,-.9])e.box(1.5,0,s,.28,.4,.08,Bi);Oe(e,1.5,.55,"#69b08d",1),Oe(e,1.5,-.45,"#ef6a5a",1)}else if(i==="cover"){ta(e,.7,2,.8,Mi),e.box(-.35,.8,0,.06,1.35,2,"#2f3b68");for(let s=0;s<3;s++)for(let r=0;r<6;r++)e.box(-.3,.92+s*.4,r*.31-.78,.04,.3,.17,n[(r+s*2)%7]);for(let s=0;s<5;s++)e.box(.15,.8,s*.38-.76,.4,.06,.24,n[(s+3)%7]);Oe(e,-.85,.5,"#f6cb4f")}else if(i==="jhal"){e.cyl(0,0,0,.3,.42,.8,9,Fi),e.cyl(0,.8,0,.62,.66,.12,14,"#f0e2c4"),e.cyl(0,.9,0,.36,.1,.35,10,"#fbeecb");for(let s=0;s<6;s++)e.cyl(Math.cos(s)*.47,.92,Math.sin(s)*.47,.08,.08,.2,7,n[s]);Oe(e,-.8,0,"#69b08d"),gs(e,-.45,-.5,2.45,1.1)}else if(i==="juice"){Fr(e,"#69b08d"),e.box(0,.74,.3,.8,.55,.8,"#ef6a5a");for(let s of[1.3,1.52])e.cyl(-.25,s,.3,.11,.11,.55,10,"#d9dcdc",{axis:"x"});e.cyl(-.45,1.42,.3,.42,.42,.05,14,"#f6cb4f",{axis:"x"});for(let s=0;s<7;s++)e.box(-.3+s%3*.1,.8+(s/3|0)*.09,-.62,.07,.07,1.2,"#b9c96a");for(let s=0;s<3;s++)e.cyl(.4,.74,-.2-s*.22,.07,.09,.2,7,"#e2ecae");gs(e,-.4,-.3,2.6,1.3),Oe(e,-1,.3,"#f29a56")}else if(i==="bag"){sr(e);for(let s of[1.75,1.15])for(let r=0;r<5;r++)e.box(-.1,s-.42,r*.46-.92,.2,.42,.36,n[(r*2+(s>1.5?0:3))%7]),e.box(-.1,s,r*.46-.92,.04,.2,.18,Bi);e.box(.2,0,0,.8,.35,2.2,Mi);for(let s=0;s<4;s++)e.box(.2,.35,s*.5-.75,.5,.36,.36,n[(s+2)%7]);Oe(e,-.8,.2,"#8f7fc0")}else if(i==="fuchka"){Fr(e,"#f6cb4f"),e.box(-.05,.74,.1,.9,.62,1.3,"#dcebee"),e.blob(-.05,.98,.1,.36,.3,.55,"#eebf6e",4,1),e.box(.35,.74,-.75,.4,.18,.4,"#ef6a5a"),e.cyl(-.15,.74,-.75,.26,.3,.3,10,"#d9dcdc"),gs(e,-.1,.1,2.65,1.5),Oe(e,-1,.1,"#ef6a5a");for(let s of[.6,-.6])e.cyl(1.4,0,s,.18,.2,.42,8,n[s>0?1:0]);Oe(e,1.4,.6,"#e58fb0",1)}else if(i==="watch"){ta(e,.8,1.7,.8,"#2f3b68"),e.quad([.4,.92,.8],[.4,.92,-.8],[-.4,1.35,-.8],[-.4,1.35,.8],"#fffdf4");for(let s=0;s<3;s++)for(let r=0;r<6;r++)e.box(.22-s*.22,.99+s*.12,r*.26-.65,.1,.06,.14,s===1?"#26202a":n[r]);Oe(e,-.8,0,"#fffdf4"),gs(e,-.5,.7,2.45,1.1)}else if(i==="veg"){Fr(e),jn(e,.3,-.8,"#e04b3c",.12),jn(e,.3,-.3,"#7fb04f",.13),jn(e,-.15,-.75,"#8a5aa8",.13);for(let s=0;s<5;s++)e.cyl(-.35,.82,.05+s*.17,.08,.06,.7,7,"#a9cf5e",{axis:"x"});jn(e,.35,.8,"#f4efe2",.12),jn(e,-.2,.95,"#69b04f",.12),Oe(e,-1,0,"#c9a27a")}else if(i==="kebab"){sr(e,2.6,2),e.box(.1,.5,-.5,.8,.28,1.4,"#3a3a45"),e.box(.1,.78,-.5,.66,.05,1.25,"#ff8a4a");for(let s=0;s<6;s++)e.box(.1,.87,-1.05+s*.22,.85,.07,.07,"#9a4a2c");for(let s of[-1.1,.1])e.box(.1,0,s,.7,.5,.08,"#3a3a45");e.cyl(0,0,.75,.4,.45,.55,10,"#3a3a45"),e.cyl(0,.55,.75,.5,.5,.06,14,"#5a5a66"),e.cyl(0,.6,.75,.3,.3,.05,10,"#f6cb4f"),Oe(e,-.8,0,"#fffdf4"),e.box(1.7,.68,0,.7,.06,1.8,"#dcebee"),e.box(1.7,0,0,.1,.68,.1,Bi),Oe(e,2.3,.4,"#5b9bc4",1),Oe(e,2.3,-.4,"#f6cb4f",1)}else if(i==="toy"){e.box(0,0,0,1.1,.12,2,"#7fb3cf");for(let s=0;s<5;s++)e.box(.2,.12,s*.4-.8,.34,.2,.22,n[s]),e.blob(-.25,.3,s*.4-.8,.15,.18,.15,n[(s+3)%7],0,1);Oe(e,-.8,0,"#f6cb4f");for(let s=0;s<7;s++){let r=s/7*6.28;e.box(-.8+Math.cos(r)*.13,1.5,.3+Math.sin(r)*.13,.02,.9,.02,"#6b6876"),e.blob(-.8+Math.cos(r)*.36,2.55+s%3*.24,.3+Math.sin(r)*.36,.22,.27,.22,n[s],0,1)}}else if(i==="dab"){Fr(e);for(let s=0;s<14;s++)e.blob(s%3*.34-.34+(s>8?.15:0),.92+(s>8?.26:0),(s%9/3|0)*.42-.75+(s>8?.2:0),.2,.23,.2,s%4?"#8fbf58":"#a9cf5e",0,1);Oe(e,-.95,.5,"#69b08d"),gs(e,-.4,.75,2.5,1.2)}else if(i==="rice"){sr(e,3,2.2,2.5),ta(e,.75,2.4,.8);for(let s=0;s<4;s++)e.cyl(0,.85,s*.58-.87,.22,.26,.24,10,"#d9dcdc"),e.cyl(0,1.06,s*.58-.87,.22,.2,.05,10,["#fffdf4","#f6cb4f","#69b08d","#d9763a"][s]);Oe(e,-.8,.4,"#ef6a5a"),e.box(1.7,.7,0,.7,.06,2.2,"#f8dcc6");for(let s of[.9,-.9])e.box(1.7,0,s,.5,.7,.08,Bi);e.box(2.35,.4,0,.3,.06,2.2,Fi);for(let s of[.9,-.9])e.box(2.35,0,s,.25,.4,.08,Bi);Oe(e,2.35,.6,"#7fb3cf",1),Oe(e,2.35,-.4,"#fffdf4",1)}else if(i==="book"){sr(e,3.6,1.8,2.3),e.box(0,0,0,1.2,.65,3.4,Fi);for(let s=0;s<2;s++)for(let r=0;r<9;r++)e.box(.25-s*.5,.65,r*.37-1.48,.42,.14+(r*5+s*3)%4*.09,.3,n[(r+s*2)%7]);Oe(e,-.95,.8,"#fffdf4")}return e}var Vn=[{id:"circle",n:1,x:-4,z:-16,r:52,az:28,el:38,d:135,h:24,t:["\u0997\u09CB\u09B2\u099A\u09A4\u09CD\u09AC\u09B0","The Circle"]},{id:"metro",n:2,x:-37,z:-148,r:26,az:58,el:25,d:205,h:27,t:["\u09AE\u09C7\u099F\u09CD\u09B0\u09CB \u09B8\u09CD\u099F\u09C7\u09B6\u09A8","Metro Station"]},{id:"stadium",n:3,x:-513,z:3,r:60,az:40,el:34,d:340,h:34,t:["\u09B6\u09C7\u09B0-\u0987-\u09AC\u09BE\u0982\u09B2\u09BE \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE","Sher-e-Bangla Stadium"]},{id:"benarasi",n:4,x:152,z:-372,r:34,az:12,el:38,d:125,h:18,t:["\u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF \u09AA\u09B2\u09CD\u09B2\u09C0","Benarasi Palli"]},{id:"shah-ali",n:5,x:42,z:28,r:12,az:-52,el:30,d:140,h:38,t:["\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE","Shah Ali Plaza"]},{id:"fire-service",n:6,x:-184,z:-28,r:30,az:26,el:34,d:150,h:25,t:["\u09AB\u09BE\u09AF\u09BC\u09BE\u09B0 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8","Fire Service"]},{id:"furniture",n:7,x:104,z:250,r:24,fx:54,fz:262,az:62,el:30,d:105,h:16,t:["\u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0 \u09AA\u09BE\u09A1\u09BC\u09BE","Furniture Row"]},{id:"abu-taleb",n:8,x:62,z:-323,r:12,az:24,el:36,d:110,h:24,t:["\u09B6\u09B9\u09C0\u09A6 \u0986\u09AC\u09C1 \u09A4\u09BE\u09B2\u09C7\u09AC \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC","Shaheed Abu Taleb High School"]},{id:"bmis",n:9,x:-2,z:272,r:9,az:24,el:40,d:112,h:20,t:["\u09AC\u09CD\u09AF\u09BE\u09AA\u099F\u09BF\u09B8\u09CD\u099F \u09AE\u09BF\u09B6\u09A8 \u09B8\u09CD\u0995\u09C1\u09B2","Baptist Mission School"]},{id:"radda",n:10,x:113,z:-64,r:12,az:18,el:34,d:95,h:22,t:["\u09B0\u09BE\u09A1\u09CD\u09A1\u09BE","RADDA"]},{id:"swimming",n:11,x:-323,z:-3,r:26,az:48,el:44,d:150,h:16,t:["\u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u09B8\u09C1\u0987\u09AE\u09BF\u0982 \u0995\u09AE\u09AA\u09CD\u09B2\u09C7\u0995\u09CD\u09B8","National Swimming Complex"]},{id:"indoor",n:12,x:-228,z:-519,r:26,az:22,el:32,d:180,h:26,t:["\u09B8\u09CB\u09B9\u09B0\u09BE\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A6\u09C0 \u0987\u09A8\u09A1\u09CB\u09B0","Suhrawardi Indoor Stadium"]},{id:"adarsha",n:13,x:214,z:48,r:34,fx:215,fz:62,az:16,el:38,d:135,h:20,t:["\u0986\u09A6\u09B0\u09CD\u09B6 \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC","Adarsha High School"]},{id:"meena",n:14,x:62,z:277,r:14,az:30,el:34,d:110,h:26,t:["\u09AE\u09C0\u09A8\u09BE \u09AC\u09BE\u099C\u09BE\u09B0","Meena Bazar"]},{id:"thana",n:15,x:-564,z:284,r:16,az:36,el:34,d:130,h:36,t:["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09AE\u09A1\u09C7\u09B2 \u09A5\u09BE\u09A8\u09BE","Mirpur Model Thana"]},{id:"girls",n:16,x:278,z:-52,r:18,az:20,el:36,d:120,h:17,t:["\u0997\u09BE\u09B0\u09CD\u09B2\u09B8 \u0986\u0987\u09A1\u09BF\u09AF\u09BC\u09BE\u09B2","Girls Ideal"]},{id:"health",n:17,x:-122,z:47,r:12,az:30,el:34,d:110,h:26,t:["\u09AE\u09C7\u09A1\u09BF\u09A8\u09CB\u09AD\u09BE \u0986\u09B0 \u09AA\u09AA\u09C1\u09B2\u09BE\u09B0","Medinova and Popular"]},{id:"stadium-market",n:18,x:-572,z:105,r:12,az:50,el:32,d:150,h:24,t:["\u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE \u09AE\u09BE\u09B0\u09CD\u0995\u09C7\u099F","Stadium Market"]},{id:"convention",n:19,x:-490,z:216,r:12,az:34,el:34,d:120,h:27,t:["\u0995\u09A8\u09AD\u09C7\u09A8\u09B6\u09A8 \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0","Convention Centre"]},{id:"fs-square",n:20,x:20,z:-74,r:20,az:26,el:26,d:150,h:52,t:["\u098F\u09AB\u098F\u09B8 \u09B8\u09CD\u0995\u09AF\u09BC\u09BE\u09B0","FS Square"]}],ea=(i,t,e,n=11)=>{i.cyl(t,0,e,.09,.06,n,6,"#8d877f");for(let s of[0,1]){let r=[t+.1,n-2.1,e],o=[t+3.4,n-2.1,e+.5],a=[t+3.4,n-.1,e+.5],c=[t+.1,n-.1,e];s?i.quad(r,o,a,c,"#11684a"):i.quad(o,r,c,a,"#11684a");for(let l of[.03,-.03]){let h=[];for(let u=0;u<10;u++){let f=u/10*6.283*(l>0?1:-1);h.push([t+1.6+Math.cos(f)*.66,n-1.1+Math.sin(f)*.66,e+.23+l+Math.cos(f)*.1])}for(let u=1;u<9;u++)i.tri(h[0],h[u],h[u+1],"#d6322f",{id:.5})}}},Br=(i,t,e,n,s,r,o)=>{let a=ln(t,e/2),c=ln(t,-e/2),l=Math.random(),h=Math.random(),u=Math.random();for(let f=0;f<t.length-1;f++){let p=a[f],v=c[f],g=a[f+1],m=c[f+1];i.quad([p[0],s,p[1]],[v[0],s,v[1]],[m[0],s,m[1]],[g[0],s,g[1]],r,{id:l}),i.quad([v[0],n,v[1]],[m[0],n,m[1]],[m[0],s,m[1]],[v[0],s,v[1]],o||r,{id:h}),i.quad([g[0],n,g[1]],[p[0],n,p[1]],[p[0],s,p[1]],[g[0],s,g[1]],o||r,{id:h}),i.quad([v[0],n,v[1]],[p[0],n,p[1]],[g[0],n,g[1]],[m[0],n,m[1]],o||r,{id:u})}},Eu=(i,t,e,n)=>{let s=Math.cos(n),r=Math.sin(n),o=0;for(let a=0;a<i.length;a++){let[c,l]=i[a],[h,u]=i[(a+1)%i.length],f=h-c,p=u-l,v=s*p-r*f;if(Math.abs(v)<1e-9)continue;let g=((c-t)*p-(l-e)*f)/v,m=((c-t)*r-(l-e)*s)/v;g>0&&m>=0&&m<=1&&(o=Math.max(o,g))}return o},xs=12.1,ye=[4.6,16.2];function Tu(i,t,e,n){i.at(9999,0);let s=t.metro;Br(i,s,9.6,10.4,11.9,"#cfcac0","#ded8ca");for(let x of[4.7,-4.7])Br(i,ln(s,x),.3,11.9,13,"#fbfaf4","#efece2");for(let x of[2.1+.72,2.1-.72,-2.1+.72,-2.1-.72])Br(i,ln(s,x),.16,11.9,12.1,"#77757f");let r=0;for(let x=0;x<s.length-1;x++){let[_,b]=s[x],[M,E]=s[x+1],k=Math.hypot(M-_,E-b),S=Math.atan2(-(E-b),M-_);for(;r<k;){let T=r/k,z=_+(M-_)*T,X=b+(E-b)*T;if(X>-565&&X<495&&!(X>-232&&X<-62)&&(i.cyl(z,0,X,1.15,1.05,8.2,12,"#ece8dc"),i.xf(z,0,X,S),i.box(0,8.2,0,2.6,2.2,3,"#ece8dc",{tz:2.7,r:0}),i.M=null),i.xf(z,0,X,S),!(X>-240&&X<-54)&&X>-565&&X<495){for(let B of[4.55,-4.55])i.box(0,11.9,B,.22,6.6,.22,"#8f9aa1");i.box(0,18.3,0,.2,.22,9.3,"#8f9aa1")}i.M=null,r+=29}r-=k}let o=[-58.7,-233],a=[-16,-62],c=Math.hypot(a[0]-o[0],a[1]-o[1]),l=Math.atan2(-(a[1]-o[1]),a[0]-o[0]),h=(o[0]+a[0])/2,u=(o[1]+a[1])/2;i.at(h,u).xf(h,0,u,l),n.at(h,u).xf(h,0,u,l);let f=c/2-2,p="#f7f5ee";for(let x=-f+6;x<=f-5;x+=13.4){for(let _ of[9.4,-9.4])i.cyl(x,0,_,.8,.8,6.6,10,"#e6e2d6");i.box(x,5.8,0,1.4,1,23,"#e6e2d6")}i.box(0,6.7,0,f*2-6,.7,25,p,{top:"#eef0ee"});let v=f-27.6;for(let x of[1,-1]){for(let[_,b]of[[-f+4,-v-1.7],[-v+1.7,v-1.7],[v+1.7,f-4]])i.box((_+b)/2,7.4,x*12.1,b-_,1.05,.3,"#1f8a55"),i.box((_+b)/2,8.45,x*12.1,b-_,.1,.4,"#dfe6e2");for(let _=-f+4;_<=f-3.9;_+=(f*2-8)/26)i.box(_,7.4,x*12.1,.16,3.4,.2,"#dfe6e2");i.box(0,10.7,x*11.9,f*2-6,.8,1,p);for(let[_,b]of[[-f+4,-v-1.7],[-v+1.7,v-1.7],[v+1.7,f-4]])n.quad([_,8.55,x*12.1],[b,8.55,x*12.1],[b,10.7,x*12.1],[_,10.7,x*12.1],"#9fd3dc",{n:[0,0,x]})}for(let x of[1,-1])i.box(x*(f-4),7.4,0,.4,3.3,24,p);for(let x of[1,-1]){let _="#ece8dc",b="#f3f1ea",M=.2+x*.03,E=(S,T,z,X)=>i.box((S+T)/2,11.5,x*(z+X)/2,T-S,1.4,X-z,_,{top:b,topId:M}),k=f-4;E(-k,k,4.4,7.2),E(-k,k,9.2,12),E(-k,-ye[1],7.2,9.2),E(-ye[0],ye[0],7.2,9.2),E(ye[1],k,7.2,9.2),i.box(0,12.905,x*5.5,f*2-10,.03,.45,"#f6cb4f");for(let S=-f+4;S<=f-3.9;S+=(f*2-8)/26)i.box(S,12.9,x*11.9,.1,1.75,.12,"#e9efee");n.quad([-f+4,12.95,x*11.9],[f-4,12.95,x*11.9],[f-4,14.6,x*11.9],[-f+4,14.6,x*11.9],"#a5dbe2",{n:[0,0,x]}),i.box(0,14.6,x*11.9,f*2-8,.09,.16,"#1f8a55")}for(let x=-f+8;x<=f-7;x+=13.4)for(let _ of[1,-1])i.box(x,12.9,_*10.6,.35,4.4,.35,"#7d8891");let g=9,m=x=>{let _=x/g*2-1;return[_*13.6,17.2+4.4*Math.cos(_*1.45)]},d=f-5;for(let x=0;x<g;x++){let[_,b]=m(x),[M,E]=m(x+1),k=x%2?"#f3f7f5":"#ffffff";if(x===4){n.quad([-d,E,M],[-d,b,_],[d,b,_],[d,E,M],"#a9dfe8",{n:[0,1,0]});continue}i.quad([-d,E,M],[-d,b,_],[d,b,_],[d,E,M],k,{id:.3+x*.01}),i.quad([-d,b,_],[-d,E,M],[d,E,M],[d,b,_],"#dfe6e2",{id:.7})}for(let x=-d;x<=d+.1;x+=d/6)for(let _=0;_<g;_++){let[b,M]=m(_),[E,k]=m(_+1);i.quad([x-.15,k+.12,E],[x-.15,M+.12,b],[x+.15,M+.12,b],[x+.15,k+.12,E],"#1f8a55",{id:.55})}for(let[x,_,b]of[[f-26,15,1],[-f+26,15,-1],[f-26,-15,1],[-f+26,-15,-1]]){for(let M=0;M<12;M++)i.box(x+b*M*1.05,7.4-(M+1)*.617,_,1.1,.617,3,"#ece8dc",{top:"#efe9da"});for(let M of[1.6,-1.6]){let S=[x-b*.5,7.4,_+M],T=[x+b*12,.6,_+M],z=[x+b*12,.6+1,_+M],X=[x-b*.5,7.4+1,_+M];n.quad(S,T,z,X,"#a9dfe8",{n:[0,0,1]})}i.box(x+b*5.4,6.2,_,14,.16,3.8,"#1f8a55",{r:0});for(let M of[.6,11])for(let E of[1.6,-1.6])i.box(x+b*M,M>5?.2:6.7,_+E,.14,M>5?6:-.4,.14,"#7d8891")}i.M=null,n.M=null;let y=(x,_)=>[h+x*Math.cos(l)+_*Math.sin(l),u-x*Math.sin(l)+_*Math.cos(l)];for(let[x,_]of[[0,1],[0,-1],[48,1],[-48,-1]]){let b=y(x,_*12.35);e({t:"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6",e:"Mirpur 10",x:b[0],y:9,z:b[1],w:17,h:2.6,r:l+(_<0?Math.PI:0),bg:"#f7f5ec",fg:"#17614a",ctr:[h,u]})}return{cx:h,cz:u,r:l,L:c}}function Au(i,t,e,n){let s=t.sp,r=t.ar,o=h=>{let u=Vn.find(f=>f.id===h);return i.at(u.fx??u.x,u.fz??u.z),u};o("circle");let a=[];for(let h=0;h<28;h++){let u=h/28*6.2832;a.push([-4+Math.cos(u)*9.6,-16+Math.sin(u)*9.6])}i.prism(a,0,.45,"#e9e2cf",{top:"#a9c58c"}),i.disc(-4,.47,-16,6.4,24,"#c2d6a0"),i.disc(-4,.49,-16,3.4,20,"#dcb98e");for(let h=0;h<14;h++){let u=h/14*6.2832;i.blob(-4+Math.cos(u)*7.9,.9,-16+Math.sin(u)*7.9,.8,.7,.8,h%3?"#7fae6a":"#e07a8c",h,0)}i.box(8.5,0,-40,2.4,2.6,2.4,"#e9ecee",{r:.5}),i.box(8.5,2.6,-40,3,.3,3,"#3f6f9c",{r:.5});let c="#c7ccd0",l="#e6e2d6";for(let h of[[[-22,-25],[17,-4]],[[7,-37],[-15,3]]]){Br(i,h,3.4,5.6,6.1,l,c);for(let g of[1.7,-1.7])Br(i,ln(h,g),.12,6.1,7.3,"#b7473f","#cf5a4f");let[u,f]=h[0],[p,v]=h[1];for(let g of[.03,.24,.76,.97]){let m=u+(p-u)*g,d=f+(v-f)*g;i.cyl(m,0,d,.38,.38,5.6,8,c)}}for(let[h,u,f,p]of[[17,-4,20.5,12],[-15,3,-27,7],[-22,-25,-34,-22],[7,-37,18,-39.5],[7,-37,3,-52]]){let v=Math.hypot(f-h,p-u),g=Math.atan2(-(p-u),f-h),m=Math.round(v/.9);for(let d=0;d<m;d++){let y=(d+.5)/m;i.box(h+(f-h)*y,5.7*(1-y),u+(p-u)*y,.95,.4,2.4,l,{r:g})}}o("stadium");{let v=_=>_/72*6.2832,g=[],m=[];for(let _=0;_<=72;_++)g.push(Eu(r.pitch,-513,2,v(_))*1.03+2),m.push(Math.max(g[_]+16,Eu(r.stadium,-513,2,v(_))));let d=(_,b,M)=>[-513+Math.cos(v(_))*b,M,2+Math.sin(v(_))*b],y=[];for(let _=0;_<72;_++){let b=d(_,g[_]-.5,0);y.push([b[0],b[2]])}i.flat(y,.3,"#a5c97f");for(let _=9;_>0;_--){let b=[];for(let M=0;M<72;M++){let E=d(M,(g[M]-7)*_/9.5,0);b.push([E[0],E[2]])}i.flat(b,.3+(10-_)*.02,_%2?"#9cc275":"#b1d28c",null,.5+_%2*.004)}let x=[];for(let _=0;_<=72;_++){let b=d(_,g[_]-7,0);x.push([b[0],b[2]])}i.ribbon(x,.7,.56,"#fffdf4"),i.box(-511,.55,2,3.2,.06,22,"#e2cda0",{r:.42});for(let _ of[1,-1])i.box(-511+_*9.2*Math.sin(.42),.6,2+_*9.2*Math.cos(.42),.5,.8,.12,"#7b5b45",{r:.42});for(let _=0;_<72;_++){let b=Math.floor(_/4),M=_%12===5,k=M?"#f8f4e8":["#c8504a","#2f7d5b","#e0a93f","#4b7ba6"][b%4];for(let z=0;z<7;z++){let X=z/7,B=(z+1)/7,N=1.6+X*X*13,K=1.6+B*B*13,P=g[_]+(m[_]-g[_])*X,Z=g[_]+(m[_]-g[_])*B,Y=g[_+1]+(m[_+1]-g[_+1])*X,q=g[_+1]+(m[_+1]-g[_+1])*B,st=6,ut=[[_*st,0,1,6],[_*st+st,0,1,6],[_*st+st,4,1,6],[_*st,4,1,6]];i.quad(d(_,P,N),d(_+1,Y,N),d(_+1,q,K),d(_,Z,K),k,{w:ut,id:.12+b%7*.1+(M?.05:0)+(z>3?.03:0)})}let S=14.6;i.quad(d(_,m[_],0),d(_+1,m[_+1],0).map((z,X)=>z),d(_+1,m[_+1],S+1.4),d(_,m[_],S+1.4),"#f8f4e8",{n:[Math.cos(v(_)),0,Math.sin(v(_))],id:.33});let T=i.x.length;for(let z=T-6;z<T;z+=3){let X=i.x[z+1];i.x[z+1]=i.x[z+2],i.x[z+2]=X}if(i.quad(d(_,g[_],0),d(_+1,g[_+1],0),d(_+1,g[_+1],1.7),d(_,g[_],1.7),_%2?"#f4efe0":"#3f6f9c",{id:.44}),_%2===0){let z=d(_,m[_]+.2,0);i.box(z[0],0,z[2],1.2,15.4,.8,"#cfc9ba",{r:-v(_)})}if(_>24&&_<47||_<9||_>64){let z=g[_]+(m[_]-g[_])*.28,X=g[_+1]+(m[_+1]-g[_+1])*.28,B=20.5,N=18.2;if(i.quad(d(_+1,X,B),d(_,z,B),d(_,m[_]+1.5,N),d(_+1,m[_+1]+1.5,N),"#ffffff",{id:.81+_%2*.004}),i.quad(d(_,z,B-.2),d(_+1,X,B-.2),d(_+1,m[_+1]+1.5,N-.2),d(_,m[_]+1.5,N-.2),"#f3f1e8",{id:.81+_%2*.004}),_%3===0){let K=d(_,m[_]-1.5,0);i.box(K[0],13,K[2],.4,6,.4,"#7d8891")}}}for(let _=0;_<6;_++){let b=.5+_/6*6.2832,M=Math.round(b/6.2832*72)%72,E=m[M]+4,k=-513+Math.cos(b)*E,S=2+Math.sin(b)*E,T=-b;i.xf(k,0,S,T);for(let[z,X]of[[.9,.9],[.9,-.9],[-.9,.9],[-.9,-.9]])i.box(z,0,X,.3,40,.3,"#7d8891",{tx:1,tz:1});for(let z=4;z<40;z+=4.5)i.box(0,z,0,2.1,.22,2.1,"#7d8891");i.box(-.8,39.5,0,.8,7,9.5,"#5b6470",{back:"#fff6cf"});for(let z=0;z<4;z++)for(let X=-2;X<=2;X++)i.box(-1.3,40.2+z*1.6,X*1.8,.3,1.1,1.3,"#fffbe6",{win:5});i.M=null,n.flood.push([k,43,S])}e({t:"\u09B6\u09C7\u09B0-\u0987-\u09AC\u09BE\u0982\u09B2\u09BE \u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u0995\u09CD\u09B0\u09BF\u0995\u09C7\u099F \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE",x:-409,y:11.5,z:66,w:34,h:4,r:1.02,bg:"#17614a",fg:"#fff8dc",ctr:[-513,3],single:1}),ea(i,-404,86,13)}o("benarasi");{let h=Math.atan2(92,-22);i.xf(163.5,0,-318,h);for(let m of[5.4,-5.4])i.box(0,0,m,1.5,6.4,1.5,"#b5324a"),i.box(0,6.4,m,1.9,.5,1.9,"#e9b23c"),i.blob(0,7.6,m,.7,.9,.7,"#e9b23c",1,1);i.box(0,5.2,0,1.1,2,10.8,"#7d2742"),i.box(0,7.2,0,1.2,.3,11.2,"#e9b23c"),i.M=null;let u=Math.hypot(22,92),f=-22/u,p=-92/u;for(let m of[1,-1])e({t:"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF \u09AA\u09B2\u09CD\u09B2\u09C0",x:163.5-f*.62*m,y:6.2,z:-318-p*.62*m,w:9.6,h:1.7,r:h+(m>0?-Math.PI/2:Math.PI/2),bg:"#7d2742",fg:"#ffe08a",ctr:[152,-372]});let v=["#c5283d","#d9478a","#7b2d8b","#1f7a6b","#e08a1e","#2f5fa8","#b01e55","#0f8a5f","#e5b92f"],g=0;for(let m=12;m<96;m+=9){let d=161-22*m/95,y=-328-92*m/95,x=-p,_=f;for(let b=-2;b<=2;b++){let M=d+x*b*1.75,E=y+_*b*1.75,k=.72,S=6.4-Math.abs(b)*.12,T=S-2.3-g*7%5*.16,z=v[g++%9],X=[M-x*k,T,E-_*k],B=[M+x*k,T,E+_*k],N=[M+x*k,S,E+_*k],K=[M-x*k,S,E-_*k];i.quad(X,B,N,K,z),i.quad(B,X,K,N,z);let P=Z=>[Z[0],Z[1]===T?T+.35:Z[1],Z[2]];for(let Z of[.03,-.03]){let Y=q=>[q[0]+f*Z,q[1],q[2]+p*Z];Z>0?i.quad(Y(X),Y(B),Y(P(B)),Y(P(X)),"#f2cf6a"):i.quad(Y(B),Y(X),Y(P(X)),Y(P(B)),"#f2cf6a")}}i.box(d,6.45,y,.06,.06,9.4,"#6b6876",{r:Math.atan2(-_,x)+Math.PI/2})}i.xf(176,0,-352,.25);for(let[m,d]of[[-3,2.2],[3,2.2],[-3,-2.2],[3,-2.2]])i.box(m,0,d,.2,3.4,.2,"#7b5b45");i.quad([-3.6,3.1,2.9],[3.6,3.1,2.9],[3.6,4.3,0],[-3.6,4.3,0],"#a9b6bd",{w:[[0,0,1,3],[7,0,1,3],[7,3,1,3],[0,3,1,3]]}),i.quad([3.6,3.1,-2.9],[-3.6,3.1,-2.9],[-3.6,4.3,0],[3.6,4.3,0],"#a9b6bd",{w:[[0,0,1,3],[7,0,1,3],[7,3,1,3],[0,3,1,3]]}),i.box(0,.5,0,4,.08,1.4,"#c5283d"),i.box(1.2,.58,0,1.4,.03,1.4,"#f2cf6a");for(let m of[-2,0,2])i.box(m,0,.8,.14,2,.14,"#7b5b45"),i.box(m,0,-.8,.14,2,.14,"#7b5b45"),i.box(m,2,0,.14,.14,1.8,"#7b5b45");i.box(-2.7,.3,0,.5,.7,.5,"#4a6d8c"),i.blob(-2.7,1.25,0,.16,.18,.15,"#8a5a3c",1,0),i.M=null}o("shah-ali"),i.bevel(s.shahali,0,30,"#e8cfae",{win:2,seed:12,top:"#e2d7c1"});{let h=s.shahali,u=bi(h),f=p=>h.map(([v,g])=>[u[0]+(v-u[0])*p,u[1]+(g-u[1])*p]);for(let p of[4.2,11,20])i.prism(f(1.015),p,p+.7,"#b5473f",{top:"#b5473f"});i.prism(f(1.01),30,31.2,"#b5473f",{top:null}),i.box(42,30,22,9,4,8,"#dcd3c0",{r:.23,win:1}),i.box(52,30,40,6,3,6,"#dcd3c0",{r:.23}),e({t:"\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE",e:"Shah Ali Plaza",x:27.7,y:27,z:16.1,w:19,h:4.4,r:Math.atan2(6.5,21)+Math.PI,bg:"#7d2027",fg:"#ffe9b8",ctr:[42,28]}),e({t:"\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE",x:22.6,y:24.5,z:40.4,w:26,h:4.6,r:Math.atan2(-40.5,10),bg:"#7d2027",fg:"#ffe9b8",ctr:[42,28]}),e({t:"\u09B6\u09AA\u09BF\u0982 \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0",x:22.4,y:13.6,z:40.5,w:30,h:2.6,r:Math.atan2(-40.5,10),bg:"#1f5f8a",fg:"#ffffff",ctr:[42,28]})}o("fire-service"),i.bevel(s.fire,0,17,"#e9d9c3",{win:1,seed:40,top:"#e2d7c1"}),i.box(-186,0,14.5,26,6,7,"#e9e2d3",{r:.21});for(let h=-2;h<=2;h++){let u=-186+Math.cos(.21)*h*5+Math.sin(.21)*3.6,f=14.5-Math.sin(.21)*h*5+Math.cos(.21)*3.6;i.box(u,0,f,4,4.4,.2,h===0||h===1?"#4a4452":"#c4362f",{r:.21})}i.box(-207,0,-30,5,24,5,"#d9c9ae",{win:1,seed:9}),i.box(-207,24,-30,6.2,.8,6.2,"#c4362f");for(let h=3;h<24;h+=3.4)i.box(-203.9,h,-30,1.2,.2,4,"#c4362f");e({t:"\u09AB\u09BE\u09AF\u09BC\u09BE\u09B0 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8 \u0993 \u09B8\u09BF\u09AD\u09BF\u09B2 \u09A1\u09BF\u09AB\u09C7\u09A8\u09CD\u09B8",x:-185.2,y:5.35,z:18.1,w:22,h:1.7,r:.21,bg:"#c4362f",fg:"#fff8dc",ctr:[-184,-28]});for(let[h,u,f]of[[-229,0,1.4],[-196,-28,.2]]){i.xf(h,.15,u,f),i.box(2.7,.5,0,1.7,2,2.2,"#d8362e"),i.box(3.4,1.3,0,.5,.8,2,"#9fb6c4"),i.box(-.9,.5,0,5.2,2,2.2,"#d8362e"),i.box(-.9,1.1,0,5.24,.22,2.24,"#fff8dc"),i.box(-.3,2.6,.3,6,.22,.8,"#d9d9d2"),i.box(2.8,2.5,0,.5,.25,1.2,"#3f6fc0");for(let p of[2.6,-2])for(let v of[1,-1])i.cyl(p,.5,v*1-.14,.5,.5,.28,10,"#2b2a33",{axis:"z",capCol:"#8d8c94"});i.M=null}{let h=o("furniture"),u=[[84,201],[90,215],[142,329]],f=g=>{let m=u[0],d=u[1],y=Math.hypot(6,14);g>y&&(g-=y,m=u[1],d=u[2],y=Math.hypot(52,114));let x=g/y,_=(d[0]-m[0])/y,b=(d[1]-m[1])/y;return[m[0]+(d[0]-m[0])*x+b*7.7,m[1]+(d[1]-m[1])*x-_*7.7,Math.atan2(-b,_)]},p=["#9c6238","#7a4a2b","#b98350","#6d3f2c"],v=["#c44a4f","#3f7f8f","#d9a441","#6b5b95"];for(let g=0;g<17;g++){let[m,d,y]=f(8+g*7);i.xf(m,.15,d,y);let x=p[g%4],_=v[g*3%4];switch(g%5){case 0:i.box(0,.1,0,2.6,.5,1.1,_),i.box(0,.1,.5,2.6,1.15,.3,_),i.box(1.35,.1,0,.3,.8,1.2,_),i.box(-1.35,.1,0,.3,.8,1.2,_);break;case 1:i.box(0,0,0,2.2,.5,1.9,x,{top:"#f4ead0"}),i.box(-1.1,0,0,.14,1.6,2,x),i.box(1.1,0,0,.14,.8,2,x),i.box(-.75,.5,.45,.5,.18,.7,"#fffdf4"),i.box(-.75,.5,-.45,.5,.18,.7,"#fffdf4");break;case 2:i.box(0,0,.2,1.8,2.5,.7,x),i.box(-.44,.2,-.17,.8,2.1,.06,"#d9b68c"),i.box(.44,.2,-.17,.8,2.1,.06,"#d9b68c");break;case 3:for(let b=0;b<4;b++)i.box(b*.5-.8,0,b*.12,1,2.3,.09,p[b],{r:.15});break;default:i.box(0,.75,0,2,.1,1.1,x);for(let[b,M]of[[.8,.4],[.8,-.4],[-.8,.4],[-.8,-.4]])i.box(b,0,M,.1,.75,.1,x);for(let b of[1,-1])for(let M of[-.5,.5])i.box(M,.3,b*.95,.45,.1,.45,x),i.box(M,.3,b*1.17,.45,.8,.07,x)}i.M=null}}o("abu-taleb"),i.bevel(s.abutaleb,0,15.6,"#f1d9a4",{win:1,seed:21,top:"#e2d7c1"}),i.bevel(s.abutaleb2,0,12.4,"#e7c98f",{win:1,seed:22,top:"#e2d7c1"}),ea(i,58,-298,11),e({t:"\u09B6\u09B9\u09C0\u09A6 \u0986\u09AC\u09C1 \u09A4\u09BE\u09B2\u09C7\u09AC \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC",x:68,y:11.6,z:-310.4,w:24,h:2.4,r:.252,bg:"#fff8dc",fg:"#7d2027",ctr:[62,-323]}),o("bmis"),i.court(s.bmis,.5,9.3,"#cfe0d2",{win:1,seed:25,top:"#e2d7c1"}),i.blob(-6,2.6,270,1.8,1.6,1.8,"#86b06c",2,1),i.box(-6,0,270,.3,1.6,.3,"#7b6152"),i.blob(3,2.4,273,1.5,1.4,1.5,"#9cc07a",4,1),i.box(3,0,273,.3,1.4,.3,"#7b6152"),ea(i,26,262,10),e({t:"\u09AC\u09CD\u09AF\u09BE\u09AA\u099F\u09BF\u09B8\u09CD\u099F \u09AE\u09BF\u09B6\u09A8 \u0987\u09A8\u09CD\u099F\u09BF\u0997\u09CD\u09B0\u09C7\u099F\u09C7\u09A1 \u09B8\u09CD\u0995\u09C1\u09B2",x:2.6,y:7.6,z:284.9,w:24,h:2,r:.39,bg:"#2f5f8a",fg:"#ffffff",ctr:[-2,272]}),i.at(-149,190),i.bevel(s.church,0,7.5,"#f3ece0",{win:1,seed:30,top:"#d9d2c2"}),i.xf(-151,7.5,181,.27),i.quad([-20,0,7],[20,0,7],[20,5,0],[-20,5,0],"#b5594a"),i.quad([20,0,-7],[-20,0,-7],[-20,5,0],[20,5,0],"#b5594a"),i.tri([20,0,7],[20,0,-7],[20,5,0],"#f3ece0"),i.tri([-20,0,-7],[-20,0,7],[-20,5,0],"#f3ece0"),i.M=null,i.box(-131,0,178,4.4,15,4.4,"#f3ece0",{r:.27}),i.box(-131,15,178,4.8,4,4.8,"#b5594a",{r:.27,tx:.02,tz:.02}),i.box(-131,18.6,178,.3,3,.3,"#6b6876"),i.box(-131,20.2,178,1.7,.3,.3,"#6b6876",{r:.27}),o("radda"),i.bevel([[101,-74],[101,-52],[125,-48.5],[125.5,-58],[122.5,-78]],0,12.4,"#dbe8ea",{win:1,seed:50,top:"#e2d7c1"}),i.box(113,12.4,-64,7,3,6,"#dbe8ea"),i.box(113,0,-48.2,7,3.6,3,"#f7f5ee");for(let h of[0])i.box(120.2,9.2,-48.9,3.6,1.1,.3,"#1f8a55",{r:-.14}),i.box(120.2,7.95,-48.9,1.1,3.6,.3,"#1f8a55",{r:-.14});e({t:"\u09B0\u09BE\u09A1\u09CD\u09A1\u09BE \u098F\u09AE\u09B8\u09BF\u098F\u0987\u099A-\u098F\u09AB\u09AA\u09BF \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0",x:109.5,y:8.8,z:-50.4,w:14,h:2.2,r:-.144,bg:"#ffffff",fg:"#17614a",ctr:[113,-64]}),o("swimming");for(let h of["stand1","stand2"])if(s[h]){let u=s[h];i.prism(u,0,6.2,"#dfe6e6",{top:"#c9d6d8"});let f=[-323,-4];for(let p=1;p<4;p++)i.prism(u.map(([v,g])=>{let m=v-f[0],d=g-f[1],y=Math.hypot(m,d);return[v-m/y*-p*0,g]}).map(([v,g])=>[v,g]),6.2,6.21,"#c9d6d8",{top:null})}i.flat(r.swim,.22,"#e6ded0"),t.areas.filter(h=>h[0]==="pool").forEach(([,h],u)=>{let f=bi(h);if(!(Math.hypot(f[0]+323,f[1])>70)&&(i.flat(h,.34,"#8fd0dc",[0,0,1,4]),i.ribbon([...h,h[0]],1.2,.4,"#f7f5ec"),f[2]>900)){let[p,v,g,m]=h;for(let d=1;d<8;d++){let y=d/8,x=(M,E)=>[M[0]+(E[0]-M[0])*y,M[1]+(E[1]-M[1])*y],_=x(p,v),b=x(m,g);i.ribbon([_,b],.28,.42,d%2?"#d8574e":"#f7f5ec")}}}),i.box(-303,0,8,2.4,10,2.4,"#f8f4e8",{r:.5});for(let h of[3,5,7.5,10])i.box(-306,h,9.6,6,.25,2,"#4b7ba6",{r:.5});e({t:"\u09B8\u09C8\u09AF\u09BC\u09A6 \u09A8\u099C\u09B0\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE \u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u09B8\u09C1\u0987\u09AE\u09BF\u0982 \u0995\u09AE\u09AA\u09CD\u09B2\u09C7\u0995\u09CD\u09B8",x:-305,y:4.2,z:37.6,w:26,h:2.4,r:-.05,bg:"#1f5f8a",fg:"#ffffff",ctr:[-323,-3]}),o("indoor");{let[h,u,f,p]=s.indoor;i.bevel(s.indoor,0,11,"#f8f1e0",{win:0,top:"#e2d7c1"});let v=10,g=(d,y,x)=>[d[0]+(y[0]-d[0])*x,d[1]+(y[1]-d[1])*x],m=d=>11+9.5*Math.sin(Math.PI*d)**.8;for(let d=0;d<v;d++){let y=d/v,x=(d+1)/v,_=g(h,u,y),b=g(h,u,x),M=g(p,f,x),E=g(p,f,y);i.quad([E[0],m(y),E[1]],[M[0],m(x),M[1]],[b[0],m(x),b[1]],[_[0],m(y),_[1]],d%2?"#7fa7b5":"#92b7c2",{id:.2+d*.055,w:[[0,y*70,1,3],[0,x*70,1,3],[80,x*70,1,3],[80,y*70,1,3]]}),i.quad([E[0],11,E[1]],[M[0],11,M[1]],[M[0],m(x),M[1]],[E[0],m(y),E[1]],"#f3ece0",{id:.77}),i.quad([b[0],11,b[1]],[_[0],11,_[1]],[_[0],m(y),_[1]],[b[0],m(x),b[1]],"#f3ece0",{id:.78})}for(let[d,y]of[[p,f],[h,u]])for(let x=0;x<=8;x++){let _=g(d,y,x/8);i.box(_[0],0,_[1],1.3,11.6,1.3,"#b5594a",{r:.23})}i.box(-219,0,-474,22,5,9,"#efe8d8",{r:.23,win:2}),e({t:"\u09B6\u09B9\u09C0\u09A6 \u09B8\u09CB\u09B9\u09B0\u09BE\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A6\u09C0 \u0987\u09A8\u09A1\u09CB\u09B0 \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE",x:-217.6,y:9,z:-479.2,w:34,h:2.8,r:.228,bg:"#17614a",fg:"#fff8dc",ctr:[-228,-519]})}o("adarsha"),i.bevel([[177,39],[176,18],[251.5,15],[252,29.5],[190,32],[190.5,38]],0,13.3,"#f8dcc6",{win:1,seed:33,top:"#ddd3bf"}),i.bevel([[202.5,112],[232.5,113],[232,123],[202.5,122]],0,7.1,"#e9efd2",{win:1,seed:34,top:"#ddd3bf"});for(let h of[3.4,6.5,9.6])i.box(221,h,31.2,60,.22,1.5,"#fffdf4",{r:.024});for(let h=0;h<13;h++)i.box(191.6+h*4.9,0,32.7-h*.118,.3,9.8,.3,"#fffdf4");ea(i,220,42,12),i.disc(221,.3,42,2.4,16,"#f8dcc6");for(let h=0;h<5;h++)for(let u=0;u<9;u++){let f=208+u*2.6,p=50+h*2.2;i.cyl(f,.2,p,.3,.26,.8,7,"#33405f",{cap:!1}),i.cyl(f,1,p,.3,.17,.75,7,"#ffffff"),i.blob(f,1.95,p,.22,.22,.22,h%2?"#8a5a3c":"#26202a",0,1)}for(let h of[70,102]){for(let u of[217.5,224.5])i.box(u,.2,h,.16,2.4,.16,"#ffffff");i.box(221,2.5,h,7.2,.16,.16,"#ffffff")}e({t:"\u0986\u09A6\u09B0\u09CD\u09B6 \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC",e:"Adarsha High School",x:222,y:11.9,z:31,w:22,h:2.5,r:.035,bg:"#1c7a5c",fg:"#fff8dc",ctr:[215,62]}),e({t:"\u0986\u09A6\u09B0\u09CD\u09B6 \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC",x:214,y:5.6,z:3,w:11,h:1.7,r:Math.PI,bg:"#1c7a5c",fg:"#fff8dc",ctr:[215,62]})}var nn="#ffffff",nl=(i,t,e,n,s,r=.02)=>{let[o,a]=n?[[t,e+r],[t,e-r]]:[[t-r,e],[t+r,e]];i.quad([o[0],.04,o[1]],[a[0],.04,a[1]],[a[0],.92,a[1]],[o[0],.92,o[1]],s),i.quad([a[0],.04,a[1]],[o[0],.04,o[1]],[o[0],.92,o[1]],[a[0],.92,a[1]],s)},el={balc(){let i=new Ht;i.bev=.05,i.tint=1,i.box(0,-.16,.56,2.5,.2,1.14,nn),i.box(0,.04,1.07,2.5,.8,.11,nn),i.bev=0;for(let t of[1,-1])i.box(t*1.195,.04,.54,.11,.8,1,nn);return i.tint=0,i.box(0,.84,1.07,2.56,.07,.17,"#fbf7ec"),i},grill(){let i=new Ht;i.bev=.04,i.tint=1,i.box(0,-.16,.52,2.5,.2,1.06,nn),i.bev=0,i.tint=0;let t="#4b4350";for(let e=0;e<12;e++)nl(i,-1.2+e*2.4/11,1,0,t);for(let e of[1,-1])for(let n=0;n<4;n++)nl(i,e*1.2,.12+n*.24,1,t);i.box(0,.92,1,2.46,.06,.07,t);for(let e of[1,-1])i.box(e*1.2,.92,.5,.07,.06,1,t);return i},shade(){let i=new Ht;return i.tint=1,i.box(0,0,.27,1,.11,.56,nn),i},ac(){let i=new Ht;i.bev=.05,i.box(0,0,.3,.86,.58,.34,"#f4f2ec"),i.bev=0,i.cyl(-.12,.29,.47,.22,.22,.02,12,"#5d6068",{axis:"z",capCol:"#8b9098"}),i.cyl(-.12,.29,.492,.05,.05,.01,6,"#40434b",{axis:"z"});for(let t of[.3,-.3])i.box(t,-.08,.24,.05,.08,.46,"#8a8f96");return i.box(.5,-.9,.06,.05,1.2,.05,"#e6e2d8"),i},tank(){let i=new Ht;i.bev=.05,i.box(0,0,0,1.7,.5,1.7,"#cfc8ba"),i.bev=0,i.tint=1;let t=.5;for(let e=0;e<3;e++)i.cyl(0,t,0,.66,.66,.4,14,nn,{cap:!1}),i.cyl(0,t+.4,0,.66,.61,.04,14,nn,{cap:!1}),i.cyl(0,t+.44,0,.61,.66,.04,14,nn,{cap:!1}),t+=.48;return i.cyl(0,t,0,.66,.24,.3,14,nn),i.cyl(0,t+.3,0,.22,.2,.1,10,nn),i},solar(){let i=new Ht;for(let t of[-1.02,0,1.02])i.quad([t-.48,.25,.8],[t+.48,.25,.8],[t+.48,1,-.7],[t-.48,1,-.7],"#27406b"),i.quad([t+.48,.25,.8],[t-.48,.25,.8],[t-.48,1,-.7],[t+.48,1,-.7],"#c9ced4"),i.quad([t-.02,.262,.8],[t+.02,.262,.8],[t+.02,1.012,-.7],[t-.02,1.012,-.7],"#9fb4d2"),i.quad([t-.48,.637,.05],[t+.48,.637,.05],[t+.48,.657,.01],[t-.48,.657,.01],"#9fb4d2");for(let t of[1.4,-1.4])i.box(t,0,-.66,.06,1,.06,"#9aa1a8"),i.box(t,0,.72,.06,.28,.06,"#9aa1a8");return i},plant(){let i=new Ht;return i.cyl(0,0,0,.2,.28,.42,8,"#c0633f",{capCol:"#5a4334"}),i.tint=1,i.blob(0,.82,0,.42,.5,.42,nn,2,1),i.blob(.2,1.12,.1,.26,.3,.26,"#f2fbe8",4,0),i},wash(){let i=new Ht;for(let e of[2,-2])i.box(e,0,0,.07,1.9,.07,"#8a8f96");return i.box(0,1.8,0,4,.025,.025,"#e8e4da"),["#ffffff","#e2574c","#f2c54b","#ffffff","#5b9bc4"].forEach((e,n)=>{let s=-1.5+n*.74,r=.75+n%3*.18;i.tint=n===1||n===4?1:0,i.quad([s-.28,1.8-r,.1],[s+.28,1.8-r,.04],[s+.28,1.8,0],[s-.28,1.8,0],e),i.quad([s+.28,1.8-r,.04],[s-.28,1.8-r,.1],[s-.28,1.8,0],[s+.28,1.8,0],e)}),i},stub(){let i=new Ht;i.box(0,0,0,.34,.7,.34,"#c4bdb0");for(let[t,e]of[[.1,.1],[.1,-.1],[-.1,.1],[-.1,-.1]])i.box(t,.7,e,.035,.7,.035,"#9a5a3c");return i},dish(){let i=new Ht;return i.box(0,0,0,.07,.9,.07,"#8a8f96"),i.cyl(0,1.05,.05,.12,.5,.2,14,"#e9ebea",{axis:"z",capCol:"#cfd3d4"}),i.box(0,1.03,.2,.04,.04,.5,"#8a8f96"),i}},Ru={balc(){let i=new Ht;return i.tint=1,i.box(0,-.16,.56,2.5,1,1.14,nn),i},grill(){let i=new Ht;i.tint=1,i.box(0,-.16,.52,2.5,.2,1.06,nn),i.tint=0;let t="#4b4350";for(let e=0;e<6;e++)nl(i,-1.2+e*.48,1,0,t,.035);return i.quad([-1.23,.88,1.02],[1.23,.88,1.02],[1.23,.98,1.02],[-1.23,.98,1.02],t),i},ac(){let i=new Ht;return i.box(0,0,.3,.86,.58,.34,"#e4e2dc"),i},tank(){let i=new Ht;return i.box(0,0,0,1.7,.5,1.7,"#cfc8ba"),i.tint=1,i.cyl(0,.5,0,.66,.66,1.44,8,nn,{cap:!1}),i.cyl(0,1.94,0,.66,.2,.35,8,nn),i},plant(){let i=new Ht;return i.cyl(0,0,0,.2,.28,.42,5,"#c0633f"),i.tint=1,i.blob(0,.85,0,.45,.55,.45,nn,2,0),i}},w1=["#2c2b33","#2c2b33","#2f6fae","#2c2b33","#e7e3d6"],Cu=["#5f9a4c","#7fb35c","#4d8a55","#9abf5e"],E1=["#e2574c","#5b9bc4","#f2a03d","#9b5fa5","#3f9f86"],na=class{constructor(t,e){this.L={},this.G=new Map,this.scene=t,this.inst=e;for(let n in el)this.L[n]=[];this.at=[1e9,0,0]}add(t,e,n,s,r,o=nn,a=1,c=1,l=1){this.L[t].push([e,n,s,r,a,c,l,o])}dress(t,e){let n=ds(77),s=(p,v,g)=>{let m=!1;for(let d=0,y=p.length-1;d<p.length;y=d++)p[d][1]>g!=p[y][1]>g&&v<(p[y][0]-p[d][0])*(g-p[d][1])/(p[y][1]-p[d][1])+p[d][0]&&(m=!m);return m},r=p=>"#"+new $t(p).multiplyScalar(.86).getHexString();for(let p of e){let v=Math.floor((p.h-.5)/3.1),g=n(),m=n()<.5?"balc":"grill",d=n()<.45?"#fbf6ea":r(p.col),y=.25+n()*.5,x=n()*.3,_=g<.5;if(!p.glass)for(let X of p.walls){let B=-X.tz,N=X.tx,K=Math.atan2(B,N),P=X.l/X.nc,Z=(ft,J)=>[X.x+X.tx*ft+B*J,X.z+X.tz*ft+N*J];if(X.l<2.6)continue;let Y=Z(X.l/2,1.7),q=!t.inB(...Y),st=p.sign.reduce((ft,J)=>J.nx*B+J.nz*N>.9?Math.max(ft,J.rows):ft,0);if(!q)continue;let ut=[];if(v>1){for(let ft=0;ft<X.nc;ft++)if(n()<y&&(ft===0||!ut[ft-1]||n()<.3)){let J=Z((ft+.5)*P,1.5);ut[ft]=!t.inB(...J)}}for(let ft=1;ft<v;ft++)if(!(ft<=st)){if(_){let[J,gt]=Z(X.l/2,0);this.add("shade",J,ft*3.1+2.56,gt,K,d,X.l-.5,1,1)}for(let J=0;J<X.nc;J++){let[gt,wt]=Z((J+.5)*P,0);if(ut[J]){if(this.add(m,gt,ft*3.1,wt,K,d,P*.84/2.5,1,1),n()<.28){let[Lt,It]=Z((J+.5)*P+(n()-.5)*P*.5,.72);this.add("plant",Lt,ft*3.1+.04,It,0,Cu[n()*4|0],.6,.75,.6)}}else if(n()<x){let[Lt,It]=Z((J+.5)*P,0);this.add("ac",Lt,ft*3.1+.24,It,K)}}}}let[b,M]=p.c,E=(X,B)=>{for(let N=0;N<X;N++){let K=Math.sqrt(p.A)*.55,P=b+(n()-.5)*2*K,Z=M+(n()-.5)*2*K;if([[B,B],[B,-B],[-B,B],[-B,-B]].every(Y=>s(p.P,P+Y[0],Z+Y[1]))&&!(p.hut&&Math.hypot(P-p.hut[0],Z-p.hut[1])<p.hut[2]+B)&&!(p.huts||[]).some(Y=>Math.hypot(P-Y[0],Z-Y[1])<Y[2]+B)&&!k.some(Y=>Math.hypot(Y[0]-P,Y[1]-Z)<Y[2]+B))return k.push([P,Z,B]),[P,Z]}return null},k=[],S=p.walls.length?Math.atan2(-p.walls[0].tz,p.walls[0].tx):0,T=p.A>150,z;for(let X=0;X<(T?2:1);X++)n()<.82&&(z=E(6,1.2))&&this.add("tank",z[0],p.h,z[1],S,w1[n()*5|0]);if(v>3&&n()<.42&&(z=E(6,1.9))&&(this.add("solar",z[0],p.h,z[1],S),T&&(z=E(4,1.9))&&this.add("solar",z[0],p.h,z[1],S)),n()<.4&&(z=E(6,2.2))&&this.add("wash",z[0],p.h,z[1],S+(n()<.5?Math.PI/2:0),E1[n()*5|0]),n()<.38)for(let X=0,B=2+n()*5|0;X<B;X++)(z=E(3,.5))&&this.add("plant",z[0],p.h,z[1],0,Cu[n()*4|0],1,.8+n()*.7,1);if(n()<.3&&(z=E(4,.6))&&this.add("dish",z[0],p.h,z[1],n()*6),!p.glass&&!p.land&&n()<.22&&p.A>60)for(let X of p.P){let B=Math.hypot(b-X[0],M-X[1])||1,N=X[0]+(b-X[0])/B*1.1,K=X[1]+(M-X[1])/B*1.1;s(p.P,N,K)&&this.add("stub",N,p.h,K,S)}}this.n=0;let o=new qs,a=new vn,c=new Me,l=new W,h=new W,u=new W(0,1,0),f=new $t;this.M={};for(let p in el){let v=this.L[p],g=el[p]().build(1),m=new Map;if(this.n+=v.length,!v.length)continue;let d=new Float32Array(v.length*16),y=new Float32Array(v.length*3);v.forEach((M,E)=>{a.setFromAxisAngle(u,M[3]),c.compose(l.set(M[0],M[1],M[2]),a,h.set(M[4],M[5],M[6])),c.toArray(d,E*16),f.set(M[7]),y.set([f.r,f.g,f.b],E*3);let k=Math.floor(M[0]/40)+","+Math.floor(M[2]/40);(m.get(k)||m.set(k,[]).get(k)).push(E)});let x=this.inst(g,Math.min(v.length,6e3),this.scene,{defs:{INST:1,TANK:1,DET:1},cast:!0});x.count=0;let _=null,b=0;if(Ru[p]){let M=Ru[p]().build(1);b=M.index.count/3,_=this.inst(M,Math.min(v.length,6e3),this.scene,{defs:{INST:1,TANK:1,DET:1},cast:!0}),_.count=0}this.M[p]={mesh:x,far:_,mats:d,cols:y,cells:m,tris:g.index.count/3,ft:b}}this.L=null}focus(t,e,n){if(n===this.at[2]&&(!n||Math.hypot(t-this.at[0],e-this.at[1])<n*.09))return!1;this.at=[t,e,n],we.uDet.value.set(t,e,Math.max(n,1)),this.tris=0;let s=n*n*.9,r=o=>o?Math.min(n*.42,110)**2:1e9;for(let o in this.M){let a=this.M[o],{mats:c,cols:l,cells:h}=a,u=[a.mesh,a.far].filter(Boolean),f=[0,0],p=r(a.far);if(n)for(let v=Math.floor((t-n)/40);v<=Math.floor((t+n)/40);v++)for(let g=Math.floor((e-n)/40);g<=Math.floor((e+n)/40);g++){let m=h.get(v+","+g);if(m)for(let d of m){let y=d*16,x=c[y+12]-t,_=c[y+14]-e,b=x*x+_*_;if(b>s)continue;let M=b<p?0:1,E=u[M],k=f[M];k>=E.instanceMatrix.count||(E.instanceMatrix.array.set(c.subarray(y,y+16),k*16),E.geometry.attributes.iCol.array.set(l.subarray(d*3,d*3+3),k*3),f[M]++)}}u.forEach((v,g)=>{v.count=f[g],v.visible=f[g]>0,v.instanceMatrix.needsUpdate=v.geometry.attributes.iCol.needsUpdate=!0}),this.tris+=f[0]*a.tris+f[1]*a.ft}return!0}};var T1=[-640,-570,500,500],ia='"Hind Siliguri",sans-serif';var Pu=(i,t,e,n)=>{let s=n[0]-e[0],r=n[1]-e[1],o=s*s+r*r,a=o?Math.max(0,Math.min(1,((i-e[0])*s+(t-e[1])*r)/o)):0;return[Math.hypot(i-e[0]-a*s,t-e[1]-a*r),a]};function Nn(i,t,e,n={}){let s=new Oi(i,wn({defs:{INST:1,...n.defs||{}}}),t),r=new Float32Array(t*3).fill(1),o=new Float32Array(t),a=new Float32Array(t);for(let c=0;c<t;c++)o[c]=Math.random();if(i.setAttribute("iCol",new oi(r,3)),i.setAttribute("iPh",new oi(o,1)),n.defs&&n.defs.SWING){let c=new oi(a,1);c.setUsage(as),i.setAttribute("iMv",c)}return s.frustumCulled=!1,s.receiveShadow=!0,s.castShadow=!!n.cast,n.cast&&(s.customDepthMaterial=Vc({defs:{INST:1,...n.defs||{}}})),n.dyn&&s.instanceMatrix.setUsage(as),e.add(s),s}var il=[];function sa(i,t,e,n){let s=t.build(1),r=new Oi(s,i.material,i.count);for(let o of["iCol","iPh","iMv"])i.geometry.attributes[o]&&s.setAttribute(o,i.geometry.attributes[o]);return r.instanceMatrix=i.instanceMatrix,r.frustumCulled=!1,r.receiveShadow=i.receiveShadow,r.castShadow=i.castShadow,r.customDepthMaterial=i.customDepthMaterial,r.visible=!1,i.parent.add(r),il.push([i,r,e,n]),r}var Lu=new Me,Iu=new vn,A1=new W(0,1,0),R1=new W,C1=new W,hn=(i,t,e,n,s,r,o=1,a)=>{Iu.setFromAxisAngle(A1,r),Lu.compose(R1.set(e,n,s),Iu,C1.set(o,a||o,o)),i.setMatrixAt(t,Lu)};function Du(i,t,e){let n=ds(1010),s=fs(t.nodes),r=t.names,o={nodes:s,names:r,anim:[]},a={flood:[],lamp:[]},c=o.edges=t.edges.map(R=>({a:R[0],b:R[1],ty:R[2],w:R[3],ow:R[4],n:R[5],jn:R[6],big:R[7],P:[R[0],...R.slice(8),R[1]].map(F=>s[F])})),l=new Ht,[h,u,f,p]=T1,v=27,g=(R,F,O)=>l.quad([R[0],-v,R[1]],[F[0],-v,F[1]],[F[0],0,F[1]],[R[0],0,R[1]],"#f0dfbd",{w:[[0,-v,1,7],[O,-v,1,7],[O,0,1,7],[0,0,1,7]]});g([h,p],[f,p],f-h),g([f,p],[f,u],p-u),g([f,u],[h,u],f-h),g([h,u],[h,p],p-u),l.quad([h,0,p],[f,0,p],[f,0,u],[h,0,u],"#e8d9bd",{id:.01});for(let[R,F,O]of[[h,t.l5[0],-1],[f,t.l5[1],1]])for(let $ of[-8,8]){let w=(V,G,H)=>{let Q=[];for(let at=0;at<24;at++){let mt=at/24*6.2832;Q.push([R+O*G,-15+Math.cos(mt)*V,F+$+Math.sin(mt)*V])}for(let at=1;at<23;at++)O>0?l.tri(Q[0],Q[at],Q[at+1],H,{id:V/10}):l.tri(Q[0],Q[at+1],Q[at],H,{id:V/10})};w(4.4,.15,"#cfcabd"),w(3.6,.3,"#5a5563"),w(1.2,.4,"#8a8593")}let m=new ve(l.build(),wn({defs:{WIN:1}}));m.receiveShadow=!0,m.renderOrder=-10,i.add(m);let d=new Ht,y=.15,x=o.areas=t.areas.map(R=>[R[0],fs(R[1])]);t.areas=x,t.ar=Object.fromEntries(Object.entries(t.ar).map(([R,F])=>[R,fs(F)])),t.sp=Object.fromEntries(Object.entries(t.sp).map(([R,F])=>[R,fs(F)])),t.metro=fs(t.metro);let _={park:"#a9cc7c",play:"#d9cc8e",pitch:"#9fca70",grave:"#b2cd8c",yard:"#e3cfa2",water:"#5fb6c9",tank:"#d5cebf"};for(let[R,F]of x)_[R]&&d.flat(F,y,_[R]);d.flat(t.ar.stadium.map(([R,F])=>[-513+(R+513)*1.12,3+(F-3)*1.12]),y,"#f6eed9"),d.flat(t.ar.swim,y,"#f3ecda"),d.flat([[-238,24],[-150,6],[-168,-78],[-250,-62]],y,"#f6eed9");let b=R=>R[0]>h+.5&&R[0]<f-.5&&R[1]>u+.5&&R[1]<p-.5,M=R=>[Math.max(h,Math.min(f,R[0])),Math.max(u,Math.min(p,R[1]))],E=(R,F,O,$)=>{let w=ln(R,F/2).map(M),V=ln(R,-F/2).map(M);for(let G=0;G<R.length-1;G++)d.quad([w[G][0],y,w[G][1]],[V[G][0],y,V[G][1]],[V[G+1][0],y,V[G+1][1]],[w[G+1][0],y,w[G+1][1]],O,{n:[0,1,0],id:$})},k=(R,F,O,$)=>{let w=[];for(let V=0;V<12;V++)w.push(M([R[0]+Math.cos(V/12*6.2832)*F,R[1]+Math.sin(V/12*6.2832)*F]));d.flat(w,y,O,null,$)},S=R=>R.ty===0||R.ty===2||R.ty===1,T=R=>R.ty===0?7:5;for(let R of c)if(S(R)){E(R.P,R.w+T(R),"#dcc8a3",.2);for(let F of R.P)k(F,(R.w+T(R))/2,"#dcc8a3",.2)}for(let R of c){let F=S(R)?"#8f8b96":"#a8a2a5",O=.42;if(E(R.P,R.w,F,O),!S(R))for(let $ of R.P)k($,R.w/2,F,O)}for(let R of c)if(S(R)){E(R.P,R.w,"#8f8b96",.42);for(let F of R.P)b(F)&&k(F,R.w/2,"#8f8b96",.42)}k([-4,-16],22,"#8f8b96",.42);let z=(R,F,O,$,w,V="#ffffff")=>{let G=ln(R,F),H=$;for(let Q=0;Q<G.length-1;Q++){let[at,mt]=G[Q],[xt,it]=G[Q+1],I=Math.hypot(xt-at,it-mt);if(I<.1)continue;let j=(xt-at)/I,tt=(it-mt)/I;for(;H<I;){let dt=Math.min(H+O,I),_t=[at+j*H,mt+tt*H],Tt=[at+j*dt,mt+tt*dt];b(_t)&&b(Tt)&&d.quad([_t[0]+tt*w,y,_t[1]-j*w],[_t[0]-tt*w,y,_t[1]+j*w],[Tt[0]-tt*w,y,Tt[1]+j*w],[Tt[0]+tt*w,y,Tt[1]-j*w],V,{n:[0,1,0],id:.43}),H+=O+$}H-=I}};for(let R of c)if(!R.jn&&R.ty<=2){if(R.P.reduce(($,w,V)=>V?$+Math.hypot(w[0]-R.P[V-1][0],w[1]-R.P[V-1][1]):0,0)<14)continue;let O=R.ow?Math.max(1,Math.round(R.w/3.4)):2;for(let $=1;$<O;$++)z(R.P,R.w/2-R.w*$/O,3,5,.12)}for(let R of c)if(R.ty===0&&!R.jn)for(let F of[0,1]){let O=F?R.P.slice().reverse():R.P;if(Math.hypot(O[0][0]+4,O[0][1]+16)>24)continue;let $=17,w=0;for(;w<O.length-1;){let at=Math.hypot(O[w+1][0]-O[w][0],O[w+1][1]-O[w][1]);if($<at)break;$-=at,w++}if(w>=O.length-1)continue;let V=Math.hypot(O[w+1][0]-O[w][0],O[w+1][1]-O[w][1]),G=(O[w+1][0]-O[w][0])/V,H=(O[w+1][1]-O[w][1])/V,Q=[O[w][0]+G*$,O[w][1]+H*$];for(let at=-R.w/2+.6;at<R.w/2-.3;at+=1.15){let mt=[Q[0]-H*at,Q[1]+G*at],xt=.3,it=1.7;d.quad([mt[0]-G*it-H*xt,y,mt[1]-H*it+G*xt],[mt[0]+G*it-H*xt,y,mt[1]+H*it+G*xt],[mt[0]+G*it+H*xt,y,mt[1]+H*it-G*xt],[mt[0]-G*it+H*xt,y,mt[1]-H*it-G*xt],"#ffffff",{n:[0,1,0],id:.43})}}let X=wn({double:!0});X.depthWrite=!1;let B=new ve(d.build(),X);B.receiveShadow=!0,B.renderOrder=-9,i.add(B);let N=new Ht,K=["#f4e6c6","#f0d08c","#eeb77c","#e79a7c","#f3ead9","#bcd3a0","#8fc3b4","#a9cbe0","#f1c4b4","#c5634a","#d9c3df","#f6efe2","#e8d3a8","#b9704f","#cfe0dc","#ecd9b8"],P=["#d9d0bf","#cdc6b8","#e4dac6","#c9826a","#bfc7b4"],Z=["#a9bfc6","#c9785a","#8fb0ba","#7fa58c"],Y=t.shop||[],q=(R,F,O)=>Y.some($=>Math.abs($[0]-R)<O&&Math.abs($[1]-F)<O),st=[],ut=[],ft=[],J=o.walls=[],gt=c.filter(S),wt=c.filter(R=>S(R)||/বেনারসি|ফলপট্টি|এভিনিউ|মেইন/.test((r[R.n]||[""])[0])),Lt=(R,F,O,$)=>{let w=[1e9];for(let V of O)for(let G=0;G<V.P.length-1;G++){let H=V.P[G],Q=V.P[G+1];if(Math.min(H[0],Q[0])-$>R||Math.max(H[0],Q[0])+$<R||Math.min(H[1],Q[1])-$>F||Math.max(H[1],Q[1])+$<F)continue;let[at,mt]=Pu(R,F,H,Q);at-V.w/2<w[0]&&(w=[at-V.w/2,V,H[0]+(Q[0]-H[0])*mt,H[1]+(Q[1]-H[1])*mt])}return w};o.near=Lt,o.blds=[];let It=[],Wt=R=>It.push([Math.min(...R.map(F=>F[0])),Math.max(...R.map(F=>F[0])),Math.min(...R.map(F=>F[1])),Math.max(...R.map(F=>F[1])),R]);for(let R in t.sp)/stand/.test(R)||Wt(t.sp[R]);Wt([[177,39],[176,18],[251.5,15],[252,29.5],[190,32],[190.5,38]]);let Zt=o.inB=(R,F)=>{for(let[O,$,w,V,G]of It){if(R<O||R>$||F<w||F>V)continue;let H=!1;for(let Q=0,at=G.length-1;Q<G.length;at=Q++)G[Q][1]>F!=G[at][1]>F&&R<(G[at][0]-G[Q][0])*(F-G[Q][1])/(G[at][1]-G[Q][1])+G[Q][0]&&(H=!H);if(H)return!0}return!1},Vt=[],he=new Map,nt=(R,F,O)=>{let $=R.reduce((H,Q)=>H+Math.hypot(Q[0]-F,Q[1]-O),0)/R.length,w=13*3.1+1,V=32,G=H=>Array.from({length:V},(Q,at)=>{let mt=-at/V*6.2832;return[F+Math.cos(mt)*H,O+Math.sin(mt)*H]});N.at(F,O),N.bevel(G($+1.6),0,6.2,"#efe7d8",{win:2,seed:7,cw:.1,top:"#e6dccb",b:.2}),N.bevel(G($),6.2,w,"#3b6694",{top:"#e9ecea",cap:"#f4f4f0",b:.3,par:.9});for(let H=6.2+3.1;H<w-1;H+=3.1)N.cyl(F,H-.14,O,$+.14,$+.14,.3,V,"#f4f6f6",{cap:!1});for(let H=0;H<72;H++){let Q=H/72*6.2832,at=new $t().setHSL(H/12%1,1,.56),mt=F+Math.cos(Q)*($+.2),xt=O+Math.sin(Q)*($+.2);N.box(mt,6.4,xt,.1,w-6.7,.1,"#"+at.getHexString(),{r:-Q,win:5})}for(let H of[1,-1]){let Q=(-4-F)*H,at=(-16-O)*H,mt=Math.hypot(Q,at);ft.push({t:"FS SQUARE",x:F+Q/mt*($-.4),y:w+1.1,z:O+at/mt*($-.4),w:12,h:2.3,r:Math.atan2(Q/mt,at/mt),bg:"#ffffff",fg:"#d8262e",ctr:[F,O],single:1})}o.fsq=[F,O,$+.06,6.2,w],o.blds.push([F,O,$,w])};for(let R of t.b){let F=fs(R.slice(2)),[O,$,w]=bi(F),V=R[0],G=V*3.1+(w<38?.1:.9),H=n()*90;if(Math.abs(O-20)<4&&Math.abs($+74)<4){nt(F,O,$);continue}if(Math.hypot(O+4,$+16)<20||w<36||Math.abs(O-212)<9&&Math.abs($-25)<7||Math.abs(O-217)<4&&Math.abs($-117.5)<4||V===1&&w<52)continue;N.at(O,$),Wt(F),o.blds.push([O,$,Math.sqrt(w)*.7,G]);let Q=Lt(O,$,wt,34),at=q(O,$,Math.sqrt(w)*.75+7),mt=Q[0]<24||at;if(V===1&&w<60)N.prism(F,0,2.7,Z[H*7%4|0],{win:3,seed:H,top:Z[H*3%4|0]});else{let xt=R[1]?"#e6ecd9":K[H*13%16|0],it=[],I=!R[1]&&V>=7&&w>170&&Q[0]<24&&H%1<.34,j=(H*3|0)%5*.1;N.bevel(F,0,G,I?"#dfe4e4":xt,{win:I?8:mt?2:1,seed:H,cw:I?.1:j,out:it,top:P[H*5%5|0],cap:I?"#dfe0db":"#ece2d0",b:Math.min(.45,.2+G*.012),par:G>6?.9:0});let tt={P:F,c:[O,$],h:G,col:xt,A:w,walls:it,glass:I,sign:[]};if(Vt.push(tt),w>95&&n()<.72){let dt=2.8+n()*1.2,_t=F[0],Tt=F[1],zt=Math.atan2(-(Tt[1]-_t[1]),Tt[0]-_t[0]);n(),N.bev=.14,N.box(O,G,$,dt+1,2.5,dt,xt,{r:zt,top:"#e4dac6"}),N.box(O,G+2.5,$,dt+1.5,.18,dt+.5,"#efe6d3",{r:zt}),N.bev=0;let Xt=dt/2+.03;N.box(O+Math.sin(zt)*Xt,G,$+Math.cos(zt)*Xt,.95,2,.08,"#6e4a3a",{r:zt}),tt.hut=[O,$,dt*.85]}if(R[1]){N.blob(O,G+1.2,$,2.6,2.6,2.6,"#8fb8a4",0,2),N.box(O,G+3.4,$,.16,1.5,.16,"#c9a23f");let dt=F[0];N.cyl(O+(dt[0]-O)*.8,G,$+(dt[1]-$)*.8,.8,.65,9,8,"#e6ecd9"),N.blob(O+(dt[0]-O)*.8,G+9.4,$+(dt[1]-$)*.8,.95,1.2,.95,"#8fb8a4",0,1)}}if(mt){let xt=at&&Q[0]>24?Lt(O,$,c,40):Q,it=null;if(xt[1])for(let I=0;I<F.length;I++){let j=F[I],tt=F[(I+1)%F.length],dt=Math.hypot(tt[0]-j[0],tt[1]-j[1]);if(dt<4)continue;let _t=(j[0]+tt[0])/2,Tt=(j[1]+tt[1])/2,zt=Lt(_t,Tt,[xt[1]],40),Xt=-(tt[1]-j[1])/dt,ce=(tt[0]-j[0])/dt;(_t-O)*Xt+(Tt-$)*ce<0&&(Xt=-Xt,ce=-ce),((zt[2]-_t)*Xt+(zt[3]-Tt)*ce)/(Math.hypot(zt[2]-_t,zt[3]-Tt)||1)>.75&&(!it||zt[0]<it.d)&&(it={d:zt[0],mx:_t,mz:Tt,nx:Xt,nz:ce,l:dt,h:G,cx:O,cz:$,e:xt[1],tx:(tt[0]-j[0])/dt,tz:(tt[1]-j[1])/dt})}it&&it.d<22&&(it.main=Q[0]<24,J.push(it))}}{let R=t.sp.shahali,[F,O]=bi(R);for(let $=0;$<R.length;$++){let w=R[$],V=R[($+1)%R.length],G=Math.hypot(V[0]-w[0],V[1]-w[1]);if(G<7)continue;let H=(w[0]+V[0])/2,Q=(w[1]+V[1])/2,at=(V[0]-w[0])/G,mt=(V[1]-w[1])/G,xt=-mt,it=at;if(Zt(H+xt,Q+it)&&(xt=-xt,it=-it),Zt(H+xt*2,Q+it*2))continue;let I=Lt(H,Q,gt,60);I[1]&&J.push({d:I[0],mx:H,mz:Q,nx:xt,nz:it,l:G,h:8,cx:42,cz:28,e:I[1],tx:at,tz:mt,main:1,y0:3.2})}}let Et={gen:["\u099A\u09BE","\u09AB\u09BE\u09B0\u09CD\u09AE\u09C7\u09B8\u09BF","\u09AE\u09BF\u09B7\u09CD\u099F\u09BF","\u09AE\u09CB\u09AC\u09BE\u0987\u09B2","\u09AC\u09BF\u09B0\u09BF\u09AF\u09BC\u09BE\u09A8\u09BF","\u099C\u09C1\u09A4\u09BE","\u09AC\u0987\u0998\u09B0","\u09B8\u09C7\u09B2\u09C1\u09A8","\u09AB\u09C1\u099A\u0995\u09BE","\u0995\u09A8\u09AB\u09C7\u0995\u09B6\u09A8\u09BE\u09B0\u09BF","\u099F\u09C7\u0987\u09B2\u09BE\u09B0\u09CD\u09B8","\u099A\u09B6\u09AE\u09BE","\u0995\u09BE\u09AC\u09BE\u09AC","\u09AB\u099F\u09CB\u0995\u09AA\u09BF","\u09B9\u09CB\u099F\u09C7\u09B2","\u0998\u09A1\u09BC\u09BF","\u09AC\u09CD\u09AF\u09BE\u0982\u0995","\u0995\u09CB\u099A\u09BF\u0982","\u09A1\u09C7\u09A8\u09CD\u099F\u09BE\u09B2","\u0995\u09AE\u09CD\u09AA\u09BF\u0989\u099F\u09BE\u09B0","\u09AE\u09BE\u09AF\u09BC\u09C7\u09B0 \u09A6\u09CB\u09AF\u09BC\u09BE \u09B8\u09CD\u099F\u09CB\u09B0","\u09A8\u09BF\u0989 \u09AE\u09A6\u09BF\u09A8\u09BE \u09AB\u09BE\u09B0\u09CD\u09AE\u09C7\u09B8\u09BF","\u09AC\u09BF\u09B8\u09AE\u09BF\u09B2\u09CD\u09B2\u09BE\u09B9 \u09B9\u09CB\u099F\u09C7\u09B2","\u0986\u09B2\u09CD\u09B2\u09BE\u09B9\u09B0 \u09A6\u09BE\u09A8 \u09AD\u09CD\u09AF\u09BE\u09B0\u09BE\u0987\u099F\u09BF\u099C","\u09B0\u09B9\u09AE\u09BE\u09A8\u09BF\u09AF\u09BC\u09BE \u09AE\u09BF\u09B7\u09CD\u099F\u09BE\u09A8\u09CD\u09A8","\u09A2\u09BE\u0995\u09BE \u099F\u09C7\u09B2\u09BF\u0995\u09AE","\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09A8\u09BF\u0995\u09CD\u09B8","\u09A8\u09BF\u0989 \u09B8\u09CD\u099F\u09BE\u09B0 \u099F\u09C7\u0987\u09B2\u09BE\u09B0\u09CD\u09B8","\u099C\u09A8\u09A8\u09C0 \u09AE\u09C7\u09A1\u09BF\u0995\u09C7\u09B2 \u09B9\u09B2","\u09B8\u09A4\u09A4\u09BE \u099C\u09C7\u09A8\u09BE\u09B0\u09C7\u09B2 \u09B8\u09CD\u099F\u09CB\u09B0","\u09B9\u09BE\u099C\u09C0 \u09AC\u09BF\u09B0\u09BF\u09AF\u09BC\u09BE\u09A8\u09BF \u0998\u09B0","\u09AC\u09BE\u09AC\u09BE\u09B0 \u09A6\u09CB\u09AF\u09BC\u09BE \u09AB\u099F\u09CB\u0995\u09AA\u09BF","\u09B0\u09C2\u09AA\u09B8\u09C0 \u09AC\u09BF\u0989\u099F\u09BF \u09AA\u09BE\u09B0\u09CD\u09B2\u09BE\u09B0","\u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u099C\u09CB\u09A8","\u09B6\u09BE\u09AA\u09B2\u09BE \u0995\u09CD\u09B2\u09A5 \u09B8\u09CD\u099F\u09CB\u09B0","\u09B8\u09CB\u09A8\u09BE\u09B0 \u09AC\u09BE\u0982\u09B2\u09BE \u09B9\u09BE\u09B0\u09CD\u09A1\u0993\u09AF\u09BC\u09CD\u09AF\u09BE\u09B0","\u09A8\u09C2\u09B0 \u0985\u09AA\u099F\u09BF\u0995\u09CD\u09B8","\u09AE\u09A1\u09BE\u09B0\u09CD\u09A8 \u09B9\u09C7\u09AF\u09BC\u09BE\u09B0 \u0995\u09BE\u099F\u09BF\u0982","\u09A4\u09BE\u099C \u0997\u09CD\u09B2\u09BE\u09B8 \u09B9\u09BE\u0989\u09B8","\u0986\u09B2 \u0986\u09AE\u09BF\u09A8 \u099F\u09CD\u09B0\u09C7\u09A1\u09BE\u09B0\u09CD\u09B8","\u099C\u09AE\u099C\u09AE \u0995\u09BE\u09AC\u09BE\u09AC","\u09AE\u09BE \u099C\u09C1\u09AF\u09BC\u09C7\u09B2\u09BE\u09B0\u09CD\u09B8","\u09AC\u09BE\u0982\u09B2\u09BE \u09B8\u09CD\u09AF\u09BE\u09A8\u09BF\u099F\u09BE\u09B0\u09BF","\u09B8\u09CD\u09AE\u09BE\u09B0\u09CD\u099F \u09AE\u09CB\u09AC\u09BE\u0987\u09B2 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8","\u09B8\u09C1\u09B0\u09AE\u09BE \u09B2\u09BE\u0987\u09AC\u09CD\u09B0\u09C7\u09B0\u09BF","\u09A8\u09BF\u0989 \u09A2\u09BE\u0995\u09BE \u09AC\u09C7\u0995\u09BE\u09B0\u09BF","\u0995\u09BF\u09A1\u09B8 \u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09B2\u09CD\u09A1","\u0997\u09CD\u09B0\u09BE\u09AE\u09C0\u09A3 \u099A\u09C7\u0995","\u09A8\u09BE\u09B9\u09BE\u09B0 \u09AB\u09C1\u09A1 \u0995\u09B0\u09CD\u09A8\u09BE\u09B0","\u098F\u0995\u09CD\u09B8\u09AA\u09CD\u09B0\u09C7\u09B8 \u0995\u09C1\u09B0\u09BF\u09AF\u09BC\u09BE\u09B0","\u0986\u09A6\u09B0\u09CD\u09B6 \u0995\u09CD\u09B2\u09BF\u09A8\u09BF\u0995","\u09B8\u09BF\u099F\u09BF \u09AA\u09C7\u0987\u09A8\u09CD\u099F\u09B8","\u09B0\u0999\u09A7\u09A8\u09C1 \u0996\u09C7\u09B2\u09A8\u09BE \u0998\u09B0","\u09AB\u09CD\u09B0\u09C7\u09B6 \u099C\u09C1\u09B8 \u09AC\u09BE\u09B0","\u09AA\u09CD\u09B0\u09BF\u09A8\u09CD\u09B8 \u099F\u09BF \u09B8\u09CD\u099F\u09B2","\u09A8\u09BF\u0989 \u09AE\u09BE\u09B0\u09CD\u0995\u09C7\u099F \u09B6\u09C1"],sari:["\u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF","\u099C\u09BE\u09AE\u09A6\u09BE\u09A8\u09BF","\u0995\u09BE\u09A4\u09BE\u09A8","\u09B6\u09BE\u09A1\u09BC\u09BF \u0998\u09B0","\u09AC\u09BF\u09AF\u09BC\u09C7\u09B0 \u09AC\u09BE\u099C\u09BE\u09B0","\u09B8\u09BF\u09B2\u09CD\u0995","\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF \u0995\u09C1\u099F\u09BF\u09B0","\u09B0\u09BE\u099C\u0995\u09A8\u09CD\u09AF\u09BE \u09B6\u09BE\u09A1\u09BC\u09BF","\u09B2\u09BE\u09B2 \u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF","\u09AC\u09A7\u09C2 \u09B8\u09BE\u099C","\u09A4\u09BE\u0981\u09A4 \u09AC\u09BF\u09B2\u09BE\u09B8"],fur:["\u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0","\u09B8\u09CB\u09AB\u09BE","\u09A6\u09B0\u099C\u09BE","\u0996\u09BE\u099F","\u0986\u09B2\u09AE\u09BE\u09B0\u09BF","\u09A1\u09CB\u09B0","\u09A8\u09BF\u0989 \u09B9\u09BE\u09A4\u09BF\u09B2 \u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0","\u0995\u09BE\u09A0 \u0998\u09B0","\u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09AF\u09BC\u0995 \u09B8\u09CB\u09AB\u09BE"],fruit:["\u09AB\u09B2\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","\u0986\u09AE","\u0995\u09BE\u0981\u099A\u09BE\u09AC\u09BE\u099C\u09BE\u09B0"]};o.shops=[];let Dt=[["#d8433a","#ffffff"],["#1c7a5c","#fff3c4"],["#2a6f9e","#ffffff"],["#f6cb4f","#7d2027"],["#8c2f4c","#ffe9ad"],["#fffdf4","#c4362f"],["#ef8a45","#ffffff"],["#2f3b68","#ffe2b0"],["#fffdf4","#1c7a5c"]],ee=["#e2574c","#f2c54b","#5aa7a0","#7fb3cf","#f29a72","#9cc27a"],Ut=R=>ft.push(R),Se=R=>Math.atan2(R.nx,R.nz);for(let R of Y){let F=null,O=27;for(let $ of J){let w=Math.max(-$.l/2,Math.min($.l/2,(R[0]-$.mx)*$.tx+(R[1]-$.mz)*$.tz)),V=Math.hypot(R[0]-$.mx-$.tx*w,R[1]-$.mz-$.tz*w)+($.q?$.q.length*.7:0),G=Math.max(1,Math.floor($.l/4.4))*Math.max(1,Math.min(4,Math.floor(($.h-1.5)/3.1)));V<O&&(!$.q||$.q.length<G)&&(O=V,F=$,F.u0=w)}F?(F.q=F.q||[]).push(R):o.lost=(o.lost||0)+1}J.forEach((R,F)=>{let O=Se(R);if(R.q){let $=Math.max(1,Math.floor(R.l/4.4)),w=Math.min($,R.q.length),V=Math.min(8.4,R.l/w*.9);R.q.sort((G,H)=>(G[0]-H[0])*R.tx+(G[1]-H[1])*R.tz).forEach((G,H)=>{let Q=Math.floor(H/$),at=Math.min($,R.q.length-Q*$),mt=(H%$+.5)/at*R.l-R.l/2,xt=R.mx+R.tx*mt,it=R.mz+R.tz*mt,I=(R.y0||3.62)+Q*3.1,j=Math.min(8.4,R.l/at*.9);Ut({t:G[3]||G[4],e:G[3]&&G[4]&&j>5?G[4]:"",x:xt,y:I,z:it,w:j,h:j>5?1.5:1.2,r:O,c:Dt[(G[0]*7+G[1]*13+9e4)%9],ctr:[R.cx,R.cz],k:1}),o.shops.push({kind:"s",x:xt+R.nx*.4,z:it+R.nz*.4,y:I,q:G,h:Math.atan2(-R.nz,R.nx),r:j*.5,nx:R.nx,nz:R.nz})})}else if(R.l>4.5&&(n()<(R.main?.9:.5)||R.y0)){let $=(r[R.e.n]||[""])[0],w=/বেনারসি/.test($)||R.mz<-330&&R.mx>20&&R.mx<220?"sari":R.mz>150&&Math.abs(R.mx-95)<90&&R.e.ty===0?"fur":/ফলপট্টি/.test($)?"fruit":"gen",V=Et[w],G=(F*7+(n()*3|0))%V.length;Ut({t:V[G],x:R.mx,y:R.y0||3.62,z:R.mz,w:Math.min(R.l*.8,7),h:1.2,r:O,c:Dt[G*5%9],ctr:[R.cx,R.cz],k:1})}if(R.main&&R.l>5&&n()<.5){let $=Math.min(R.l*.9,9),w=ee[n()*6|0];N.at(R.cx,R.cz);let V=(at,mt,xt)=>[R.mx+R.tx*at+R.nx*mt,xt,R.mz+R.tz*at+R.nz*mt],G=R.tx*R.nz-R.tz*R.nx>0?1:-1,H=-$/2*G,Q=$/2*G;N.quad(V(H,1.5,2.42),V(Q,1.5,2.42),V(Q,.06,2.92),V(H,.06,2.92),w),N.quad(V(H,1.5,2.2),V(Q,1.5,2.2),V(Q,1.5,2.42),V(H,1.5,2.42),w)}});{let R=new Map(Vt.map(F=>[F.c[0]+","+F.c[1],F]));for(let F of J){let O=R.get(F.cx+","+F.cz);O&&O.sign.push({nx:F.nx,nz:F.nz,rows:F.q?Math.ceil(F.q.length/Math.max(1,Math.floor(F.l/4.4))):1})}}{let R=($,w,V)=>{let G=1e9;for(let H of c)if(!(H===V||H.jn&&!1))for(let Q=0;Q<H.P.length-1;Q++){let at=H.P[Q],mt=H.P[Q+1],xt=H.w/2+2;Math.min(at[0],mt[0])-xt>$||Math.max(at[0],mt[0])+xt<$||Math.min(at[1],mt[1])-xt>w||Math.max(at[1],mt[1])+xt<w||(G=Math.min(G,Pu($,w,at,mt)[0]-H.w/2))}return G},F=0,O=N.x.length;for(let $ of c)if(S($)&&!$.jn&&$.ty!==1)for(let w of[1,-1]){let V=ln($.P,w*($.w/2+.14));for(let G=0;G<V.length-1;G++){let[H,Q]=V[G],[at,mt]=V[G+1],xt=Math.hypot(at-H,mt-Q),it=Math.max(1,Math.round(xt/3));if(xt<1)continue;let I=Math.atan2(-(mt-Q),at-H);for(let j=0;j<it;j++){let tt=(j+.5)/it,dt=H+(at-H)*tt,_t=Q+(mt-Q)*tt;!b([dt-2,_t-2])||!b([dt+2,_t+2])||R(dt,_t,$)<.35||Math.hypot(dt+4,_t+16)<27||N.at(dt,_t).box(dt,.1,_t,xt/it-.04,.24,.28,(F++>>1)%2?"#f4efe2":$.ty===0?"#e9b93f":"#d8d0c0",{r:I})}}}N.fine.push([O,N.x.length])}N.bev=.09;let Jt=o.glass=new Ht;if(o.fsq){let[R,F,O,$,w]=o.fsq;Jt.at(R,F),Jt.cyl(R,$,F,O,O,w-$,40,"#6f9fc8",{cap:!1}),Jt.M=null}Au(N,t,Ut,a),o.st=Tu(N,t,Ut,Jt),N.bev=0;{let R=N.build(),F=R.index.array,O=5,$=Array.from({length:(O*O+1)*2},()=>[]),w=new Uint8Array(F.length),V=N.p,G=N.ct;o.bmat=wn({defs:{WIN:1}}),o.bcut=wn({defs:{WIN:1,CUT:1}});let H=Vc();o.blocks=[];for(let[Q,at]of N.fine)w.fill(1,Q,at);for(let Q=0;Q<F.length;Q+=3){let at=F[Q],mt=O*O,xt=G[at*2]>9e3?V[at*3]:G[at*2],it=G[at*2]>9e3?V[at*3+2]:G[at*2+1];G[at*2]<9e3,mt=Math.min(O-1,Math.max(0,Math.floor((xt+640)/1140*O)))+O*Math.min(O-1,Math.max(0,Math.floor((it+570)/1070*O))),$[mt+(w[Q]?O*O+1:0)].push(F[Q],F[Q+1],F[Q+2])}for(let Q of $){if(!Q.length)continue;let at=$.indexOf(Q)>O*O,mt=new cn;for(let j in R.attributes)mt.setAttribute(j,R.attributes[j]);mt.setIndex(new Be(new Uint32Array(Q),1));let xt=new Zn,it=new W;for(let j of Q)xt.expandByPoint(it.set(V[j*3],V[j*3+1],V[j*3+2]));xt.min.y=0,xt.max.y*=1.12,mt.boundingBox=xt,mt.boundingSphere=xt.getBoundingSphere(new si);let I=new ve(mt,o.bmat);I.castShadow=I.receiveShadow=!0,I.customDepthMaterial=H,I.userData.fine=at,I.userData.c=xt.getCenter(new W),i.add(I),o.blocks.push(I)}}o.tris=N.x.length/3;{let R=wn({defs:{WIN:1,GLASS:1},double:!0,rough:.08});Object.assign(R,cs);let F=new ve(Jt.build(),R);F.renderOrder=3,F.frustumCulled=!1,i.add(F)}{let R=document.createElement("canvas"),F=4096,O=e?2048:3072,$=e?42:52;R.width=O,R.height=F;let w=R.getContext("2d");w.fillStyle="#fff",w.fillRect(0,0,O,F);let V=0,G=0,H=0,Q={},at=new Ht,mt=[];w.textAlign="center",w.textBaseline="middle",ft.sort((tt,dt)=>(tt.k||0)-(dt.k||0));for(let tt of ft){let dt=tt.bg||tt.c[0],_t=tt.fg||tt.c[1],Tt=tt.k?Math.max(2,Math.min(6,Math.round(tt.w/tt.h/2)*2)):Math.round(tt.w/tt.h*2)/2,zt=tt.t+dt+Tt+(tt.e||""),Xt=Q[zt];if(!Xt){let xe=tt.k?$:e?90:118,tn=Math.min(O-8,Math.round(xe*Tt));if(V+tn>O-2&&(V=0,G+=H+2,H=0),H=Math.max(H,xe),G+xe>F-2){o.missed=(o.missed||0)+1;continue}else{w.save(),w.translate(V,G),w.fillStyle=dt,w.fillRect(0,0,tn,xe),w.fillStyle=_t;let sn=!!tt.e,pe=xe*(sn?.52:.66);w.font=`700 ${pe}px ${ia}`;let un=w.measureText(tt.t).width,C=tn-xe*.3;un>C&&(pe*=C/un,w.font=`700 ${pe}px ${ia}`),w.fillText(tt.t,tn/2,xe*(sn?.38:.53)),sn&&(w.font=`600 ${xe*.22}px ${ia}`,w.fillText(tt.e,tn/2,xe*.78,tn-xe*.3)),w.restore(),Xt=Q[zt]=[V/O,1-(G+xe)/F,(V+tn)/O,1-G/F],V+=tn+2}}at.at(...tt.ctr);let ce=Math.sin(tt.r),qt=Math.cos(tt.r),ue=qt,Ee=-ce,me=tt.w/2,be=tt.h/2,He=tt.x+ce*.22,Xe=tt.z+qt*.22,On=[[0,0,1,5],[0,0,1,5],[0,0,1,5],[0,0,1,5]];at.quad([He-ue*me,tt.y-be,Xe-Ee*me],[He+ue*me,tt.y-be,Xe+Ee*me],[He+ue*me,tt.y+be,Xe+Ee*me],[He-ue*me,tt.y+be,Xe-Ee*me],"#ffffff",{w:On}),mt.push(Xt[0],Xt[1],Xt[2],Xt[1],Xt[2],Xt[3],Xt[0],Xt[3])}let xt=new yi(R);xt.anisotropy=8,xt.generateMipmaps=!0;let it=wn({defs:{WIN:1}});it.map=xt;let I=at.build();I.setAttribute("uv",new Be(new Float32Array(mt),2));let j=new ve(I,it);j.frustumCulled=!1,j.receiveShadow=!0,i.add(j),o.signs=ft.length,o.atlasY=G}{let R=document.createElement("canvas");R.width=1024,R.height=2048;let F=R.getContext("2d");F.textAlign="center",F.textBaseline="middle";let O={},$=0,w=[],V=[],G=[],H={},Q=c.filter(I=>I.n>=0&&!I.jn).map(I=>{let j=0;for(let tt=1;tt<I.P.length;tt++)j+=Math.hypot(I.P[tt][0]-I.P[tt-1][0],I.P[tt][1]-I.P[tt-1][1]);return{e:I,L:j}}).sort((I,j)=>j.L-I.L);for(let{e:I,L:j}of Q){let tt=r[I.n];if(!tt[0])continue;let dt=I.ty<=2,_t=dt?6.4:3.6;if($>40&&O[I.n]===void 0)continue;let Tt=O[I.n];if(Tt===void 0){Tt=O[I.n]={i:$++,w:0},F.font=`600 34px ${ia}`;let pe=Math.min(1e3,F.measureText(tt[0]).width+8);Tt.w=pe,F.fillStyle="#ffffff",F.fillText(tt[0],pe/2,Tt.i*48+25,1e3)}let zt=_t*Tt.w/48;if(j<zt*1.05)continue;let Xt=I.P.length>2?I.P[I.P.length/2|0]:[(I.P[0][0]+I.P[1][0])/2,(I.P[0][1]+I.P[1][1])/2],ce=I.P[0],qt=I.P[1];for(let pe=0;pe<I.P.length-1;pe++)Math.hypot(I.P[pe+1][0]-I.P[pe][0],I.P[pe+1][1]-I.P[pe][1])>Math.hypot(qt[0]-ce[0],qt[1]-ce[1])&&(ce=I.P[pe],qt=I.P[pe+1]);let ue=(ce[0]+qt[0])/2,Ee=(ce[1]+qt[1])/2;if((H[I.n]||[]).some(pe=>Math.hypot(pe[0]-ue,pe[1]-Ee)<190))continue;(H[I.n]=H[I.n]||[]).push([ue,Ee]);let me=qt[0]-ce[0],be=qt[1]-ce[1],He=Math.hypot(me,be);me/=He,be/=He,(me<0||Math.abs(me)<.12&&be>0)&&(me=-me,be=-be);let Xe=-be,On=me,xe=w.length/3;for(let[pe,un]of[[-1,1],[1,1],[1,-1],[-1,-1]])w.push(ue+me*pe*zt/2+Xe*un*_t/2,.17,Ee+be*pe*zt/2+On*un*_t/2);let tn=1-(Tt.i+1)*48/2048,sn=1-Tt.i*48/2048;V.push(0,tn,Tt.w/1024,tn,Tt.w/1024,sn,0,sn),G.push(xe,xe+1,xe+2,xe,xe+2,xe+3)}let at=new cn;at.setAttribute("position",new Ge(w,3)),at.setAttribute("uv",new Ge(V,2)),at.setIndex(G);let mt=new yi(R);mt.anisotropy=8;let xt=o.roadText=new Ys({map:mt,side:Pn,...cs}),it=new ve(at,xt);it.renderOrder=-8,it.frustumCulled=!1,i.add(it)}let D=[...Object.values(t.sp),t.ar.swim,...x.filter(R=>R[0]==="pool"||R[0]==="water"||R[0]==="pitch").map(R=>R[1]),[[-10,-240],[-80,-240],[-80,-55],[0,-55]],[[97,-82],[130,-44]]].map(R=>[Math.min(...R.map(F=>F[0])),Math.max(...R.map(F=>F[0])),Math.min(...R.map(F=>F[1])),Math.max(...R.map(F=>F[1]))]),A=(R,F,O)=>{if(Math.hypot(R+513,F-3)<118)return!1;for(let $ of D)if(R>$[0]-O&&R<$[1]+O&&F>$[2]-O&&F<$[3]+O)return!1;for(let $ of o.blds)if(Math.abs($[0]-R)<$[2]+O&&Math.abs($[1]-F)<$[2]+O)return!1;return!0},rt=[],bt=[],vt=[],yt=[],Ct=[],At=["#86bb5b","#6da84f","#a5cc62","#5f9d57","#93bd6c"];for(let[R,F]of x)if(/park|grave|yard|play/.test(R)){let O=F.map(G=>G[0]),$=F.map(G=>G[1]),w=bi(F)[2],V=Math.min(26,w/(R==="park"?42:120)|0);for(let G=0;G<V;G++){let H=Math.min(...O)+n()*(Math.max(...O)-Math.min(...O)),Q=Math.min(...$)+n()*(Math.max(...$)-Math.min(...$)),at=!1;for(let mt=0,xt=F.length-1;mt<F.length;xt=mt++)F[mt][1]>Q!=F[xt][1]>Q&&H<(F[xt][0]-F[mt][0])*(Q-F[mt][1])/(F[xt][1]-F[mt][1])+F[mt][0]&&(at=!at);at&&!(H>199&&H<243&&Q>43&&Q<105)&&rt.push([H,Q,.7+n()*.6])}}for(let R of c){let F=8+n()*10,O=ln(R.P,R.w/2+(S(R)?2.4:.5)),$=null;for(let w=0;w<O.length-1;w++){let[V,G]=O[w],[H,Q]=O[w+1],at=Math.hypot(H-V,Q-G);for(;F<at;){let mt=F/at,xt=V+(H-V)*mt,it=G+(Q-G)*mt;if(b([xt-2,it-2])&&b([xt+2,it+2])&&!R.jn){if(S(R))Math.hypot(xt+4,it+16)<42||(n()<.5&&A(xt,it,.4)&&!(it>195&&it<335&&xt>80&&xt<160)&&rt.push([xt,it,.62+n()*.4]),yt.push([xt,it,Math.atan2(-(Q-G),H-V)-Math.PI/2]));else if(R.ty<6&&R.w>3){let j=[xt,it,Math.atan2(-(Q-G),H-V)];vt.push(j),$&&Math.hypot($[0]-xt,$[1]-it)<42&&Ct.push([$,j]),$=j}}F+=S(R)?30:32}F-=at}}for(let R=0;R<1500&&!e||R<900;R++){let F=h+n()*(f-h),O=u+n()*(p-u);A(F,O,1.4)&&Lt(F,O,c,8)[0]>1.6&&(n()<.22?bt:rt).push([F,O,.7+n()*.55])}for(let R=0;R<26;R++){let F=R/26*6.283;rt.push([-513+Math.cos(F)*131,3+Math.sin(F)*137,.75+n()*.3])}let Ot=(R,F,O,$)=>{let w=Nn(R,F.length,i,{defs:{INST:1,FOLD:1},cast:!0,...$});return F.forEach((V,G)=>{hn(w,G,V[0],.1,V[1],V[2]!==void 0&&$&&$.rot?V[2]:n()*6.28,$&&$.rot?1:V[2]||1);let H=new $t(O?O[n()*O.length|0]:"#fff");w.geometry.attributes.iCol.setXYZ(G,H.r,H.g,H.b)}),w};o.trees_=Ot(bn.tree().build(1),rt,At),sa(o.trees_,zr.tree(),190,1e9),Ot(bn.palm().build(1),bt,["#7fae55","#6b9d4c"]),o.polesM=Ot(bn.pole().build(1),vt,null,{rot:1});{let R=[];for(let[O,$]of Ct){let w=Math.hypot($[0]-O[0],$[1]-O[1]);for(let[V,G]of[[.75,7.32],[0,7.32],[-.75,7.32],[.5,6.5]]){let H=mt=>[mt[0]+Math.sin(mt[2])*V,mt[1]+Math.cos(mt[2])*V],Q=H(O),at=H($);for(let mt=0;mt<7;mt++)for(let xt of[mt/7,(mt+1)/7])R.push(Q[0]+(at[0]-Q[0])*xt,G-4*xt*(1-xt)*w*.028,Q[1]+(at[1]-Q[1])*xt)}}let F=new cn;F.setAttribute("position",new Ge(R,3)),o.wires=new Uo(F,new Er({color:"#2f2c3a",...cs,opacity:.5})),o.wires.frustumCulled=!1,o.wires.renderOrder=4,i.add(o.wires)}o.lampsM=Ot(bn.lamp().build(1),yt,null,{rot:1,cast:!1}),o.det=new na(i,Nn);for(let[R,F,O]of[["shahali",30,[[42,22,7],[52,40,6]]],["fire",17,[]],["abutaleb",15.6,[]],["abutaleb2",12.4,[]]]){let $=t.sp[R],[w,V,G]=bi($);for(let H=0;H<(R==="shahali"?4:1);H++)Vt.push({P:$,c:[w,V],h:F,col:"#e8cfae",A:G,walls:[],sign:[],huts:O,land:1})}o.det.dress(o,Vt),o.dressed=Vt;{let R=Nn(bn.tank().build(1),Math.max(1,st.length),i,{defs:{INST:1,TANK:1}});R.visible=!0,st.forEach((F,O)=>hn(R,O,F[0],F[1],F[2],0,F[3])),o.tanks=R}{let R=wu,F={},O=o.stalls=[];for(let j in R)F[j]=[];let $=Object.keys(R),w=["#ef6a5a","#f6cb4f","#5aa7a0","#7fb3cf","#f29a72","#9cc27a","#e58fb0"],V=[...yt,...rt],G=(j,tt)=>V.some(dt=>Math.abs(dt[0]-j)<2&&Math.abs(dt[1]-tt)<2)||O.some(dt=>Math.hypot(dt.x-j,dt.z-tt)<3.3)||[[0,0],[1.3,0],[-1.3,0],[0,1.3],[0,-1.3]].some(dt=>Zt(j+dt[0],tt+dt[1])),H=t.metro,Q=(j,tt)=>tt>-236&&tt<-58&&j>-84&&j<4,at=(j,tt,dt,_t)=>{let Tt={kind:"h",ty:j,x:tt,z:dt,h:_t,i:F[j].length,id:O.length,n:R[j]};return F[j].push(Tt),O.push(Tt),Tt},mt=0,xt=["cloth","fruit","shoe","tea","cover","jhal","cloth","juice","bag","fuchka","watch","cloth","veg","kebab","toy","shoe","dab","fruit","rice","cover"];for(let j of c)if(!(j.jn||!S(j)||j.ty===1))for(let tt of j.ow?[1]:[1,-1]){let dt=ln(j.P,tt*(j.w/2+(j.ty===0?2.55:1.9))),_t=3+n()*4;for(let Tt=0;Tt<dt.length-1;Tt++){let[zt,Xt]=dt[Tt],[ce,qt]=dt[Tt+1],ue=Math.hypot(ce-zt,qt-Xt);for(;_t<ue;){let Ee=_t/ue,me=zt+(ce-zt)*Ee,be=Xt+(qt-Xt)*Ee,He=Math.hypot(me+4,be+16),Xe=me>100&&me<190&&be<-290,xe=me>60&&be>185&&be<345||He<45?0:He<230?.8:Xe?.5:.28;n()<xe&&b([me-3,be-3])&&b([me+3,be+3])&&!Q(me,be)&&!G(me,be)&&at(xt[mt++%20],me,be,Math.atan2(-(qt-Xt),ce-zt)+(tt>0?-Math.PI/2:Math.PI/2)),_t+=4.4+n()*2.4}_t-=ue}}for(let[j,tt]of[[-428,141],[30,-300],[-94,-300],[330,-372],[-300,262],[258,118],[440,-120],[-560,262],[-240,-350],[120,420],[-360,-470]]){let dt=Lt(j,tt,c,60);if(!dt[1])continue;let _t=Math.hypot(j-dt[2],tt-dt[3])||1,Tt=dt[1].w/2+(S(dt[1])?2.2:1.2),zt=dt[2]+(j-dt[2])/_t*Tt,Xt=dt[3]+(tt-dt[3])/_t*Tt;G(zt,Xt)||at(["tea","fuchka","rice"][mt++%3],zt,Xt,Math.atan2(-(dt[3]-Xt),dt[2]-zt))}let it=ln([[-399,121],[-382,110],[-330,77],[-292,58]],8.3);for(let j=0;j<9;j++){let tt=j*6.2,dt=0;for(;dt<2&&tt>Math.hypot(it[dt+1][0]-it[dt][0],it[dt+1][1]-it[dt][1]);)tt-=Math.hypot(it[dt+1][0]-it[dt][0],it[dt+1][1]-it[dt][1]),dt++;let _t=it[dt+1][0]-it[dt][0],Tt=it[dt+1][1]-it[dt][1],zt=Math.hypot(_t,Tt);at("book",it[dt][0]+_t/zt*tt,it[dt][1]+Tt/zt*tt,Math.atan2(-Tt,_t)-Math.PI/2)}o.near_=[];for(let j in F)if(F[j].length){let tt=F[j],dt=(zt,Xt)=>Nn(zt.build(1),tt.length,i,{defs:{INST:1,FOLD:1},cast:Xt}),_t=dt(tl(j),!0),Tt=dt(tl(j,1),!0);o.near_.push([tt,_t,Tt])}let I=new $t;o.focus=(j,tt,dt)=>{for(let[_t,Tt,zt]of o.near_){let Xt=0,ce=0;for(let qt of _t){let ue=Math.hypot(qt.x-j,qt.z-tt)<dt,Ee=ue?Tt:zt,me=ue?Xt++:ce++;hn(Ee,me,qt.x,.15,qt.z,qt.h),I.set(w[qt.id*5%7]),Ee.geometry.attributes.iCol.setXYZ(me,I.r,I.g,I.b)}for(let[qt,ue]of[[Tt,Xt],[zt,ce]])qt.count=ue,qt.instanceMatrix.needsUpdate=!0,qt.geometry.attributes.iCol.needsUpdate=!0}},o.focus(0,0,0),o.stallM=o.near_.flatMap(j=>[j[1],j[2]])}return o.lamps=yt,o.flood=a.flood,o.trees=rt,o.counts={b:t.b.length,trees:rt.length+bt.length,stalls:o.stalls.length,shops:o.shops.length,lost:o.lost||0,lamps:yt.length},o}var Nu='"Hind Siliguri",sans-serif',Uu=(i,t)=>{let e=Math.sin(t.r),n=Math.cos(t.r),s=n,r=-e,o=t.w/2,a=t.h/2,c=[0,0,1,t.dim?0:5];i.quad([t.x-s*o,t.y-a,t.z-r*o],[t.x+s*o,t.y-a,t.z+r*o],[t.x+s*o,t.y+a,t.z+r*o],[t.x-s*o,t.y+a,t.z-r*o],"#ffffff",{w:[c,c,c,c]})},Ou=(i,t,e)=>{let n=new yi(e);n.anisotropy=8;let s=wn({defs:{WIN:1,ROOM:1}});s.map=n;let r=i.build();r.setAttribute("uv",new Be(new Float32Array(t),2));let o=new ve(r,s);return o.frustumCulled=!1,o};function Mn(i,t,e,n,s,r,o=700){i.font=`${o} ${r}px ${Nu}`;let a=i.measureText(t).width;a>s&&(i.font=`${o} ${r*s/a}px ${Nu}`),i.fillText(t,e,n)}function rr(i,t=1024,e=1024,n=90){let s=document.createElement("canvas");s.width=t,s.height=e;let r=s.getContext("2d");r.textAlign="center",r.textBaseline="middle";let o=new Ht,a=[],c={},l=0,h=0;for(let u of i){let f=Math.min(t-4,Math.round(n*u.w/u.h)),p=[u.t,u.e,u.bg,f].join(),v=c[p];if(!v){if(l+f>t-2&&(l=0,h+=n+2),h+n>e){console.warn("sign sheet full",u.t);continue}r.save(),r.beginPath(),r.rect(l,h,f,n),r.clip(),r.fillStyle=u.bg,r.fillRect(l,h,f,n),r.fillStyle=u.fg,u.draw?u.draw(r,l,h,f,n):(Mn(r,u.t,l+f/2,h+n*(u.e?.38:.54),f-n*.3,n*(u.e?.5:.62)),u.e&&Mn(r,u.e,l+f/2,h+n*.78,f-n*.3,n*.24,600)),r.restore(),v=c[p]=[l/t,1-(h+n)/e,(l+f)/t,1-h/e],l+=f+2}for(let g of u.both?[u.r,u.r+Math.PI]:[u.r]){let m=u.both?.06:0;Uu(o,{...u,r:g,x:u.x+Math.sin(g)*m,z:u.z+Math.cos(g)*m}),a.push(v[0],v[1],v[2],v[1],v[2],v[3],v[0],v[3])}}return Ou(o,a,s)}var ki=class{constructor(t,e,n){let s=this.c=document.createElement("canvas");s.width=t,s.height=e,this.g=s.getContext("2d"),this.g.textBaseline="middle";let r=new Ht,o=[];for(let a of n)Uu(r,a),o.push(0,0,1,0,1,1,0,1);this.mesh=Ou(r,o,s),this.k=""}set(t,e){t!==this.k&&(this.k=t,this.g.save(),e(this.g,this.c.width,this.c.height),this.g.restore(),this.mesh.material.map.needsUpdate=!0)}};var ra=[-640,-570,500,500],P1="\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF",Un=i=>String(i).replace(/\d/g,t=>P1[t]),Qn=i=>i[Math.random()*i.length|0],oe=Math.random,L1=[[[-155,-570],"\u09AA\u09B2\u09CD\u09B2\u09AC\u09C0","Pallabi"],[[205,500],"\u09AB\u09BE\u09B0\u09CD\u09AE\u0997\u09C7\u099F","Farmgate"],[[-640,290],"\u0997\u09BE\u09AC\u09A4\u09B2\u09C0","Gabtoli"],[[500,55],"\u0995\u099A\u09C1\u0995\u09CD\u09B7\u09C7\u09A4","Kachukhet"]],oa=class{constructor(t,e,n,s){this.T=e,this.lite=s;let r=e.edges,o=this.DE=[],a=this.out={};r.forEach((P,Z)=>{let Y=q=>{let st=q?P.P.slice().reverse():P.P,ut=[0];for(let J=1;J<st.length;J++)ut.push(ut[J-1]+Math.hypot(st[J][0]-st[J-1][0],st[J][1]-st[J-1][1]));let ft={i:o.length,e:P,u:Z,a:q?P.b:P.a,b:q?P.a:P.b,P:st,L:ut,len:ut[ut.length-1],ty:P.ty,w:P.w,ow:P.ow,n:P.n,jn:P.jn,big:P.big,v:[]};o.push(ft),(a[ft.a]=a[ft.a]||[]).push(ft)};Y(!1),P.ow||Y(!0)});let c=P=>Math.min(P[0]-ra[0],ra[2]-P[0],P[1]-ra[1],ra[3]-P[1])<1;this.ent=o.filter(P=>c(P.P[0])&&P.big&&P.len>6),this.exi=o.filter(P=>c(P.P[P.P.length-1])&&P.big);let l=P=>Z=>{let Y=Z?P.P[P.P.length-1]:P.P[0],q=null,st=90;for(let ut of L1){let ft=Math.hypot(ut[0][0]-Y[0],ut[0][1]-Y[1]);ft<st&&P.ty===0&&(st=ft,q=ut)}return q};this.arm=(P,Z)=>l(P)(Z),this.entMain=this.ent.filter(P=>P.ty===0),this.exiMain=this.exi.filter(P=>P.ty===0);let h=[-4,-16];for(let P of o)if(!P.jn&&(a[P.b]||[]).some(Z=>Z.jn)){let Z=P.P[0],Y=Math.atan2(Z[1]-h[1],Z[0]-h[0]);P.sig=P.ty===0?Math.round((Y+Math.PI)/(Math.PI/2))%4:-1}let u=s?{bus:9,car:24,micro:5,cng:17,rick:34,auto:12,truck:3,moto:14,amb:1}:{bus:16,car:42,micro:8,cng:30,rick:46,auto:14,truck:4,moto:22,amb:2};this.V=[],this.meshes={},this.S=1.14;let f=document.createElement("canvas");f.width=2048,f.height=1824,this.pc=f;let p=f.getContext("2d"),v=0,g={car:["#f4f2ea","#d9dadb","#c3392f","#51606e","#f4f2ea","#8c97a1","#2e3b57","#e9e4d2"],micro:["#f4f2ea","#cfd4d6","#e9e4d2"],cng:["#3f9f5a","#4bab62","#379052"],rick:["#e25d8a","#3f7fae","#e5b92f","#3f9f7f","#d8574e","#8a5fb0","#e07a2e"],auto:["#3f7fae","#d8574e","#e5b92f","#3f9f7f"],bus:["#c4504a","#3f7fae","#4f9a6b","#e0a43f","#7f6fae","#d9d4c4"],truck:["#e0a43f","#c4504a","#3f7fae"],moto:["#2e3b57","#c4362f","#26202a","#3f7fae"],amb:["#fbfaf5"]};for(let P in u){let Z=u[P],Y=this.meshes[P]=Nn(bn[P]().build(1),Z,t,{defs:{INST:1,CLIPR:1},dyn:1});sa(Y,zr[P](),330,1e9);for(let q=0;q<Z;q++){let st=Qn(g[P]),ut=new $t(st);Y.geometry.attributes.iCol.setXYZ(q,ut.r,ut.g,ut.b);let ft={kind:"v",k:P,m:Y,i:q,col:st,id:this.V.length,vmax:li[P][3]/3.6*(.86+oe()*.24),v:0,trip:0,x:0,z:0,h:0,L:li[P][4]*1.12,scale:li[P][6]*this.S};ft.pax=P==="bus"?14+(oe()*34|0):P==="rick"?2:P==="amb"?3:P==="truck"?2:1+(oe()*li[P][5]|0),ft.pi=v++,this.plate(p,ft),this.spawn(ft,!0),this.V.push(ft)}}this.plates(t,f);let m=this.np=s?140:300;this.P=[];let d=["person","person","woman","student"],y={person:0,woman:0,student:0},x=[];for(let P=0;P<m;P++){let Z=P%9===8?"student":P%2?"woman":"person";x.push(Z),y[Z]++}this.pm={};let _={person:["#6f8fb8","#c96f4a","#e8e2d2","#87a95f","#4d5f86","#b7604f","#d9b14a","#f4f0e6","#74747f"],woman:["#d8607e","#7b4c98","#2f8a7c","#e07a2e","#3a3646","#c5283d","#4f7fae","#d9a441","#95b36a"],student:["#c4362f","#3f7fae","#e5b92f","#8a5fb0"]};for(let P in y)this.pm[P]=Nn(bn[P]().build(1),y[P],t,{defs:{INST:1,SWING:1,CLIPR:1},dyn:1}),sa(this.pm[P],zr[P](),190,900);let b={person:0,woman:0,student:0},M=this.walk=o.filter(P=>P.big&&!P.jn&&P.len>14&&P.ty!==1),E=M.map(P=>P.len*(P.ty===0?5:P.ty===2?3:P.n>=0?1.2:.6)),k=0;this.wc=E.map(P=>k+=P),this.ws=k;let S=[["\u099A\u09BE \u0996\u09C7\u09A4\u09C7 \u09AF\u09BE\u099A\u09CD\u099B\u09C7\u09A8","off for a cup of tea"],["\u0985\u09AB\u09BF\u09B8\u09C7\u09B0 \u09AA\u09A5\u09C7","on the way to the office"],["\u09AC\u09BE\u099C\u09BE\u09B0 \u0995\u09B0\u09C7 \u09AB\u09BF\u09B0\u099B\u09C7\u09A8","coming home from the bazaar"],["\u09AE\u09C7\u099F\u09CD\u09B0\u09CB \u09A7\u09B0\u09AC\u09C7\u09A8","catching the metro"],["\u09AB\u09C1\u099A\u0995\u09BE\u09B0 \u0996\u09CB\u0981\u099C\u09C7","looking for fuchka"],["\u09AC\u09A8\u09CD\u09A7\u09C1\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE","waiting for a friend"],["\u0996\u09C7\u09B2\u09BE \u09A6\u09C7\u0996\u09A4\u09C7 \u09AF\u09BE\u099A\u09CD\u099B\u09C7\u09A8","going to the match"],["\u09B6\u09BE\u09A1\u09BC\u09BF \u09A6\u09C7\u0996\u09A4\u09C7 \u098F\u09B8\u09C7\u099B\u09C7\u09A8","here to look at saris"],["\u09AB\u09CB\u09A8\u09C7 \u0995\u09A5\u09BE \u09AC\u09B2\u099B\u09C7\u09A8","on the phone"],["\u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0\u09C7\u09B0 \u09A6\u09BE\u09AE \u0995\u09B0\u099B\u09C7\u09A8","bargaining over a sofa"]];x.forEach((P,Z)=>{let Y=this.pm[P],q=b[P]++,st=new $t(Qn(_[P]));Y.geometry.attributes.iCol.setXYZ(q,st.r,st.g,st.b);let ut={kind:"p",k:P,m:Y,i:q,sp:.85+oe()*.55,scale:P==="student"?1.25:1.3,act:P==="student"?["\u09B8\u09CD\u0995\u09C1\u09B2 \u09A5\u09C7\u0995\u09C7 \u09AB\u09BF\u09B0\u099B\u09C7","walking home from school"]:Qn(S),id:Z,trip:0};if(Z%5===0){let ft=Qn(e.stalls),J=1.35+oe()*.5,gt=(oe()-.5)*1.8;ut.still=1,ut.x=ft.x+Math.cos(ft.h)*J+Math.sin(ft.h)*gt,ut.z=ft.z-Math.sin(ft.h)*J+Math.cos(ft.h)*gt,ut.h=ft.h+Math.PI,ut.act=[ft.n[0]+", \u09A6\u09B0\u09A6\u09BE\u09AE \u099A\u09B2\u099B\u09C7","bargaining at the "+ft.n[1].toLowerCase()]}else if(Z%11===0){let ft=e.st,J=(oe()-.5)*124,gt=(oe()<.5?1:-1)*(5.6+oe()*3.6);ut.still=2,ut.y=12.9,ut.scale=1.02;{let wt=Math.abs(J);wt>3.5&&wt<18&&(gt=Math.sign(gt)*(5.6+oe()*.9))}ut.x=ft.cx+J*Math.cos(ft.r)+gt*Math.sin(ft.r),ut.z=ft.cz-J*Math.sin(ft.r)+gt*Math.cos(ft.r),ut.h=ft.r+(gt>0?1.57:-1.57),ut.act=["\u099F\u09CD\u09B0\u09C7\u09A8\u09C7\u09B0 \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE\u09AF\u09BC","waiting for the train"]}else this.stroll(ut);this.P.push(ut)});let T=[["\u09B2\u09BE\u09B2\u09C1","Lalu","#c98a52"],["\u0995\u09BE\u09B2\u09C1","Kalu","#4a4452"],["\u09AD\u09C1\u09B2\u09C1","Bhulu","#d9b98c"],["\u099F\u09BE\u0987\u0997\u09BE\u09B0","Tiger","#b8713a"],["\u09AC\u09BE\u0998\u09BE","Bagha","#a86a3c"],["\u09AE\u09BF\u09A0\u09C1","Mithu","#efe3cc"],["\u099F\u09AE\u09BF","Tommy","#8c6a4f"],["\u099D\u09A8\u09CD\u099F\u09C1","Jhontu","#6e5a52"],["\u09AA\u09C1\u099F\u09BF","Puti","#f4ecdc"]],z=[[-20,-58],[150,-372],[104,262],[-150,24],[-405,128],[30,-320],[-110,-300],[240,126],[12,262]],X=[["\u0998\u09C1\u09AE\u09BE\u099A\u09CD\u099B\u09C7","fast asleep"],["\u09B9\u09C7\u0981\u099F\u09C7 \u09AC\u09C7\u09A1\u09BC\u09BE\u099A\u09CD\u099B\u09C7","out for a stroll"],["\u0995\u09BF\u099B\u09C1 \u098F\u0995\u099F\u09BE \u09B6\u09C1\u0981\u0995\u099B\u09C7","sniffing at something"]];this.dm=Nn(bn.dog().build(1),9,t,{defs:{INST:1,SWING:1,CLIPR:1},dyn:1}),this.dogs=T.map((P,Z)=>{let Y=new $t(P[2]);this.dm.geometry.attributes.iCol.setXYZ(Z,Y.r,Y.g,Y.b);let q={kind:"d",m:this.dm,i:Z,n:P,home:z[Z],sp:1.1,scale:1.55,acts:X,st:0,tm:0,trip:0,id:Z};return this.stroll(q,z[Z]),q});let B=n.metro,N=[0];for(let P=1;P<B.length;P++)N.push(N[P-1]+Math.hypot(B[P][0]-B[P-1][0],B[P][1]-B[P-1][1]));this.ml=N[N.length-1],this.mP=B,this.mL=N;let K=0;{let P=e.st,Z=1e9;for(let Y=0;Y<this.ml;Y+=1){let q=this.rail(Y,0),st=Math.hypot(q[0]-P.cx,q[1]-P.cz);st<Z&&(Z=st,K=Y)}}this.stop=K,this.cm=Nn(bn.coach().build(1),12,t,{defs:{INST:1,CLIPR:1},dyn:1,cast:!1}),this.nm=Nn(bn.nose().build(1),4,t,{defs:{INST:1,CLIPR:1},dyn:1}),this.trains=[0,1].map(P=>({kind:"t",i:P,dir:P?-1:1,s:0,v:0,trip:0,t:P?34:4,st:"wait",pax:600+(oe()*900|0),id:P})),this.trains.forEach(P=>{P.s=P.dir>0?-70:this.ml+70}),this.sky(t),this.time=0,this.glow(t,e),this.fuel=this.V.length}plate(t,e){let n=e.pi%10*204,s=(e.pi/10|0)*96,r=li[e.k],o=()=>10+(oe()*89|0),a=()=>1e3+(oe()*8999|0),c,l,h="#fdfcf6",u="#1c1a26";if(r[2]){let f=Qn(r[2]),p=e.k==="bus"||e.k==="cng"||e.k==="truck";c="\u09A2\u09BE\u0995\u09BE \u09AE\u09C7\u099F\u09CD\u09B0\u09CB-"+f,l=Un(o())+"-"+Un(a()),p&&(h="#17734c",u="#fffef4")}else c=e.k==="rick"?"\u09B0\u09BF\u0995\u09B6\u09BE \xB7 \u09A2\u09BE\u0995\u09BE":"\u0985\u099F\u09CB \xB7 \u09AE\u09BF\u09B0\u09AA\u09C1\u09B0",l=Un(1e4+(oe()*89999|0)),h="#f2c54b",u="#7d2027";e.plate=[c,l,h,u],t.fillStyle=h,t.fillRect(n,s,202,94),t.strokeStyle=u,t.lineWidth=3,t.strokeRect(n+5,s+5,192,84),t.fillStyle=u,t.textAlign="center",t.textBaseline="middle",t.font='700 29px "Hind Siliguri",sans-serif',t.fillText(c,n+101,s+30,184),t.font='700 42px "Hind Siliguri",sans-serif',t.fillText(l,n+101,s+66,184)}plates(t,e){let n=this.V.length*2,s=new ri(.96,.455),r=new Float32Array(n*4);this.V.forEach((l,h)=>{let u=l.pi%10*204/2048,f=1-((l.pi/10|0)*96+94)/1824;for(let p of[0,1])r.set([u,f,202/2048,94/1824],(h*2+p)*4)}),s.setAttribute("iU",new oi(r,4));let o=new yi(e);o.anisotropy=4;let a=new Ne({uniforms:{t:{value:o},uN:we.uN,uRect:we.uRect},vertexShader:"attribute vec4 iU;varying vec2 v;varying vec3 w;void main(){v=iU.xy+uv*iU.zw;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"uniform sampler2D t;uniform float uN;uniform vec4 uRect;varying vec2 v;varying vec3 w;void main(){if(w.x<uRect.x||w.x>uRect.z||w.z<uRect.y||w.z>uRect.w)discard;vec3 c=texture2D(t,v).rgb;gl_FragColor=vec4(c*mix(1.,.72,uN),.93);}"});this.plm=new Oi(s,a,n),this.plm.frustumCulled=!1,this.plm.instanceMatrix.setUsage(as),t.add(this.plm);let c={car:[2.12,.5],micro:[2.33,.5],cng:[1.35,.42],rick:[1.27,.62],auto:[1.33,.5],bus:[4.88,.62],truck:[3.42,.8],moto:[.95,.5],amb:[2.5,.55]};this.V.forEach(l=>{l.po=c[l.k]})}glow(t,e){let n=(s,r,o,a)=>{let c=new ri(1,1);c.rotateX(-Math.PI/2);let l=o?fu:cs,h=new Ne({uniforms:{c:{value:new $t(r)},a:{value:1},uRect:we.uRect,uG:we.uGrow},vertexShader:"varying vec2 v;varying vec3 w;void main(){v=uv*2.-1.;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"uniform vec3 c;uniform float a;uniform vec4 uRect;varying vec2 v;varying vec3 w;void main(){if(w.x<uRect.x||w.x>uRect.z||w.z<uRect.y||w.z>uRect.w)discard;float d=1.-smoothstep("+(o?"0.,1.":".55,1.")+",length(v));gl_FragColor=vec4(c,d*a);}",...l,depthTest:!0}),u=new Oi(c,h,s);return u.frustumCulled=!1,u.renderOrder=a,t.add(u),u};this.nV=this.V.length,this.sh=n(this.nV+this.P.length+9+this.air.length,"#4b4668",0,5),this.sh.material.uniforms.a.value=.34,this.sh.instanceMatrix.setUsage(as),this.head=n(this.nV,"#ffdf9a",1,6),this.head.instanceMatrix.setUsage(as),this.pool=n(e.lamps.length,"#ffc76b",1,6);{let s=e.walls.filter(r=>r.main||r.q);this.spill=n(s.length,"#ffb861",1,6),s.forEach((r,o)=>this.mat(this.spill,o,r.mx+r.nx*2.4,r.mz+r.nz*2.4,Math.atan2(-r.tz,r.tx),r.l*1.35,9,.23))}e.lamps.forEach((s,r)=>hn(this.pool,r,s[0]+Math.cos(s[2])*1.8,.22,s[1]-Math.sin(s[2])*1.8,0,17))}rail(t,e){let n=this.mP,s=this.mL,r=0;for(;r<s.length-2&&t>s[r+1];)r++;let o=(t-s[r])/(s[r+1]-s[r]),a=(n[r+1][0]-n[r][0])/(s[r+1]-s[r]),c=(n[r+1][1]-n[r][1])/(s[r+1]-s[r]);return[n[r][0]+(n[r+1][0]-n[r][0])*o+c*e,n[r][1]+(n[r+1][1]-n[r][1])*o-a*e,Math.atan2(-c,a)]}coach(t,e){let n=this.rail(t-7,e),s=this.rail(t+7,e);return[(n[0]+s[0])/2,(n[1]+s[1])/2,Math.atan2(-(s[1]-n[1]),s[0]-n[0])]}eta(t){let e=this.trains[t>0?0:1];if(e.st==="dwell")return 0;let n=Math.abs(this.stop-(e.dir>0?-70:this.ml+70))/14.5+6;return e.st==="wait"?e.t+n:e.done?(e.dir>0?this.ml-e.s:e.s)/17+28+n:Math.abs(this.stop-e.s)/14.5+4}stroll(t,e){let n;if(e){n=null;let r=1e9;for(let o of this.walk){let a=o.P[o.P.length>>1],c=Math.hypot(a[0]-e[0],a[1]-e[1]);c<r&&(r=c,n=o)}}else{let r=oe()*this.ws,o=0;for(;this.wc[o]<r;)o++;n=this.walk[o]}t.d=n,t.s=oe()*n.len,t.dir=oe()<.5?1:-1,t.side=n.ow||oe()<.5?1:-1,t.off=n.w/2+(n.ty===0?.35+oe()*.85:n.ty===2?.8+oe()*1.4:-.3-oe()*.5);let s=this.at(n,t.s,t.off*t.side);t.x=s[0],t.z=s[1],t.h=s[2],t.tm=3+oe()*20,t.go=1}at(t,e,n){let s=t.L,r=t.P,o=0;for(;o<s.length-2&&e>s[o+1];)o++;let a=s[o+1]-s[o]||1,c=(e-s[o])/a,l=(r[o+1][0]-r[o][0])/a,h=(r[o+1][1]-r[o][1])/a;return[r[o][0]+(r[o+1][0]-r[o][0])*c+h*n,r[o][1]+(r[o+1][1]-r[o][1])*c-l*n,Math.atan2(-h,l)]}route(t,e,n,s){let r=new Map,o=new Map,a=[[0,t]];r.set(t,0);let c=u=>u.len/[9,7,7,5,3.6,3,3][u.ty]*(1+u.i*37%10*.02);for(;a.length;){let u=0;for(let v=1;v<a.length;v++)a[v][0]<a[u][0]&&(u=v);let[f,p]=a.splice(u,1)[0];if(p===e)break;if(!(f>r.get(p)))for(let v of this.out[p.b]||[]){if(v.u===p.u&&this.out[p.b].length>1||v.ty>n)continue;let g=f+c(v);g<(r.get(v)??1e9)&&(r.set(v,g),o.set(v,p),a.push([g,v]))}}if(!r.has(e))return null;let l=[e],h=e;for(;h!==t;)h=o.get(h),l.push(h);return l.reverse()}spawn(t,e){let n=t.k==="bus"||t.k==="truck",s=n||t.k==="micro"||t.k==="amb"||t.k==="car"&&t.i%3||t.k==="moto"&&t.i%2||t.k==="cng"&&t.i%2,r=n?3:5,o=null;for(let c=0;c<14&&!o;c++)if(s){let l=Qn(this.entMain.length?this.entMain:this.ent),h=Qn(this.exiMain);if(Math.hypot(l.P[0][0]-h.P[h.P.length-1][0],l.P[0][1]-h.P[h.P.length-1][1])<60)continue;o=this.route(l,h,r),o&&(t.from=this.arm(l,0),t.to=this.arm(h,1),t.thru=1)}else{let l=this.pool0=this.pool0||this.DE.filter(f=>f.big&&!f.jn&&f.ty!==6&&f.ty!==1),h=t.d&&!e?t.d:Qn(l),u=Qn(l);if(h===u)continue;o=this.route(h,u,r),o&&o.length<3&&(o=null),o&&(t.from=t.to=null,t.thru=0,t.dst=u.n)}if(o||(o=[Qn(this.entMain)],t.thru=1),t.r=o,t.ri=0,t.d=o[0],t.lane=n||t.k==="rick"?0:oe(),e){let c=0;for(let h of o)c+=h.len;let l=oe()*c*.9;for(;t.ri<o.length-1&&l>t.d.len;)l-=t.d.len,t.d=o[++t.ri];t.s=Math.min(l,t.d.len-.1)}else t.thru&&(t.s=0);let a=this.at(t.d,t.s,this.lo(t,t.d));(e||t.thru)&&(t.x=a[0],t.z=a[1],t.h=a[2]),t.v=t.vmax*.5}lo(t,e){let n=e.w;if(e.ow){let s=Math.max(1,Math.floor(n/3)),r=Math.min(s-1,Math.floor(t.lane*s));return s===1?0:n/2-n*(r+.5)/s}return n>8?n/2-(t.lane<.55?1.7:Math.min(4.6,n/2-1.6)):n*.24}green(t){return t<0||Math.floor(this.time/17)%2===t%2}step(t){this.time+=t;let e=this.V;for(let s of this.DE)s.v.length&&(s.v.length=0);for(let s of e)s.d.v.push(s);for(let s of e){let r=s.d,o=60,a=this.lo(s,r);for(let x of r.v)if(x!==s&&x.s>s.s-.01&&(x.s>s.s||x.id<s.id)&&Math.abs(this.lo(x,r)-a)<1.7){let _=x.s-s.s-(x.L+s.L)/2;_<o&&(o=_)}let c=s.r[s.ri+1],l=r.len-s.s;if(c&&l<34){let x=this.lo(s,c);for(let _ of c.v)if(_!==s&&_.s<30&&Math.abs(this.lo(_,c)-x)<1.9){let b=l+_.s-(_.L+s.L)/2;b<o&&b>-2&&(o=b)}}let h=!1;if(s.ghost>0&&(s.ghost-=t,o=14),c&&c.jn&&!r.jn&&r.sig!==void 0&&!this.green(r.sig)){h=l<90;let x=l-9-s.L/2;x>-3&&x<o&&(o=x)}let u=s.vmax*[1,.8,.8,.7,.52,.4,.4][r.ty];if(r.jn&&(u=Math.min(u,6)),c&&l<12){let x=r.P,_=c.P,b=Math.atan2(x[x.length-1][1]-x[x.length-2][1],x[x.length-1][0]-x[x.length-2][0]),M=Math.atan2(_[1][1]-_[0][1],_[1][0]-_[0][0]),E=Math.abs(b-M);E>Math.PI&&(E=2*Math.PI-E),E>.5&&(u=Math.min(u,3.4))}u=Math.min(u,Math.max(0,(o-1.1)*.85)),s.v+=Math.max(-7*t,Math.min(2.4*t,u-s.v)),s.v<.02&&(s.v=0),s.v===0?(s.wait=(s.wait||0)+t,s.wait>(r.big&&l<120&&r.sig!==void 0?40:14)&&!h&&(s.ghost=3.5,s.wait=0)):s.wait=0;let f=s.v*t;for(s.s+=f,s.trip+=f;s.s>=s.d.len;)if(s.ri<s.r.length-1)s.s-=s.d.len,s.d=s.r[++s.ri];else{s.thru&&(s.gone=1),s.s=Math.min(s.s,s.d.len);let x=s.d;this.spawn(s,!1),s.thru||(s.d=s.r[0],s.s=s.d===x?s.d.len:0,s.d===x&&s.r.length>1&&(s.ri=1,s.d=s.r[1],s.s=0));break}let p=this.at(s.d,s.s,this.lo(s,s.d));s.gone&&(s.x=p[0],s.z=p[1],s.h=p[2],s.gone=0,s.left=this.time);let v=1-Math.exp(-t*5.5),g=s.x,m=s.z;s.x+=(p[0]-s.x)*v,s.z+=(p[1]-s.z)*v;let d=s.x-g,y=s.z-m;if(Math.hypot(d,y)>.004){let _=(s.v>.6?Math.atan2(-y,d):p[2])-s.h;_=Math.atan2(Math.sin(_),Math.cos(_)),s.h+=_*(1-Math.exp(-t*6))}}for(let s of this.P)s.still||(s.tm-=t,s.tm<0&&(s.go=s.go&&oe()<.3?0:1,s.tm=s.go?6+oe()*24:2+oe()*5),s.go&&this.stepWalk(s,t));for(let s of this.dogs)s.tm-=t,s.tm<0&&(s.st=oe()<.3?0:oe()<.75?1:2,s.tm=s.st===1?7+oe()*9:5+oe()*9),s.st===1&&this.stepWalk(s,t);this.fly(t);let n=this.trains;for(let s of n){if(s.t-=t,s.st==="wait")s.t<=0&&(s.st="run",s.s=s.dir>0?-118/2-12:this.ml+118/2+12,s.v=15,s.done=0,s.pax=600+(oe()*1200|0),s.trip=0);else if(s.st==="run"){let a=(this.stop-s.s)*s.dir,c=17;!s.done&&a>-1&&(c=Math.min(17,Math.sqrt(Math.max(0,2*.95*a)))),s.v+=Math.max(-1.3*t,Math.min(1*t,c-s.v)),!s.done&&a<.35&&(s.v=0,s.st="dwell",s.t=13,s.done=1),s.s+=s.v*t*s.dir,s.trip+=s.v*t,(s.dir>0&&s.s>this.ml+118/2+8||s.dir<0&&s.s<-118/2-8)&&(s.st="wait",s.t=s.ride?.5:22+oe()*8)}else s.t<=0&&(s.st="run");let o=this.rail(Math.max(0,Math.min(this.ml,s.s)),0);s.x=o[0],s.z=o[1],s.y=xs+1.6,s.h=o[2]+(s.dir<0?Math.PI:0)}}stepWalk(t,e){let n=t.d;if(t.s+=t.sp*e*t.dir,t.trip+=t.sp*e,t.s>n.len||t.s<0){let u=t.dir>0?n.b:n.a,f=this.DE.filter(v=>(v.a===u||v.b===u)&&v!==n&&v.u!==n.u&&v.big&&!v.jn&&v.ty!==1&&v.ty!==0==(n.ty!==0)),p=t.home&&Math.hypot(t.x-t.home[0],t.z-t.home[1])>90;if(f.length&&oe()<.8&&!p){let v=Qn(f);t.d=v,t.dir=v.a===u?1:-1,t.s=t.dir>0?0:v.len,t.side=v.ow?1:t.side,t.off=v.w/2+(v.ty===0?.9+oe()*2.2:v.ty===2?1+oe():-.3-oe()*.5)}else t.dir*=-1,t.s=Math.max(0,Math.min(n.len,t.s))}let s=this.at(t.d,Math.max(0,Math.min(t.d.len,t.s)),t.off*t.side),r=1-Math.exp(-e*3),o=s[0]-t.x,a=s[1]-t.z,c=Math.min(1,2.6*t.sp*e/(Math.hypot(o,a)*r+1e-6));t.x+=o*r*c,t.z+=a*r*c;let h=s[2]+(t.dir<0?Math.PI:0)-t.h;h=Math.atan2(Math.sin(h),Math.cos(h)),t.h+=h*(1-Math.exp(-e*5))}sync(t,e=0){let s=0;for(let c of this.V){hn(c.m,c.i,c.x,.16,c.z,c.h,c.scale);let l=Math.cos(c.h),h=Math.sin(c.h),u=c.po,f=c.scale;hn(this.plm,c.id*2,c.x+l*(u[0]+.03)*f,.16+u[1]*f,c.z-h*(u[0]+.03)*f,c.h+Math.PI/2,1),hn(this.plm,c.id*2+1,c.x-l*(u[0]+.03)*f,.16+u[1]*f,c.z+h*(u[0]+.03)*f,c.h-Math.PI/2,1);let p=c.k==="bus"||c.k==="truck"?3.3:c.k==="moto"?1:2.2;this.mat(this.sh,s++,c.x,c.z,c.h,c.L*1.14,p),t>.02&&this.mat(this.head,c.id,c.x+l*(c.L*.5+3.6),c.z-h*(c.L*.5+3.6),c.h,c.k==="rick"?.01:9,4.2,.2)}for(let c of this.P)hn(c.m,c.i,c.x,c.y||.16,c.z,c.h,c.scale),c.m.geometry.attributes.iMv.array[c.i]=c.still||!c.go?0:1,c.y?this.mat(this.sh,s++,0,0,0,.001,.001):this.mat(this.sh,s++,c.x,c.z,0,.95,.95);for(let c of this.dogs)hn(c.m,c.i,c.x,.16,c.z,c.h,c.scale,c.st===0?c.scale*.62:c.scale),c.m.geometry.attributes.iMv.array[c.i]=c.st===1?1:0,this.mat(this.sh,s++,c.x,c.z,c.h,1.5,.8);let r=0,o=0,a=this.hide||[-1,-1];for(let c of this.trains){let l=c.st!=="wait",h=c.dir>0?2.1:-2.1;for(let u=0;u<6;u++){let f=c.s+(u-2.5)*19.8,p=u===0||u===5,v=u===0?-1:1;if(l&&r!==a[0]){let g=this.coach(f,h);hn(this.cm,r,g[0],xs,g[1],g[2],1)}else hn(this.cm,r,0,-99,0,0,.001);if(p){if(l&&o!==a[1]){let g=this.coach(f,h);hn(this.nm,o,g[0]+Math.cos(g[2])*v*10.2,xs,g[1]-Math.sin(g[2])*v*10.2,g[2]+(v<0?Math.PI:0),1)}else hn(this.nm,o,0,-99,0,0,.001);o++}r++}}for(let c of this.air){let l=c.g;if(l.visible=c.st==="fly",l.visible){l.position.set(c.x,c.y,c.z),l.rotation.set(0,0,0),l.rotateY(c.h),l.rotateZ(c.pit),l.rotateX(c.bank),l.scale.setScalar(c.sc);for(let h of c.rot)h.rotateY(c.spin);for(let h of c.rot2)h.rotateZ(c.spin);this.mat(this.sh,s++,c.x+c.y*.2,c.z-c.y*.2,c.h,c.ty==="heli"?12:44,c.ty==="heli"?7:30)}else this.mat(this.sh,s++,0,0,0,.001,.001)}for(let c in this.meshes)this.meshes[c].instanceMatrix.needsUpdate=!0;for(let c in this.pm)this.pm[c].instanceMatrix.needsUpdate=!0,this.pm[c].geometry.attributes.iMv.needsUpdate=!0;this.dm.instanceMatrix.needsUpdate=!0,this.dm.geometry.attributes.iMv.needsUpdate=!0,this.cm.instanceMatrix.needsUpdate=this.nm.instanceMatrix.needsUpdate=this.plm.instanceMatrix.needsUpdate=this.sh.instanceMatrix.needsUpdate=!0,this.head.visible=this.pool.visible=this.spill.visible=t>.02,this.spill.material.uniforms.a.value=t*.5,this.head.material.uniforms.a.value=t*.5,this.pool.material.uniforms.a.value=t*(.34+e*.4),t>.02&&(this.head.instanceMatrix.needsUpdate=!0),this.sh.material.uniforms.a.value=.34*(1-t*.5)}mat(t,e,n,s,r,o,a,c=.19){let l=t.instanceMatrix.array,h=e*16,u=Math.cos(r),f=Math.sin(r);l[h]=u*o,l[h+1]=0,l[h+2]=-f*o,l[h+3]=0,l[h+4]=0,l[h+5]=1,l[h+6]=0,l[h+7]=0,l[h+8]=f*a,l[h+9]=0,l[h+10]=u*a,l[h+11]=0,l[h+12]=n,l[h+13]=c,l[h+14]=s,l[h+15]=1}sky(t){let e=[{ty:"heli",reg:"S2-KAK",col:"#ef6a5a",op:["\u0995\u09BE\u0995 \u09B9\u09C7\u09B2\u09BF \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8","Kaak Heli Service"],job:["\u099F\u09CD\u09B0\u09BE\u09AB\u09BF\u0995 \u09A6\u09C7\u0996\u099B\u09C7","watching the traffic"],crew:[["\u09AA\u09BE\u0987\u09B2\u099F","Pilot","\u0995\u09CD\u09AF\u09BE\u09AA\u09CD\u099F\u09C7\u09A8 \u0986\u09B0\u09BF\u09AB \u09B9\u09BE\u09B8\u09A8\u09BE\u09A4","Capt. Arif Hasnat","KH-\u09E7\u09E6\u09E7"],["\u09B8\u09B9-\u09AA\u09BE\u0987\u09B2\u099F","Co-pilot","\u09A8\u09BE\u09AC\u09BF\u09B2\u09BE \u09B0\u09B9\u09BF\u09AE","Nabila Rahim","KH-\u09E7\u09E7\u09EA"]],t:9},{ty:"heli",reg:"S2-CIL",col:"#5b9bc4",op:["\u099A\u09BF\u09B2 \u098F\u09AD\u09BF\u09AF\u09BC\u09C7\u09B6\u09A8","Cheel Aviation"],job:["\u0986\u0995\u09BE\u09B6 \u09A5\u09C7\u0995\u09C7 \u099B\u09AC\u09BF \u09A4\u09C1\u09B2\u099B\u09C7","filming from the air"],crew:[["\u09AA\u09BE\u0987\u09B2\u099F","Pilot","\u0995\u09CD\u09AF\u09BE\u09AA\u09CD\u099F\u09C7\u09A8 \u09A4\u09BE\u09A8\u09BF\u09AF\u09BC\u09BE \u09B8\u09B0\u0995\u09BE\u09B0","Capt. Tania Sarkar","CA-\u09E6\u09ED"],["\u0995\u09CD\u09AF\u09BE\u09AE\u09C7\u09B0\u09BE","Camera","\u09B0\u09BE\u0995\u09BF\u09AC \u09AE\u09CB\u09B2\u09CD\u09B2\u09BE","Rakib Molla","CA-\u09E8\u09E9"]],t:58},{ty:"plane",reg:"S2-DOS",col:"#1c7a5c",op:["\u098F\u09AF\u09BC\u09BE\u09B0 \u09A6\u09B6 \u09A8\u09AE\u09CD\u09AC\u09B0","Air Dosh Number"],job:["\u09AB\u09CD\u09B2\u09BE\u0987\u099F \u09A1\u09BF\u098F\u09A8 \u09E7\u09E6, \u09A8\u09BE\u09AE\u09BE\u09B0 \u09AA\u09A5\u09C7","flight DN 10, on its way down"],crew:[["\u0995\u09CD\u09AF\u09BE\u09AA\u09CD\u099F\u09C7\u09A8","Captain","\u0987\u09AE\u09B0\u09BE\u09A8 \u09B6\u09BF\u0995\u09A6\u09BE\u09B0","Imran Shikder","DN-\u09E6\u09E6\u09E7"],["\u09AB\u09BE\u09B0\u09CD\u09B8\u09CD\u099F \u0985\u09AB\u09BF\u09B8\u09BE\u09B0","First officer","\u09B8\u09BE\u09A6\u09BF\u09AF\u09BC\u09BE \u099C\u09BE\u09B9\u09BE\u09A8","Sadia Jahan","DN-\u09E6\u09E7\u09EE"],["\u0995\u09C7\u09AC\u09BF\u09A8 \u0995\u09CD\u09B0\u09C1","Cabin crew","\u09B0\u09C1\u09AE\u09BF \u09B9\u0995","Rumi Haque","DN-\u09E7\u09E6\u09EB"],["\u0995\u09C7\u09AC\u09BF\u09A8 \u0995\u09CD\u09B0\u09C1","Cabin crew","\u09AA\u09B2\u09BE\u09B6 \u09A6\u09A4\u09CD\u09A4","Palash Datta","DN-\u09E7\u09E7\u09E6"]],t:26}];this.air=e.map((n,s)=>{let r=n.g=new Ln,o=wn({defs:{WIN:1}}),a=(l,h)=>{let u=new ve(Su[l](n.col).build(),o);return u.frustumCulled=!1,h.add(u),u};if(a(n.ty,r),n.rot=[],n.rot2=[],n.ty==="heli"){let l=new Ln;l.position.set(.2,3.15,0),a("rotor",l),r.add(l),n.rot.push(l);let h=new Ln;h.position.set(-6.4,2.5,.3),a("tail",h),r.add(h),n.rot2.push(h)}let c=n.ty==="heli"?[-3.6,1.93,.27,2.6,.5]:[6.5,2.75,1.97,7.5,1.2];return r.add(rr([1,-1].map(l=>({t:n.ty==="heli"?n.reg:"\u098F\u09AF\u09BC\u09BE\u09B0 \u09A6\u09B6 \u09A8\u09AE\u09CD\u09AC\u09B0",x:c[0],y:c[1],z:c[2]*l,w:c[3],h:c[4],r:l>0?0:Math.PI,bg:n.ty==="heli"?n.col:"#ffffff",fg:n.ty==="heli"?"#ffffff":n.col})).concat(n.ty==="heli"?[]:[1,-1].map(l=>({t:n.reg,x:-12.5,y:2.75,z:1.75*l,w:4.2,h:.8,r:l>0?0:Math.PI,bg:"#ffffff",fg:"#26262e"}))),512,256,80)),r.visible=!1,t.add(r),Object.assign(n,{kind:"a",id:s,st:"wait",sc:n.ty==="heli"?1.7:1.35,spd:n.ty==="heli"?30:74,x:0,y:200,z:0,h:0,pit:0,bank:0,trip:0,spin:0,pax:n.ty==="plane"?132:2})})}launch(t){let e=oe()*6.283,n=(c,l,h)=>new W(c,l,h),s=[-60,-30],r;if(t.ty==="plane"){let c=2.36+(oe()-.5)*.5,l=(oe()-.5)*420,h=[Math.cos(c),Math.sin(c)],u=[-h[1],h[0]],f=(p,v,g=0)=>n(s[0]+h[0]*p+u[0]*(l+g),v,s[1]+h[1]*p+u[1]*(l+g));r=[f(-2300,420),f(-900,330,30),f(300,270,30),f(1300,220),f(2400,170,-60)]}else{let c=[[-4,-16],[-513,3],[120,-330],[-20,210]][oe()*4|0],l=84+oe()*40,h=58+oe()*40;r=[n(s[0]+Math.cos(e)*1250,l+60,s[1]+Math.sin(e)*1250),n(s[0]+Math.cos(e)*620,l+20,s[1]+Math.sin(e)*620)];let u=e+.7;for(let p=0;p<=7;p++){let v=u+p*.785;r.push(n(c[0]+Math.cos(v)*h,l,c[1]+Math.sin(v)*h))}let f=u+7*.785+.5;r.push(n(s[0]+Math.cos(f)*700,l+25,s[1]+Math.sin(f)*700),n(s[0]+Math.cos(f)*1350,l+80,s[1]+Math.sin(f)*1350))}t.path=new Oo(r,!1,"centripetal"),t.path.arcLengthDivisions=300,t.len=t.path.getLength(),t.s=0,t.trip=0,t.st="fly",t.v=t.spd,t.bank=t.pit=0;let o=t.path.getPointAt(0),a=t.path.getTangentAt(0);t.x=o.x,t.y=o.y,t.z=o.z,t.h=Math.atan2(-a.z,a.x)}fly(t){for(let e of this.air){if(e.st==="wait"){e.t-=t,e.t<=0&&this.launch(e);continue}if(e.s+=e.v*t,e.trip+=e.v*t,e.spin=t*24,e.s>=e.len){e.st="wait",e.t=e.ty==="heli"?40+oe()*50:55+oe()*60;continue}let n=e.s/e.len,s=e.path.getPointAt(n),r=e.path.getTangentAt(n);e.x=s.x,e.y=s.y,e.z=s.z;let a=Math.atan2(-r.z,r.x)-e.h;a=Math.atan2(Math.sin(a),Math.cos(a));let c=a/Math.max(t,.001);e.h+=a;let l=1-Math.exp(-t*1.6);e.bank+=(Math.max(-.42,Math.min(.42,-c*(e.ty==="heli"?.55:2.2)))-e.bank)*l,e.pit+=((e.ty==="heli"?-.1:r.y*.6+.03)-e.pit)*l,e.y+=e.ty==="heli"?Math.sin(this.time*1.1+e.id)*.8:0}}nextTrain(){let t=1e9,e=1;for(let n of this.trains){let s=n.st==="wait"?n.t+46:n.done?n.st==="dwell"?0:1e9:Math.max(1,Math.abs(this.stop-n.s)/14+6);s<t&&(t=s,e=n.dir)}return[t,e]}};var Re=.84,aa=3.1,sl=[-7.2,-2.4,2.4,7.2],I1="#a9e650",ca="#f8f7fb",Si="#c3c9d0",_s="#17614a",zu=W,kr=["#ef6a5a","#5b9bc4","#f6cb4f","#69b08d","#e58fb0","#f29a56","#8f7fc0","#fffdf4","#3f6f9c","#7d2742"],or=[["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0","Uttara North"],["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0","Uttara Center"],["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u09A6\u0995\u09CD\u09B7\u09BF\u09A3","Uttara South"],["\u09AA\u09B2\u09CD\u09B2\u09AC\u09C0","Pallabi"],["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E7","Mirpur 11"],["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6","Mirpur 10"],["\u0995\u09BE\u099C\u09C0\u09AA\u09BE\u09A1\u09BC\u09BE","Kazipara"],["\u09B6\u09C7\u0993\u09A1\u09BC\u09BE\u09AA\u09BE\u09A1\u09BC\u09BE","Shewrapara"],["\u0986\u0997\u09BE\u09B0\u0997\u09BE\u0981\u0993","Agargaon"],["\u09AC\u09BF\u099C\u09AF\u09BC \u09B8\u09B0\u09A3\u09BF","Bijoy Sarani"],["\u09AB\u09BE\u09B0\u09CD\u09AE\u0997\u09C7\u099F","Farmgate"],["\u0995\u09BE\u09B0\u0993\u09AF\u09BC\u09BE\u09A8 \u09AC\u09BE\u099C\u09BE\u09B0","Karwan Bazar"],["\u09B6\u09BE\u09B9\u09AC\u09BE\u0997","Shahbagh"],["\u09A2\u09BE\u0995\u09BE \u09AC\u09BF\u09B6\u09CD\u09AC\u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC","Dhaka University"],["\u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6 \u09B8\u099A\u09BF\u09AC\u09BE\u09B2\u09AF\u09BC","Bangladesh Secretariat"],["\u09AE\u09A4\u09BF\u099D\u09BF\u09B2","Motijheel"]],D1=["#8a5a3c","#a5714b","#74492f","#b98358"],la=(i,t,e,n,s,r={})=>{let o=r.skin||D1[Math.abs(Math.round(t*7+n*13))%4];if(r.sit){let h=r.sit;if(r.lady)i.cyl(t,e+.06,n+h*.36,.24,.2,.42,8,s),i.box(t,e+.42,n+h*.2,.36,.16,.46,s);else for(let u of[.1,-.1])i.box(t+u,e,n+h*.42,.13,.46,.14,"#4d5570"),i.box(t+u,e+.42,n+h*.2,.15,.15,.5,"#4d5570");i.cyl(t,e+.46,n,.22,.14,.58,8,s),i.blob(t,e+1.2,n,.145,.16,.145,o,0,1),r.lady?i.blob(t,e+1.23,n-h*.035,.165,.175,.165,r.scarf||s,0,1):i.blob(t,e+1.28,n-h*.02,.155,.11,.155,"#26202a",0,1);return}r.lady?i.cyl(t,e,n,.28,.14,1.3,9,s):(i.cyl(t,e,n,.17,.16,.78,8,"#4d5570"),i.cyl(t,e+.72,n,.23,.13,.62,8,s)),i.blob(t,e+1.47,n,.145,.16,.145,o,0,1);let a=r.h||0,c=-Math.cos(a)*.035,l=Math.sin(a)*.035;r.lady?i.blob(t+c,e+1.5,n+l,.168,.18,.168,r.scarf||"#f6f0e6",0,1):i.blob(t+c,e+1.55,n+l,.155,.115,.155,"#26202a",0,1)},N1=(i,t,e,n)=>{let s=(o,a,c)=>[t+c,e+Math.cos(o)*a,n+Math.sin(o)*a];for(let o=0;o<9;o++){let a=o/9*6.2832,c=(o+1)/9*6.2832;i.quad(s(a,.055,.008),s(c,.055,.008),s(c,.082,.008),s(a,.082,.008),"#ffffff",{id:.37}),i.quad(s(c,.055,-.008),s(a,.055,-.008),s(a,.082,-.008),s(c,.082,-.008),"#ffffff",{id:.37})}},ua=i=>{let t=new ve(i.build(),wn({defs:{WIN:1,ROOM:1}}));return t.frustumCulled=!1,t};function U1(){let i=new Ht,t=[[-9.55,-7.9],[-6.5,-3.1],[-1.7,1.7],[3.1,6.5],[7.9,9.55]];i.box(0,Re-.06,0,19.2,.06,2.7,"#d9d6e2"),i.box(0,aa,0,19.2,.06,2.8,"#fbfafd",{bot:1});for(let e of[1,-1]){for(let[n,s]of t){let r=(n+s)/2,o=s-n;i.box(r,Re,e*1.38,o,.92,.08,ca),i.box(r,2.56,e*1.38,o,.56,.08,ca);for(let a of[n+.06,s-.06])i.box(a,1.74,e*1.38,.12,.84,.08,"#eceaf2");if(o>3){i.box(r,Re,e*1.18,o-.1,.38,.32,"#e2dfea");for(let a=0;a<7;a++){let c=r-1.41+a*.47;i.box(c,Re+.38,e*1.08,.45,.07,.5,I1),i.box(c,Re+.45,e*1.31,.45,.46,.07,"#94da3e")}for(let a of[n,s])i.box(a,Re+.32,e*1.08,.04,.78,.52,"#fdfcff"),i.cyl(a,Re,e*.82,.022,.022,aa-Re,7,Si)}}for(let n of sl){for(let s of[-.35,.35]){i.box(n+s,Re,e*1.39,.69,.92,.05,"#eceaf2");for(let r of[-.31,.31])i.box(n+s+r,Re+.92,e*1.39,.07,.84,.05,"#eceaf2")}i.box(n,2.6,e*1.37,1.38,.52,.1,"#fdfcff"),i.box(n,Re,e*1.13,1.36,.012,.1,"#f6cb4f")}i.cyl(-9.2,2.62,e*.62,.02,.02,18.4,6,Si,{axis:"x"});for(let n=-8.9;n<9;n+=.52)i.box(n,2.4,e*.62,.02,.22,.03,"#efeaf6"),N1(i,n,2.33,e*.62);i.box(0,3.04,e*.5,18.8,.06,.13,"#fffef0",{win:5});for(let n of[1,-1])i.box(n*9.58,Re,e*.96,.08,aa-Re,.82,ca)}for(let e of[-4.8,0,4.8])i.cyl(e,Re,0,.022,.022,aa-Re,7,Si),i.box(e+1.2,3.05,0,1.5,.05,.4,"#e2dfea");for(let e of[1,-1])i.box(e*9.58,Re,0,.06,1,1.1,"#eceaf2"),i.box(e*9.58,Re+1,0,.05,.85,1.1,"#bcd9e4"),i.box(e*9.58,Re+1.85,0,.08,.42,1.1,ca);return ua(i)}function O1(i){let t=new Ht,e=ds(700+i*31),n=()=>i===1||e()<.42,s=()=>kr[e()*kr.length|0],r=()=>["#f6f0e6","#e58fb0","#7fb3cf","#3a3646","#f6cb4f"][e()*5|0];for(let o of[-4.8,0,4.8])for(let a of[1,-1])for(let c=0;c<7;c++)e()<(o===0?.2:.62)&&la(t,o-1.41+c*.47,Re,a*1.08,s(),{sit:-a,lady:n(),scarf:r()});for(let o=0;o<7;o++){let a=[-8.4,-6.9,-5.4,3.3,5.2,6.8,8.3][o]+e()*.5;e()<.75&&la(t,a,Re,(e()<.5?1:-1)*(.42+e()*.2),s(),{lady:n(),scarf:r(),h:e()*6})}return ua(t)}function z1(){let i=new Ht,t="#5a6377",e="#eef0f3";i.box(9.6,Re-.06,0,3.1,.06,2.75,"#8d93a3"),i.box(9.6,2.98,0,3.1,.06,2.8,"#f3f4f7",{bot:1}),i.box(8.05,Re,0,.08,2.2,2.75,e);for(let n of[1,-1]){i.box(9.6,Re,n*1.38,3.1,1,.08,e),i.box(9.6,2.66,n*1.38,3.1,.34,.08,e);for(let s of[8.2,9.55])i.box(s,1.8,n*1.38,.16,.9,.08,e);i.box(11,1.55,n*1.3,.14,1.45,.16,"#dfe3e8")}i.box(11.05,Re,0,.1,.78,2.75,e),i.box(11.02,2.74,0,.14,.26,2.75,"#dfe3e8"),i.box(10.55,Re,0,.95,.66,2.55,t,{top:"#707a90"}),i.box(10.78,1.5,0,.42,.16,2.5,"#4b5263",{top:"#667087"});for(let n of[-.5,.28])i.box(10.5,1.5,n,.08,.38,.66,"#2f3543");i.box(10.25,1.5,.92,.3,.05,.26,"#3b4252"),i.box(10.27,1.55,.92,.05,.17,.05,Si),i.box(10.27,1.71,.92,.09,.09,.17,"#d8433a");for(let n=0;n<6;n++)i.cyl(10.22+n%2*.11,1.5,-1.12+(n/2|0)*.12,.032,.032,.03,8,["#69b08d","#f6cb4f","#ef6a5a"][n%3]);return i.box(10.2,1.5,-.1,.16,.03,.5,"#3b4252"),ua(i)}var ha=class{constructor(t,e,n,s,r,o){Object.assign(this,{scene:t,T:e,sim:n,D:s,cam:r,api:o,on:null,yaw:0,pitch:0,yv:0,pv:0,p:new zu,keys:{},mv:0,veil:0,blink:0,tm:0}),this.car=new Ln,this.car.visible=!1,t.add(this.car),this.m4=new Me,this.buildStation()}buildStation(){let t=this.T.st,e=t.L/2-2,n=new Ht,s=[],r=Math.cos(t.r),o=Math.sin(t.r);this.H=e,this.w=(y,x)=>[t.cx+y*r+x*o,t.cz-y*o+x*r],this.l=(y,x)=>(y-=t.cx,x-=t.cz,[y*r-x*o,y*o+x*r]);let a=y=>{let x=this.w(y.x,y.z);s.push({...y,x:x[0],z:x[1],r:t.r+y.r})},c={bg:_s,fg:"#ffffff"},l={bg:"#fffdf4",fg:"#2b2940"};n.xf(t.cx,0,t.cz,t.r);for(let y of[1,-1]){for(let _=0;_<10;_++){let b=-7.6+_*1.7;if(n.box(y*24,7.4,b,1.7,1.02,.3,"#eef0f2",{top:"#cfd6da"}),n.box(y*24.6,7.4+1.02,b,.28,.06,.2,_%2?"#69d08d":"#ef6a5a",{win:5}),_<9)for(let M of[.32,-.32])n.box(y*24,7.4+.35,b+.85+M*1.25,.05,.55,.42,"#ef8a7a")}for(let _ of[10,-10])n.box(y*24,7.4,_,.08,1.1,3.6,"#dcebee"),n.box(y*24,7.4+1.1,_,.12,.07,3.6,Si);for(let _=0;_<4;_++){let b=y*(34+_*2.5);n.box(b,7.4,-11.3,1.7,2.1,.7,"#c3c9ce"),n.box(b,7.4+1.05,-10.93,1.5,.1,.16,"#9aa3aa"),n.box(b-.25,7.4+1.22,-10.94,.62,.44,.04,"#d9f1fb",{win:5}),n.box(b+.42,7.4+1.2,-10.94,.3,.3,.04,"#2f3543"),n.box(b,7.4+.55,-10.94,1.3,.3,.04,_s),a({t:"\u099F\u09BF\u0995\u09C7\u099F \u09AC\u09BF\u0995\u09CD\u09B0\u09AF\u09BC \u09AE\u09C7\u09B6\u09BF\u09A8",e:"Ticket Vending Machine",x:b,y:7.4+1.9,z:-10.92,w:1.64,h:.34,r:0,...c})}n.box(y*38,7.4,10.6,9,1.05,2,"#f7f5ee",{top:"#e2dfea"}),n.box(y*38,7.4+2.3,10.4,9.4,.6,2.5,_s);for(let _=-2;_<=2;_++)n.box(y*38+_*2.2,7.4+1.05,9.7,.1,1.25,.1,Si);for(let _ of[-1.5,.5])la(n,y*38+_*2.2,7.4,11,"#69b08d",{lady:_<0,scarf:"#fffdf4"});a({t:"\u099F\u09BF\u0995\u09C7\u099F \u0995\u09BE\u0989\u09A8\u09CD\u099F\u09BE\u09B0",e:"Ticket Office",x:y*38,y:7.4+2.6,z:9.13,w:6,h:.52,r:Math.PI,...c}),a({t:"\u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE\u09C7 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE\u09B0 \u09AA\u09A5",e:"To the platforms",x:y*25.2,y:10,z:0,w:5.4,h:.8,r:y*Math.PI/2,...c}),a({t:"\u09AC\u09C7\u09B0 \u09B9\u0993\u09AF\u09BC\u09BE\u09B0 \u09AA\u09A5",e:"Way out",x:y*22.8,y:10,z:0,w:4.2,h:.8,r:-y*Math.PI/2,bg:"#f6cb4f",fg:"#2b2940"});for(let _ of[1,-1]){let M=ye[1]-ye[0];for(let k=0;k<22;k++){let S=y*(ye[1]-(k+.5)*M/22),T=(k+1)*5.5/22;n.box(S,7.4+T-.3,_*8.7,M/22+.02,.3,.95,"#f3f1ea",{bot:1}),n.box(S,7.4+T-.3,_*7.7,M/22+.02,.3,.95,k%2?"#8b93a5":"#7b8397",{bot:1})}for(let k of[7.22,8.2,9.18]){let S=(z,X)=>[y*z,X,_*k],T=[S(ye[1],7.5),S(ye[0],13),S(ye[0],13.9),S(ye[1],8.4)];n.quad(T[0],T[1],T[2],T[3],"#dcebee",{id:.4}),n.quad(T[1],T[0],T[3],T[2],"#dcebee",{id:.4})}n.box(y*(ye[0]+ye[1])/2,12.9,_*7.12,M,1.05,.07,"#dcebee"),n.box(y*(ye[0]+ye[1])/2,12.9,_*9.28,M,1.05,.07,"#dcebee"),n.box(y*(ye[1]+.05),12.9,_*8.2,.07,1.05,2.2,"#dcebee");let E=_<0?["\u09AE\u09A4\u09BF\u099D\u09BF\u09B2 \u0985\u09AD\u09BF\u09AE\u09C1\u0996\u09C0","Towards Motijheel"]:["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0 \u0985\u09AD\u09BF\u09AE\u09C1\u0996\u09C0","Towards Uttara North"];a({t:E[0],e:E[1],x:y*17.4,y:10.1,z:_*8.2,w:3.6,h:.7,r:y*Math.PI/2,...l})}n.box(y*58,7.4,-11.2,4,2.6,1.4,"#ef8a45",{top:"#fffdf4"}),n.box(y*58,7.4+.95,-10.45,3.6,1.1,.06,"#dcebee");for(let _=0;_<8;_++)n.box(y*58-1.5+_*.42,7.4+1.05,-10.7,.26,.3+_%3*.1,.2,kr[_]);a({t:"\u099A\u09BE \u0993 \u09A8\u09BE\u09B8\u09CD\u09A4\u09BE",e:"Tea and snacks",x:y*58,y:7.4+2.3,z:-10.4,w:3.4,h:.5,r:0,bg:"#fffdf4",fg:"#c4362f"})}for(let y=-73.7;y<75;y+=13.4)for(let x of[5.9,-5.9])n.cyl(y,7.4,x,.42,.42,4.1,12,"#f7f5ee",{cap:!1});for(let y=-72;y<74;y+=8)for(let x of[3.2,-3.2,10.4,-10.4])n.box(y,Math.abs(x)<4?10.3:11.4,x,4.6,.07,.22,"#fffef0",{win:5,bot:1});a({t:"line",x:0,y:9.1,z:-11.75,w:26,h:2,r:0,bg:"#fffdf4",fg:_s,draw:(y,x,_,b,M)=>{y.fillStyle=_s,y.textAlign="left",Mn(y,"\u098F\u09AE\u0986\u09B0\u099F\u09BF \u09B2\u09BE\u0987\u09A8 \u09EC",x+20,_+M*.16,400,M*.2),y.textAlign="center",y.fillRect(x+50,_+M*.52,b-100,M*.05),or.forEach((E,k)=>{let S=x+50+k*(b-100)/15;y.fillStyle=k===5?"#d8433a":"#fff",y.strokeStyle=_s,y.lineWidth=4,y.beginPath(),y.arc(S,_+M*.545,k===5?11:7,0,7),y.fill(),y.stroke(),y.fillStyle=k===5?"#d8433a":"#2b2940",Mn(y,E[0],S,_+M*(k%2?.82:.36),b/9,k===5?21:16)})}});let h=new Set;for(let y=0;y<6;y++)for(let x of sl)h.add(+((y-2.5)*19.8+x).toFixed(2));let u=[...h].sort((y,x)=>y-x);for(let y of[1,-1]){let x=-64,_=(b,M)=>{M-b<.3||(n.box((b+M)/2,12.9,y*4.62,M-b,.55,.14,"#eef0f2"),n.box((b+M)/2,13.45,y*4.62,M-b,.85,.06,"#d9ecf3"),n.box((b+M)/2,14.3,y*4.62,M-b,.08,.14,Si))};for(let b of u)_(x,b-.95),n.box(b,12.9,y*4.6,1.8,1.3,.06,"#f7fafb"),n.box(b,13.45,y*4.6,1.5,.55,.09,"#c9e4ee"),n.box(b,12.91,y*5.5,1.8,.03,.44,"#69b08d"),x=b+.95;_(x,64);for(let b of[-52,-38,-26,26,38,52]){n.box(b,13.3,y*9.9,2.6,.09,.5,"#5aa7a0"),n.box(b,13.4,y*10.12,2.6,.5,.07,"#5aa7a0");for(let M of[1,-1])n.box(b+M,12.9,y*9.9,.1,.4,.4,Si);la(n,b+.6,12.9,y*9.95,kr[Math.abs(b)%9],{sit:-y,lady:b<0,scarf:"#f6f0e6"})}for(let b of[-60,-31,31,60])a({t:"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6",e:"Mirpur 10",x:b,y:15.6,z:y*7.4,w:4.6,h:.95,r:Math.PI/2,both:1,...c}),n.box(b,16.1,y*7.4,.08,2.6,.08,Si);for(let b of[-68,68])a({t:y<0?"\u09AE\u09A4\u09BF\u099D\u09BF\u09B2":"\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0",e:y<0?"Motijheel":"Uttara North",x:b,y:14.9,z:y*11.7,w:5,h:1.1,r:y>0?Math.PI:0,...l})}n.M=null;let f=this.station=new Ln;f.add(ua(n),rr(s,2048,1024,112)),this.scene.add(f);let p=(y,x)=>x.map(([_,b])=>{let M=this.w(_,y*7.4);return{x:M[0]+Math.sin(t.r+b)*.08,y:15.4,z:M[1]+Math.cos(t.r+b)*.08,w:3.4,h:.9,r:t.r+b}}),v=[[-18,Math.PI/2],[-18,-Math.PI/2],[18,Math.PI/2],[18,-Math.PI/2],[45,Math.PI/2],[45,-Math.PI/2],[-45,Math.PI/2],[-45,-Math.PI/2]];this.led=[-1,1].map(y=>{let x=new ki(512,136,p(y,v));return f.add(x.mesh),x}),this.clock=new ki(256,256,[-1,1].flatMap(y=>[[-10,1],[-10,-1]].map(([x,_])=>{let b=this.w(x,y*6.2),M=t.r+_*Math.PI/2;return{x:b[0]+Math.sin(M)*.07,y:15.7,z:b[1]+Math.cos(M)*.07,w:1.3,h:1.3,r:M}}))),f.add(this.clock.mesh);let g=this.api.lite?14:26;this.cr=[],this.cm={person:Nn(bn.person().build(1),g,this.scene,{defs:{INST:1,SWING:1,ROOM:1},dyn:1}),woman:Nn(bn.woman().build(1),g,this.scene,{defs:{INST:1,SWING:1,ROOM:1},dyn:1})};let m=ds(77),d={person:0,woman:0};for(let y=0;y<g;y++){let x=y%2?"woman":"person",_=m()<.5?1:-1,b=m()<.5?1:-1,M=-6.75+(m()*9|0)*1.7,E=b*(y%3?8.7:7.7),k=(m()-.5)*90,S=[[_*(56+m()*12),7.4,(m()-.5)*18],[_*(34+m()*8),7.4,m()<.5?-9.6:8.2],[_*28,7.4,M],[_*21,7.4,M],[_*ye[1],7.4,E],[_*ye[0],12.9,E],[_*2.6,12.9,b*6.3],[k,12.9,b*(5.9+m()*.8)]],T=new $t(kr[m()*10|0]);this.cm[x].geometry.attributes.iCol.setXYZ(d[x],T.r,T.g,T.b),this.cr.push({m:this.cm[x],i:d[x]++,L:S,s:m()*7,d:m()<.5?1:-1,v:1.05+m()*.4,w:0,h:0})}for(let y in this.cm)this.cm[y].count=d[y]}crowd(t){for(let e of this.cr){let n=Math.max(0,Math.min(e.L.length-2,Math.floor(e.s))),s=e.L[n],r=e.L[n+1],o=Math.hypot(r[0]-s[0],r[1]-s[1],r[2]-s[2])||1;e.w>0?e.w-=t:(e.s+=e.d*e.v*t/o,(e.s>=e.L.length-1||e.s<=0)&&(e.s=Math.max(0,Math.min(e.L.length-1.001,e.s)),e.d*=-1,e.w=3+Math.random()*14));let a=e.s-n,c=s[0]+(r[0]-s[0])*a,l=s[2]+(r[2]-s[2])*a,h=s[1]+(r[1]-s[1])*a,u=this.w(c,l),p=Math.atan2(-(r[2]-s[2])*e.d,(r[0]-s[0])*e.d)+this.T.st.r-e.h;p=Math.atan2(Math.sin(p),Math.cos(p)),e.h+=p*(1-Math.exp(-t*6));let v=this.cam.position,g=this.on==="station"&&Math.abs(v.x-u[0])<1.5&&Math.abs(v.z-u[1])<1.5&&Math.abs(v.y-1.6-h)<2;hn(e.m,e.i,u[0],h,u[1],e.h,g?.001:1),e.m.geometry.attributes.iMv.array[e.i]=e.w>0?0:1}for(let e in this.cm)this.cm[e].instanceMatrix.needsUpdate=!0,this.cm[e].geometry.attributes.iMv.needsUpdate=!0}boards(){let t=this.sim,e=s=>(s=Math.max(0,Math.round(s)),`${s/60|0}:${String(s%60).padStart(2,"0")}`);this.led.forEach((s,r)=>{let o=t.eta(r?-1:1),a=o<=0?"\u098F\u0996\u09A8":this.api.bn(e(o)),c=a;s.set(c,(l,h,u)=>{l.fillStyle="#15171c",l.fillRect(0,0,h,u),l.fillStyle="#ff9d3c",l.textAlign="left",Mn(l,r?"\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0":"\u09AE\u09A4\u09BF\u099D\u09BF\u09B2",18,u*.33,h*.62,54),Mn(l,r?"Uttara North":"Motijheel",18,u*.76,h*.6,32,600),l.textAlign="right",Mn(l,a,h-18,u*.52,h*.34,62)})});let n=this.api.dhaka();this.clock.set(n.join(),(s,r)=>{s.fillStyle="#26262e",s.fillRect(0,0,r,r),s.fillStyle="#fffef8",s.beginPath(),s.arc(r/2,r/2,r*.47,0,7),s.fill(),s.fillStyle="#26262e",s.textAlign="center";for(let o=1;o<=12;o++){let a=o/6*Math.PI;Mn(s,this.api.bn(o),r/2+Math.sin(a)*r*.37,r/2-Math.cos(a)*r*.37,60,32)}s.strokeStyle="#26262e",s.lineCap="round";for(let[o,a,c]of[[(n[0]%12+n[1]/60)/6*Math.PI,.22,11],[n[1]/30*Math.PI,.33,7]])s.lineWidth=c,s.beginPath(),s.moveTo(r/2,r/2),s.lineTo(r/2+Math.sin(o)*r*a,r/2-Math.cos(o)*r*a),s.stroke()})}buildCar(){if(this.shell)return;let t=[],e=(o,a,c)=>t.push({x:o,y:c.y||2.82,z:a*1.325,w:c.w||2.6,h:c.h||.36,r:a>0?Math.PI:0,...c}),n=[["\u09A6\u09B0\u099C\u09BE\u09AF\u09BC \u09B9\u09C7\u09B2\u09BE\u09A8 \u09A6\u09C7\u09AC\u09C7\u09A8 \u09A8\u09BE","Do not lean on the doors","#fffdf4","#c4362f"],["\u09AC\u09AF\u09BC\u09B8\u09CD\u0995 \u0993 \u0997\u09B0\u09CD\u09AD\u09AC\u09A4\u09C0\u09A6\u09C7\u09B0 \u09AC\u09B8\u09A4\u09C7 \u09A6\u09BF\u09A8","Please give up your seat","#dff3e6",_s],["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6, \u0995\u09BE\u0997\u099C\u09C7\u09B0 \u09B6\u09B9\u09B0","Mirpur 10 in miniature","#7d2742","#ffe9ad"]],s=0;for(let o of[1,-1])for(let a of[-4.8,0,4.8]){let c=n[s++%3];e(a,o,{t:c[0],e:c[1],bg:c[2],fg:c[3]})}this.shell=U1(),this.shell.add(rr(t,1024,512,92));let r=[];for(let o of[1,-1])for(let a of sl)r.push({x:a,y:2.82,z:o*1.31,w:1.36,h:.3,r:o>0?Math.PI:0});this.next=new ki(512,112,r),this.shell.add(this.next.mesh),this.car.add(this.shell),this.pax={},this.lady=rr([1,-1].map(o=>({t:"\u09AE\u09B9\u09BF\u09B2\u09BE \u0995\u09CB\u099A",e:"Women's coach",x:o*9.5,y:2.9,z:0,w:1.7,h:.34,r:-o*Math.PI/2,bg:"#e25d8a",fg:"#ffffff"})),512,128,100),this.car.add(this.lady),this.cab=z1(),this.dash=new ki(512,256,[{x:10.45,y:1.7,z:-.5,w:.6,h:.3,r:-Math.PI/2}]),this.dash2=new ki(512,256,[{x:10.45,y:1.7,z:.28,w:.6,h:.3,r:-Math.PI/2}]),this.cab.add(this.dash.mesh,this.dash2.mesh),this.car.add(this.cab)}setCoach(t){this.n=t;for(let n in this.pax)this.pax[n].visible=!1;this.pax[t]||this.car.add(this.pax[t]=O1(t));let e=this.on==="cab";this.pax[t].visible=!e,this.shell.visible=!e,this.lady.visible=!e&&t===1,this.cab.visible=e,this.k=this.tr.dir>0?6-t:t-1,this.sim.hide=[this.tr.i*6+this.k,e||t===1?this.tr.i*2+(this.tr.dir>0?1:0):-1]}enter(t,e={}){if((this.on==="coach"||this.on==="cab")&&(this.tr&&(this.tr.ride=0),this.sim.hide=null),this.on=t,this.keys={},this.mv=0,this.yv=this.pv=0,this.car.visible=!1,this.auto=null,this.fov=62,t==="coach"||t==="cab"){this.buildCar(),this.car.visible=!0;let n=this.tr=e.train||this.tr||this.sim.trains[0];n.ride=1,n.st==="wait"&&(n.t=0,this.sim.step(.02)),t==="cab"?(this.setCoach(1),this.p.set(8.95,Re+1.42,0),this.yaw=0,this.pitch=-.07,this.fov=66):(this.setCoach(e.n||this.n||3),this.p.set(e.x??-2.6,Re+1.5,e.z??-.12),this.yaw=e.yaw??.42,this.pitch=-.05)}else if(t==="station"){let n={hall:[47,7.4,1,Math.PI,0],ticket:[43.5,7.4,-5.4,Math.PI/2+.42,.02],gate:[31,7.4,-1,Math.PI,0],south:[-2,12.9,-6.6,.32,0],north:[2,12.9,6.6,Math.PI-.32,0]}[e.at||"hall"];this.at=e.at||"hall",this.p.set(n[0],n[1],n[2]),this.yaw=n[3],this.pitch=n[4],this.fov=64}else{let n=e.stall||this.sim.T.stalls.filter(a=>Math.hypot(a.x+4,a.z+16)<90).sort((a,c)=>Math.hypot(a.x-40,a.z+10)-Math.hypot(c.x-40,c.z+10))[0]||this.T.stalls[0],s=Math.cos(n.h),r=-Math.sin(n.h);this.p.set(n.x+s*2.6+r*7,.15,n.z+r*2.6-s*7);let o=Math.atan2(-(n.z-this.p.z),n.x-this.p.x);this.yaw=o,this.pitch=-.03,this.fov=58}this.vy=this.p.y,this.since=0}leave(){let t=this.focus();return this.tr&&(this.tr.ride=0),this.sim.hide=null,this.on=null,this.car.visible=!1,this.veil=0,t}focus(){return{x:this.cam.position.x,y:this.cam.position.y,z:this.cam.position.z}}look(t,e){let n=this.fov/62*.0034;this.yaw+=t*n,this.pitch=Math.max(-1.15,Math.min(1.15,this.pitch+e*n)),this.yv=t*n,this.pv=0}floor(t,e,n){let s=Math.abs(t),r=Math.abs(e),o=this.H;if(r>7.25&&r<9.15&&s>ye[0]-.2&&s<ye[1]+.2){let a=12.9-(Math.max(ye[0],Math.min(ye[1],s))-ye[0])/(ye[1]-ye[0])*5.5;return Math.abs(a-n)<.75||n<9&&s>13.5?a:null}return n>11.5?r>5&&r<11.5&&s<o-6&&!(r>6.9&&r<9.5&&s>ye[0]+.1&&s<ye[1]+.4)?12.9:null:s>o-6||r>11.4||r>6.95&&r<9.45&&s>ye[0]&&s<ye[1]-.3?null:7.4}update(t){this.tm+=t,this.since=(this.since||0)+t;let e=this.on;if((e==="station"||this.near)&&(this.crowd(t),this.bt=(this.bt||0)-t,this.bt<0&&(this.bt=.5,this.boards())),!e)return;let n=this.keys,s=(n.w||n.arrowup?1:0)-(n.s||n.arrowdown?1:0)+this.mv,r=(n.d?1:0)-(n.a?1:0),o=(n.q||n.arrowleft?1:0)-(n.e||n.arrowright?1:0);this.yaw+=o*t*1.5,this.drag||(this.yaw+=this.yv*t*22,this.yv*=Math.exp(-t*6)),this.wh=(this.wh||0)*Math.exp(-t*5);let a=(e==="street"?4.2:e==="coach"?1.7:3.1)*t,c=Math.max(-1.6,Math.min(1.6,s+this.wh)),l=Math.cos(this.yaw),h=Math.sin(this.yaw),u=(l*c+h*r)*a,f=(-h*c+l*r)*a,p=Math.hypot(u,f)>1e-4;this.step=p?(this.step||0)+Math.hypot(u,f):0;let v=this.cam;if(e==="coach"||e==="cab"){let g=this.tr;e==="coach"&&(this.p.x+=u,this.p.z=Math.max(-.6,Math.min(.6,this.p.z+f)),this.p.x>9.1&&(this.n>1?(this.setCoach(this.n-1),this.p.x=-9,this.api.hud()):this.p.x=9.1),this.p.x<-9.1&&(this.n<6?(this.setCoach(this.n+1),this.p.x=9,this.api.hud()):this.p.x=-9.1));let m=g.s+(this.k-2.5)*19.8,d=this.sim.coach(m,g.dir>0?2.1:-2.1),y=d[2]+(g.dir<0?Math.PI:0),x=Math.cos(y),_=Math.sin(y);this.car.position.set(d[0],xs,d[1]),this.car.rotation.set(0,y,0);let b=Math.min(1,g.v/14),M=(Math.sin(this.tm*11)*.004+Math.sin(this.tm*6.3)*.005)*b,E=Math.sin(this.tm*3.1)*.008*b,k=this.p.x,S=this.p.z+E;v.position.set(d[0]+k*x+S*_,xs+this.p.y+M,d[1]-k*_+S*x),this.aim(this.yaw+y);let T=g.dir>0?this.sim.ml-m:m,z=g.dir>0?m:this.sim.ml-m,X=g.st==="wait"?1:Math.max(1-Math.max(0,T-18)/42,1-Math.max(0,z-4)/34);this.veil=Math.max(0,Math.min(1,X));let B=g.done&&g.st!=="dwell",N=g.done&&g.st!=="dwell"?g.dir>0?or[6]:or[4]:or[5],K=N[0]+g.st;if(this.next.set(K,(P,Z,Y)=>{P.fillStyle="#15171c",P.fillRect(0,0,Z,Y),P.textAlign="center",P.fillStyle="#ff9d3c",Mn(P,g.st==="dwell"?"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6":"\u09AA\u09B0\u09C7\u09B0 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8 "+N[0],Z/2,Y*.36,Z-24,48),P.fillStyle="#ffd9a0",Mn(P,g.st==="dwell"?"This is Mirpur 10":"Next: "+N[1],Z/2,Y*.78,Z-24,28,600)}),this.nx=N,e==="cab"){let P=Math.round(g.v*3.6),Z=g.done?0:Math.max(0,Math.round((this.sim.stop-g.s)*g.dir));this.dash.set(""+P,(Y,q,st)=>{Y.fillStyle="#10141d",Y.fillRect(0,0,q,st),Y.textAlign="center",Y.fillStyle="#e9fbff",Mn(Y,this.api.bn(P),q*.36,st*.45,q*.5,150),Y.fillStyle="#7fd9b3",Mn(Y,"\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE",q*.36,st*.85,q*.5,40,600);for(let ut=0;ut<12;ut++)Y.fillStyle=ut<P/6?ut>9?"#ef6a5a":"#7fd9b3":"#29303f",Y.fillRect(q*.74,st*.9-ut*17,80,12)}),this.dash2.set(N[0]+Z+g.st,(Y,q,st)=>{Y.fillStyle="#10141d",Y.fillRect(0,0,q,st),Y.textAlign="center",Y.fillStyle="#ff9d3c",Mn(Y,N[0],q/2,st*.3,q-40,72),Y.fillStyle="#e9fbff",Mn(Y,g.st==="dwell"?"\u09A6\u09B0\u099C\u09BE \u0996\u09CB\u09B2\u09BE":Z?this.api.bn(Z)+" \u09AE\u09BF":"\u099A\u09B2\u099B\u09C7",q/2,st*.72,q-40,62,600)})}}else if(e==="station"){let g=this.p,m=(y,x)=>{let _=this.floor(y,x,g.y);return _===null?!1:(g.x=y,g.z=x,g.y=_,!0)};p&&(m(g.x+u,g.z+f)||m(g.x+u,g.z)||m(g.x,g.z+f)),this.vy+=(g.y-this.vy)*(1-Math.exp(-t*12));let d=this.w(g.x,g.z);v.position.set(d[0],this.vy+1.6+Math.sin(this.step*5)*.018,d[1]),this.aim(this.yaw+this.T.st.r),this.veil=0}else{let g=this.p,m=(d,y)=>{let x=this.T.near(d,y,this.T.edges,16);return x[1]&&x[0]<(x[1].ty<=2?3.3:.5)&&!this.T.inB(d,y)&&!this.T.stalls.some(_=>Math.abs(_.x-d)<1.3&&Math.abs(_.z-y)<1.3&&Math.hypot(_.x-d,_.z-y)<1.15)};if(p){for(let[d,y]of[[g.x+u,g.z+f],[g.x+u,g.z],[g.x,g.z+f]])if(m(d,y)||!m(g.x,g.z)){g.x=d,g.z=y;break}}v.position.set(g.x,2.05+Math.sin(this.step*3.6)*.025,g.z),this.aim(this.yaw),this.veil=0}}aim(t){let e=Math.cos(this.pitch),n=this.cam.position;this.dir=this.dir||new zu,this.dir.set(Math.cos(t)*e,Math.sin(this.pitch),-Math.sin(t)*e),this.cam.up.set(0,1,0),this.cam.lookAt(n.x+this.dir.x,n.y+this.dir.y,n.z+this.dir.z)}};var fa=class{constructor(){this.on=!1,this.c=null,this.t=0,this.next={horn:1.5,bell:3,crow:6,talk:0}}start(){if(!this.c){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=this.out=e.createGain(),s=e.createDynamicsCompressor();n.gain.value=0,s.threshold.value=-20,s.ratio.value=5,n.connect(s),s.connect(e.destination);let r=e.sampleRate*4,o=this.brown=e.createBuffer(2,r,e.sampleRate);for(let g=0;g<2;g++){let m=o.getChannelData(g),d=0;for(let x=0;x<r;x++)d=(d+.02*(Math.random()*2-1))/1.02,m[x]=d*3.4;let y=4e3;for(let x=0;x<y;x++){let _=x/y;m[x]=m[x]*_+m[r-y+x]*(1-_)}}let a=this.white=e.createBuffer(1,e.sampleRate,e.sampleRate),c=a.getChannelData(0);for(let g=0;g<c.length;g++)c[g]=Math.random()*2-1;let l=e.createBuffer(2,e.sampleRate*1.6,e.sampleRate);for(let g=0;g<2;g++){let m=l.getChannelData(g);for(let d=0;d<m.length;d++)m[d]=(Math.random()*2-1)*Math.pow(1-d/m.length,3.2)*(d<900?d/900:1)}let h=this.rv=e.createConvolver();h.buffer=l;let u=e.createGain();u.gain.value=.55,h.connect(u),this.bus=e.createGain(),this.mute=e.createBiquadFilter(),this.mute.type="lowpass",this.mute.frequency.value=9e3,this.bus.connect(this.mute),this.mute.connect(n),u.connect(this.mute);let f=(g,m,d,y,x,_=this.bus)=>{let b=e.createBufferSource();b.buffer=g,b.loop=!0;let M=e.createBiquadFilter();M.type=m,M.frequency.value=d,M.Q.value=y;let E=e.createGain();return E.gain.value=x,b.connect(M),M.connect(E),E.connect(_),b.start(0,Math.random()*3),{a:M,v:E}};this.low=f(o,"lowpass",260,.4,.5),this.mid=f(o,"bandpass",720,.5,.24),this.people=f(o,"bandpass",1350,.9,.1),this.rail=f(o,"bandpass",420,.8,0,n),this.whine=e.createOscillator(),this.whine.type="triangle",this.whine.frequency.value=180,this.wg=e.createGain(),this.wg.gain.value=0,this.whine.connect(this.wg),this.wg.connect(n),this.whine.start(),this.rot=f(o,"lowpass",520,.7,0,n);let p=e.createOscillator();p.type="sawtooth",p.frequency.value=13;let v=this.rl=e.createGain();v.gain.value=0,p.connect(v),v.connect(this.rot.v.gain),p.start(),this.jet=f(o,"bandpass",640,.4,0,n)}this.c.resume(),this.on=!0,this.fade(.5,2.2)}stop(){this.on=!1,this.fade(0,.4),setTimeout(()=>{!this.on&&this.c&&this.c.suspend()},600)}fade(t,e){if(!this.c)return;let n=this.out.gain,s=this.c.currentTime;n.cancelScheduledValues(s),n.setValueAtTime(n.value,s),n.linearRampToValueAtTime(t,s+e)}tone(t,e){let n=this.c,s=n.currentTime+(e.at||0),r=n.createGain(),o=n.createStereoPanner?n.createStereoPanner():null,a=n.createBiquadFilter();a.type="lowpass",a.frequency.value=e.lp||2400,r.gain.setValueAtTime(0,s),r.gain.linearRampToValueAtTime(e.g,s+(e.a||.015)),r.gain.setValueAtTime(e.g,s+e.d-(e.r||.05)),r.gain.exponentialRampToValueAtTime(4e-4,s+e.d);for(let c of t){let l=n.createOscillator();l.type=e.type||"square",l.frequency.setValueAtTime(c,s),e.to&&l.frequency.linearRampToValueAtTime(c*e.to,s+e.d);let h=n.createGain();h.gain.value=1/t.length,l.connect(h),h.connect(a),l.start(s),l.stop(s+e.d+.05)}a.connect(r),o?(o.pan.value=e.pan??Math.random()*1.5-.75,r.connect(o),o.connect(e.dry?this.out:this.bus),o.connect(this.rv)):(r.connect(this.bus),r.connect(this.rv))}horn(t){let e=Math.random(),n=.012+t*.022,s=Math.random()*1.6-.8,r=1+(Math.random()-.5)*.08;if(e<.38)for(let o=0,a=1+(Math.random()*3|0);o<a;o++)this.tone([402*r,508*r],{g:n,d:.13+Math.random()*.12,at:o*.24,pan:s,lp:1900,type:"sawtooth"});else if(e<.7)for(let o=0,a=2+(Math.random()*2|0);o<a;o++)this.tone([620*r],{g:n*.8,d:.1,at:o*.17,pan:s,lp:1700});else if(e<.9)this.tone([233*r,294*r],{g:n*1.25,d:.55+Math.random()*.5,pan:s,lp:1100,type:"sawtooth",a:.04,r:.12});else for(let o=0;o<4;o++)this.tone([[470,590][o%2]*r],{g:n*.7,d:.2,at:o*.2,pan:s,lp:1500})}bell(t){let e=Math.random()*1.6-.8,n=.008+t*.02,s=2300+Math.random()*500;for(let r=0;r<4+(Math.random()*4|0);r++)this.tone([s,s*2.76],{type:"sine",g:n*(1-r*.08),d:.34,a:.002,r:.32,at:r*.085,pan:e,lp:9e3})}crow(){let t=Math.random()*1.8-.9,e=1+(Math.random()*3|0);for(let n=0;n<e;n++)this.tone([690,731,1385],{type:"sawtooth",g:.012,d:.26,a:.03,r:.12,to:.8,at:n*.42,pan:t,lp:2100})}cricket(){let t=Math.random()*1.8-.9;for(let e=0;e<5;e++)this.tone([4350+Math.random()*120],{type:"sine",g:.0045,d:.045,a:.008,r:.025,at:e*.062,pan:t,lp:9e3})}chime(){this.on&&[659,523,587,392].forEach((t,e)=>this.tone([t,t*2.01],{type:"sine",g:.05,d:.9,a:.006,r:.8,at:e*.32,pan:0,dry:1,lp:5e3}))}update(t,e){if(!this.on||!this.c)return;let n=this.c.currentTime,s=(c,l,h=.35)=>c.setTargetAtTime(l,n,h),r=e.near,o=e.night;s(this.mute.frequency,e.inside==="car"?520:e.inside==="hall"?1800:9e3);let a=e.inside==="car"?.55:1;s(this.low.v.gain,(.26+r*.34)*(1-o*.35)*a),s(this.mid.v.gain,(.05+r*.2)*(1-o*.45)*a),s(this.people.v.gain,(.015+r*.12+(e.inside==="hall"?.22:0))*(1-o*.5)),s(this.rail.v.gain,Math.min(.6,e.rail*.55)),s(this.wg.gain,e.inside==="car"?.006+e.v*.0012:e.rail*.006),s(this.whine.frequency,110+e.v*23,.15),s(this.rail.a.frequency,260+e.v*34),s(this.rot.v.gain,e.heli*.42),s(this.rl.gain,e.heli*.4),s(this.jet.v.gain,e.jet*.55);for(let c in this.next)this.next[c]-=t;this.next.horn<0&&(this.horn(r),this.next.horn=(1.2+Math.random()*6.5)*(1+o*1.6)*(1.5-r*.6)),this.next.bell<0&&(this.bell(r),this.next.bell=4+Math.random()*9+o*9),this.next.crow<0&&(o>.5?this.cricket():this.crow(),this.next.crow=o>.5?.7+Math.random()*1.6:7+Math.random()*15)}};_e.enabled=!1;var le=i=>document.querySelector(i),wi=i=>[...document.querySelectorAll(i)],We=document.documentElement,da=matchMedia("(pointer:coarse)").matches,pa=Math.min(innerWidth,innerHeight)<620,Hi=da||pa,hi=matchMedia("(prefers-reduced-motion:reduce)").matches,ol=(i,t)=>{try{return localStorage.getItem(i)||t}catch{return t}},rl=(i,t)=>{try{localStorage.setItem(i,t)}catch{}},Vr=ol("town-lang","bn"),Mt=(i,t)=>Vr==="bn"?i:t,Je=i=>Vr==="bn"?Un(i):String(i),Vi=le("#stage"),En=le("#c"),ma=le("#load"),F1=23.80695,B1=90.36865,Hr=i=>{try{/fardinraafi\.com$/.test(location.hostname)&&navigator.sendBeacon&&navigator.sendBeacon("/api/track",new Blob([JSON.stringify({e:i})],{type:"application/json"}))}catch{}},Gr=null;try{Gr=En.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"})}catch{}Gr?k1().catch(i=>{console.error(i),We.classList.add("no3d"),ma.remove()}):(We.classList.add("no3d"),ma.remove());async function k1(){let i=document.fonts?Promise.race([Promise.all(['700 40px "Hind Siliguri"','600 40px "Hind Siliguri"'].map(L=>document.fonts.load(L,"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6 Mirpur"))),new Promise(L=>setTimeout(L,4e3))]):0,t=await(await fetch(En.dataset.src)).json();await i,await new Promise(L=>setTimeout(L,30));let e=new wr({canvas:En,context:Gr,antialias:!1});e.outputColorSpace=$n,e.info.autoReset=!0,e.shadowMap.enabled=!0,e.shadowMap.type=Vo,e.shadowMap.autoUpdate=!1;let n=new ss,s=new _n(32,1,2,4e3),r=new $t("#f3ecdc"),o=new $t("#0f1329");n.background=r.clone();let a=new ko("#ffffff",Math.PI);a.position.set(-420,620,380),a.target.position.set(-70,0,-35),a.castShadow=!0;let c=a.shadow.camera;c.left=-760,c.right=760,c.top=620,c.bottom=-620,c.near=50,c.far=1700,a.shadow.mapSize.set(Hi?2048:4096,Hi?2048:4096),a.shadow.bias=-6e-4,a.shadow.normalBias=.9,n.add(a,a.target);let l=Du(n,t,Hi),h=new oa(n,l,t,Hi),u=new $o(e,0),f=Hi;{let L=Gr.getExtension("WEBGL_debug_renderer_info"),U=L?String(Gr.getParameter(L.UNMASKED_RENDERER_WEBGL)):"";Hi||(f=!/nvidia|geforce|rtx|radeon rx|apple m|apple gpu|arc\(tm\)|arc a/i.test(U))}u.aa(f?0:4),u.aoOK=!matchMedia("(pointer: coarse)").matches;{let L=new Ks(e),U=new ss;U.add(new ve(new Fo(50,32,24),new Ne({side:an,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;void main(){vec3 d=normalize(p);vec3 c=mix(mix(vec3(.62,.55,.47),vec3(.40,.37,.36),clamp(-d.y*1.4,0.,1.)),mix(vec3(.96,.93,.85),vec3(.36,.60,.90),pow(clamp(d.y,0.,1.),.55)),smoothstep(-.05,.05,d.y));c+=vec3(1.,.86,.6)*2.5*smoothstep(.93,1.,dot(d,normalize(vec3(-350.,620.,415.))));gl_FragColor=vec4(c,1.);}"}))),n.environment=L.fromScene(U,.02).texture,L.dispose()}let p=!0,v=L=>{p=L,u.bloom=L,we.uHQ.value=L?1:0,a.shadow.radius=L?2.4:1,a.shadow.bias=L?-.0016:-6e-4,a.shadow.normalBias=L?1.6:.9,e.shadowMap.needsUpdate=!0;let U=le("#b-hq");U&&(U.setAttribute("aria-pressed",L),U.dataset.q=L?"HD":"SD"),K=1};{let L=new ve(new ri(1900,1850).rotateX(-Math.PI/2),new Ne({transparent:!0,depthWrite:!1,uniforms:{uN:we.uN},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float uN;void main(){vec2 q=max(abs(v)-vec2(.60,.58),0.);float d=1.-smoothstep(0.,.17,length(q));gl_FragColor=vec4(mix(vec3(.52,.46,.42),vec3(.03,.04,.10),uN),d*.36);}",blending:Rr,blendSrc:ts,blendDst:es,blendSrcAlpha:Cr,blendDstAlpha:Qs}));L.position.set(-55,-27.5,-18),L.renderOrder=-20,n.add(L)}let g=new Yo(s,En);Object.assign(g,{enableDamping:!0,dampingFactor:.08,minDistance:16,maxDistance:2300,maxPolarAngle:1.47,minPolarAngle:.05,zoomSpeed:1.1,rotateSpeed:.55,panSpeed:.9,screenSpacePanning:!1,zoomToCursor:!1}),g.mouseButtons={LEFT:Jn.ROTATE,MIDDLE:Jn.DOLLY,RIGHT:Jn.PAN},g.touches={ONE:ai.ROTATE,TWO:ai.DOLLY_PAN};let m=0,d=0,y=0;Vi.addEventListener("wheel",L=>{if(L.target!==En)return;L.preventDefault(),L.stopPropagation();let U=Math.max(-160,Math.min(160,L.deltaY*(L.deltaMode?32:1)));if(B.on){B.wh=Math.max(-2.2,Math.min(2.2,(B.wh||0)-U*.012));return}q&&!q.b.live&&(q=null,g.enabled=!0);let lt=Vi.getBoundingClientRect();d=L.clientX-lt.left,y=L.clientY-lt.top,m=Math.max(-1.4,Math.min(1.4,m+U*.0017)),We.classList.add("used")},{capture:!0,passive:!1});let x=1,_=1,b=1,M=Math.min(devicePixelRatio||1,Hi?1.75:2),E=(L,U,lt,St,kt,ct)=>{let Pt=St*Math.PI/180,Nt=kt*Math.PI/180;return{t:new W(L,U,lt),p:new W(L+Math.sin(Pt)*Math.cos(Nt)*ct,U+Math.sin(Nt)*ct,lt+Math.cos(Pt)*Math.cos(Nt)*ct)}},k=()=>Math.max(1,1.28/(x/_)),S=()=>E(x/_<.8?-14:-34,0,x/_<.8?-30:-46,30,x/_<.8?44:35,430*(x/_<.8?1.35:Math.max(1,1.6/(x/_)))),T=()=>E(x/_>1.3?-118:-70,0,x/_<.8?-60:34,24,x/_<.8?46:39,1760*(x/_<.8?Math.min(1.16,k()):k())),z=()=>{let L=Vi.getBoundingClientRect();x=Math.max(1,L.width),_=Math.max(1,Vi.clientHeight),s.aspect=x/_,s.updateProjectionMatrix(),e.setPixelRatio(b),e.setSize(x,_,!1),u.size(Math.round(x*b),Math.round(_*b),b),K=1},X=()=>{try{let L=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZone:"Asia/Dhaka"}).format(new Date).split(":");return[+L[0],+L[1]]}catch{return[10,10]}},B=new ha(n,l,h,t,s,{lite:Hi,bn:Un,dhaka:X,hud:()=>at()}),N=new fa,K=1;b=M,z(),v(p);{let L=le("#b-hq");L&&(L.onclick=()=>v(!p))}addEventListener("resize",z);let P=T();s.position.copy(P.p),g.target.copy(P.t),g.update();let Z=!0,Y=0,q=null,st=(L,U=1500,lt)=>{q={a:{t:g.target.clone(),p:s.position.clone()},b:L,k:0,ms:hi?1:U,cb:lt},g.enabled=!1},ut=L=>L<.5?4*L*L*L:1-Math.pow(-2*L+2,3)/2,ft=()=>{try{return+new Intl.DateTimeFormat("en-GB",{hour:"numeric",hourCycle:"h23",timeZone:"Asia/Dhaka"}).format(new Date)}catch{return 12}},J=0,gt=0,wt=(L,U)=>{gt=L?1:0,U&&(J=gt),We.classList.toggle("night",!!L),le("#b-day").setAttribute("aria-pressed",!!L),K=1};wt(0,1);let Lt=le("#live"),It="",Wt=()=>{let L=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Dhaka"}).format(new Date),[U]=h.nextTrain(),lt=U<=0?Mt("\u099F\u09CD\u09B0\u09C7\u09A8 \u098F\u0996\u09A8 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7","train at the platform"):Mt(`\u09AA\u09B0\u09C7\u09B0 \u09AE\u09C7\u099F\u09CD\u09B0\u09CB ${Un(Math.round(U))} \u09B8\u09C7\u0995\u09C7\u09A8\u09CD\u09A1\u09C7`,`next metro in ${Math.round(U)} s`);Lt.textContent=Mt(`\u09A2\u09BE\u0995\u09BE\u09AF\u09BC \u098F\u0996\u09A8 ${Un(L)}, \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09AF\u09BC ${Un(h.V.length)}\u099F\u09BF \u0997\u09BE\u09A1\u09BC\u09BF \u0993 ${Un(h.P.length)} \u099C\u09A8 \u09AE\u09BE\u09A8\u09C1\u09B7, ${lt}`,`${L} in Dhaka, ${h.V.length} vehicles and ${h.P.length} people out, ${lt}`)};setInterval(()=>{se&&Wt()},1e3);let Zt=le("#marks"),Vt=Vn.map(L=>{let U=document.createElement("button");return U.className="mk",U.type="button",U.innerHTML=`<i>${Un(L.n)}</i><span></span>`,U.onclick=()=>et(L.id),Zt.append(U),{l:L,b:U,v:new W(L.x,L.h,L.z)}}),he=()=>Vt.forEach(L=>{L.b.lastChild.textContent=Mt(...L.l.t),L.b.setAttribute("aria-label",L.l.t.join(", "))}),nt=new W,Et=null,Dt=!1,ee=le("#card"),Ut=new Set(JSON.parse(ol("town-dogs","[]")||"[]")),Se=new W,Jt=(L,U)=>{let lt=l.near(L,U,l.edges.filter(St=>St.n>=0),30);return lt[1]&&lt[0]<6?l.names[lt[1].n]:null},D=(L,U)=>{let lt=null,St=1e9;for(let kt of Vn){let ct=Math.hypot(kt.x-L,kt.z-U);ct<St&&(St=ct,lt=kt)}return[lt,St]},A=(L,U)=>`<div><dt>${L}</dt><dd>${U}</dd></div>`,rt=0,bt="";function vt(L){if(!Et)return;let U=Et,lt,St="",kt=[],ct="",Pt="",Nt="",Ft=Jt(U.x,U.z),[Kt,te]=D(U.x,U.z),Fe=Ft?Mt(Ft[0]||Ft[1],Ft[1]):Mt(Kt.t[0]+"\u09B0 \u0995\u09BE\u099B\u09C7","near "+Kt.t[1]);if(U.kind==="v"){let De=li[U.k];lt=Mt(De[0],De[1]),ct=`<p class="plate" style="background:${U.plate[2]};color:${U.plate[3]}"><span>${U.plate[0]}</span><b>${U.plate[1]}</b></p>`;let dn=Math.round(U.v*3.6);kt=[[Mt("\u0997\u09A4\u09BF","Speed"),`<b id="spd">${Je(dn)}</b> ${Mt("\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE","km/h")}`],[Mt("\u098F\u0996\u09A8 \u0986\u099B\u09C7","Now on"),Fe],[Mt("\u09AF\u09BE\u099A\u09CD\u099B\u09C7","Heading for"),U.to?Mt(U.to[1],U.to[2]):U.dst>=0&&l.names[U.dst]?Mt(l.names[U.dst][0]||l.names[U.dst][1],l.names[U.dst][1]):Mt("\u09AA\u09BE\u09B6\u09C7\u09B0 \u0997\u09B2\u09BF","a side lane")],[Mt("\u09AF\u09BE\u09A4\u09CD\u09B0\u09C0","On board"),Je(U.pax)],[Mt("\u099A\u09B2\u09C7\u099B\u09C7","Travelled"),yt(U.trip)]],St=dn<1?Mt("\u099C\u09CD\u09AF\u09BE\u09AE\u09C7 \u09A6\u09BE\u0981\u09A1\u09BC\u09BF\u09AF\u09BC\u09C7","stuck in traffic"):Mt("\u099A\u09B2\u099B\u09C7","moving")}else if(U.kind==="p")lt=Mt("\u09AA\u09A5\u099A\u09BE\u09B0\u09C0","Passer-by"),St=Mt(...U.act),kt=[[Mt("\u098F\u0996\u09A8 \u0986\u099B\u09C7\u09A8","Now on"),Fe],[Mt("\u09B9\u09C7\u0981\u099F\u09C7\u099B\u09C7\u09A8","Walked"),yt(U.trip)]];else if(U.kind==="d")lt=Mt(U.n[0],U.n[1]),St=Mt(...U.acts[U.st]),kt=[[Mt("\u098F\u09B2\u09BE\u0995\u09BE","Patch"),Mt(Kt.t[0],Kt.t[1])],[Mt("\u0998\u09C1\u09B0\u09C7\u099B\u09C7","Wandered"),yt(U.trip)],[Mt("\u0995\u09C1\u0995\u09C1\u09B0 \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8","Dogs found"),`${Je(Ut.size)} / ${Je(9)}`]],Ut.size===9&&(St=Mt("\u09B8\u09AC\u09BE\u0987\u0995\u09C7 \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8! \u09AA\u09BE\u09A1\u09BC\u09BE\u09B0 \u0995\u09C1\u0995\u09C1\u09B0\u09C7\u09B0\u09BE \u0986\u09AA\u09A8\u09BE\u0995\u09C7 \u099A\u09BF\u09A8\u09C7 \u09AB\u09C7\u09B2\u09C7\u099B\u09C7\u0964","You found all nine. The whole para knows you now."));else if(U.kind==="s"){let De=U.q,dn=t.kinds[De[2]];lt=Mt(De[3]||De[4],De[4]||De[3]),St=De[3]&&De[4]?Mt(De[4],De[3]):"",kt=[[Mt("\u09A7\u09B0\u09A8","Type"),Mt(dn[0],dn[1])],[Mt("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Road"),Fe]],Pt=Mt("\u09A8\u09BE\u09AE\u099F\u09BE \u0993\u09AA\u09C7\u09A8\u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u099F\u09AE\u09CD\u09AF\u09BE\u09AA \u09A5\u09C7\u0995\u09C7 \u09A8\u09C7\u0993\u09AF\u09BC\u09BE\u0964 \u09A6\u09CB\u0995\u09BE\u09A8 \u09AC\u09A6\u09B2\u09C7 \u0997\u09BF\u09AF\u09BC\u09C7 \u09A5\u09BE\u0995\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964","The name comes from OpenStreetMap. The shop may have changed since.")}else if(U.kind==="h")lt=Mt(U.n[0],U.n[1]),St=Mt(U.n[2],U.n[3]),kt=[[Mt("\u09AB\u09C1\u099F\u09AA\u09BE\u09A4","Footpath"),Fe]],Pt=Mt("\u09A6\u09CB\u0995\u09BE\u09A8\u0997\u09C1\u09B2\u09CB \u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6-\u098F\u09B0 \u09AB\u09C1\u099F\u09AA\u09BE\u09A4\u09C7\u09B0 \u09AE\u09A4\u09CB \u0995\u09B0\u09C7 \u09B8\u09BE\u099C\u09BE\u09A8\u09CB, \u0995\u09CB\u09A8\u09CB \u09A8\u09BF\u09B0\u09CD\u09A6\u09BF\u09B7\u09CD\u099F \u09A6\u09CB\u0995\u09BE\u09A8 \u09A8\u09AF\u09BC\u0964","Set out the way the Mirpur 10 footpath looks, not a particular stall.");else if(U.kind==="a"){lt=Mt(...U.op),St=U.st==="fly"?Mt(...U.job):Mt("\u09A8\u09C7\u09AE\u09C7 \u0997\u09C7\u099B\u09C7","landed");let De=[["\u09AA\u09C2\u09B0\u09CD\u09AC","east"],["\u0989\u09A4\u09CD\u09A4\u09B0-\u09AA\u09C2\u09B0\u09CD\u09AC","north-east"],["\u0989\u09A4\u09CD\u09A4\u09B0","north"],["\u0989\u09A4\u09CD\u09A4\u09B0-\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","north-west"],["\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","west"],["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3-\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","south-west"],["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3","south"],["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3-\u09AA\u09C2\u09B0\u09CD\u09AC","south-east"]][(Math.round(U.h/.7854)%8+8)%8];ct=`<p class="plate" style="background:${U.col};color:#fff"><span>${Mt("\u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09C7\u09B6\u09A8","Registration")} *</span><b>${U.reg}</b></p>`,kt=[[Mt("\u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),`${Je(Math.round(U.y))} ${Mt("\u09AE\u09BF","m")}`],[Mt("\u0997\u09A4\u09BF","Speed"),`${Je(Math.round(U.v*3.6))} ${Mt("\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE","km/h")}`],[Mt("\u09AF\u09BE\u099A\u09CD\u099B\u09C7","Heading"),Mt(...De)],...U.crew.map(dn=>[Mt(dn[0],dn[1]),`${Mt(dn[2],dn[3])}<small>${Mt("\u09AC\u09CD\u09AF\u09BE\u099C","Badge")} ${Vr==="bn"?dn[4]:dn[4].replace(/[০-৯]/g,Fu=>"\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF".indexOf(Fu))}</small>`])],Pt=Mt("* \u0995\u09BE\u09B2\u09CD\u09AA\u09A8\u09BF\u0995\u0964 \u09A8\u09BE\u09AE, \u09AC\u09CD\u09AF\u09BE\u099C \u0986\u09B0 \u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09C7\u09B6\u09A8 \u09A8\u09AE\u09CD\u09AC\u09B0 \u09AC\u09BE\u09A8\u09BE\u09A8\u09CB, \u09AC\u09BE\u09B8\u09CD\u09A4\u09AC\u09C7\u09B0 \u0995\u09BE\u09B0\u0993 \u09A8\u09AF\u09BC\u0964","* Fictional (kalponik). Names, badges and registration are made up and belong to no real person or aircraft.")}else lt=Mt("\u09AE\u09C7\u099F\u09CD\u09B0\u09CB\u09B0\u09C7\u09B2, \u098F\u09AE\u0986\u09B0\u099F\u09BF \u09B2\u09BE\u0987\u09A8 \u09EC","Metro, MRT Line 6"),St=U.st==="dwell"?Mt("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7 \u09A6\u09BE\u0981\u09A1\u09BC\u09BF\u09AF\u09BC\u09C7","stopped at Mirpur 10"):Mt("\u099A\u09B2\u099B\u09C7","moving"),kt=[[Mt("\u0997\u09A4\u09BF","Speed"),`<b>${Je(Math.round(U.v*3.6))}</b> ${Mt("\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE","km/h")}`],[Mt("\u09AF\u09BE\u099A\u09CD\u099B\u09C7","Heading for"),U.dir>0?Mt("\u0995\u09BE\u099C\u09C0\u09AA\u09BE\u09A1\u09BC\u09BE","Kazipara"):Mt("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E7","Mirpur 11")],[Mt("\u09AF\u09BE\u09A4\u09CD\u09B0\u09C0","On board"),Je(U.pax)]],Nt=`<div class="bogie"><p>${Mt("\u0995\u09CB\u09A8 \u0995\u09CB\u099A\u09C7 \u0989\u09A0\u09AC\u09C7\u09A8?","Which coach?")}</p><button type="button" data-cab>${Mt("\u099A\u09BE\u09B2\u0995","Driver")}</button>${[1,2,3,4,5,6].map(De=>`<button type="button" data-n="${De}"${De===1?' class="w"':""}>${Je(De)}</button>`).join("")}</div>`;let qe=`${ct}<h2>${lt}</h2><p class="st">${St}</p><dl>${kt.map(De=>A(...De)).join("")}</dl>${Nt}${Pt?`<p class="note">${Pt}</p>`:""}`,Fn=U.kind==="t"?qe.replace(/<b>.*?<\/b>/,""):qe;if(U.kind!=="t"||bt!==Fn)le("#card-b").innerHTML=qe,bt=Fn;else{let De=le("#card-b dd b"),dn=qe.match(/<dd><b>(.*?)<\/b>/);De&&dn&&(De.textContent=dn[1])}le("#c-follow").hidden=U.kind==="s"||U.kind==="h"||B.on,le("#c-follow").textContent=Dt?Mt("\u099B\u09C7\u09A1\u09BC\u09C7 \u09A6\u09BF\u09A8","Stop following"):Mt("\u09AA\u09BF\u099B\u09C1 \u09A8\u09BF\u09A8","Follow"),le("#c-next").textContent=Mt("\u09AA\u09B0\u09C7\u09B0\u099F\u09BF","Next")}let yt=L=>L<1e3?`${Je(Math.round(L))} ${Mt("\u09AE\u09BF","m")}`:`${Je((L/1e3).toFixed(1))} ${Mt("\u0995\u09BF\u09AE\u09BF","km")}`;le("#card-b").addEventListener("click",L=>{let U=L.target.closest("button");if(!U||!Et)return;let lt=Et;U.dataset.n?V("coach",{train:lt,n:+U.dataset.n}):V("cab",{train:lt})});function Ct(L,U=!0){if(pe&&ot(!0),j(!1),bt="",Et=L,ee.hidden=!L,We.classList.toggle("carded",!!L),!L){Dt=!1;return}if(L.kind==="d"&&!Ut.has(L.id)&&(Ut.add(L.id),rl("town-dogs",JSON.stringify([...Ut])),R()),L.kind==="s"||L.kind==="h"){if(Dt=!1,!B.on){let lt=L.kind==="s"?[L.nx,L.nz]:[Math.cos(L.h),-Math.sin(L.h)],St=L.kind==="s"?L.y:1.2,kt=L.kind==="s"?17:10,ct=L.kind==="s"?.32:.5;st({t:new W(L.x,St,L.z),p:new W(L.x+(lt[0]+lt[1]*ct)*kt,St+kt*.34,L.z+(lt[1]-lt[0]*ct)*kt)},1300)}}else At(U&&!B.on);vt()}function At(L){if(Dt=L&&!!Et,Dt){let U=Et,lt=(U.y||0)+1.4,St=U.kind==="a"?U.ty==="heli"?52:120:U.kind==="t"?95:U.kind==="v"?U.k==="bus"||U.k==="truck"?42:26:U.kind==="d"?14:18;x/_<.8&&(U.kind==="a"||U.kind==="t")&&(St*=1.55),Z=!0;let kt=U.kind==="a"?U.h+2.3:U.kind==="t"?U.h+2.5:U.h+Math.PI+.42,ct=new W(Math.cos(kt),0,-Math.sin(kt)),Pt=U.kind==="a"?.36:U.kind==="t"?.42:.52,Nt={t:new W(U.x,lt,U.z),p:new W(U.x+ct.x*Math.cos(Pt)*St,lt+Math.sin(Pt)*St,U.z+ct.z*Math.cos(Pt)*St)};Nt.live=U,st(Nt,1300)}vt()}le("#c-follow").onclick=()=>At(!Dt),le("#c-close").onclick=()=>Ct(null),le("#c-next").onclick=Ot;function Ot(){if(!Et)return Ct(h.V.find(St=>St.k==="rick"&&St.v>1)||h.V[0]);let L=Et.kind==="v"?h.V:Et.kind==="p"?h.P:Et.kind==="d"?h.dogs:Et.kind==="s"?l.shops:Et.kind==="h"?l.stalls:Et.kind==="a"?h.air.filter(St=>St.st==="fly"||St===Et):h.trains.filter(St=>St.st!=="wait");if(!L.length)return;let U=L.indexOf(Et),lt=Et.kind==="v"?Et.k:0;for(let St=1;St<=L.length;St++){let kt=L[(U+St)%L.length];if(!lt||kt.k===lt){Ct(kt);return}}}let R=()=>{le("#b-dog b").textContent=`${Je(Ut.size)}/${Je(9)}`,le("#b-dog").setAttribute("aria-label",Mt(`\u09AA\u09A5\u09C7\u09B0 \u0995\u09C1\u0995\u09C1\u09B0 \u0996\u09C1\u0981\u099C\u09C1\u09A8, \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8 ${Ut.size} / \u09EF`,`Find the street dogs, ${Ut.size} of 9 found`))};le("#b-dog").onclick=()=>{let L=h.dogs.filter(U=>!Ut.has(U.id));Ct((L.length?L:h.dogs)[Math.random()*(L.length||9)|0])};let F=le("#veil"),O=le("#ride"),$=0,w=L=>{j(!1),F.classList.add("on"),clearTimeout($),$=setTimeout(()=>{L(),$=setTimeout(()=>F.classList.remove("on"),140)},hi?30:280)};function V(L,U={}){w(()=>{Ct(null),pe&&ot(!0),q=null,Dt=!1,g.enabled=!1,B.enter(L,U),We.classList.add("inside"),We.dataset.in=L,xe.hidden=!0,at(),history.replaceState(null,"","#"+{coach:"coach",cab:"driver",station:"station",street:"footpath"}[L])}),Hr("tool:town-"+L)}function G(){w(()=>{let L=B.on,U=B.tr,lt=B.leave();We.classList.remove("inside"),delete We.dataset.in,Ct(null),s.up.set(0,1,0),g.enabled=!0;let St=L==="coach"||L==="cab"?E(U.x,13,U.z,58,26,150):L==="station"?E(l.st.cx,6,l.st.cz,58,28,190):E(lt.x,0,lt.z,28,40,120);g.target.copy(St.t),s.position.copy(St.p),Z=!0,history.replaceState(null,"",location.pathname),at()})}let H=null,Q=(L,U,lt,St,kt="")=>`<button type="button" data-k="${L}"${St!==void 0?` aria-pressed="${!!St}"`:""}${kt?` class="${kt}"`:""}>${Mt(U,lt)}</button>`;function at(){let L=B.on;if(!L){O.hidden=!0;return}O.hidden=!1;let U="";L==="coach"||L==="cab"?U=`<span class="g"><em>${Mt("\u0995\u09CB\u099A","Coach")}</em>${Q("cab","\u099A\u09BE\u09B2\u0995","Driver",L==="cab")}${[1,2,3,4,5,6].map(lt=>`<button type="button" data-n="${lt}" aria-pressed="${L==="coach"&&B.n===lt}" aria-label="${Mt("\u0995\u09CB\u099A","Coach")} ${Je(lt)}">${Je(lt)}</button>`).join("")}</span><span class="g">${L==="coach"?Q("l","\u09AC\u09BE\u0981 \u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Left window")+Q("r","\u09A1\u09BE\u09A8 \u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Right window"):""}${Q("off","\u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7 \u09A8\u09BE\u09AE\u09C1\u09A8","Get off here",void 0,"dw")}</span>`:L==="station"?U=`<span class="g">${Q("hall","\u099F\u09BF\u0995\u09BF\u099F \u0998\u09B0","Ticket hall",B.at==="hall")}${Q("ticket","\u099F\u09BF\u0995\u09BF\u099F \u09AE\u09C7\u09B6\u09BF\u09A8","Ticket machines",B.at==="ticket")}${Q("south","\u09AE\u09A4\u09BF\u099D\u09BF\u09B2\u09C7\u09B0 \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE","Motijheel platform",B.at==="south")}${Q("north","\u0989\u09A4\u09CD\u09A4\u09B0\u09BE\u09B0 \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE","Uttara platform",B.at==="north")}</span><span class="g">${Q("board",H?"\u099F\u09CD\u09B0\u09C7\u09A8 \u098F\u09B2\u09C7\u0987 \u0989\u09A0\u09AC\u09C7\u09A8":"\u099F\u09CD\u09B0\u09C7\u09A8\u09C7 \u0989\u09A0\u09C1\u09A8",H?"Boarding when it stops":"Board the train",!!H)}</span>`:U=`<span class="g">${Q("stall","\u09AA\u09B0\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","Next stall")}${Q("st","\u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7 \u09A2\u09C1\u0995\u09C1\u09A8","Into the station")}</span>`,O.innerHTML=U+Q("x","\u09AE\u09BE\u09A8\u099A\u09BF\u09A4\u09CD\u09B0\u09C7 \u09AB\u09BF\u09B0\u09C1\u09A8","Back to the map",void 0,"out"),le("#say").dataset.k=""}O.addEventListener("click",L=>{let U=L.target.closest("button");if(!U)return;let lt=U.dataset.k;if(Xt(),U.dataset.n)return w(()=>{B.enter("coach",{train:B.tr,n:+U.dataset.n}),at()});if(lt==="cab")return V("cab",{train:B.tr});if(lt==="l"||lt==="r"){let St=Math.PI/2*(lt==="l"?1:-1);return w(()=>{B.p.set(.3,B.p.y,lt==="l"?.35:-.35),B.yaw=St,B.pitch=-.06})}if(lt==="off")return V("station",{at:B.tr.dir>0?"south":"north"});if(lt==="x")return H=null,G();if(lt==="st")return V("station");if(lt==="stall"){let St=l.stalls.filter(ct=>Math.hypot(ct.x+4,ct.z+16)<230),kt=St.indexOf(B.stall);return B.stall=St[(kt+1+(Math.random()*6|0))%St.length],w(()=>B.enter("street",{stall:B.stall}))}if(lt==="board"){let St=B.p.y>11.5?B.p.z<0?1:-1:h.eta(1)<h.eta(-1)?1:-1;if(H=H?null:{dir:St},H){let kt=h.trains[St>0?0:1];if(kt.st==="wait"&&(kt.t=Math.min(kt.t,.1)),B.p.y<11.5)return w(()=>{B.enter("station",{at:St>0?"south":"north"}),at()})}return at()}w(()=>{B.enter("station",{at:lt}),at()})});let mt="";function xt(){let L=B.on,U=le("#say"),lt="";if(L==="coach"||L==="cab"){let St=B.tr,kt=St.st+St.done;We.classList.toggle("dwell",St.st==="dwell"),kt!==mt&&(St.st==="dwell"&&N.chime(),mt=kt);let ct=St.dir>0?["\u09AE\u09A4\u09BF\u099D\u09BF\u09B2","Motijheel"]:["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0","Uttara North"],Pt=B.nx||or[5];lt=B.veil>.7?Mt("\u09AE\u09CD\u09AF\u09BE\u09AA \u098F\u0996\u09BE\u09A8\u09C7\u0987 \u09B6\u09C7\u09B7\u0964 \u099F\u09CD\u09B0\u09C7\u09A8 \u0986\u09AC\u09BE\u09B0 \u0998\u09C1\u09B0\u09C7 \u0986\u09B8\u099B\u09C7\u0964","The map ends here. The train is coming round again."):St.st==="dwell"?Mt("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6\u0964 \u09A6\u09B0\u099C\u09BE \u09AC\u09BE\u0981 \u09A6\u09BF\u0995\u09C7 \u0996\u09C1\u09B2\u09C7\u099B\u09C7\u0964","Mirpur 10. Doors are open on the left."):Mt(`\u09AA\u09B0\u09C7\u09B0 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8 ${Pt[0]}, ${Un(Math.round(St.v*3.6))} \u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE`,`Next station ${Pt[1]}, ${Math.round(St.v*3.6)} km/h`),L==="coach"&&B.n===1&&(lt+=Mt(" \xB7 \u09AE\u09B9\u09BF\u09B2\u09BE \u0995\u09CB\u099A"," \xB7 women's coach"))}else if(L==="station"){let St=h.eta(1),kt=h.eta(-1),ct=Pt=>Pt<=0?Mt("\u098F\u0996\u09A8 \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE\u09C7","at the platform"):Mt(`${Un(Math.round(Pt))} \u09B8\u09C7\u0995\u09C7\u09A8\u09CD\u09A1\u09C7`,`in ${Math.round(Pt)} s`);if(lt=Mt(`\u09AE\u09A4\u09BF\u099D\u09BF\u09B2\u09C7\u09B0 \u099F\u09CD\u09B0\u09C7\u09A8 ${ct(St)}, \u0989\u09A4\u09CD\u09A4\u09B0\u09BE\u09B0 \u099F\u09CD\u09B0\u09C7\u09A8 ${ct(kt)}`,`Motijheel train ${ct(St)}, Uttara train ${ct(kt)}`),H&&h.trains[H.dir>0?0:1].st==="dwell"){let Pt=h.trains[H.dir>0?0:1];H=null,V("coach",{train:Pt,n:3})}}else lt=Mt("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6-\u098F\u09B0 \u09AB\u09C1\u099F\u09AA\u09BE\u09A4\u0964 \u09A6\u09CB\u0995\u09BE\u09A8\u09C7 \u0995\u09CD\u09B2\u09BF\u0995 \u0995\u09B0\u09B2\u09C7 \u09A8\u09BE\u09AE \u09A6\u09C7\u0996\u09BE \u09AF\u09BE\u09AC\u09C7\u0964","The Mirpur 10 footpath. Click a shop to see its name.");B.since<6&&L!=="cab"&&(lt=da?Mt("\u0986\u0999\u09C1\u09B2 \u099F\u09C7\u09A8\u09C7 \u099A\u09BE\u09B0\u09A6\u09BF\u0995\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8, \u09A4\u09C0\u09B0\u09C7 \u099A\u09BE\u09AA \u09A6\u09BF\u09AF\u09BC\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Drag to look around, hold the arrows to walk"):Mt("\u099F\u09C7\u09A8\u09C7 \u099A\u09BE\u09B0\u09A6\u09BF\u0995\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8, W A S D \u09AC\u09BE \u09B8\u09CD\u0995\u09CD\u09B0\u09B2 \u0995\u09B0\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Drag to look around, W A S D or scroll to walk")),U.textContent!==lt&&(U.textContent=lt)}{let L=le("#walk");for(let U of L.querySelectorAll("button")){let lt=+U.dataset.d;U.addEventListener("pointerdown",St=>{St.preventDefault(),B.mv=lt;try{U.setPointerCapture(St.pointerId)}catch{}});for(let St of["pointerup","pointercancel","lostpointercapture"])U.addEventListener(St,()=>{B.mv=0});U.addEventListener("contextmenu",St=>St.preventDefault())}}let it=le("#menu"),I=le("#b-ex");function j(L){it.hidden!==!L&&(it.hidden=!L,I.setAttribute("aria-expanded",L),We.classList.toggle("menued",L))}I.onclick=()=>{Xt(),pe&&ot(!0),Et&&Ct(null),j(it.hidden)};let tt=L=>{j(!1);let U=h.air.find(lt=>lt.ty===L&&lt.st==="fly"&&lt.s<lt.len*.75);U||(U=h.air.find(lt=>lt.ty===L&&lt.st==="wait")||h.air.find(lt=>lt.ty===L),h.launch(U),U.s=U.len*(L==="heli"?.16:.3),h.fly(.02)),Ct(U),Hr("tool:town-"+L)},dt={coach:()=>{let L=h.trains.filter(U=>U.st!=="wait"&&!(U.done&&U.st==="run"));V("coach",{train:L[0]||h.trains[0],n:3})},cab:()=>{let L=h.trains.filter(U=>U.st!=="wait"&&!(U.done&&U.st==="run"));V("cab",{train:L[0]||h.trains[0]})},station:()=>V("station"),street:()=>V("street"),heli:()=>tt("heli"),plane:()=>tt("plane")};wi("[data-act]").forEach(L=>{L.onclick=()=>{Xt(),dt[L.dataset.act]()}});let _t=!1,Tt=le("#b-snd"),zt=()=>{Tt.setAttribute("aria-pressed",N.on),We.classList.toggle("snd",N.on)};function Xt(){_t||ol("town-sound","1")==="0"||(_t=!0,N.start(),zt())}Tt.onclick=()=>{_t=!0,N.on?N.stop():N.start(),rl("town-sound",N.on?"1":"0"),zt()};function ce(L,U){let lt=null,St=1e9,kt=(ct,Pt,Nt)=>{if(nt.set(ct.x,Pt,ct.z).project(s),nt.z>1)return;let Ft=(nt.x*.5+.5)*x,Kt=(-nt.y*.5+.5)*_,te=Math.hypot(Ft-L,Kt-U),Fe=s.position.distanceTo(nt.set(ct.x,Pt,ct.z)),qe=Nt*_/(2*Math.tan(s.fov*Math.PI/360)*Fe),Fn=Math.max(da?24:13,qe);te<Fn&&te/Fn*40+Fe*.02<St&&(St=te/Fn*40+Fe*.02,lt=ct)};for(let ct of h.V)kt(ct,1.2,ct.L*.55);if(s.position.distanceTo(g.target)<420)for(let ct of h.P)kt(ct,(ct.y||0)+1,1.1);for(let ct of h.dogs)kt(ct,.6,1.4);for(let ct of h.air)ct.st==="fly"&&kt(ct,ct.y+3,ct.ty==="heli"?9:24);if(B.on||s.position.distanceTo(g.target)<300){for(let ct of l.stalls)kt(ct,1.3,1.25);if(!lt)for(let ct of l.shops)(s.position.x-ct.x)*ct.nx+(s.position.z-ct.z)*ct.nz>1&&kt(ct,ct.y,1.15)}for(let ct of h.trains)if(ct.st!=="wait")for(let Pt=-2;Pt<=2;Pt++){let Nt=h.rail(Math.max(0,Math.min(h.ml,ct.s+Pt*22)),0),Ft={x:Nt[0],z:Nt[1]},Kt=lt;kt(Ft,15,11),lt===Ft?lt=ct:lt=Kt===lt?lt:Kt}return lt}let qt=L=>{if(L.kind!=="s"&&L.kind!=="h")return!0;nt.set(L.x,L.kind==="s"?L.y:1.4,L.z).sub(s.position);let U=nt.length();ue.set(s.position,nt.normalize()),ue.far=U-2.5;let lt=ue.intersectObjects(l.blocks,!1);return ue.far=1/0,!lt.length},ue=new Ho,Ee=new Cn(new W(0,1,0),0),me=new Yt,be=(L,U)=>(me.set(L/x*2-1,-(U/_)*2+1),ue.setFromCamera(me,s),ue.ray.intersectPlane(Ee,new W)),He=null,Xe=null;En.addEventListener("pointerdown",L=>{if(Xt(),j(!1),B.on){Xe=[L.clientX,L.clientY,L.pointerId],B.drag=1,B.yv=0;try{En.setPointerCapture(L.pointerId)}catch{}}He=[L.clientX,L.clientY,performance.now()],q&&!q.b.live&&(q=null,g.enabled=!0),We.classList.add("used")}),En.addEventListener("pointermove",L=>{!B.on||!Xe||Xe[2]!==L.pointerId||(B.look(L.clientX-Xe[0],L.clientY-Xe[1]),Xe[0]=L.clientX,Xe[1]=L.clientY)});let On=()=>{Xe=null,B.drag=0};En.addEventListener("pointercancel",On),addEventListener("pointerup",On),En.addEventListener("pointerup",L=>{if(!He||Math.hypot(L.clientX-He[0],L.clientY-He[1])>7||performance.now()-He[2]>600)return;let U=Vi.getBoundingClientRect(),lt=L.clientX-U.left,St=L.clientY-U.top,kt=ce(lt,St);if(kt&&qt(kt))return Ct(kt);if(B.on)return Et?Ct(null):0;let ct=be(lt,St);if(ct){let[Pt,Nt]=D(ct.x,ct.z);if(Nt<Math.max(24,Pt.id==="stadium"?95:32)&&s.position.distanceTo(g.target)<900)return et(Pt.id)}Et&&Ct(null)}),En.addEventListener("dblclick",L=>{if(B.on)return;let U=Vi.getBoundingClientRect(),lt=be(L.clientX-U.left,L.clientY-U.top);if(lt&&Math.abs(lt.x+70)<600&&Math.abs(lt.z+35)<560){let St=Math.max(90,s.position.distanceTo(g.target)*.45),kt=s.position.clone().sub(g.target).normalize().multiplyScalar(St);st({t:lt,p:lt.clone().add(kt)},900)}});let xe=le("#tip");if(!da){let L=0;En.addEventListener("pointermove",U=>{if(U.buttons||performance.now()-L<60){U.buttons&&(xe.hidden=!0);return}L=performance.now();let lt=Vi.getBoundingClientRect(),St=U.clientX-lt.left,kt=U.clientY-lt.top,ct=ce(St,kt);En.style.cursor=ct?"pointer":"";let Pt="";if(ct)Pt=ct.kind==="v"?`${Mt(li[ct.k][0],li[ct.k][1])}, ${ct.plate[0]} ${ct.plate[1]}`:ct.kind==="d"?Mt(ct.n[0],ct.n[1]):ct.kind==="t"?Mt("\u09AE\u09C7\u099F\u09CD\u09B0\u09CB\u09B0\u09C7\u09B2","Metro train"):ct.kind==="s"?Mt(ct.q[3]||ct.q[4],ct.q[4]||ct.q[3]):ct.kind==="h"?Mt(ct.n[0],ct.n[1]):ct.kind==="a"?`${Mt(ct.op[0],ct.op[1])}, ${ct.reg}`:Mt(...ct.act);else if(!B.on&&s.position.distanceTo(g.target)<900){let Nt=be(St,kt);if(Nt){let Ft=l.near(Nt.x,Nt.z,l.edges,12);if(Ft[1]&&Ft[0]<.5&&Ft[1].n>=0){let Kt=l.names[Ft[1].n];Pt=Kt[0]?`${Kt[0]}, ${Kt[1]}`:Kt[1]}}}xe.hidden=!Pt,Pt&&(xe.textContent=Pt,xe.style.transform=`translate(${Math.min(x-230,St+14)}px,${kt+16}px)`)}),En.addEventListener("pointerleave",()=>{xe.hidden=!0})}let tn=le("#panel"),sn=le("#panel-b"),pe=null,un=0,C=0;function et(L,U=!0){let lt=Vn.find(te=>te.id===L);if(!lt)return;if(B.on){w(()=>{B.leave(),We.classList.remove("inside"),g.enabled=!0,at();let te=E(lt.x,0,lt.z,lt.az,lt.el+8,lt.d*2);g.target.copy(te.t),s.position.copy(te.p),et(L,U)});return}j(!1),Ct(null);let St=le("#story-"+L);sn.innerHTML="";let kt=St.cloneNode(!0);kt.removeAttribute("id"),kt.querySelectorAll("[id]").forEach(te=>te.removeAttribute("id")),kt.querySelectorAll(".tomap").forEach(te=>te.remove());{let te={metro:[["station","\u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u09AF\u09BE\u09A8","Go inside the station"],["coach","\u099F\u09CD\u09B0\u09C7\u09A8\u09C7 \u0989\u09A0\u09C1\u09A8","Ride the train"],["cab","\u099A\u09BE\u09B2\u0995\u09C7\u09B0 \u0986\u09B8\u09A8\u09C7 \u09AC\u09B8\u09C1\u09A8","Take the driver's seat"]],circle:[["street","\u09AB\u09C1\u099F\u09AA\u09BE\u09A4\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Walk the footpath"],["heli","\u09B9\u09C7\u09B2\u09BF\u0995\u09AA\u09CD\u099F\u09BE\u09B0 \u09A5\u09C7\u0995\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Follow a helicopter"]]}[L];if(te){let Fe=document.createElement("div");Fe.className="doit",Fe.innerHTML=te.map(qe=>`<button type="button" data-a="${qe[0]}" data-bn="${qe[1]}" data-en="${qe[2]}">${Mt(qe[1],qe[2])}</button>`).join(""),Fe.onclick=qe=>{let Fn=qe.target.closest("button");Fn&&(Xt(),Fn.dataset.a==="heli"&&ot(!0),dt[Fn.dataset.a]())},kt.querySelector("header").after(Fe)}}sn.append(kt),sn.append(pt(lt)),tn.hidden=!1,pe=L,We.classList.add("paneled"),sn.scrollTop=0,wi("#strip a").forEach(te=>{let Fe=te.dataset.l===L;te.toggleAttribute("aria-current",Fe)}),we.uFocus.value.set(lt.fx??lt.x,lt.fz??lt.z,lt.r),un=1;let ct=x>900,Pt=lt.d*(x/_<.8?1.75:1.08),Nt=E(lt.x,Math.min(12,lt.h*.3),lt.z,lt.az,lt.el,Pt),Ft=Nt.t.clone().sub(Nt.p).setY(0).normalize(),Kt=new W(-Ft.z,0,Ft.x);if(ct){let te=Pt*.17;Nt.t.addScaledVector(Kt,te),Nt.p.addScaledVector(Kt,te)}else{let te=Pt*.24;Nt.t.addScaledVector(Ft,-te),Nt.p.addScaledVector(Ft,-te)}st(Nt,1700),U&&history.replaceState(null,"","#"+L),Hr("tool:town-"+L.slice(0,18))}function ot(L){pe&&(tn.hidden=!0,pe=null,We.classList.remove("paneled"),un=0,wi("#strip a").forEach(U=>U.removeAttribute("aria-current")),L||st(T(),1500),history.replaceState(null,"",location.pathname))}function pt(L){let U=(F1-L.z/110750).toFixed(5),lt=(B1+L.x/101800).toFixed(5),St=document.createElement("section");St.className="where";let kt=t.poi.map(Ft=>[Math.hypot(Ft[0]-L.x,Ft[1]-L.z),Ft]).filter(Ft=>Ft[0]>14&&Ft[0]<320&&/school|health|faith|bank|food|bus|hall/.test(Ft[1][2])).sort((Ft,Kt)=>Ft[0]-Kt[0]),ct=[],Pt={};for(let[Ft,Kt]of kt)if(Pt[Kt[2]]=(Pt[Kt[2]]||0)+1,!(Pt[Kt[2]]>2)&&(ct.push([Ft,Kt]),ct.length>6))break;let Nt=Vn.filter(Ft=>Ft!==L).map(Ft=>[Math.hypot(Ft.x-L.x,Ft.z-L.z),Ft]).sort((Ft,Kt)=>Ft[0]-Kt[0]).slice(0,3);return St.innerHTML=`<h3>${Mt("\u0995\u09CB\u09A5\u09BE\u09AF\u09BC","Where it is")}</h3><p>${Je(U)}, ${Je(lt)}</p><button type="button" class="osm">${Mt("\u0993\u09AA\u09C7\u09A8\u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u099F\u09AE\u09CD\u09AF\u09BE\u09AA\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Show on OpenStreetMap")}</button><h3>${Mt("\u09B9\u09BE\u0981\u099F\u09BE \u09A6\u09C2\u09B0\u09A4\u09CD\u09AC\u09C7","Within a short walk")}</h3><ul class="near">${Nt.map(([Ft,Kt])=>`<li><button type="button" data-go="${Kt.id}">${Mt(...Kt.t)}</button><span>${Je(Math.round(Ft/5)*5)} ${Mt("\u09AE\u09BF","m")}</span></li>`).join("")}${ct.map(([Ft,Kt])=>`<li><span>${ht(Mt(Kt[4]||Kt[3],Kt[3]))}</span><span>${Je(Math.round(Ft/5)*5)} ${Mt("\u09AE\u09BF","m")}</span></li>`).join("")}</ul>`,St.querySelectorAll("[data-go]").forEach(Ft=>Ft.onclick=()=>et(Ft.dataset.go)),St.querySelector(".osm").onclick=Ft=>{let te=document.createElement("iframe");te.title="OpenStreetMap",te.loading="lazy",te.src=`https://www.openstreetmap.org/export/embed.html?bbox=${+lt-.0016*1.4}%2C${+U-.0016}%2C${+lt+.0016*1.4}%2C${+U+.0016}&layer=mapnik&marker=${U}%2C${lt}`,Ft.target.replaceWith(te)},St}let ht=L=>L.replace(/[&<>"]/g,U=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[U]);le("#b-more").onclick=L=>{L.preventDefault(),le("#stories").scrollIntoView({behavior:hi?"auto":"smooth"})},le("#p-close").onclick=()=>ot();let Bt=L=>{let U=Vn.findIndex(lt=>lt.id===pe);et(Vn[(U+L+Vn.length)%Vn.length].id)};le("#p-next").onclick=()=>Bt(1),le("#p-prev").onclick=()=>Bt(-1),wi("#strip a[data-l]").forEach(L=>L.onclick=U=>{U.preventDefault(),et(L.dataset.l)}),wi(".tomap").forEach(L=>{L.hidden=!1,L.onclick=()=>{scrollTo({top:0,behavior:hi?"auto":"smooth"}),et(L.dataset.l)}});let Gt=L=>{let U=s.position.clone().sub(g.target),lt=Math.max(g.minDistance,Math.min(g.maxDistance,U.length()*L));st({t:g.target.clone(),p:g.target.clone().add(U.setLength(lt))},380)};le("#b-in").onclick=()=>Gt(.6),le("#b-out").onclick=()=>Gt(1.65);let jt=()=>{if(B.on)return G();j(!1),Ct(null),pe?ot():st(T(),1400)};le("#b-home").onclick=jt,le("#b-day").onclick=()=>{wt(!gt),Hr("tool:town-night")};function ne(L){if(Vr=L,We.dataset.l=L,rl("town-lang",L),wi("#b-lang button").forEach(U=>U.setAttribute("aria-pressed",U.dataset.v===L)),wi("[data-bn]").forEach(U=>{U.textContent=L==="bn"?U.dataset.bn:U.dataset.en}),wi("[data-abn]").forEach(U=>{let lt=L==="bn"?U.dataset.abn:U.dataset.aen;U.setAttribute("aria-label",lt),U.title=lt}),he(),R(),Wt(),bt="",vt(),at(),pe){let U=sn.scrollTop,lt=pe,St=q,kt=Vn.find(ct=>ct.id===lt);sn.lastChild.replaceWith(pt(kt)),sn.scrollTop=U}}wi("#b-lang button").forEach(L=>L.onclick=()=>ne(L.dataset.v));let Qt={};addEventListener("keydown",L=>{if(L.metaKey||L.ctrlKey||L.altKey||/input|textarea|select/i.test(L.target.tagName)||scrollY>_*.6)return;let U=L.key.toLowerCase();if(B.on){if(U==="escape")return G();/^(w|a|s|d|q|e|arrow.*)$/.test(U)&&(B.keys[U]=1,L.preventDefault());return}if(U==="escape"&&!it.hidden)return j(!1);if(["w","a","s","d","q","e"].includes(U))Qt[U]=1,Dt&&At(!1),q&&!q.b.live&&(q=null,g.enabled=!0);else if(U==="f"&&Et)At(!Dt);else if(U==="n")Et?Ot():wt(!gt);else if(U==="escape")Et?Ct(null):pe&&ot();else if(U==="+"||U==="=")Gt(.7);else if(U==="-")Gt(1.4);else return;We.classList.add("used")}),addEventListener("keyup",L=>{Qt[L.key.toLowerCase()]=0,B.keys[L.key.toLowerCase()]=0}),addEventListener("blur",()=>{for(let L in Qt)Qt[L]=0;B.keys={}}),g.addEventListener("start",()=>{Z=!1,Dt&&q&&q.b.live&&(q=null,g.enabled=!0)}),ne(Vr),Hr("tool:mirpur-10");let se=!0,re=!0,Te=performance.now(),$e=16,ze=0,Tn=0;new IntersectionObserver(L=>{re=L[0].isIntersecting,se=re&&!document.hidden,Te=performance.now()},{threshold:.02}).observe(Vi),document.addEventListener("visibilitychange",()=>{se=re&&!document.hidden,Te=performance.now()}),we.uGrow.value=hi?1.2:0;let ie=hi?1.2:0,Wr=0,Ae=()=>{e.shadowMap.needsUpdate=!0};for(let L=0;L<40;L++)h.step(.1);let zn=[0,0,0],ar=0,ui=!1,Gi=0,Ie=new W(-70,0,-35),ge=new W;function Wi(L){if(ie<1.2&&(ie=Math.min(1.2,ie+L/2.1),we.uGrow.value=ie,Ae()),C+=(un-C)*(1-Math.exp(-L*(hi?60:4.2))),Math.abs(un-C)<.002&&(C=un),C!==we.uFold.value&&(we.uFold.value=C,Ae()),J!==gt&&(J+=(gt-J)*(1-Math.exp(-L*3.2)),Math.abs(J-gt)<.004&&(J=gt)),we.uN.value=J,n.background.copy(r).lerp(o,J),l.roadText.color.setRGB(1-J*.45,1-J*.42,1-J*.3),we.uT.value+=L,h.step(Math.min(L,.05)),h.sync(J,Math.min(1,s.position.distanceTo(g.target)/1400)),B.near=!B.on&&s.position.distanceTo(g.target)<420&&Math.hypot(g.target.x-l.st.cx,g.target.z-l.st.cz)<260,B.update(L),F.style.opacity=B.on&&B.veil>0?B.veil:"",!B.on){if(q){q.k=Math.min(1,q.k+L*1e3/q.ms);let ct=ut(q.k);if(q.b.live){let Nt=q.b.live,Ft=(Nt.y||0)+1.4;ge.set(Nt.x,Ft,Nt.z).sub(q.b.t),q.b.t.add(ge),q.b.p.add(ge)}g.target.lerpVectors(q.a.t,q.b.t,ct),s.position.lerpVectors(q.a.p,q.b.p,ct);let Pt=Math.sin(Math.PI*ct)*Math.min(70,q.a.t.distanceTo(q.b.t)*.16);if(s.position.y+=Pt,s.lookAt(g.target),q.k>=1){let Nt=q.cb;q=null,g.enabled=!0,Nt&&Nt()}}else if(Dt&&Et){if(ge.set(Et.x,(Et.y||0)+1.4,Et.z).sub(g.target),Et.kind==="a"&&Et.st!=="fly")Ct(null),st(S(),2200);else if(ge.length()>60)At(!0);else if(g.target.add(ge),s.position.add(ge),Z&&Et.kind==="v"&&Et.v>1){ge.copy(s.position).sub(g.target);let ct=Et.h+Math.PI+.42,Pt=Math.atan2(-ge.z,ge.x),Nt=ct-Pt;Nt=Math.atan2(Math.sin(Nt),Math.cos(Nt)),ge.applyAxisAngle(s.up,Nt*(1-Math.exp(-L*.9))),s.position.copy(g.target).add(ge)}}if(!q){let ct=(Qt.w?1:0)-(Qt.s?1:0),Pt=(Qt.d?1:0)-(Qt.a?1:0),Nt=(Qt.q?1:0)-(Qt.e?1:0);if(ct||Pt){let Ft=g.target.clone().sub(s.position).setY(0).normalize(),Kt=s.position.distanceTo(g.target)*L*.75;ge.set(Ft.x*ct-Ft.z*Pt,0,Ft.z*ct+Ft.x*Pt).multiplyScalar(Kt),g.target.add(ge),s.position.add(ge)}if(Nt&&(ge.copy(s.position).sub(g.target).applyAxisAngle(s.up,Nt*L*1.2),s.position.copy(g.target).add(ge)),m){let Ft=Math.abs(m)<.002?m:m*(1-Math.exp(-L*10));m-=Ft;let Kt=Math.exp(Ft),te=s.position.distanceTo(g.target),Fe=Math.max(g.minDistance,Math.min(g.maxDistance,te*Kt));Kt=Fe/te;let qe=Dt||Kt>1?null:be(d,y);(!qe||qe.distanceTo(g.target)>te*1.1)&&(qe=g.target),ge.copy(g.target).sub(qe).multiplyScalar(Kt).add(qe),Kt>1&&Fe>700&&!Dt&&ge.lerp(T().t,Math.min(1,(Kt-1)*1.6));let Fn=s.position.clone().sub(g.target).multiplyScalar(Kt);g.target.copy(ge),s.position.copy(ge).add(Fn)}if(!(Dt&&Et&&Et.kind==="a")){let Ft=Math.max(-660,Math.min(520,g.target.x)),Kt=Math.max(-590,Math.min(520,g.target.z)),te=Math.max(0,Math.min(30,g.target.y));ge.set(Ft,te,Kt).sub(g.target),ge.lengthSq()>0&&(g.target.add(ge),s.position.add(ge))}g.update()}}let U;if(B.on)U=96,s.fov=Math.min(88,B.fov*(x/_<1?1.28:1)),s.near=.07,s.far=1900,s.clearViewOffset(),s.updateProjectionMatrix(),g.target.set(s.position.x+B.dir.x*34,0,s.position.z+B.dir.z*34);else{U=s.position.distanceTo(g.target),s.fov=32,s.near=Math.max(.5,Math.min(24,U*.04)),s.far=U+2600;let ct=pa&&Et?_*.17:0;Y+=(ct-Y)*(1-Math.exp(-L*5)),Math.abs(Y)>.5?s.setViewOffset(x,_,0,Y,x,_):(s.clearViewOffset(),s.updateProjectionMatrix())}let lt=Et&&(Et.kind==="s"||Et.kind==="h");if(Et&&!B.on&&(Dt||lt)){s.updateMatrixWorld(),nt.set(Et.x+(Et.kind==="s"?Et.nx*1.4:0),Et.kind==="s"?Et.y:(Et.y||0)+1.2,Et.z+(Et.kind==="s"?Et.nz*1.4:0)).applyMatrix4(s.matrixWorldInverse);let ct=lt?5.2:Et.kind==="t"||Et.kind==="a"?0:Et.kind==="v"?Et.L*.5+3.5:3.6;we.uCut.value.set(nt.x,nt.y,nt.z,we.uCut.value.w+(ct-we.uCut.value.w)*(1-Math.exp(-L*4)))}else we.uCut.value.w*=Math.exp(-L*6);{let ct=U<330&&ie>=1.2,Pt=g.target,Nt=ct?Math.max(75,Math.min(230,U*1.7)):0;(ct?!ui||Math.hypot(Pt.x-Ie.x,Pt.z-Ie.z)>Nt*.22||Nt>Gi*1.3||Nt<Gi*.6:ui)&&(Gi=Nt,ui=ct,Ie.set(ct?Pt.x:-70,0,ct?Pt.z:-35),c.left=ct?-Nt:-760,c.right=ct?Nt:760,c.top=ct?Nt:620,c.bottom=ct?-Nt:-620,c.updateProjectionMatrix(),a.target.position.copy(Ie),a.position.set(Ie.x-350,620,Ie.z+415),a.target.updateMatrixWorld(),a.updateMatrixWorld(),a.shadow.normalBias=ct?Nt*.0016:.9,Ae())}l.tanks.visible=U<1100,l.lampsM.visible=U<800,l.polesM.visible=U<620;{let ct=ie>=1.2&&C<.02?Math.max(0,Math.min(1,(520-U)/260))*.55:0;l.wires.visible=ct>.01,l.wires.material.opacity=ct}{let ct=g.target,Pt=p?640:330;l.det.focus(ct.x,ct.z,U<Pt&&ie>=1?p?270:150:0)&&Ae()}u.tilt=B.on||Dt?0:Math.max(0,Math.min(1,(U-60)/120))*(U>800?.8-Math.min(.5,(U-800)/1400):.8);let St=B.on&&B.on!=="street";u.gl=St?.25:1,u.ao=St?0:B.on?.45:U>500?Math.max(.3,1-(U-500)/1100):1;for(let ct of l.stallM)ct.visible=U<900;h.plm.visible=U<420;for(let[ct,Pt,Nt,Ft]of il)ct.visible=U<Nt,Pt.visible=U>=Nt&&U<Ft;{let ct=g.target,Pt=U<260?150:0;(Pt!==zn[2]||Pt&&Math.hypot(ct.x-zn[0],ct.z-zn[1])>30)&&(zn=[ct.x,ct.z,Pt],l.focus(ct.x,ct.z,Pt))}h.dm.visible=U<700,B.station.visible=B.on?Math.hypot(s.position.x-l.st.cx,s.position.z-l.st.cz)<420:U<360;for(let ct in B.cm)B.cm[ct].visible=B.station.visible&&U<260;u.m.uniforms.uIn.value=B.on==="coach"||B.on==="cab"||B.on==="station"?1:0;{let ct=we.uCut.value.w>.02,Pt=ct?l.bcut:l.bmat;for(let Nt of l.blocks)Nt.userData.fine&&(Nt.visible=U<(p?1100:380)),Nt.userData.d=Nt.userData.c.distanceToSquared(s.position),Nt.material!==Pt&&(Nt.material=Pt);l.blocks.slice().sort((Nt,Ft)=>Nt.userData.d-Ft.userData.d).forEach((Nt,Ft)=>{Nt.renderOrder=-7+Ft*.01})}u.render(n,s),We.classList.toggle("zoomed",U<700);let kt=U<760;for(let ct of Vt){nt.copy(ct.v).project(s);let Pt=(nt.x*.5+.5)*x,Nt=(-nt.y*.5+.5)*_,Ft=nt.z<1&&Pt>-40&&Pt<x+40&&Nt>0&&Nt<_&&!Dt&&!pe&&!B.on;ct.b.style.visibility=Ft?"":"hidden",Ft&&(ct.b.style.transform=`translate(${Pt.toFixed(1)}px,${Nt.toFixed(1)}px)`,ct.b.classList.toggle("nm",kt&&!pa))}B.on&&(ar-=L)<0&&(ar=.3,xt());{let ct=B.on?3:s.position.distanceTo(g.target),Pt=h.air,Nt=te=>te.st==="fly"?Math.hypot(te.x-s.position.x,te.y-s.position.y,te.z-s.position.z):1e9,Ft=h.trains.reduce((te,Fe)=>Fe.st==="wait"?te:Math.min(te,Math.hypot(Fe.x-s.position.x,13-s.position.y,Fe.z-s.position.z)),1e9),Kt=B.on==="coach"||B.on==="cab";N.update(L,{near:Math.max(0,Math.min(1,1-(ct-20)/620)),night:J,inside:Kt?"car":B.on==="station"?"hall":"",rail:Kt?Math.min(1,B.tr.v/15):Math.max(0,1-Ft/110)*.7,v:Kt?B.tr.v:13,heli:Math.max(...Pt.map(te=>te.ty==="heli"?Math.max(0,1-Nt(te)/420)**2:0))*(Kt?.3:1),jet:Math.max(...Pt.map(te=>te.ty==="plane"?Math.max(0,1-Nt(te)/1100)**1.5:0))*(Kt?.3:1)})}Et&&performance.now()-rt>400&&(rt=performance.now(),vt())}function fn(L){if(requestAnimationFrame(fn),!se||window.__hold)return;let U=Math.max(0,Math.min(.1,(L-Te)/1e3));if(Te=L,Wi(U),$e+=(U*1e3-$e)*.05,ze+=U,ze>1.6&&(ze=0,ie>=1.2&&!q)){let lt=Math.min(1,M);$e>25?(u.samples?u.aa(0):b>lt+.01?(b=Math.max(lt,b*.86),z()):$e>40&&b>.72&&(b=Math.max(.72,b*.88),z()),Tn=-4):$e<13&&b<M&&Tn++>3&&(Tn=0,b=Math.min(M,b*1.12),z())}}window.__town={ins:B,inside:V,outside:G,snd:N,menu:j,air:tt,arrive:S,hud:at,insTick:xt,T:l,sim:h,comp:u,scene:n,frame:Wi,cam:s,ctl:g,go:st,openL:et,closeL:ot,select:Ct,setNight:wt,setLang:ne,pose:E,renderer:e,resize:z,U:we,setPR:L=>{b=M=L,z()},end:()=>{q&&(q.k=.9999),Y=pa&&Et?_*.17:0,we.uCut.value.w=Et&&(Dt||Et.kind==="s"||Et.kind==="h")?5.2:0,C=un,J=gt,ie=1.19}},Wi(.001),ma.classList.add("gone"),setTimeout(()=>ma.remove(),900),We.classList.add("ready"),Te=performance.now(),requestAnimationFrame(fn);let Ei=location.hash.slice(1),Xr={coach:"coach",driver:"cab",station:"station",footpath:"street"};Vn.some(L=>L.id===Ei)?setTimeout(()=>et(Ei,!1),hi?0:2300):Xr[Ei]?setTimeout(()=>dt[Xr[Ei]](),hi?0:2e3):hi||setTimeout(()=>{!We.classList.contains("used")&&!pe&&!Et&&!q&&!B.on&&it.hidden&&scrollY<80&&st(S(),3600)},2500)}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
