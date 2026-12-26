(()=>{var Jn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ai={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Bu=0,al=1,ku=2;var Vo=1,Hu=2,xi=3,ni=0,an=1,Cn=2;var Ii=0,ks=1,cl=2,ll=3,hl=4,Rr=5,_i=100,Vu=101,Gu=102,ul=103,fl=104,Cr=200,Qs=201,Wu=202,Xu=203,ts=204,es=205,qu=206,Yu=207,$u=208,Zu=209,Ku=210,Ju=211,ju=212,Qu=213,tf=214,ef=0,nf=1,sf=2,vo=3,rf=4,of=5,af=6,cf=7,Bh=0,lf=1,hf=2,Di=0,uf=1,ff=2,df=3,pf=4,mf=5,gf=6;var kh=300,Gs=301,Ws=302,Ka=303,Ja=304,Go=306,ja=1e3,qn=1001,Qa=1002,mn=1003,dl=1004;var ga=1005;var gn=1006,xf=1007;var _r=1008;var Ni=1009,_f=1010,vf=1011,Dc=1012,Hh=1013,ei=1014,Li=1015,ns=1016,Vh=1017,Gh=1018,Ji=1020,yf=1021,Yn=1023,bf=1024,Mf=1025,ji=1026,Xs=1027,Sf=1028,Wh=1029,wf=1030,Xh=1031,qh=1033,xa=33776,_a=33777,va=33778,ya=33779,pl=35840,ml=35841,gl=35842,xl=35843,Yh=36196,_l=37492,vl=37496,yl=37808,bl=37809,Ml=37810,Sl=37811,wl=37812,El=37813,Tl=37814,Al=37815,Rl=37816,Cl=37817,Pl=37818,Ll=37819,Il=37820,Dl=37821,ba=36492,Nl=36494,Ul=36495,Ef=36283,Ol=36284,zl=36285,Fl=36286;var yo=2300,bo=2301,Ma=2302,Bl=2400,kl=2401,Hl=2402;var $h=3e3,Qi=3001,Tf=3200,Nc=3201,Zh=0,Af=1,Bn="",en="srgb",$n="srgb-linear",Uc="display-p3",Wo="display-p3-linear",Mo="linear",Re="srgb",So="rec709",wo="p3";var vs=7680;var Vl=519,Rf=512,Cf=513,Pf=514,Kh=515,Lf=516,If=517,Df=518,Nf=519,Gl=35044,as=35048;var Wl="300 es",tc=1035,vi=2e3,Eo=2001,ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xl=1234567,pr=Math.PI/180,vr=180/Math.PI;function tr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function Qe(i,t,e){return Math.max(t,Math.min(e,i))}function Oc(i,t){return(i%t+t)%t}function Uf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Of(i,t,e){return i!==t?(e-i)/(t-i):0}function mr(i,t,e){return(1-e)*i+e*t}function zf(i,t,e,n){return mr(i,t,1-Math.exp(-e*n))}function Ff(i,t=1){return t-Math.abs(Oc(i,t*2)-t)}function Bf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function kf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Hf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Vf(i,t){return i+Math.random()*(t-i)}function Gf(i){return i*(.5-Math.random())}function Wf(i){i!==void 0&&(Xl=i);let t=Xl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xf(i){return i*pr}function qf(i){return i*vr}function ec(i){return(i&i-1)===0&&i!==0}function Yf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function To(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $f(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),v=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*v,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*v,a*l);break;case"ZYZ":i.set(c*v,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Os(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Jh={DEG2RAD:pr,RAD2DEG:vr,generateUUID:tr,clamp:Qe,euclideanModulo:Oc,mapLinear:Uf,inverseLerp:Of,lerp:mr,damp:zf,pingpong:Ff,smoothstep:Bf,smootherstep:kf,randInt:Hf,randFloat:Vf,randFloatSpread:Gf,seededRandom:Wf,degToRad:Xf,radToDeg:qf,isPowerOfTwo:ec,ceilPowerOfTwo:Yf,floorPowerOfTwo:To,setQuaternionFromProperEuler:$f,normalize:dn,denormalize:Os},Xt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},de=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],v=n[8],g=s[0],m=s[3],d=s[6],y=s[1],x=s[4],_=s[7],b=s[2],M=s[5],w=s[8];return r[0]=o*g+a*y+c*b,r[3]=o*m+a*x+c*M,r[6]=o*d+a*_+c*w,r[1]=l*g+h*y+u*b,r[4]=l*m+h*x+u*M,r[7]=l*d+h*_+u*w,r[2]=f*g+p*y+v*b,r[5]=f*m+p*x+v*M,r[8]=f*d+p*_+v*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,v=e*u+n*f+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return t[0]=u*g,t[1]=(s*l-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=f*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=p*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Sa.makeScale(t,e)),this}rotate(t){return this.premultiply(Sa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Sa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Sa=new de;function jh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zf(){let i=Ao("canvas");return i.style.display="block",i}var ql={};function gr(i){i in ql||(ql[i]=!0,console.warn(i))}var Yl=new de().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),$l=new de().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),qr={[$n]:{transfer:Mo,primaries:So,toReference:i=>i,fromReference:i=>i},[en]:{transfer:Re,primaries:So,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Wo]:{transfer:Mo,primaries:wo,toReference:i=>i.applyMatrix3($l),fromReference:i=>i.applyMatrix3(Yl)},[Uc]:{transfer:Re,primaries:wo,toReference:i=>i.convertSRGBToLinear().applyMatrix3($l),fromReference:i=>i.applyMatrix3(Yl).convertLinearToSRGB()}},Kf=new Set([$n,Wo]),xe={enabled:!0,_workingColorSpace:$n,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Kf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=qr[t].toReference,s=qr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return qr[i].primaries},getTransfer:function(i){return i===Bn?Mo:qr[i].transfer}};function Hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ys,Ro=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ys===void 0&&(ys=Ao("canvas")),ys.width=t.width,ys.height=t.height;let n=ys.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ys}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ao("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hs(e[n]/255)*255):e[n]=Hs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jf=0,Co=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=tr(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ea(s[o].image)):r.push(Ea(s[o]))}else r=Ea(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ea(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jf=0,kn=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qn,s=qn,r=gn,o=_r,a=Yn,c=Ni,l=i.DEFAULT_ANISOTROPY,h=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=tr(),this.name="",this.source=new Co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Qi?en:Bn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ja:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ja:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===en?Qi:$h}set encoding(t){gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Qi?en:Bn}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=kh;kn.DEFAULT_ANISOTROPY=1;var Ve=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],v=c[9],g=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(v+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,_=(p+1)/2,b=(d+1)/2,M=(h+f)/4,w=(u+g)/4,k=(v+m)/4;return x>_&&x>b?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=M/n,r=w/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=k/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=w/r,s=k/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-v)*(m-v)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-v)/y,this.y=(u-g)/y,this.z=(f-h)/y,this.w=Math.acos((l+p+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nc=class extends ii{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(gr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Qi?en:Bn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new kn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Co(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Po=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ic=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _n=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],v=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=v,t[e+3]=g;return}if(u!==g||c!==f||l!==p||h!==v){let m=1-a,d=c*f+l*p+h*v+u*g,y=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){let b=Math.sqrt(x),M=Math.atan2(b,d*y);m=Math.sin(m*M)/b,a=Math.sin(a*M)/b}let _=a*y;if(c=c*m+f*_,l=l*m+p*_,h=h*m+v*_,u=u*m+g*_,m===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],v=r[o+3];return t[e]=a*v+h*u+c*p-l*f,t[e+1]=c*v+h*f+l*u-a*p,t[e+2]=l*v+h*p+a*f-c*u,t[e+3]=h*v-a*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),p=c(s/2),v=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*v,this._y=l*p*u-f*h*v,this._z=l*h*v+f*p*u,this._w=l*h*u-f*p*v;break;case"YXZ":this._x=f*h*u+l*p*v,this._y=l*p*u-f*h*v,this._z=l*h*v-f*p*u,this._w=l*h*u+f*p*v;break;case"ZXY":this._x=f*h*u-l*p*v,this._y=l*p*u+f*h*v,this._z=l*h*v+f*p*u,this._w=l*h*u-f*p*v;break;case"ZYX":this._x=f*h*u-l*p*v,this._y=l*p*u+f*h*v,this._z=l*h*v-f*p*u,this._w=l*h*u+f*p*v;break;case"YZX":this._x=f*h*u+l*p*v,this._y=l*p*u+f*h*v,this._z=l*h*v-f*p*u,this._w=l*h*u-f*p*v;break;case"XZY":this._x=f*h*u-l*p*v,this._y=l*p*u-f*h*v,this._z=l*h*v+f*p*u,this._w=l*h*u+f*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ta.copy(this).projectOnVector(t),this.sub(Ta)}reflect(t){return this.sub(Ta.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ta=new V,Zl=new _n,Zn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yr.copy(n.boundingBox)),Yr.applyMatrix4(t.matrixWorld),this.union(Yr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cr),$r.subVectors(this.max,cr),bs.subVectors(t.a,cr),Ms.subVectors(t.b,cr),Ss.subVectors(t.c,cr),Ti.subVectors(Ms,bs),Ai.subVectors(Ss,Ms),Xi.subVectors(bs,Ss);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Xi.z,Xi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Xi.z,0,-Xi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Xi.y,Xi.x,0];return!Aa(e,bs,Ms,Ss,$r)||(e=[1,0,0,0,1,0,0,0,1],!Aa(e,bs,Ms,Ss,$r))?!1:(Zr.crossVectors(Ti,Ai),e=[Zr.x,Zr.y,Zr.z],Aa(e,bs,Ms,Ss,$r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},fi=[new V,new V,new V,new V,new V,new V,new V,new V],Gn=new V,Yr=new Zn,bs=new V,Ms=new V,Ss=new V,Ti=new V,Ai=new V,Xi=new V,cr=new V,$r=new V,Zr=new V,qi=new V;function Aa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qi.fromArray(i,r);let a=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),c=t.dot(qi),l=e.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Qf=new Zn,lr=new V,Ra=new V,si=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lr.subVectors(t,this.center);let e=lr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(lr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lr.copy(t.center).add(Ra)),this.expandByPoint(lr.copy(t.center).sub(Ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},di=new V,Ca=new V,Kr=new V,Ri=new V,Pa=new V,Jr=new V,La=new V,is=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ca.copy(t).add(e).multiplyScalar(.5),Kr.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(Ca);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Kr),a=Ri.dot(this.direction),c=-Ri.dot(Kr),l=Ri.lengthSq(),h=Math.abs(1-o*o),u,f,p,v;if(h>0)if(u=o*c-a,f=o*a-c,v=r*h,u>=0)if(f>=-v)if(f<=v){let g=1/h;u*=g,f*=g,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-v?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=v?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ca).addScaledVector(Kr,f),p}intersectSphere(t,e){di.subVectors(t.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,s,r){Pa.subVectors(e,t),Jr.subVectors(n,t),La.crossVectors(Pa,Jr);let o=this.direction.dot(La),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,t);let c=a*this.direction.dot(Jr.crossVectors(Ri,Jr));if(c<0)return null;let l=a*this.direction.dot(Pa.cross(Ri));if(l<0||c+l>o)return null;let h=-a*Ri.dot(La);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,p,v,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,p,v,g,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,p,v,g,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=v,d[11]=g,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),o=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,v=a*h,g=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+v*l,e[5]=f-g*l,e[9]=-a*c,e[2]=g-f*l,e[6]=v+p*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,p=c*u,v=l*h,g=l*u;e[0]=f+g*a,e[4]=v*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-v,e[6]=g+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,p=c*u,v=l*h,g=l*u;e[0]=f-g*a,e[4]=-o*u,e[8]=v+p*a,e[1]=p+v*a,e[5]=o*h,e[9]=g-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,p=o*u,v=a*h,g=a*u;e[0]=c*h,e[4]=v*l-p,e[8]=f*l+g,e[1]=c*u,e[5]=g*l+f,e[9]=p*l-v,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*l,v=a*c,g=a*l;e[0]=c*h,e[4]=g-f*u,e[8]=v*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+v,e[10]=f-g*u}else if(t.order==="XZY"){let f=o*c,p=o*l,v=a*c,g=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+g,e[5]=o*h,e[9]=p*u-v,e[2]=v*u-p,e[6]=a*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(td,t,ed)}lookAt(t,e,n){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ci.crossVectors(n,Tn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ci.crossVectors(n,Tn)),Ci.normalize(),jr.crossVectors(Tn,Ci),s[0]=Ci.x,s[4]=jr.x,s[8]=Tn.x,s[1]=Ci.y,s[5]=jr.y,s[9]=Tn.y,s[2]=Ci.z,s[6]=jr.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],v=n[2],g=n[6],m=n[10],d=n[14],y=n[3],x=n[7],_=n[11],b=n[15],M=s[0],w=s[4],k=s[8],S=s[12],R=s[1],F=s[5],G=s[9],B=s[13],U=s[2],Z=s[6],P=s[10],Y=s[14],X=s[3],W=s[7],rt=s[11],ut=s[15];return r[0]=o*M+a*R+c*U+l*X,r[4]=o*w+a*F+c*Z+l*W,r[8]=o*k+a*G+c*P+l*rt,r[12]=o*S+a*B+c*Y+l*ut,r[1]=h*M+u*R+f*U+p*X,r[5]=h*w+u*F+f*Z+p*W,r[9]=h*k+u*G+f*P+p*rt,r[13]=h*S+u*B+f*Y+p*ut,r[2]=v*M+g*R+m*U+d*X,r[6]=v*w+g*F+m*Z+d*W,r[10]=v*k+g*G+m*P+d*rt,r[14]=v*S+g*B+m*Y+d*ut,r[3]=y*M+x*R+_*U+b*X,r[7]=y*w+x*F+_*Z+b*W,r[11]=y*k+x*G+_*P+b*rt,r[15]=y*S+x*B+_*Y+b*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],v=t[3],g=t[7],m=t[11],d=t[15];return v*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*p-n*c*p)+g*(+e*c*p-e*l*f+r*o*f-s*o*p+s*l*h-r*c*h)+m*(+e*l*u-e*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+d*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],v=t[12],g=t[13],m=t[14],d=t[15],y=u*m*l-g*f*l+g*c*p-a*m*p-u*c*d+a*f*d,x=v*f*l-h*m*l-v*c*p+o*m*p+h*c*d-o*f*d,_=h*g*l-v*u*l+v*a*p-o*g*p-h*a*d+o*u*d,b=v*u*c-h*g*c-v*a*f+o*g*f+h*a*m-o*u*m,M=e*y+n*x+s*_+r*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/M;return t[0]=y*w,t[1]=(g*f*r-u*m*r-g*s*p+n*m*p+u*s*d-n*f*d)*w,t[2]=(a*m*r-g*c*r+g*s*l-n*m*l-a*s*d+n*c*d)*w,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*p-n*c*p)*w,t[4]=x*w,t[5]=(h*m*r-v*f*r+v*s*p-e*m*p-h*s*d+e*f*d)*w,t[6]=(v*c*r-o*m*r-v*s*l+e*m*l+o*s*d-e*c*d)*w,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*p+e*c*p)*w,t[8]=_*w,t[9]=(v*u*r-h*g*r-v*n*p+e*g*p+h*n*d-e*u*d)*w,t[10]=(o*g*r-v*a*r+v*n*l-e*g*l-o*n*d+e*a*d)*w,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*p-e*a*p)*w,t[12]=b*w,t[13]=(h*g*s-v*u*s+v*n*f-e*g*f-h*n*m+e*u*m)*w,t[14]=(v*a*s-o*g*s-v*n*c+e*g*c+o*n*m-e*a*m)*w,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,v=r*u,g=o*h,m=o*u,d=a*u,y=c*l,x=c*h,_=c*u,b=n.x,M=n.y,w=n.z;return s[0]=(1-(g+d))*b,s[1]=(p+_)*b,s[2]=(v-x)*b,s[3]=0,s[4]=(p-_)*M,s[5]=(1-(f+d))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(v+x)*w,s[9]=(m-y)*w,s[10]=(1-(f+g))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ws.set(s[0],s[1],s[2]).length(),o=ws.set(s[4],s[5],s[6]).length(),a=ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Wn.copy(this);let l=1/r,h=1/o,u=1/a;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,e.setFromRotationMatrix(Wn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=vi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,v;if(a===vi)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Eo)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=vi){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,p=(n+s)*h,v,g;if(a===vi)v=(o+r)*u,g=-2*u;else if(a===Eo)v=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=g,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ws=new V,Wn=new be,td=new V(0,0,0),ed=new V(1,1,1),Ci=new V,jr=new V,Tn=new V,Kl=new be,Jl=new _n,qs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jl.setFromEuler(this),this.setFromQuaternion(Jl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qs.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nd=0,jl=new V,Es=new _n,pi=new be,Qr=new V,hr=new V,id=new V,sd=new _n,Ql=new V(1,0,0),th=new V(0,1,0),eh=new V(0,0,1),rd={type:"added"},od={type:"removed"},vn=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new qs,n=new _n,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new de}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(Ql,t)}rotateY(t){return this.rotateOnAxis(th,t)}rotateZ(t){return this.rotateOnAxis(eh,t)}translateOnAxis(t,e){return jl.copy(t).applyQuaternion(this.quaternion),this.position.add(jl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ql,t)}translateY(t){return this.translateOnAxis(th,t)}translateZ(t){return this.translateOnAxis(eh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qr.copy(t):Qr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(hr,Qr,this.up):pi.lookAt(Qr,hr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(pi),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(rd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(od)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,t,id),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,sd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};vn.DEFAULT_UP=new V(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new V,mi=new V,Ia=new V,gi=new V,Ts=new V,As=new V,nh=new V,Da=new V,Na=new V,Ua=new V,to=!1,zs=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xn.subVectors(s,e),mi.subVectors(n,e),Ia.subVectors(t,e);let o=Xn.dot(Xn),a=Xn.dot(mi),c=Xn.dot(Ia),l=mi.dot(mi),h=mi.dot(Ia),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-a*h)*f,v=(o*h-a*c)*f;return r.set(1-p-v,v,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getUV(t,e,n,s,r,o,a,c){return to===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),to=!0),this.getInterpolation(t,e,n,s,r,o,a,c)}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gi.x),c.addScaledVector(o,gi.y),c.addScaledVector(a,gi.z),c)}static isFrontFacing(t,e,n,s){return Xn.subVectors(n,e),mi.subVectors(t,e),Xn.cross(mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Xn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return to===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),to=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ts.subVectors(s,n),As.subVectors(r,n),Da.subVectors(t,n);let c=Ts.dot(Da),l=As.dot(Da);if(c<=0&&l<=0)return e.copy(n);Na.subVectors(t,s);let h=Ts.dot(Na),u=As.dot(Na);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ts,o);Ua.subVectors(t,r);let p=Ts.dot(Ua),v=As.dot(Ua);if(v>=0&&p<=v)return e.copy(r);let g=p*l-c*v;if(g<=0&&l>=0&&v<=0)return a=l/(l-v),e.copy(n).addScaledVector(As,a);let m=h*v-p*u;if(m<=0&&u-h>=0&&p-v>=0)return nh.subVectors(r,s),a=(u-h)/(u-h+(p-v)),e.copy(s).addScaledVector(nh,a);let d=1/(m+g+f);return o=g*d,a=f*d,e.copy(n).addScaledVector(Ts,o).addScaledVector(As,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},eo={h:0,s:0,l:0};function Oa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=Oc(t,1),e=Qe(e,0,1),n=Qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Oa(o,r,t+1/3),this.g=Oa(o,r,t),this.b=Oa(o,r,t-1/3)}return xe.toWorkingColorSpace(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=Qh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}copyLinearToSRGB(t){return this.r=wa(t.r),this.g=wa(t.g),this.b=wa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return xe.fromWorkingColorSpace(on.copy(this),t),Math.round(Qe(on.r*255,0,255))*65536+Math.round(Qe(on.g*255,0,255))*256+Math.round(Qe(on.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.fromWorkingColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=en){xe.fromWorkingColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(eo);let n=mr(Pi.h,eo.h,e),s=mr(Pi.s,eo.s,e),r=mr(Pi.l,eo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Zt;Zt.NAMES=Qh;var ad=0,Ui=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=ks,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ts,this.blendDst=es,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ts&&(n.blendSrc=this.blendSrc),this.blendDst!==es&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ys=class extends Ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new V,no=new Xt,Be=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)no.fromBufferAttribute(this,e),no.applyMatrix3(t),this.setXY(e,no.x,no.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Os(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=dn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Os(e,this.array)),e}setX(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Os(e,this.array)),e}setY(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Os(e,this.array)),e}setZ(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Os(e,this.array)),e}setW(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),s=dn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Gl&&(t.usage=this.usage),t}};var Lo=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Io=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ge=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}};var cd=0,Fn=new be,za=new vn,Rs=new V,An=new Zn,ur=new Zn,je=new V,cn=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jh(t)?Io:Lo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return za.lookAt(t),za.updateMatrix(),this.applyMatrix4(za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ge(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ur.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(An.min,ur.min),An.expandByPoint(je),je.addVectors(An.max,ur.max),An.expandByPoint(je)):(An.expandByPoint(ur.min),An.expandByPoint(ur.max))}An.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)je.fromBufferAttribute(a,l),c&&(Rs.fromBufferAttribute(t,l),je.add(Rs)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let R=0;R<a;R++)l[R]=new V,h[R]=new V;let u=new V,f=new V,p=new V,v=new Xt,g=new Xt,m=new Xt,d=new V,y=new V;function x(R,F,G){u.fromArray(s,R*3),f.fromArray(s,F*3),p.fromArray(s,G*3),v.fromArray(o,R*2),g.fromArray(o,F*2),m.fromArray(o,G*2),f.sub(u),p.sub(u),g.sub(v),m.sub(v);let B=1/(g.x*m.y-m.x*g.y);isFinite(B)&&(d.copy(f).multiplyScalar(m.y).addScaledVector(p,-g.y).multiplyScalar(B),y.copy(p).multiplyScalar(g.x).addScaledVector(f,-m.x).multiplyScalar(B),l[R].add(d),l[F].add(d),l[G].add(d),h[R].add(y),h[F].add(y),h[G].add(y))}let _=this.groups;_.length===0&&(_=[{start:0,count:n.length}]);for(let R=0,F=_.length;R<F;++R){let G=_[R],B=G.start,U=G.count;for(let Z=B,P=B+U;Z<P;Z+=3)x(n[Z+0],n[Z+1],n[Z+2])}let b=new V,M=new V,w=new V,k=new V;function S(R){w.fromArray(r,R*3),k.copy(w);let F=l[R];b.copy(F),b.sub(w.multiplyScalar(w.dot(F))).normalize(),M.crossVectors(k,F);let B=M.dot(h[R])<0?-1:1;c[R*4]=b.x,c[R*4+1]=b.y,c[R*4+2]=b.z,c[R*4+3]=B}for(let R=0,F=_.length;R<F;++R){let G=_[R],B=G.start,U=G.count;for(let Z=B,P=B+U;Z<P;Z+=3)S(n[Z+0]),S(n[Z+1]),S(n[Z+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,h=new V,u=new V;if(t)for(let f=0,p=t.count;f<p;f+=3){let v=t.getX(f+0),g=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),p=0,v=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?p=c[g]*a.data.stride+a.offset:p=c[g]*h;for(let d=0;d<h;d++)f[v++]=l[p++]}return new Be(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ih=new be,Yi=new is,io=new si,sh=new V,Cs=new V,Ps=new V,Ls=new V,Fa=new V,so=new V,ro=new Xt,oo=new Xt,ao=new Xt,rh=new V,oh=new V,ah=new V,co=new V,lo=new V,_e=class extends vn{constructor(t=new cn,e=new Ys){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){so.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Fa.fromBufferAttribute(u,t),o?so.addScaledVector(Fa,h):so.addScaledVector(Fa.sub(e),h))}e.add(so)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(io.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(io,sh)===null||Yi.origin.distanceToSquared(sh)>(t.far-t.near)**2))&&(ih.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(ih),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,g=f.length;v<g;v++){let m=f[v],d=o[m.materialIndex],y=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,b=x;_<b;_+=3){let M=a.getX(_),w=a.getX(_+1),k=a.getX(_+2);s=ho(this,d,t,n,l,h,u,M,w,k),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=v,d=g;m<d;m+=3){let y=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);s=ho(this,o,t,n,l,h,u,y,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,g=f.length;v<g;v++){let m=f[v],d=o[m.materialIndex],y=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,b=x;_<b;_+=3){let M=_,w=_+1,k=_+2;s=ho(this,d,t,n,l,h,u,M,w,k),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let m=v,d=g;m<d;m+=3){let y=m,x=m+1,_=m+2;s=ho(this,o,t,n,l,h,u,y,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ld(i,t,e,n,s,r,o,a){let c;if(t.side===an?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ni,a),c===null)return null;lo.copy(a),lo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(lo);return l<e.near||l>e.far?null:{distance:l,point:lo.clone(),object:i}}function ho(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Cs),i.getVertexPosition(c,Ps),i.getVertexPosition(l,Ls);let h=ld(i,t,e,n,Cs,Ps,Ls,co);if(h){s&&(ro.fromBufferAttribute(s,a),oo.fromBufferAttribute(s,c),ao.fromBufferAttribute(s,l),h.uv=zs.getInterpolation(co,Cs,Ps,Ls,ro,oo,ao,new Xt)),r&&(ro.fromBufferAttribute(r,a),oo.fromBufferAttribute(r,c),ao.fromBufferAttribute(r,l),h.uv1=zs.getInterpolation(co,Cs,Ps,Ls,ro,oo,ao,new Xt),h.uv2=h.uv1),o&&(rh.fromBufferAttribute(o,a),oh.fromBufferAttribute(o,c),ah.fromBufferAttribute(o,l),h.normal=zs.getInterpolation(co,Cs,Ps,Ls,rh,oh,ah,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new V,materialIndex:0};zs.getNormal(Cs,Ps,Ls,u.normal),h.face=u}return h}var br=class i extends cn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,p=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(u,2));function v(g,m,d,y,x,_,b,M,w,k,S){let R=_/w,F=b/k,G=_/2,B=b/2,U=M/2,Z=w+1,P=k+1,Y=0,X=0,W=new V;for(let rt=0;rt<P;rt++){let ut=rt*F-B;for(let ft=0;ft<Z;ft++){let K=ft*R-G;W[g]=K*y,W[m]=ut*x,W[d]=U,l.push(W.x,W.y,W.z),W[g]=0,W[m]=0,W[d]=M>0?1:-1,h.push(W.x,W.y,W.z),u.push(ft/w),u.push(1-rt/k),Y+=1}}for(let rt=0;rt<k;rt++)for(let ut=0;ut<w;ut++){let ft=f+ut+Z*rt,K=f+ut+Z*(rt+1),mt=f+(ut+1)+Z*(rt+1),Tt=f+(ut+1)+Z*rt;c.push(ft,K,Tt),c.push(K,mt,Tt),X+=6}a.addGroup(p,X,S),p+=X,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function $s(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=$s(i[e]);for(let s in n)t[s]=n[s]}return t}function hd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function tu(i){return i.getRenderTarget()===null?i.outputColorSpace:xe.workingColorSpace}var ud={clone:$s,merge:pn},fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends Ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fd,this.fragmentShader=dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=hd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Zs=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xn=class extends Zs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Is=-90,Ds=1,sc=class extends vn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(Is,Ds,t,e);s.layers=this.layers,this.add(s);let r=new xn(Is,Ds,t,e);r.layers=this.layers,this.add(r);let o=new xn(Is,Ds,t,e);o.layers=this.layers,this.add(o);let a=new xn(Is,Ds,t,e);a.layers=this.layers,this.add(a);let c=new xn(Is,Ds,t,e);c.layers=this.layers,this.add(c);let l=new xn(Is,Ds,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Do=class extends kn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Gs,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rc=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(gr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Qi?en:Bn),this.texture=new Do(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new br(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Ii});r.uniforms.tEquirect.value=e;let o=new _e(s,r),a=e.minFilter;return e.minFilter===_r&&(e.minFilter=gn),new sc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ba=new V,pd=new V,md=new de,Rn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ba.subVectors(n,e).cross(pd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ba),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||md.getNormalMatrix(t),s=this.coplanarPoint(Ba).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$i=new si,uo=new V,Mr=class{constructor(t=new Rn,e=new Rn,n=new Rn,s=new Rn,r=new Rn,o=new Rn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],p=s[8],v=s[9],g=s[10],m=s[11],d=s[12],y=s[13],x=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,m-p,_-d).normalize(),n[1].setComponents(c+r,f+l,m+p,_+d).normalize(),n[2].setComponents(c+o,f+h,m+v,_+y).normalize(),n[3].setComponents(c-o,f-h,m-v,_-y).normalize(),n[4].setComponents(c-a,f-u,m-g,_-x).normalize(),e===vi)n[5].setComponents(c+a,f+u,m+g,_+x).normalize();else if(e===Eo)n[5].setComponents(a,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){return $i.center.set(0,0,0),$i.radius=.7071067811865476,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(uo.x=s.normal.x>0?t.max.x:t.min.x,uo.y=s.normal.y>0?t.max.y:t.min.y,uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function eu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gd(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,f=l.usage,p=u.byteLength,v=i.createBuffer();i.bindBuffer(h,v),i.bufferData(h,u,f),l.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)g=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:v,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function r(l,h,u){let f=h.array,p=h._updateRange,v=h.updateRanges;if(i.bindBuffer(u,l),p.count===-1&&v.length===0&&i.bufferSubData(u,0,f),v.length!==0){for(let g=0,m=v.length;g<m;g++){let d=v[g];e?i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}p.count!==-1&&(e?i.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):i.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var ri=class i extends cn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,p=[],v=[],g=[],m=[];for(let d=0;d<h;d++){let y=d*f-o;for(let x=0;x<l;x++){let _=x*u-r;v.push(_,-y,0),g.push(0,0,1),m.push(x/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<a;y++){let x=y+l*d,_=y+l*(d+1),b=y+1+l*(d+1),M=y+1+l*d;p.push(x,_,M),p.push(_,b,M)}this.setIndex(p),this.setAttribute("position",new Ge(v,3)),this.setAttribute("normal",new Ge(g,3)),this.setAttribute("uv",new Ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},xd=`#ifdef USE_ALPHAHASH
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
}`,fe={alphahash_fragment:xd,alphahash_pars_fragment:_d,alphamap_fragment:vd,alphamap_pars_fragment:yd,alphatest_fragment:bd,alphatest_pars_fragment:Md,aomap_fragment:Sd,aomap_pars_fragment:wd,batching_pars_vertex:Ed,batching_vertex:Td,begin_vertex:Ad,beginnormal_vertex:Rd,bsdfs:Cd,iridescence_fragment:Pd,bumpmap_pars_fragment:Ld,clipping_planes_fragment:Id,clipping_planes_pars_fragment:Dd,clipping_planes_pars_vertex:Nd,clipping_planes_vertex:Ud,color_fragment:Od,color_pars_fragment:zd,color_pars_vertex:Fd,color_vertex:Bd,common:kd,cube_uv_reflection_fragment:Hd,defaultnormal_vertex:Vd,displacementmap_pars_vertex:Gd,displacementmap_vertex:Wd,emissivemap_fragment:Xd,emissivemap_pars_fragment:qd,colorspace_fragment:Yd,colorspace_pars_fragment:$d,envmap_fragment:Zd,envmap_common_pars_fragment:Kd,envmap_pars_fragment:Jd,envmap_pars_vertex:jd,envmap_physical_pars_fragment:hp,envmap_vertex:Qd,fog_vertex:tp,fog_pars_vertex:ep,fog_fragment:np,fog_pars_fragment:ip,gradientmap_pars_fragment:sp,lightmap_fragment:rp,lightmap_pars_fragment:op,lights_lambert_fragment:ap,lights_lambert_pars_fragment:cp,lights_pars_begin:lp,lights_toon_fragment:up,lights_toon_pars_fragment:fp,lights_phong_fragment:dp,lights_phong_pars_fragment:pp,lights_physical_fragment:mp,lights_physical_pars_fragment:gp,lights_fragment_begin:xp,lights_fragment_maps:_p,lights_fragment_end:vp,logdepthbuf_fragment:yp,logdepthbuf_pars_fragment:bp,logdepthbuf_pars_vertex:Mp,logdepthbuf_vertex:Sp,map_fragment:wp,map_pars_fragment:Ep,map_particle_fragment:Tp,map_particle_pars_fragment:Ap,metalnessmap_fragment:Rp,metalnessmap_pars_fragment:Cp,morphcolor_vertex:Pp,morphnormal_vertex:Lp,morphtarget_pars_vertex:Ip,morphtarget_vertex:Dp,normal_fragment_begin:Np,normal_fragment_maps:Up,normal_pars_fragment:Op,normal_pars_vertex:zp,normal_vertex:Fp,normalmap_pars_fragment:Bp,clearcoat_normal_fragment_begin:kp,clearcoat_normal_fragment_maps:Hp,clearcoat_pars_fragment:Vp,iridescence_pars_fragment:Gp,opaque_fragment:Wp,packing:Xp,premultiplied_alpha_fragment:qp,project_vertex:Yp,dithering_fragment:$p,dithering_pars_fragment:Zp,roughnessmap_fragment:Kp,roughnessmap_pars_fragment:Jp,shadowmap_pars_fragment:jp,shadowmap_pars_vertex:Qp,shadowmap_vertex:tm,shadowmask_pars_fragment:em,skinbase_vertex:nm,skinning_pars_vertex:im,skinning_vertex:sm,skinnormal_vertex:rm,specularmap_fragment:om,specularmap_pars_fragment:am,tonemapping_fragment:cm,tonemapping_pars_fragment:lm,transmission_fragment:hm,transmission_pars_fragment:um,uv_pars_fragment:fm,uv_pars_vertex:dm,uv_vertex:pm,worldpos_vertex:mm,background_vert:gm,background_frag:xm,backgroundCube_vert:_m,backgroundCube_frag:vm,cube_vert:ym,cube_frag:bm,depth_vert:Mm,depth_frag:Sm,distanceRGBA_vert:wm,distanceRGBA_frag:Em,equirect_vert:Tm,equirect_frag:Am,linedashed_vert:Rm,linedashed_frag:Cm,meshbasic_vert:Pm,meshbasic_frag:Lm,meshlambert_vert:Im,meshlambert_frag:Dm,meshmatcap_vert:Nm,meshmatcap_frag:Um,meshnormal_vert:Om,meshnormal_frag:zm,meshphong_vert:Fm,meshphong_frag:Bm,meshphysical_vert:km,meshphysical_frag:Hm,meshtoon_vert:Vm,meshtoon_frag:Gm,points_vert:Wm,points_frag:Xm,shadow_vert:qm,shadow_frag:Ym,sprite_vert:$m,sprite_frag:Zm},Rt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},ti={basic:{uniforms:pn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:pn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:pn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:pn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:pn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:pn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:pn([Rt.points,Rt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:pn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:pn([Rt.common,Rt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:pn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:pn([Rt.sprite,Rt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:pn([Rt.common,Rt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:pn([Rt.lights,Rt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};ti.physical={uniforms:pn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var fo={r:0,b:0,g:0};function Km(i,t,e,n,s,r,o){let a=new Zt(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function v(m,d){let y=!1,x=d.isScene===!0?d.background:null;x&&x.isTexture&&(x=(d.backgroundBlurriness>0?e:t).get(x)),x===null?g(a,c):x&&x.isColor&&(g(x,1),y=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Go)?(h===void 0&&(h=new _e(new br(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:$s(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,M,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=xe.getTransfer(x.colorSpace)!==Re,(u!==x||f!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,p=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new _e(new ri(2,2),new De({name:"BackgroundMaterial",uniforms:$s(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=xe.getTransfer(x.colorSpace)!==Re,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,d){m.getRGB(fo,tu(i)),n.buffers.color.setClear(fo.r,fo.g,fo.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(m,d=1){a.set(m),c=d,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,g(a,c)},render:v}}function Jm(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function u(U,Z,P,Y,X){let W=!1;if(o){let rt=g(Y,P,Z);l!==rt&&(l=rt,p(l.object)),W=d(U,Y,P,X),W&&y(U,Y,P,X)}else{let rt=Z.wireframe===!0;(l.geometry!==Y.id||l.program!==P.id||l.wireframe!==rt)&&(l.geometry=Y.id,l.program=P.id,l.wireframe=rt,W=!0)}X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(W||h)&&(h=!1,k(U,Z,P,Y),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(U){return n.isWebGL2?i.bindVertexArray(U):r.bindVertexArrayOES(U)}function v(U){return n.isWebGL2?i.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function g(U,Z,P){let Y=P.wireframe===!0,X=a[U.id];X===void 0&&(X={},a[U.id]=X);let W=X[Z.id];W===void 0&&(W={},X[Z.id]=W);let rt=W[Y];return rt===void 0&&(rt=m(f()),W[Y]=rt),rt}function m(U){let Z=[],P=[],Y=[];for(let X=0;X<s;X++)Z[X]=0,P[X]=0,Y[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:P,attributeDivisors:Y,object:U,attributes:{},index:null}}function d(U,Z,P,Y){let X=l.attributes,W=Z.attributes,rt=0,ut=P.getAttributes();for(let ft in ut)if(ut[ft].location>=0){let mt=X[ft],Tt=W[ft];if(Tt===void 0&&(ft==="instanceMatrix"&&U.instanceMatrix&&(Tt=U.instanceMatrix),ft==="instanceColor"&&U.instanceColor&&(Tt=U.instanceColor)),mt===void 0||mt.attribute!==Tt||Tt&&mt.data!==Tt.data)return!0;rt++}return l.attributesNum!==rt||l.index!==Y}function y(U,Z,P,Y){let X={},W=Z.attributes,rt=0,ut=P.getAttributes();for(let ft in ut)if(ut[ft].location>=0){let mt=W[ft];mt===void 0&&(ft==="instanceMatrix"&&U.instanceMatrix&&(mt=U.instanceMatrix),ft==="instanceColor"&&U.instanceColor&&(mt=U.instanceColor));let Tt={};Tt.attribute=mt,mt&&mt.data&&(Tt.data=mt.data),X[ft]=Tt,rt++}l.attributes=X,l.attributesNum=rt,l.index=Y}function x(){let U=l.newAttributes;for(let Z=0,P=U.length;Z<P;Z++)U[Z]=0}function _(U){b(U,0)}function b(U,Z){let P=l.newAttributes,Y=l.enabledAttributes,X=l.attributeDivisors;P[U]=1,Y[U]===0&&(i.enableVertexAttribArray(U),Y[U]=1),X[U]!==Z&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,Z),X[U]=Z)}function M(){let U=l.newAttributes,Z=l.enabledAttributes;for(let P=0,Y=Z.length;P<Y;P++)Z[P]!==U[P]&&(i.disableVertexAttribArray(P),Z[P]=0)}function w(U,Z,P,Y,X,W,rt){rt===!0?i.vertexAttribIPointer(U,Z,P,X,W):i.vertexAttribPointer(U,Z,P,Y,X,W)}function k(U,Z,P,Y){if(n.isWebGL2===!1&&(U.isInstancedMesh||Y.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let X=Y.attributes,W=P.getAttributes(),rt=Z.defaultAttributeValues;for(let ut in W){let ft=W[ut];if(ft.location>=0){let K=X[ut];if(K===void 0&&(ut==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),ut==="instanceColor"&&U.instanceColor&&(K=U.instanceColor)),K!==void 0){let mt=K.normalized,Tt=K.itemSize,Pt=e.get(K);if(Pt===void 0)continue;let Lt=Pt.buffer,Wt=Pt.type,qt=Pt.bytesPerElement,Vt=n.isWebGL2===!0&&(Wt===i.INT||Wt===i.UNSIGNED_INT||K.gpuType===Hh);if(K.isInterleavedBufferAttribute){let ue=K.data,nt=ue.stride,Et=K.offset;if(ue.isInstancedInterleavedBuffer){for(let Nt=0;Nt<ft.locationSize;Nt++)b(ft.location+Nt,ue.meshPerAttribute);U.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Nt=0;Nt<ft.locationSize;Nt++)_(ft.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let Nt=0;Nt<ft.locationSize;Nt++)w(ft.location+Nt,Tt/ft.locationSize,Wt,mt,nt*qt,(Et+Tt/ft.locationSize*Nt)*qt,Vt)}else{if(K.isInstancedBufferAttribute){for(let ue=0;ue<ft.locationSize;ue++)b(ft.location+ue,K.meshPerAttribute);U.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ue=0;ue<ft.locationSize;ue++)_(ft.location+ue);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let ue=0;ue<ft.locationSize;ue++)w(ft.location+ue,Tt/ft.locationSize,Wt,mt,Tt*qt,Tt/ft.locationSize*ue*qt,Vt)}}else if(rt!==void 0){let mt=rt[ut];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(ft.location,mt);break;case 3:i.vertexAttrib3fv(ft.location,mt);break;case 4:i.vertexAttrib4fv(ft.location,mt);break;default:i.vertexAttrib1fv(ft.location,mt)}}}}M()}function S(){G();for(let U in a){let Z=a[U];for(let P in Z){let Y=Z[P];for(let X in Y)v(Y[X].object),delete Y[X];delete Z[P]}delete a[U]}}function R(U){if(a[U.id]===void 0)return;let Z=a[U.id];for(let P in Z){let Y=Z[P];for(let X in Y)v(Y[X].object),delete Y[X];delete Z[P]}delete a[U.id]}function F(U){for(let Z in a){let P=a[Z];if(P[U.id]===void 0)continue;let Y=P[U.id];for(let X in Y)v(Y[X].object),delete Y[X];delete P[U.id]}}function G(){B(),h=!0,l!==c&&(l=c,p(l.object))}function B(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:G,resetDefaultState:B,dispose:S,releaseStatesOfGeometry:R,releaseStatesOfProgram:F,initAttributes:x,enableAttribute:_,disableUnusedAttributes:M}}function jm(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,f){if(f===0)return;let p,v;if(s)p=i,v="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),v="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[v](r,h,u,f),e.update(u,r,f)}function l(h,u,f){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<f;v++)this.render(h[v],u[v]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g];e.update(v,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Qm(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,_=o||t.has("OES_texture_float"),b=x&&_,M=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:_,floatVertexTextures:b,maxSamples:M}}function t0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Rn,a=new de,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let v=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||v===null||v.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,x=y*4,_=d.clippingState||null;c.value=_,_=h(v,f,x,p);for(let b=0;b!==x;++b)_[b]=e[b];d.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,v){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=c.value,v!==!0||m===null){let d=p+g*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let x=0,_=p;x!==g;++x,_+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function e0(i){let t=new WeakMap;function e(o,a){return a===Ka?o.mapping=Gs:a===Ja&&(o.mapping=Ws),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ka||a===Ja)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new rc(c.height/2);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var No=class extends Zs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fs=4,ch=[.125,.215,.35,.446,.526,.582],Ki=20,ka=new No,lh=new Zt,Ha=null,Va=0,Ga=0,Zi=(1+Math.sqrt(5))/2,Ns=1/Zi,hh=[new V(1,1,1),new V(-1,1,1),new V(1,1,-1),new V(-1,1,-1),new V(0,Zi,Ns),new V(0,Zi,-Ns),new V(Ns,0,Zi),new V(-Ns,0,Zi),new V(Zi,Ns,0),new V(-Zi,Ns,0)],Ks=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ha=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ha,Va,Ga),t.scissorTest=!1,po(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gs||t.mapping===Ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ha=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:ns,format:Yn,colorSpace:$n,depthBuffer:!1},s=uh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=n0(r)),this._blurMaterial=i0(r,t,e)}return s}_compileMaterial(t){let e=new _e(this._lodPlanes[0],t);this._renderer.compile(e,ka)}_sceneToCubeUV(t,e,n,s){let a=new xn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(lh),h.toneMapping=Di,h.autoClear=!1;let p=new Ys({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),v=new _e(new br,p),g=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,g=!0):(p.color.copy(lh),g=!0);for(let d=0;d<6;d++){let y=d%3;y===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):y===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let x=this._cubeSize;po(s,y*x,d>2?x:0,x,x),h.setRenderTarget(s),g&&h.render(v,a),h.render(t,a)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Gs||t.mapping===Ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new _e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;po(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ka)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=hh[(s-1)%hh.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new _e(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ki-1),g=r/v,m=isFinite(r)?1+Math.floor(h*g):Ki;m>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ki}`);let d=[],y=0;for(let w=0;w<Ki;++w){let k=w/g,S=Math.exp(-k*k/2);d.push(S),w===0?y+=S:w<m&&(y+=2*S)}for(let w=0;w<d.length;w++)d[w]=d[w]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=v,f.mipInt.value=x-n;let _=this._sizeLods[s],b=3*_*(s>x-Fs?s-x+Fs:0),M=4*(this._cubeSize-_);po(e,b,M,3*_,2*_),c.setRenderTarget(e),c.render(u,ka)}};function n0(i){let t=[],e=[],n=[],s=i,r=i-Fs+1+ch.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Fs?c=ch[o-i+Fs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,v=6,g=3,m=2,d=1,y=new Float32Array(g*v*p),x=new Float32Array(m*v*p),_=new Float32Array(d*v*p);for(let M=0;M<p;M++){let w=M%3*2/3-1,k=M>2?0:-1,S=[w,k,0,w+2/3,k,0,w+2/3,k+1,0,w,k,0,w+2/3,k+1,0,w,k+1,0];y.set(S,g*v*M),x.set(f,m*v*M);let R=[M,M,M,M,M,M];_.set(R,d*v*M)}let b=new cn;b.setAttribute("position",new Be(y,g)),b.setAttribute("uv",new Be(x,m)),b.setAttribute("faceIndex",new Be(_,d)),t.push(b),s>Fs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function uh(i,t,e){let n=new Mn(i,t,e);return n.texture.mapping=Go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function po(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function i0(i,t,e){let n=new Float32Array(Ki),s=new V(0,1,0);return new De({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zc(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function fh(){return new De({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zc(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function dh(){return new De({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zc(),fragmentShader:`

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
	`}function s0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ka||c===Ja,h=c===Gs||c===Ws;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Ks(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Ks(i));let f=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function r0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function o0(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let v in f.attributes)t.remove(f.attributes[v]);for(let v in f.morphAttributes){let g=f.morphAttributes[v];for(let m=0,d=g.length;m<d;m++)t.remove(g[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let v in f)t.update(f[v],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let v in p){let g=p[v];for(let m=0,d=g.length;m<d;m++)t.update(g[m],i.ARRAY_BUFFER)}}function l(u){let f=[],p=u.index,v=u.attributes.position,g=0;if(p!==null){let y=p.array;g=p.version;for(let x=0,_=y.length;x<_;x+=3){let b=y[x+0],M=y[x+1],w=y[x+2];f.push(b,M,M,w,w,b)}}else if(v!==void 0){let y=v.array;g=v.version;for(let x=0,_=y.length/3-1;x<_;x+=3){let b=x+0,M=x+1,w=x+2;f.push(b,M,M,w,w,b)}}else return;let m=new(jh(f)?Io:Lo)(f,1);m.version=g;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function a0(i,t,e,n){let s=n.isWebGL2,r;function o(p){r=p}let a,c;function l(p){a=p.type,c=p.bytesPerElement}function h(p,v){i.drawElements(r,v,a,p*c),e.update(v,r,1)}function u(p,v,g){if(g===0)return;let m,d;if(s)m=i,d="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](r,v,a,p*c,g),e.update(v,r,g)}function f(p,v,g){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<g;d++)this.render(p[d]/c,v[d]);else{m.multiDrawElementsWEBGL(r,v,0,a,p,0,g);let d=0;for(let y=0;y<g;y++)d+=v[y];e.update(d,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function c0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function l0(i,t){return i[0]-t[0]}function h0(i,t){return Math.abs(t[1])-Math.abs(i[1])}function u0(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new Ve,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let f=l.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=p!==void 0?p.length:0,g=r.get(h);if(g===void 0||g.count!==v){let U=function(){G.dispose(),r.delete(h),h.removeEventListener("dispose",U)};g!==void 0&&g.texture.dispose();let y=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,_=h.morphAttributes.color!==void 0,b=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],w=h.morphAttributes.color||[],k=0;y===!0&&(k=1),x===!0&&(k=2),_===!0&&(k=3);let S=h.attributes.position.count*k,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let F=new Float32Array(S*R*4*v),G=new Po(F,S,R,v);G.type=Li,G.needsUpdate=!0;let B=k*4;for(let Z=0;Z<v;Z++){let P=b[Z],Y=M[Z],X=w[Z],W=S*R*4*Z;for(let rt=0;rt<P.count;rt++){let ut=rt*B;y===!0&&(o.fromBufferAttribute(P,rt),F[W+ut+0]=o.x,F[W+ut+1]=o.y,F[W+ut+2]=o.z,F[W+ut+3]=0),x===!0&&(o.fromBufferAttribute(Y,rt),F[W+ut+4]=o.x,F[W+ut+5]=o.y,F[W+ut+6]=o.z,F[W+ut+7]=0),_===!0&&(o.fromBufferAttribute(X,rt),F[W+ut+8]=o.x,F[W+ut+9]=o.y,F[W+ut+10]=o.z,F[W+ut+11]=X.itemSize===4?o.w:1)}}g={count:v,texture:G,size:new Xt(S,R)},r.set(h,g),h.addEventListener("dispose",U)}let m=0;for(let y=0;y<f.length;y++)m+=f[y];let d=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",d),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}else{let p=f===void 0?0:f.length,v=n[h.id];if(v===void 0||v.length!==p){v=[];for(let x=0;x<p;x++)v[x]=[x,0];n[h.id]=v}for(let x=0;x<p;x++){let _=v[x];_[0]=x,_[1]=f[x]}v.sort(h0);for(let x=0;x<8;x++)x<p&&v[x][1]?(a[x][0]=v[x][0],a[x][1]=v[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(l0);let g=h.morphAttributes.position,m=h.morphAttributes.normal,d=0;for(let x=0;x<8;x++){let _=a[x],b=_[0],M=_[1];b!==Number.MAX_SAFE_INTEGER&&M?(g&&h.getAttribute("morphTarget"+x)!==g[b]&&h.setAttribute("morphTarget"+x,g[b]),m&&h.getAttribute("morphNormal"+x)!==m[b]&&h.setAttribute("morphNormal"+x,m[b]),s[x]=M,d+=M):(g&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let y=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(i,"morphTargetBaseInfluence",y),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function f0(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Js=class extends kn{constructor(t,e,n,s,r,o,a,c,l,h){if(h=h!==void 0?h:ji,h!==ji&&h!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ji&&(n=ei),n===void 0&&h===Xs&&(n=Ji),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:mn,this.minFilter=c!==void 0?c:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},nu=new kn,iu=new Js(1,1);iu.compareFunction=Kh;var su=new Po,ru=new ic,ou=new Do,ph=[],mh=[],gh=new Float32Array(16),xh=new Float32Array(9),_h=new Float32Array(4);function er(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ph[s];if(r===void 0&&(r=new Float32Array(s),ph[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xo(i,t){let e=mh[t];e===void 0&&(e=new Int32Array(t),mh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function d0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function p0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function m0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function g0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function x0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,n))return;_h.set(n),i.uniformMatrix2fv(this.addr,!1,_h),Ke(e,n)}}function _0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,n))return;xh.set(n),i.uniformMatrix3fv(this.addr,!1,xh),Ke(e,n)}}function v0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,n))return;gh.set(n),i.uniformMatrix4fv(this.addr,!1,gh),Ke(e,n)}}function y0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function b0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function M0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function S0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function w0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function E0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function T0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function A0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function R0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?iu:nu;e.setTexture2D(t||r,s)}function C0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ru,s)}function P0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ou,s)}function L0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||su,s)}function I0(i){switch(i){case 5126:return d0;case 35664:return p0;case 35665:return m0;case 35666:return g0;case 35674:return x0;case 35675:return _0;case 35676:return v0;case 5124:case 35670:return y0;case 35667:case 35671:return b0;case 35668:case 35672:return M0;case 35669:case 35673:return S0;case 5125:return w0;case 36294:return E0;case 36295:return T0;case 36296:return A0;case 35678:case 36198:case 36298:case 36306:case 35682:return R0;case 35679:case 36299:case 36307:return C0;case 35680:case 36300:case 36308:case 36293:return P0;case 36289:case 36303:case 36311:case 36292:return L0}}function D0(i,t){i.uniform1fv(this.addr,t)}function N0(i,t){let e=er(t,this.size,2);i.uniform2fv(this.addr,e)}function U0(i,t){let e=er(t,this.size,3);i.uniform3fv(this.addr,e)}function O0(i,t){let e=er(t,this.size,4);i.uniform4fv(this.addr,e)}function z0(i,t){let e=er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function F0(i,t){let e=er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function B0(i,t){let e=er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function k0(i,t){i.uniform1iv(this.addr,t)}function H0(i,t){i.uniform2iv(this.addr,t)}function V0(i,t){i.uniform3iv(this.addr,t)}function G0(i,t){i.uniform4iv(this.addr,t)}function W0(i,t){i.uniform1uiv(this.addr,t)}function X0(i,t){i.uniform2uiv(this.addr,t)}function q0(i,t){i.uniform3uiv(this.addr,t)}function Y0(i,t){i.uniform4uiv(this.addr,t)}function $0(i,t,e){let n=this.cache,s=t.length,r=Xo(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||nu,r[o])}function Z0(i,t,e){let n=this.cache,s=t.length,r=Xo(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ru,r[o])}function K0(i,t,e){let n=this.cache,s=t.length,r=Xo(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ou,r[o])}function J0(i,t,e){let n=this.cache,s=t.length,r=Xo(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||su,r[o])}function j0(i){switch(i){case 5126:return D0;case 35664:return N0;case 35665:return U0;case 35666:return O0;case 35674:return z0;case 35675:return F0;case 35676:return B0;case 5124:case 35670:return k0;case 35667:case 35671:return H0;case 35668:case 35672:return V0;case 35669:case 35673:return G0;case 5125:return W0;case 36294:return X0;case 36295:return q0;case 36296:return Y0;case 35678:case 36198:case 36298:case 36306:case 35682:return $0;case 35679:case 36299:case 36307:return Z0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return J0}}var oc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=I0(e.type)}},ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=j0(e.type)}},cc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Wa=/(\w+)(\])?(\[|\.)?/g;function vh(i,t){i.seq.push(t),i.map[t.id]=t}function Q0(i,t,e){let n=i.name,s=n.length;for(Wa.lastIndex=0;;){let r=Wa.exec(n),o=Wa.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){vh(e,l===void 0?new oc(a,i,t):new ac(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new cc(a),vh(e,u)),e=u}}}var Vs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Q0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function yh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var tg=37297,eg=0;function ng(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function ig(i){let t=xe.getPrimaries(xe.workingColorSpace),e=xe.getPrimaries(i),n;switch(t===e?n="":t===wo&&e===So?n="LinearDisplayP3ToLinearSRGB":t===So&&e===wo&&(n="LinearSRGBToLinearDisplayP3"),i){case $n:case Wo:return[n,"LinearTransferOETF"];case en:case Uc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function bh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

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
`+y);let _=x+d+o,b=x+y+a,M=yh(s,s.VERTEX_SHADER,_),w=yh(s,s.FRAGMENT_SHADER,b);s.attachShader(m,M),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function k(G){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(m).trim(),U=s.getShaderInfoLog(M).trim(),Z=s.getShaderInfoLog(w).trim(),P=!0,Y=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,w);else{let X=bh(s,M,"vertex"),W=bh(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+B+`
`+X+`
`+W)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(U===""||Z==="")&&(Y=!1);Y&&(G.diagnostics={runnable:P,programLog:B,vertexShader:{log:U,prefix:d},fragmentShader:{log:Z,prefix:y}})}s.deleteShader(M),s.deleteShader(w),S=new Vs(s,m),R=lg(s,m)}let S;this.getUniforms=function(){return S===void 0&&k(this),S};let R;this.getAttributes=function(){return R===void 0&&k(this),R};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(m,tg)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=eg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=w,this}var bg=0,hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new uc(t),e.set(t,n)),n}},uc=class{constructor(t){this.id=bg++,this.code=t,this.usedTimes=0}};function Mg(i,t,e,n,s,r,o){let a=new yr,c=new hc,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return S===0?"uv":`uv${S}`}function m(S,R,F,G,B){let U=G.fog,Z=B.geometry,P=S.isMeshStandardMaterial?G.environment:null,Y=(S.isMeshStandardMaterial?e:t).get(S.envMap||P),X=Y&&Y.mapping===Go?Y.image.height:null,W=v[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let rt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ut=rt!==void 0?rt.length:0,ft=0;Z.morphAttributes.position!==void 0&&(ft=1),Z.morphAttributes.normal!==void 0&&(ft=2),Z.morphAttributes.color!==void 0&&(ft=3);let K,mt,Tt,Pt;if(W){let re=ti[W];K=re.vertexShader,mt=re.fragmentShader}else K=S.vertexShader,mt=S.fragmentShader,c.update(S),Tt=c.getVertexShaderID(S),Pt=c.getFragmentShaderID(S);let Lt=i.getRenderTarget(),Wt=B.isInstancedMesh===!0,qt=B.isBatchedMesh===!0,Vt=!!S.map,ue=!!S.matcap,nt=!!Y,Et=!!S.aoMap,Nt=!!S.lightMap,Yt=!!S.bumpMap,zt=!!S.normalMap,ye=!!S.displacementMap,ie=!!S.emissiveMap,D=!!S.metalnessMap,T=!!S.roughnessMap,ot=S.anisotropy>0,yt=S.clearcoat>0,vt=S.iridescence>0,bt=S.sheen>0,It=S.transmission>0,At=ot&&!!S.anisotropyMap,A=yt&&!!S.clearcoatMap,H=yt&&!!S.clearcoatNormalMap,J=yt&&!!S.clearcoatRoughnessMap,O=vt&&!!S.iridescenceMap,it=vt&&!!S.iridescenceThicknessMap,E=bt&&!!S.sheenColorMap,z=bt&&!!S.sheenRoughnessMap,$=!!S.specularMap,q=!!S.specularColorMap,st=!!S.specularIntensityMap,pt=It&&!!S.transmissionMap,gt=It&&!!S.thicknessMap,xt=!!S.gradientMap,et=!!S.alphaMap,L=S.alphaTest>0,j=!!S.alphaHash,Q=!!S.extensions,Mt=!!Z.attributes.uv1,_t=!!Z.attributes.uv2,Ut=!!Z.attributes.uv3,Bt=Di;return S.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(Bt=i.toneMapping),{isWebGL2:h,shaderID:W,shaderType:S.type,shaderName:S.name,vertexShader:K,fragmentShader:mt,defines:S.defines,customVertexShaderID:Tt,customFragmentShaderID:Pt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:qt,instancing:Wt,instancingColor:Wt&&B.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:$n,map:Vt,matcap:ue,envMap:nt,envMapMode:nt&&Y.mapping,envMapCubeUVHeight:X,aoMap:Et,lightMap:Nt,bumpMap:Yt,normalMap:zt,displacementMap:f&&ye,emissiveMap:ie,normalMapObjectSpace:zt&&S.normalMapType===Af,normalMapTangentSpace:zt&&S.normalMapType===Zh,metalnessMap:D,roughnessMap:T,anisotropy:ot,anisotropyMap:At,clearcoat:yt,clearcoatMap:A,clearcoatNormalMap:H,clearcoatRoughnessMap:J,iridescence:vt,iridescenceMap:O,iridescenceThicknessMap:it,sheen:bt,sheenColorMap:E,sheenRoughnessMap:z,specularMap:$,specularColorMap:q,specularIntensityMap:st,transmission:It,transmissionMap:pt,thicknessMap:gt,gradientMap:xt,opaque:S.transparent===!1&&S.blending===ks,alphaMap:et,alphaTest:L,alphaHash:j,combine:S.combine,mapUv:Vt&&g(S.map.channel),aoMapUv:Et&&g(S.aoMap.channel),lightMapUv:Nt&&g(S.lightMap.channel),bumpMapUv:Yt&&g(S.bumpMap.channel),normalMapUv:zt&&g(S.normalMap.channel),displacementMapUv:ye&&g(S.displacementMap.channel),emissiveMapUv:ie&&g(S.emissiveMap.channel),metalnessMapUv:D&&g(S.metalnessMap.channel),roughnessMapUv:T&&g(S.roughnessMap.channel),anisotropyMapUv:At&&g(S.anisotropyMap.channel),clearcoatMapUv:A&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:H&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:O&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:it&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:E&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:z&&g(S.sheenRoughnessMap.channel),specularMapUv:$&&g(S.specularMap.channel),specularColorMapUv:q&&g(S.specularColorMap.channel),specularIntensityMapUv:st&&g(S.specularIntensityMap.channel),transmissionMapUv:pt&&g(S.transmissionMap.channel),thicknessMapUv:gt&&g(S.thicknessMap.channel),alphaMapUv:et&&g(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(zt||ot),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,vertexUv1s:Mt,vertexUv2s:_t,vertexUv3s:Ut,pointsUvs:B.isPoints===!0&&!!Z.attributes.uv&&(Vt||et),fog:!!U,useFog:S.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:B.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:ft,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Bt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Vt&&S.map.isVideoTexture===!0&&xe.getTransfer(S.map.colorSpace)===Re,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Cn,flipSided:S.side===an,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:Q&&S.extensions.derivatives===!0,extensionFragDepth:Q&&S.extensions.fragDepth===!0,extensionDrawBuffers:Q&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:Q&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Q&&S.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function d(S){let R=[];if(S.shaderID?R.push(S.shaderID):(R.push(S.customVertexShaderID),R.push(S.customFragmentShaderID)),S.defines!==void 0)for(let F in S.defines)R.push(F),R.push(S.defines[F]);return S.isRawShaderMaterial===!1&&(y(R,S),x(R,S),R.push(i.outputColorSpace)),R.push(S.customProgramCacheKey),R.join()}function y(S,R){S.push(R.precision),S.push(R.outputColorSpace),S.push(R.envMapMode),S.push(R.envMapCubeUVHeight),S.push(R.mapUv),S.push(R.alphaMapUv),S.push(R.lightMapUv),S.push(R.aoMapUv),S.push(R.bumpMapUv),S.push(R.normalMapUv),S.push(R.displacementMapUv),S.push(R.emissiveMapUv),S.push(R.metalnessMapUv),S.push(R.roughnessMapUv),S.push(R.anisotropyMapUv),S.push(R.clearcoatMapUv),S.push(R.clearcoatNormalMapUv),S.push(R.clearcoatRoughnessMapUv),S.push(R.iridescenceMapUv),S.push(R.iridescenceThicknessMapUv),S.push(R.sheenColorMapUv),S.push(R.sheenRoughnessMapUv),S.push(R.specularMapUv),S.push(R.specularColorMapUv),S.push(R.specularIntensityMapUv),S.push(R.transmissionMapUv),S.push(R.thicknessMapUv),S.push(R.combine),S.push(R.fogExp2),S.push(R.sizeAttenuation),S.push(R.morphTargetsCount),S.push(R.morphAttributeCount),S.push(R.numDirLights),S.push(R.numPointLights),S.push(R.numSpotLights),S.push(R.numSpotLightMaps),S.push(R.numHemiLights),S.push(R.numRectAreaLights),S.push(R.numDirLightShadows),S.push(R.numPointLightShadows),S.push(R.numSpotLightShadows),S.push(R.numSpotLightShadowsWithMaps),S.push(R.numLightProbes),S.push(R.shadowMapType),S.push(R.toneMapping),S.push(R.numClippingPlanes),S.push(R.numClipIntersection),S.push(R.depthPacking)}function x(S,R){a.disableAll(),R.isWebGL2&&a.enable(0),R.supportsVertexTextures&&a.enable(1),R.instancing&&a.enable(2),R.instancingColor&&a.enable(3),R.matcap&&a.enable(4),R.envMap&&a.enable(5),R.normalMapObjectSpace&&a.enable(6),R.normalMapTangentSpace&&a.enable(7),R.clearcoat&&a.enable(8),R.iridescence&&a.enable(9),R.alphaTest&&a.enable(10),R.vertexColors&&a.enable(11),R.vertexAlphas&&a.enable(12),R.vertexUv1s&&a.enable(13),R.vertexUv2s&&a.enable(14),R.vertexUv3s&&a.enable(15),R.vertexTangents&&a.enable(16),R.anisotropy&&a.enable(17),R.alphaHash&&a.enable(18),R.batching&&a.enable(19),S.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.skinning&&a.enable(4),R.morphTargets&&a.enable(5),R.morphNormals&&a.enable(6),R.morphColors&&a.enable(7),R.premultipliedAlpha&&a.enable(8),R.shadowMapEnabled&&a.enable(9),R.useLegacyLights&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),S.push(a.mask)}function _(S){let R=v[S.type],F;if(R){let G=ti[R];F=ud.clone(G.uniforms)}else F=S.uniforms;return F}function b(S,R){let F;for(let G=0,B=l.length;G<B;G++){let U=l[G];if(U.cacheKey===R){F=U,++F.usedTimes;break}}return F===void 0&&(F=new yg(i,R,S,r),l.push(F)),F}function M(S){if(--S.usedTimes===0){let R=l.indexOf(S);l[R]=l[l.length-1],l.pop(),S.destroy()}}function w(S){c.remove(S)}function k(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:b,releaseProgram:M,releaseShaderCache:w,programs:l,dispose:k}}function Sg(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function wg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Th(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ah(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,p,v,g,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=v,d.renderOrder=u.renderOrder,d.z=g,d.group=m),t++,d}function a(u,f,p,v,g,m){let d=o(u,f,p,v,g,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(u,f,p,v,g,m){let d=o(u,f,p,v,g,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||wg),n.length>1&&n.sort(f||Th),s.length>1&&s.sort(f||Th)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Eg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ah,i.set(n,[o])):s>=r.length?(o=new Ah,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Tg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new Zt};break;case"SpotLight":e={position:new V,direction:new V,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function Ag(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Rg=0;function Cg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Pg(i,t){let e=new Tg,n=Ag(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new V);let r=new V,o=new be,a=new be;function c(h,u){let f=0,p=0,v=0;for(let G=0;G<9;G++)s.probe[G].set(0,0,0);let g=0,m=0,d=0,y=0,x=0,_=0,b=0,M=0,w=0,k=0,S=0;h.sort(Cg);let R=u===!0?Math.PI:1;for(let G=0,B=h.length;G<B;G++){let U=h[G],Z=U.color,P=U.intensity,Y=U.distance,X=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)f+=Z.r*P*R,p+=Z.g*P*R,v+=Z.b*P*R;else if(U.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(U.sh.coefficients[W],P);S++}else if(U.isDirectionalLight){let W=e.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity*R),U.castShadow){let rt=U.shadow,ut=n.get(U);ut.shadowBias=rt.bias,ut.shadowNormalBias=rt.normalBias,ut.shadowRadius=rt.radius,ut.shadowMapSize=rt.mapSize,s.directionalShadow[g]=ut,s.directionalShadowMap[g]=X,s.directionalShadowMatrix[g]=U.shadow.matrix,_++}s.directional[g]=W,g++}else if(U.isSpotLight){let W=e.get(U);W.position.setFromMatrixPosition(U.matrixWorld),W.color.copy(Z).multiplyScalar(P*R),W.distance=Y,W.coneCos=Math.cos(U.angle),W.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),W.decay=U.decay,s.spot[d]=W;let rt=U.shadow;if(U.map&&(s.spotLightMap[w]=U.map,w++,rt.updateMatrices(U),U.castShadow&&k++),s.spotLightMatrix[d]=rt.matrix,U.castShadow){let ut=n.get(U);ut.shadowBias=rt.bias,ut.shadowNormalBias=rt.normalBias,ut.shadowRadius=rt.radius,ut.shadowMapSize=rt.mapSize,s.spotShadow[d]=ut,s.spotShadowMap[d]=X,M++}d++}else if(U.isRectAreaLight){let W=e.get(U);W.color.copy(Z).multiplyScalar(P),W.halfWidth.set(U.width*.5,0,0),W.halfHeight.set(0,U.height*.5,0),s.rectArea[y]=W,y++}else if(U.isPointLight){let W=e.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity*R),W.distance=U.distance,W.decay=U.decay,U.castShadow){let rt=U.shadow,ut=n.get(U);ut.shadowBias=rt.bias,ut.shadowNormalBias=rt.normalBias,ut.shadowRadius=rt.radius,ut.shadowMapSize=rt.mapSize,ut.shadowCameraNear=rt.camera.near,ut.shadowCameraFar=rt.camera.far,s.pointShadow[m]=ut,s.pointShadowMap[m]=X,s.pointShadowMatrix[m]=U.shadow.matrix,b++}s.point[m]=W,m++}else if(U.isHemisphereLight){let W=e.get(U);W.skyColor.copy(U.color).multiplyScalar(P*R),W.groundColor.copy(U.groundColor).multiplyScalar(P*R),s.hemi[x]=W,x++}}y>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_FLOAT_1,s.rectAreaLTC2=Rt.LTC_FLOAT_2):(s.rectAreaLTC1=Rt.LTC_HALF_1,s.rectAreaLTC2=Rt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_FLOAT_1,s.rectAreaLTC2=Rt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_HALF_1,s.rectAreaLTC2=Rt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=p,s.ambient[2]=v;let F=s.hash;(F.directionalLength!==g||F.pointLength!==m||F.spotLength!==d||F.rectAreaLength!==y||F.hemiLength!==x||F.numDirectionalShadows!==_||F.numPointShadows!==b||F.numSpotShadows!==M||F.numSpotMaps!==w||F.numLightProbes!==S)&&(s.directional.length=g,s.spot.length=d,s.rectArea.length=y,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=_,s.directionalShadowMap.length=_,s.pointShadow.length=b,s.pointShadowMap.length=b,s.spotShadow.length=M,s.spotShadowMap.length=M,s.directionalShadowMatrix.length=_,s.pointShadowMatrix.length=b,s.spotLightMatrix.length=M+w-k,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=k,s.numLightProbes=S,F.directionalLength=g,F.pointLength=m,F.spotLength=d,F.rectAreaLength=y,F.hemiLength=x,F.numDirectionalShadows=_,F.numPointShadows=b,F.numSpotShadows=M,F.numSpotMaps=w,F.numLightProbes=S,s.version=Rg++)}function l(h,u){let f=0,p=0,v=0,g=0,m=0,d=u.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let _=h[y];if(_.isDirectionalLight){let b=s.directional[f];b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(d),f++}else if(_.isSpotLight){let b=s.spot[v];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(d),b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(d),v++}else if(_.isRectAreaLight){let b=s.rectArea[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(d),a.identity(),o.copy(_.matrixWorld),o.premultiply(d),a.extractRotation(o),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let b=s.point[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(d),p++}else if(_.isHemisphereLight){let b=s.hemi[m];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(d),m++}}}return{setup:c,setupView:l,state:s}}function Rh(i,t){let e=new Pg(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Lg(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new Rh(i,t),e.set(r,[c])):o>=a.length?(c=new Rh(i,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var Sr=class extends Ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fc=class extends Ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ig=`void main() {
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
}`;function Ng(i,t,e){let n=new Mr,s=new Xt,r=new Xt,o=new Ve,a=new Sr({depthPacking:Nc}),c=new fc,l={},h=e.maxTextureSize,u={[ni]:an,[an]:ni,[Cn]:Cn},f=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:Ig,fragmentShader:Dg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let v=new cn;v.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new _e(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vo;let d=this.type;this.render=function(M,w,k){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let S=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Ii),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let B=d!==xi&&this.type===xi,U=d===xi&&this.type!==xi;for(let Z=0,P=M.length;Z<P;Z++){let Y=M[Z],X=Y.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let W=X.getFrameExtents();if(s.multiply(W),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,X.mapSize.y=r.y)),X.map===null||B===!0||U===!0){let ut=this.type!==xi?{minFilter:mn,magFilter:mn}:{};X.map!==null&&X.map.dispose(),X.map=new Mn(s.x,s.y,ut),X.map.texture.name=Y.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let rt=X.getViewportCount();for(let ut=0;ut<rt;ut++){let ft=X.getViewport(ut);o.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),G.viewport(o),X.updateMatrices(Y,ut),n=X.getFrustum(),_(w,k,X.camera,Y,this.type)}X.isPointLightShadow!==!0&&this.type===xi&&y(X,k),X.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(S,R,F)};function y(M,w){let k=t.update(g);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Mn(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(w,null,k,f,g,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(w,null,k,p,g,null)}function x(M,w,k,S){let R=null,F=k.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(F!==void 0)R=F;else if(R=k.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let G=R.uuid,B=w.uuid,U=l[G];U===void 0&&(U={},l[G]=U);let Z=U[B];Z===void 0&&(Z=R.clone(),U[B]=Z,w.addEventListener("dispose",b)),R=Z}if(R.visible=w.visible,R.wireframe=w.wireframe,S===xi?R.side=w.shadowSide!==null?w.shadowSide:w.side:R.side=w.shadowSide!==null?w.shadowSide:u[w.side],R.alphaMap=w.alphaMap,R.alphaTest=w.alphaTest,R.map=w.map,R.clipShadows=w.clipShadows,R.clippingPlanes=w.clippingPlanes,R.clipIntersection=w.clipIntersection,R.displacementMap=w.displacementMap,R.displacementScale=w.displacementScale,R.displacementBias=w.displacementBias,R.wireframeLinewidth=w.wireframeLinewidth,R.linewidth=w.linewidth,k.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let G=i.properties.get(R);G.light=k}return R}function _(M,w,k,S,R){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===xi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,M.matrixWorld);let B=t.update(M),U=M.material;if(Array.isArray(U)){let Z=B.groups;for(let P=0,Y=Z.length;P<Y;P++){let X=Z[P],W=U[X.materialIndex];if(W&&W.visible){let rt=x(M,W,S,R);M.onBeforeShadow(i,M,w,k,B,rt,X),i.renderBufferDirect(k,null,B,rt,M,X),M.onAfterShadow(i,M,w,k,B,rt,X)}}}else if(U.visible){let Z=x(M,U,S,R);M.onBeforeShadow(i,M,w,k,B,Z,null),i.renderBufferDirect(k,null,B,Z,M,null),M.onAfterShadow(i,M,w,k,B,Z,null)}}let G=M.children;for(let B=0,U=G.length;B<U;B++)_(G[B],w,k,S,R)}function b(M){M.target.removeEventListener("dispose",b);for(let k in l){let S=l[k],R=M.target.uuid;R in S&&(S[R].dispose(),delete S[R])}}}function Ug(i,t,e){let n=e.isWebGL2;function s(){let L=!1,j=new Ve,Q=null,Mt=new Ve(0,0,0,0);return{setMask:function(_t){Q!==_t&&!L&&(i.colorMask(_t,_t,_t,_t),Q=_t)},setLocked:function(_t){L=_t},setClear:function(_t,Ut,Bt,te,re){re===!0&&(_t*=te,Ut*=te,Bt*=te),j.set(_t,Ut,Bt,te),Mt.equals(j)===!1&&(i.clearColor(_t,Ut,Bt,te),Mt.copy(j))},reset:function(){L=!1,Q=null,Mt.set(-1,0,0,0)}}}function r(){let L=!1,j=null,Q=null,Mt=null;return{setTest:function(_t){_t?qt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(_t){j!==_t&&!L&&(i.depthMask(_t),j=_t)},setFunc:function(_t){if(Q!==_t){switch(_t){case ef:i.depthFunc(i.NEVER);break;case nf:i.depthFunc(i.ALWAYS);break;case sf:i.depthFunc(i.LESS);break;case vo:i.depthFunc(i.LEQUAL);break;case rf:i.depthFunc(i.EQUAL);break;case of:i.depthFunc(i.GEQUAL);break;case af:i.depthFunc(i.GREATER);break;case cf:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=_t}},setLocked:function(_t){L=_t},setClear:function(_t){Mt!==_t&&(i.clearDepth(_t),Mt=_t)},reset:function(){L=!1,j=null,Q=null,Mt=null}}}function o(){let L=!1,j=null,Q=null,Mt=null,_t=null,Ut=null,Bt=null,te=null,re=null;return{setTest:function(se){L||(se?qt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(se){j!==se&&!L&&(i.stencilMask(se),j=se)},setFunc:function(se,pe,ce){(Q!==se||Mt!==pe||_t!==ce)&&(i.stencilFunc(se,pe,ce),Q=se,Mt=pe,_t=ce)},setOp:function(se,pe,ce){(Ut!==se||Bt!==pe||te!==ce)&&(i.stencilOp(se,pe,ce),Ut=se,Bt=pe,te=ce)},setLocked:function(se){L=se},setClear:function(se){re!==se&&(i.clearStencil(se),re=se)},reset:function(){L=!1,j=null,Q=null,Mt=null,_t=null,Ut=null,Bt=null,te=null,re=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,u=new WeakMap,f={},p={},v=new WeakMap,g=[],m=null,d=!1,y=null,x=null,_=null,b=null,M=null,w=null,k=null,S=new Zt(0,0,0),R=0,F=!1,G=null,B=null,U=null,Z=null,P=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,W=0,rt=i.getParameter(i.VERSION);rt.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(rt)[1]),X=W>=1):rt.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),X=W>=2);let ut=null,ft={},K=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),Tt=new Ve().fromArray(K),Pt=new Ve().fromArray(mt);function Lt(L,j,Q,Mt){let _t=new Uint8Array(4),Ut=i.createTexture();i.bindTexture(L,Ut),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<Q;Bt++)n&&(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)?i.texImage3D(j,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(j+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return Ut}let Wt={};Wt[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Wt[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Wt[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Wt[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),qt(i.DEPTH_TEST),c.setFunc(vo),ie(!1),D(al),qt(i.CULL_FACE),zt(Ii);function qt(L){f[L]!==!0&&(i.enable(L),f[L]=!0)}function Vt(L){f[L]!==!1&&(i.disable(L),f[L]=!1)}function ue(L,j){return p[L]!==j?(i.bindFramebuffer(L,j),p[L]=j,n&&(L===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=j),L===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=j)),!0):!1}function nt(L,j){let Q=g,Mt=!1;if(L)if(Q=v.get(j),Q===void 0&&(Q=[],v.set(j,Q)),L.isWebGLMultipleRenderTargets){let _t=L.texture;if(Q.length!==_t.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let Ut=0,Bt=_t.length;Ut<Bt;Ut++)Q[Ut]=i.COLOR_ATTACHMENT0+Ut;Q.length=_t.length,Mt=!0}}else Q[0]!==i.COLOR_ATTACHMENT0&&(Q[0]=i.COLOR_ATTACHMENT0,Mt=!0);else Q[0]!==i.BACK&&(Q[0]=i.BACK,Mt=!0);Mt&&(e.isWebGL2?i.drawBuffers(Q):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Q))}function Et(L){return m!==L?(i.useProgram(L),m=L,!0):!1}let Nt={[_i]:i.FUNC_ADD,[Vu]:i.FUNC_SUBTRACT,[Gu]:i.FUNC_REVERSE_SUBTRACT};if(n)Nt[ul]=i.MIN,Nt[fl]=i.MAX;else{let L=t.get("EXT_blend_minmax");L!==null&&(Nt[ul]=L.MIN_EXT,Nt[fl]=L.MAX_EXT)}let Yt={[Cr]:i.ZERO,[Qs]:i.ONE,[Wu]:i.SRC_COLOR,[ts]:i.SRC_ALPHA,[Ku]:i.SRC_ALPHA_SATURATE,[$u]:i.DST_COLOR,[qu]:i.DST_ALPHA,[Xu]:i.ONE_MINUS_SRC_COLOR,[es]:i.ONE_MINUS_SRC_ALPHA,[Zu]:i.ONE_MINUS_DST_COLOR,[Yu]:i.ONE_MINUS_DST_ALPHA,[Ju]:i.CONSTANT_COLOR,[ju]:i.ONE_MINUS_CONSTANT_COLOR,[Qu]:i.CONSTANT_ALPHA,[tf]:i.ONE_MINUS_CONSTANT_ALPHA};function zt(L,j,Q,Mt,_t,Ut,Bt,te,re,se){if(L===Ii){d===!0&&(Vt(i.BLEND),d=!1);return}if(d===!1&&(qt(i.BLEND),d=!0),L!==Rr){if(L!==y||se!==F){if((x!==_i||M!==_i)&&(i.blendEquation(i.FUNC_ADD),x=_i,M=_i),se)switch(L){case ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cl:i.blendFunc(i.ONE,i.ONE);break;case ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}_=null,b=null,w=null,k=null,S.set(0,0,0),R=0,y=L,F=se}return}_t=_t||j,Ut=Ut||Q,Bt=Bt||Mt,(j!==x||_t!==M)&&(i.blendEquationSeparate(Nt[j],Nt[_t]),x=j,M=_t),(Q!==_||Mt!==b||Ut!==w||Bt!==k)&&(i.blendFuncSeparate(Yt[Q],Yt[Mt],Yt[Ut],Yt[Bt]),_=Q,b=Mt,w=Ut,k=Bt),(te.equals(S)===!1||re!==R)&&(i.blendColor(te.r,te.g,te.b,re),S.copy(te),R=re),y=L,F=!1}function ye(L,j){L.side===Cn?Vt(i.CULL_FACE):qt(i.CULL_FACE);let Q=L.side===an;j&&(Q=!Q),ie(Q),L.blending===ks&&L.transparent===!1?zt(Ii):zt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),c.setFunc(L.depthFunc),c.setTest(L.depthTest),c.setMask(L.depthWrite),a.setMask(L.colorWrite);let Mt=L.stencilWrite;l.setTest(Mt),Mt&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ot(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?qt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(L){G!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),G=L)}function D(L){L!==Bu?(qt(i.CULL_FACE),L!==B&&(L===al?i.cullFace(i.BACK):L===ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),B=L}function T(L){L!==U&&(X&&i.lineWidth(L),U=L)}function ot(L,j,Q){L?(qt(i.POLYGON_OFFSET_FILL),(Z!==j||P!==Q)&&(i.polygonOffset(j,Q),Z=j,P=Q)):Vt(i.POLYGON_OFFSET_FILL)}function yt(L){L?qt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function vt(L){L===void 0&&(L=i.TEXTURE0+Y-1),ut!==L&&(i.activeTexture(L),ut=L)}function bt(L,j,Q){Q===void 0&&(ut===null?Q=i.TEXTURE0+Y-1:Q=ut);let Mt=ft[Q];Mt===void 0&&(Mt={type:void 0,texture:void 0},ft[Q]=Mt),(Mt.type!==L||Mt.texture!==j)&&(ut!==Q&&(i.activeTexture(Q),ut=Q),i.bindTexture(L,j||Wt[L]),Mt.type=L,Mt.texture=j)}function It(){let L=ft[ut];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function At(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function A(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function H(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function O(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function it(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function E(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function z(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function st(L){Tt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Tt.copy(L))}function pt(L){Pt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Pt.copy(L))}function gt(L,j){let Q=u.get(j);Q===void 0&&(Q=new WeakMap,u.set(j,Q));let Mt=Q.get(L);Mt===void 0&&(Mt=i.getUniformBlockIndex(j,L.name),Q.set(L,Mt))}function xt(L,j){let Mt=u.get(j).get(L);h.get(j)!==Mt&&(i.uniformBlockBinding(j,Mt,L.__bindingPointIndex),h.set(j,Mt))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},ut=null,ft={},p={},v=new WeakMap,g=[],m=null,d=!1,y=null,x=null,_=null,b=null,M=null,w=null,k=null,S=new Zt(0,0,0),R=0,F=!1,G=null,B=null,U=null,Z=null,P=null,Tt.set(0,0,i.canvas.width,i.canvas.height),Pt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:qt,disable:Vt,bindFramebuffer:ue,drawBuffers:nt,useProgram:Et,setBlending:zt,setMaterial:ye,setFlipSided:ie,setCullFace:D,setLineWidth:T,setPolygonOffset:ot,setScissorTest:yt,activeTexture:vt,bindTexture:bt,unbindTexture:It,compressedTexImage2D:At,compressedTexImage3D:A,texImage2D:$,texImage3D:q,updateUBOMapping:gt,uniformBlockBinding:xt,texStorage2D:E,texStorage3D:z,texSubImage2D:H,texSubImage3D:J,compressedTexSubImage2D:O,compressedTexSubImage3D:it,scissor:st,viewport:pt,reset:et}}function Og(i,t,e,n,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,T){return p?new OffscreenCanvas(D,T):Ao("canvas")}function g(D,T,ot,yt){let vt=1;if((D.width>yt||D.height>yt)&&(vt=yt/Math.max(D.width,D.height)),vt<1||T===!0)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap){let bt=T?To:Math.floor,It=bt(vt*D.width),At=bt(vt*D.height);u===void 0&&(u=v(It,At));let A=ot?v(It,At):u;return A.width=It,A.height=At,A.getContext("2d").drawImage(D,0,0,It,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+It+"x"+At+")."),A}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),D;return D}function m(D){return ec(D.width)&&ec(D.height)}function d(D){return a?!1:D.wrapS!==qn||D.wrapT!==qn||D.minFilter!==mn&&D.minFilter!==gn}function y(D,T){return D.generateMipmaps&&T&&D.minFilter!==mn&&D.minFilter!==gn}function x(D){i.generateMipmap(D)}function _(D,T,ot,yt,vt=!1){if(a===!1)return T;if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let bt=T;if(T===i.RED&&(ot===i.FLOAT&&(bt=i.R32F),ot===i.HALF_FLOAT&&(bt=i.R16F),ot===i.UNSIGNED_BYTE&&(bt=i.R8)),T===i.RED_INTEGER&&(ot===i.UNSIGNED_BYTE&&(bt=i.R8UI),ot===i.UNSIGNED_SHORT&&(bt=i.R16UI),ot===i.UNSIGNED_INT&&(bt=i.R32UI),ot===i.BYTE&&(bt=i.R8I),ot===i.SHORT&&(bt=i.R16I),ot===i.INT&&(bt=i.R32I)),T===i.RG&&(ot===i.FLOAT&&(bt=i.RG32F),ot===i.HALF_FLOAT&&(bt=i.RG16F),ot===i.UNSIGNED_BYTE&&(bt=i.RG8)),T===i.RGBA){let It=vt?Mo:xe.getTransfer(yt);ot===i.FLOAT&&(bt=i.RGBA32F),ot===i.HALF_FLOAT&&(bt=i.RGBA16F),ot===i.UNSIGNED_BYTE&&(bt=It===Re?i.SRGB8_ALPHA8:i.RGBA8),ot===i.UNSIGNED_SHORT_4_4_4_4&&(bt=i.RGBA4),ot===i.UNSIGNED_SHORT_5_5_5_1&&(bt=i.RGB5_A1)}return(bt===i.R16F||bt===i.R32F||bt===i.RG16F||bt===i.RG32F||bt===i.RGBA16F||bt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),bt}function b(D,T,ot){return y(D,ot)===!0||D.isFramebufferTexture&&D.minFilter!==mn&&D.minFilter!==gn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function M(D){return D===mn||D===dl||D===ga?i.NEAREST:i.LINEAR}function w(D){let T=D.target;T.removeEventListener("dispose",w),S(T),T.isVideoTexture&&h.delete(T)}function k(D){let T=D.target;T.removeEventListener("dispose",k),F(T)}function S(D){let T=n.get(D);if(T.__webglInit===void 0)return;let ot=D.source,yt=f.get(ot);if(yt){let vt=yt[T.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&R(D),Object.keys(yt).length===0&&f.delete(ot)}n.remove(D)}function R(D){let T=n.get(D);i.deleteTexture(T.__webglTexture);let ot=D.source,yt=f.get(ot);delete yt[T.__cacheKey],o.memory.textures--}function F(D){let T=D.texture,ot=n.get(D),yt=n.get(T);if(yt.__webglTexture!==void 0&&(i.deleteTexture(yt.__webglTexture),o.memory.textures--),D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(ot.__webglFramebuffer[vt]))for(let bt=0;bt<ot.__webglFramebuffer[vt].length;bt++)i.deleteFramebuffer(ot.__webglFramebuffer[vt][bt]);else i.deleteFramebuffer(ot.__webglFramebuffer[vt]);ot.__webglDepthbuffer&&i.deleteRenderbuffer(ot.__webglDepthbuffer[vt])}else{if(Array.isArray(ot.__webglFramebuffer))for(let vt=0;vt<ot.__webglFramebuffer.length;vt++)i.deleteFramebuffer(ot.__webglFramebuffer[vt]);else i.deleteFramebuffer(ot.__webglFramebuffer);if(ot.__webglDepthbuffer&&i.deleteRenderbuffer(ot.__webglDepthbuffer),ot.__webglMultisampledFramebuffer&&i.deleteFramebuffer(ot.__webglMultisampledFramebuffer),ot.__webglColorRenderbuffer)for(let vt=0;vt<ot.__webglColorRenderbuffer.length;vt++)ot.__webglColorRenderbuffer[vt]&&i.deleteRenderbuffer(ot.__webglColorRenderbuffer[vt]);ot.__webglDepthRenderbuffer&&i.deleteRenderbuffer(ot.__webglDepthRenderbuffer)}if(D.isWebGLMultipleRenderTargets)for(let vt=0,bt=T.length;vt<bt;vt++){let It=n.get(T[vt]);It.__webglTexture&&(i.deleteTexture(It.__webglTexture),o.memory.textures--),n.remove(T[vt])}n.remove(T),n.remove(D)}let G=0;function B(){G=0}function U(){let D=G;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),G+=1,D}function Z(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function P(D,T){let ot=n.get(D);if(D.isVideoTexture&&ye(D),D.isRenderTargetTexture===!1&&D.version>0&&ot.__version!==D.version){let yt=D.image;if(yt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(ot,D,T);return}}e.bindTexture(i.TEXTURE_2D,ot.__webglTexture,i.TEXTURE0+T)}function Y(D,T){let ot=n.get(D);if(D.version>0&&ot.__version!==D.version){Tt(ot,D,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,ot.__webglTexture,i.TEXTURE0+T)}function X(D,T){let ot=n.get(D);if(D.version>0&&ot.__version!==D.version){Tt(ot,D,T);return}e.bindTexture(i.TEXTURE_3D,ot.__webglTexture,i.TEXTURE0+T)}function W(D,T){let ot=n.get(D);if(D.version>0&&ot.__version!==D.version){Pt(ot,D,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture,i.TEXTURE0+T)}let rt={[ja]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},ut={[mn]:i.NEAREST,[dl]:i.NEAREST_MIPMAP_NEAREST,[ga]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[xf]:i.LINEAR_MIPMAP_NEAREST,[_r]:i.LINEAR_MIPMAP_LINEAR},ft={[Rf]:i.NEVER,[Nf]:i.ALWAYS,[Cf]:i.LESS,[Kh]:i.LEQUAL,[Pf]:i.EQUAL,[Df]:i.GEQUAL,[Lf]:i.GREATER,[If]:i.NOTEQUAL};function K(D,T,ot){if(ot?(i.texParameteri(D,i.TEXTURE_WRAP_S,rt[T.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,rt[T.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,rt[T.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ut[T.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ut[T.minFilter])):(i.texParameteri(D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(T.wrapS!==qn||T.wrapT!==qn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(D,i.TEXTURE_MAG_FILTER,M(T.magFilter)),i.texParameteri(D,i.TEXTURE_MIN_FILTER,M(T.minFilter)),T.minFilter!==mn&&T.minFilter!==gn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ft[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let yt=t.get("EXT_texture_filter_anisotropic");if(T.magFilter===mn||T.minFilter!==ga&&T.minFilter!==_r||T.type===Li&&t.has("OES_texture_float_linear")===!1||a===!1&&T.type===ns&&t.has("OES_texture_half_float_linear")===!1)return;(T.anisotropy>1||n.get(T).__currentAnisotropy)&&(i.texParameterf(D,yt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy)}}function mt(D,T){let ot=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",w));let yt=T.source,vt=f.get(yt);vt===void 0&&(vt={},f.set(yt,vt));let bt=Z(T);if(bt!==D.__cacheKey){vt[bt]===void 0&&(vt[bt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ot=!0),vt[bt].usedTimes++;let It=vt[D.__cacheKey];It!==void 0&&(vt[D.__cacheKey].usedTimes--,It.usedTimes===0&&R(T)),D.__cacheKey=bt,D.__webglTexture=vt[bt].texture}return ot}function Tt(D,T,ot){let yt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(yt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(yt=i.TEXTURE_3D);let vt=mt(D,T),bt=T.source;e.bindTexture(yt,D.__webglTexture,i.TEXTURE0+ot);let It=n.get(bt);if(bt.version!==It.__version||vt===!0){e.activeTexture(i.TEXTURE0+ot);let At=xe.getPrimaries(xe.workingColorSpace),A=T.colorSpace===Bn?null:xe.getPrimaries(T.colorSpace),H=T.colorSpace===Bn||At===A?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let J=d(T)&&m(T.image)===!1,O=g(T.image,J,!1,s.maxTextureSize);O=ie(T,O);let it=m(O)||a,E=r.convert(T.format,T.colorSpace),z=r.convert(T.type),$=_(T.internalFormat,E,z,T.colorSpace,T.isVideoTexture);K(yt,T,it);let q,st=T.mipmaps,pt=a&&T.isVideoTexture!==!0&&$!==Yh,gt=It.__version===void 0||vt===!0,xt=b(T,O,it);if(T.isDepthTexture)$=i.DEPTH_COMPONENT,a?T.type===Li?$=i.DEPTH_COMPONENT32F:T.type===ei?$=i.DEPTH_COMPONENT24:T.type===Ji?$=i.DEPTH24_STENCIL8:$=i.DEPTH_COMPONENT16:T.type===Li&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===ji&&$===i.DEPTH_COMPONENT&&T.type!==Dc&&T.type!==ei&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=ei,z=r.convert(T.type)),T.format===Xs&&$===i.DEPTH_COMPONENT&&($=i.DEPTH_STENCIL,T.type!==Ji&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=Ji,z=r.convert(T.type))),gt&&(pt?e.texStorage2D(i.TEXTURE_2D,1,$,O.width,O.height):e.texImage2D(i.TEXTURE_2D,0,$,O.width,O.height,0,E,z,null));else if(T.isDataTexture)if(st.length>0&&it){pt&&gt&&e.texStorage2D(i.TEXTURE_2D,xt,$,st[0].width,st[0].height);for(let et=0,L=st.length;et<L;et++)q=st[et],pt?e.texSubImage2D(i.TEXTURE_2D,et,0,0,q.width,q.height,E,z,q.data):e.texImage2D(i.TEXTURE_2D,et,$,q.width,q.height,0,E,z,q.data);T.generateMipmaps=!1}else pt?(gt&&e.texStorage2D(i.TEXTURE_2D,xt,$,O.width,O.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,O.width,O.height,E,z,O.data)):e.texImage2D(i.TEXTURE_2D,0,$,O.width,O.height,0,E,z,O.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){pt&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,$,st[0].width,st[0].height,O.depth);for(let et=0,L=st.length;et<L;et++)q=st[et],T.format!==Yn?E!==null?pt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,q.width,q.height,O.depth,E,q.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,$,q.width,q.height,O.depth,0,q.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,q.width,q.height,O.depth,E,z,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,$,q.width,q.height,O.depth,0,E,z,q.data)}else{pt&&gt&&e.texStorage2D(i.TEXTURE_2D,xt,$,st[0].width,st[0].height);for(let et=0,L=st.length;et<L;et++)q=st[et],T.format!==Yn?E!==null?pt?e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,q.width,q.height,E,q.data):e.compressedTexImage2D(i.TEXTURE_2D,et,$,q.width,q.height,0,q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?e.texSubImage2D(i.TEXTURE_2D,et,0,0,q.width,q.height,E,z,q.data):e.texImage2D(i.TEXTURE_2D,et,$,q.width,q.height,0,E,z,q.data)}else if(T.isDataArrayTexture)pt?(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,$,O.width,O.height,O.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,E,z,O.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,$,O.width,O.height,O.depth,0,E,z,O.data);else if(T.isData3DTexture)pt?(gt&&e.texStorage3D(i.TEXTURE_3D,xt,$,O.width,O.height,O.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,E,z,O.data)):e.texImage3D(i.TEXTURE_3D,0,$,O.width,O.height,O.depth,0,E,z,O.data);else if(T.isFramebufferTexture){if(gt)if(pt)e.texStorage2D(i.TEXTURE_2D,xt,$,O.width,O.height);else{let et=O.width,L=O.height;for(let j=0;j<xt;j++)e.texImage2D(i.TEXTURE_2D,j,$,et,L,0,E,z,null),et>>=1,L>>=1}}else if(st.length>0&&it){pt&&gt&&e.texStorage2D(i.TEXTURE_2D,xt,$,st[0].width,st[0].height);for(let et=0,L=st.length;et<L;et++)q=st[et],pt?e.texSubImage2D(i.TEXTURE_2D,et,0,0,E,z,q):e.texImage2D(i.TEXTURE_2D,et,$,E,z,q);T.generateMipmaps=!1}else pt?(gt&&e.texStorage2D(i.TEXTURE_2D,xt,$,O.width,O.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,E,z,O)):e.texImage2D(i.TEXTURE_2D,0,$,E,z,O);y(T,it)&&x(yt),It.__version=bt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Pt(D,T,ot){if(T.image.length!==6)return;let yt=mt(D,T),vt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+ot);let bt=n.get(vt);if(vt.version!==bt.__version||yt===!0){e.activeTexture(i.TEXTURE0+ot);let It=xe.getPrimaries(xe.workingColorSpace),At=T.colorSpace===Bn?null:xe.getPrimaries(T.colorSpace),A=T.colorSpace===Bn||It===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,A);let H=T.isCompressedTexture||T.image[0].isCompressedTexture,J=T.image[0]&&T.image[0].isDataTexture,O=[];for(let et=0;et<6;et++)!H&&!J?O[et]=g(T.image[et],!1,!0,s.maxCubemapSize):O[et]=J?T.image[et].image:T.image[et],O[et]=ie(T,O[et]);let it=O[0],E=m(it)||a,z=r.convert(T.format,T.colorSpace),$=r.convert(T.type),q=_(T.internalFormat,z,$,T.colorSpace),st=a&&T.isVideoTexture!==!0,pt=bt.__version===void 0||yt===!0,gt=b(T,it,E);K(i.TEXTURE_CUBE_MAP,T,E);let xt;if(H){st&&pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,q,it.width,it.height);for(let et=0;et<6;et++){xt=O[et].mipmaps;for(let L=0;L<xt.length;L++){let j=xt[L];T.format!==Yn?z!==null?st?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,L,0,0,j.width,j.height,z,j.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,L,q,j.width,j.height,0,j.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,L,0,0,j.width,j.height,z,$,j.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,L,q,j.width,j.height,0,z,$,j.data)}}}else{xt=T.mipmaps,st&&pt&&(xt.length>0&&gt++,e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,q,O[0].width,O[0].height));for(let et=0;et<6;et++)if(J){st?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,O[et].width,O[et].height,z,$,O[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,q,O[et].width,O[et].height,0,z,$,O[et].data);for(let L=0;L<xt.length;L++){let Q=xt[L].image[et].image;st?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,L+1,0,0,Q.width,Q.height,z,$,Q.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,L+1,q,Q.width,Q.height,0,z,$,Q.data)}}else{st?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,z,$,O[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,q,z,$,O[et]);for(let L=0;L<xt.length;L++){let j=xt[L];st?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,L+1,0,0,z,$,j.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,L+1,q,z,$,j.image[et])}}}y(T,E)&&x(i.TEXTURE_CUBE_MAP),bt.__version=vt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Lt(D,T,ot,yt,vt,bt){let It=r.convert(ot.format,ot.colorSpace),At=r.convert(ot.type),A=_(ot.internalFormat,It,At,ot.colorSpace);if(!n.get(T).__hasExternalTextures){let J=Math.max(1,T.width>>bt),O=Math.max(1,T.height>>bt);vt===i.TEXTURE_3D||vt===i.TEXTURE_2D_ARRAY?e.texImage3D(vt,bt,A,J,O,T.depth,0,It,At,null):e.texImage2D(vt,bt,A,J,O,0,It,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),zt(T)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,vt,n.get(ot).__webglTexture,0,Yt(T)):(vt===i.TEXTURE_2D||vt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,yt,vt,n.get(ot).__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(D,T,ot){if(i.bindRenderbuffer(i.RENDERBUFFER,D),T.depthBuffer&&!T.stencilBuffer){let yt=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(ot||zt(T)){let vt=T.depthTexture;vt&&vt.isDepthTexture&&(vt.type===Li?yt=i.DEPTH_COMPONENT32F:vt.type===ei&&(yt=i.DEPTH_COMPONENT24));let bt=Yt(T);zt(T)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,yt,T.width,T.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,yt,T.width,T.height)}else i.renderbufferStorage(i.RENDERBUFFER,yt,T.width,T.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,D)}else if(T.depthBuffer&&T.stencilBuffer){let yt=Yt(T);ot&&zt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,i.DEPTH24_STENCIL8,T.width,T.height):zt(T)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,i.DEPTH24_STENCIL8,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,D)}else{let yt=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let vt=0;vt<yt.length;vt++){let bt=yt[vt],It=r.convert(bt.format,bt.colorSpace),At=r.convert(bt.type),A=_(bt.internalFormat,It,At,bt.colorSpace),H=Yt(T);ot&&zt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,H,A,T.width,T.height):zt(T)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,H,A,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,A,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),P(T.depthTexture,0);let yt=n.get(T.depthTexture).__webglTexture,vt=Yt(T);if(T.depthTexture.format===ji)zt(T)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0);else if(T.depthTexture.format===Xs)zt(T)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function Vt(D){let T=n.get(D),ot=D.isWebGLCubeRenderTarget===!0;if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(ot)throw new Error("target.depthTexture not supported in Cube render targets");qt(T.__webglFramebuffer,D)}else if(ot){T.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[yt]),T.__webglDepthbuffer[yt]=i.createRenderbuffer(),Wt(T.__webglDepthbuffer[yt],D,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=i.createRenderbuffer(),Wt(T.__webglDepthbuffer,D,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(D,T,ot){let yt=n.get(D);T!==void 0&&Lt(yt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ot!==void 0&&Vt(D)}function nt(D){let T=D.texture,ot=n.get(D),yt=n.get(T);D.addEventListener("dispose",k),D.isWebGLMultipleRenderTargets!==!0&&(yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture()),yt.__version=T.version,o.memory.textures++);let vt=D.isWebGLCubeRenderTarget===!0,bt=D.isWebGLMultipleRenderTargets===!0,It=m(D)||a;if(vt){ot.__webglFramebuffer=[];for(let At=0;At<6;At++)if(a&&T.mipmaps&&T.mipmaps.length>0){ot.__webglFramebuffer[At]=[];for(let A=0;A<T.mipmaps.length;A++)ot.__webglFramebuffer[At][A]=i.createFramebuffer()}else ot.__webglFramebuffer[At]=i.createFramebuffer()}else{if(a&&T.mipmaps&&T.mipmaps.length>0){ot.__webglFramebuffer=[];for(let At=0;At<T.mipmaps.length;At++)ot.__webglFramebuffer[At]=i.createFramebuffer()}else ot.__webglFramebuffer=i.createFramebuffer();if(bt)if(s.drawBuffers){let At=D.texture;for(let A=0,H=At.length;A<H;A++){let J=n.get(At[A]);J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&D.samples>0&&zt(D)===!1){let At=bt?T:[T];ot.__webglMultisampledFramebuffer=i.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let A=0;A<At.length;A++){let H=At[A];ot.__webglColorRenderbuffer[A]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ot.__webglColorRenderbuffer[A]);let J=r.convert(H.format,H.colorSpace),O=r.convert(H.type),it=_(H.internalFormat,J,O,H.colorSpace,D.isXRRenderTarget===!0),E=Yt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,E,it,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+A,i.RENDERBUFFER,ot.__webglColorRenderbuffer[A])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(ot.__webglDepthRenderbuffer=i.createRenderbuffer(),Wt(ot.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,yt.__webglTexture),K(i.TEXTURE_CUBE_MAP,T,It);for(let At=0;At<6;At++)if(a&&T.mipmaps&&T.mipmaps.length>0)for(let A=0;A<T.mipmaps.length;A++)Lt(ot.__webglFramebuffer[At][A],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,A);else Lt(ot.__webglFramebuffer[At],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);y(T,It)&&x(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){let At=D.texture;for(let A=0,H=At.length;A<H;A++){let J=At[A],O=n.get(J);e.bindTexture(i.TEXTURE_2D,O.__webglTexture),K(i.TEXTURE_2D,J,It),Lt(ot.__webglFramebuffer,D,J,i.COLOR_ATTACHMENT0+A,i.TEXTURE_2D,0),y(J,It)&&x(i.TEXTURE_2D)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(a?At=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(At,yt.__webglTexture),K(At,T,It),a&&T.mipmaps&&T.mipmaps.length>0)for(let A=0;A<T.mipmaps.length;A++)Lt(ot.__webglFramebuffer[A],D,T,i.COLOR_ATTACHMENT0,At,A);else Lt(ot.__webglFramebuffer,D,T,i.COLOR_ATTACHMENT0,At,0);y(T,It)&&x(At),e.unbindTexture()}D.depthBuffer&&Vt(D)}function Et(D){let T=m(D)||a,ot=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let yt=0,vt=ot.length;yt<vt;yt++){let bt=ot[yt];if(y(bt,T)){let It=D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,At=n.get(bt).__webglTexture;e.bindTexture(It,At),x(It),e.unbindTexture()}}}function Nt(D){if(a&&D.samples>0&&zt(D)===!1){let T=D.isWebGLMultipleRenderTargets?D.texture:[D.texture],ot=D.width,yt=D.height,vt=i.COLOR_BUFFER_BIT,bt=[],It=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(D),A=D.isWebGLMultipleRenderTargets===!0;if(A)for(let H=0;H<T.length;H++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let H=0;H<T.length;H++){bt.push(i.COLOR_ATTACHMENT0+H),D.depthBuffer&&bt.push(It);let J=At.__ignoreDepthValues!==void 0?At.__ignoreDepthValues:!1;if(J===!1&&(D.depthBuffer&&(vt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&(vt|=i.STENCIL_BUFFER_BIT)),A&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[H]),J===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[It]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[It])),A){let O=n.get(T[H]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,ot,yt,0,0,ot,yt,vt,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),A)for(let H=0;H<T.length;H++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,At.__webglColorRenderbuffer[H]);let J=n.get(T[H]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,J,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}}function Yt(D){return Math.min(s.maxSamples,D.samples)}function zt(D){let T=n.get(D);return a&&D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ye(D){let T=o.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function ie(D,T){let ot=D.colorSpace,yt=D.format,vt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||D.format===tc||ot!==$n&&ot!==Bn&&(xe.getTransfer(ot)===Re?a===!1?t.has("EXT_sRGB")===!0&&yt===Yn?(D.format=tc,D.minFilter=gn,D.generateMipmaps=!1):T=Ro.sRGBToLinear(T):(yt!==Yn||vt!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ot)),T}this.allocateTextureUnit=U,this.resetTextureUnits=B,this.setTexture2D=P,this.setTexture2DArray=Y,this.setTexture3D=X,this.setTextureCube=W,this.rebindTextures=ue,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=zt}function zg(i,t,e){let n=e.isWebGL2;function s(r,o=Bn){let a,c=xe.getTransfer(o);if(r===Ni)return i.UNSIGNED_BYTE;if(r===Vh)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Gh)return i.UNSIGNED_SHORT_5_5_5_1;if(r===_f)return i.BYTE;if(r===vf)return i.SHORT;if(r===Dc)return i.UNSIGNED_SHORT;if(r===Hh)return i.INT;if(r===ei)return i.UNSIGNED_INT;if(r===Li)return i.FLOAT;if(r===ns)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===yf)return i.ALPHA;if(r===Yn)return i.RGBA;if(r===bf)return i.LUMINANCE;if(r===Mf)return i.LUMINANCE_ALPHA;if(r===ji)return i.DEPTH_COMPONENT;if(r===Xs)return i.DEPTH_STENCIL;if(r===tc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Sf)return i.RED;if(r===Wh)return i.RED_INTEGER;if(r===wf)return i.RG;if(r===Xh)return i.RG_INTEGER;if(r===qh)return i.RGBA_INTEGER;if(r===xa||r===_a||r===va||r===ya)if(c===Re)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===xa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===_a)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===va)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ya)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===xa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===_a)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===va)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ya)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===pl||r===ml||r===gl||r===xl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===pl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ml)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===gl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===xl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Yh)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===_l||r===vl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===_l)return c===Re?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===vl)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===yl||r===bl||r===Ml||r===Sl||r===wl||r===El||r===Tl||r===Al||r===Rl||r===Cl||r===Pl||r===Ll||r===Il||r===Dl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===yl)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===bl)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ml)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Sl)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===wl)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===El)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Tl)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Al)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Rl)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Cl)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Pl)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ll)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Il)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Dl)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ba||r===Nl||r===Ul)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===ba)return c===Re?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Nl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ul)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ef||r===Ol||r===zl||r===Fl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===ba)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Ol)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===zl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Fl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ji?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var dc=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Pn=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fg={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),d=this._getHandJoint(l,g);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,v=.005;l.inputState.pinching&&f>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pc=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,v=null,g=e.getContextAttributes(),m=null,d=null,y=[],x=[],_=new Xt,b=null,M=new xn;M.layers.enable(1),M.viewport=new Ve;let w=new xn;w.layers.enable(2),w.viewport=new Ve;let k=[M,w],S=new dc;S.layers.enable(1),S.layers.enable(2);let R=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let mt=y[K];return mt===void 0&&(mt=new xr,y[K]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(K){let mt=y[K];return mt===void 0&&(mt=new xr,y[K]=mt),mt.getGripSpace()},this.getHand=function(K){let mt=y[K];return mt===void 0&&(mt=new xr,y[K]=mt),mt.getHandSpace()};function G(K){let mt=x.indexOf(K.inputSource);if(mt===-1)return;let Tt=y[mt];Tt!==void 0&&(Tt.update(K.inputSource,K.frame,l||o),Tt.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",U);for(let K=0;K<y.length;K++){let mt=x[K];mt!==null&&(x[K]=null,y[K].disconnect(mt))}R=null,F=null,t.setRenderTarget(m),p=null,f=null,u=null,s=null,d=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",B),s.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let mt={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new Mn(p.framebufferWidth,p.framebufferHeight,{format:Yn,type:Ni,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let mt=null,Tt=null,Pt=null;g.depth&&(Pt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=g.stencil?Xs:ji,Tt=g.stencil?Ji:ei);let Lt={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Lt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),d=new Mn(f.textureWidth,f.textureHeight,{format:Yn,type:Ni,depthTexture:new Js(f.textureWidth,f.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let Wt=t.properties.get(d);Wt.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(K){for(let mt=0;mt<K.removed.length;mt++){let Tt=K.removed[mt],Pt=x.indexOf(Tt);Pt>=0&&(x[Pt]=null,y[Pt].disconnect(Tt))}for(let mt=0;mt<K.added.length;mt++){let Tt=K.added[mt],Pt=x.indexOf(Tt);if(Pt===-1){for(let Wt=0;Wt<y.length;Wt++)if(Wt>=x.length){x.push(Tt),Pt=Wt;break}else if(x[Wt]===null){x[Wt]=Tt,Pt=Wt;break}if(Pt===-1)break}let Lt=y[Pt];Lt&&Lt.connect(Tt)}}let Z=new V,P=new V;function Y(K,mt,Tt){Z.setFromMatrixPosition(mt.matrixWorld),P.setFromMatrixPosition(Tt.matrixWorld);let Pt=Z.distanceTo(P),Lt=mt.projectionMatrix.elements,Wt=Tt.projectionMatrix.elements,qt=Lt[14]/(Lt[10]-1),Vt=Lt[14]/(Lt[10]+1),ue=(Lt[9]+1)/Lt[5],nt=(Lt[9]-1)/Lt[5],Et=(Lt[8]-1)/Lt[0],Nt=(Wt[8]+1)/Wt[0],Yt=qt*Et,zt=qt*Nt,ye=Pt/(-Et+Nt),ie=ye*-Et;mt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ie),K.translateZ(ye),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert();let D=qt+ye,T=Vt+ye,ot=Yt-ie,yt=zt+(Pt-ie),vt=ue*Vt/T*D,bt=nt*Vt/T*D;K.projectionMatrix.makePerspective(ot,yt,vt,bt,D,T),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}function X(K,mt){mt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(mt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;S.near=w.near=M.near=K.near,S.far=w.far=M.far=K.far,(R!==S.near||F!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,F=S.far);let mt=K.parent,Tt=S.cameras;X(S,mt);for(let Pt=0;Pt<Tt.length;Pt++)X(Tt[Pt],mt);Tt.length===2?Y(S,M,w):S.projectionMatrix.copy(M.projectionMatrix),W(K,S,mt)};function W(K,mt,Tt){Tt===null?K.matrix.copy(mt.matrixWorld):(K.matrix.copy(Tt.matrixWorld),K.matrix.invert(),K.matrix.multiply(mt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(mt.projectionMatrix),K.projectionMatrixInverse.copy(mt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=vr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)};let rt=null;function ut(K,mt){if(h=mt.getViewerPose(l||o),v=mt,h!==null){let Tt=h.views;p!==null&&(t.setRenderTargetFramebuffer(d,p.framebuffer),t.setRenderTarget(d));let Pt=!1;Tt.length!==S.cameras.length&&(S.cameras.length=0,Pt=!0);for(let Lt=0;Lt<Tt.length;Lt++){let Wt=Tt[Lt],qt=null;if(p!==null)qt=p.getViewport(Wt);else{let ue=u.getViewSubImage(f,Wt);qt=ue.viewport,Lt===0&&(t.setRenderTargetTextures(d,ue.colorTexture,f.ignoreDepthValues?void 0:ue.depthStencilTexture),t.setRenderTarget(d))}let Vt=k[Lt];Vt===void 0&&(Vt=new xn,Vt.layers.enable(Lt),Vt.viewport=new Ve,k[Lt]=Vt),Vt.matrix.fromArray(Wt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Wt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(qt.x,qt.y,qt.width,qt.height),Lt===0&&(S.matrix.copy(Vt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Pt===!0&&S.cameras.push(Vt)}}for(let Tt=0;Tt<y.length;Tt++){let Pt=x[Tt],Lt=y[Tt];Pt!==null&&Lt!==void 0&&Lt.update(Pt,mt,l||o)}rt&&rt(K,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),v=null}let ft=new eu;ft.setAnimationLoop(ut),this.setAnimationLoop=function(K){rt=K},this.dispose=function(){}}};function Bg(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,tu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,x,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),v(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),g(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,y,x):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===an&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===an&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=t.get(d).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let x=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*x,e(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,y,x){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=x*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),t.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===an&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,d){d.matcap&&(m.matcap.value=d.matcap)}function g(m,d){let y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kg(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,x){let _=x.program;n.uniformBlockBinding(y,_)}function l(y,x){let _=s[y.id];_===void 0&&(v(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",m));let b=x.program;n.updateUBOMapping(y,b);let M=t.render.frame;r[y.id]!==M&&(f(y),r[y.id]=M)}function h(y){let x=u();y.__bindingPointIndex=x;let _=i.createBuffer(),b=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let x=s[y.id],_=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let M=0,w=_.length;M<w;M++){let k=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,R=k.length;S<R;S++){let F=k[S];if(p(F,M,S,b)===!0){let G=F.__offset,B=Array.isArray(F.value)?F.value:[F.value],U=0;for(let Z=0;Z<B.length;Z++){let P=B[Z],Y=g(P);typeof P=="number"||typeof P=="boolean"?(F.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,G+U,F.__data)):P.isMatrix3?(F.__data[0]=P.elements[0],F.__data[1]=P.elements[1],F.__data[2]=P.elements[2],F.__data[3]=0,F.__data[4]=P.elements[3],F.__data[5]=P.elements[4],F.__data[6]=P.elements[5],F.__data[7]=0,F.__data[8]=P.elements[6],F.__data[9]=P.elements[7],F.__data[10]=P.elements[8],F.__data[11]=0):(P.toArray(F.__data,U),U+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,x,_,b){let M=y.value,w=x+"_"+_;if(b[w]===void 0)return typeof M=="number"||typeof M=="boolean"?b[w]=M:b[w]=M.clone(),!0;{let k=b[w];if(typeof M=="number"||typeof M=="boolean"){if(k!==M)return b[w]=M,!0}else if(k.equals(M)===!1)return k.copy(M),!0}return!1}function v(y){let x=y.uniforms,_=0,b=16;for(let w=0,k=x.length;w<k;w++){let S=Array.isArray(x[w])?x[w]:[x[w]];for(let R=0,F=S.length;R<F;R++){let G=S[R],B=Array.isArray(G.value)?G.value:[G.value];for(let U=0,Z=B.length;U<Z;U++){let P=B[U],Y=g(P),X=_%b;X!==0&&b-X<Y.boundary&&(_+=b-X),G.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=Y.storage}}}let M=_%b;return M>0&&(_+=b-M),y.__size=_,y.__cache={},this}function g(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var wr=class{constructor(t={}){let{canvas:e=Zf(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let p=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,d=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this._useLegacyLights=!1,this.toneMapping=Di,this.toneMappingExposure=1;let x=this,_=!1,b=0,M=0,w=null,k=-1,S=null,R=new Ve,F=new Ve,G=null,B=new Zt(0),U=0,Z=e.width,P=e.height,Y=1,X=null,W=null,rt=new Ve(0,0,Z,P),ut=new Ve(0,0,Z,P),ft=!1,K=new Mr,mt=!1,Tt=!1,Pt=null,Lt=new be,Wt=new Xt,qt=new V,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ue(){return w===null?Y:1}let nt=n;function Et(C,tt){for(let at=0;at<C.length;at++){let dt=C[at],ht=e.getContext(dt,tt);if(ht!==null)return ht}return null}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",L,!1),e.addEventListener("webglcontextcreationerror",j,!1),nt===null){let tt=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&tt.shift(),nt=Et(tt,C),nt===null)throw Et(tt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&nt instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),nt.getShaderPrecisionFormat===void 0&&(nt.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Nt,Yt,zt,ye,ie,D,T,ot,yt,vt,bt,It,At,A,H,J,O,it,E,z,$,q,st,pt;function gt(){Nt=new r0(nt),Yt=new Qm(nt,Nt,t),Nt.init(Yt),q=new zg(nt,Nt,Yt),zt=new Ug(nt,Nt,Yt),ye=new c0(nt),ie=new Sg,D=new Og(nt,Nt,zt,ie,Yt,q,ye),T=new e0(x),ot=new s0(x),yt=new gd(nt,Yt),st=new Jm(nt,Nt,yt,Yt),vt=new o0(nt,yt,ye,st),bt=new f0(nt,vt,yt,ye),E=new u0(nt,Yt,D),J=new t0(ie),It=new Mg(x,T,ot,Nt,Yt,st,J),At=new Bg(x,ie),A=new Eg,H=new Lg(Nt,Yt),it=new Km(x,T,ot,zt,bt,f,c),O=new Ng(x,bt,Yt),pt=new kg(nt,ye,Yt,zt),z=new jm(nt,Nt,ye,Yt),$=new a0(nt,Nt,ye,Yt),ye.programs=It.programs,x.capabilities=Yt,x.extensions=Nt,x.properties=ie,x.renderLists=A,x.shadowMap=O,x.state=zt,x.info=ye}gt();let xt=new pc(x,nt);this.xr=xt,this.getContext=function(){return nt},this.getContextAttributes=function(){return nt.getContextAttributes()},this.forceContextLoss=function(){let C=Nt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Nt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(C){C!==void 0&&(Y=C,this.setSize(Z,P,!1))},this.getSize=function(C){return C.set(Z,P)},this.setSize=function(C,tt,at=!0){if(xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=C,P=tt,e.width=Math.floor(C*Y),e.height=Math.floor(tt*Y),at===!0&&(e.style.width=C+"px",e.style.height=tt+"px"),this.setViewport(0,0,C,tt)},this.getDrawingBufferSize=function(C){return C.set(Z*Y,P*Y).floor()},this.setDrawingBufferSize=function(C,tt,at){Z=C,P=tt,Y=at,e.width=Math.floor(C*at),e.height=Math.floor(tt*at),this.setViewport(0,0,C,tt)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(rt)},this.setViewport=function(C,tt,at,dt){C.isVector4?rt.set(C.x,C.y,C.z,C.w):rt.set(C,tt,at,dt),zt.viewport(R.copy(rt).multiplyScalar(Y).floor())},this.getScissor=function(C){return C.copy(ut)},this.setScissor=function(C,tt,at,dt){C.isVector4?ut.set(C.x,C.y,C.z,C.w):ut.set(C,tt,at,dt),zt.scissor(F.copy(ut).multiplyScalar(Y).floor())},this.getScissorTest=function(){return ft},this.setScissorTest=function(C){zt.setScissorTest(ft=C)},this.setOpaqueSort=function(C){X=C},this.setTransparentSort=function(C){W=C},this.getClearColor=function(C){return C.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(C=!0,tt=!0,at=!0){let dt=0;if(C){let ht=!1;if(w!==null){let Ft=w.texture.format;ht=Ft===qh||Ft===Xh||Ft===Wh}if(ht){let Ft=w.texture.type,Gt=Ft===Ni||Ft===ei||Ft===Dc||Ft===Ji||Ft===Vh||Ft===Gh,Kt=it.getClearColor(),Qt=it.getClearAlpha(),Jt=Kt.r,ne=Kt.g,oe=Kt.b;Gt?(p[0]=Jt,p[1]=ne,p[2]=oe,p[3]=Qt,nt.clearBufferuiv(nt.COLOR,0,p)):(v[0]=Jt,v[1]=ne,v[2]=oe,v[3]=Qt,nt.clearBufferiv(nt.COLOR,0,v))}else dt|=nt.COLOR_BUFFER_BIT}tt&&(dt|=nt.DEPTH_BUFFER_BIT),at&&(dt|=nt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",L,!1),e.removeEventListener("webglcontextcreationerror",j,!1),A.dispose(),H.dispose(),ie.dispose(),T.dispose(),ot.dispose(),bt.dispose(),st.dispose(),pt.dispose(),It.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",re),xt.removeEventListener("sessionend",se),Pt&&(Pt.dispose(),Pt=null),pe.stop()};function et(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function L(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let C=ye.autoReset,tt=O.enabled,at=O.autoUpdate,dt=O.needsUpdate,ht=O.type;gt(),ye.autoReset=C,O.enabled=tt,O.autoUpdate=at,O.needsUpdate=dt,O.type=ht}function j(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Q(C){let tt=C.target;tt.removeEventListener("dispose",Q),Mt(tt)}function Mt(C){_t(C),ie.remove(C)}function _t(C){let tt=ie.get(C).programs;tt!==void 0&&(tt.forEach(function(at){It.releaseProgram(at)}),C.isShaderMaterial&&It.releaseShaderCache(C))}this.renderBufferDirect=function(C,tt,at,dt,ht,Ft){tt===null&&(tt=Vt);let Gt=ht.isMesh&&ht.matrixWorld.determinant()<0,Kt=ge(C,tt,at,dt,ht);zt.setMaterial(dt,Gt);let Qt=at.index,Jt=1;if(dt.wireframe===!0){if(Qt=vt.getWireframeAttribute(at),Qt===void 0)return;Jt=2}let ne=at.drawRange,oe=at.attributes.position,Ee=ne.start*Jt,$e=(ne.start+ne.count)*Jt;Ft!==null&&(Ee=Math.max(Ee,Ft.start*Jt),$e=Math.min($e,(Ft.start+Ft.count)*Jt)),Qt!==null?(Ee=Math.max(Ee,0),$e=Math.min($e,Qt.count)):oe!=null&&(Ee=Math.max(Ee,0),$e=Math.min($e,oe.count));let ze=$e-Ee;if(ze<0||ze===1/0)return;st.setup(ht,dt,Kt,at,Qt);let En,Ce=z;if(Qt!==null&&(En=yt.get(Qt),Ce=$,Ce.setIndex(En)),ht.isMesh)dt.wireframe===!0?(zt.setLineWidth(dt.wireframeLinewidth*ue()),Ce.setMode(nt.LINES)):Ce.setMode(nt.TRIANGLES);else if(ht.isLine){let ee=dt.linewidth;ee===void 0&&(ee=1),zt.setLineWidth(ee*ue()),ht.isLineSegments?Ce.setMode(nt.LINES):ht.isLineLoop?Ce.setMode(nt.LINE_LOOP):Ce.setMode(nt.LINE_STRIP)}else ht.isPoints?Ce.setMode(nt.POINTS):ht.isSprite&&Ce.setMode(nt.TRIANGLES);if(ht.isBatchedMesh)Ce.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else if(ht.isInstancedMesh)Ce.renderInstances(Ee,ze,ht.count);else if(at.isInstancedBufferGeometry){let ee=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Wr=Math.min(at.instanceCount,ee);Ce.renderInstances(Ee,ze,Wr)}else Ce.render(Ee,ze)};function Ut(C,tt,at){C.transparent===!0&&C.side===Cn&&C.forceSinglePass===!1?(C.side=an,C.needsUpdate=!0,Se(C,tt,at),C.side=ni,C.needsUpdate=!0,Se(C,tt,at),C.side=Cn):Se(C,tt,at)}this.compile=function(C,tt,at=null){at===null&&(at=C),m=H.get(at),m.init(),y.push(m),at.traverseVisible(function(ht){ht.isLight&&ht.layers.test(tt.layers)&&(m.pushLight(ht),ht.castShadow&&m.pushShadow(ht))}),C!==at&&C.traverseVisible(function(ht){ht.isLight&&ht.layers.test(tt.layers)&&(m.pushLight(ht),ht.castShadow&&m.pushShadow(ht))}),m.setupLights(x._useLegacyLights);let dt=new Set;return C.traverse(function(ht){let Ft=ht.material;if(Ft)if(Array.isArray(Ft))for(let Gt=0;Gt<Ft.length;Gt++){let Kt=Ft[Gt];Ut(Kt,at,ht),dt.add(Kt)}else Ut(Ft,at,ht),dt.add(Ft)}),y.pop(),m=null,dt},this.compileAsync=function(C,tt,at=null){let dt=this.compile(C,tt,at);return new Promise(ht=>{function Ft(){if(dt.forEach(function(Gt){ie.get(Gt).currentProgram.isReady()&&dt.delete(Gt)}),dt.size===0){ht(C);return}setTimeout(Ft,10)}Nt.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let Bt=null;function te(C){Bt&&Bt(C)}function re(){pe.stop()}function se(){pe.start()}let pe=new eu;pe.setAnimationLoop(te),typeof self<"u"&&pe.setContext(self),this.setAnimationLoop=function(C){Bt=C,xt.setAnimationLoop(C),C===null?pe.stop():pe.start()},xt.addEventListener("sessionstart",re),xt.addEventListener("sessionend",se),this.render=function(C,tt){if(tt!==void 0&&tt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(tt),tt=xt.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,tt,w),m=H.get(C,y.length),m.init(),y.push(m),Lt.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),K.setFromProjectionMatrix(Lt),Tt=this.localClippingEnabled,mt=J.init(this.clippingPlanes,Tt),g=A.get(C,d.length),g.init(),d.push(g),ce(C,tt,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(X,W),this.info.render.frame++,mt===!0&&J.beginShadows();let at=m.state.shadowsArray;if(O.render(at,C,tt),mt===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset(),it.render(g,C),m.setupLights(x._useLegacyLights),tt.isArrayCamera){let dt=tt.cameras;for(let ht=0,Ft=dt.length;ht<Ft;ht++){let Gt=dt[ht];Me(g,C,Gt,Gt.viewport)}}else Me(g,C,tt);w!==null&&(D.updateMultisampleRenderTarget(w),D.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(x,C,tt),st.resetDefaultState(),k=-1,S=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,d.pop(),d.length>0?g=d[d.length-1]:g=null};function ce(C,tt,at,dt){if(C.visible===!1)return;if(C.layers.test(tt.layers)){if(C.isGroup)at=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(tt);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||K.intersectsSprite(C)){dt&&qt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Lt);let Gt=bt.update(C),Kt=C.material;Kt.visible&&g.push(C,Gt,Kt,at,qt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||K.intersectsObject(C))){let Gt=bt.update(C),Kt=C.material;if(dt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),qt.copy(C.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),qt.copy(Gt.boundingSphere.center)),qt.applyMatrix4(C.matrixWorld).applyMatrix4(Lt)),Array.isArray(Kt)){let Qt=Gt.groups;for(let Jt=0,ne=Qt.length;Jt<ne;Jt++){let oe=Qt[Jt],Ee=Kt[oe.materialIndex];Ee&&Ee.visible&&g.push(C,Gt,Ee,at,qt.z,oe)}}else Kt.visible&&g.push(C,Gt,Kt,at,qt.z,null)}}let Ft=C.children;for(let Gt=0,Kt=Ft.length;Gt<Kt;Gt++)ce(Ft[Gt],tt,at,dt)}function Me(C,tt,at,dt){let ht=C.opaque,Ft=C.transmissive,Gt=C.transparent;m.setupLightsView(at),mt===!0&&J.setGlobalState(x.clippingPlanes,at),Ft.length>0&&tn(ht,Ft,tt,at),dt&&zt.viewport(R.copy(dt)),ht.length>0&&Ye(ht,tt,at),Ft.length>0&&Ye(Ft,tt,at),Gt.length>0&&Ye(Gt,tt,at),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function tn(C,tt,at,dt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;let Ft=Yt.isWebGL2;Pt===null&&(Pt=new Mn(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")?ns:Ni,minFilter:_r,samples:Ft?4:0})),x.getDrawingBufferSize(Wt),Ft?Pt.setSize(Wt.x,Wt.y):Pt.setSize(To(Wt.x),To(Wt.y));let Gt=x.getRenderTarget();x.setRenderTarget(Pt),x.getClearColor(B),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear();let Kt=x.toneMapping;x.toneMapping=Di,Ye(C,at,dt),D.updateMultisampleRenderTarget(Pt),D.updateRenderTargetMipmap(Pt);let Qt=!1;for(let Jt=0,ne=tt.length;Jt<ne;Jt++){let oe=tt[Jt],Ee=oe.object,$e=oe.geometry,ze=oe.material,En=oe.group;if(ze.side===Cn&&Ee.layers.test(dt.layers)){let Ce=ze.side;ze.side=an,ze.needsUpdate=!0,sn(Ee,at,dt,$e,ze,En),ze.side=Ce,ze.needsUpdate=!0,Qt=!0}}Qt===!0&&(D.updateMultisampleRenderTarget(Pt),D.updateRenderTargetMipmap(Pt)),x.setRenderTarget(Gt),x.setClearColor(B,U),x.toneMapping=Kt}function Ye(C,tt,at){let dt=tt.isScene===!0?tt.overrideMaterial:null;for(let ht=0,Ft=C.length;ht<Ft;ht++){let Gt=C[ht],Kt=Gt.object,Qt=Gt.geometry,Jt=dt===null?Gt.material:dt,ne=Gt.group;Kt.layers.test(at.layers)&&sn(Kt,tt,at,Qt,Jt,ne)}}function sn(C,tt,at,dt,ht,Ft){C.onBeforeRender(x,tt,at,dt,ht,Ft),C.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ht.onBeforeRender(x,tt,at,dt,C,Ft),ht.transparent===!0&&ht.side===Cn&&ht.forceSinglePass===!1?(ht.side=an,ht.needsUpdate=!0,x.renderBufferDirect(at,tt,dt,ht,C,Ft),ht.side=ni,ht.needsUpdate=!0,x.renderBufferDirect(at,tt,dt,ht,C,Ft),ht.side=Cn):x.renderBufferDirect(at,tt,dt,ht,C,Ft),C.onAfterRender(x,tt,at,dt,ht,Ft)}function Se(C,tt,at){tt.isScene!==!0&&(tt=Vt);let dt=ie.get(C),ht=m.state.lights,Ft=m.state.shadowsArray,Gt=ht.state.version,Kt=It.getParameters(C,ht.state,Ft,tt,at),Qt=It.getProgramCacheKey(Kt),Jt=dt.programs;dt.environment=C.isMeshStandardMaterial?tt.environment:null,dt.fog=tt.fog,dt.envMap=(C.isMeshStandardMaterial?ot:T).get(C.envMap||dt.environment),Jt===void 0&&(C.addEventListener("dispose",Q),Jt=new Map,dt.programs=Jt);let ne=Jt.get(Qt);if(ne!==void 0){if(dt.currentProgram===ne&&dt.lightsStateVersion===Gt)return Un(C,Kt),ne}else Kt.uniforms=It.getUniforms(C),C.onBuild(at,Kt,x),C.onBeforeCompile(Kt,x),ne=It.acquireProgram(Kt,Qt),Jt.set(Qt,ne),dt.uniforms=Kt.uniforms;let oe=dt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(oe.clippingPlanes=J.uniform),Un(C,Kt),dt.needsLights=Vn(C),dt.lightsStateVersion=Gt,dt.needsLights&&(oe.ambientLightColor.value=ht.state.ambient,oe.lightProbe.value=ht.state.probe,oe.directionalLights.value=ht.state.directional,oe.directionalLightShadows.value=ht.state.directionalShadow,oe.spotLights.value=ht.state.spot,oe.spotLightShadows.value=ht.state.spotShadow,oe.rectAreaLights.value=ht.state.rectArea,oe.ltc_1.value=ht.state.rectAreaLTC1,oe.ltc_2.value=ht.state.rectAreaLTC2,oe.pointLights.value=ht.state.point,oe.pointLightShadows.value=ht.state.pointShadow,oe.hemisphereLights.value=ht.state.hemi,oe.directionalShadowMap.value=ht.state.directionalShadowMap,oe.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,oe.spotShadowMap.value=ht.state.spotShadowMap,oe.spotLightMatrix.value=ht.state.spotLightMatrix,oe.spotLightMap.value=ht.state.spotLightMap,oe.pointShadowMap.value=ht.state.pointShadowMap,oe.pointShadowMatrix.value=ht.state.pointShadowMatrix),dt.currentProgram=ne,dt.uniformsList=null,ne}function He(C){if(C.uniformsList===null){let tt=C.currentProgram.getUniforms();C.uniformsList=Vs.seqWithValue(tt.seq,C.uniforms)}return C.uniformsList}function Un(C,tt){let at=ie.get(C);at.outputColorSpace=tt.outputColorSpace,at.batching=tt.batching,at.instancing=tt.instancing,at.instancingColor=tt.instancingColor,at.skinning=tt.skinning,at.morphTargets=tt.morphTargets,at.morphNormals=tt.morphNormals,at.morphColors=tt.morphColors,at.morphTargetsCount=tt.morphTargetsCount,at.numClippingPlanes=tt.numClippingPlanes,at.numIntersection=tt.numClipIntersection,at.vertexAlphas=tt.vertexAlphas,at.vertexTangents=tt.vertexTangents,at.toneMapping=tt.toneMapping}function ge(C,tt,at,dt,ht){tt.isScene!==!0&&(tt=Vt),D.resetTextureUnits();let Ft=tt.fog,Gt=dt.isMeshStandardMaterial?tt.environment:null,Kt=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:$n,Qt=(dt.isMeshStandardMaterial?ot:T).get(dt.envMap||Gt),Jt=dt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,ne=!!at.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),oe=!!at.morphAttributes.position,Ee=!!at.morphAttributes.normal,$e=!!at.morphAttributes.color,ze=Di;dt.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ze=x.toneMapping);let En=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Ce=En!==void 0?En.length:0,ee=ie.get(dt),Wr=m.state.lights;if(mt===!0&&(Tt===!0||C!==S)){let un=C===S&&dt.id===k;J.setState(dt,C,un)}let Te=!1;dt.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Wr.state.version||ee.outputColorSpace!==Kt||ht.isBatchedMesh&&ee.batching===!1||!ht.isBatchedMesh&&ee.batching===!0||ht.isInstancedMesh&&ee.instancing===!1||!ht.isInstancedMesh&&ee.instancing===!0||ht.isSkinnedMesh&&ee.skinning===!1||!ht.isSkinnedMesh&&ee.skinning===!0||ht.isInstancedMesh&&ee.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&ee.instancingColor===!1&&ht.instanceColor!==null||ee.envMap!==Qt||dt.fog===!0&&ee.fog!==Ft||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==J.numPlanes||ee.numIntersection!==J.numIntersection)||ee.vertexAlphas!==Jt||ee.vertexTangents!==ne||ee.morphTargets!==oe||ee.morphNormals!==Ee||ee.morphColors!==$e||ee.toneMapping!==ze||Yt.isWebGL2===!0&&ee.morphTargetsCount!==Ce)&&(Te=!0):(Te=!0,ee.__version=dt.version);let On=ee.currentProgram;Te===!0&&(On=Se(dt,tt,ht));let ar=!1,ui=!1,Gi=!1,Le=On.getUniforms(),me=ee.uniforms;if(zt.useProgram(On.program)&&(ar=!0,ui=!0,Gi=!0),dt.id!==k&&(k=dt.id,ui=!0),ar||S!==C){Le.setValue(nt,"projectionMatrix",C.projectionMatrix),Le.setValue(nt,"viewMatrix",C.matrixWorldInverse);let un=Le.map.cameraPosition;un!==void 0&&un.setValue(nt,qt.setFromMatrixPosition(C.matrixWorld)),Yt.logarithmicDepthBuffer&&Le.setValue(nt,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&Le.setValue(nt,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,ui=!0,Gi=!0)}if(ht.isSkinnedMesh){Le.setOptional(nt,ht,"bindMatrix"),Le.setOptional(nt,ht,"bindMatrixInverse");let un=ht.skeleton;un&&(Yt.floatVertexTextures?(un.boneTexture===null&&un.computeBoneTexture(),Le.setValue(nt,"boneTexture",un.boneTexture,D)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ht.isBatchedMesh&&(Le.setOptional(nt,ht,"batchingTexture"),Le.setValue(nt,"batchingTexture",ht._matricesTexture,D));let Wi=at.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0&&Yt.isWebGL2===!0)&&E.update(ht,at,On),(ui||ee.receiveShadow!==ht.receiveShadow)&&(ee.receiveShadow=ht.receiveShadow,Le.setValue(nt,"receiveShadow",ht.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(me.envMap.value=Qt,me.flipEnvMap.value=Qt.isCubeTexture&&Qt.isRenderTargetTexture===!1?-1:1),ui&&(Le.setValue(nt,"toneMappingExposure",x.toneMappingExposure),ee.needsLights&&Oe(me,Gi),Ft&&dt.fog===!0&&At.refreshFogUniforms(me,Ft),At.refreshMaterialUniforms(me,dt,Y,P,Pt),Vs.upload(nt,He(ee),me,D)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(Vs.upload(nt,He(ee),me,D),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&Le.setValue(nt,"center",ht.center),Le.setValue(nt,"modelViewMatrix",ht.modelViewMatrix),Le.setValue(nt,"normalMatrix",ht.normalMatrix),Le.setValue(nt,"modelMatrix",ht.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){let un=dt.uniformsGroups;for(let Ei=0,Xr=un.length;Ei<Xr;Ei++)if(Yt.isWebGL2){let I=un[Ei];pt.update(I,On),pt.bind(I,On)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return On}function Oe(C,tt){C.ambientLightColor.needsUpdate=tt,C.lightProbe.needsUpdate=tt,C.directionalLights.needsUpdate=tt,C.directionalLightShadows.needsUpdate=tt,C.pointLights.needsUpdate=tt,C.pointLightShadows.needsUpdate=tt,C.spotLights.needsUpdate=tt,C.spotLightShadows.needsUpdate=tt,C.rectAreaLights.needsUpdate=tt,C.hemisphereLights.needsUpdate=tt}function Vn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,tt,at){ie.get(C.texture).__webglTexture=tt,ie.get(C.depthTexture).__webglTexture=at;let dt=ie.get(C);dt.__hasExternalTextures=!0,dt.__hasExternalTextures&&(dt.__autoAllocateDepthBuffer=at===void 0,dt.__autoAllocateDepthBuffer||Nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),dt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,tt){let at=ie.get(C);at.__webglFramebuffer=tt,at.__useDefaultFramebuffer=tt===void 0},this.setRenderTarget=function(C,tt=0,at=0){w=C,b=tt,M=at;let dt=!0,ht=null,Ft=!1,Gt=!1;if(C){let Qt=ie.get(C);Qt.__useDefaultFramebuffer!==void 0?(zt.bindFramebuffer(nt.FRAMEBUFFER,null),dt=!1):Qt.__webglFramebuffer===void 0?D.setupRenderTarget(C):Qt.__hasExternalTextures&&D.rebindTextures(C,ie.get(C.texture).__webglTexture,ie.get(C.depthTexture).__webglTexture);let Jt=C.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Gt=!0);let ne=ie.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ne[tt])?ht=ne[tt][at]:ht=ne[tt],Ft=!0):Yt.isWebGL2&&C.samples>0&&D.useMultisampledRTT(C)===!1?ht=ie.get(C).__webglMultisampledFramebuffer:Array.isArray(ne)?ht=ne[at]:ht=ne,R.copy(C.viewport),F.copy(C.scissor),G=C.scissorTest}else R.copy(rt).multiplyScalar(Y).floor(),F.copy(ut).multiplyScalar(Y).floor(),G=ft;if(zt.bindFramebuffer(nt.FRAMEBUFFER,ht)&&Yt.drawBuffers&&dt&&zt.drawBuffers(C,ht),zt.viewport(R),zt.scissor(F),zt.setScissorTest(G),Ft){let Qt=ie.get(C.texture);nt.framebufferTexture2D(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Qt.__webglTexture,at)}else if(Gt){let Qt=ie.get(C.texture),Jt=tt||0;nt.framebufferTextureLayer(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0,Qt.__webglTexture,at||0,Jt)}k=-1},this.readRenderTargetPixels=function(C,tt,at,dt,ht,Ft,Gt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Gt!==void 0&&(Kt=Kt[Gt]),Kt){zt.bindFramebuffer(nt.FRAMEBUFFER,Kt);try{let Qt=C.texture,Jt=Qt.format,ne=Qt.type;if(Jt!==Yn&&q.convert(Jt)!==nt.getParameter(nt.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let oe=ne===ns&&(Nt.has("EXT_color_buffer_half_float")||Yt.isWebGL2&&Nt.has("EXT_color_buffer_float"));if(ne!==Ni&&q.convert(ne)!==nt.getParameter(nt.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ne===Li&&(Yt.isWebGL2||Nt.has("OES_texture_float")||Nt.has("WEBGL_color_buffer_float")))&&!oe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=C.width-dt&&at>=0&&at<=C.height-ht&&nt.readPixels(tt,at,dt,ht,q.convert(Jt),q.convert(ne),Ft)}finally{let Qt=w!==null?ie.get(w).__webglFramebuffer:null;zt.bindFramebuffer(nt.FRAMEBUFFER,Qt)}}},this.copyFramebufferToTexture=function(C,tt,at=0){let dt=Math.pow(2,-at),ht=Math.floor(tt.image.width*dt),Ft=Math.floor(tt.image.height*dt);D.setTexture2D(tt,0),nt.copyTexSubImage2D(nt.TEXTURE_2D,at,0,0,C.x,C.y,ht,Ft),zt.unbindTexture()},this.copyTextureToTexture=function(C,tt,at,dt=0){let ht=tt.image.width,Ft=tt.image.height,Gt=q.convert(at.format),Kt=q.convert(at.type);D.setTexture2D(at,0),nt.pixelStorei(nt.UNPACK_FLIP_Y_WEBGL,at.flipY),nt.pixelStorei(nt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,at.premultiplyAlpha),nt.pixelStorei(nt.UNPACK_ALIGNMENT,at.unpackAlignment),tt.isDataTexture?nt.texSubImage2D(nt.TEXTURE_2D,dt,C.x,C.y,ht,Ft,Gt,Kt,tt.image.data):tt.isCompressedTexture?nt.compressedTexSubImage2D(nt.TEXTURE_2D,dt,C.x,C.y,tt.mipmaps[0].width,tt.mipmaps[0].height,Gt,tt.mipmaps[0].data):nt.texSubImage2D(nt.TEXTURE_2D,dt,C.x,C.y,Gt,Kt,tt.image),dt===0&&at.generateMipmaps&&nt.generateMipmap(nt.TEXTURE_2D),zt.unbindTexture()},this.copyTextureToTexture3D=function(C,tt,at,dt,ht=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ft=C.max.x-C.min.x+1,Gt=C.max.y-C.min.y+1,Kt=C.max.z-C.min.z+1,Qt=q.convert(dt.format),Jt=q.convert(dt.type),ne;if(dt.isData3DTexture)D.setTexture3D(dt,0),ne=nt.TEXTURE_3D;else if(dt.isDataArrayTexture||dt.isCompressedArrayTexture)D.setTexture2DArray(dt,0),ne=nt.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}nt.pixelStorei(nt.UNPACK_FLIP_Y_WEBGL,dt.flipY),nt.pixelStorei(nt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,dt.premultiplyAlpha),nt.pixelStorei(nt.UNPACK_ALIGNMENT,dt.unpackAlignment);let oe=nt.getParameter(nt.UNPACK_ROW_LENGTH),Ee=nt.getParameter(nt.UNPACK_IMAGE_HEIGHT),$e=nt.getParameter(nt.UNPACK_SKIP_PIXELS),ze=nt.getParameter(nt.UNPACK_SKIP_ROWS),En=nt.getParameter(nt.UNPACK_SKIP_IMAGES),Ce=at.isCompressedTexture?at.mipmaps[ht]:at.image;nt.pixelStorei(nt.UNPACK_ROW_LENGTH,Ce.width),nt.pixelStorei(nt.UNPACK_IMAGE_HEIGHT,Ce.height),nt.pixelStorei(nt.UNPACK_SKIP_PIXELS,C.min.x),nt.pixelStorei(nt.UNPACK_SKIP_ROWS,C.min.y),nt.pixelStorei(nt.UNPACK_SKIP_IMAGES,C.min.z),at.isDataTexture||at.isData3DTexture?nt.texSubImage3D(ne,ht,tt.x,tt.y,tt.z,Ft,Gt,Kt,Qt,Jt,Ce.data):at.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),nt.compressedTexSubImage3D(ne,ht,tt.x,tt.y,tt.z,Ft,Gt,Kt,Qt,Ce.data)):nt.texSubImage3D(ne,ht,tt.x,tt.y,tt.z,Ft,Gt,Kt,Qt,Jt,Ce),nt.pixelStorei(nt.UNPACK_ROW_LENGTH,oe),nt.pixelStorei(nt.UNPACK_IMAGE_HEIGHT,Ee),nt.pixelStorei(nt.UNPACK_SKIP_PIXELS,$e),nt.pixelStorei(nt.UNPACK_SKIP_ROWS,ze),nt.pixelStorei(nt.UNPACK_SKIP_IMAGES,En),ht===0&&dt.generateMipmaps&&nt.generateMipmap(ne),zt.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?D.setTextureCube(C,0):C.isData3DTexture?D.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?D.setTexture2DArray(C,0):D.setTexture2D(C,0),zt.unbindTexture()},this.resetState=function(){b=0,M=0,w=null,zt.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Uc?"display-p3":"srgb",e.unpackColorSpace=xe.workingColorSpace===Wo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===en?Qi:$h}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Qi?en:$n}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},mc=class extends wr{};mc.prototype.isWebGL1Renderer=!0;var ss=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var oi=class extends Be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Us=new be,Ch=new be,mo=[],Ph=new Zn,Hg=new be,fr=new _e,dr=new si,Oi=class extends _e{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oi(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),Ph.copy(t.boundingBox).applyMatrix4(Us),this.boundingBox.union(Ph)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),dr.copy(t.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dr.copy(this.boundingSphere),dr.applyMatrix4(n),t.ray.intersectsSphere(dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),Ch.multiplyMatrices(n,Us),fr.matrixWorld=Ch,fr.raycast(t,mo);for(let o=0,a=mo.length;o<a;o++){let c=mo[o];c.instanceId=r,c.object=this,e.push(c)}mo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new oi(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Er=class extends Ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Lh=new V,Ih=new V,Dh=new be,Xa=new is,go=new si,gc=class extends vn{constructor(t=new cn,e=new Er){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Lh.fromBufferAttribute(e,s-1),Ih.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Lh.distanceTo(Ih);t.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(s),go.radius+=r,t.ray.intersectsSphere(go)===!1)return;Dh.copy(s).invert(),Xa.copy(t.ray).applyMatrix4(Dh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new V,h=new V,u=new V,f=new V,p=this.isLineSegments?2:1,v=n.index,m=n.attributes.position;if(v!==null){let d=Math.max(0,o.start),y=Math.min(v.count,o.start+o.count);for(let x=d,_=y-1;x<_;x+=p){let b=v.getX(x),M=v.getX(x+1);if(l.fromBufferAttribute(m,b),h.fromBufferAttribute(m,M),Xa.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let k=t.ray.origin.distanceTo(f);k<t.near||k>t.far||e.push({distance:k,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,o.start),y=Math.min(m.count,o.start+o.count);for(let x=d,_=y-1;x<_;x+=p){if(l.fromBufferAttribute(m,x),h.fromBufferAttribute(m,x+1),Xa.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let M=t.ray.origin.distanceTo(f);M<t.near||M>t.far||e.push({distance:M,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Nh=new V,Uh=new V,Uo=class extends gc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Nh.fromBufferAttribute(e,s),Uh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Nh.distanceTo(Uh);t.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var yi=class extends kn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},xc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Xt:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new V,s=[],r=[],o=[],a=new V,c=new be;for(let p=0;p<=t;p++){let v=p/t;s[p]=this.getTangentAt(v,new V)}r[0]=new V,o[0]=new V;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(Qe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,v))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Qe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],p*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Fc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var xo=new V,qa=new Fc,Ya=new Fc,$a=new Fc,Oo=class extends xc{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(xo.subVectors(s[0],s[1]).add(s[0]),l=xo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(xo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);g<1e-4&&(g=1),v<1e-4&&(v=g),m<1e-4&&(m=g),qa.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,v,g,m),Ya.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,v,g,m),$a.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,v,g,m)}else this.curveType==="catmullrom"&&(qa.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ya.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),$a.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(qa.calc(c),Ya.calc(c),$a.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var _c=class i extends cn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Ge(r,3)),this.setAttribute("normal",new Ge(r.slice(),3)),this.setAttribute("uv",new Ge(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let x=new V,_=new V,b=new V;for(let M=0;M<e.length;M+=3)p(e[M+0],x),p(e[M+1],_),p(e[M+2],b),c(x,_,b,y)}function c(y,x,_,b){let M=b+1,w=[];for(let k=0;k<=M;k++){w[k]=[];let S=y.clone().lerp(_,k/M),R=x.clone().lerp(_,k/M),F=M-k;for(let G=0;G<=F;G++)G===0&&k===M?w[k][G]=S:w[k][G]=S.clone().lerp(R,G/F)}for(let k=0;k<M;k++)for(let S=0;S<2*(M-k)-1;S++){let R=Math.floor(S/2);S%2===0?(f(w[k][R+1]),f(w[k+1][R]),f(w[k][R])):(f(w[k][R+1]),f(w[k+1][R+1]),f(w[k+1][R]))}}function l(y){let x=new V;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(y),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){let y=new V;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let _=m(y)/2/Math.PI+.5,b=d(y)/Math.PI+.5;o.push(_,1-b)}v(),u()}function u(){for(let y=0;y<o.length;y+=6){let x=o[y+0],_=o[y+2],b=o[y+4],M=Math.max(x,_,b),w=Math.min(x,_,b);M>.9&&w<.1&&(x<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,x){let _=y*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function v(){let y=new V,x=new V,_=new V,b=new V,M=new Xt,w=new Xt,k=new Xt;for(let S=0,R=0;S<r.length;S+=9,R+=6){y.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),M.set(o[R+0],o[R+1]),w.set(o[R+2],o[R+3]),k.set(o[R+4],o[R+5]),b.copy(y).add(x).add(_).divideScalar(3);let F=m(b);g(M,R+0,y,F),g(w,R+2,x,F),g(k,R+4,_,F)}}function g(y,x,_,b){b<0&&y.x===1&&(o[x]=y.x-1),_.x===0&&_.z===0&&(o[x]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var zo=class i extends _c{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Fo=class i extends cn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new V,f=new V,p=[],v=[],g=[],m=[];for(let d=0;d<=n;d++){let y=[],x=d/n,_=0;d===0&&o===0?_=.5/e:d===n&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let M=b/e;u.x=-t*Math.cos(s+M*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+M*r)*Math.sin(o+x*a),v.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),m.push(M+_,1-x),y.push(l++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){let x=h[d][y+1],_=h[d][y],b=h[d+1][y],M=h[d+1][y+1];(d!==0||o>0)&&p.push(x,_,M),(d!==n-1||c<Math.PI)&&p.push(_,b,M)}this.setIndex(p),this.setAttribute("position",new Ge(v,3)),this.setAttribute("normal",new Ge(g,3)),this.setAttribute("uv",new Ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Bo=class extends Ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zh,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function _o(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Vg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var js=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vc=class extends js{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bl,endingEnd:Bl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case kl:r=t,a=2*e-n;break;case Hl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kl:o=t,c=2*n-e;break;case Hl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,v=(n-e)/(s-e),g=v*v,m=g*v,d=-f*m+2*f*g-f*v,y=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*v+1,x=(-1-p)*m+(1.5+p)*g+.5*v,_=p*m-p*g;for(let b=0;b!==a;++b)r[b]=d*o[h+b]+y*o[l+b]+x*o[c+b]+_*o[u+b];return r}},yc=class extends js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},bc=class extends js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_o(e,this.TimeBufferType),this.values=_o(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_o(t.times,Array),values:_o(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case yo:e=this.InterpolantFactoryMethodDiscrete;break;case bo:e=this.InterpolantFactoryMethodLinear;break;case Ma:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yo;case this.InterpolantFactoryMethodLinear:return bo;case this.InterpolantFactoryMethodSmooth:return Ma}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Vg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ma,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,p=u+n;for(let v=0;v!==n;++v){let g=e[u+v];if(g!==e[f+v]||g!==e[p+v]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=bo;var rs=class extends Kn{};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=yo;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends Kn{};Mc.prototype.ValueTypeName="color";var Sc=class extends Kn{};Sc.prototype.ValueTypeName="number";var wc=class extends js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)_n.slerpFlat(r,0,o,l-a,o,l,c);return r}},Tr=class extends Kn{InterpolantFactoryMethodLinear(t){return new wc(this.times,this.values,this.getValueSize(),t)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.DefaultInterpolation=bo;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Kn{};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=yo;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Ec=class extends Kn{};Ec.prototype.ValueTypeName="vector";var Tc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],v=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null}}},Gg=new Tc,Ac=class{constructor(t){this.manager=t!==void 0?t:Gg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ac.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rc=class extends vn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}};var Za=new be,Oh=new V,zh=new V,Cc=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Oh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oh),zh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zh),e.updateMatrixWorld(),Za.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Za),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Za)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Pc=class extends Cc{constructor(){super(new No(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ko=class extends Rc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Pc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Bc="\\[\\]\\.:\\/",Wg=new RegExp("["+Bc+"]","g"),kc="[^"+Bc+"]",Xg="[^"+Bc.replace("\\.","")+"]",qg=/((?:WC+[\/:])*)/.source.replace("WC",kc),Yg=/(WCOD+)?/.source.replace("WCOD",Xg),$g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kc),Zg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kc),Kg=new RegExp("^"+qg+Yg+$g+Zg+"$"),Jg=["material","materials","bones","map"],Lc=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wg,"")}static parseTrackName(t){let e=Kg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=Lc;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var H1=new Float32Array(1);var Ho=class{constructor(t,e,n=0,s=1/0){this.ray=new is(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Ic(t,this,n,e),n.sort(Fh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ic(t[s],this,n,e);return n.sort(Fh),n}};function Fh(i,t){return i.distance-t.distance}function Ic(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)Ic(s[r],t,e,!0)}}var Ar=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Qe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var au={type:"change"},Hc={type:"start"},cu={type:"end"},qo=new is,lu=new Rn,jg=Math.cos(70*Jh.DEG2RAD),Yo=class extends ii{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Jn.ROTATE,MIDDLE:Jn.DOLLY,RIGHT:Jn.PAN},this.touches={ONE:ai.ROTATE,TWO:ai.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(E){E.addEventListener("keydown",bt),this._domElementKeyEvents=E},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",bt),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(au),n.update(),r=s.NONE},this.update=(function(){let E=new V,z=new _n().setFromUnitVectors(t.up,new V(0,1,0)),$=z.clone().invert(),q=new V,st=new _n,pt=new V,gt=2*Math.PI;return function(et=null){let L=n.object.position;E.copy(L).sub(n.target),E.applyQuaternion(z),a.setFromVector3(E),n.autoRotate&&r===s.NONE&&F(S(et)),n.enableDamping?(a.theta+=c.theta*n.dampingFactor,a.phi+=c.phi*n.dampingFactor):(a.theta+=c.theta,a.phi+=c.phi);let j=n.minAzimuthAngle,Q=n.maxAzimuthAngle;isFinite(j)&&isFinite(Q)&&(j<-Math.PI?j+=gt:j>Math.PI&&(j-=gt),Q<-Math.PI?Q+=gt:Q>Math.PI&&(Q-=gt),j<=Q?a.theta=Math.max(j,Math.min(Q,a.theta)):a.theta=a.theta>(j+Q)/2?Math.max(j,a.theta):Math.min(Q,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&M||n.object.isOrthographicCamera?a.radius=W(a.radius):a.radius=W(a.radius*l),E.setFromSpherical(a),E.applyQuaternion($),L.copy(n.target).add(E),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),h.set(0,0,0));let Mt=!1;if(n.zoomToCursor&&M){let _t=null;if(n.object.isPerspectiveCamera){let Ut=E.length();_t=W(Ut*l);let Bt=Ut-_t;n.object.position.addScaledVector(_,Bt),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let Ut=new V(b.x,b.y,0);Ut.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/l)),n.object.updateProjectionMatrix(),Mt=!0;let Bt=new V(b.x,b.y,0);Bt.unproject(n.object),n.object.position.sub(Bt).add(Ut),n.object.updateMatrixWorld(),_t=E.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;_t!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(_t).add(n.object.position):(qo.origin.copy(n.object.position),qo.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(qo.direction))<jg?t.lookAt(n.target):(lu.setFromNormalAndCoplanarPoint(n.object.up,n.target),qo.intersectPlane(lu,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/l)),n.object.updateProjectionMatrix(),Mt=!0);return l=1,M=!1,Mt||q.distanceToSquared(n.object.position)>o||8*(1-st.dot(n.object.quaternion))>o||pt.distanceToSquared(n.target)>0?(n.dispatchEvent(au),q.copy(n.object.position),st.copy(n.object.quaternion),pt.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",A),n.domElement.removeEventListener("pointerdown",ie),n.domElement.removeEventListener("pointercancel",T),n.domElement.removeEventListener("wheel",vt),n.domElement.removeEventListener("pointermove",D),n.domElement.removeEventListener("pointerup",T),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",bt),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,o=1e-6,a=new Ar,c=new Ar,l=1,h=new V,u=new Xt,f=new Xt,p=new Xt,v=new Xt,g=new Xt,m=new Xt,d=new Xt,y=new Xt,x=new Xt,_=new V,b=new Xt,M=!1,w=[],k={};function S(E){return E!==null?2*Math.PI/60*n.autoRotateSpeed*E:2*Math.PI/60/60*n.autoRotateSpeed}function R(E){let z=Math.abs(E)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*z)}function F(E){c.theta-=E}function G(E){c.phi-=E}let B=(function(){let E=new V;return function($,q){E.setFromMatrixColumn(q,0),E.multiplyScalar(-$),h.add(E)}})(),U=(function(){let E=new V;return function($,q){n.screenSpacePanning===!0?E.setFromMatrixColumn(q,1):(E.setFromMatrixColumn(q,0),E.crossVectors(n.object.up,E)),E.multiplyScalar($),h.add(E)}})(),Z=(function(){let E=new V;return function($,q){let st=n.domElement;if(n.object.isPerspectiveCamera){let pt=n.object.position;E.copy(pt).sub(n.target);let gt=E.length();gt*=Math.tan(n.object.fov/2*Math.PI/180),B(2*$*gt/st.clientHeight,n.object.matrix),U(2*q*gt/st.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(B($*(n.object.right-n.object.left)/n.object.zoom/st.clientWidth,n.object.matrix),U(q*(n.object.top-n.object.bottom)/n.object.zoom/st.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function P(E){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?l/=E:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Y(E){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?l*=E:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function X(E,z){if(!n.zoomToCursor)return;M=!0;let $=n.domElement.getBoundingClientRect(),q=E-$.left,st=z-$.top,pt=$.width,gt=$.height;b.x=q/pt*2-1,b.y=-(st/gt)*2+1,_.set(b.x,b.y,1).unproject(n.object).sub(n.object.position).normalize()}function W(E){return Math.max(n.minDistance,Math.min(n.maxDistance,E))}function rt(E){u.set(E.clientX,E.clientY)}function ut(E){X(E.clientX,E.clientX),d.set(E.clientX,E.clientY)}function ft(E){v.set(E.clientX,E.clientY)}function K(E){f.set(E.clientX,E.clientY),p.subVectors(f,u).multiplyScalar(n.rotateSpeed);let z=n.domElement;F(2*Math.PI*p.x/z.clientHeight),G(2*Math.PI*p.y/z.clientHeight),u.copy(f),n.update()}function mt(E){y.set(E.clientX,E.clientY),x.subVectors(y,d),x.y>0?P(R(x.y)):x.y<0&&Y(R(x.y)),d.copy(y),n.update()}function Tt(E){g.set(E.clientX,E.clientY),m.subVectors(g,v).multiplyScalar(n.panSpeed),Z(m.x,m.y),v.copy(g),n.update()}function Pt(E){X(E.clientX,E.clientY),E.deltaY<0?Y(R(E.deltaY)):E.deltaY>0&&P(R(E.deltaY)),n.update()}function Lt(E){let z=!1;switch(E.code){case n.keys.UP:E.ctrlKey||E.metaKey||E.shiftKey?G(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):Z(0,n.keyPanSpeed),z=!0;break;case n.keys.BOTTOM:E.ctrlKey||E.metaKey||E.shiftKey?G(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):Z(0,-n.keyPanSpeed),z=!0;break;case n.keys.LEFT:E.ctrlKey||E.metaKey||E.shiftKey?F(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):Z(n.keyPanSpeed,0),z=!0;break;case n.keys.RIGHT:E.ctrlKey||E.metaKey||E.shiftKey?F(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):Z(-n.keyPanSpeed,0),z=!0;break}z&&(E.preventDefault(),n.update())}function Wt(E){if(w.length===1)u.set(E.pageX,E.pageY);else{let z=it(E),$=.5*(E.pageX+z.x),q=.5*(E.pageY+z.y);u.set($,q)}}function qt(E){if(w.length===1)v.set(E.pageX,E.pageY);else{let z=it(E),$=.5*(E.pageX+z.x),q=.5*(E.pageY+z.y);v.set($,q)}}function Vt(E){let z=it(E),$=E.pageX-z.x,q=E.pageY-z.y,st=Math.sqrt($*$+q*q);d.set(0,st)}function ue(E){n.enableZoom&&Vt(E),n.enablePan&&qt(E)}function nt(E){n.enableZoom&&Vt(E),n.enableRotate&&Wt(E)}function Et(E){if(w.length==1)f.set(E.pageX,E.pageY);else{let $=it(E),q=.5*(E.pageX+$.x),st=.5*(E.pageY+$.y);f.set(q,st)}p.subVectors(f,u).multiplyScalar(n.rotateSpeed);let z=n.domElement;F(2*Math.PI*p.x/z.clientHeight),G(2*Math.PI*p.y/z.clientHeight),u.copy(f)}function Nt(E){if(w.length===1)g.set(E.pageX,E.pageY);else{let z=it(E),$=.5*(E.pageX+z.x),q=.5*(E.pageY+z.y);g.set($,q)}m.subVectors(g,v).multiplyScalar(n.panSpeed),Z(m.x,m.y),v.copy(g)}function Yt(E){let z=it(E),$=E.pageX-z.x,q=E.pageY-z.y,st=Math.sqrt($*$+q*q);y.set(0,st),x.set(0,Math.pow(y.y/d.y,n.zoomSpeed)),P(x.y),d.copy(y);let pt=(E.pageX+z.x)*.5,gt=(E.pageY+z.y)*.5;X(pt,gt)}function zt(E){n.enableZoom&&Yt(E),n.enablePan&&Nt(E)}function ye(E){n.enableZoom&&Yt(E),n.enableRotate&&Et(E)}function ie(E){n.enabled!==!1&&(w.length===0&&(n.domElement.setPointerCapture(E.pointerId),n.domElement.addEventListener("pointermove",D),n.domElement.addEventListener("pointerup",T)),H(E),E.pointerType==="touch"?It(E):ot(E))}function D(E){n.enabled!==!1&&(E.pointerType==="touch"?At(E):yt(E))}function T(E){J(E),w.length===0&&(n.domElement.releasePointerCapture(E.pointerId),n.domElement.removeEventListener("pointermove",D),n.domElement.removeEventListener("pointerup",T)),n.dispatchEvent(cu),r=s.NONE}function ot(E){let z;switch(E.button){case 0:z=n.mouseButtons.LEFT;break;case 1:z=n.mouseButtons.MIDDLE;break;case 2:z=n.mouseButtons.RIGHT;break;default:z=-1}switch(z){case Jn.DOLLY:if(n.enableZoom===!1)return;ut(E),r=s.DOLLY;break;case Jn.ROTATE:if(E.ctrlKey||E.metaKey||E.shiftKey){if(n.enablePan===!1)return;ft(E),r=s.PAN}else{if(n.enableRotate===!1)return;rt(E),r=s.ROTATE}break;case Jn.PAN:if(E.ctrlKey||E.metaKey||E.shiftKey){if(n.enableRotate===!1)return;rt(E),r=s.ROTATE}else{if(n.enablePan===!1)return;ft(E),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Hc)}function yt(E){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;K(E);break;case s.DOLLY:if(n.enableZoom===!1)return;mt(E);break;case s.PAN:if(n.enablePan===!1)return;Tt(E);break}}function vt(E){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(E.preventDefault(),n.dispatchEvent(Hc),Pt(E),n.dispatchEvent(cu))}function bt(E){n.enabled===!1||n.enablePan===!1||Lt(E)}function It(E){switch(O(E),w.length){case 1:switch(n.touches.ONE){case ai.ROTATE:if(n.enableRotate===!1)return;Wt(E),r=s.TOUCH_ROTATE;break;case ai.PAN:if(n.enablePan===!1)return;qt(E),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case ai.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;ue(E),r=s.TOUCH_DOLLY_PAN;break;case ai.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;nt(E),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Hc)}function At(E){switch(O(E),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;Et(E),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;Nt(E),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;zt(E),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;ye(E),n.update();break;default:r=s.NONE}}function A(E){n.enabled!==!1&&E.preventDefault()}function H(E){w.push(E.pointerId)}function J(E){delete k[E.pointerId];for(let z=0;z<w.length;z++)if(w[z]==E.pointerId){w.splice(z,1);return}}function O(E){let z=k[E.pointerId];z===void 0&&(z=new Xt,k[E.pointerId]=z),z.set(E.pageX,E.pageY)}function it(E){let z=E.pointerId===w[0]?w[1]:w[0];return k[z]}n.domElement.addEventListener("contextmenu",A),n.domElement.addEventListener("pointerdown",ie),n.domElement.addEventListener("pointercancel",T),n.domElement.addEventListener("wheel",vt,{passive:!1}),this.update()}};var we={uT:{value:0},uN:{value:0},uGrow:{value:0},uFold:{value:0},uFocus:{value:new V(0,0,60)},uRect:{value:new Ve(-640,-570,500,500)},uCut:{value:new Ve(0,0,-1,0)},uHQ:{value:0},uDet:{value:new V(0,0,1)}},hu=`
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
`;function Sn(i={}){let t=new Bo({vertexColors:!0,roughness:i.rough??.78,metalness:i.metal??0,envMapIntensity:1,side:i.double?Cn:ni});return t.defines=Object.assign(t.defines||{},i.defs||{}),t.onBeforeCompile=e=>{Object.assign(e.uniforms,we),e.vertexShader=hu+e.vertexShader.replace("#include <begin_vertex>",uu).replace("#include <color_vertex>",`#include <color_vertex>
#ifdef INST
 vColor*=mix(vec3(1.),iCol,aTint);
#endif`).replace("#include <project_vertex>",`#include <project_vertex>
`+Qg),e.fragmentShader=t1+e.fragmentShader.replace("#include <color_fragment>",e1).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 if(gR>=0.) roughnessFactor=gR;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 if(gM>=0.) metalnessFactor=gM;`).replace("#include <opaque_fragment>",n1)},t.customProgramCacheKey=()=>"pbr"+JSON.stringify(i.defs||{}),t}function Vc(i={}){let t=new Sr({depthPacking:Nc});return t.defines=Object.assign(t.defines||{},i.defs||{}),t.onBeforeCompile=e=>{Object.assign(e.uniforms,we),e.vertexShader=hu+e.vertexShader.replace("#include <begin_vertex>",uu)},t.customProgramCacheKey=()=>"dep"+JSON.stringify(i.defs||{}),t}var cs={blending:Rr,blendEquation:_i,blendSrc:ts,blendDst:es,blendSrcAlpha:Cr,blendDstAlpha:Qs,transparent:!0,depthWrite:!1},fu={...cs,blendDst:Qs},$o=class{constructor(t,e){this.r=t,this.samples=e;let n={minFilter:gn,magFilter:gn};this.rt=new Mn(4,4,{...n,samples:e,depthTexture:new Js(4,4,ei)}),this.r2=new Mn(4,4,{...n,depthBuffer:!1});let s="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",r={depthTest:!1,depthWrite:!1};this.m=new De({uniforms:{tC:{value:this.rt.texture},tD:{value:this.rt.depthTexture},uR:{value:new Xt(1,1)},uNF:{value:new Xt(1,100)},uP:{value:1},uN:we.uN,uIn:{value:0},uInk:{value:0},tB:{value:null},uBl:{value:0},tD2:{value:null},tA:{value:null},uAO:{value:0},uTilt:{value:0},uPx:{value:1}},vertexShader:s,...r,fragmentShader:`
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
}`}),this.f=new De({uniforms:{t:{value:this.r2.texture},uR:this.m.uniforms.uR},vertexShader:s,...r,fragmentShader:`
varying vec2 v; uniform sampler2D t; uniform vec2 uR;
void main(){ vec2 px=1./uR; vec4 c=texture2D(t,v);
 float a=texture2D(t,v+vec2(-.5,-.5)*px).a,b=texture2D(t,v+vec2(.5,-.5)*px).a,d=texture2D(t,v+vec2(-.5,.5)*px).a,e=texture2D(t,v+vec2(.5,.5)*px).a;
 float lo=min(c.a,min(min(a,b),min(d,e))),hi=max(c.a,max(max(a,b),max(d,e)));
 if(hi-lo<.035){gl_FragColor=vec4(c.rgb,1.);return;}
 vec2 g=vec2(-((a+b)-(d+e)),(a+d)-(b+e)); float q=max((a+b+d+e)*.03,.008); g=clamp(g/(min(abs(g.x),abs(g.y))+q),-6.,6.)*px;
 vec3 m=.5*(texture2D(t,v+g*(1./3.-.5)).rgb+texture2D(t,v+g*(2./3.-.5)).rgb);
 vec4 n1=texture2D(t,v-g*.5),n2=texture2D(t,v+g*.5); vec3 n=m*.5+.25*(n1.rgb+n2.rgb); float l=dot(n,vec3(.299,.587,.114));
 gl_FragColor=vec4(l<lo||l>hi?m:n,1.); }`}),this.a1=new Mn(4,4,{...n,depthBuffer:!1}),this.ap=new De({uniforms:{tD:{value:this.rt.depthTexture},uR:this.m.uniforms.uR,uNF:this.m.uniforms.uNF,uPx:this.m.uniforms.uPx},vertexShader:s,...r,fragmentShader:`
varying vec2 v; uniform sampler2D tD; uniform vec2 uR,uNF; uniform float uPx;
float lz(vec2 u){float d=texture2D(tD,u).x*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-d*(uNF.y-uNF.x));}
void main(){ vec2 px=1./uR; float z=lz(v),w0=1./z,o=0.; vec2 g=mod(floor(gl_FragCoord.xy),4.); float n=(g.x+g.y*4.)/16.;
 for(int i=0;i<7;i++){ float a=(float(i)+n)*.4488,R=.3+1.9*fract(float(i)*.618+n); vec2 q=vec2(cos(a),sin(a))*clamp(R*uPx/z,1.5,60.)*px;
  float za=lz(v+q),zb=lz(v-q),dd=((1./za+1./zb)*.5-w0)*z*z/R; float jump=max(abs(za-z),abs(zb-z))/R; o+=clamp(dd-.05,0.,.8)*(1.-smoothstep(1.6,3.4,jump)); }
 gl_FragColor=vec4(clamp(o*.42,0.,.8)); }`}),this.a2=this.a1.clone(),this.a4=new De({uniforms:{t:{value:this.a1.texture},d:{value:new Xt}},vertexShader:s,...r,fragmentShader:"varying vec2 v;uniform sampler2D t;uniform vec2 d;void main(){gl_FragColor=(texture2D(t,v+d*vec2(-.5,-.5))+texture2D(t,v+d*vec2(1.5,-.5))+texture2D(t,v+d*vec2(-.5,1.5))+texture2D(t,v+d*vec2(1.5,1.5)))*.25;}"}),this.b1=new Mn(4,4,{...n,depthBuffer:!1,type:ns}),this.b2=this.b1.clone(),this.t1=this.b1.clone(),this.bloom=!1,this.tilt=0,this.ao=1,this.gl=1,this.aoOK=!0,this.cp=new De({uniforms:{t:{value:this.rt.texture}},vertexShader:s,...r,fragmentShader:"varying vec2 v;uniform sampler2D t;void main(){gl_FragColor=vec4(texture2D(t,v).rgb,1.);}"}),this.bp=new De({uniforms:{t:{value:this.rt.texture},uN:we.uN},vertexShader:s,...r,fragmentShader:"varying vec2 v;uniform sampler2D t;uniform float uN;void main(){vec3 c=texture2D(t,v).rgb;float l=max(c.r,max(c.g,c.b));float th=mix(.93,.55,uN);gl_FragColor=vec4(c*smoothstep(th,th+.25,l),1.);}"}),this.bb=new De({uniforms:{t:{value:null},d:{value:new Xt}},vertexShader:s,...r,fragmentShader:"varying vec2 v;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.07;gl_FragColor=vec4(c,1.);}"}),this.s=new ss,this.q=new _e(new ri(2,2),this.m),this.q.frustumCulled=!1,this.s.add(this.q),this.c=new Zs,this.smooth=!0}aa(t){this.samples=this.rt.samples=t,this.rt.dispose()}size(t,e,n){this.rt.setSize(t,e),this.r2.setSize(t,e),this.bw=Math.max(1,t>>2),this.bh=Math.max(1,e>>2),this.b1.setSize(this.bw,this.bh),this.b2.setSize(this.bw,this.bh),this.t1.setSize(this.bw,this.bh);for(let s of[this.a1,this.a2])s.setSize(Math.max(1,t>>1),Math.max(1,e>>1));this.a4.uniforms.d.value.set(1/this.a1.width,1/this.a1.height),this.m.uniforms.uR.value.set(t,e),this.m.uniforms.uP.value=n}render(t,e){this.m.uniforms.uNF.value.set(e.near,e.far);let n=this.r;n.setRenderTarget(this.rt),n.render(t,e);let s=this.m.uniforms,r=this.q,o=(a,c)=>{r.material=this.bb;for(let l=0;l<c;l++)this.bb.uniforms.t.value=a.texture,this.bb.uniforms.d.value.set((1+l)/this.bw,0),n.setRenderTarget(this.b2),n.render(this.s,this.c),this.bb.uniforms.t.value=this.b2.texture,this.bb.uniforms.d.value.set(0,(1+l)/this.bh),n.setRenderTarget(a),n.render(this.s,this.c)};s.uAO.value=this.bloom&&this.aoOK?this.ao:0,s.uPx.value=this.bh*2/Math.tan(e.fov*Math.PI/360),s.uTilt.value=this.bloom?this.tilt:0,s.uBl.value=this.bloom?.8*this.gl:0,this.bloom&&s.uAO.value>0&&(r.material=this.ap,n.setRenderTarget(this.a1),n.render(this.s,this.c),r.material=this.a4,n.setRenderTarget(this.a2),n.render(this.s,this.c),s.tA.value=this.a2.texture),this.bloom&&(r.material=this.bp,n.setRenderTarget(this.b1),n.render(this.s,this.c),o(this.b1,3),s.tB.value=this.b1.texture,this.tilt>0&&(r.material=this.cp,n.setRenderTarget(this.t1),n.render(this.s,this.c),o(this.t1,1),s.tD2.value=this.t1.texture)),this.q.material=this.m,n.setRenderTarget(this.smooth?this.r2:null),n.render(this.s,this.c),this.smooth&&(this.q.material=this.f,n.setRenderTarget(null),n.render(this.s,this.c))}};var Ir=new Set,Gc=[],Wc=!1,xu=0,Kc=0;function Jc(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length;Ir.size&&Ir.clear(),xu=Kc=0;let r=_u(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a=0,c=0,l=0;if(n&&(r=c1(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let f=e;f<s;f+=e){let p=i[f],v=i[f+1];p<a&&(a=p),v<c&&(c=v),p>h&&(h=p),v>u&&(u=v)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}for(du(r,o,a,c,l);Gc.length;)du(Gc.pop(),o,a,c,l);return o}function _u(i,t,e,n,s){let r=null,o=b1(i,t,e,n);if(xu+=s?Math.abs(o):-Math.abs(o),s===o>0)for(let a=t;a<e;a+=n)r=gu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=gu(a/n|0,i[a],i[a+1],r);return r&&Dr(r,r.next)&&(Ur(r),r=r.next),r}function hs(i,t=i){let e=t===i,n=i,s;do s=!1,n!==n.next&&(Ir.size===0||!Ir.has(n))&&(Dr(n,n.next)||Ne(n.prev,n,n.next)===0)?((e||n===t)&&(t=n.prev),Wc=!0,Ur(n),n=n.prev,s=!0):(e||n!==t)&&(n=n.next,s=!e);while(s||n!==t);return t}function du(i,t,e,n,s){s&&m1(i,e,n,s);let r=i,o=!1,a=s?i1(i):!1,c=0;for(;i.prev!==i.next;){let l=i.prev,h=i.next,u=Ne(l,i,h);if(u<0&&(a||(s?r1(i,e,n,s):s1(i)))){t.push(l.i,i.i,h.i),c-=u,Ur(i),i=h,r=h;continue}if(a=!1,i=h,i===r){if(Wc=!1,i=hs(i),Wc){r=i;continue}if(!o){i=o1(i,t),r=i,o=!0;continue}a1(i);break}}Kc+=c}function i1(i){let t=i;do{if(Ne(t.prev,t,t.next)>=0)return!1;t=t.next}while(t!==i);return!0}function s1(i){let t=i.prev,e=i,n=i.next,s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),p=Math.max(a,c,l),v=n.next;for(;v!==t;){if(v.x>=h&&v.x<=f&&v.y>=u&&v.y<=p&&!(s===v.x&&a===v.y)&&jo(s,a,r,c,o,l,v.x,v.y)&&Ne(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function r1(i,t,e,n){let s=i.prev,r=i,o=i.next,a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(a,c,l),v=Math.min(h,u,f),g=Math.max(a,c,l),m=Math.max(h,u,f),d=$c(p,v,t,e,n),y=$c(g,m,t,e,n),x=i.prevZ;for(;x&&x.z>=d;){if(x.x>=p&&x.x<=g&&x.y>=v&&x.y<=m&&x!==o&&!(a===x.x&&h===x.y)&&jo(a,h,c,u,l,f,x.x,x.y)&&Ne(x.prev,x,x.next)>=0)return!1;x=x.prevZ}let _=i.nextZ;for(;_&&_.z<=y;){if(_.x>=p&&_.x<=g&&_.y>=v&&_.y<=m&&_!==o&&!(a===_.x&&h===_.y)&&jo(a,h,c,u,l,f,_.x,_.y)&&Ne(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function o1(i,t){let e=i,n=!1;do{let s=e.prev,r=e.next.next;bu(s,e,e.next,r,!1)&&Nr(s,r)&&Nr(r,s)&&(t.push(s.i,e.i,r.i),Kc+=Math.abs(Ne(s,e,r)),Ur(e),Ur(e.next),e=i=r,n=!0),e=e.next}while(e!==i);return n?hs(e):e}function a1(i){let t=i;do{let e=t.next.next;for(;e!==t.prev;){if(t.i!==e.i&&_1(t,e)){let n=Mu(t,e);t=hs(t,t.next),n=hs(n,n.next),Gc.push(n,t);return}e=e.next}t=t.next}while(t!==i)}var Xc=!1;function c1(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=_u(i,a,c,n,!1);l===l.next&&Ir.add(l),s.push(x1(l))}s.sort(l1),u1(i.length/n,t.length),yu(e,e),Xc=!0;for(let r=0;r<s.length;r++)e=h1(s[r],e);return Xc=!1,hs(e)}function l1(i,t){return i.x-t.x||i.y-t.y||(i.next.y-i.y)/(i.next.x-i.x)-(t.next.y-t.y)/(t.next.x-t.x)}function h1(i,t){let e=d1(i,t);if(!e)return t;let n=Mu(e,i),s=n.next;yu(e,s.next),hs(n.prev,n);let r=e.prev;return Ne(r,e,i)===0&&(r.x-e.x)*(i.x-e.x)+(r.y-e.y)*(i.y-e.y)<0?e:hs(e,e.next)}var vu=16,ke=new Float64Array(0),Jo=0,qc=[],Yc=[];function u1(i,t){let e=Math.ceil((i+2*t)/vu)+t+2;ke.length<e*4&&(ke=new Float64Array(e*4)),Jo=0}function yu(i,t){let e=i;do{let n=Jo++;qc[n]=e;let s=e.x,r=e.y,o=e.x,a=e.y,c=0;do{let h=e.next;e.z=n,h.x<s&&(s=h.x),h.x>o&&(o=h.x),h.y<r&&(r=h.y),h.y>a&&(a=h.y),e=h}while(++c<vu&&e!==t);Yc[n]=e;let l=n*4;ke[l]=s,ke[l+1]=r,ke[l+2]=o,ke[l+3]=a}while(e!==t)}function f1(i,t){let e=i.z*4;t.x<ke[e]&&(ke[e]=t.x),t.y<ke[e+1]&&(ke[e+1]=t.y),t.x>ke[e+2]&&(ke[e+2]=t.x),t.y>ke[e+3]&&(ke[e+3]=t.y)}function pu(i){let t=Yc[i];for(;t.prev.next!==t;)t=t.next;return Yc[i]=t,t}function mu(i){let t=qc[i];for(;t.prev.next!==t;)t=t.next;return qc[i]=t,t}function d1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Dr(i,e))return e;for(let f=0,p=0;f<Jo;f++,p+=4){if(s<ke[p+1]||s>ke[p+3]||ke[p]>n||ke[p+2]<=r)continue;let v=pu(f);e=mu(f);do{if(Dr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=n&&g>r&&(r=g,o=e.x<e.next.x?e:e.next,g===n))return o}e=e.next}while(e!==v)}if(!o)return null;let a=o.x,c=o.y,l=Math.min(s,c),h=Math.max(s,c),u=1/0;for(let f=0,p=0;f<Jo;f++,p+=4){if(ke[p+2]<a||ke[p]>n||ke[p+3]<l||ke[p+1]>h)continue;let v=pu(f);e=mu(f);do{if(n>=e.x&&e.x>=a&&n!==e.x&&jo(s<c?n:r,s,a,c,s<c?r:n,s,e.x,e.y)){let g=Math.abs(s-e.y)/(n-e.x);(Nr(e,i)||e.y===s&&e.next.y===s&&e.next.x>n)&&(g<u||g===u&&(e.x>o.x||e.x===o.x&&p1(o,e)))&&(o=e,u=g)}e=e.next}while(e!==v)}return o}function p1(i,t){return Ne(i.prev,i,t.prev)<0&&Ne(t.next,i,i.next)<0}var Ln=[],nr=[],ls=new Uint32Array(0),Pr=new Uint32Array(0),Lr=new Uint32Array(256);function m1(i,t,e,n){let s=i,r=0;do s.z=$c(s.x,s.y,t,e,n),Ln[r++]=s,s=s.next;while(s!==i);g1(r);let o=null;for(let a=0;a<r;a++){let c=Ln[a];c.prevZ=o,o&&(o.nextZ=c),o=c}o.nextZ=null,Ln.fill(null,0,r),nr.fill(null,0,r)}function g1(i){if(i<=32){for(let t=1;t<i;t++){let e=Ln[t],n=e.z,s=t-1;for(;s>=0&&Ln[s].z>n;)Ln[s+1]=Ln[s],s--;Ln[s+1]=e}return}ls.length<i&&(ls=new Uint32Array(i),Pr=new Uint32Array(i),nr=new Array(i));for(let t=0;t<i;t++)ls[t]=Ln[t].z;Zo(i,Ln,ls,nr,Pr,0),Zo(i,nr,Pr,Ln,ls,8),Zo(i,Ln,ls,nr,Pr,16),Zo(i,nr,Pr,Ln,ls,24)}function Zo(i,t,e,n,s,r){Lr.fill(0);for(let a=0;a<i;a++)Lr[e[a]>>>r&255]++;let o=0;for(let a=0;a<256;a++){let c=Lr[a];Lr[a]=o,o+=c}for(let a=0;a<i;a++){let c=e[a],l=Lr[c>>>r&255]++;n[l]=t[a],s[l]=c}}function $c(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function x1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function jo(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function _1(i,t){let e=Dr(i,t)&&Ne(i.prev,i,i.next)>0&&Ne(t.prev,t,t.next)>0;return i.next.i!==t.i&&(e||Nr(i,t)&&Nr(t,i)&&(Ne(i.prev,i,t.prev)!==0||Ne(i,t.prev,t)!==0))&&!v1(i,t)&&(e||y1(i,t))}function Ne(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Dr(i,t){return i.x===t.x&&i.y===t.y}function bu(i,t,e,n,s=!0){let r=Ne(i,t,e),o=Ne(i,t,n),a=Ne(e,n,i),c=Ne(e,n,t);return(r>0&&o<0||r<0&&o>0)&&(a>0&&c<0||a<0&&c>0)?!0:s?!!(r===0&&Ko(i,e,t)||o===0&&Ko(i,n,t)||a===0&&Ko(e,i,n)||c===0&&Ko(e,t,n)):!1}function Ko(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function v1(i,t){let e=Math.min(i.x,t.x),n=Math.max(i.x,t.x),s=Math.min(i.y,t.y),r=Math.max(i.y,t.y),o=i;do{let a=o.next;if(o.x>n&&a.x>n||o.x<e&&a.x<e||o.y>r&&a.y>r||o.y<s&&a.y<s){o=a;continue}if(o.i!==i.i&&a.i!==i.i&&o.i!==t.i&&a.i!==t.i&&bu(o,a,i,t))return!0;o=a}while(o!==i);return!1}function Nr(i,t){return Ne(i.prev,i,i.next)<0?Ne(i,t,i.next)>=0&&Ne(i,i.prev,t)>=0:Ne(i,t,i.prev)<0||Ne(i,i.next,t)<0}function y1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do{let o=e.next;e.y>r!=o.y>r&&s<(o.x-e.x)*(r-e.y)/(o.y-e.y)+e.x&&(n=!n),e=o}while(e!==i);return n}function Mu(i,t){let e=Zc(i.i,i.x,i.y),n=Zc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function gu(i,t,e,n){let s=Zc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ur(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ),Xc&&f1(i.prev,i.next)}function Zc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function b1(i,t,e,n){let s=i[t+1],r=0;for(let o=t,a=e-n;o<e;o+=n)r+=(i[a]-i[o])*(i[o+1]-s+(i[a+1]-s)),a=o;return r}var Qo=new Zt,jc={},us=i=>Array.isArray(i)?i:jc[i]?jc[i]:(Qo.set(i),jc[i]=[Qo.r,Qo.g,Qo.b]),Qc=1,ci=()=>(Qc=(Qc*.61803398875+.137)%1,.04+Qc*.92),Ht=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[],this.w=[],this.ct=[],this.x=[],this.t=[],this.sw=[],this.ctr=[9999,0],this.tint=0,this.swing=0,this.M=null,this.bev=0,this.fine=[]}at(t,e){return this.ctr=[t,e],this}xf(t=0,e=0,n=0,s=0){return this.M=[t,e,n,Math.cos(s),Math.sin(s)],this}v(t,e,n,s,r,o,a,c,l){let h=this.M;if(h){let u=t*h[3]+n*h[4],f=-t*h[4]+n*h[3];t=u+h[0],e+=h[1],n=f+h[2];let p=s*h[3]+o*h[4],v=-s*h[4]+o*h[3];s=p,o=v}return this.p.push(t,e,n),this.n.push(s,r,o),this.c.push(a[0],a[1],a[2]),this.i.push(c),this.ct.push(this.ctr[0],this.ctr[1]),this.t.push(this.tint),this.sw.push(this.swing),l?this.w.push(l[0],l[1],l[2],l[3]):this.w.push(0,0,0,0),this.p.length/3-1}quad(t,e,n,s,r,o={}){let a=e[0]-t[0],c=e[1]-t[1],l=e[2]-t[2],h=s[0]-t[0],u=s[1]-t[1],f=s[2]-t[2],p=c*f-l*u,v=l*h-a*f,g=a*u-c*h,m=Math.hypot(p,v,g)||1;p/=m,v/=m,g/=m,o.n&&([p,v,g]=o.n),r=us(r);let d=o.id??ci(),y=o.w||[],x=this.v(...t,p,v,g,r,d,y[0]),_=this.v(...e,p,v,g,r,d,y[1]),b=this.v(...n,p,v,g,r,d,y[2]),M=this.v(...s,p,v,g,r,d,y[3]);return this.x.push(x,_,b,x,b,M),this}tri(t,e,n,s,r={}){let o=e[0]-t[0],a=e[1]-t[1],c=e[2]-t[2],l=n[0]-t[0],h=n[1]-t[1],u=n[2]-t[2],f=a*u-c*h,p=c*l-o*u,v=o*h-a*l,g=Math.hypot(f,p,v)||1;s=us(s);let m=r.id??ci(),d=[f/g,p/g,v/g];return this.x.push(this.v(...t,...d,s,m),this.v(...e,...d,s,m),this.v(...n,...d,s,m)),this}box(t,e,n,s,r,o,a,c={}){let l=c.r||0,h=Math.cos(l),u=Math.sin(l),f=s/2,p=o/2,v=e,g=e+r,m=f*(c.tx??1),d=p*(c.tz??1),y=c.sh||0,x=(k,S,R)=>[t+k*h+R*u,S,n-k*u+R*h],_=c.top||a,b=c.win||0,M=Math.round(c.seed??Math.random()*90);if(this.bev&&!b&&c.topId===void 0&&!c.bot){let k=Math.min(this.bev,Math.min(s,r,o)*.24);if(k>.012){let S=[x(-f,v,p),x(f,v,p),x(f,v,-p),x(-f,v,-p),x(-m+y,g,d),x(m+y,g,d),x(m+y,g,-d),x(-m+y,g,-d)],R=[[0,1,5,4,a],[1,2,6,5,c.front||a],[2,3,7,6,a],[3,0,4,7,c.back||a],[4,5,6,7,_]],F=ci(),G={},B=[],U=(P,Y,X)=>{let W=Math.hypot(Y[0]-P[0],Y[1]-P[1],Y[2]-P[2])||1,rt=Math.min(X,W*.4)/W;return[(Y[0]-P[0])*rt,(Y[1]-P[1])*rt,(Y[2]-P[2])*rt]};R.forEach((P,Y)=>{let[X,W,,rt]=P.slice(0,4).map(Lt=>S[Lt]),ut=[W[0]-X[0],W[1]-X[1],W[2]-X[2]],ft=[rt[0]-X[0],rt[1]-X[1],rt[2]-X[2]],K=[ut[1]*ft[2]-ut[2]*ft[1],ut[2]*ft[0]-ut[0]*ft[2],ut[0]*ft[1]-ut[1]*ft[0]],mt=Math.hypot(...K)||1;K=K.map(Lt=>Lt/mt),B.push(K);let Tt=us(P[4]),Pt=[0,1,2,3].map(Lt=>{let Wt=S[P[Lt]],qt=S[P[(Lt+1)%4]],Vt=S[P[(Lt+3)%4]],ue=Y<4&&Lt<2,nt=ue?Lt===0?U(Wt,qt,k):[0,0,0]:U(Wt,qt,k),Et=ue?Lt===1?U(Wt,Vt,k):[0,0,0]:U(Wt,Vt,k),Nt=[Wt[0]+nt[0]+Et[0],Wt[1]+nt[1]+Et[1],Wt[2]+nt[2]+Et[2]];return G[Y+"_"+P[Lt]]=this.v(...Nt,...K,Tt,F)});this.x.push(Pt[0],Pt[1],Pt[2],Pt[0],Pt[2],Pt[3])});let Z=(P,Y,X,W)=>{let rt=G[P+"_"+W],ut=G[P+"_"+X],ft=G[Y+"_"+X],K=G[Y+"_"+W];this.x.push(rt,ut,ft,rt,ft,K)};Z(0,1,1,5),Z(1,2,2,6),Z(2,3,3,7),Z(3,0,0,4),Z(0,4,5,4),Z(1,4,6,5),Z(2,4,7,6),Z(3,4,4,7);for(let[P,Y,X]of[[4,3,0],[5,0,1],[6,1,2],[7,2,3]])this.x.push(G[Y+"_"+P],G[X+"_"+P],G["4_"+P]);return this}}let w=k=>b?[[0,0,M,b],[k,0,M,b],[k,r,M,b],[0,r,M,b]]:null;return this.quad(x(-f,v,p),x(f,v,p),x(m+y,g,d),x(-m+y,g,d),a,{w:w(s)}),this.quad(x(f,v,-p),x(-f,v,-p),x(-m+y,g,-d),x(m+y,g,-d),a,{w:w(s)}),this.quad(x(f,v,p),x(f,v,-p),x(m+y,g,-d),x(m+y,g,d),c.front||a,{w:w(o)}),this.quad(x(-f,v,-p),x(-f,v,p),x(-m+y,g,d),x(-m+y,g,-d),c.back||a,{w:w(o)}),this.quad(x(-m+y,g,d),x(m+y,g,d),x(m+y,g,-d),x(-m+y,g,-d),_,c.topId!==void 0?{id:c.topId}:{}),c.bot&&this.quad(x(-f,v,-p),x(f,v,-p),x(f,v,p),x(-f,v,p),a),this}bevel(t,e,n,s,r={}){let o=0,a=t.length;for(let _=0;_<a;_++){let[b,M]=t[(_+a-1)%a],[w,k]=t[_];o+=b*k-w*M}o>0&&(t=t.slice().reverse());let c=r.b||.35,l=[];for(let _=0;_<a;_++){let b=t[(_+a-1)%a],M=t[_],w=t[(_+1)%a],k=Math.hypot(M[0]-b[0],M[1]-b[1]),S=Math.hypot(w[0]-M[0],w[1]-M[1]);if(k<.05||S<.05)continue;let R=Math.min(c,k*.3),F=Math.min(c,S*.3),G=((M[0]-b[0])*(w[1]-M[1])-(M[1]-b[1])*(w[0]-M[0]))/(k*S);if(Math.abs(G)<.17){l.push(M);continue}l.push([M[0]-(M[0]-b[0])/k*R,M[1]-(M[1]-b[1])/k*R],[M[0]+(w[0]-M[0])/S*F,M[1]+(w[1]-M[1])/S*F])}let h=l.length;if(h<3)return this.prism(t,e,n,s,r);let u=(_,b)=>f(_,_.map((M,w)=>{let k=_[(w+h-1)%h],S=_[(w+1)%h],R=M[0]-k[0],F=M[1]-k[1],G=S[0]-M[0],B=S[1]-M[1],U=Math.hypot(R,F)||1,Z=Math.hypot(G,B)||1;R/=U,F/=U,G/=Z,B/=Z;let P=F+B,Y=-(R+G),X=Math.hypot(P,Y)||1,W=Math.max(.35,(F*P-R*Y)/X);return[M[0]+P/X*b/W,M[1]+Y/X*b/W]})),f=(_,b)=>{for(let M=0;M<h;M++){let w=(M+1)%h;(_[w][0]-_[M][0])*(b[w][0]-b[M][0])+(_[w][1]-_[M][1])*(b[w][1]-b[M][1])<=0&&(b[M]=b[w]=[(b[M][0]+b[w][0])/2,(b[M][1]+b[w][1])/2])}return b},p=u(l,c),v=r.win||0,g=r.cw??.1,m=2.9+g*2.6,d=Math.round(r.seed??Math.random()*90)+g,y=n-c,x=0;for(let _=0;_<h;_++){let[b,M]=l[_],[w,k]=l[(_+1)%h],S=Math.hypot(w-b,k-M);if(S<.02)continue;let R=typeof s=="function"?s(_):s,F=S>1.6?v:0,G=Math.max(1,Math.round(S/m)),B=x*m,U=(x+G)*m;F&&r.out&&r.out.push({x:b,z:M,tx:(w-b)/S,tz:(k-M)/S,l:S,nc:G,cell:x}),this.quad([b,e,M],[w,e,k],[w,y,k],[b,y,M],R,{w:F?[[B,e,d,F],[U,e,d,F],[U,y,d,F],[B,y,d,F]]:null}),F&&(x+=G);let Z=p[_],P=p[(_+1)%h];this.quad([b,y,M],[w,y,k],[P[0],n,P[1]],[Z[0],n,Z[1]],r.top||R,{})}if(r.top!==null&&this.flat(p,n,r.top||s,r.topW),r.par){let _=this.x.length,b=r.par,M=u(l,c+.24);for(let w=0;w<h;w++){let k=(w+1)%h,S=p[w],R=p[k],F=M[w],G=M[k];this.quad([S[0],n,S[1]],[R[0],n,R[1]],[R[0],n+b,R[1]],[S[0],n+b,S[1]],r.top||s),this.quad([G[0],n,G[1]],[F[0],n,F[1]],[F[0],n+b,F[1]],[G[0],n+b,G[1]],r.top||s),this.quad([S[0],n+b,S[1]],[R[0],n+b,R[1]],[G[0],n+b,G[1]],[F[0],n+b,F[1]],r.cap||"#ffffff")}this.fine.push([_,this.x.length])}return this}prism(t,e,n,s,r={}){let o=0,a=t.length;for(let u=0;u<a;u++){let[f,p]=t[(u+a-1)%a],[v,g]=t[u];o+=f*g-v*p}o>0&&(t=t.slice().reverse());let c=r.win||0,l=Math.round(r.seed??Math.random()*90),h=0;for(let u=0;u<a;u++){let[f,p]=t[u],[v,g]=t[(u+1)%a],m=Math.hypot(v-f,g-p);if(m<.05)continue;let d=typeof s=="function"?s(u):s;this.quad([f,e,p],[v,e,g],[v,n,g],[f,n,p],d,{w:c?[[h,e,l,c],[h+m,e,l,c],[h+m,n,l,c],[h,n,l,c]]:null}),h+=Math.ceil(m/3)*3}return r.top!==null&&this.flat(t,n,r.top||s,r.topW),this}court(t,e,n,s,r={}){let o=bi(t),a=t.map(([f,p])=>[o[0]+(f-o[0])*e,o[1]+(p-o[1])*e]),c=t.length,l=0;for(let f=0;f<c;f++){let[p,v]=t[(f+c-1)%c],[g,m]=t[f];l+=p*m-g*v}this.prism(t,0,n,s,{...r,top:null});let h=ci(),u=ci();this.flat(a,.3,"#b9d29a");for(let f=0;f<c;f++){let p=(f+1)%c,v=t[f],g=t[p],m=a[f],d=a[p],y=Math.hypot(d[0]-m[0],d[1]-m[1]),x=[[v[0],n,v[1]],[g[0],n,g[1]],[d[0],n,d[1]],[m[0],n,m[1]]],_=[[d[0],0,d[1]],[m[0],0,m[1]],[m[0],n,m[1]],[d[0],n,d[1]]],b=[[0,0,44,1],[y,0,44,1],[y,n,44,1],[0,n,44,1]];l>0?(this.quad(x[1],x[0],x[3],x[2],r.top,{id:h}),this.quad(_[1],_[0],_[3],_[2],s,{w:b,id:u})):(this.quad(...x,r.top,{id:h}),this.quad(..._,s,{w:b,id:u}))}return this}flat(t,e,n,s,r){let o=t.flat(),a=Jc(o);n=us(n),r=r??ci();let c=this.p.length/3;for(let[l,h]of t)this.v(l,typeof e=="function"?e(l,h):e,h,0,1,0,n,r,s);for(let l=0;l<a.length;l+=3){let[h,u,f]=[a[l],a[l+1],a[l+2]],[p,v]=t[h],[g,m]=t[u],[d,y]=t[f];(g-p)*(y-v)-(m-v)*(d-p)<0?this.x.push(c+h,c+u,c+f):this.x.push(c+h,c+f,c+u)}return this}cyl(t,e,n,s,r,o,a,c,l={}){c=us(c);let h=ci(),u=l.axis,f=(g,m,d)=>{let y=Math.cos(g)*m,x=Math.sin(g)*m;return u==="z"?[t+y,e+x,n+d]:u==="x"?[t+d,e+y,n+x]:[t+y,e+d,n+x]},p=g=>{let m=Math.cos(g),d=Math.sin(g);return u==="z"?[m,d,0]:u==="x"?[0,m,d]:[m,0,d]},v=this.p.length/3;for(let g=0;g<=a;g++){let m=g/a*Math.PI*2;this.v(...f(m,s,0),...p(m),c,h),this.v(...f(m,r,o),...p(m),c,h)}for(let g=0;g<a;g++){let m=v+g*2;u?this.x.push(m,m+2,m+1,m+1,m+2,m+3):this.x.push(m,m+1,m+2,m+1,m+3,m+2)}if(l.cap!==!1){let g=us(l.capCol||c),m=ci();for(let[d,y,x]of u?[[0,s,-1],[o,r,1]]:[[o,r,1]]){if(y<.01)continue;let _=u==="z"?[0,0,x]:u==="x"?[x,0,0]:[0,1,0],b=this.v(...f(0,0,d),..._,g,m);for(let M=0;M<=a;M++)this.v(...f(M/a*Math.PI*2,y,d),..._,g,m);for(let M=1;M<=a;M++)(u==="z"||u==="x"?x>0:!1)?this.x.push(b,b+M,b+M+1):this.x.push(b,b+M+1,b+M)}}return this}blob(t,e,n,s,r,o,a,c=1,l=1){a=us(a);let h=new zo(1,l),u=h.attributes.position,f=ci(),p=this.p.length/3;for(let v=0;v<u.count;v++){let g=u.getX(v),m=u.getY(v),d=u.getZ(v),y=c===0?1:1+.13*Math.sin(g*5+c)*Math.cos(d*4+c*2)+.08*Math.sin(m*7+c);this.v(t+g*s*y,e+m*r*y,n+d*o*y,g,m,d,a,f),this.x.push(p+v)}return this}ribbon(t,e,n,s,r,o){let a=ln(t,e/2,o),c=ln(t,-e/2,o);r=r??ci();for(let l=0;l<t.length-1;l++)this.quad([a[l][0],n,a[l][1]],[c[l][0],n,c[l][1]],[c[l+1][0],n,c[l+1][1]],[a[l+1][0],n,a[l+1][1]],s,{n:[0,1,0],id:r});return this}disc(t,e,n,s,r,o,a){let c=[];for(let l=0;l<r;l++)c.push([t+Math.cos(l/r*6.2832)*s,n+Math.sin(l/r*6.2832)*s]);return this.flat(c,e,o,null,a)}build(t){let e=new cn,n=(s,r,o,a=Float32Array)=>e.setAttribute(s,new Be(new a(r),o));return n("position",this.p,3),n("normal",this.n,3),n("color",this.c,3),n("aId",this.i,1),t?(n("aTint",this.t,1),n("aSw",this.sw,1)):(n("aW",this.w,4),n("aC",this.ct,2)),e.setIndex(this.p.length/3>65535?new Be(new Uint32Array(this.x),1):new Be(new Uint16Array(this.x),1)),e}};function ln(i,t,e){let n=i.length,s=[];for(let r=0;r<n;r++){let o=i[r?r-1:e?n-2:0],a=i[r],c=i[r<n-1?r+1:e?1:n-1],l=a[0]-o[0],h=a[1]-o[1],u=c[0]-a[0],f=c[1]-a[1],p=Math.hypot(l,h),v=Math.hypot(u,f);p<1e-6?(l=u/v,h=f/v):(l/=p,h/=p),v<1e-6?(u=l,f=h):(u/=v,f/=v);let g=l+u,m=h+f,d=Math.hypot(g,m)||1;g/=d,m/=d;let y=Math.min(1.8,1/Math.max(.3,g*l+m*h));s.push([a[0]+m*t*y,a[1]-g*t*y])}return s}var fs=i=>{let t=[],e=0,n=0;for(let s=0;s<i.length;s+=2)e+=i[s],n+=i[s+1],t.push([e/2,n/2]);return t},bi=i=>{let t=0,e=0,n=0;for(let s=0;s<i.length;s++){let[r,o]=i[(s+i.length-1)%i.length],[a,c]=i[s],l=r*c-a*o;t+=l,e+=(r+a)*l,n+=(o+c)*l}return Math.abs(t)<1e-6?i[0]:[e/(3*t),n/(3*t),Math.abs(t/2)]},ds=i=>()=>(i=Math.imul(i^i>>>15,1|i),i^=i+Math.imul(i^i>>>7,61|i),((i^i>>>14)>>>0)/4294967296);var M1="#2b2a33",ms="#b4d0dc",le="#ffffff",In=(i,t,e,n,s=.22)=>{i.tint=0,i.cyl(t,n,e-s/2,n,n,s,9,M1,{axis:"z",capCol:"#8d8c94"})};function Or(i,t,e,n,s,r,o){i.tint=1,i.box(0,n,0,t,s,e,r||le,o),i.tint=0}var ir=(i,t,e,n,s,r={})=>{let o=i.tint;i.tint=r.tint?1:0,i.box(t,e,n,.28,.55,.42,s),i.tint=0,i.blob(t+.02,e+.72,n,.15,.17,.14,"#8a5a3c",1,0),i.blob(t-.02,e+.8,n,.155,.12,.15,"#26202a",2,0),r.legs!==!1&&i.box(t+.25,e-.05,n,.5,.16,.36,r.pant||"#5b6377"),i.tint=o},yn={car(){let i=new Ht;i.bev=.07,Or(i,4.2,1.72,.32,.62,le,{tx:.98,tz:.95}),i.tint=0,i.box(-.25,.94,0,2.5,.56,1.6,ms,{tx:.68,tz:.84}),i.tint=1,i.box(-.27,1.49,0,1.66,.06,1.33,le),i.tint=0,i.box(2.08,.62,0,.06,.14,1.4,"#fff2c4"),i.box(-2.08,.62,0,.06,.14,1.4,"#d2473f"),i.box(2.06,.36,0,.1,.16,1.6,"#55545e"),i.box(-2.06,.36,0,.1,.16,1.6,"#55545e");for(let t of[1.35,-1.3])for(let e of[.78,-.78])In(i,t,e,.32);return i},micro(){let i=new Ht;i.bev=.07,Or(i,4.6,1.75,.36,.75,le),i.tint=0,i.box(-.12,1.11,0,4.2,.62,1.66,ms,{tx:.9,tz:.9}),i.tint=1,i.box(-.15,1.72,0,3.75,.1,1.5,le);for(let t of[-1.1,.3])i.box(t,1.11,0,.1,.62,1.68,le,{tz:.92});i.tint=0,i.box(2.29,.62,0,.05,.16,1.4,"#fff2c4"),i.box(-2.29,.7,0,.05,.3,1.5,"#d2473f");for(let t of[1.45,-1.4])for(let e of[.8,-.8])In(i,t,e,.33);return i},cng(){let i=new Ht;i.bev=.07,i.tint=1,i.box(-.35,.3,0,1.9,.62,1.32,le),i.box(.95,.3,0,.75,.8,.95,le,{tx:.55,tz:.7}),i.box(-.3,1.62,0,2.05,.1,1.3,le,{tx:.94,tz:.9}),i.box(-1.24,.9,0,.1,.75,1.3,le),i.tint=0,i.box(.68,1,0,.06,.62,1.15,ms);for(let t of[.63,-.63]){for(let e=0;e<5;e++)i.box(-1+e*.38,.92,t,.05,.72,.04,"#2f5e41");i.box(-.25,1.24,t,1.7,.05,.04,"#2f5e41")}return ir(i,.28,.75,0,"#7a8fb0"),i.box(1.3,.72,0,.06,.16,.3,"#fff2c4"),i.box(-1.32,.48,0,.05,.14,1.1,"#d2473f"),In(i,1.12,0,.24,.16),In(i,-.95,.6,.26),In(i,-.95,-.6,.26),i},rick(){let i=new Ht;i.bev=.07;let t="#4a4754";i.cyl(1.35,.42,-.03,.42,.42,.06,14,"#5c5966",{axis:"z",capCol:"#cfc9b8"});for(let n of[.56,-.62])i.cyl(-.6,.42,n,.42,.42,.06,14,"#5c5966",{axis:"z",capCol:"#cfc9b8"});i.box(.35,.55,0,2,.06,.06,t),i.box(1.3,.5,0,.08,.72,.06,t),i.box(1.22,1.18,0,.06,.05,.55,t),i.box(.62,.85,0,.3,.08,.2,"#26202a"),i.box(-.62,.5,0,.85,.2,1.02,"#c33b4c",{front:"#e9b23c"}),i.box(-.68,.7,0,.55,.22,.95,"#3f7fae"),i.box(-.98,.7,0,.1,.7,.95,"#e25d8a"),i.tint=1;let e=[[-1.12,.95],[-1.2,1.5],[-1.02,1.92],[-.6,2.08],[-.12,1.98]];for(let n=0;n<4;n++){let[s,r]=e[n],[o,a]=e[n+1];i.quad([s,r,-.54],[s,r,.54],[o,a,.54],[o,a,-.54],n%2?"#ffffff":"#ffd9a8"),i.quad([s,r,.54],[s,r,-.54],[o,a,-.54],[o,a,.54],"#f3e6d8");for(let c of[.54,-.54]){let l=[[s,r,c],[-.62,.95,c],[o,a,c]];c>0?i.tri(l[0],l[1],l[2],"#ffe7c9"):i.tri(l[0],l[2],l[1],"#ffe7c9"),c>0?i.tri(l[0],l[2],l[1],"#ffe7c9"):i.tri(l[0],l[1],l[2],"#ffe7c9")}}return i.tint=0,i.box(-1.06,.5,0,.04,.42,.9,"#f2c54b"),ir(i,-.62,.92,.22,"#d8607e",{pant:"#7d4a78"}),ir(i,-.62,.92,-.22,"#5f9a86"),i.box(.66,.95,0,.3,.6,.38,"#e8e2d2",{sh:.16}),i.blob(.9,1.72,0,.15,.17,.14,"#7a4c31",1,0),i.blob(.88,1.8,0,.155,.11,.15,"#26202a",2,0),i.box(1.02,1.32,0,.5,.08,.4,"#7a4c31"),i.box(.68,.4,.1,.14,.55,.12,"#3f6f9c"),i.box(.8,.32,-.1,.14,.62,.12,"#3f6f9c"),i},auto(){let i=new Ht;i.bev=.07,i.tint=1,i.box(-.3,.34,0,2,.3,1.1,le),i.box(1,.34,0,.5,.95,.8,le,{tx:.5}),i.box(-.3,1.72,0,2.3,.08,1.15,le),i.tint=0;for(let[t,e]of[[.75,.5],[.75,-.5],[-1.3,.5],[-1.3,-.5]])i.box(t,.6,e,.05,1.14,.05,"#6b6876");return ir(i,.4,.72,0,"#8d9cc0"),ir(i,-.55,.72,.25,"#c96f4a"),ir(i,-.55,.72,-.25,"#87a95f"),i.box(-1,.64,0,.14,.7,1.05,"#b3364c"),In(i,1.15,0,.26,.12),In(i,-.95,.5,.28,.14),In(i,-.95,-.5,.28,.14),i},bus(){let i=new Ht;i.bev=.07,Or(i,9.6,2.42,.5,.95,le),i.tint=0,i.box(0,1.45,0,9.5,.92,2.36,ms),i.tint=1,i.box(0,2.37,0,9.6,.42,2.42,le);for(let t=-4;t<=4;t++)i.box(t*1.05,1.45,0,.12,.92,2.42,le);i.tint=0,i.box(0,1.02,0,9.62,.2,2.44,"#f4ead0"),i.box(4.72,1.3,0,.2,1.15,2.2,"#8fa9ba"),i.box(4.8,.72,0,.08,.22,2,"#fff2c4"),i.box(-4.8,.8,0,.06,.3,2.1,"#d2473f"),i.box(2.9,.5,-1.22,.95,1.86,.06,"#4c4a58"),i.box(-1,2.79,0,3,.22,1.6,"#d9d2c2"),i.box(4.7,.42,0,.3,.24,2.4,"#55545e");for(let t of[3.1,-2.9])for(let e of[1.08,-1.08])In(i,t,e,.5,.3);return i.box(2.2,1,-1.32,.24,.9,.22,"#3f7fae"),i.blob(2.2,2.05,-1.34,.14,.16,.13,"#7a4c31",1,0),i},truck(){let i=new Ht;i.bev=.07,Or(i,1.7,2.1,.6,1.5,le,{});let t=i.p;for(let e=0;e<t.length;e+=3)t[e]+=2.5;i.tint=0,i.box(3.2,1.35,0,.4,.6,1.8,ms),i.box(-.75,.75,0,4.7,.2,2.2,"#7b5b45"),i.tint=0;for(let e of[1.06,-1.06])i.box(-.75,.95,e,4.7,.85,.1,"#d9a441");i.box(-3.05,.95,0,.1,.85,2.2,"#c2573f"),i.box(1.55,.95,0,.1,1.1,2.2,"#4f8a6d"),i.box(-.8,.95,0,4.3,.62,1.9,"#b79a6d");for(let e of[2.5,-1.9])for(let n of[.95,-.95])In(i,e,n,.46,.28);return i},moto(){let i=new Ht;return i.bev=.07,In(i,.62,0,.3,.1),In(i,-.6,0,.3,.12),i.tint=1,i.box(.12,.5,0,.62,.28,.26,le,{tx:.8}),i.tint=0,i.box(-.42,.62,0,.72,.14,.26,"#26202a"),i.box(.55,.55,0,.08,.5,.08,"#6b6876"),i.box(.5,1,0,.06,.05,.62,"#6b6876"),i.box(-.18,.76,0,.26,.56,.4,"#4a6d8c",{sh:.1}),i.box(.14,.66,0,.44,.16,.34,"#5b6377"),i.box(.18,1.08,0,.46,.08,.5,"#4a6d8c"),i.tint=1,i.blob(-.04,1.5,0,.19,.2,.18,le,1,1),i.tint=0,i.box(-.56,.78,0,.24,.5,.38,"#c96f4a"),i.blob(-.54,1.43,0,.15,.17,.14,"#3b2a2a",1,0),i},amb(){let i=new Ht;i.bev=.07,Or(i,4.9,1.8,.38,.85,le),i.tint=1,i.box(-.2,1.23,0,4.4,.95,1.74,le,{tx:.92,tz:.94}),i.tint=0,i.box(2,1.25,0,.3,.55,1.6,ms),i.box(0,.8,0,4.92,.16,1.82,"#d2473f"),i.box(1,2.18,0,.3,.16,1,"#d2473f");for(let t of[.89,-.89])i.box(-.8,1.35,t,.16,.56,.03,"#2f9e68"),i.box(-.8,1.55,t,.56,.16,.03,"#2f9e68");for(let t of[1.5,-1.5])for(let e of[.82,-.82])In(i,t,e,.35);return i},person(){let i=new Ht;return i.bev=.07,i.swing=.6,i.cyl(0,0,0,.2,.19,.8,8,"#4d5570",{cap:!1}),i.swing=0,i.tint=1,i.cyl(0,.74,0,.27,.15,.72,8,le),i.tint=0,i.blob(.01,1.6,0,.17,.185,.17,"#8a5a3c",0,1),i.blob(-.03,1.68,0,.178,.14,.178,"#26202a",0,1),i},woman(){let i=new Ht;return i.bev=.07,i.swing=.4,i.tint=1,i.cyl(0,0,0,.32,.15,1.42,9,le),i.swing=0,i.tint=0,i.blob(.03,1.55,0,.155,.17,.155,"#94623f",0,1),i.tint=1,i.blob(-.035,1.59,0,.185,.19,.185,"#f0f0f0",0,1),i},student(){let i=new Ht;return i.bev=.07,i.swing=.6,i.cyl(0,0,0,.18,.17,.64,8,"#33405f",{cap:!1}),i.swing=0,i.cyl(0,.6,0,.22,.13,.56,8,"#ffffff"),i.tint=1,i.box(-.2,.66,0,.18,.4,.3,le),i.tint=0,i.blob(.01,1.3,0,.155,.165,.155,"#8a5a3c",0,1),i.blob(-.03,1.37,0,.162,.125,.162,"#26202a",0,1),i},dog(){let i=new Ht;return i.bev=.07,i.tint=1,i.box(0,.3,0,.62,.25,.22,le),i.box(.36,.46,0,.22,.22,.18,le),i.tint=0,i.box(.5,.47,0,.12,.1,.1,"#3a3036"),i.tint=1,i.box(.32,.66,.06,.06,.1,.05,"#c9c0b4"),i.box(.32,.66,-.06,.06,.1,.05,"#c9c0b4"),i.box(-.36,.5,0,.07,.28,.06,le,{sh:-.08}),i.swing=.6,i.box(.24,0,.07,.07,.32,.06,le),i.box(-.24,0,-.07,.07,.32,.06,le),i.swing=-.6,i.box(.24,0,-.07,.07,.32,.06,le),i.box(-.24,0,.07,.07,.32,.06,le),i},coach(){let i=new Ht;i.bev=.07,i.box(0,.1,0,19.2,.7,2.5,"#6f7280"),i.box(0,.8,0,19.4,1,2.8,"#e9ebe8"),i.box(0,1.8,0,19.3,.95,2.74,"#5d7686"),i.box(0,2.75,0,19.4,.55,2.8,"#e9ebe8",{tz:.86}),i.box(0,1.55,0,19.44,.18,2.84,"#1f8a55"),i.box(0,.95,0,19.44,.1,2.84,"#d0453c");for(let t of[-7.2,-2.4,2.4,7.2])for(let e of[1.39,-1.39])i.box(t,.85,e,1.5,1.95,.05,"#d5d9d6"),i.box(t,1.7,e,1.1,.95,.07,"#5d7686");return i.box(-4,3.3,0,3,.3,1.7,"#c9ccc9"),i.box(4,3.3,0,3,.3,1.7,"#c9ccc9"),i},nose(){let i=new Ht;return i.bev=.07,i.box(0,.8,0,1.1,2.4,2.7,"#e9ebe8",{sh:-0,tx:.35,tz:.86}),i.box(.2,1.7,0,.9,1,2.3,"#33414d",{tx:.5}),i.box(.46,1,0,.2,.22,2.2,"#fff2c4"),i.box(.2,1.42,0,.85,.18,2.74,"#1f8a55",{tx:.9}),i},tree(){let i=new Ht;return i.bev=.07,i.box(0,0,0,.34,3,.34,"#7b6152",{tx:.7,tz:.7}),i.tint=1,i.blob(0,4.2,0,2.2,1.7,2.1,"#dcebcf",1,1),i.blob(1.3,4.3,-.6,1.2,1,1.2,le,6,1),i.blob(-.4,4.4,1.3,1.25,1.05,1.2,le,7,1),i.blob(.9,5.3,.5,1.5,1.25,1.5,"#f4fff0",3,1),i.blob(-1,4.9,-.7,1.3,1.1,1.3,"#e9f6e2",5,1),i},palm(){let i=new Ht;i.bev=.07,i.cyl(0,0,0,.2,.13,7,6,"#94816b"),i.tint=1;for(let t=0;t<9;t++){let e=t/9*6.283,n=Math.cos(e),s=Math.sin(e),r=7,o=[n*1.5,r+.55,s*1.5],a=[n*2.9,r-.55,s*2.9],c=.34;for(let l of[1,-1]){let h=[0,r,0],u=[o[0]-s*c*l,o[1],o[2]+n*c*l],f=[o[0]+s*c*l,o[1],o[2]-n*c*l];i.quad(h,u,a,f,le)}}return i},pole(){let i=new Ht;return i.bev=.07,i.box(0,0,0,.22,8.2,.22,"#a7a29a",{tx:.7,tz:.7}),i.box(0,7.2,0,.12,.12,1.7,"#8d877f"),i.box(0,6.4,0,.12,.12,1.2,"#8d877f"),i.box(.15,5,0,.3,.5,.34,"#c9c3b6"),i},lamp(){let i=new Ht;return i.bev=.07,i.cyl(0,0,0,.1,.07,7.4,6,"#77767f"),i.box(.8,7.3,0,1.7,.08,.1,"#77767f"),i.box(1.6,7.18,0,.6,.12,.26,"#ffedb0"),i},tank(){let i=new Ht;return i.bev=.07,i.cyl(0,0,0,.62,.62,1.3,10,"#4a4852",{cap:!1}),i.cyl(0,1.3,0,.62,.2,.3,10,"#5a5863"),i},stall(){let i=new Ht;i.bev=.07,i.box(0,0,0,2.2,.95,1.3,"#8a6a4e"),i.box(0,.95,0,2.3,.06,1.4,"#c39a6b");for(let[t,e]of[[1,.6],[1,-.6],[-1,.6],[-1,-.6]])i.box(t,.95,e,.07,1.35,.07,"#7b5b45");i.tint=1,i.box(0,2.3,0,2.9,.1,2.1,le,{tx:.9}),i.tint=0,i.cyl(.5,1,.2,.17,.15,.3,8,"#c9ccc9");for(let t=0;t<5;t++)i.cyl(-.7+t*.22,1,.4,.05,.06,.14,6,"#e8c08a");return i.box(-.4,1.4,-.55,1.2,.6,.12,"#e2574c"),i.box(0,.42,1.5,2.2,.08,.34,"#a77b52"),i.box(-.9,0,1.5,.08,.42,.3,"#7b5b45"),i.box(.9,0,1.5,.08,.42,.3,"#7b5b45"),i.box(-.35,.5,1.5,.28,.6,.4,"#7a8fb0"),i.blob(-.35,1.28,1.5,.14,.17,.14,"#8a5a3c",1,0),i.box(.45,.5,1.5,.28,.6,.4,"#b7604f"),i.blob(.45,1.28,1.5,.14,.17,.14,"#6f4630",1,0),i},cart(){let i=new Ht;return i.bev=.07,i.box(0,.7,0,1.7,.5,.95,"#e3b23c",{front:"#c33b4c"}),i.box(0,1.2,0,1.6,.42,.85,"#cfe0e6"),i.cyl(-.5,.36,.5,.36,.36,.05,12,"#5c5966",{axis:"z",capCol:"#cfc9b8"}),i.cyl(-.5,.36,-.55,.36,.36,.05,12,"#5c5966",{axis:"z",capCol:"#cfc9b8"}),i.box(.7,0,0,.08,.7,.08,"#7b5b45"),i.box(0,1.2,0,.06,1.2,.06,"#7b5b45"),i.tint=1,i.cyl(0,2.3,0,1.35,.05,.5,8,le),i.tint=0,i.blob(.2,1.7,.1,.35,.2,.3,"#e8c793",4,1),i}},ps=(i,t,e,n,s,r,o,a=0,c)=>()=>{let l=new Ht;return l.tint=1,l.box(0,e,0,i,n,t,le),l.tint=0,l.box(a,s,0,o,r,t*.92,ms),c&&(l.tint=1,l.box(a,s+r,0,o,.1,t*.94,le)),l},zr={car:ps(4.2,1.72,.2,.74,.94,.58,2.1,-.25,1),micro:ps(4.6,1.75,.2,.9,1.1,.68,4,-.1,1),cng:ps(2.5,1.32,.2,.75,.95,.7,1.9,-.2,1),auto:ps(2.6,1.1,.3,.4,.7,1,1.9,-.2,1),bus:ps(9.6,2.42,.3,1.15,1.45,.92,9.5,0,1),truck:ps(6.4,2.1,.4,1.4,1.35,.6,1.4,2.5),amb:ps(4.9,1.8,.2,1.05,1.25,.9,4.2,-.2,1),rick(){let i=new Ht;return i.box(.2,.3,0,2.2,.3,.8,"#4a4754"),i.tint=1,i.box(-.7,.7,0,1,1.35,1,le,{tx:.8}),i.tint=0,i.box(.7,.5,0,.4,1.3,.4,"#e8e2d2"),i},moto(){let i=new Ht;return i.tint=1,i.box(0,.15,0,1.6,.55,.3,le),i.tint=0,i.box(-.2,.7,0,.4,.95,.4,"#4a6d8c"),i},person(){let i=new Ht;return i.box(0,0,0,.34,.78,.34,"#4d5570"),i.tint=1,i.box(0,.74,0,.46,.72,.5,le,{tx:.6,tz:.6}),i.tint=0,i.box(0,1.44,0,.28,.36,.28,"#3a2a2a"),i},woman(){let i=new Ht;return i.tint=1,i.box(0,0,0,.58,1.4,.58,le,{tx:.5,tz:.5}),i.box(-.02,1.4,0,.32,.36,.32,"#f0f0f0"),i.tint=0,i},student(){let i=new Ht;return i.box(0,0,0,.32,.62,.32,"#33405f"),i.box(0,.6,0,.4,.56,.4,"#ffffff",{tx:.6,tz:.6}),i.box(0,1.14,0,.28,.33,.28,"#3a2a2a"),i},tree(){let i=new Ht;return i.box(0,0,0,.34,3,.34,"#7b6152"),i.tint=1,i.blob(0,4.3,0,2.4,2,2.3,le,1,0),i.blob(.4,5.3,0,1.7,1.5,1.7,"#f4fff0",3,0),i}},Su={heli(i){let t=new Ht;t.blob(.4,1.75,0,2.5,1.25,1.15,i,0,2),t.blob(1.55,1.95,0,1.5,.98,1,"#bfe0ec",0,2),t.box(.2,2.75,0,1.7,.45,.8,i,{tx:.7}),t.box(.2,3,0,.18,.3,.18,"#6b7486"),t.box(-4.2,1.7,0,5,.52,.5,i),t.box(-6.5,2,0,.9,1.7,.14,i,{tx:.6,sh:-.3}),t.box(-5.8,1.95,0,.6,.1,2,"#ffffff"),t.box(-.2,1.35,0,3.2,.16,2.36,"#ffffff");for(let e of[1.05,-1.05]){t.box(.3,0,e,4,.12,.14,"#4b5263");for(let n of[-.8,1.3])t.box(n,.1,e*.9,.1,.9,.1,"#4b5263")}return t},rotor(){let i=new Ht;for(let t of[0,Math.PI/2])i.xf(0,0,0,t),i.box(0,0,0,11.4,.07,.34,"#4b5263",{bot:1});return i.M=null,i.cyl(0,-.1,0,.28,.2,.3,8,"#6b7486"),i},tail(){let i=new Ht;return i.box(0,-.95,0,.16,1.9,.06,"#4b5263"),i.box(0,-.08,0,1.9,.16,.06,"#4b5263"),i},plane(i){let t=new Ht,e="#ffffff";t.cyl(-13,2.3,0,1.9,1.9,26,18,e,{axis:"x"}),t.blob(13,2.3,0,3.6,1.9,1.9,e,0,2),t.cyl(-21,2.3,0,.4,1.9,8.02,18,e,{axis:"x"}),t.box(14.7,2.75,0,1,.5,1.9,"#5f7f92",{tx:.5,tz:.8});for(let n of[1.9,-1.9])for(let s=0;s<22;s++)Math.abs(s-14.5)>0&&t.box(-10.5+s*1,2.55,n,.34,.5,.06,"#7fa3b5");t.box(-1,1.35,0,27,.5,3.5,i);for(let n of[1,-1]){let s=(r,o,a,c,l)=>{let[h,u,f]=r,[p,v,g]=o,m=[h,a,f*n],d=[u,a,f*n],y=[v,c,g*n],x=[p,c,g*n];n>0?t.quad(m,x,y,d,l):t.quad(d,y,x,m,l);let _=b=>[b[0],b[1]-.22,b[2]];n>0?t.quad(_(d),_(y),_(x),_(m),"#d9dee2"):t.quad(_(m),_(x),_(y),_(d),"#d9dee2"),t.quad(_(d),_(y),y,d,"#eceff1"),t.quad(_(y),_(d),d,y,"#eceff1")};s([-3,4.6,1.4],[-7.6,-4.9,17],1.7,2.9,"#eef1f3"),s([-19.6,-16.2,.4],[-21.6,-19.9,6.2],3.2,3.6,"#eef1f3"),t.cyl(-.2,1,n*5.6,.95,.85,3.6,12,i,{axis:"x",capCol:"#4b5263"}),t.box(1,1.7,n*5.6,2,.5,.3,e)}return t.box(-18.6,3.6,0,4.4,6,.32,i,{tx:.5,sh:-2.2}),t}},li={car:["\u09AA\u09CD\u09B0\u09BE\u0987\u09AD\u09C7\u099F \u0995\u09BE\u09B0","Private car",["\u0997","\u0995","\u0996"],42,4.4,5,1],micro:["\u09AE\u09BE\u0987\u0995\u09CD\u09B0\u09CB\u09AC\u09BE\u09B8","Microbus",["\u099A"],38,4.8,10,1],cng:["\u09B8\u09BF\u098F\u09A8\u099C\u09BF \u0985\u099F\u09CB\u09B0\u09BF\u0995\u09B6\u09BE","CNG auto-rickshaw",["\u09A5"],32,3,3,1.05],rick:["\u09B0\u09BF\u0995\u09B6\u09BE","Rickshaw",null,12,3,2,1.12],auto:["\u09AC\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09BF \u09B0\u09BF\u0995\u09B6\u09BE","Battery rickshaw",null,19,3,5,1.08],bus:["\u09B2\u09CB\u0995\u09BE\u09B2 \u09AC\u09BE\u09B8","Local bus",["\u09AC"],32,10,42,1],truck:["\u099F\u09CD\u09B0\u09BE\u0995","Truck",["\u099F"],28,7,2,1],moto:["\u09AE\u09CB\u099F\u09B0\u09B8\u09BE\u0987\u0995\u09C7\u09B2","Motorcycle",["\u09B2","\u09B9"],46,2,2,1.1],amb:["\u0985\u09CD\u09AF\u09BE\u09AE\u09CD\u09AC\u09C1\u09B2\u09C7\u09A8\u09CD\u09B8","Ambulance",["\u099B"],44,5.2,5,1]};var Mi="#ffffff",Fi="#c99a66",Bi="#8a6345",wu={cloth:["\u0995\u09BE\u09AA\u09A1\u09BC\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","Clothes rack","\u0997\u09C7\u099E\u09CD\u099C\u09BF, \u09B6\u09BE\u09B0\u09CD\u099F, \u09A5\u09CD\u09B0\u09BF \u09AA\u09BF\u09B8","T-shirts, shirts, three-piece sets"],fruit:["\u09AB\u09B2\u09C7\u09B0 \u09AD\u09CD\u09AF\u09BE\u09A8","Fruit van","\u0995\u09AE\u09B2\u09BE, \u0986\u09AA\u09C7\u09B2, \u09AA\u09C7\u09AF\u09BC\u09BE\u09B0\u09BE, \u0995\u09B2\u09BE","Oranges, apples, guavas, bananas"],shoe:["\u099C\u09C1\u09A4\u09BE \u09B8\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09C7\u09B2","Shoe stall","\u09B8\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09C7\u09B2, \u0995\u09C7\u09A1\u09B8, \u09A8\u09BE\u0997\u09B0\u09BE","Sandals, sneakers, nagra"],tea:["\u099F\u0982 \u09A6\u09CB\u0995\u09BE\u09A8","Tea stall","\u09A6\u09C1\u09A7 \u099A\u09BE, \u09B0\u0982 \u099A\u09BE, \u09AC\u09BF\u09B8\u09CD\u0995\u09C1\u099F","Milk tea, black tea, biscuits"],cover:["\u09AE\u09CB\u09AC\u09BE\u0987\u09B2\u09C7\u09B0 \u0995\u09AD\u09BE\u09B0","Phone covers","\u0995\u09AD\u09BE\u09B0, \u099A\u09BE\u09B0\u09CD\u099C\u09BE\u09B0, \u0987\u09AF\u09BC\u09BE\u09B0\u09AB\u09CB\u09A8","Covers, chargers, earphones"],jhal:["\u099D\u09BE\u09B2\u09AE\u09C1\u09A1\u09BC\u09BF","Jhalmuri","\u099D\u09BE\u09B2\u09AE\u09C1\u09A1\u09BC\u09BF, \u099A\u09BE\u09A8\u09BE\u099A\u09C1\u09B0, \u099B\u09CB\u09B2\u09BE","Spicy puffed rice, chanachur, chickpeas"],juice:["\u0986\u0996\u09C7\u09B0 \u09B0\u09B8","Sugarcane juice","\u09AC\u09B0\u09AB \u09A6\u09C7\u0993\u09AF\u09BC\u09BE \u0986\u0996\u09C7\u09B0 \u09B0\u09B8","Cold sugarcane juice"],bag:["\u09AC\u09CD\u09AF\u09BE\u0997\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","Bags","\u09AD\u09CD\u09AF\u09BE\u09A8\u09BF\u099F\u09BF \u09AC\u09CD\u09AF\u09BE\u0997, \u09B8\u09CD\u0995\u09C1\u09B2 \u09AC\u09CD\u09AF\u09BE\u0997","Handbags, school bags"],fuchka:["\u09AB\u09C1\u099A\u0995\u09BE \u099A\u099F\u09AA\u099F\u09BF","Fuchka cart","\u09AB\u09C1\u099A\u0995\u09BE, \u099A\u099F\u09AA\u099F\u09BF, \u09A6\u0987 \u09AB\u09C1\u099A\u0995\u09BE","Fuchka, chotpoti, yoghurt fuchka"],watch:["\u0998\u09A1\u09BC\u09BF \u0993 \u099A\u09B6\u09AE\u09BE","Watches and sunglasses","\u0998\u09A1\u09BC\u09BF, \u09B0\u09CB\u09A6\u099A\u09B6\u09AE\u09BE, \u09AC\u09C7\u09B2\u09CD\u099F","Watches, sunglasses, belts"],veg:["\u09B8\u09AC\u099C\u09BF\u09B0 \u09AD\u09CD\u09AF\u09BE\u09A8","Vegetable van","\u099F\u09AE\u09C7\u099F\u09CB, \u09B2\u09BE\u0989, \u09B6\u09BF\u09AE, \u09A7\u09A8\u09C7\u09AA\u09BE\u09A4\u09BE","Tomatoes, gourds, beans, coriander"],kebab:["\u0995\u09BE\u09AC\u09BE\u09AC \u0993 \u099A\u09BE\u09AA","Kebab grill","\u09B6\u09BF\u0995 \u0995\u09BE\u09AC\u09BE\u09AC, \u0997\u09B0\u09C1\u09B0 \u099A\u09BE\u09AA, \u09B2\u09C1\u099A\u09BF","Seekh kebab, beef chap, luchi"],toy:["\u0996\u09C7\u09B2\u09A8\u09BE\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","Toys and balloons","\u09AC\u09C7\u09B2\u09C1\u09A8, \u0997\u09BE\u09A1\u09BC\u09BF, \u09AA\u09C1\u09A4\u09C1\u09B2","Balloons, cars, dolls"],dab:["\u09A1\u09BE\u09AC\u09C7\u09B0 \u09AD\u09CD\u09AF\u09BE\u09A8","Green coconuts","\u0995\u099A\u09BF \u09A1\u09BE\u09AC","Fresh green coconuts"],rice:["\u09AD\u09BE\u09A4\u09C7\u09B0 \u09B9\u09CB\u099F\u09C7\u09B2","Street kitchen","\u09AD\u09BE\u09A4, \u09A1\u09BE\u09B2, \u09AD\u09B0\u09CD\u09A4\u09BE, \u09AE\u09BE\u099B","Rice, dal, bhorta, fish"],book:["\u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u09AC\u0987","Second-hand books","\u0997\u09B2\u09CD\u09AA, \u0989\u09AA\u09A8\u09CD\u09AF\u09BE\u09B8, \u0997\u09BE\u0987\u09A1, \u09AE\u09CD\u09AF\u09BE\u0997\u09BE\u099C\u09BF\u09A8","Novels, stories, guides, magazines"]},Ue=(i,t,e,n,s)=>{let r=s?-.35:0;i.cyl(t,Math.max(0,r),e,.2,.17,.75,7,"#4d5570"),i.cyl(t,.7+r,e,.24,.15,.66,7,n),i.blob(t,1.52+r,e,.155,.17,.155,"#8a5a3c",0,1),i.blob(t-.02,1.6+r,e,.165,.12,.165,"#26202a",0,1)},gs=(i,t,e,n=2.5,s=1.35)=>{i.box(t,.4,e,.06,n-.1,.06,Bi),i.tint=1;let r=[t,n+.45,e];for(let o=0;o<8;o++){let a=o/8*6.2832,c=(o+1)/8*6.2832,l=[t+Math.cos(c)*s,n,e+Math.sin(c)*s],h=[t+Math.cos(a)*s,n,e+Math.sin(a)*s];i.tri(l,h,r,o%2?Mi:"#fff3d6",{id:.3+o%2*.2}),i.tri(h,l,r,"#e9e4da",{id:.3+o%2*.2})}i.tint=0},sr=(i,t=2.6,e=1.9,n=2.35)=>{for(let o of[e/2-.1,.1-e/2])for(let a of[t/2-.1,.1-t/2])i.box(o,0,a,.06,n+(o>0?-.2:.1),.06,Bi);i.tint=1;let s=[[e/2+.3,n-.25],[-e/2,n+.15]],r=(o,a,c)=>[s[o][0],s[o][1]+c,a];i.quad(r(0,t/2,.05),r(0,-t/2,.05),r(1,-t/2,.05),r(1,t/2,.05),Mi),i.quad(r(1,t/2,0),r(1,-t/2,0),r(0,-t/2,0),r(0,t/2,0),"#e3ded2"),i.quad(r(0,t/2,-.28),r(0,-t/2,-.28),r(0,-t/2,.05),r(0,t/2,.05),Mi),i.tint=0},ta=(i,t=.75,e=2.2,n=1,s=Fi)=>{i.box(0,t,0,n,.1,e,s);for(let r of[n/2-.08,.08-n/2])for(let o of[e/2-.1,.1-e/2])i.box(r,0,o,.08,t,.08,Bi)},Fr=(i,t=Fi)=>{i.box(0,.62,0,1.15,.12,2.1,t),i.box(.56,.74,0,.05,.16,2.1,t),i.box(-.56,.74,0,.05,.16,2.1,t);for(let[e,n]of[[.62,.5],[-.62,.5]])i.cyl(e-.03,.36,n,.36,.36,.06,12,"#3a3a45",{axis:"x",capCol:"#d9d4c6"});i.cyl(-.03,.3,-.85,.3,.3,.06,12,"#3a3a45",{axis:"x",capCol:"#d9d4c6"})},jn=(i,t,e,n,s=.13,r=.8)=>{for(let[o,a,c]of[[0,0,0],[.22,.05,0],[-.05,.22,0],[.2,.27,0],[.1,.13,.17]])i.blob(t+o-.1,r+s*.6+c,e+a-.1,s*1.12,s*1.12,s*1.12,n,0,0)},S1=i=>{let t=new Ht,e=/fruit|shoe|jhal|juice|fuchka|watch|dab/.test(i);return t.box(0,0,0,1.1,.85,2.1,{cloth:"#e58fb0",fruit:"#f29a3a",tea:"#7fb3cf",juice:"#69b08d",fuchka:"#f6cb4f",veg:"#8fbf58",kebab:"#3a3a45",dab:"#8fbf58",cover:"#2f3b68"}[i]||Fi),i!=="toy"&&i!=="veg"&&i!=="cover"&&(t.tint=1,e?t.cyl(-.3,2.4,0,1.35,.05,.5,7,Mi,{cap:!1}):t.box(0,2.3,0,2,.12,2.6,Mi),t.tint=0),t.box(-.85,0,.3,.36,1.7,.4,"#5b6f9a"),t};function tl(i,t){if(t)return S1(i);let e=new Ht,n=["#ef6a5a","#5b9bc4","#f6cb4f","#69b08d","#e58fb0","#f29a56","#8f7fc0"];if(i==="cloth"){sr(e),e.box(0,1.62,0,.05,.05,2.2,"#6b6876");for(let s=0;s<7;s++)e.box(0,.82,s*.32-.96,.42,.8,.13,n[s],{tx:.72});ta(e,.5,2.1,.7);for(let s=0;s<4;s++)e.box(0,.6,s*.5-.75,.5,.12+s%2*.07,.4,n[(s*2+1)%7]);Ue(e,-.75,.6,"#f4f0e6")}else if(i==="fruit")Fr(e),jn(e,.25,-.75,"#f29a3a"),jn(e,.25,-.2,"#d8433a"),jn(e,.25,.35,"#a9cf5e"),jn(e,-.2,-.5,"#f6cb4f"),jn(e,-.2,.1,"#f29a3a"),jn(e,.1,.85,"#d8433a",.11),gs(e,-.35,0,2.6,1.45),Ue(e,-.95,.4,"#7fb3cf");else if(i==="shoe"){e.box(0,0,0,1.3,.3,2.3,Mi),e.box(-.35,.3,0,.55,.3,2.3,Mi);for(let s=0;s<6;s++)for(let[r,o]of[[.3,.3],[-.35,.6]])e.box(r,o,s*.37-.98,.3,.1,.1,n[(s+(o>.5?3:0))%7]),e.box(r,o,s*.37-.84,.3,.1,.1,n[(s+(o>.5?3:0))%7]);gs(e,-.5,.7,2.5,1.2),Ue(e,-1,-.3,"#ef6a5a",1)}else if(i==="tea"){sr(e,2.4,1.9),e.box(-.1,0,0,.9,.9,2,"#7fb3cf"),e.box(-.1,.9,0,1,.07,2.1,Fi),e.cyl(0,.97,-.55,.2,.16,.32,9,"#d9dcdc"),e.cyl(0,.97,-.05,.17,.13,.28,9,"#d9dcdc");for(let s=0;s<4;s++)e.cyl(.2,.97,.25+s*.17,.05,.06,.13,6,"#d98f4a");for(let s=0;s<5;s++)e.cyl(-.38,1,.1+s*.2,.08,.08,.28,7,n[s]);Ue(e,-.8,0,"#f4f0e6"),e.box(1.5,.4,0,.34,.07,2.1,Fi);for(let s of[.9,-.9])e.box(1.5,0,s,.28,.4,.08,Bi);Ue(e,1.5,.55,"#69b08d",1),Ue(e,1.5,-.45,"#ef6a5a",1)}else if(i==="cover"){ta(e,.7,2,.8,Mi),e.box(-.35,.8,0,.06,1.35,2,"#2f3b68");for(let s=0;s<3;s++)for(let r=0;r<6;r++)e.box(-.3,.92+s*.4,r*.31-.78,.04,.3,.17,n[(r+s*2)%7]);for(let s=0;s<5;s++)e.box(.15,.8,s*.38-.76,.4,.06,.24,n[(s+3)%7]);Ue(e,-.85,.5,"#f6cb4f")}else if(i==="jhal"){e.cyl(0,0,0,.3,.42,.8,9,Fi),e.cyl(0,.8,0,.62,.66,.12,14,"#f0e2c4"),e.cyl(0,.9,0,.36,.1,.35,10,"#fbeecb");for(let s=0;s<6;s++)e.cyl(Math.cos(s)*.47,.92,Math.sin(s)*.47,.08,.08,.2,7,n[s]);Ue(e,-.8,0,"#69b08d"),gs(e,-.45,-.5,2.45,1.1)}else if(i==="juice"){Fr(e,"#69b08d"),e.box(0,.74,.3,.8,.55,.8,"#ef6a5a");for(let s of[1.3,1.52])e.cyl(-.25,s,.3,.11,.11,.55,10,"#d9dcdc",{axis:"x"});e.cyl(-.45,1.42,.3,.42,.42,.05,14,"#f6cb4f",{axis:"x"});for(let s=0;s<7;s++)e.box(-.3+s%3*.1,.8+(s/3|0)*.09,-.62,.07,.07,1.2,"#b9c96a");for(let s=0;s<3;s++)e.cyl(.4,.74,-.2-s*.22,.07,.09,.2,7,"#e2ecae");gs(e,-.4,-.3,2.6,1.3),Ue(e,-1,.3,"#f29a56")}else if(i==="bag"){sr(e);for(let s of[1.75,1.15])for(let r=0;r<5;r++)e.box(-.1,s-.42,r*.46-.92,.2,.42,.36,n[(r*2+(s>1.5?0:3))%7]),e.box(-.1,s,r*.46-.92,.04,.2,.18,Bi);e.box(.2,0,0,.8,.35,2.2,Mi);for(let s=0;s<4;s++)e.box(.2,.35,s*.5-.75,.5,.36,.36,n[(s+2)%7]);Ue(e,-.8,.2,"#8f7fc0")}else if(i==="fuchka"){Fr(e,"#f6cb4f"),e.box(-.05,.74,.1,.9,.62,1.3,"#dcebee"),e.blob(-.05,.98,.1,.36,.3,.55,"#eebf6e",4,1),e.box(.35,.74,-.75,.4,.18,.4,"#ef6a5a"),e.cyl(-.15,.74,-.75,.26,.3,.3,10,"#d9dcdc"),gs(e,-.1,.1,2.65,1.5),Ue(e,-1,.1,"#ef6a5a");for(let s of[.6,-.6])e.cyl(1.4,0,s,.18,.2,.42,8,n[s>0?1:0]);Ue(e,1.4,.6,"#e58fb0",1)}else if(i==="watch"){ta(e,.8,1.7,.8,"#2f3b68"),e.quad([.4,.92,.8],[.4,.92,-.8],[-.4,1.35,-.8],[-.4,1.35,.8],"#fffdf4");for(let s=0;s<3;s++)for(let r=0;r<6;r++)e.box(.22-s*.22,.99+s*.12,r*.26-.65,.1,.06,.14,s===1?"#26202a":n[r]);Ue(e,-.8,0,"#fffdf4"),gs(e,-.5,.7,2.45,1.1)}else if(i==="veg"){Fr(e),jn(e,.3,-.8,"#e04b3c",.12),jn(e,.3,-.3,"#7fb04f",.13),jn(e,-.15,-.75,"#8a5aa8",.13);for(let s=0;s<5;s++)e.cyl(-.35,.82,.05+s*.17,.08,.06,.7,7,"#a9cf5e",{axis:"x"});jn(e,.35,.8,"#f4efe2",.12),jn(e,-.2,.95,"#69b04f",.12),Ue(e,-1,0,"#c9a27a")}else if(i==="kebab"){sr(e,2.6,2),e.box(.1,.5,-.5,.8,.28,1.4,"#3a3a45"),e.box(.1,.78,-.5,.66,.05,1.25,"#ff8a4a");for(let s=0;s<6;s++)e.box(.1,.87,-1.05+s*.22,.85,.07,.07,"#9a4a2c");for(let s of[-1.1,.1])e.box(.1,0,s,.7,.5,.08,"#3a3a45");e.cyl(0,0,.75,.4,.45,.55,10,"#3a3a45"),e.cyl(0,.55,.75,.5,.5,.06,14,"#5a5a66"),e.cyl(0,.6,.75,.3,.3,.05,10,"#f6cb4f"),Ue(e,-.8,0,"#fffdf4"),e.box(1.7,.68,0,.7,.06,1.8,"#dcebee"),e.box(1.7,0,0,.1,.68,.1,Bi),Ue(e,2.3,.4,"#5b9bc4",1),Ue(e,2.3,-.4,"#f6cb4f",1)}else if(i==="toy"){e.box(0,0,0,1.1,.12,2,"#7fb3cf");for(let s=0;s<5;s++)e.box(.2,.12,s*.4-.8,.34,.2,.22,n[s]),e.blob(-.25,.3,s*.4-.8,.15,.18,.15,n[(s+3)%7],0,1);Ue(e,-.8,0,"#f6cb4f");for(let s=0;s<7;s++){let r=s/7*6.28;e.box(-.8+Math.cos(r)*.13,1.5,.3+Math.sin(r)*.13,.02,.9,.02,"#6b6876"),e.blob(-.8+Math.cos(r)*.36,2.55+s%3*.24,.3+Math.sin(r)*.36,.22,.27,.22,n[s],0,1)}}else if(i==="dab"){Fr(e);for(let s=0;s<14;s++)e.blob(s%3*.34-.34+(s>8?.15:0),.92+(s>8?.26:0),(s%9/3|0)*.42-.75+(s>8?.2:0),.2,.23,.2,s%4?"#8fbf58":"#a9cf5e",0,1);Ue(e,-.95,.5,"#69b08d"),gs(e,-.4,.75,2.5,1.2)}else if(i==="rice"){sr(e,3,2.2,2.5),ta(e,.75,2.4,.8);for(let s=0;s<4;s++)e.cyl(0,.85,s*.58-.87,.22,.26,.24,10,"#d9dcdc"),e.cyl(0,1.06,s*.58-.87,.22,.2,.05,10,["#fffdf4","#f6cb4f","#69b08d","#d9763a"][s]);Ue(e,-.8,.4,"#ef6a5a"),e.box(1.7,.7,0,.7,.06,2.2,"#f8dcc6");for(let s of[.9,-.9])e.box(1.7,0,s,.5,.7,.08,Bi);e.box(2.35,.4,0,.3,.06,2.2,Fi);for(let s of[.9,-.9])e.box(2.35,0,s,.25,.4,.08,Bi);Ue(e,2.35,.6,"#7fb3cf",1),Ue(e,2.35,-.4,"#fffdf4",1)}else if(i==="book"){sr(e,3.6,1.8,2.3),e.box(0,0,0,1.2,.65,3.4,Fi);for(let s=0;s<2;s++)for(let r=0;r<9;r++)e.box(.25-s*.5,.65,r*.37-1.48,.42,.14+(r*5+s*3)%4*.09,.3,n[(r+s*2)%7]);Ue(e,-.95,.8,"#fffdf4")}return e}var Hn=[{id:"circle",n:1,x:-4,z:-16,r:52,az:28,el:38,d:135,h:24,t:["\u0997\u09CB\u09B2\u099A\u09A4\u09CD\u09AC\u09B0","The Circle"]},{id:"metro",n:2,x:-37,z:-148,r:26,az:58,el:25,d:205,h:27,t:["\u09AE\u09C7\u099F\u09CD\u09B0\u09CB \u09B8\u09CD\u099F\u09C7\u09B6\u09A8","Metro Station"]},{id:"stadium",n:3,x:-513,z:3,r:60,az:40,el:34,d:340,h:34,t:["\u09B6\u09C7\u09B0-\u0987-\u09AC\u09BE\u0982\u09B2\u09BE \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE","Sher-e-Bangla Stadium"]},{id:"benarasi",n:4,x:152,z:-372,r:34,az:12,el:38,d:125,h:18,t:["\u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF \u09AA\u09B2\u09CD\u09B2\u09C0","Benarasi Palli"]},{id:"shah-ali",n:5,x:42,z:28,r:12,az:-52,el:30,d:140,h:38,t:["\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE","Shah Ali Plaza"]},{id:"fire-service",n:6,x:-184,z:-28,r:30,az:26,el:34,d:150,h:25,t:["\u09AB\u09BE\u09AF\u09BC\u09BE\u09B0 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8","Fire Service"]},{id:"furniture",n:7,x:104,z:250,r:24,fx:54,fz:262,az:62,el:30,d:105,h:16,t:["\u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0 \u09AA\u09BE\u09A1\u09BC\u09BE","Furniture Row"]},{id:"abu-taleb",n:8,x:62,z:-323,r:12,az:24,el:36,d:110,h:24,t:["\u09B6\u09B9\u09C0\u09A6 \u0986\u09AC\u09C1 \u09A4\u09BE\u09B2\u09C7\u09AC \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC","Shaheed Abu Taleb High School"]},{id:"bmis",n:9,x:-2,z:272,r:9,az:24,el:40,d:112,h:20,t:["\u09AC\u09CD\u09AF\u09BE\u09AA\u099F\u09BF\u09B8\u09CD\u099F \u09AE\u09BF\u09B6\u09A8 \u09B8\u09CD\u0995\u09C1\u09B2","Baptist Mission School"]},{id:"radda",n:10,x:113,z:-64,r:12,az:18,el:34,d:95,h:22,t:["\u09B0\u09BE\u09A1\u09CD\u09A1\u09BE","RADDA"]},{id:"swimming",n:11,x:-323,z:-3,r:26,az:48,el:44,d:150,h:16,t:["\u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u09B8\u09C1\u0987\u09AE\u09BF\u0982 \u0995\u09AE\u09AA\u09CD\u09B2\u09C7\u0995\u09CD\u09B8","National Swimming Complex"]},{id:"indoor",n:12,x:-228,z:-519,r:26,az:22,el:32,d:180,h:26,t:["\u09B8\u09CB\u09B9\u09B0\u09BE\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A6\u09C0 \u0987\u09A8\u09A1\u09CB\u09B0","Suhrawardi Indoor Stadium"]},{id:"adarsha",n:13,x:214,z:48,r:34,fx:215,fz:62,az:16,el:38,d:135,h:20,t:["\u0986\u09A6\u09B0\u09CD\u09B6 \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC","Adarsha High School"]},{id:"meena",n:14,x:62,z:277,r:14,az:30,el:34,d:110,h:26,t:["\u09AE\u09C0\u09A8\u09BE \u09AC\u09BE\u099C\u09BE\u09B0","Meena Bazar"]},{id:"thana",n:15,x:-564,z:284,r:16,az:36,el:34,d:130,h:36,t:["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09AE\u09A1\u09C7\u09B2 \u09A5\u09BE\u09A8\u09BE","Mirpur Model Thana"]},{id:"girls",n:16,x:278,z:-52,r:18,az:20,el:36,d:120,h:17,t:["\u0997\u09BE\u09B0\u09CD\u09B2\u09B8 \u0986\u0987\u09A1\u09BF\u09AF\u09BC\u09BE\u09B2","Girls Ideal"]},{id:"health",n:17,x:-122,z:47,r:12,az:30,el:34,d:110,h:26,t:["\u09AE\u09C7\u09A1\u09BF\u09A8\u09CB\u09AD\u09BE \u0986\u09B0 \u09AA\u09AA\u09C1\u09B2\u09BE\u09B0","Medinova and Popular"]},{id:"stadium-market",n:18,x:-572,z:105,r:12,az:50,el:32,d:150,h:24,t:["\u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE \u09AE\u09BE\u09B0\u09CD\u0995\u09C7\u099F","Stadium Market"]},{id:"convention",n:19,x:-490,z:216,r:12,az:34,el:34,d:120,h:27,t:["\u0995\u09A8\u09AD\u09C7\u09A8\u09B6\u09A8 \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0","Convention Centre"]}],ea=(i,t,e,n=11)=>{i.cyl(t,0,e,.09,.06,n,6,"#8d877f");for(let s of[0,1]){let r=[t+.1,n-2.1,e],o=[t+3.4,n-2.1,e+.5],a=[t+3.4,n-.1,e+.5],c=[t+.1,n-.1,e];s?i.quad(r,o,a,c,"#11684a"):i.quad(o,r,c,a,"#11684a");for(let l of[.03,-.03]){let h=[];for(let u=0;u<10;u++){let f=u/10*6.283*(l>0?1:-1);h.push([t+1.6+Math.cos(f)*.66,n-1.1+Math.sin(f)*.66,e+.23+l+Math.cos(f)*.1])}for(let u=1;u<9;u++)i.tri(h[0],h[u],h[u+1],"#d6322f",{id:.5})}}},Br=(i,t,e,n,s,r,o)=>{let a=ln(t,e/2),c=ln(t,-e/2),l=Math.random(),h=Math.random(),u=Math.random();for(let f=0;f<t.length-1;f++){let p=a[f],v=c[f],g=a[f+1],m=c[f+1];i.quad([p[0],s,p[1]],[v[0],s,v[1]],[m[0],s,m[1]],[g[0],s,g[1]],r,{id:l}),i.quad([v[0],n,v[1]],[m[0],n,m[1]],[m[0],s,m[1]],[v[0],s,v[1]],o||r,{id:h}),i.quad([g[0],n,g[1]],[p[0],n,p[1]],[p[0],s,p[1]],[g[0],s,g[1]],o||r,{id:h}),i.quad([v[0],n,v[1]],[p[0],n,p[1]],[g[0],n,g[1]],[m[0],n,m[1]],o||r,{id:u})}},Eu=(i,t,e,n)=>{let s=Math.cos(n),r=Math.sin(n),o=0;for(let a=0;a<i.length;a++){let[c,l]=i[a],[h,u]=i[(a+1)%i.length],f=h-c,p=u-l,v=s*p-r*f;if(Math.abs(v)<1e-9)continue;let g=((c-t)*p-(l-e)*f)/v,m=((c-t)*r-(l-e)*s)/v;g>0&&m>=0&&m<=1&&(o=Math.max(o,g))}return o},xs=12.1,ve=[4.6,16.2];function Tu(i,t,e,n){i.at(9999,0);let s=t.metro;Br(i,s,9.6,10.4,11.9,"#cfcac0","#ded8ca");for(let x of[4.7,-4.7])Br(i,ln(s,x),.3,11.9,13,"#fbfaf4","#efece2");for(let x of[2.1+.72,2.1-.72,-2.1+.72,-2.1-.72])Br(i,ln(s,x),.16,11.9,12.1,"#77757f");let r=0;for(let x=0;x<s.length-1;x++){let[_,b]=s[x],[M,w]=s[x+1],k=Math.hypot(M-_,w-b),S=Math.atan2(-(w-b),M-_);for(;r<k;){let R=r/k,F=_+(M-_)*R,G=b+(w-b)*R;if(G>-565&&G<495&&!(G>-232&&G<-62)&&(i.cyl(F,0,G,1.15,1.05,8.2,12,"#ece8dc"),i.xf(F,0,G,S),i.box(0,8.2,0,2.6,2.2,3,"#ece8dc",{tz:2.7,r:0}),i.M=null),i.xf(F,0,G,S),!(G>-240&&G<-54)&&G>-565&&G<495){for(let B of[4.55,-4.55])i.box(0,11.9,B,.22,6.6,.22,"#8f9aa1");i.box(0,18.3,0,.2,.22,9.3,"#8f9aa1")}i.M=null,r+=29}r-=k}let o=[-58.7,-233],a=[-16,-62],c=Math.hypot(a[0]-o[0],a[1]-o[1]),l=Math.atan2(-(a[1]-o[1]),a[0]-o[0]),h=(o[0]+a[0])/2,u=(o[1]+a[1])/2;i.at(h,u).xf(h,0,u,l),n.at(h,u).xf(h,0,u,l);let f=c/2-2,p="#f7f5ee";for(let x=-f+6;x<=f-5;x+=13.4){for(let _ of[9.4,-9.4])i.cyl(x,0,_,.8,.8,6.6,10,"#e6e2d6");i.box(x,5.8,0,1.4,1,23,"#e6e2d6")}i.box(0,6.7,0,f*2-6,.7,25,p,{top:"#eef0ee"});let v=f-27.6;for(let x of[1,-1]){for(let[_,b]of[[-f+4,-v-1.7],[-v+1.7,v-1.7],[v+1.7,f-4]])i.box((_+b)/2,7.4,x*12.1,b-_,1.05,.3,"#1f8a55"),i.box((_+b)/2,8.45,x*12.1,b-_,.1,.4,"#dfe6e2");for(let _=-f+4;_<=f-3.9;_+=(f*2-8)/26)i.box(_,7.4,x*12.1,.16,3.4,.2,"#dfe6e2");i.box(0,10.7,x*11.9,f*2-6,.8,1,p);for(let[_,b]of[[-f+4,-v-1.7],[-v+1.7,v-1.7],[v+1.7,f-4]])n.quad([_,8.55,x*12.1],[b,8.55,x*12.1],[b,10.7,x*12.1],[_,10.7,x*12.1],"#9fd3dc",{n:[0,0,x]})}for(let x of[1,-1])i.box(x*(f-4),7.4,0,.4,3.3,24,p);for(let x of[1,-1]){let _="#ece8dc",b="#f3f1ea",M=.2+x*.03,w=(S,R,F,G)=>i.box((S+R)/2,11.5,x*(F+G)/2,R-S,1.4,G-F,_,{top:b,topId:M}),k=f-4;w(-k,k,4.4,7.2),w(-k,k,9.2,12),w(-k,-ve[1],7.2,9.2),w(-ve[0],ve[0],7.2,9.2),w(ve[1],k,7.2,9.2),i.box(0,12.905,x*5.5,f*2-10,.03,.45,"#f6cb4f");for(let S=-f+4;S<=f-3.9;S+=(f*2-8)/26)i.box(S,12.9,x*11.9,.1,1.75,.12,"#e9efee");n.quad([-f+4,12.95,x*11.9],[f-4,12.95,x*11.9],[f-4,14.6,x*11.9],[-f+4,14.6,x*11.9],"#a5dbe2",{n:[0,0,x]}),i.box(0,14.6,x*11.9,f*2-8,.09,.16,"#1f8a55")}for(let x=-f+8;x<=f-7;x+=13.4)for(let _ of[1,-1])i.box(x,12.9,_*10.6,.35,4.4,.35,"#7d8891");let g=9,m=x=>{let _=x/g*2-1;return[_*13.6,17.2+4.4*Math.cos(_*1.45)]},d=f-5;for(let x=0;x<g;x++){let[_,b]=m(x),[M,w]=m(x+1),k=x%2?"#f3f7f5":"#ffffff";if(x===4){n.quad([-d,w,M],[-d,b,_],[d,b,_],[d,w,M],"#a9dfe8",{n:[0,1,0]});continue}i.quad([-d,w,M],[-d,b,_],[d,b,_],[d,w,M],k,{id:.3+x*.01}),i.quad([-d,b,_],[-d,w,M],[d,w,M],[d,b,_],"#dfe6e2",{id:.7})}for(let x=-d;x<=d+.1;x+=d/6)for(let _=0;_<g;_++){let[b,M]=m(_),[w,k]=m(_+1);i.quad([x-.15,k+.12,w],[x-.15,M+.12,b],[x+.15,M+.12,b],[x+.15,k+.12,w],"#1f8a55",{id:.55})}for(let[x,_,b]of[[f-26,15,1],[-f+26,15,-1],[f-26,-15,1],[-f+26,-15,-1]]){for(let M=0;M<12;M++)i.box(x+b*M*1.05,7.4-(M+1)*.617,_,1.1,.617,3,"#ece8dc",{top:"#efe9da"});for(let M of[1.6,-1.6]){let S=[x-b*.5,7.4,_+M],R=[x+b*12,.6,_+M],F=[x+b*12,.6+1,_+M],G=[x-b*.5,7.4+1,_+M];n.quad(S,R,F,G,"#a9dfe8",{n:[0,0,1]})}i.box(x+b*5.4,6.2,_,14,.16,3.8,"#1f8a55",{r:0});for(let M of[.6,11])for(let w of[1.6,-1.6])i.box(x+b*M,M>5?.2:6.7,_+w,.14,M>5?6:-.4,.14,"#7d8891")}i.M=null,n.M=null;let y=(x,_)=>[h+x*Math.cos(l)+_*Math.sin(l),u-x*Math.sin(l)+_*Math.cos(l)];for(let[x,_]of[[0,1],[0,-1],[48,1],[-48,-1]]){let b=y(x,_*12.35);e({t:"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6",e:"Mirpur 10",x:b[0],y:9,z:b[1],w:17,h:2.6,r:l+(_<0?Math.PI:0),bg:"#f7f5ec",fg:"#17614a",ctr:[h,u]})}return{cx:h,cz:u,r:l,L:c}}function Au(i,t,e,n){let s=t.sp,r=t.ar,o=h=>{let u=Hn.find(f=>f.id===h);return i.at(u.fx??u.x,u.fz??u.z),u};o("circle");let a=[];for(let h=0;h<28;h++){let u=h/28*6.2832;a.push([-4+Math.cos(u)*9.6,-16+Math.sin(u)*9.6])}i.prism(a,0,.45,"#e9e2cf",{top:"#a9c58c"}),i.disc(-4,.47,-16,6.4,24,"#c2d6a0"),i.disc(-4,.49,-16,3.4,20,"#dcb98e");for(let h=0;h<14;h++){let u=h/14*6.2832;i.blob(-4+Math.cos(u)*7.9,.9,-16+Math.sin(u)*7.9,.8,.7,.8,h%3?"#7fae6a":"#e07a8c",h,0)}i.box(8.5,0,-40,2.4,2.6,2.4,"#e9ecee",{r:.5}),i.box(8.5,2.6,-40,3,.3,3,"#3f6f9c",{r:.5});let c="#c7ccd0",l="#e6e2d6";for(let h of[[[-22,-25],[17,-4]],[[7,-37],[-15,3]]]){Br(i,h,3.4,5.6,6.1,l,c);for(let g of[1.7,-1.7])Br(i,ln(h,g),.12,6.1,7.3,"#b7473f","#cf5a4f");let[u,f]=h[0],[p,v]=h[1];for(let g of[.03,.24,.76,.97]){let m=u+(p-u)*g,d=f+(v-f)*g;i.cyl(m,0,d,.38,.38,5.6,8,c)}}for(let[h,u,f,p]of[[17,-4,20.5,12],[-15,3,-27,7],[-22,-25,-34,-22],[7,-37,18,-39.5],[7,-37,3,-52]]){let v=Math.hypot(f-h,p-u),g=Math.atan2(-(p-u),f-h),m=Math.round(v/.9);for(let d=0;d<m;d++){let y=(d+.5)/m;i.box(h+(f-h)*y,5.7*(1-y),u+(p-u)*y,.95,.4,2.4,l,{r:g})}}o("stadium");{let v=_=>_/72*6.2832,g=[],m=[];for(let _=0;_<=72;_++)g.push(Eu(r.pitch,-513,2,v(_))*1.03+2),m.push(Math.max(g[_]+16,Eu(r.stadium,-513,2,v(_))));let d=(_,b,M)=>[-513+Math.cos(v(_))*b,M,2+Math.sin(v(_))*b],y=[];for(let _=0;_<72;_++){let b=d(_,g[_]-.5,0);y.push([b[0],b[2]])}i.flat(y,.3,"#a5c97f");for(let _=9;_>0;_--){let b=[];for(let M=0;M<72;M++){let w=d(M,(g[M]-7)*_/9.5,0);b.push([w[0],w[2]])}i.flat(b,.3+(10-_)*.02,_%2?"#9cc275":"#b1d28c",null,.5+_%2*.004)}let x=[];for(let _=0;_<=72;_++){let b=d(_,g[_]-7,0);x.push([b[0],b[2]])}i.ribbon(x,.7,.56,"#fffdf4"),i.box(-511,.55,2,3.2,.06,22,"#e2cda0",{r:.42});for(let _ of[1,-1])i.box(-511+_*9.2*Math.sin(.42),.6,2+_*9.2*Math.cos(.42),.5,.8,.12,"#7b5b45",{r:.42});for(let _=0;_<72;_++){let b=Math.floor(_/4),M=_%12===5,k=M?"#f8f4e8":["#c8504a","#2f7d5b","#e0a93f","#4b7ba6"][b%4];for(let F=0;F<7;F++){let G=F/7,B=(F+1)/7,U=1.6+G*G*13,Z=1.6+B*B*13,P=g[_]+(m[_]-g[_])*G,Y=g[_]+(m[_]-g[_])*B,X=g[_+1]+(m[_+1]-g[_+1])*G,W=g[_+1]+(m[_+1]-g[_+1])*B,rt=6,ut=[[_*rt,0,1,6],[_*rt+rt,0,1,6],[_*rt+rt,4,1,6],[_*rt,4,1,6]];i.quad(d(_,P,U),d(_+1,X,U),d(_+1,W,Z),d(_,Y,Z),k,{w:ut,id:.12+b%7*.1+(M?.05:0)+(F>3?.03:0)})}let S=14.6;i.quad(d(_,m[_],0),d(_+1,m[_+1],0).map((F,G)=>F),d(_+1,m[_+1],S+1.4),d(_,m[_],S+1.4),"#f8f4e8",{n:[Math.cos(v(_)),0,Math.sin(v(_))],id:.33});let R=i.x.length;for(let F=R-6;F<R;F+=3){let G=i.x[F+1];i.x[F+1]=i.x[F+2],i.x[F+2]=G}if(i.quad(d(_,g[_],0),d(_+1,g[_+1],0),d(_+1,g[_+1],1.7),d(_,g[_],1.7),_%2?"#f4efe0":"#3f6f9c",{id:.44}),_%2===0){let F=d(_,m[_]+.2,0);i.box(F[0],0,F[2],1.2,15.4,.8,"#cfc9ba",{r:-v(_)})}if(_>24&&_<47||_<9||_>64){let F=g[_]+(m[_]-g[_])*.28,G=g[_+1]+(m[_+1]-g[_+1])*.28,B=20.5,U=18.2;if(i.quad(d(_+1,G,B),d(_,F,B),d(_,m[_]+1.5,U),d(_+1,m[_+1]+1.5,U),"#ffffff",{id:.81+_%2*.004}),i.quad(d(_,F,B-.2),d(_+1,G,B-.2),d(_+1,m[_+1]+1.5,U-.2),d(_,m[_]+1.5,U-.2),"#f3f1e8",{id:.81+_%2*.004}),_%3===0){let Z=d(_,m[_]-1.5,0);i.box(Z[0],13,Z[2],.4,6,.4,"#7d8891")}}}for(let _=0;_<6;_++){let b=.5+_/6*6.2832,M=Math.round(b/6.2832*72)%72,w=m[M]+4,k=-513+Math.cos(b)*w,S=2+Math.sin(b)*w,R=-b;i.xf(k,0,S,R);for(let[F,G]of[[.9,.9],[.9,-.9],[-.9,.9],[-.9,-.9]])i.box(F,0,G,.3,40,.3,"#7d8891",{tx:1,tz:1});for(let F=4;F<40;F+=4.5)i.box(0,F,0,2.1,.22,2.1,"#7d8891");i.box(-.8,39.5,0,.8,7,9.5,"#5b6470",{back:"#fff6cf"});for(let F=0;F<4;F++)for(let G=-2;G<=2;G++)i.box(-1.3,40.2+F*1.6,G*1.8,.3,1.1,1.3,"#fffbe6",{win:5});i.M=null,n.flood.push([k,43,S])}e({t:"\u09B6\u09C7\u09B0-\u0987-\u09AC\u09BE\u0982\u09B2\u09BE \u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u0995\u09CD\u09B0\u09BF\u0995\u09C7\u099F \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE",x:-409,y:11.5,z:66,w:34,h:4,r:1.02,bg:"#17614a",fg:"#fff8dc",ctr:[-513,3],single:1}),ea(i,-404,86,13)}o("benarasi");{let h=Math.atan2(92,-22);i.xf(163.5,0,-318,h);for(let m of[5.4,-5.4])i.box(0,0,m,1.5,6.4,1.5,"#b5324a"),i.box(0,6.4,m,1.9,.5,1.9,"#e9b23c"),i.blob(0,7.6,m,.7,.9,.7,"#e9b23c",1,1);i.box(0,5.2,0,1.1,2,10.8,"#7d2742"),i.box(0,7.2,0,1.2,.3,11.2,"#e9b23c"),i.M=null;let u=Math.hypot(22,92),f=-22/u,p=-92/u;for(let m of[1,-1])e({t:"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF \u09AA\u09B2\u09CD\u09B2\u09C0",x:163.5-f*.62*m,y:6.2,z:-318-p*.62*m,w:9.6,h:1.7,r:h+(m>0?-Math.PI/2:Math.PI/2),bg:"#7d2742",fg:"#ffe08a",ctr:[152,-372]});let v=["#c5283d","#d9478a","#7b2d8b","#1f7a6b","#e08a1e","#2f5fa8","#b01e55","#0f8a5f","#e5b92f"],g=0;for(let m=12;m<96;m+=9){let d=161-22*m/95,y=-328-92*m/95,x=-p,_=f;for(let b=-2;b<=2;b++){let M=d+x*b*1.75,w=y+_*b*1.75,k=.72,S=6.4-Math.abs(b)*.12,R=S-2.3-g*7%5*.16,F=v[g++%9],G=[M-x*k,R,w-_*k],B=[M+x*k,R,w+_*k],U=[M+x*k,S,w+_*k],Z=[M-x*k,S,w-_*k];i.quad(G,B,U,Z,F),i.quad(B,G,Z,U,F);let P=Y=>[Y[0],Y[1]===R?R+.35:Y[1],Y[2]];for(let Y of[.03,-.03]){let X=W=>[W[0]+f*Y,W[1],W[2]+p*Y];Y>0?i.quad(X(G),X(B),X(P(B)),X(P(G)),"#f2cf6a"):i.quad(X(B),X(G),X(P(G)),X(P(B)),"#f2cf6a")}}i.box(d,6.45,y,.06,.06,9.4,"#6b6876",{r:Math.atan2(-_,x)+Math.PI/2})}i.xf(176,0,-352,.25);for(let[m,d]of[[-3,2.2],[3,2.2],[-3,-2.2],[3,-2.2]])i.box(m,0,d,.2,3.4,.2,"#7b5b45");i.quad([-3.6,3.1,2.9],[3.6,3.1,2.9],[3.6,4.3,0],[-3.6,4.3,0],"#a9b6bd",{w:[[0,0,1,3],[7,0,1,3],[7,3,1,3],[0,3,1,3]]}),i.quad([3.6,3.1,-2.9],[-3.6,3.1,-2.9],[-3.6,4.3,0],[3.6,4.3,0],"#a9b6bd",{w:[[0,0,1,3],[7,0,1,3],[7,3,1,3],[0,3,1,3]]}),i.box(0,.5,0,4,.08,1.4,"#c5283d"),i.box(1.2,.58,0,1.4,.03,1.4,"#f2cf6a");for(let m of[-2,0,2])i.box(m,0,.8,.14,2,.14,"#7b5b45"),i.box(m,0,-.8,.14,2,.14,"#7b5b45"),i.box(m,2,0,.14,.14,1.8,"#7b5b45");i.box(-2.7,.3,0,.5,.7,.5,"#4a6d8c"),i.blob(-2.7,1.25,0,.16,.18,.15,"#8a5a3c",1,0),i.M=null}o("shah-ali"),i.bevel(s.shahali,0,30,"#e8cfae",{win:2,seed:12,top:"#e2d7c1"});{let h=s.shahali,u=bi(h),f=p=>h.map(([v,g])=>[u[0]+(v-u[0])*p,u[1]+(g-u[1])*p]);for(let p of[4.2,11,20])i.prism(f(1.015),p,p+.7,"#b5473f",{top:"#b5473f"});i.prism(f(1.01),30,31.2,"#b5473f",{top:null}),i.box(42,30,22,9,4,8,"#dcd3c0",{r:.23,win:1}),i.box(52,30,40,6,3,6,"#dcd3c0",{r:.23}),e({t:"\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE",e:"Shah Ali Plaza",x:27.7,y:27,z:16.1,w:19,h:4.4,r:Math.atan2(6.5,21)+Math.PI,bg:"#7d2027",fg:"#ffe9b8",ctr:[42,28]}),e({t:"\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE",x:22.6,y:24.5,z:40.4,w:26,h:4.6,r:Math.atan2(-40.5,10),bg:"#7d2027",fg:"#ffe9b8",ctr:[42,28]}),e({t:"\u09B6\u09AA\u09BF\u0982 \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0",x:22.4,y:13.6,z:40.5,w:30,h:2.6,r:Math.atan2(-40.5,10),bg:"#1f5f8a",fg:"#ffffff",ctr:[42,28]})}o("fire-service"),i.bevel(s.fire,0,17,"#e9d9c3",{win:1,seed:40,top:"#e2d7c1"}),i.box(-186,0,14.5,26,6,7,"#e9e2d3",{r:.21});for(let h=-2;h<=2;h++){let u=-186+Math.cos(.21)*h*5+Math.sin(.21)*3.6,f=14.5-Math.sin(.21)*h*5+Math.cos(.21)*3.6;i.box(u,0,f,4,4.4,.2,h===0||h===1?"#4a4452":"#c4362f",{r:.21})}i.box(-207,0,-30,5,24,5,"#d9c9ae",{win:1,seed:9}),i.box(-207,24,-30,6.2,.8,6.2,"#c4362f");for(let h=3;h<24;h+=3.4)i.box(-203.9,h,-30,1.2,.2,4,"#c4362f");e({t:"\u09AB\u09BE\u09AF\u09BC\u09BE\u09B0 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8 \u0993 \u09B8\u09BF\u09AD\u09BF\u09B2 \u09A1\u09BF\u09AB\u09C7\u09A8\u09CD\u09B8",x:-185.2,y:5.35,z:18.1,w:22,h:1.7,r:.21,bg:"#c4362f",fg:"#fff8dc",ctr:[-184,-28]});for(let[h,u,f]of[[-229,0,1.4],[-196,-28,.2]]){i.xf(h,.15,u,f),i.box(2.7,.5,0,1.7,2,2.2,"#d8362e"),i.box(3.4,1.3,0,.5,.8,2,"#9fb6c4"),i.box(-.9,.5,0,5.2,2,2.2,"#d8362e"),i.box(-.9,1.1,0,5.24,.22,2.24,"#fff8dc"),i.box(-.3,2.6,.3,6,.22,.8,"#d9d9d2"),i.box(2.8,2.5,0,.5,.25,1.2,"#3f6fc0");for(let p of[2.6,-2])for(let v of[1,-1])i.cyl(p,.5,v*1-.14,.5,.5,.28,10,"#2b2a33",{axis:"z",capCol:"#8d8c94"});i.M=null}{let h=o("furniture"),u=[[84,201],[90,215],[142,329]],f=g=>{let m=u[0],d=u[1],y=Math.hypot(6,14);g>y&&(g-=y,m=u[1],d=u[2],y=Math.hypot(52,114));let x=g/y,_=(d[0]-m[0])/y,b=(d[1]-m[1])/y;return[m[0]+(d[0]-m[0])*x+b*7.7,m[1]+(d[1]-m[1])*x-_*7.7,Math.atan2(-b,_)]},p=["#9c6238","#7a4a2b","#b98350","#6d3f2c"],v=["#c44a4f","#3f7f8f","#d9a441","#6b5b95"];for(let g=0;g<17;g++){let[m,d,y]=f(8+g*7);i.xf(m,.15,d,y);let x=p[g%4],_=v[g*3%4];switch(g%5){case 0:i.box(0,.1,0,2.6,.5,1.1,_),i.box(0,.1,.5,2.6,1.15,.3,_),i.box(1.35,.1,0,.3,.8,1.2,_),i.box(-1.35,.1,0,.3,.8,1.2,_);break;case 1:i.box(0,0,0,2.2,.5,1.9,x,{top:"#f4ead0"}),i.box(-1.1,0,0,.14,1.6,2,x),i.box(1.1,0,0,.14,.8,2,x),i.box(-.75,.5,.45,.5,.18,.7,"#fffdf4"),i.box(-.75,.5,-.45,.5,.18,.7,"#fffdf4");break;case 2:i.box(0,0,.2,1.8,2.5,.7,x),i.box(-.44,.2,-.17,.8,2.1,.06,"#d9b68c"),i.box(.44,.2,-.17,.8,2.1,.06,"#d9b68c");break;case 3:for(let b=0;b<4;b++)i.box(b*.5-.8,0,b*.12,1,2.3,.09,p[b],{r:.15});break;default:i.box(0,.75,0,2,.1,1.1,x);for(let[b,M]of[[.8,.4],[.8,-.4],[-.8,.4],[-.8,-.4]])i.box(b,0,M,.1,.75,.1,x);for(let b of[1,-1])for(let M of[-.5,.5])i.box(M,.3,b*.95,.45,.1,.45,x),i.box(M,.3,b*1.17,.45,.8,.07,x)}i.M=null}}o("abu-taleb"),i.bevel(s.abutaleb,0,15.6,"#f1d9a4",{win:1,seed:21,top:"#e2d7c1"}),i.bevel(s.abutaleb2,0,12.4,"#e7c98f",{win:1,seed:22,top:"#e2d7c1"}),ea(i,58,-298,11),e({t:"\u09B6\u09B9\u09C0\u09A6 \u0986\u09AC\u09C1 \u09A4\u09BE\u09B2\u09C7\u09AC \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC",x:68,y:11.6,z:-310.4,w:24,h:2.4,r:.252,bg:"#fff8dc",fg:"#7d2027",ctr:[62,-323]}),o("bmis"),i.court(s.bmis,.5,9.3,"#cfe0d2",{win:1,seed:25,top:"#e2d7c1"}),i.blob(-6,2.6,270,1.8,1.6,1.8,"#86b06c",2,1),i.box(-6,0,270,.3,1.6,.3,"#7b6152"),i.blob(3,2.4,273,1.5,1.4,1.5,"#9cc07a",4,1),i.box(3,0,273,.3,1.4,.3,"#7b6152"),ea(i,26,262,10),e({t:"\u09AC\u09CD\u09AF\u09BE\u09AA\u099F\u09BF\u09B8\u09CD\u099F \u09AE\u09BF\u09B6\u09A8 \u0987\u09A8\u09CD\u099F\u09BF\u0997\u09CD\u09B0\u09C7\u099F\u09C7\u09A1 \u09B8\u09CD\u0995\u09C1\u09B2",x:2.6,y:7.6,z:284.9,w:24,h:2,r:.39,bg:"#2f5f8a",fg:"#ffffff",ctr:[-2,272]}),i.at(-149,190),i.bevel(s.church,0,7.5,"#f3ece0",{win:1,seed:30,top:"#d9d2c2"}),i.xf(-151,7.5,181,.27),i.quad([-20,0,7],[20,0,7],[20,5,0],[-20,5,0],"#b5594a"),i.quad([20,0,-7],[-20,0,-7],[-20,5,0],[20,5,0],"#b5594a"),i.tri([20,0,7],[20,0,-7],[20,5,0],"#f3ece0"),i.tri([-20,0,-7],[-20,0,7],[-20,5,0],"#f3ece0"),i.M=null,i.box(-131,0,178,4.4,15,4.4,"#f3ece0",{r:.27}),i.box(-131,15,178,4.8,4,4.8,"#b5594a",{r:.27,tx:.02,tz:.02}),i.box(-131,18.6,178,.3,3,.3,"#6b6876"),i.box(-131,20.2,178,1.7,.3,.3,"#6b6876",{r:.27}),o("radda"),i.bevel([[101,-74],[101,-52],[125,-48.5],[125.5,-58],[122.5,-78]],0,12.4,"#dbe8ea",{win:1,seed:50,top:"#e2d7c1"}),i.box(113,12.4,-64,7,3,6,"#dbe8ea"),i.box(113,0,-48.2,7,3.6,3,"#f7f5ee");for(let h of[0])i.box(120.2,9.2,-48.9,3.6,1.1,.3,"#1f8a55",{r:-.14}),i.box(120.2,7.95,-48.9,1.1,3.6,.3,"#1f8a55",{r:-.14});e({t:"\u09B0\u09BE\u09A1\u09CD\u09A1\u09BE \u098F\u09AE\u09B8\u09BF\u098F\u0987\u099A-\u098F\u09AB\u09AA\u09BF \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0",x:109.5,y:8.8,z:-50.4,w:14,h:2.2,r:-.144,bg:"#ffffff",fg:"#17614a",ctr:[113,-64]}),o("swimming");for(let h of["stand1","stand2"])if(s[h]){let u=s[h];i.prism(u,0,6.2,"#dfe6e6",{top:"#c9d6d8"});let f=[-323,-4];for(let p=1;p<4;p++)i.prism(u.map(([v,g])=>{let m=v-f[0],d=g-f[1],y=Math.hypot(m,d);return[v-m/y*-p*0,g]}).map(([v,g])=>[v,g]),6.2,6.21,"#c9d6d8",{top:null})}i.flat(r.swim,.22,"#e6ded0"),t.areas.filter(h=>h[0]==="pool").forEach(([,h],u)=>{let f=bi(h);if(!(Math.hypot(f[0]+323,f[1])>70)&&(i.flat(h,.34,"#8fd0dc",[0,0,1,4]),i.ribbon([...h,h[0]],1.2,.4,"#f7f5ec"),f[2]>900)){let[p,v,g,m]=h;for(let d=1;d<8;d++){let y=d/8,x=(M,w)=>[M[0]+(w[0]-M[0])*y,M[1]+(w[1]-M[1])*y],_=x(p,v),b=x(m,g);i.ribbon([_,b],.28,.42,d%2?"#d8574e":"#f7f5ec")}}}),i.box(-303,0,8,2.4,10,2.4,"#f8f4e8",{r:.5});for(let h of[3,5,7.5,10])i.box(-306,h,9.6,6,.25,2,"#4b7ba6",{r:.5});e({t:"\u09B8\u09C8\u09AF\u09BC\u09A6 \u09A8\u099C\u09B0\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE \u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u09B8\u09C1\u0987\u09AE\u09BF\u0982 \u0995\u09AE\u09AA\u09CD\u09B2\u09C7\u0995\u09CD\u09B8",x:-305,y:4.2,z:37.6,w:26,h:2.4,r:-.05,bg:"#1f5f8a",fg:"#ffffff",ctr:[-323,-3]}),o("indoor");{let[h,u,f,p]=s.indoor;i.bevel(s.indoor,0,11,"#f8f1e0",{win:0,top:"#e2d7c1"});let v=10,g=(d,y,x)=>[d[0]+(y[0]-d[0])*x,d[1]+(y[1]-d[1])*x],m=d=>11+9.5*Math.sin(Math.PI*d)**.8;for(let d=0;d<v;d++){let y=d/v,x=(d+1)/v,_=g(h,u,y),b=g(h,u,x),M=g(p,f,x),w=g(p,f,y);i.quad([w[0],m(y),w[1]],[M[0],m(x),M[1]],[b[0],m(x),b[1]],[_[0],m(y),_[1]],d%2?"#7fa7b5":"#92b7c2",{id:.2+d*.055,w:[[0,y*70,1,3],[0,x*70,1,3],[80,x*70,1,3],[80,y*70,1,3]]}),i.quad([w[0],11,w[1]],[M[0],11,M[1]],[M[0],m(x),M[1]],[w[0],m(y),w[1]],"#f3ece0",{id:.77}),i.quad([b[0],11,b[1]],[_[0],11,_[1]],[_[0],m(y),_[1]],[b[0],m(x),b[1]],"#f3ece0",{id:.78})}for(let[d,y]of[[p,f],[h,u]])for(let x=0;x<=8;x++){let _=g(d,y,x/8);i.box(_[0],0,_[1],1.3,11.6,1.3,"#b5594a",{r:.23})}i.box(-219,0,-474,22,5,9,"#efe8d8",{r:.23,win:2}),e({t:"\u09B6\u09B9\u09C0\u09A6 \u09B8\u09CB\u09B9\u09B0\u09BE\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A6\u09C0 \u0987\u09A8\u09A1\u09CB\u09B0 \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE",x:-217.6,y:9,z:-479.2,w:34,h:2.8,r:.228,bg:"#17614a",fg:"#fff8dc",ctr:[-228,-519]})}o("adarsha"),i.bevel([[177,39],[176,18],[251.5,15],[252,29.5],[190,32],[190.5,38]],0,13.3,"#f8dcc6",{win:1,seed:33,top:"#ddd3bf"}),i.bevel([[202.5,112],[232.5,113],[232,123],[202.5,122]],0,7.1,"#e9efd2",{win:1,seed:34,top:"#ddd3bf"});for(let h of[3.4,6.5,9.6])i.box(221,h,31.2,60,.22,1.5,"#fffdf4",{r:.024});for(let h=0;h<13;h++)i.box(191.6+h*4.9,0,32.7-h*.118,.3,9.8,.3,"#fffdf4");ea(i,220,42,12),i.disc(221,.3,42,2.4,16,"#f8dcc6");for(let h=0;h<5;h++)for(let u=0;u<9;u++){let f=208+u*2.6,p=50+h*2.2;i.cyl(f,.2,p,.3,.26,.8,7,"#33405f",{cap:!1}),i.cyl(f,1,p,.3,.17,.75,7,"#ffffff"),i.blob(f,1.95,p,.22,.22,.22,h%2?"#8a5a3c":"#26202a",0,1)}for(let h of[70,102]){for(let u of[217.5,224.5])i.box(u,.2,h,.16,2.4,.16,"#ffffff");i.box(221,2.5,h,7.2,.16,.16,"#ffffff")}e({t:"\u0986\u09A6\u09B0\u09CD\u09B6 \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC",e:"Adarsha High School",x:222,y:11.9,z:31,w:22,h:2.5,r:.035,bg:"#1c7a5c",fg:"#fff8dc",ctr:[215,62]}),e({t:"\u0986\u09A6\u09B0\u09CD\u09B6 \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC",x:214,y:5.6,z:3,w:11,h:1.7,r:Math.PI,bg:"#1c7a5c",fg:"#fff8dc",ctr:[215,62]})}var nn="#ffffff",nl=(i,t,e,n,s,r=.02)=>{let[o,a]=n?[[t,e+r],[t,e-r]]:[[t-r,e],[t+r,e]];i.quad([o[0],.04,o[1]],[a[0],.04,a[1]],[a[0],.92,a[1]],[o[0],.92,o[1]],s),i.quad([a[0],.04,a[1]],[o[0],.04,o[1]],[o[0],.92,o[1]],[a[0],.92,a[1]],s)},el={balc(){let i=new Ht;i.bev=.05,i.tint=1,i.box(0,-.16,.56,2.5,.2,1.14,nn),i.box(0,.04,1.07,2.5,.8,.11,nn),i.bev=0;for(let t of[1,-1])i.box(t*1.195,.04,.54,.11,.8,1,nn);return i.tint=0,i.box(0,.84,1.07,2.56,.07,.17,"#fbf7ec"),i},grill(){let i=new Ht;i.bev=.04,i.tint=1,i.box(0,-.16,.52,2.5,.2,1.06,nn),i.bev=0,i.tint=0;let t="#4b4350";for(let e=0;e<12;e++)nl(i,-1.2+e*2.4/11,1,0,t);for(let e of[1,-1])for(let n=0;n<4;n++)nl(i,e*1.2,.12+n*.24,1,t);i.box(0,.92,1,2.46,.06,.07,t);for(let e of[1,-1])i.box(e*1.2,.92,.5,.07,.06,1,t);return i},shade(){let i=new Ht;return i.tint=1,i.box(0,0,.27,1,.11,.56,nn),i},ac(){let i=new Ht;i.bev=.05,i.box(0,0,.3,.86,.58,.34,"#f4f2ec"),i.bev=0,i.cyl(-.12,.29,.47,.22,.22,.02,12,"#5d6068",{axis:"z",capCol:"#8b9098"}),i.cyl(-.12,.29,.492,.05,.05,.01,6,"#40434b",{axis:"z"});for(let t of[.3,-.3])i.box(t,-.08,.24,.05,.08,.46,"#8a8f96");return i.box(.5,-.9,.06,.05,1.2,.05,"#e6e2d8"),i},tank(){let i=new Ht;i.bev=.05,i.box(0,0,0,1.7,.5,1.7,"#cfc8ba"),i.bev=0,i.tint=1;let t=.5;for(let e=0;e<3;e++)i.cyl(0,t,0,.66,.66,.4,14,nn,{cap:!1}),i.cyl(0,t+.4,0,.66,.61,.04,14,nn,{cap:!1}),i.cyl(0,t+.44,0,.61,.66,.04,14,nn,{cap:!1}),t+=.48;return i.cyl(0,t,0,.66,.24,.3,14,nn),i.cyl(0,t+.3,0,.22,.2,.1,10,nn),i},solar(){let i=new Ht;for(let t of[-1.02,0,1.02])i.quad([t-.48,.25,.8],[t+.48,.25,.8],[t+.48,1,-.7],[t-.48,1,-.7],"#27406b"),i.quad([t+.48,.25,.8],[t-.48,.25,.8],[t-.48,1,-.7],[t+.48,1,-.7],"#c9ced4"),i.quad([t-.02,.262,.8],[t+.02,.262,.8],[t+.02,1.012,-.7],[t-.02,1.012,-.7],"#9fb4d2"),i.quad([t-.48,.637,.05],[t+.48,.637,.05],[t+.48,.657,.01],[t-.48,.657,.01],"#9fb4d2");for(let t of[1.4,-1.4])i.box(t,0,-.66,.06,1,.06,"#9aa1a8"),i.box(t,0,.72,.06,.28,.06,"#9aa1a8");return i},plant(){let i=new Ht;return i.cyl(0,0,0,.2,.28,.42,8,"#c0633f",{capCol:"#5a4334"}),i.tint=1,i.blob(0,.82,0,.42,.5,.42,nn,2,1),i.blob(.2,1.12,.1,.26,.3,.26,"#f2fbe8",4,0),i},wash(){let i=new Ht;for(let e of[2,-2])i.box(e,0,0,.07,1.9,.07,"#8a8f96");return i.box(0,1.8,0,4,.025,.025,"#e8e4da"),["#ffffff","#e2574c","#f2c54b","#ffffff","#5b9bc4"].forEach((e,n)=>{let s=-1.5+n*.74,r=.75+n%3*.18;i.tint=n===1||n===4?1:0,i.quad([s-.28,1.8-r,.1],[s+.28,1.8-r,.04],[s+.28,1.8,0],[s-.28,1.8,0],e),i.quad([s+.28,1.8-r,.04],[s-.28,1.8-r,.1],[s-.28,1.8,0],[s+.28,1.8,0],e)}),i},stub(){let i=new Ht;i.box(0,0,0,.34,.7,.34,"#c4bdb0");for(let[t,e]of[[.1,.1],[.1,-.1],[-.1,.1],[-.1,-.1]])i.box(t,.7,e,.035,.7,.035,"#9a5a3c");return i},dish(){let i=new Ht;return i.box(0,0,0,.07,.9,.07,"#8a8f96"),i.cyl(0,1.05,.05,.12,.5,.2,14,"#e9ebea",{axis:"z",capCol:"#cfd3d4"}),i.box(0,1.03,.2,.04,.04,.5,"#8a8f96"),i}},Ru={balc(){let i=new Ht;return i.tint=1,i.box(0,-.16,.56,2.5,1,1.14,nn),i},grill(){let i=new Ht;i.tint=1,i.box(0,-.16,.52,2.5,.2,1.06,nn),i.tint=0;let t="#4b4350";for(let e=0;e<6;e++)nl(i,-1.2+e*.48,1,0,t,.035);return i.quad([-1.23,.88,1.02],[1.23,.88,1.02],[1.23,.98,1.02],[-1.23,.98,1.02],t),i},ac(){let i=new Ht;return i.box(0,0,.3,.86,.58,.34,"#e4e2dc"),i},tank(){let i=new Ht;return i.box(0,0,0,1.7,.5,1.7,"#cfc8ba"),i.tint=1,i.cyl(0,.5,0,.66,.66,1.44,8,nn,{cap:!1}),i.cyl(0,1.94,0,.66,.2,.35,8,nn),i},plant(){let i=new Ht;return i.cyl(0,0,0,.2,.28,.42,5,"#c0633f"),i.tint=1,i.blob(0,.85,0,.45,.55,.45,nn,2,0),i}},w1=["#2c2b33","#2c2b33","#2f6fae","#2c2b33","#e7e3d6"],Cu=["#5f9a4c","#7fb35c","#4d8a55","#9abf5e"],E1=["#e2574c","#5b9bc4","#f2a03d","#9b5fa5","#3f9f86"],na=class{constructor(t,e){this.L={},this.G=new Map,this.scene=t,this.inst=e;for(let n in el)this.L[n]=[];this.at=[1e9,0,0]}add(t,e,n,s,r,o=nn,a=1,c=1,l=1){this.L[t].push([e,n,s,r,a,c,l,o])}dress(t,e){let n=ds(77),s=(p,v,g)=>{let m=!1;for(let d=0,y=p.length-1;d<p.length;y=d++)p[d][1]>g!=p[y][1]>g&&v<(p[y][0]-p[d][0])*(g-p[d][1])/(p[y][1]-p[d][1])+p[d][0]&&(m=!m);return m},r=p=>"#"+new Zt(p).multiplyScalar(.86).getHexString();for(let p of e){let v=Math.floor((p.h-.5)/3.1),g=n(),m=n()<.5?"balc":"grill",d=n()<.45?"#fbf6ea":r(p.col),y=.25+n()*.5,x=n()*.3,_=g<.5;if(!p.glass)for(let G of p.walls){let B=-G.tz,U=G.tx,Z=Math.atan2(B,U),P=G.l/G.nc,Y=(ft,K)=>[G.x+G.tx*ft+B*K,G.z+G.tz*ft+U*K];if(G.l<2.6)continue;let X=Y(G.l/2,1.7),W=!t.inB(...X),rt=p.sign.reduce((ft,K)=>K.nx*B+K.nz*U>.9?Math.max(ft,K.rows):ft,0);if(!W)continue;let ut=[];if(v>1){for(let ft=0;ft<G.nc;ft++)if(n()<y&&(ft===0||!ut[ft-1]||n()<.3)){let K=Y((ft+.5)*P,1.5);ut[ft]=!t.inB(...K)}}for(let ft=1;ft<v;ft++)if(!(ft<=rt)){if(_){let[K,mt]=Y(G.l/2,0);this.add("shade",K,ft*3.1+2.56,mt,Z,d,G.l-.5,1,1)}for(let K=0;K<G.nc;K++){let[mt,Tt]=Y((K+.5)*P,0);if(ut[K]){if(this.add(m,mt,ft*3.1,Tt,Z,d,P*.84/2.5,1,1),n()<.28){let[Pt,Lt]=Y((K+.5)*P+(n()-.5)*P*.5,.72);this.add("plant",Pt,ft*3.1+.04,Lt,0,Cu[n()*4|0],.6,.75,.6)}}else if(n()<x){let[Pt,Lt]=Y((K+.5)*P,0);this.add("ac",Pt,ft*3.1+.24,Lt,Z)}}}}let[b,M]=p.c,w=(G,B)=>{for(let U=0;U<G;U++){let Z=Math.sqrt(p.A)*.55,P=b+(n()-.5)*2*Z,Y=M+(n()-.5)*2*Z;if([[B,B],[B,-B],[-B,B],[-B,-B]].every(X=>s(p.P,P+X[0],Y+X[1]))&&!(p.hut&&Math.hypot(P-p.hut[0],Y-p.hut[1])<p.hut[2]+B)&&!(p.huts||[]).some(X=>Math.hypot(P-X[0],Y-X[1])<X[2]+B)&&!k.some(X=>Math.hypot(X[0]-P,X[1]-Y)<X[2]+B))return k.push([P,Y,B]),[P,Y]}return null},k=[],S=p.walls.length?Math.atan2(-p.walls[0].tz,p.walls[0].tx):0,R=p.A>150,F;for(let G=0;G<(R?2:1);G++)n()<.82&&(F=w(6,1.2))&&this.add("tank",F[0],p.h,F[1],S,w1[n()*5|0]);if(v>3&&n()<.42&&(F=w(6,1.9))&&(this.add("solar",F[0],p.h,F[1],S),R&&(F=w(4,1.9))&&this.add("solar",F[0],p.h,F[1],S)),n()<.4&&(F=w(6,2.2))&&this.add("wash",F[0],p.h,F[1],S+(n()<.5?Math.PI/2:0),E1[n()*5|0]),n()<.38)for(let G=0,B=2+n()*5|0;G<B;G++)(F=w(3,.5))&&this.add("plant",F[0],p.h,F[1],0,Cu[n()*4|0],1,.8+n()*.7,1);if(n()<.3&&(F=w(4,.6))&&this.add("dish",F[0],p.h,F[1],n()*6),!p.glass&&!p.land&&n()<.22&&p.A>60)for(let G of p.P){let B=Math.hypot(b-G[0],M-G[1])||1,U=G[0]+(b-G[0])/B*1.1,Z=G[1]+(M-G[1])/B*1.1;s(p.P,U,Z)&&this.add("stub",U,p.h,Z,S)}}this.n=0;let o=new qs,a=new _n,c=new be,l=new V,h=new V,u=new V(0,1,0),f=new Zt;this.M={};for(let p in el){let v=this.L[p],g=el[p]().build(1),m=new Map;if(this.n+=v.length,!v.length)continue;let d=new Float32Array(v.length*16),y=new Float32Array(v.length*3);v.forEach((M,w)=>{a.setFromAxisAngle(u,M[3]),c.compose(l.set(M[0],M[1],M[2]),a,h.set(M[4],M[5],M[6])),c.toArray(d,w*16),f.set(M[7]),y.set([f.r,f.g,f.b],w*3);let k=Math.floor(M[0]/40)+","+Math.floor(M[2]/40);(m.get(k)||m.set(k,[]).get(k)).push(w)});let x=this.inst(g,Math.min(v.length,6e3),this.scene,{defs:{INST:1,TANK:1,DET:1},cast:!0});x.count=0;let _=null,b=0;if(Ru[p]){let M=Ru[p]().build(1);b=M.index.count/3,_=this.inst(M,Math.min(v.length,6e3),this.scene,{defs:{INST:1,TANK:1,DET:1},cast:!0}),_.count=0}this.M[p]={mesh:x,far:_,mats:d,cols:y,cells:m,tris:g.index.count/3,ft:b}}this.L=null}focus(t,e,n){if(n===this.at[2]&&(!n||Math.hypot(t-this.at[0],e-this.at[1])<n*.09))return!1;this.at=[t,e,n],we.uDet.value.set(t,e,Math.max(n,1)),this.tris=0;let s=n*n*.9,r=o=>o?Math.min(n*.42,110)**2:1e9;for(let o in this.M){let a=this.M[o],{mats:c,cols:l,cells:h}=a,u=[a.mesh,a.far].filter(Boolean),f=[0,0],p=r(a.far);if(n)for(let v=Math.floor((t-n)/40);v<=Math.floor((t+n)/40);v++)for(let g=Math.floor((e-n)/40);g<=Math.floor((e+n)/40);g++){let m=h.get(v+","+g);if(m)for(let d of m){let y=d*16,x=c[y+12]-t,_=c[y+14]-e,b=x*x+_*_;if(b>s)continue;let M=b<p?0:1,w=u[M],k=f[M];k>=w.instanceMatrix.count||(w.instanceMatrix.array.set(c.subarray(y,y+16),k*16),w.geometry.attributes.iCol.array.set(l.subarray(d*3,d*3+3),k*3),f[M]++)}}u.forEach((v,g)=>{v.count=f[g],v.visible=f[g]>0,v.instanceMatrix.needsUpdate=v.geometry.attributes.iCol.needsUpdate=!0}),this.tris+=f[0]*a.tris+f[1]*a.ft}return!0}};var T1=[-640,-570,500,500],ia='"Hind Siliguri",sans-serif';var Pu=(i,t,e,n)=>{let s=n[0]-e[0],r=n[1]-e[1],o=s*s+r*r,a=o?Math.max(0,Math.min(1,((i-e[0])*s+(t-e[1])*r)/o)):0;return[Math.hypot(i-e[0]-a*s,t-e[1]-a*r),a]};function Dn(i,t,e,n={}){let s=new Oi(i,Sn({defs:{INST:1,...n.defs||{}}}),t),r=new Float32Array(t*3).fill(1),o=new Float32Array(t),a=new Float32Array(t);for(let c=0;c<t;c++)o[c]=Math.random();if(i.setAttribute("iCol",new oi(r,3)),i.setAttribute("iPh",new oi(o,1)),n.defs&&n.defs.SWING){let c=new oi(a,1);c.setUsage(as),i.setAttribute("iMv",c)}return s.frustumCulled=!1,s.receiveShadow=!0,s.castShadow=!!n.cast,n.cast&&(s.customDepthMaterial=Vc({defs:{INST:1,...n.defs||{}}})),n.dyn&&s.instanceMatrix.setUsage(as),e.add(s),s}var il=[];function sa(i,t,e,n){let s=t.build(1),r=new Oi(s,i.material,i.count);for(let o of["iCol","iPh","iMv"])i.geometry.attributes[o]&&s.setAttribute(o,i.geometry.attributes[o]);return r.instanceMatrix=i.instanceMatrix,r.frustumCulled=!1,r.receiveShadow=i.receiveShadow,r.castShadow=i.castShadow,r.customDepthMaterial=i.customDepthMaterial,r.visible=!1,i.parent.add(r),il.push([i,r,e,n]),r}var Lu=new be,Iu=new _n,A1=new V(0,1,0),R1=new V,C1=new V,hn=(i,t,e,n,s,r,o=1,a)=>{Iu.setFromAxisAngle(A1,r),Lu.compose(R1.set(e,n,s),Iu,C1.set(o,a||o,o)),i.setMatrixAt(t,Lu)};function Du(i,t,e){let n=ds(1010),s=fs(t.nodes),r=t.names,o={nodes:s,names:r,anim:[]},a={flood:[],lamp:[]},c=o.edges=t.edges.map(A=>({a:A[0],b:A[1],ty:A[2],w:A[3],ow:A[4],n:A[5],jn:A[6],big:A[7],P:[A[0],...A.slice(8),A[1]].map(H=>s[H])})),l=new Ht,[h,u,f,p]=T1,v=27,g=(A,H,J)=>l.quad([A[0],-v,A[1]],[H[0],-v,H[1]],[H[0],0,H[1]],[A[0],0,A[1]],"#f0dfbd",{w:[[0,-v,1,7],[J,-v,1,7],[J,0,1,7],[0,0,1,7]]});g([h,p],[f,p],f-h),g([f,p],[f,u],p-u),g([f,u],[h,u],f-h),g([h,u],[h,p],p-u),l.quad([h,0,p],[f,0,p],[f,0,u],[h,0,u],"#e8d9bd",{id:.01});for(let[A,H,J]of[[h,t.l5[0],-1],[f,t.l5[1],1]])for(let O of[-8,8]){let it=(E,z,$)=>{let q=[];for(let st=0;st<24;st++){let pt=st/24*6.2832;q.push([A+J*z,-15+Math.cos(pt)*E,H+O+Math.sin(pt)*E])}for(let st=1;st<23;st++)J>0?l.tri(q[0],q[st],q[st+1],$,{id:E/10}):l.tri(q[0],q[st+1],q[st],$,{id:E/10})};it(4.4,.15,"#cfcabd"),it(3.6,.3,"#5a5563"),it(1.2,.4,"#8a8593")}let m=new _e(l.build(),Sn({defs:{WIN:1}}));m.receiveShadow=!0,m.renderOrder=-10,i.add(m);let d=new Ht,y=.15,x=o.areas=t.areas.map(A=>[A[0],fs(A[1])]);t.areas=x,t.ar=Object.fromEntries(Object.entries(t.ar).map(([A,H])=>[A,fs(H)])),t.sp=Object.fromEntries(Object.entries(t.sp).map(([A,H])=>[A,fs(H)])),t.metro=fs(t.metro);let _={park:"#a9cc7c",play:"#d9cc8e",pitch:"#9fca70",grave:"#b2cd8c",yard:"#e3cfa2",water:"#5fb6c9",tank:"#d5cebf"};for(let[A,H]of x)_[A]&&d.flat(H,y,_[A]);d.flat(t.ar.stadium.map(([A,H])=>[-513+(A+513)*1.12,3+(H-3)*1.12]),y,"#f6eed9"),d.flat(t.ar.swim,y,"#f3ecda"),d.flat([[-238,24],[-150,6],[-168,-78],[-250,-62]],y,"#f6eed9");let b=A=>A[0]>h+.5&&A[0]<f-.5&&A[1]>u+.5&&A[1]<p-.5,M=A=>[Math.max(h,Math.min(f,A[0])),Math.max(u,Math.min(p,A[1]))],w=(A,H,J,O)=>{let it=ln(A,H/2).map(M),E=ln(A,-H/2).map(M);for(let z=0;z<A.length-1;z++)d.quad([it[z][0],y,it[z][1]],[E[z][0],y,E[z][1]],[E[z+1][0],y,E[z+1][1]],[it[z+1][0],y,it[z+1][1]],J,{n:[0,1,0],id:O})},k=(A,H,J,O)=>{let it=[];for(let E=0;E<12;E++)it.push(M([A[0]+Math.cos(E/12*6.2832)*H,A[1]+Math.sin(E/12*6.2832)*H]));d.flat(it,y,J,null,O)},S=A=>A.ty===0||A.ty===2||A.ty===1,R=A=>A.ty===0?7:5;for(let A of c)if(S(A)){w(A.P,A.w+R(A),"#dcc8a3",.2);for(let H of A.P)k(H,(A.w+R(A))/2,"#dcc8a3",.2)}for(let A of c){let H=S(A)?"#8f8b96":"#a8a2a5",J=.42;if(w(A.P,A.w,H,J),!S(A))for(let O of A.P)k(O,A.w/2,H,J)}for(let A of c)if(S(A)){w(A.P,A.w,"#8f8b96",.42);for(let H of A.P)b(H)&&k(H,A.w/2,"#8f8b96",.42)}k([-4,-16],22,"#8f8b96",.42);let F=(A,H,J,O,it,E="#ffffff")=>{let z=ln(A,H),$=O;for(let q=0;q<z.length-1;q++){let[st,pt]=z[q],[gt,xt]=z[q+1],et=Math.hypot(gt-st,xt-pt);if(et<.1)continue;let L=(gt-st)/et,j=(xt-pt)/et;for(;$<et;){let Q=Math.min($+J,et),Mt=[st+L*$,pt+j*$],_t=[st+L*Q,pt+j*Q];b(Mt)&&b(_t)&&d.quad([Mt[0]+j*it,y,Mt[1]-L*it],[Mt[0]-j*it,y,Mt[1]+L*it],[_t[0]-j*it,y,_t[1]+L*it],[_t[0]+j*it,y,_t[1]-L*it],E,{n:[0,1,0],id:.43}),$+=J+O}$-=et}};for(let A of c)if(!A.jn&&A.ty<=2){if(A.P.reduce((O,it,E)=>E?O+Math.hypot(it[0]-A.P[E-1][0],it[1]-A.P[E-1][1]):0,0)<14)continue;let J=A.ow?Math.max(1,Math.round(A.w/3.4)):2;for(let O=1;O<J;O++)F(A.P,A.w/2-A.w*O/J,3,5,.12)}for(let A of c)if(A.ty===0&&!A.jn)for(let H of[0,1]){let J=H?A.P.slice().reverse():A.P;if(Math.hypot(J[0][0]+4,J[0][1]+16)>24)continue;let O=17,it=0;for(;it<J.length-1;){let st=Math.hypot(J[it+1][0]-J[it][0],J[it+1][1]-J[it][1]);if(O<st)break;O-=st,it++}if(it>=J.length-1)continue;let E=Math.hypot(J[it+1][0]-J[it][0],J[it+1][1]-J[it][1]),z=(J[it+1][0]-J[it][0])/E,$=(J[it+1][1]-J[it][1])/E,q=[J[it][0]+z*O,J[it][1]+$*O];for(let st=-A.w/2+.6;st<A.w/2-.3;st+=1.15){let pt=[q[0]-$*st,q[1]+z*st],gt=.3,xt=1.7;d.quad([pt[0]-z*xt-$*gt,y,pt[1]-$*xt+z*gt],[pt[0]+z*xt-$*gt,y,pt[1]+$*xt+z*gt],[pt[0]+z*xt+$*gt,y,pt[1]+$*xt-z*gt],[pt[0]-z*xt+$*gt,y,pt[1]-$*xt-z*gt],"#ffffff",{n:[0,1,0],id:.43})}}let G=Sn({double:!0});G.depthWrite=!1;let B=new _e(d.build(),G);B.receiveShadow=!0,B.renderOrder=-9,i.add(B);let U=new Ht,Z=["#f4e6c6","#f0d08c","#eeb77c","#e79a7c","#f3ead9","#bcd3a0","#8fc3b4","#a9cbe0","#f1c4b4","#c5634a","#d9c3df","#f6efe2","#e8d3a8","#b9704f","#cfe0dc","#ecd9b8"],P=["#d9d0bf","#cdc6b8","#e4dac6","#c9826a","#bfc7b4"],Y=["#a9bfc6","#c9785a","#8fb0ba","#7fa58c"],X=t.shop||[],W=(A,H,J)=>X.some(O=>Math.abs(O[0]-A)<J&&Math.abs(O[1]-H)<J),rt=[],ut=[],ft=[],K=o.walls=[],mt=c.filter(S),Tt=c.filter(A=>S(A)||/বেনারসি|ফলপট্টি|এভিনিউ|মেইন/.test((r[A.n]||[""])[0])),Pt=(A,H,J,O)=>{let it=[1e9];for(let E of J)for(let z=0;z<E.P.length-1;z++){let $=E.P[z],q=E.P[z+1];if(Math.min($[0],q[0])-O>A||Math.max($[0],q[0])+O<A||Math.min($[1],q[1])-O>H||Math.max($[1],q[1])+O<H)continue;let[st,pt]=Pu(A,H,$,q);st-E.w/2<it[0]&&(it=[st-E.w/2,E,$[0]+(q[0]-$[0])*pt,$[1]+(q[1]-$[1])*pt])}return it};o.near=Pt,o.blds=[];let Lt=[],Wt=A=>Lt.push([Math.min(...A.map(H=>H[0])),Math.max(...A.map(H=>H[0])),Math.min(...A.map(H=>H[1])),Math.max(...A.map(H=>H[1])),A]);for(let A in t.sp)/stand/.test(A)||Wt(t.sp[A]);Wt([[177,39],[176,18],[251.5,15],[252,29.5],[190,32],[190.5,38]]);let qt=o.inB=(A,H)=>{for(let[J,O,it,E,z]of Lt){if(A<J||A>O||H<it||H>E)continue;let $=!1;for(let q=0,st=z.length-1;q<z.length;st=q++)z[q][1]>H!=z[st][1]>H&&A<(z[st][0]-z[q][0])*(H-z[q][1])/(z[st][1]-z[q][1])+z[q][0]&&($=!$);if($)return!0}return!1},Vt=[],ue=new Map;for(let A of t.b){let H=fs(A.slice(2)),[J,O,it]=bi(H),E=A[0],z=E*3.1+(it<38?.1:.9),$=n()*90;if(Math.hypot(J+4,O+16)<20||it<36||Math.abs(J-212)<9&&Math.abs(O-25)<7||Math.abs(J-217)<4&&Math.abs(O-117.5)<4||E===1&&it<52)continue;U.at(J,O),Wt(H),o.blds.push([J,O,Math.sqrt(it)*.7,z]);let q=Pt(J,O,Tt,34),st=W(J,O,Math.sqrt(it)*.75+7),pt=q[0]<24||st;if(E===1&&it<60)U.prism(H,0,2.7,Y[$*7%4|0],{win:3,seed:$,top:Y[$*3%4|0]});else{let gt=A[1]?"#e6ecd9":Z[$*13%16|0],xt=[],et=!A[1]&&E>=7&&it>170&&q[0]<24&&$%1<.34,L=($*3|0)%5*.1;U.bevel(H,0,z,et?"#dfe4e4":gt,{win:et?8:pt?2:1,seed:$,cw:et?.1:L,out:xt,top:P[$*5%5|0],cap:et?"#dfe0db":"#ece2d0",b:Math.min(.45,.2+z*.012),par:z>6?.9:0});let j={P:H,c:[J,O],h:z,col:gt,A:it,walls:xt,glass:et,sign:[]};if(Vt.push(j),it>95&&n()<.72){let Q=2.8+n()*1.2,Mt=H[0],_t=H[1],Ut=Math.atan2(-(_t[1]-Mt[1]),_t[0]-Mt[0]);n(),U.bev=.14,U.box(J,z,O,Q+1,2.5,Q,gt,{r:Ut,top:"#e4dac6"}),U.box(J,z+2.5,O,Q+1.5,.18,Q+.5,"#efe6d3",{r:Ut}),U.bev=0;let Bt=Q/2+.03;U.box(J+Math.sin(Ut)*Bt,z,O+Math.cos(Ut)*Bt,.95,2,.08,"#6e4a3a",{r:Ut}),j.hut=[J,O,Q*.85]}if(A[1]){U.blob(J,z+1.2,O,2.6,2.6,2.6,"#8fb8a4",0,2),U.box(J,z+3.4,O,.16,1.5,.16,"#c9a23f");let Q=H[0];U.cyl(J+(Q[0]-J)*.8,z,O+(Q[1]-O)*.8,.8,.65,9,8,"#e6ecd9"),U.blob(J+(Q[0]-J)*.8,z+9.4,O+(Q[1]-O)*.8,.95,1.2,.95,"#8fb8a4",0,1)}}if(pt){let gt=st&&q[0]>24?Pt(J,O,c,40):q,xt=null;if(gt[1])for(let et=0;et<H.length;et++){let L=H[et],j=H[(et+1)%H.length],Q=Math.hypot(j[0]-L[0],j[1]-L[1]);if(Q<4)continue;let Mt=(L[0]+j[0])/2,_t=(L[1]+j[1])/2,Ut=Pt(Mt,_t,[gt[1]],40),Bt=-(j[1]-L[1])/Q,te=(j[0]-L[0])/Q;(Mt-J)*Bt+(_t-O)*te<0&&(Bt=-Bt,te=-te),((Ut[2]-Mt)*Bt+(Ut[3]-_t)*te)/(Math.hypot(Ut[2]-Mt,Ut[3]-_t)||1)>.75&&(!xt||Ut[0]<xt.d)&&(xt={d:Ut[0],mx:Mt,mz:_t,nx:Bt,nz:te,l:Q,h:z,cx:J,cz:O,e:gt[1],tx:(j[0]-L[0])/Q,tz:(j[1]-L[1])/Q})}xt&&xt.d<22&&(xt.main=q[0]<24,K.push(xt))}}{let A=t.sp.shahali,[H,J]=bi(A);for(let O=0;O<A.length;O++){let it=A[O],E=A[(O+1)%A.length],z=Math.hypot(E[0]-it[0],E[1]-it[1]);if(z<7)continue;let $=(it[0]+E[0])/2,q=(it[1]+E[1])/2,st=(E[0]-it[0])/z,pt=(E[1]-it[1])/z,gt=-pt,xt=st;if(qt($+gt,q+xt)&&(gt=-gt,xt=-xt),qt($+gt*2,q+xt*2))continue;let et=Pt($,q,mt,60);et[1]&&K.push({d:et[0],mx:$,mz:q,nx:gt,nz:xt,l:z,h:8,cx:42,cz:28,e:et[1],tx:st,tz:pt,main:1,y0:3.2})}}let nt={gen:["\u099A\u09BE","\u09AB\u09BE\u09B0\u09CD\u09AE\u09C7\u09B8\u09BF","\u09AE\u09BF\u09B7\u09CD\u099F\u09BF","\u09AE\u09CB\u09AC\u09BE\u0987\u09B2","\u09AC\u09BF\u09B0\u09BF\u09AF\u09BC\u09BE\u09A8\u09BF","\u099C\u09C1\u09A4\u09BE","\u09AC\u0987\u0998\u09B0","\u09B8\u09C7\u09B2\u09C1\u09A8","\u09AB\u09C1\u099A\u0995\u09BE","\u0995\u09A8\u09AB\u09C7\u0995\u09B6\u09A8\u09BE\u09B0\u09BF","\u099F\u09C7\u0987\u09B2\u09BE\u09B0\u09CD\u09B8","\u099A\u09B6\u09AE\u09BE","\u0995\u09BE\u09AC\u09BE\u09AC","\u09AB\u099F\u09CB\u0995\u09AA\u09BF","\u09B9\u09CB\u099F\u09C7\u09B2","\u0998\u09A1\u09BC\u09BF","\u09AC\u09CD\u09AF\u09BE\u0982\u0995","\u0995\u09CB\u099A\u09BF\u0982","\u09A1\u09C7\u09A8\u09CD\u099F\u09BE\u09B2","\u0995\u09AE\u09CD\u09AA\u09BF\u0989\u099F\u09BE\u09B0","\u09AE\u09BE\u09AF\u09BC\u09C7\u09B0 \u09A6\u09CB\u09AF\u09BC\u09BE \u09B8\u09CD\u099F\u09CB\u09B0","\u09A8\u09BF\u0989 \u09AE\u09A6\u09BF\u09A8\u09BE \u09AB\u09BE\u09B0\u09CD\u09AE\u09C7\u09B8\u09BF","\u09AC\u09BF\u09B8\u09AE\u09BF\u09B2\u09CD\u09B2\u09BE\u09B9 \u09B9\u09CB\u099F\u09C7\u09B2","\u0986\u09B2\u09CD\u09B2\u09BE\u09B9\u09B0 \u09A6\u09BE\u09A8 \u09AD\u09CD\u09AF\u09BE\u09B0\u09BE\u0987\u099F\u09BF\u099C","\u09B0\u09B9\u09AE\u09BE\u09A8\u09BF\u09AF\u09BC\u09BE \u09AE\u09BF\u09B7\u09CD\u099F\u09BE\u09A8\u09CD\u09A8","\u09A2\u09BE\u0995\u09BE \u099F\u09C7\u09B2\u09BF\u0995\u09AE","\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09A8\u09BF\u0995\u09CD\u09B8","\u09A8\u09BF\u0989 \u09B8\u09CD\u099F\u09BE\u09B0 \u099F\u09C7\u0987\u09B2\u09BE\u09B0\u09CD\u09B8","\u099C\u09A8\u09A8\u09C0 \u09AE\u09C7\u09A1\u09BF\u0995\u09C7\u09B2 \u09B9\u09B2","\u09B8\u09A4\u09A4\u09BE \u099C\u09C7\u09A8\u09BE\u09B0\u09C7\u09B2 \u09B8\u09CD\u099F\u09CB\u09B0","\u09B9\u09BE\u099C\u09C0 \u09AC\u09BF\u09B0\u09BF\u09AF\u09BC\u09BE\u09A8\u09BF \u0998\u09B0","\u09AC\u09BE\u09AC\u09BE\u09B0 \u09A6\u09CB\u09AF\u09BC\u09BE \u09AB\u099F\u09CB\u0995\u09AA\u09BF","\u09B0\u09C2\u09AA\u09B8\u09C0 \u09AC\u09BF\u0989\u099F\u09BF \u09AA\u09BE\u09B0\u09CD\u09B2\u09BE\u09B0","\u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u099C\u09CB\u09A8","\u09B6\u09BE\u09AA\u09B2\u09BE \u0995\u09CD\u09B2\u09A5 \u09B8\u09CD\u099F\u09CB\u09B0","\u09B8\u09CB\u09A8\u09BE\u09B0 \u09AC\u09BE\u0982\u09B2\u09BE \u09B9\u09BE\u09B0\u09CD\u09A1\u0993\u09AF\u09BC\u09CD\u09AF\u09BE\u09B0","\u09A8\u09C2\u09B0 \u0985\u09AA\u099F\u09BF\u0995\u09CD\u09B8","\u09AE\u09A1\u09BE\u09B0\u09CD\u09A8 \u09B9\u09C7\u09AF\u09BC\u09BE\u09B0 \u0995\u09BE\u099F\u09BF\u0982","\u09A4\u09BE\u099C \u0997\u09CD\u09B2\u09BE\u09B8 \u09B9\u09BE\u0989\u09B8","\u0986\u09B2 \u0986\u09AE\u09BF\u09A8 \u099F\u09CD\u09B0\u09C7\u09A1\u09BE\u09B0\u09CD\u09B8","\u099C\u09AE\u099C\u09AE \u0995\u09BE\u09AC\u09BE\u09AC","\u09AE\u09BE \u099C\u09C1\u09AF\u09BC\u09C7\u09B2\u09BE\u09B0\u09CD\u09B8","\u09AC\u09BE\u0982\u09B2\u09BE \u09B8\u09CD\u09AF\u09BE\u09A8\u09BF\u099F\u09BE\u09B0\u09BF","\u09B8\u09CD\u09AE\u09BE\u09B0\u09CD\u099F \u09AE\u09CB\u09AC\u09BE\u0987\u09B2 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8","\u09B8\u09C1\u09B0\u09AE\u09BE \u09B2\u09BE\u0987\u09AC\u09CD\u09B0\u09C7\u09B0\u09BF","\u09A8\u09BF\u0989 \u09A2\u09BE\u0995\u09BE \u09AC\u09C7\u0995\u09BE\u09B0\u09BF","\u0995\u09BF\u09A1\u09B8 \u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09B2\u09CD\u09A1","\u0997\u09CD\u09B0\u09BE\u09AE\u09C0\u09A3 \u099A\u09C7\u0995","\u09A8\u09BE\u09B9\u09BE\u09B0 \u09AB\u09C1\u09A1 \u0995\u09B0\u09CD\u09A8\u09BE\u09B0","\u098F\u0995\u09CD\u09B8\u09AA\u09CD\u09B0\u09C7\u09B8 \u0995\u09C1\u09B0\u09BF\u09AF\u09BC\u09BE\u09B0","\u0986\u09A6\u09B0\u09CD\u09B6 \u0995\u09CD\u09B2\u09BF\u09A8\u09BF\u0995","\u09B8\u09BF\u099F\u09BF \u09AA\u09C7\u0987\u09A8\u09CD\u099F\u09B8","\u09B0\u0999\u09A7\u09A8\u09C1 \u0996\u09C7\u09B2\u09A8\u09BE \u0998\u09B0","\u09AB\u09CD\u09B0\u09C7\u09B6 \u099C\u09C1\u09B8 \u09AC\u09BE\u09B0","\u09AA\u09CD\u09B0\u09BF\u09A8\u09CD\u09B8 \u099F\u09BF \u09B8\u09CD\u099F\u09B2","\u09A8\u09BF\u0989 \u09AE\u09BE\u09B0\u09CD\u0995\u09C7\u099F \u09B6\u09C1"],sari:["\u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF","\u099C\u09BE\u09AE\u09A6\u09BE\u09A8\u09BF","\u0995\u09BE\u09A4\u09BE\u09A8","\u09B6\u09BE\u09A1\u09BC\u09BF \u0998\u09B0","\u09AC\u09BF\u09AF\u09BC\u09C7\u09B0 \u09AC\u09BE\u099C\u09BE\u09B0","\u09B8\u09BF\u09B2\u09CD\u0995","\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF \u0995\u09C1\u099F\u09BF\u09B0","\u09B0\u09BE\u099C\u0995\u09A8\u09CD\u09AF\u09BE \u09B6\u09BE\u09A1\u09BC\u09BF","\u09B2\u09BE\u09B2 \u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF","\u09AC\u09A7\u09C2 \u09B8\u09BE\u099C","\u09A4\u09BE\u0981\u09A4 \u09AC\u09BF\u09B2\u09BE\u09B8"],fur:["\u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0","\u09B8\u09CB\u09AB\u09BE","\u09A6\u09B0\u099C\u09BE","\u0996\u09BE\u099F","\u0986\u09B2\u09AE\u09BE\u09B0\u09BF","\u09A1\u09CB\u09B0","\u09A8\u09BF\u0989 \u09B9\u09BE\u09A4\u09BF\u09B2 \u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0","\u0995\u09BE\u09A0 \u0998\u09B0","\u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09AF\u09BC\u0995 \u09B8\u09CB\u09AB\u09BE"],fruit:["\u09AB\u09B2\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","\u0986\u09AE","\u0995\u09BE\u0981\u099A\u09BE\u09AC\u09BE\u099C\u09BE\u09B0"]};o.shops=[];let Et=[["#d8433a","#ffffff"],["#1c7a5c","#fff3c4"],["#2a6f9e","#ffffff"],["#f6cb4f","#7d2027"],["#8c2f4c","#ffe9ad"],["#fffdf4","#c4362f"],["#ef8a45","#ffffff"],["#2f3b68","#ffe2b0"],["#fffdf4","#1c7a5c"]],Nt=["#e2574c","#f2c54b","#5aa7a0","#7fb3cf","#f29a72","#9cc27a"],Yt=A=>ft.push(A),zt=A=>Math.atan2(A.nx,A.nz);for(let A of X){let H=null,J=27;for(let O of K){let it=Math.max(-O.l/2,Math.min(O.l/2,(A[0]-O.mx)*O.tx+(A[1]-O.mz)*O.tz)),E=Math.hypot(A[0]-O.mx-O.tx*it,A[1]-O.mz-O.tz*it)+(O.q?O.q.length*.7:0),z=Math.max(1,Math.floor(O.l/4.4))*Math.max(1,Math.min(4,Math.floor((O.h-1.5)/3.1)));E<J&&(!O.q||O.q.length<z)&&(J=E,H=O,H.u0=it)}H?(H.q=H.q||[]).push(A):o.lost=(o.lost||0)+1}K.forEach((A,H)=>{let J=zt(A);if(A.q){let O=Math.max(1,Math.floor(A.l/4.4)),it=Math.min(O,A.q.length),E=Math.min(8.4,A.l/it*.9);A.q.sort((z,$)=>(z[0]-$[0])*A.tx+(z[1]-$[1])*A.tz).forEach((z,$)=>{let q=Math.floor($/O),st=Math.min(O,A.q.length-q*O),pt=($%O+.5)/st*A.l-A.l/2,gt=A.mx+A.tx*pt,xt=A.mz+A.tz*pt,et=(A.y0||3.62)+q*3.1,L=Math.min(8.4,A.l/st*.9);Yt({t:z[3]||z[4],e:z[3]&&z[4]&&L>5?z[4]:"",x:gt,y:et,z:xt,w:L,h:L>5?1.5:1.2,r:J,c:Et[(z[0]*7+z[1]*13+9e4)%9],ctr:[A.cx,A.cz],k:1}),o.shops.push({kind:"s",x:gt+A.nx*.4,z:xt+A.nz*.4,y:et,q:z,h:Math.atan2(-A.nz,A.nx),r:L*.5,nx:A.nx,nz:A.nz})})}else if(A.l>4.5&&(n()<(A.main?.9:.5)||A.y0)){let O=(r[A.e.n]||[""])[0],it=/বেনারসি/.test(O)||A.mz<-330&&A.mx>20&&A.mx<220?"sari":A.mz>150&&Math.abs(A.mx-95)<90&&A.e.ty===0?"fur":/ফলপট্টি/.test(O)?"fruit":"gen",E=nt[it],z=(H*7+(n()*3|0))%E.length;Yt({t:E[z],x:A.mx,y:A.y0||3.62,z:A.mz,w:Math.min(A.l*.8,7),h:1.2,r:J,c:Et[z*5%9],ctr:[A.cx,A.cz],k:1})}if(A.main&&A.l>5&&n()<.5){let O=Math.min(A.l*.9,9),it=Nt[n()*6|0];U.at(A.cx,A.cz);let E=(st,pt,gt)=>[A.mx+A.tx*st+A.nx*pt,gt,A.mz+A.tz*st+A.nz*pt],z=A.tx*A.nz-A.tz*A.nx>0?1:-1,$=-O/2*z,q=O/2*z;U.quad(E($,1.5,2.42),E(q,1.5,2.42),E(q,.06,2.92),E($,.06,2.92),it),U.quad(E($,1.5,2.2),E(q,1.5,2.2),E(q,1.5,2.42),E($,1.5,2.42),it)}});{let A=new Map(Vt.map(H=>[H.c[0]+","+H.c[1],H]));for(let H of K){let J=A.get(H.cx+","+H.cz);J&&J.sign.push({nx:H.nx,nz:H.nz,rows:H.q?Math.ceil(H.q.length/Math.max(1,Math.floor(H.l/4.4))):1})}}{let A=(O,it,E)=>{let z=1e9;for(let $ of c)if(!($===E||$.jn&&!1))for(let q=0;q<$.P.length-1;q++){let st=$.P[q],pt=$.P[q+1],gt=$.w/2+2;Math.min(st[0],pt[0])-gt>O||Math.max(st[0],pt[0])+gt<O||Math.min(st[1],pt[1])-gt>it||Math.max(st[1],pt[1])+gt<it||(z=Math.min(z,Pu(O,it,st,pt)[0]-$.w/2))}return z},H=0,J=U.x.length;for(let O of c)if(S(O)&&!O.jn&&O.ty!==1)for(let it of[1,-1]){let E=ln(O.P,it*(O.w/2+.14));for(let z=0;z<E.length-1;z++){let[$,q]=E[z],[st,pt]=E[z+1],gt=Math.hypot(st-$,pt-q),xt=Math.max(1,Math.round(gt/3));if(gt<1)continue;let et=Math.atan2(-(pt-q),st-$);for(let L=0;L<xt;L++){let j=(L+.5)/xt,Q=$+(st-$)*j,Mt=q+(pt-q)*j;!b([Q-2,Mt-2])||!b([Q+2,Mt+2])||A(Q,Mt,O)<.35||Math.hypot(Q+4,Mt+16)<27||U.at(Q,Mt).box(Q,.1,Mt,gt/xt-.04,.24,.28,(H++>>1)%2?"#f4efe2":O.ty===0?"#e9b93f":"#d8d0c0",{r:et})}}}U.fine.push([J,U.x.length])}U.bev=.09;let ye=o.glass=new Ht;Au(U,t,Yt,a),o.st=Tu(U,t,Yt,ye),U.bev=0;{let A=U.build(),H=A.index.array,J=5,O=Array.from({length:(J*J+1)*2},()=>[]),it=new Uint8Array(H.length),E=U.p,z=U.ct;o.bmat=Sn({defs:{WIN:1}}),o.bcut=Sn({defs:{WIN:1,CUT:1}});let $=Vc();o.blocks=[];for(let[q,st]of U.fine)it.fill(1,q,st);for(let q=0;q<H.length;q+=3){let st=H[q],pt=J*J,gt=z[st*2]>9e3?E[st*3]:z[st*2],xt=z[st*2]>9e3?E[st*3+2]:z[st*2+1];z[st*2]<9e3,pt=Math.min(J-1,Math.max(0,Math.floor((gt+640)/1140*J)))+J*Math.min(J-1,Math.max(0,Math.floor((xt+570)/1070*J))),O[pt+(it[q]?J*J+1:0)].push(H[q],H[q+1],H[q+2])}for(let q of O){if(!q.length)continue;let st=O.indexOf(q)>J*J,pt=new cn;for(let L in A.attributes)pt.setAttribute(L,A.attributes[L]);pt.setIndex(new Be(new Uint32Array(q),1));let gt=new Zn,xt=new V;for(let L of q)gt.expandByPoint(xt.set(E[L*3],E[L*3+1],E[L*3+2]));gt.min.y=0,gt.max.y*=1.12,pt.boundingBox=gt,pt.boundingSphere=gt.getBoundingSphere(new si);let et=new _e(pt,o.bmat);et.castShadow=et.receiveShadow=!0,et.customDepthMaterial=$,et.userData.fine=st,et.userData.c=gt.getCenter(new V),i.add(et),o.blocks.push(et)}}o.tris=U.x.length/3;{let A=Sn({defs:{WIN:1,GLASS:1},double:!0,rough:.08});Object.assign(A,cs);let H=new _e(ye.build(),A);H.renderOrder=3,H.frustumCulled=!1,i.add(H)}{let A=document.createElement("canvas"),H=4096,J=e?2048:3072,O=e?42:52;A.width=J,A.height=H;let it=A.getContext("2d");it.fillStyle="#fff",it.fillRect(0,0,J,H);let E=0,z=0,$=0,q={},st=new Ht,pt=[];it.textAlign="center",it.textBaseline="middle",ft.sort((j,Q)=>(j.k||0)-(Q.k||0));for(let j of ft){let Q=j.bg||j.c[0],Mt=j.fg||j.c[1],_t=j.k?Math.max(2,Math.min(6,Math.round(j.w/j.h/2)*2)):Math.round(j.w/j.h*2)/2,Ut=j.t+Q+_t+(j.e||""),Bt=q[Ut];if(!Bt){let Se=j.k?O:e?90:118,He=Math.min(J-8,Math.round(Se*_t));if(E+He>J-2&&(E=0,z+=$+2,$=0),$=Math.max($,Se),z+Se>H-2){o.missed=(o.missed||0)+1;continue}else{it.save(),it.translate(E,z),it.fillStyle=Q,it.fillRect(0,0,He,Se),it.fillStyle=Mt;let Un=!!j.e,ge=Se*(Un?.52:.66);it.font=`700 ${ge}px ${ia}`;let Oe=it.measureText(j.t).width,Vn=He-Se*.3;Oe>Vn&&(ge*=Vn/Oe,it.font=`700 ${ge}px ${ia}`),it.fillText(j.t,He/2,Se*(Un?.38:.53)),Un&&(it.font=`600 ${Se*.22}px ${ia}`,it.fillText(j.e,He/2,Se*.78,He-Se*.3)),it.restore(),Bt=q[Ut]=[E/J,1-(z+Se)/H,(E+He)/J,1-z/H],E+=He+2}}st.at(...j.ctr);let te=Math.sin(j.r),re=Math.cos(j.r),se=re,pe=-te,ce=j.w/2,Me=j.h/2,tn=j.x+te*.22,Ye=j.z+re*.22,sn=[[0,0,1,5],[0,0,1,5],[0,0,1,5],[0,0,1,5]];st.quad([tn-se*ce,j.y-Me,Ye-pe*ce],[tn+se*ce,j.y-Me,Ye+pe*ce],[tn+se*ce,j.y+Me,Ye+pe*ce],[tn-se*ce,j.y+Me,Ye-pe*ce],"#ffffff",{w:sn}),pt.push(Bt[0],Bt[1],Bt[2],Bt[1],Bt[2],Bt[3],Bt[0],Bt[3])}let gt=new yi(A);gt.anisotropy=8,gt.generateMipmaps=!0;let xt=Sn({defs:{WIN:1}});xt.map=gt;let et=st.build();et.setAttribute("uv",new Be(new Float32Array(pt),2));let L=new _e(et,xt);L.frustumCulled=!1,L.receiveShadow=!0,i.add(L),o.signs=ft.length,o.atlasY=z}{let A=document.createElement("canvas");A.width=1024,A.height=2048;let H=A.getContext("2d");H.textAlign="center",H.textBaseline="middle";let J={},O=0,it=[],E=[],z=[],$={},q=c.filter(et=>et.n>=0&&!et.jn).map(et=>{let L=0;for(let j=1;j<et.P.length;j++)L+=Math.hypot(et.P[j][0]-et.P[j-1][0],et.P[j][1]-et.P[j-1][1]);return{e:et,L}}).sort((et,L)=>L.L-et.L);for(let{e:et,L}of q){let j=r[et.n];if(!j[0])continue;let Q=et.ty<=2,Mt=Q?6.4:3.6;if(O>40&&J[et.n]===void 0)continue;let _t=J[et.n];if(_t===void 0){_t=J[et.n]={i:O++,w:0},H.font=`600 34px ${ia}`;let ge=Math.min(1e3,H.measureText(j[0]).width+8);_t.w=ge,H.fillStyle="#ffffff",H.fillText(j[0],ge/2,_t.i*48+25,1e3)}let Ut=Mt*_t.w/48;if(L<Ut*1.05)continue;let Bt=et.P.length>2?et.P[et.P.length/2|0]:[(et.P[0][0]+et.P[1][0])/2,(et.P[0][1]+et.P[1][1])/2],te=et.P[0],re=et.P[1];for(let ge=0;ge<et.P.length-1;ge++)Math.hypot(et.P[ge+1][0]-et.P[ge][0],et.P[ge+1][1]-et.P[ge][1])>Math.hypot(re[0]-te[0],re[1]-te[1])&&(te=et.P[ge],re=et.P[ge+1]);let se=(te[0]+re[0])/2,pe=(te[1]+re[1])/2;if(($[et.n]||[]).some(ge=>Math.hypot(ge[0]-se,ge[1]-pe)<190))continue;($[et.n]=$[et.n]||[]).push([se,pe]);let ce=re[0]-te[0],Me=re[1]-te[1],tn=Math.hypot(ce,Me);ce/=tn,Me/=tn,(ce<0||Math.abs(ce)<.12&&Me>0)&&(ce=-ce,Me=-Me);let Ye=-Me,sn=ce,Se=it.length/3;for(let[ge,Oe]of[[-1,1],[1,1],[1,-1],[-1,-1]])it.push(se+ce*ge*Ut/2+Ye*Oe*Mt/2,.17,pe+Me*ge*Ut/2+sn*Oe*Mt/2);let He=1-(_t.i+1)*48/2048,Un=1-_t.i*48/2048;E.push(0,He,_t.w/1024,He,_t.w/1024,Un,0,Un),z.push(Se,Se+1,Se+2,Se,Se+2,Se+3)}let st=new cn;st.setAttribute("position",new Ge(it,3)),st.setAttribute("uv",new Ge(E,2)),st.setIndex(z);let pt=new yi(A);pt.anisotropy=8;let gt=o.roadText=new Ys({map:pt,side:Cn,...cs}),xt=new _e(st,gt);xt.renderOrder=-8,xt.frustumCulled=!1,i.add(xt)}let ie=[...Object.values(t.sp),t.ar.swim,...x.filter(A=>A[0]==="pool"||A[0]==="water"||A[0]==="pitch").map(A=>A[1]),[[-10,-240],[-80,-240],[-80,-55],[0,-55]],[[97,-82],[130,-44]]].map(A=>[Math.min(...A.map(H=>H[0])),Math.max(...A.map(H=>H[0])),Math.min(...A.map(H=>H[1])),Math.max(...A.map(H=>H[1]))]),D=(A,H,J)=>{if(Math.hypot(A+513,H-3)<118)return!1;for(let O of ie)if(A>O[0]-J&&A<O[1]+J&&H>O[2]-J&&H<O[3]+J)return!1;for(let O of o.blds)if(Math.abs(O[0]-A)<O[2]+J&&Math.abs(O[1]-H)<O[2]+J)return!1;return!0},T=[],ot=[],yt=[],vt=[],bt=[],It=["#86bb5b","#6da84f","#a5cc62","#5f9d57","#93bd6c"];for(let[A,H]of x)if(/park|grave|yard|play/.test(A)){let J=H.map(z=>z[0]),O=H.map(z=>z[1]),it=bi(H)[2],E=Math.min(26,it/(A==="park"?42:120)|0);for(let z=0;z<E;z++){let $=Math.min(...J)+n()*(Math.max(...J)-Math.min(...J)),q=Math.min(...O)+n()*(Math.max(...O)-Math.min(...O)),st=!1;for(let pt=0,gt=H.length-1;pt<H.length;gt=pt++)H[pt][1]>q!=H[gt][1]>q&&$<(H[gt][0]-H[pt][0])*(q-H[pt][1])/(H[gt][1]-H[pt][1])+H[pt][0]&&(st=!st);st&&!($>199&&$<243&&q>43&&q<105)&&T.push([$,q,.7+n()*.6])}}for(let A of c){let H=8+n()*10,J=ln(A.P,A.w/2+(S(A)?2.4:.5)),O=null;for(let it=0;it<J.length-1;it++){let[E,z]=J[it],[$,q]=J[it+1],st=Math.hypot($-E,q-z);for(;H<st;){let pt=H/st,gt=E+($-E)*pt,xt=z+(q-z)*pt;if(b([gt-2,xt-2])&&b([gt+2,xt+2])&&!A.jn){if(S(A))Math.hypot(gt+4,xt+16)<42||(n()<.5&&D(gt,xt,.4)&&!(xt>195&&xt<335&&gt>80&&gt<160)&&T.push([gt,xt,.62+n()*.4]),vt.push([gt,xt,Math.atan2(-(q-z),$-E)-Math.PI/2]));else if(A.ty<6&&A.w>3){let L=[gt,xt,Math.atan2(-(q-z),$-E)];yt.push(L),O&&Math.hypot(O[0]-gt,O[1]-xt)<42&&bt.push([O,L]),O=L}}H+=S(A)?30:32}H-=st}}for(let A=0;A<1500&&!e||A<900;A++){let H=h+n()*(f-h),J=u+n()*(p-u);D(H,J,1.4)&&Pt(H,J,c,8)[0]>1.6&&(n()<.22?ot:T).push([H,J,.7+n()*.55])}for(let A=0;A<26;A++){let H=A/26*6.283;T.push([-513+Math.cos(H)*131,3+Math.sin(H)*137,.75+n()*.3])}let At=(A,H,J,O)=>{let it=Dn(A,H.length,i,{defs:{INST:1,FOLD:1},cast:!0,...O});return H.forEach((E,z)=>{hn(it,z,E[0],.1,E[1],E[2]!==void 0&&O&&O.rot?E[2]:n()*6.28,O&&O.rot?1:E[2]||1);let $=new Zt(J?J[n()*J.length|0]:"#fff");it.geometry.attributes.iCol.setXYZ(z,$.r,$.g,$.b)}),it};o.trees_=At(yn.tree().build(1),T,It),sa(o.trees_,zr.tree(),190,1e9),At(yn.palm().build(1),ot,["#7fae55","#6b9d4c"]),o.polesM=At(yn.pole().build(1),yt,null,{rot:1});{let A=[];for(let[J,O]of bt){let it=Math.hypot(O[0]-J[0],O[1]-J[1]);for(let[E,z]of[[.75,7.32],[0,7.32],[-.75,7.32],[.5,6.5]]){let $=pt=>[pt[0]+Math.sin(pt[2])*E,pt[1]+Math.cos(pt[2])*E],q=$(J),st=$(O);for(let pt=0;pt<7;pt++)for(let gt of[pt/7,(pt+1)/7])A.push(q[0]+(st[0]-q[0])*gt,z-4*gt*(1-gt)*it*.028,q[1]+(st[1]-q[1])*gt)}}let H=new cn;H.setAttribute("position",new Ge(A,3)),o.wires=new Uo(H,new Er({color:"#2f2c3a",...cs,opacity:.5})),o.wires.frustumCulled=!1,o.wires.renderOrder=4,i.add(o.wires)}o.lampsM=At(yn.lamp().build(1),vt,null,{rot:1,cast:!1}),o.det=new na(i,Dn);for(let[A,H,J]of[["shahali",30,[[42,22,7],[52,40,6]]],["fire",17,[]],["abutaleb",15.6,[]],["abutaleb2",12.4,[]]]){let O=t.sp[A],[it,E,z]=bi(O);for(let $=0;$<(A==="shahali"?4:1);$++)Vt.push({P:O,c:[it,E],h:H,col:"#e8cfae",A:z,walls:[],sign:[],huts:J,land:1})}o.det.dress(o,Vt),o.dressed=Vt;{let A=Dn(yn.tank().build(1),Math.max(1,rt.length),i,{defs:{INST:1,TANK:1}});A.visible=!0,rt.forEach((H,J)=>hn(A,J,H[0],H[1],H[2],0,H[3])),o.tanks=A}{let A=wu,H={},J=o.stalls=[];for(let L in A)H[L]=[];let O=Object.keys(A),it=["#ef6a5a","#f6cb4f","#5aa7a0","#7fb3cf","#f29a72","#9cc27a","#e58fb0"],E=[...vt,...T],z=(L,j)=>E.some(Q=>Math.abs(Q[0]-L)<2&&Math.abs(Q[1]-j)<2)||J.some(Q=>Math.hypot(Q.x-L,Q.z-j)<3.3)||[[0,0],[1.3,0],[-1.3,0],[0,1.3],[0,-1.3]].some(Q=>qt(L+Q[0],j+Q[1])),$=t.metro,q=(L,j)=>j>-236&&j<-58&&L>-84&&L<4,st=(L,j,Q,Mt)=>{let _t={kind:"h",ty:L,x:j,z:Q,h:Mt,i:H[L].length,id:J.length,n:A[L]};return H[L].push(_t),J.push(_t),_t},pt=0,gt=["cloth","fruit","shoe","tea","cover","jhal","cloth","juice","bag","fuchka","watch","cloth","veg","kebab","toy","shoe","dab","fruit","rice","cover"];for(let L of c)if(!(L.jn||!S(L)||L.ty===1))for(let j of L.ow?[1]:[1,-1]){let Q=ln(L.P,j*(L.w/2+(L.ty===0?2.55:1.9))),Mt=3+n()*4;for(let _t=0;_t<Q.length-1;_t++){let[Ut,Bt]=Q[_t],[te,re]=Q[_t+1],se=Math.hypot(te-Ut,re-Bt);for(;Mt<se;){let pe=Mt/se,ce=Ut+(te-Ut)*pe,Me=Bt+(re-Bt)*pe,tn=Math.hypot(ce+4,Me+16),Ye=ce>100&&ce<190&&Me<-290,Se=ce>60&&Me>185&&Me<345||tn<45?0:tn<230?.8:Ye?.5:.28;n()<Se&&b([ce-3,Me-3])&&b([ce+3,Me+3])&&!q(ce,Me)&&!z(ce,Me)&&st(gt[pt++%20],ce,Me,Math.atan2(-(re-Bt),te-Ut)+(j>0?-Math.PI/2:Math.PI/2)),Mt+=4.4+n()*2.4}Mt-=se}}for(let[L,j]of[[-428,141],[30,-300],[-94,-300],[330,-372],[-300,262],[258,118],[440,-120],[-560,262],[-240,-350],[120,420],[-360,-470]]){let Q=Pt(L,j,c,60);if(!Q[1])continue;let Mt=Math.hypot(L-Q[2],j-Q[3])||1,_t=Q[1].w/2+(S(Q[1])?2.2:1.2),Ut=Q[2]+(L-Q[2])/Mt*_t,Bt=Q[3]+(j-Q[3])/Mt*_t;z(Ut,Bt)||st(["tea","fuchka","rice"][pt++%3],Ut,Bt,Math.atan2(-(Q[3]-Bt),Q[2]-Ut))}let xt=ln([[-399,121],[-382,110],[-330,77],[-292,58]],8.3);for(let L=0;L<9;L++){let j=L*6.2,Q=0;for(;Q<2&&j>Math.hypot(xt[Q+1][0]-xt[Q][0],xt[Q+1][1]-xt[Q][1]);)j-=Math.hypot(xt[Q+1][0]-xt[Q][0],xt[Q+1][1]-xt[Q][1]),Q++;let Mt=xt[Q+1][0]-xt[Q][0],_t=xt[Q+1][1]-xt[Q][1],Ut=Math.hypot(Mt,_t);st("book",xt[Q][0]+Mt/Ut*j,xt[Q][1]+_t/Ut*j,Math.atan2(-_t,Mt)-Math.PI/2)}o.near_=[];for(let L in H)if(H[L].length){let j=H[L],Q=(Ut,Bt)=>Dn(Ut.build(1),j.length,i,{defs:{INST:1,FOLD:1},cast:Bt}),Mt=Q(tl(L),!0),_t=Q(tl(L,1),!0);o.near_.push([j,Mt,_t])}let et=new Zt;o.focus=(L,j,Q)=>{for(let[Mt,_t,Ut]of o.near_){let Bt=0,te=0;for(let re of Mt){let se=Math.hypot(re.x-L,re.z-j)<Q,pe=se?_t:Ut,ce=se?Bt++:te++;hn(pe,ce,re.x,.15,re.z,re.h),et.set(it[re.id*5%7]),pe.geometry.attributes.iCol.setXYZ(ce,et.r,et.g,et.b)}for(let[re,se]of[[_t,Bt],[Ut,te]])re.count=se,re.instanceMatrix.needsUpdate=!0,re.geometry.attributes.iCol.needsUpdate=!0}},o.focus(0,0,0),o.stallM=o.near_.flatMap(L=>[L[1],L[2]])}return o.lamps=vt,o.flood=a.flood,o.trees=T,o.counts={b:t.b.length,trees:T.length+ot.length,stalls:o.stalls.length,shops:o.shops.length,lost:o.lost||0,lamps:vt.length},o}var Nu='"Hind Siliguri",sans-serif',Uu=(i,t)=>{let e=Math.sin(t.r),n=Math.cos(t.r),s=n,r=-e,o=t.w/2,a=t.h/2,c=[0,0,1,t.dim?0:5];i.quad([t.x-s*o,t.y-a,t.z-r*o],[t.x+s*o,t.y-a,t.z+r*o],[t.x+s*o,t.y+a,t.z+r*o],[t.x-s*o,t.y+a,t.z-r*o],"#ffffff",{w:[c,c,c,c]})},Ou=(i,t,e)=>{let n=new yi(e);n.anisotropy=8;let s=Sn({defs:{WIN:1,ROOM:1}});s.map=n;let r=i.build();r.setAttribute("uv",new Be(new Float32Array(t),2));let o=new _e(r,s);return o.frustumCulled=!1,o};function bn(i,t,e,n,s,r,o=700){i.font=`${o} ${r}px ${Nu}`;let a=i.measureText(t).width;a>s&&(i.font=`${o} ${r*s/a}px ${Nu}`),i.fillText(t,e,n)}function rr(i,t=1024,e=1024,n=90){let s=document.createElement("canvas");s.width=t,s.height=e;let r=s.getContext("2d");r.textAlign="center",r.textBaseline="middle";let o=new Ht,a=[],c={},l=0,h=0;for(let u of i){let f=Math.min(t-4,Math.round(n*u.w/u.h)),p=[u.t,u.e,u.bg,f].join(),v=c[p];if(!v){if(l+f>t-2&&(l=0,h+=n+2),h+n>e){console.warn("sign sheet full",u.t);continue}r.save(),r.beginPath(),r.rect(l,h,f,n),r.clip(),r.fillStyle=u.bg,r.fillRect(l,h,f,n),r.fillStyle=u.fg,u.draw?u.draw(r,l,h,f,n):(bn(r,u.t,l+f/2,h+n*(u.e?.38:.54),f-n*.3,n*(u.e?.5:.62)),u.e&&bn(r,u.e,l+f/2,h+n*.78,f-n*.3,n*.24,600)),r.restore(),v=c[p]=[l/t,1-(h+n)/e,(l+f)/t,1-h/e],l+=f+2}for(let g of u.both?[u.r,u.r+Math.PI]:[u.r]){let m=u.both?.06:0;Uu(o,{...u,r:g,x:u.x+Math.sin(g)*m,z:u.z+Math.cos(g)*m}),a.push(v[0],v[1],v[2],v[1],v[2],v[3],v[0],v[3])}}return Ou(o,a,s)}var ki=class{constructor(t,e,n){let s=this.c=document.createElement("canvas");s.width=t,s.height=e,this.g=s.getContext("2d"),this.g.textBaseline="middle";let r=new Ht,o=[];for(let a of n)Uu(r,a),o.push(0,0,1,0,1,1,0,1);this.mesh=Ou(r,o,s),this.k=""}set(t,e){t!==this.k&&(this.k=t,this.g.save(),e(this.g,this.c.width,this.c.height),this.g.restore(),this.mesh.material.map.needsUpdate=!0)}};var ra=[-640,-570,500,500],P1="\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF",Nn=i=>String(i).replace(/\d/g,t=>P1[t]),Qn=i=>i[Math.random()*i.length|0],ae=Math.random,L1=[[[-155,-570],"\u09AA\u09B2\u09CD\u09B2\u09AC\u09C0","Pallabi"],[[205,500],"\u09AB\u09BE\u09B0\u09CD\u09AE\u0997\u09C7\u099F","Farmgate"],[[-640,290],"\u0997\u09BE\u09AC\u09A4\u09B2\u09C0","Gabtoli"],[[500,55],"\u0995\u099A\u09C1\u0995\u09CD\u09B7\u09C7\u09A4","Kachukhet"]],oa=class{constructor(t,e,n,s){this.T=e,this.lite=s;let r=e.edges,o=this.DE=[],a=this.out={};r.forEach((P,Y)=>{let X=W=>{let rt=W?P.P.slice().reverse():P.P,ut=[0];for(let K=1;K<rt.length;K++)ut.push(ut[K-1]+Math.hypot(rt[K][0]-rt[K-1][0],rt[K][1]-rt[K-1][1]));let ft={i:o.length,e:P,u:Y,a:W?P.b:P.a,b:W?P.a:P.b,P:rt,L:ut,len:ut[ut.length-1],ty:P.ty,w:P.w,ow:P.ow,n:P.n,jn:P.jn,big:P.big,v:[]};o.push(ft),(a[ft.a]=a[ft.a]||[]).push(ft)};X(!1),P.ow||X(!0)});let c=P=>Math.min(P[0]-ra[0],ra[2]-P[0],P[1]-ra[1],ra[3]-P[1])<1;this.ent=o.filter(P=>c(P.P[0])&&P.big&&P.len>6),this.exi=o.filter(P=>c(P.P[P.P.length-1])&&P.big);let l=P=>Y=>{let X=Y?P.P[P.P.length-1]:P.P[0],W=null,rt=90;for(let ut of L1){let ft=Math.hypot(ut[0][0]-X[0],ut[0][1]-X[1]);ft<rt&&P.ty===0&&(rt=ft,W=ut)}return W};this.arm=(P,Y)=>l(P)(Y),this.entMain=this.ent.filter(P=>P.ty===0),this.exiMain=this.exi.filter(P=>P.ty===0);let h=[-4,-16];for(let P of o)if(!P.jn&&(a[P.b]||[]).some(Y=>Y.jn)){let Y=P.P[0],X=Math.atan2(Y[1]-h[1],Y[0]-h[0]);P.sig=P.ty===0?Math.round((X+Math.PI)/(Math.PI/2))%4:-1}let u=s?{bus:9,car:24,micro:5,cng:17,rick:34,auto:12,truck:3,moto:14,amb:1}:{bus:16,car:42,micro:8,cng:30,rick:46,auto:14,truck:4,moto:22,amb:2};this.V=[],this.meshes={},this.S=1.14;let f=document.createElement("canvas");f.width=2048,f.height=1824,this.pc=f;let p=f.getContext("2d"),v=0,g={car:["#f4f2ea","#d9dadb","#c3392f","#51606e","#f4f2ea","#8c97a1","#2e3b57","#e9e4d2"],micro:["#f4f2ea","#cfd4d6","#e9e4d2"],cng:["#3f9f5a","#4bab62","#379052"],rick:["#e25d8a","#3f7fae","#e5b92f","#3f9f7f","#d8574e","#8a5fb0","#e07a2e"],auto:["#3f7fae","#d8574e","#e5b92f","#3f9f7f"],bus:["#c4504a","#3f7fae","#4f9a6b","#e0a43f","#7f6fae","#d9d4c4"],truck:["#e0a43f","#c4504a","#3f7fae"],moto:["#2e3b57","#c4362f","#26202a","#3f7fae"],amb:["#fbfaf5"]};for(let P in u){let Y=u[P],X=this.meshes[P]=Dn(yn[P]().build(1),Y,t,{defs:{INST:1,CLIPR:1},dyn:1});sa(X,zr[P](),330,1e9);for(let W=0;W<Y;W++){let rt=Qn(g[P]),ut=new Zt(rt);X.geometry.attributes.iCol.setXYZ(W,ut.r,ut.g,ut.b);let ft={kind:"v",k:P,m:X,i:W,col:rt,id:this.V.length,vmax:li[P][3]/3.6*(.86+ae()*.24),v:0,trip:0,x:0,z:0,h:0,L:li[P][4]*1.12,scale:li[P][6]*this.S};ft.pax=P==="bus"?14+(ae()*34|0):P==="rick"?2:P==="amb"?3:P==="truck"?2:1+(ae()*li[P][5]|0),ft.pi=v++,this.plate(p,ft),this.spawn(ft,!0),this.V.push(ft)}}this.plates(t,f);let m=this.np=s?140:300;this.P=[];let d=["person","person","woman","student"],y={person:0,woman:0,student:0},x=[];for(let P=0;P<m;P++){let Y=P%9===8?"student":P%2?"woman":"person";x.push(Y),y[Y]++}this.pm={};let _={person:["#6f8fb8","#c96f4a","#e8e2d2","#87a95f","#4d5f86","#b7604f","#d9b14a","#f4f0e6","#74747f"],woman:["#d8607e","#7b4c98","#2f8a7c","#e07a2e","#3a3646","#c5283d","#4f7fae","#d9a441","#95b36a"],student:["#c4362f","#3f7fae","#e5b92f","#8a5fb0"]};for(let P in y)this.pm[P]=Dn(yn[P]().build(1),y[P],t,{defs:{INST:1,SWING:1,CLIPR:1},dyn:1}),sa(this.pm[P],zr[P](),190,900);let b={person:0,woman:0,student:0},M=this.walk=o.filter(P=>P.big&&!P.jn&&P.len>14&&P.ty!==1),w=M.map(P=>P.len*(P.ty===0?5:P.ty===2?3:P.n>=0?1.2:.6)),k=0;this.wc=w.map(P=>k+=P),this.ws=k;let S=[["\u099A\u09BE \u0996\u09C7\u09A4\u09C7 \u09AF\u09BE\u099A\u09CD\u099B\u09C7\u09A8","off for a cup of tea"],["\u0985\u09AB\u09BF\u09B8\u09C7\u09B0 \u09AA\u09A5\u09C7","on the way to the office"],["\u09AC\u09BE\u099C\u09BE\u09B0 \u0995\u09B0\u09C7 \u09AB\u09BF\u09B0\u099B\u09C7\u09A8","coming home from the bazaar"],["\u09AE\u09C7\u099F\u09CD\u09B0\u09CB \u09A7\u09B0\u09AC\u09C7\u09A8","catching the metro"],["\u09AB\u09C1\u099A\u0995\u09BE\u09B0 \u0996\u09CB\u0981\u099C\u09C7","looking for fuchka"],["\u09AC\u09A8\u09CD\u09A7\u09C1\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE","waiting for a friend"],["\u0996\u09C7\u09B2\u09BE \u09A6\u09C7\u0996\u09A4\u09C7 \u09AF\u09BE\u099A\u09CD\u099B\u09C7\u09A8","going to the match"],["\u09B6\u09BE\u09A1\u09BC\u09BF \u09A6\u09C7\u0996\u09A4\u09C7 \u098F\u09B8\u09C7\u099B\u09C7\u09A8","here to look at saris"],["\u09AB\u09CB\u09A8\u09C7 \u0995\u09A5\u09BE \u09AC\u09B2\u099B\u09C7\u09A8","on the phone"],["\u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0\u09C7\u09B0 \u09A6\u09BE\u09AE \u0995\u09B0\u099B\u09C7\u09A8","bargaining over a sofa"]];x.forEach((P,Y)=>{let X=this.pm[P],W=b[P]++,rt=new Zt(Qn(_[P]));X.geometry.attributes.iCol.setXYZ(W,rt.r,rt.g,rt.b);let ut={kind:"p",k:P,m:X,i:W,sp:.85+ae()*.55,scale:P==="student"?1.25:1.3,act:P==="student"?["\u09B8\u09CD\u0995\u09C1\u09B2 \u09A5\u09C7\u0995\u09C7 \u09AB\u09BF\u09B0\u099B\u09C7","walking home from school"]:Qn(S),id:Y,trip:0};if(Y%5===0){let ft=Qn(e.stalls),K=1.35+ae()*.5,mt=(ae()-.5)*1.8;ut.still=1,ut.x=ft.x+Math.cos(ft.h)*K+Math.sin(ft.h)*mt,ut.z=ft.z-Math.sin(ft.h)*K+Math.cos(ft.h)*mt,ut.h=ft.h+Math.PI,ut.act=[ft.n[0]+", \u09A6\u09B0\u09A6\u09BE\u09AE \u099A\u09B2\u099B\u09C7","bargaining at the "+ft.n[1].toLowerCase()]}else if(Y%11===0){let ft=e.st,K=(ae()-.5)*124,mt=(ae()<.5?1:-1)*(5.6+ae()*3.6);ut.still=2,ut.y=12.9,ut.scale=1.02;{let Tt=Math.abs(K);Tt>3.5&&Tt<18&&(mt=Math.sign(mt)*(5.6+ae()*.9))}ut.x=ft.cx+K*Math.cos(ft.r)+mt*Math.sin(ft.r),ut.z=ft.cz-K*Math.sin(ft.r)+mt*Math.cos(ft.r),ut.h=ft.r+(mt>0?1.57:-1.57),ut.act=["\u099F\u09CD\u09B0\u09C7\u09A8\u09C7\u09B0 \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE\u09AF\u09BC","waiting for the train"]}else this.stroll(ut);this.P.push(ut)});let R=[["\u09B2\u09BE\u09B2\u09C1","Lalu","#c98a52"],["\u0995\u09BE\u09B2\u09C1","Kalu","#4a4452"],["\u09AD\u09C1\u09B2\u09C1","Bhulu","#d9b98c"],["\u099F\u09BE\u0987\u0997\u09BE\u09B0","Tiger","#b8713a"],["\u09AC\u09BE\u0998\u09BE","Bagha","#a86a3c"],["\u09AE\u09BF\u09A0\u09C1","Mithu","#efe3cc"],["\u099F\u09AE\u09BF","Tommy","#8c6a4f"],["\u099D\u09A8\u09CD\u099F\u09C1","Jhontu","#6e5a52"],["\u09AA\u09C1\u099F\u09BF","Puti","#f4ecdc"]],F=[[-20,-58],[150,-372],[104,262],[-150,24],[-405,128],[30,-320],[-110,-300],[240,126],[12,262]],G=[["\u0998\u09C1\u09AE\u09BE\u099A\u09CD\u099B\u09C7","fast asleep"],["\u09B9\u09C7\u0981\u099F\u09C7 \u09AC\u09C7\u09A1\u09BC\u09BE\u099A\u09CD\u099B\u09C7","out for a stroll"],["\u0995\u09BF\u099B\u09C1 \u098F\u0995\u099F\u09BE \u09B6\u09C1\u0981\u0995\u099B\u09C7","sniffing at something"]];this.dm=Dn(yn.dog().build(1),9,t,{defs:{INST:1,SWING:1,CLIPR:1},dyn:1}),this.dogs=R.map((P,Y)=>{let X=new Zt(P[2]);this.dm.geometry.attributes.iCol.setXYZ(Y,X.r,X.g,X.b);let W={kind:"d",m:this.dm,i:Y,n:P,home:F[Y],sp:1.1,scale:1.55,acts:G,st:0,tm:0,trip:0,id:Y};return this.stroll(W,F[Y]),W});let B=n.metro,U=[0];for(let P=1;P<B.length;P++)U.push(U[P-1]+Math.hypot(B[P][0]-B[P-1][0],B[P][1]-B[P-1][1]));this.ml=U[U.length-1],this.mP=B,this.mL=U;let Z=0;{let P=e.st,Y=1e9;for(let X=0;X<this.ml;X+=1){let W=this.rail(X,0),rt=Math.hypot(W[0]-P.cx,W[1]-P.cz);rt<Y&&(Y=rt,Z=X)}}this.stop=Z,this.cm=Dn(yn.coach().build(1),12,t,{defs:{INST:1,CLIPR:1},dyn:1,cast:!1}),this.nm=Dn(yn.nose().build(1),4,t,{defs:{INST:1,CLIPR:1},dyn:1}),this.trains=[0,1].map(P=>({kind:"t",i:P,dir:P?-1:1,s:0,v:0,trip:0,t:P?34:4,st:"wait",pax:600+(ae()*900|0),id:P})),this.trains.forEach(P=>{P.s=P.dir>0?-70:this.ml+70}),this.sky(t),this.time=0,this.glow(t,e),this.fuel=this.V.length}plate(t,e){let n=e.pi%10*204,s=(e.pi/10|0)*96,r=li[e.k],o=()=>10+(ae()*89|0),a=()=>1e3+(ae()*8999|0),c,l,h="#fdfcf6",u="#1c1a26";if(r[2]){let f=Qn(r[2]),p=e.k==="bus"||e.k==="cng"||e.k==="truck";c="\u09A2\u09BE\u0995\u09BE \u09AE\u09C7\u099F\u09CD\u09B0\u09CB-"+f,l=Nn(o())+"-"+Nn(a()),p&&(h="#17734c",u="#fffef4")}else c=e.k==="rick"?"\u09B0\u09BF\u0995\u09B6\u09BE \xB7 \u09A2\u09BE\u0995\u09BE":"\u0985\u099F\u09CB \xB7 \u09AE\u09BF\u09B0\u09AA\u09C1\u09B0",l=Nn(1e4+(ae()*89999|0)),h="#f2c54b",u="#7d2027";e.plate=[c,l,h,u],t.fillStyle=h,t.fillRect(n,s,202,94),t.strokeStyle=u,t.lineWidth=3,t.strokeRect(n+5,s+5,192,84),t.fillStyle=u,t.textAlign="center",t.textBaseline="middle",t.font='700 29px "Hind Siliguri",sans-serif',t.fillText(c,n+101,s+30,184),t.font='700 42px "Hind Siliguri",sans-serif',t.fillText(l,n+101,s+66,184)}plates(t,e){let n=this.V.length*2,s=new ri(.96,.455),r=new Float32Array(n*4);this.V.forEach((l,h)=>{let u=l.pi%10*204/2048,f=1-((l.pi/10|0)*96+94)/1824;for(let p of[0,1])r.set([u,f,202/2048,94/1824],(h*2+p)*4)}),s.setAttribute("iU",new oi(r,4));let o=new yi(e);o.anisotropy=4;let a=new De({uniforms:{t:{value:o},uN:we.uN,uRect:we.uRect},vertexShader:"attribute vec4 iU;varying vec2 v;varying vec3 w;void main(){v=iU.xy+uv*iU.zw;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"uniform sampler2D t;uniform float uN;uniform vec4 uRect;varying vec2 v;varying vec3 w;void main(){if(w.x<uRect.x||w.x>uRect.z||w.z<uRect.y||w.z>uRect.w)discard;vec3 c=texture2D(t,v).rgb;gl_FragColor=vec4(c*mix(1.,.72,uN),.93);}"});this.plm=new Oi(s,a,n),this.plm.frustumCulled=!1,this.plm.instanceMatrix.setUsage(as),t.add(this.plm);let c={car:[2.12,.5],micro:[2.33,.5],cng:[1.35,.42],rick:[1.27,.62],auto:[1.33,.5],bus:[4.88,.62],truck:[3.42,.8],moto:[.95,.5],amb:[2.5,.55]};this.V.forEach(l=>{l.po=c[l.k]})}glow(t,e){let n=(s,r,o,a)=>{let c=new ri(1,1);c.rotateX(-Math.PI/2);let l=o?fu:cs,h=new De({uniforms:{c:{value:new Zt(r)},a:{value:1},uRect:we.uRect,uG:we.uGrow},vertexShader:"varying vec2 v;varying vec3 w;void main(){v=uv*2.-1.;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"uniform vec3 c;uniform float a;uniform vec4 uRect;varying vec2 v;varying vec3 w;void main(){if(w.x<uRect.x||w.x>uRect.z||w.z<uRect.y||w.z>uRect.w)discard;float d=1.-smoothstep("+(o?"0.,1.":".55,1.")+",length(v));gl_FragColor=vec4(c,d*a);}",...l,depthTest:!0}),u=new Oi(c,h,s);return u.frustumCulled=!1,u.renderOrder=a,t.add(u),u};this.nV=this.V.length,this.sh=n(this.nV+this.P.length+9+this.air.length,"#4b4668",0,5),this.sh.material.uniforms.a.value=.34,this.sh.instanceMatrix.setUsage(as),this.head=n(this.nV,"#ffdf9a",1,6),this.head.instanceMatrix.setUsage(as),this.pool=n(e.lamps.length,"#ffc76b",1,6);{let s=e.walls.filter(r=>r.main||r.q);this.spill=n(s.length,"#ffb861",1,6),s.forEach((r,o)=>this.mat(this.spill,o,r.mx+r.nx*2.4,r.mz+r.nz*2.4,Math.atan2(-r.tz,r.tx),r.l*1.35,9,.23))}e.lamps.forEach((s,r)=>hn(this.pool,r,s[0]+Math.cos(s[2])*1.8,.22,s[1]-Math.sin(s[2])*1.8,0,17))}rail(t,e){let n=this.mP,s=this.mL,r=0;for(;r<s.length-2&&t>s[r+1];)r++;let o=(t-s[r])/(s[r+1]-s[r]),a=(n[r+1][0]-n[r][0])/(s[r+1]-s[r]),c=(n[r+1][1]-n[r][1])/(s[r+1]-s[r]);return[n[r][0]+(n[r+1][0]-n[r][0])*o+c*e,n[r][1]+(n[r+1][1]-n[r][1])*o-a*e,Math.atan2(-c,a)]}coach(t,e){let n=this.rail(t-7,e),s=this.rail(t+7,e);return[(n[0]+s[0])/2,(n[1]+s[1])/2,Math.atan2(-(s[1]-n[1]),s[0]-n[0])]}eta(t){let e=this.trains[t>0?0:1];if(e.st==="dwell")return 0;let n=Math.abs(this.stop-(e.dir>0?-70:this.ml+70))/14.5+6;return e.st==="wait"?e.t+n:e.done?(e.dir>0?this.ml-e.s:e.s)/17+28+n:Math.abs(this.stop-e.s)/14.5+4}stroll(t,e){let n;if(e){n=null;let r=1e9;for(let o of this.walk){let a=o.P[o.P.length>>1],c=Math.hypot(a[0]-e[0],a[1]-e[1]);c<r&&(r=c,n=o)}}else{let r=ae()*this.ws,o=0;for(;this.wc[o]<r;)o++;n=this.walk[o]}t.d=n,t.s=ae()*n.len,t.dir=ae()<.5?1:-1,t.side=n.ow||ae()<.5?1:-1,t.off=n.w/2+(n.ty===0?.35+ae()*.85:n.ty===2?.8+ae()*1.4:-.3-ae()*.5);let s=this.at(n,t.s,t.off*t.side);t.x=s[0],t.z=s[1],t.h=s[2],t.tm=3+ae()*20,t.go=1}at(t,e,n){let s=t.L,r=t.P,o=0;for(;o<s.length-2&&e>s[o+1];)o++;let a=s[o+1]-s[o]||1,c=(e-s[o])/a,l=(r[o+1][0]-r[o][0])/a,h=(r[o+1][1]-r[o][1])/a;return[r[o][0]+(r[o+1][0]-r[o][0])*c+h*n,r[o][1]+(r[o+1][1]-r[o][1])*c-l*n,Math.atan2(-h,l)]}route(t,e,n,s){let r=new Map,o=new Map,a=[[0,t]];r.set(t,0);let c=u=>u.len/[9,7,7,5,3.6,3,3][u.ty]*(1+u.i*37%10*.02);for(;a.length;){let u=0;for(let v=1;v<a.length;v++)a[v][0]<a[u][0]&&(u=v);let[f,p]=a.splice(u,1)[0];if(p===e)break;if(!(f>r.get(p)))for(let v of this.out[p.b]||[]){if(v.u===p.u&&this.out[p.b].length>1||v.ty>n)continue;let g=f+c(v);g<(r.get(v)??1e9)&&(r.set(v,g),o.set(v,p),a.push([g,v]))}}if(!r.has(e))return null;let l=[e],h=e;for(;h!==t;)h=o.get(h),l.push(h);return l.reverse()}spawn(t,e){let n=t.k==="bus"||t.k==="truck",s=n||t.k==="micro"||t.k==="amb"||t.k==="car"&&t.i%3||t.k==="moto"&&t.i%2||t.k==="cng"&&t.i%2,r=n?3:5,o=null;for(let c=0;c<14&&!o;c++)if(s){let l=Qn(this.entMain.length?this.entMain:this.ent),h=Qn(this.exiMain);if(Math.hypot(l.P[0][0]-h.P[h.P.length-1][0],l.P[0][1]-h.P[h.P.length-1][1])<60)continue;o=this.route(l,h,r),o&&(t.from=this.arm(l,0),t.to=this.arm(h,1),t.thru=1)}else{let l=this.pool0=this.pool0||this.DE.filter(f=>f.big&&!f.jn&&f.ty!==6&&f.ty!==1),h=t.d&&!e?t.d:Qn(l),u=Qn(l);if(h===u)continue;o=this.route(h,u,r),o&&o.length<3&&(o=null),o&&(t.from=t.to=null,t.thru=0,t.dst=u.n)}if(o||(o=[Qn(this.entMain)],t.thru=1),t.r=o,t.ri=0,t.d=o[0],t.lane=n||t.k==="rick"?0:ae(),e){let c=0;for(let h of o)c+=h.len;let l=ae()*c*.9;for(;t.ri<o.length-1&&l>t.d.len;)l-=t.d.len,t.d=o[++t.ri];t.s=Math.min(l,t.d.len-.1)}else t.thru&&(t.s=0);let a=this.at(t.d,t.s,this.lo(t,t.d));(e||t.thru)&&(t.x=a[0],t.z=a[1],t.h=a[2]),t.v=t.vmax*.5}lo(t,e){let n=e.w;if(e.ow){let s=Math.max(1,Math.floor(n/3)),r=Math.min(s-1,Math.floor(t.lane*s));return s===1?0:n/2-n*(r+.5)/s}return n>8?n/2-(t.lane<.55?1.7:Math.min(4.6,n/2-1.6)):n*.24}green(t){return t<0||Math.floor(this.time/17)%2===t%2}step(t){this.time+=t;let e=this.V;for(let s of this.DE)s.v.length&&(s.v.length=0);for(let s of e)s.d.v.push(s);for(let s of e){let r=s.d,o=60,a=this.lo(s,r);for(let x of r.v)if(x!==s&&x.s>s.s-.01&&(x.s>s.s||x.id<s.id)&&Math.abs(this.lo(x,r)-a)<1.7){let _=x.s-s.s-(x.L+s.L)/2;_<o&&(o=_)}let c=s.r[s.ri+1],l=r.len-s.s;if(c&&l<34){let x=this.lo(s,c);for(let _ of c.v)if(_!==s&&_.s<30&&Math.abs(this.lo(_,c)-x)<1.9){let b=l+_.s-(_.L+s.L)/2;b<o&&b>-2&&(o=b)}}let h=!1;if(s.ghost>0&&(s.ghost-=t,o=14),c&&c.jn&&!r.jn&&r.sig!==void 0&&!this.green(r.sig)){h=l<90;let x=l-9-s.L/2;x>-3&&x<o&&(o=x)}let u=s.vmax*[1,.8,.8,.7,.52,.4,.4][r.ty];if(r.jn&&(u=Math.min(u,6)),c&&l<12){let x=r.P,_=c.P,b=Math.atan2(x[x.length-1][1]-x[x.length-2][1],x[x.length-1][0]-x[x.length-2][0]),M=Math.atan2(_[1][1]-_[0][1],_[1][0]-_[0][0]),w=Math.abs(b-M);w>Math.PI&&(w=2*Math.PI-w),w>.5&&(u=Math.min(u,3.4))}u=Math.min(u,Math.max(0,(o-1.1)*.85)),s.v+=Math.max(-7*t,Math.min(2.4*t,u-s.v)),s.v<.02&&(s.v=0),s.v===0?(s.wait=(s.wait||0)+t,s.wait>(r.big&&l<120&&r.sig!==void 0?40:14)&&!h&&(s.ghost=3.5,s.wait=0)):s.wait=0;let f=s.v*t;for(s.s+=f,s.trip+=f;s.s>=s.d.len;)if(s.ri<s.r.length-1)s.s-=s.d.len,s.d=s.r[++s.ri];else{s.thru&&(s.gone=1),s.s=Math.min(s.s,s.d.len);let x=s.d;this.spawn(s,!1),s.thru||(s.d=s.r[0],s.s=s.d===x?s.d.len:0,s.d===x&&s.r.length>1&&(s.ri=1,s.d=s.r[1],s.s=0));break}let p=this.at(s.d,s.s,this.lo(s,s.d));s.gone&&(s.x=p[0],s.z=p[1],s.h=p[2],s.gone=0,s.left=this.time);let v=1-Math.exp(-t*5.5),g=s.x,m=s.z;s.x+=(p[0]-s.x)*v,s.z+=(p[1]-s.z)*v;let d=s.x-g,y=s.z-m;if(Math.hypot(d,y)>.004){let _=(s.v>.6?Math.atan2(-y,d):p[2])-s.h;_=Math.atan2(Math.sin(_),Math.cos(_)),s.h+=_*(1-Math.exp(-t*6))}}for(let s of this.P)s.still||(s.tm-=t,s.tm<0&&(s.go=s.go&&ae()<.3?0:1,s.tm=s.go?6+ae()*24:2+ae()*5),s.go&&this.stepWalk(s,t));for(let s of this.dogs)s.tm-=t,s.tm<0&&(s.st=ae()<.3?0:ae()<.75?1:2,s.tm=s.st===1?7+ae()*9:5+ae()*9),s.st===1&&this.stepWalk(s,t);this.fly(t);let n=this.trains;for(let s of n){if(s.t-=t,s.st==="wait")s.t<=0&&(s.st="run",s.s=s.dir>0?-118/2-12:this.ml+118/2+12,s.v=15,s.done=0,s.pax=600+(ae()*1200|0),s.trip=0);else if(s.st==="run"){let a=(this.stop-s.s)*s.dir,c=17;!s.done&&a>-1&&(c=Math.min(17,Math.sqrt(Math.max(0,2*.95*a)))),s.v+=Math.max(-1.3*t,Math.min(1*t,c-s.v)),!s.done&&a<.35&&(s.v=0,s.st="dwell",s.t=13,s.done=1),s.s+=s.v*t*s.dir,s.trip+=s.v*t,(s.dir>0&&s.s>this.ml+118/2+8||s.dir<0&&s.s<-118/2-8)&&(s.st="wait",s.t=s.ride?.5:22+ae()*8)}else s.t<=0&&(s.st="run");let o=this.rail(Math.max(0,Math.min(this.ml,s.s)),0);s.x=o[0],s.z=o[1],s.y=xs+1.6,s.h=o[2]+(s.dir<0?Math.PI:0)}}stepWalk(t,e){let n=t.d;if(t.s+=t.sp*e*t.dir,t.trip+=t.sp*e,t.s>n.len||t.s<0){let u=t.dir>0?n.b:n.a,f=this.DE.filter(v=>(v.a===u||v.b===u)&&v!==n&&v.u!==n.u&&v.big&&!v.jn&&v.ty!==1&&v.ty!==0==(n.ty!==0)),p=t.home&&Math.hypot(t.x-t.home[0],t.z-t.home[1])>90;if(f.length&&ae()<.8&&!p){let v=Qn(f);t.d=v,t.dir=v.a===u?1:-1,t.s=t.dir>0?0:v.len,t.side=v.ow?1:t.side,t.off=v.w/2+(v.ty===0?.9+ae()*2.2:v.ty===2?1+ae():-.3-ae()*.5)}else t.dir*=-1,t.s=Math.max(0,Math.min(n.len,t.s))}let s=this.at(t.d,Math.max(0,Math.min(t.d.len,t.s)),t.off*t.side),r=1-Math.exp(-e*3),o=s[0]-t.x,a=s[1]-t.z,c=Math.min(1,2.6*t.sp*e/(Math.hypot(o,a)*r+1e-6));t.x+=o*r*c,t.z+=a*r*c;let h=s[2]+(t.dir<0?Math.PI:0)-t.h;h=Math.atan2(Math.sin(h),Math.cos(h)),t.h+=h*(1-Math.exp(-e*5))}sync(t,e=0){let s=0;for(let c of this.V){hn(c.m,c.i,c.x,.16,c.z,c.h,c.scale);let l=Math.cos(c.h),h=Math.sin(c.h),u=c.po,f=c.scale;hn(this.plm,c.id*2,c.x+l*(u[0]+.03)*f,.16+u[1]*f,c.z-h*(u[0]+.03)*f,c.h+Math.PI/2,1),hn(this.plm,c.id*2+1,c.x-l*(u[0]+.03)*f,.16+u[1]*f,c.z+h*(u[0]+.03)*f,c.h-Math.PI/2,1);let p=c.k==="bus"||c.k==="truck"?3.3:c.k==="moto"?1:2.2;this.mat(this.sh,s++,c.x,c.z,c.h,c.L*1.14,p),t>.02&&this.mat(this.head,c.id,c.x+l*(c.L*.5+3.6),c.z-h*(c.L*.5+3.6),c.h,c.k==="rick"?.01:9,4.2,.2)}for(let c of this.P)hn(c.m,c.i,c.x,c.y||.16,c.z,c.h,c.scale),c.m.geometry.attributes.iMv.array[c.i]=c.still||!c.go?0:1,c.y?this.mat(this.sh,s++,0,0,0,.001,.001):this.mat(this.sh,s++,c.x,c.z,0,.95,.95);for(let c of this.dogs)hn(c.m,c.i,c.x,.16,c.z,c.h,c.scale,c.st===0?c.scale*.62:c.scale),c.m.geometry.attributes.iMv.array[c.i]=c.st===1?1:0,this.mat(this.sh,s++,c.x,c.z,c.h,1.5,.8);let r=0,o=0,a=this.hide||[-1,-1];for(let c of this.trains){let l=c.st!=="wait",h=c.dir>0?2.1:-2.1;for(let u=0;u<6;u++){let f=c.s+(u-2.5)*19.8,p=u===0||u===5,v=u===0?-1:1;if(l&&r!==a[0]){let g=this.coach(f,h);hn(this.cm,r,g[0],xs,g[1],g[2],1)}else hn(this.cm,r,0,-99,0,0,.001);if(p){if(l&&o!==a[1]){let g=this.coach(f,h);hn(this.nm,o,g[0]+Math.cos(g[2])*v*10.2,xs,g[1]-Math.sin(g[2])*v*10.2,g[2]+(v<0?Math.PI:0),1)}else hn(this.nm,o,0,-99,0,0,.001);o++}r++}}for(let c of this.air){let l=c.g;if(l.visible=c.st==="fly",l.visible){l.position.set(c.x,c.y,c.z),l.rotation.set(0,0,0),l.rotateY(c.h),l.rotateZ(c.pit),l.rotateX(c.bank),l.scale.setScalar(c.sc);for(let h of c.rot)h.rotateY(c.spin);for(let h of c.rot2)h.rotateZ(c.spin);this.mat(this.sh,s++,c.x+c.y*.2,c.z-c.y*.2,c.h,c.ty==="heli"?12:44,c.ty==="heli"?7:30)}else this.mat(this.sh,s++,0,0,0,.001,.001)}for(let c in this.meshes)this.meshes[c].instanceMatrix.needsUpdate=!0;for(let c in this.pm)this.pm[c].instanceMatrix.needsUpdate=!0,this.pm[c].geometry.attributes.iMv.needsUpdate=!0;this.dm.instanceMatrix.needsUpdate=!0,this.dm.geometry.attributes.iMv.needsUpdate=!0,this.cm.instanceMatrix.needsUpdate=this.nm.instanceMatrix.needsUpdate=this.plm.instanceMatrix.needsUpdate=this.sh.instanceMatrix.needsUpdate=!0,this.head.visible=this.pool.visible=this.spill.visible=t>.02,this.spill.material.uniforms.a.value=t*.5,this.head.material.uniforms.a.value=t*.5,this.pool.material.uniforms.a.value=t*(.34+e*.4),t>.02&&(this.head.instanceMatrix.needsUpdate=!0),this.sh.material.uniforms.a.value=.34*(1-t*.5)}mat(t,e,n,s,r,o,a,c=.19){let l=t.instanceMatrix.array,h=e*16,u=Math.cos(r),f=Math.sin(r);l[h]=u*o,l[h+1]=0,l[h+2]=-f*o,l[h+3]=0,l[h+4]=0,l[h+5]=1,l[h+6]=0,l[h+7]=0,l[h+8]=f*a,l[h+9]=0,l[h+10]=u*a,l[h+11]=0,l[h+12]=n,l[h+13]=c,l[h+14]=s,l[h+15]=1}sky(t){let e=[{ty:"heli",reg:"S2-KAK",col:"#ef6a5a",op:["\u0995\u09BE\u0995 \u09B9\u09C7\u09B2\u09BF \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8","Kaak Heli Service"],job:["\u099F\u09CD\u09B0\u09BE\u09AB\u09BF\u0995 \u09A6\u09C7\u0996\u099B\u09C7","watching the traffic"],crew:[["\u09AA\u09BE\u0987\u09B2\u099F","Pilot","\u0995\u09CD\u09AF\u09BE\u09AA\u09CD\u099F\u09C7\u09A8 \u0986\u09B0\u09BF\u09AB \u09B9\u09BE\u09B8\u09A8\u09BE\u09A4","Capt. Arif Hasnat","KH-\u09E7\u09E6\u09E7"],["\u09B8\u09B9-\u09AA\u09BE\u0987\u09B2\u099F","Co-pilot","\u09A8\u09BE\u09AC\u09BF\u09B2\u09BE \u09B0\u09B9\u09BF\u09AE","Nabila Rahim","KH-\u09E7\u09E7\u09EA"]],t:9},{ty:"heli",reg:"S2-CIL",col:"#5b9bc4",op:["\u099A\u09BF\u09B2 \u098F\u09AD\u09BF\u09AF\u09BC\u09C7\u09B6\u09A8","Cheel Aviation"],job:["\u0986\u0995\u09BE\u09B6 \u09A5\u09C7\u0995\u09C7 \u099B\u09AC\u09BF \u09A4\u09C1\u09B2\u099B\u09C7","filming from the air"],crew:[["\u09AA\u09BE\u0987\u09B2\u099F","Pilot","\u0995\u09CD\u09AF\u09BE\u09AA\u09CD\u099F\u09C7\u09A8 \u09A4\u09BE\u09A8\u09BF\u09AF\u09BC\u09BE \u09B8\u09B0\u0995\u09BE\u09B0","Capt. Tania Sarkar","CA-\u09E6\u09ED"],["\u0995\u09CD\u09AF\u09BE\u09AE\u09C7\u09B0\u09BE","Camera","\u09B0\u09BE\u0995\u09BF\u09AC \u09AE\u09CB\u09B2\u09CD\u09B2\u09BE","Rakib Molla","CA-\u09E8\u09E9"]],t:58},{ty:"plane",reg:"S2-DOS",col:"#1c7a5c",op:["\u098F\u09AF\u09BC\u09BE\u09B0 \u09A6\u09B6 \u09A8\u09AE\u09CD\u09AC\u09B0","Air Dosh Number"],job:["\u09AB\u09CD\u09B2\u09BE\u0987\u099F \u09A1\u09BF\u098F\u09A8 \u09E7\u09E6, \u09A8\u09BE\u09AE\u09BE\u09B0 \u09AA\u09A5\u09C7","flight DN 10, on its way down"],crew:[["\u0995\u09CD\u09AF\u09BE\u09AA\u09CD\u099F\u09C7\u09A8","Captain","\u0987\u09AE\u09B0\u09BE\u09A8 \u09B6\u09BF\u0995\u09A6\u09BE\u09B0","Imran Shikder","DN-\u09E6\u09E6\u09E7"],["\u09AB\u09BE\u09B0\u09CD\u09B8\u09CD\u099F \u0985\u09AB\u09BF\u09B8\u09BE\u09B0","First officer","\u09B8\u09BE\u09A6\u09BF\u09AF\u09BC\u09BE \u099C\u09BE\u09B9\u09BE\u09A8","Sadia Jahan","DN-\u09E6\u09E7\u09EE"],["\u0995\u09C7\u09AC\u09BF\u09A8 \u0995\u09CD\u09B0\u09C1","Cabin crew","\u09B0\u09C1\u09AE\u09BF \u09B9\u0995","Rumi Haque","DN-\u09E7\u09E6\u09EB"],["\u0995\u09C7\u09AC\u09BF\u09A8 \u0995\u09CD\u09B0\u09C1","Cabin crew","\u09AA\u09B2\u09BE\u09B6 \u09A6\u09A4\u09CD\u09A4","Palash Datta","DN-\u09E7\u09E7\u09E6"]],t:26}];this.air=e.map((n,s)=>{let r=n.g=new Pn,o=Sn({defs:{WIN:1}}),a=(l,h)=>{let u=new _e(Su[l](n.col).build(),o);return u.frustumCulled=!1,h.add(u),u};if(a(n.ty,r),n.rot=[],n.rot2=[],n.ty==="heli"){let l=new Pn;l.position.set(.2,3.15,0),a("rotor",l),r.add(l),n.rot.push(l);let h=new Pn;h.position.set(-6.4,2.5,.3),a("tail",h),r.add(h),n.rot2.push(h)}let c=n.ty==="heli"?[-3.6,1.93,.27,2.6,.5]:[6.5,2.75,1.97,7.5,1.2];return r.add(rr([1,-1].map(l=>({t:n.ty==="heli"?n.reg:"\u098F\u09AF\u09BC\u09BE\u09B0 \u09A6\u09B6 \u09A8\u09AE\u09CD\u09AC\u09B0",x:c[0],y:c[1],z:c[2]*l,w:c[3],h:c[4],r:l>0?0:Math.PI,bg:n.ty==="heli"?n.col:"#ffffff",fg:n.ty==="heli"?"#ffffff":n.col})).concat(n.ty==="heli"?[]:[1,-1].map(l=>({t:n.reg,x:-12.5,y:2.75,z:1.75*l,w:4.2,h:.8,r:l>0?0:Math.PI,bg:"#ffffff",fg:"#26262e"}))),512,256,80)),r.visible=!1,t.add(r),Object.assign(n,{kind:"a",id:s,st:"wait",sc:n.ty==="heli"?1.7:1.35,spd:n.ty==="heli"?30:74,x:0,y:200,z:0,h:0,pit:0,bank:0,trip:0,spin:0,pax:n.ty==="plane"?132:2})})}launch(t){let e=ae()*6.283,n=(c,l,h)=>new V(c,l,h),s=[-60,-30],r;if(t.ty==="plane"){let c=2.36+(ae()-.5)*.5,l=(ae()-.5)*420,h=[Math.cos(c),Math.sin(c)],u=[-h[1],h[0]],f=(p,v,g=0)=>n(s[0]+h[0]*p+u[0]*(l+g),v,s[1]+h[1]*p+u[1]*(l+g));r=[f(-2300,420),f(-900,330,30),f(300,270,30),f(1300,220),f(2400,170,-60)]}else{let c=[[-4,-16],[-513,3],[120,-330],[-20,210]][ae()*4|0],l=84+ae()*40,h=58+ae()*40;r=[n(s[0]+Math.cos(e)*1250,l+60,s[1]+Math.sin(e)*1250),n(s[0]+Math.cos(e)*620,l+20,s[1]+Math.sin(e)*620)];let u=e+.7;for(let p=0;p<=7;p++){let v=u+p*.785;r.push(n(c[0]+Math.cos(v)*h,l,c[1]+Math.sin(v)*h))}let f=u+7*.785+.5;r.push(n(s[0]+Math.cos(f)*700,l+25,s[1]+Math.sin(f)*700),n(s[0]+Math.cos(f)*1350,l+80,s[1]+Math.sin(f)*1350))}t.path=new Oo(r,!1,"centripetal"),t.path.arcLengthDivisions=300,t.len=t.path.getLength(),t.s=0,t.trip=0,t.st="fly",t.v=t.spd,t.bank=t.pit=0;let o=t.path.getPointAt(0),a=t.path.getTangentAt(0);t.x=o.x,t.y=o.y,t.z=o.z,t.h=Math.atan2(-a.z,a.x)}fly(t){for(let e of this.air){if(e.st==="wait"){e.t-=t,e.t<=0&&this.launch(e);continue}if(e.s+=e.v*t,e.trip+=e.v*t,e.spin=t*24,e.s>=e.len){e.st="wait",e.t=e.ty==="heli"?40+ae()*50:55+ae()*60;continue}let n=e.s/e.len,s=e.path.getPointAt(n),r=e.path.getTangentAt(n);e.x=s.x,e.y=s.y,e.z=s.z;let a=Math.atan2(-r.z,r.x)-e.h;a=Math.atan2(Math.sin(a),Math.cos(a));let c=a/Math.max(t,.001);e.h+=a;let l=1-Math.exp(-t*1.6);e.bank+=(Math.max(-.42,Math.min(.42,-c*(e.ty==="heli"?.55:2.2)))-e.bank)*l,e.pit+=((e.ty==="heli"?-.1:r.y*.6+.03)-e.pit)*l,e.y+=e.ty==="heli"?Math.sin(this.time*1.1+e.id)*.8:0}}nextTrain(){let t=1e9,e=1;for(let n of this.trains){let s=n.st==="wait"?n.t+46:n.done?n.st==="dwell"?0:1e9:Math.max(1,Math.abs(this.stop-n.s)/14+6);s<t&&(t=s,e=n.dir)}return[t,e]}};var Ae=.84,aa=3.1,sl=[-7.2,-2.4,2.4,7.2],I1="#a9e650",ca="#f8f7fb",Si="#c3c9d0",_s="#17614a",zu=V,kr=["#ef6a5a","#5b9bc4","#f6cb4f","#69b08d","#e58fb0","#f29a56","#8f7fc0","#fffdf4","#3f6f9c","#7d2742"],or=[["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0","Uttara North"],["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0","Uttara Center"],["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u09A6\u0995\u09CD\u09B7\u09BF\u09A3","Uttara South"],["\u09AA\u09B2\u09CD\u09B2\u09AC\u09C0","Pallabi"],["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E7","Mirpur 11"],["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6","Mirpur 10"],["\u0995\u09BE\u099C\u09C0\u09AA\u09BE\u09A1\u09BC\u09BE","Kazipara"],["\u09B6\u09C7\u0993\u09A1\u09BC\u09BE\u09AA\u09BE\u09A1\u09BC\u09BE","Shewrapara"],["\u0986\u0997\u09BE\u09B0\u0997\u09BE\u0981\u0993","Agargaon"],["\u09AC\u09BF\u099C\u09AF\u09BC \u09B8\u09B0\u09A3\u09BF","Bijoy Sarani"],["\u09AB\u09BE\u09B0\u09CD\u09AE\u0997\u09C7\u099F","Farmgate"],["\u0995\u09BE\u09B0\u0993\u09AF\u09BC\u09BE\u09A8 \u09AC\u09BE\u099C\u09BE\u09B0","Karwan Bazar"],["\u09B6\u09BE\u09B9\u09AC\u09BE\u0997","Shahbagh"],["\u09A2\u09BE\u0995\u09BE \u09AC\u09BF\u09B6\u09CD\u09AC\u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC","Dhaka University"],["\u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6 \u09B8\u099A\u09BF\u09AC\u09BE\u09B2\u09AF\u09BC","Bangladesh Secretariat"],["\u09AE\u09A4\u09BF\u099D\u09BF\u09B2","Motijheel"]],D1=["#8a5a3c","#a5714b","#74492f","#b98358"],la=(i,t,e,n,s,r={})=>{let o=r.skin||D1[Math.abs(Math.round(t*7+n*13))%4];if(r.sit){let h=r.sit;if(r.lady)i.cyl(t,e+.06,n+h*.36,.24,.2,.42,8,s),i.box(t,e+.42,n+h*.2,.36,.16,.46,s);else for(let u of[.1,-.1])i.box(t+u,e,n+h*.42,.13,.46,.14,"#4d5570"),i.box(t+u,e+.42,n+h*.2,.15,.15,.5,"#4d5570");i.cyl(t,e+.46,n,.22,.14,.58,8,s),i.blob(t,e+1.2,n,.145,.16,.145,o,0,1),r.lady?i.blob(t,e+1.23,n-h*.035,.165,.175,.165,r.scarf||s,0,1):i.blob(t,e+1.28,n-h*.02,.155,.11,.155,"#26202a",0,1);return}r.lady?i.cyl(t,e,n,.28,.14,1.3,9,s):(i.cyl(t,e,n,.17,.16,.78,8,"#4d5570"),i.cyl(t,e+.72,n,.23,.13,.62,8,s)),i.blob(t,e+1.47,n,.145,.16,.145,o,0,1);let a=r.h||0,c=-Math.cos(a)*.035,l=Math.sin(a)*.035;r.lady?i.blob(t+c,e+1.5,n+l,.168,.18,.168,r.scarf||"#f6f0e6",0,1):i.blob(t+c,e+1.55,n+l,.155,.115,.155,"#26202a",0,1)},N1=(i,t,e,n)=>{let s=(o,a,c)=>[t+c,e+Math.cos(o)*a,n+Math.sin(o)*a];for(let o=0;o<9;o++){let a=o/9*6.2832,c=(o+1)/9*6.2832;i.quad(s(a,.055,.008),s(c,.055,.008),s(c,.082,.008),s(a,.082,.008),"#ffffff",{id:.37}),i.quad(s(c,.055,-.008),s(a,.055,-.008),s(a,.082,-.008),s(c,.082,-.008),"#ffffff",{id:.37})}},ua=i=>{let t=new _e(i.build(),Sn({defs:{WIN:1,ROOM:1}}));return t.frustumCulled=!1,t};function U1(){let i=new Ht,t=[[-9.55,-7.9],[-6.5,-3.1],[-1.7,1.7],[3.1,6.5],[7.9,9.55]];i.box(0,Ae-.06,0,19.2,.06,2.7,"#d9d6e2"),i.box(0,aa,0,19.2,.06,2.8,"#fbfafd",{bot:1});for(let e of[1,-1]){for(let[n,s]of t){let r=(n+s)/2,o=s-n;i.box(r,Ae,e*1.38,o,.92,.08,ca),i.box(r,2.56,e*1.38,o,.56,.08,ca);for(let a of[n+.06,s-.06])i.box(a,1.74,e*1.38,.12,.84,.08,"#eceaf2");if(o>3){i.box(r,Ae,e*1.18,o-.1,.38,.32,"#e2dfea");for(let a=0;a<7;a++){let c=r-1.41+a*.47;i.box(c,Ae+.38,e*1.08,.45,.07,.5,I1),i.box(c,Ae+.45,e*1.31,.45,.46,.07,"#94da3e")}for(let a of[n,s])i.box(a,Ae+.32,e*1.08,.04,.78,.52,"#fdfcff"),i.cyl(a,Ae,e*.82,.022,.022,aa-Ae,7,Si)}}for(let n of sl){for(let s of[-.35,.35]){i.box(n+s,Ae,e*1.39,.69,.92,.05,"#eceaf2");for(let r of[-.31,.31])i.box(n+s+r,Ae+.92,e*1.39,.07,.84,.05,"#eceaf2")}i.box(n,2.6,e*1.37,1.38,.52,.1,"#fdfcff"),i.box(n,Ae,e*1.13,1.36,.012,.1,"#f6cb4f")}i.cyl(-9.2,2.62,e*.62,.02,.02,18.4,6,Si,{axis:"x"});for(let n=-8.9;n<9;n+=.52)i.box(n,2.4,e*.62,.02,.22,.03,"#efeaf6"),N1(i,n,2.33,e*.62);i.box(0,3.04,e*.5,18.8,.06,.13,"#fffef0",{win:5});for(let n of[1,-1])i.box(n*9.58,Ae,e*.96,.08,aa-Ae,.82,ca)}for(let e of[-4.8,0,4.8])i.cyl(e,Ae,0,.022,.022,aa-Ae,7,Si),i.box(e+1.2,3.05,0,1.5,.05,.4,"#e2dfea");for(let e of[1,-1])i.box(e*9.58,Ae,0,.06,1,1.1,"#eceaf2"),i.box(e*9.58,Ae+1,0,.05,.85,1.1,"#bcd9e4"),i.box(e*9.58,Ae+1.85,0,.08,.42,1.1,ca);return ua(i)}function O1(i){let t=new Ht,e=ds(700+i*31),n=()=>i===1||e()<.42,s=()=>kr[e()*kr.length|0],r=()=>["#f6f0e6","#e58fb0","#7fb3cf","#3a3646","#f6cb4f"][e()*5|0];for(let o of[-4.8,0,4.8])for(let a of[1,-1])for(let c=0;c<7;c++)e()<(o===0?.2:.62)&&la(t,o-1.41+c*.47,Ae,a*1.08,s(),{sit:-a,lady:n(),scarf:r()});for(let o=0;o<7;o++){let a=[-8.4,-6.9,-5.4,3.3,5.2,6.8,8.3][o]+e()*.5;e()<.75&&la(t,a,Ae,(e()<.5?1:-1)*(.42+e()*.2),s(),{lady:n(),scarf:r(),h:e()*6})}return ua(t)}function z1(){let i=new Ht,t="#5a6377",e="#eef0f3";i.box(9.6,Ae-.06,0,3.1,.06,2.75,"#8d93a3"),i.box(9.6,2.98,0,3.1,.06,2.8,"#f3f4f7",{bot:1}),i.box(8.05,Ae,0,.08,2.2,2.75,e);for(let n of[1,-1]){i.box(9.6,Ae,n*1.38,3.1,1,.08,e),i.box(9.6,2.66,n*1.38,3.1,.34,.08,e);for(let s of[8.2,9.55])i.box(s,1.8,n*1.38,.16,.9,.08,e);i.box(11,1.55,n*1.3,.14,1.45,.16,"#dfe3e8")}i.box(11.05,Ae,0,.1,.78,2.75,e),i.box(11.02,2.74,0,.14,.26,2.75,"#dfe3e8"),i.box(10.55,Ae,0,.95,.66,2.55,t,{top:"#707a90"}),i.box(10.78,1.5,0,.42,.16,2.5,"#4b5263",{top:"#667087"});for(let n of[-.5,.28])i.box(10.5,1.5,n,.08,.38,.66,"#2f3543");i.box(10.25,1.5,.92,.3,.05,.26,"#3b4252"),i.box(10.27,1.55,.92,.05,.17,.05,Si),i.box(10.27,1.71,.92,.09,.09,.17,"#d8433a");for(let n=0;n<6;n++)i.cyl(10.22+n%2*.11,1.5,-1.12+(n/2|0)*.12,.032,.032,.03,8,["#69b08d","#f6cb4f","#ef6a5a"][n%3]);return i.box(10.2,1.5,-.1,.16,.03,.5,"#3b4252"),ua(i)}var ha=class{constructor(t,e,n,s,r,o){Object.assign(this,{scene:t,T:e,sim:n,D:s,cam:r,api:o,on:null,yaw:0,pitch:0,yv:0,pv:0,p:new zu,keys:{},mv:0,veil:0,blink:0,tm:0}),this.car=new Pn,this.car.visible=!1,t.add(this.car),this.m4=new be,this.buildStation()}buildStation(){let t=this.T.st,e=t.L/2-2,n=new Ht,s=[],r=Math.cos(t.r),o=Math.sin(t.r);this.H=e,this.w=(y,x)=>[t.cx+y*r+x*o,t.cz-y*o+x*r],this.l=(y,x)=>(y-=t.cx,x-=t.cz,[y*r-x*o,y*o+x*r]);let a=y=>{let x=this.w(y.x,y.z);s.push({...y,x:x[0],z:x[1],r:t.r+y.r})},c={bg:_s,fg:"#ffffff"},l={bg:"#fffdf4",fg:"#2b2940"};n.xf(t.cx,0,t.cz,t.r);for(let y of[1,-1]){for(let _=0;_<10;_++){let b=-7.6+_*1.7;if(n.box(y*24,7.4,b,1.7,1.02,.3,"#eef0f2",{top:"#cfd6da"}),n.box(y*24.6,7.4+1.02,b,.28,.06,.2,_%2?"#69d08d":"#ef6a5a",{win:5}),_<9)for(let M of[.32,-.32])n.box(y*24,7.4+.35,b+.85+M*1.25,.05,.55,.42,"#ef8a7a")}for(let _ of[10,-10])n.box(y*24,7.4,_,.08,1.1,3.6,"#dcebee"),n.box(y*24,7.4+1.1,_,.12,.07,3.6,Si);for(let _=0;_<4;_++){let b=y*(34+_*2.5);n.box(b,7.4,-11.3,1.7,2.1,.7,"#c3c9ce"),n.box(b,7.4+1.05,-10.93,1.5,.1,.16,"#9aa3aa"),n.box(b-.25,7.4+1.22,-10.94,.62,.44,.04,"#d9f1fb",{win:5}),n.box(b+.42,7.4+1.2,-10.94,.3,.3,.04,"#2f3543"),n.box(b,7.4+.55,-10.94,1.3,.3,.04,_s),a({t:"\u099F\u09BF\u0995\u09C7\u099F \u09AC\u09BF\u0995\u09CD\u09B0\u09AF\u09BC \u09AE\u09C7\u09B6\u09BF\u09A8",e:"Ticket Vending Machine",x:b,y:7.4+1.9,z:-10.92,w:1.64,h:.34,r:0,...c})}n.box(y*38,7.4,10.6,9,1.05,2,"#f7f5ee",{top:"#e2dfea"}),n.box(y*38,7.4+2.3,10.4,9.4,.6,2.5,_s);for(let _=-2;_<=2;_++)n.box(y*38+_*2.2,7.4+1.05,9.7,.1,1.25,.1,Si);for(let _ of[-1.5,.5])la(n,y*38+_*2.2,7.4,11,"#69b08d",{lady:_<0,scarf:"#fffdf4"});a({t:"\u099F\u09BF\u0995\u09C7\u099F \u0995\u09BE\u0989\u09A8\u09CD\u099F\u09BE\u09B0",e:"Ticket Office",x:y*38,y:7.4+2.6,z:9.13,w:6,h:.52,r:Math.PI,...c}),a({t:"\u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE\u09C7 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE\u09B0 \u09AA\u09A5",e:"To the platforms",x:y*25.2,y:10,z:0,w:5.4,h:.8,r:y*Math.PI/2,...c}),a({t:"\u09AC\u09C7\u09B0 \u09B9\u0993\u09AF\u09BC\u09BE\u09B0 \u09AA\u09A5",e:"Way out",x:y*22.8,y:10,z:0,w:4.2,h:.8,r:-y*Math.PI/2,bg:"#f6cb4f",fg:"#2b2940"});for(let _ of[1,-1]){let M=ve[1]-ve[0];for(let k=0;k<22;k++){let S=y*(ve[1]-(k+.5)*M/22),R=(k+1)*5.5/22;n.box(S,7.4+R-.3,_*8.7,M/22+.02,.3,.95,"#f3f1ea",{bot:1}),n.box(S,7.4+R-.3,_*7.7,M/22+.02,.3,.95,k%2?"#8b93a5":"#7b8397",{bot:1})}for(let k of[7.22,8.2,9.18]){let S=(F,G)=>[y*F,G,_*k],R=[S(ve[1],7.5),S(ve[0],13),S(ve[0],13.9),S(ve[1],8.4)];n.quad(R[0],R[1],R[2],R[3],"#dcebee",{id:.4}),n.quad(R[1],R[0],R[3],R[2],"#dcebee",{id:.4})}n.box(y*(ve[0]+ve[1])/2,12.9,_*7.12,M,1.05,.07,"#dcebee"),n.box(y*(ve[0]+ve[1])/2,12.9,_*9.28,M,1.05,.07,"#dcebee"),n.box(y*(ve[1]+.05),12.9,_*8.2,.07,1.05,2.2,"#dcebee");let w=_<0?["\u09AE\u09A4\u09BF\u099D\u09BF\u09B2 \u0985\u09AD\u09BF\u09AE\u09C1\u0996\u09C0","Towards Motijheel"]:["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0 \u0985\u09AD\u09BF\u09AE\u09C1\u0996\u09C0","Towards Uttara North"];a({t:w[0],e:w[1],x:y*17.4,y:10.1,z:_*8.2,w:3.6,h:.7,r:y*Math.PI/2,...l})}n.box(y*58,7.4,-11.2,4,2.6,1.4,"#ef8a45",{top:"#fffdf4"}),n.box(y*58,7.4+.95,-10.45,3.6,1.1,.06,"#dcebee");for(let _=0;_<8;_++)n.box(y*58-1.5+_*.42,7.4+1.05,-10.7,.26,.3+_%3*.1,.2,kr[_]);a({t:"\u099A\u09BE \u0993 \u09A8\u09BE\u09B8\u09CD\u09A4\u09BE",e:"Tea and snacks",x:y*58,y:7.4+2.3,z:-10.4,w:3.4,h:.5,r:0,bg:"#fffdf4",fg:"#c4362f"})}for(let y=-73.7;y<75;y+=13.4)for(let x of[5.9,-5.9])n.cyl(y,7.4,x,.42,.42,4.1,12,"#f7f5ee",{cap:!1});for(let y=-72;y<74;y+=8)for(let x of[3.2,-3.2,10.4,-10.4])n.box(y,Math.abs(x)<4?10.3:11.4,x,4.6,.07,.22,"#fffef0",{win:5,bot:1});a({t:"line",x:0,y:9.1,z:-11.75,w:26,h:2,r:0,bg:"#fffdf4",fg:_s,draw:(y,x,_,b,M)=>{y.fillStyle=_s,y.textAlign="left",bn(y,"\u098F\u09AE\u0986\u09B0\u099F\u09BF \u09B2\u09BE\u0987\u09A8 \u09EC",x+20,_+M*.16,400,M*.2),y.textAlign="center",y.fillRect(x+50,_+M*.52,b-100,M*.05),or.forEach((w,k)=>{let S=x+50+k*(b-100)/15;y.fillStyle=k===5?"#d8433a":"#fff",y.strokeStyle=_s,y.lineWidth=4,y.beginPath(),y.arc(S,_+M*.545,k===5?11:7,0,7),y.fill(),y.stroke(),y.fillStyle=k===5?"#d8433a":"#2b2940",bn(y,w[0],S,_+M*(k%2?.82:.36),b/9,k===5?21:16)})}});let h=new Set;for(let y=0;y<6;y++)for(let x of sl)h.add(+((y-2.5)*19.8+x).toFixed(2));let u=[...h].sort((y,x)=>y-x);for(let y of[1,-1]){let x=-64,_=(b,M)=>{M-b<.3||(n.box((b+M)/2,12.9,y*4.62,M-b,.55,.14,"#eef0f2"),n.box((b+M)/2,13.45,y*4.62,M-b,.85,.06,"#d9ecf3"),n.box((b+M)/2,14.3,y*4.62,M-b,.08,.14,Si))};for(let b of u)_(x,b-.95),n.box(b,12.9,y*4.6,1.8,1.3,.06,"#f7fafb"),n.box(b,13.45,y*4.6,1.5,.55,.09,"#c9e4ee"),n.box(b,12.91,y*5.5,1.8,.03,.44,"#69b08d"),x=b+.95;_(x,64);for(let b of[-52,-38,-26,26,38,52]){n.box(b,13.3,y*9.9,2.6,.09,.5,"#5aa7a0"),n.box(b,13.4,y*10.12,2.6,.5,.07,"#5aa7a0");for(let M of[1,-1])n.box(b+M,12.9,y*9.9,.1,.4,.4,Si);la(n,b+.6,12.9,y*9.95,kr[Math.abs(b)%9],{sit:-y,lady:b<0,scarf:"#f6f0e6"})}for(let b of[-60,-31,31,60])a({t:"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6",e:"Mirpur 10",x:b,y:15.6,z:y*7.4,w:4.6,h:.95,r:Math.PI/2,both:1,...c}),n.box(b,16.1,y*7.4,.08,2.6,.08,Si);for(let b of[-68,68])a({t:y<0?"\u09AE\u09A4\u09BF\u099D\u09BF\u09B2":"\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0",e:y<0?"Motijheel":"Uttara North",x:b,y:14.9,z:y*11.7,w:5,h:1.1,r:y>0?Math.PI:0,...l})}n.M=null;let f=this.station=new Pn;f.add(ua(n),rr(s,2048,1024,112)),this.scene.add(f);let p=(y,x)=>x.map(([_,b])=>{let M=this.w(_,y*7.4);return{x:M[0]+Math.sin(t.r+b)*.08,y:15.4,z:M[1]+Math.cos(t.r+b)*.08,w:3.4,h:.9,r:t.r+b}}),v=[[-18,Math.PI/2],[-18,-Math.PI/2],[18,Math.PI/2],[18,-Math.PI/2],[45,Math.PI/2],[45,-Math.PI/2],[-45,Math.PI/2],[-45,-Math.PI/2]];this.led=[-1,1].map(y=>{let x=new ki(512,136,p(y,v));return f.add(x.mesh),x}),this.clock=new ki(256,256,[-1,1].flatMap(y=>[[-10,1],[-10,-1]].map(([x,_])=>{let b=this.w(x,y*6.2),M=t.r+_*Math.PI/2;return{x:b[0]+Math.sin(M)*.07,y:15.7,z:b[1]+Math.cos(M)*.07,w:1.3,h:1.3,r:M}}))),f.add(this.clock.mesh);let g=this.api.lite?14:26;this.cr=[],this.cm={person:Dn(yn.person().build(1),g,this.scene,{defs:{INST:1,SWING:1,ROOM:1},dyn:1}),woman:Dn(yn.woman().build(1),g,this.scene,{defs:{INST:1,SWING:1,ROOM:1},dyn:1})};let m=ds(77),d={person:0,woman:0};for(let y=0;y<g;y++){let x=y%2?"woman":"person",_=m()<.5?1:-1,b=m()<.5?1:-1,M=-6.75+(m()*9|0)*1.7,w=b*(y%3?8.7:7.7),k=(m()-.5)*90,S=[[_*(56+m()*12),7.4,(m()-.5)*18],[_*(34+m()*8),7.4,m()<.5?-9.6:8.2],[_*28,7.4,M],[_*21,7.4,M],[_*ve[1],7.4,w],[_*ve[0],12.9,w],[_*2.6,12.9,b*6.3],[k,12.9,b*(5.9+m()*.8)]],R=new Zt(kr[m()*10|0]);this.cm[x].geometry.attributes.iCol.setXYZ(d[x],R.r,R.g,R.b),this.cr.push({m:this.cm[x],i:d[x]++,L:S,s:m()*7,d:m()<.5?1:-1,v:1.05+m()*.4,w:0,h:0})}for(let y in this.cm)this.cm[y].count=d[y]}crowd(t){for(let e of this.cr){let n=Math.max(0,Math.min(e.L.length-2,Math.floor(e.s))),s=e.L[n],r=e.L[n+1],o=Math.hypot(r[0]-s[0],r[1]-s[1],r[2]-s[2])||1;e.w>0?e.w-=t:(e.s+=e.d*e.v*t/o,(e.s>=e.L.length-1||e.s<=0)&&(e.s=Math.max(0,Math.min(e.L.length-1.001,e.s)),e.d*=-1,e.w=3+Math.random()*14));let a=e.s-n,c=s[0]+(r[0]-s[0])*a,l=s[2]+(r[2]-s[2])*a,h=s[1]+(r[1]-s[1])*a,u=this.w(c,l),p=Math.atan2(-(r[2]-s[2])*e.d,(r[0]-s[0])*e.d)+this.T.st.r-e.h;p=Math.atan2(Math.sin(p),Math.cos(p)),e.h+=p*(1-Math.exp(-t*6));let v=this.cam.position,g=this.on==="station"&&Math.abs(v.x-u[0])<1.5&&Math.abs(v.z-u[1])<1.5&&Math.abs(v.y-1.6-h)<2;hn(e.m,e.i,u[0],h,u[1],e.h,g?.001:1),e.m.geometry.attributes.iMv.array[e.i]=e.w>0?0:1}for(let e in this.cm)this.cm[e].instanceMatrix.needsUpdate=!0,this.cm[e].geometry.attributes.iMv.needsUpdate=!0}boards(){let t=this.sim,e=s=>(s=Math.max(0,Math.round(s)),`${s/60|0}:${String(s%60).padStart(2,"0")}`);this.led.forEach((s,r)=>{let o=t.eta(r?-1:1),a=o<=0?"\u098F\u0996\u09A8":this.api.bn(e(o)),c=a;s.set(c,(l,h,u)=>{l.fillStyle="#15171c",l.fillRect(0,0,h,u),l.fillStyle="#ff9d3c",l.textAlign="left",bn(l,r?"\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0":"\u09AE\u09A4\u09BF\u099D\u09BF\u09B2",18,u*.33,h*.62,54),bn(l,r?"Uttara North":"Motijheel",18,u*.76,h*.6,32,600),l.textAlign="right",bn(l,a,h-18,u*.52,h*.34,62)})});let n=this.api.dhaka();this.clock.set(n.join(),(s,r)=>{s.fillStyle="#26262e",s.fillRect(0,0,r,r),s.fillStyle="#fffef8",s.beginPath(),s.arc(r/2,r/2,r*.47,0,7),s.fill(),s.fillStyle="#26262e",s.textAlign="center";for(let o=1;o<=12;o++){let a=o/6*Math.PI;bn(s,this.api.bn(o),r/2+Math.sin(a)*r*.37,r/2-Math.cos(a)*r*.37,60,32)}s.strokeStyle="#26262e",s.lineCap="round";for(let[o,a,c]of[[(n[0]%12+n[1]/60)/6*Math.PI,.22,11],[n[1]/30*Math.PI,.33,7]])s.lineWidth=c,s.beginPath(),s.moveTo(r/2,r/2),s.lineTo(r/2+Math.sin(o)*r*a,r/2-Math.cos(o)*r*a),s.stroke()})}buildCar(){if(this.shell)return;let t=[],e=(o,a,c)=>t.push({x:o,y:c.y||2.82,z:a*1.325,w:c.w||2.6,h:c.h||.36,r:a>0?Math.PI:0,...c}),n=[["\u09A6\u09B0\u099C\u09BE\u09AF\u09BC \u09B9\u09C7\u09B2\u09BE\u09A8 \u09A6\u09C7\u09AC\u09C7\u09A8 \u09A8\u09BE","Do not lean on the doors","#fffdf4","#c4362f"],["\u09AC\u09AF\u09BC\u09B8\u09CD\u0995 \u0993 \u0997\u09B0\u09CD\u09AD\u09AC\u09A4\u09C0\u09A6\u09C7\u09B0 \u09AC\u09B8\u09A4\u09C7 \u09A6\u09BF\u09A8","Please give up your seat","#dff3e6",_s],["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6, \u0995\u09BE\u0997\u099C\u09C7\u09B0 \u09B6\u09B9\u09B0","Mirpur 10 in miniature","#7d2742","#ffe9ad"]],s=0;for(let o of[1,-1])for(let a of[-4.8,0,4.8]){let c=n[s++%3];e(a,o,{t:c[0],e:c[1],bg:c[2],fg:c[3]})}this.shell=U1(),this.shell.add(rr(t,1024,512,92));let r=[];for(let o of[1,-1])for(let a of sl)r.push({x:a,y:2.82,z:o*1.31,w:1.36,h:.3,r:o>0?Math.PI:0});this.next=new ki(512,112,r),this.shell.add(this.next.mesh),this.car.add(this.shell),this.pax={},this.lady=rr([1,-1].map(o=>({t:"\u09AE\u09B9\u09BF\u09B2\u09BE \u0995\u09CB\u099A",e:"Women's coach",x:o*9.5,y:2.9,z:0,w:1.7,h:.34,r:-o*Math.PI/2,bg:"#e25d8a",fg:"#ffffff"})),512,128,100),this.car.add(this.lady),this.cab=z1(),this.dash=new ki(512,256,[{x:10.45,y:1.7,z:-.5,w:.6,h:.3,r:-Math.PI/2}]),this.dash2=new ki(512,256,[{x:10.45,y:1.7,z:.28,w:.6,h:.3,r:-Math.PI/2}]),this.cab.add(this.dash.mesh,this.dash2.mesh),this.car.add(this.cab)}setCoach(t){this.n=t;for(let n in this.pax)this.pax[n].visible=!1;this.pax[t]||this.car.add(this.pax[t]=O1(t));let e=this.on==="cab";this.pax[t].visible=!e,this.shell.visible=!e,this.lady.visible=!e&&t===1,this.cab.visible=e,this.k=this.tr.dir>0?6-t:t-1,this.sim.hide=[this.tr.i*6+this.k,e||t===1?this.tr.i*2+(this.tr.dir>0?1:0):-1]}enter(t,e={}){if((this.on==="coach"||this.on==="cab")&&(this.tr&&(this.tr.ride=0),this.sim.hide=null),this.on=t,this.keys={},this.mv=0,this.yv=this.pv=0,this.car.visible=!1,this.auto=null,this.fov=62,t==="coach"||t==="cab"){this.buildCar(),this.car.visible=!0;let n=this.tr=e.train||this.tr||this.sim.trains[0];n.ride=1,n.st==="wait"&&(n.t=0,this.sim.step(.02)),t==="cab"?(this.setCoach(1),this.p.set(8.95,Ae+1.42,0),this.yaw=0,this.pitch=-.07,this.fov=66):(this.setCoach(e.n||this.n||3),this.p.set(e.x??-2.6,Ae+1.5,e.z??-.12),this.yaw=e.yaw??.42,this.pitch=-.05)}else if(t==="station"){let n={hall:[47,7.4,1,Math.PI,0],ticket:[43.5,7.4,-5.4,Math.PI/2+.42,.02],gate:[31,7.4,-1,Math.PI,0],south:[-2,12.9,-6.6,.32,0],north:[2,12.9,6.6,Math.PI-.32,0]}[e.at||"hall"];this.at=e.at||"hall",this.p.set(n[0],n[1],n[2]),this.yaw=n[3],this.pitch=n[4],this.fov=64}else{let n=e.stall||this.sim.T.stalls.filter(a=>Math.hypot(a.x+4,a.z+16)<90).sort((a,c)=>Math.hypot(a.x-40,a.z+10)-Math.hypot(c.x-40,c.z+10))[0]||this.T.stalls[0],s=Math.cos(n.h),r=-Math.sin(n.h);this.p.set(n.x+s*2.6+r*7,.15,n.z+r*2.6-s*7);let o=Math.atan2(-(n.z-this.p.z),n.x-this.p.x);this.yaw=o,this.pitch=-.03,this.fov=58}this.vy=this.p.y,this.since=0}leave(){let t=this.focus();return this.tr&&(this.tr.ride=0),this.sim.hide=null,this.on=null,this.car.visible=!1,this.veil=0,t}focus(){return{x:this.cam.position.x,y:this.cam.position.y,z:this.cam.position.z}}look(t,e){let n=this.fov/62*.0034;this.yaw+=t*n,this.pitch=Math.max(-1.15,Math.min(1.15,this.pitch+e*n)),this.yv=t*n,this.pv=0}floor(t,e,n){let s=Math.abs(t),r=Math.abs(e),o=this.H;if(r>7.25&&r<9.15&&s>ve[0]-.2&&s<ve[1]+.2){let a=12.9-(Math.max(ve[0],Math.min(ve[1],s))-ve[0])/(ve[1]-ve[0])*5.5;return Math.abs(a-n)<.75||n<9&&s>13.5?a:null}return n>11.5?r>5&&r<11.5&&s<o-6&&!(r>6.9&&r<9.5&&s>ve[0]+.1&&s<ve[1]+.4)?12.9:null:s>o-6||r>11.4||r>6.95&&r<9.45&&s>ve[0]&&s<ve[1]-.3?null:7.4}update(t){this.tm+=t,this.since=(this.since||0)+t;let e=this.on;if((e==="station"||this.near)&&(this.crowd(t),this.bt=(this.bt||0)-t,this.bt<0&&(this.bt=.5,this.boards())),!e)return;let n=this.keys,s=(n.w||n.arrowup?1:0)-(n.s||n.arrowdown?1:0)+this.mv,r=(n.d?1:0)-(n.a?1:0),o=(n.q||n.arrowleft?1:0)-(n.e||n.arrowright?1:0);this.yaw+=o*t*1.5,this.drag||(this.yaw+=this.yv*t*22,this.yv*=Math.exp(-t*6)),this.wh=(this.wh||0)*Math.exp(-t*5);let a=(e==="street"?4.2:e==="coach"?1.7:3.1)*t,c=Math.max(-1.6,Math.min(1.6,s+this.wh)),l=Math.cos(this.yaw),h=Math.sin(this.yaw),u=(l*c+h*r)*a,f=(-h*c+l*r)*a,p=Math.hypot(u,f)>1e-4;this.step=p?(this.step||0)+Math.hypot(u,f):0;let v=this.cam;if(e==="coach"||e==="cab"){let g=this.tr;e==="coach"&&(this.p.x+=u,this.p.z=Math.max(-.6,Math.min(.6,this.p.z+f)),this.p.x>9.1&&(this.n>1?(this.setCoach(this.n-1),this.p.x=-9,this.api.hud()):this.p.x=9.1),this.p.x<-9.1&&(this.n<6?(this.setCoach(this.n+1),this.p.x=9,this.api.hud()):this.p.x=-9.1));let m=g.s+(this.k-2.5)*19.8,d=this.sim.coach(m,g.dir>0?2.1:-2.1),y=d[2]+(g.dir<0?Math.PI:0),x=Math.cos(y),_=Math.sin(y);this.car.position.set(d[0],xs,d[1]),this.car.rotation.set(0,y,0);let b=Math.min(1,g.v/14),M=(Math.sin(this.tm*11)*.004+Math.sin(this.tm*6.3)*.005)*b,w=Math.sin(this.tm*3.1)*.008*b,k=this.p.x,S=this.p.z+w;v.position.set(d[0]+k*x+S*_,xs+this.p.y+M,d[1]-k*_+S*x),this.aim(this.yaw+y);let R=g.dir>0?this.sim.ml-m:m,F=g.dir>0?m:this.sim.ml-m,G=g.st==="wait"?1:Math.max(1-Math.max(0,R-18)/42,1-Math.max(0,F-4)/34);this.veil=Math.max(0,Math.min(1,G));let B=g.done&&g.st!=="dwell",U=g.done&&g.st!=="dwell"?g.dir>0?or[6]:or[4]:or[5],Z=U[0]+g.st;if(this.next.set(Z,(P,Y,X)=>{P.fillStyle="#15171c",P.fillRect(0,0,Y,X),P.textAlign="center",P.fillStyle="#ff9d3c",bn(P,g.st==="dwell"?"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6":"\u09AA\u09B0\u09C7\u09B0 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8 "+U[0],Y/2,X*.36,Y-24,48),P.fillStyle="#ffd9a0",bn(P,g.st==="dwell"?"This is Mirpur 10":"Next: "+U[1],Y/2,X*.78,Y-24,28,600)}),this.nx=U,e==="cab"){let P=Math.round(g.v*3.6),Y=g.done?0:Math.max(0,Math.round((this.sim.stop-g.s)*g.dir));this.dash.set(""+P,(X,W,rt)=>{X.fillStyle="#10141d",X.fillRect(0,0,W,rt),X.textAlign="center",X.fillStyle="#e9fbff",bn(X,this.api.bn(P),W*.36,rt*.45,W*.5,150),X.fillStyle="#7fd9b3",bn(X,"\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE",W*.36,rt*.85,W*.5,40,600);for(let ut=0;ut<12;ut++)X.fillStyle=ut<P/6?ut>9?"#ef6a5a":"#7fd9b3":"#29303f",X.fillRect(W*.74,rt*.9-ut*17,80,12)}),this.dash2.set(U[0]+Y+g.st,(X,W,rt)=>{X.fillStyle="#10141d",X.fillRect(0,0,W,rt),X.textAlign="center",X.fillStyle="#ff9d3c",bn(X,U[0],W/2,rt*.3,W-40,72),X.fillStyle="#e9fbff",bn(X,g.st==="dwell"?"\u09A6\u09B0\u099C\u09BE \u0996\u09CB\u09B2\u09BE":Y?this.api.bn(Y)+" \u09AE\u09BF":"\u099A\u09B2\u099B\u09C7",W/2,rt*.72,W-40,62,600)})}}else if(e==="station"){let g=this.p,m=(y,x)=>{let _=this.floor(y,x,g.y);return _===null?!1:(g.x=y,g.z=x,g.y=_,!0)};p&&(m(g.x+u,g.z+f)||m(g.x+u,g.z)||m(g.x,g.z+f)),this.vy+=(g.y-this.vy)*(1-Math.exp(-t*12));let d=this.w(g.x,g.z);v.position.set(d[0],this.vy+1.6+Math.sin(this.step*5)*.018,d[1]),this.aim(this.yaw+this.T.st.r),this.veil=0}else{let g=this.p,m=(d,y)=>{let x=this.T.near(d,y,this.T.edges,16);return x[1]&&x[0]<(x[1].ty<=2?3.3:.5)&&!this.T.inB(d,y)&&!this.T.stalls.some(_=>Math.abs(_.x-d)<1.3&&Math.abs(_.z-y)<1.3&&Math.hypot(_.x-d,_.z-y)<1.15)};if(p){for(let[d,y]of[[g.x+u,g.z+f],[g.x+u,g.z],[g.x,g.z+f]])if(m(d,y)||!m(g.x,g.z)){g.x=d,g.z=y;break}}v.position.set(g.x,2.05+Math.sin(this.step*3.6)*.025,g.z),this.aim(this.yaw),this.veil=0}}aim(t){let e=Math.cos(this.pitch),n=this.cam.position;this.dir=this.dir||new zu,this.dir.set(Math.cos(t)*e,Math.sin(this.pitch),-Math.sin(t)*e),this.cam.up.set(0,1,0),this.cam.lookAt(n.x+this.dir.x,n.y+this.dir.y,n.z+this.dir.z)}};var fa=class{constructor(){this.on=!1,this.c=null,this.t=0,this.next={horn:1.5,bell:3,crow:6,talk:0}}start(){if(!this.c){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=this.out=e.createGain(),s=e.createDynamicsCompressor();n.gain.value=0,s.threshold.value=-20,s.ratio.value=5,n.connect(s),s.connect(e.destination);let r=e.sampleRate*4,o=this.brown=e.createBuffer(2,r,e.sampleRate);for(let g=0;g<2;g++){let m=o.getChannelData(g),d=0;for(let x=0;x<r;x++)d=(d+.02*(Math.random()*2-1))/1.02,m[x]=d*3.4;let y=4e3;for(let x=0;x<y;x++){let _=x/y;m[x]=m[x]*_+m[r-y+x]*(1-_)}}let a=this.white=e.createBuffer(1,e.sampleRate,e.sampleRate),c=a.getChannelData(0);for(let g=0;g<c.length;g++)c[g]=Math.random()*2-1;let l=e.createBuffer(2,e.sampleRate*1.6,e.sampleRate);for(let g=0;g<2;g++){let m=l.getChannelData(g);for(let d=0;d<m.length;d++)m[d]=(Math.random()*2-1)*Math.pow(1-d/m.length,3.2)*(d<900?d/900:1)}let h=this.rv=e.createConvolver();h.buffer=l;let u=e.createGain();u.gain.value=.55,h.connect(u),this.bus=e.createGain(),this.mute=e.createBiquadFilter(),this.mute.type="lowpass",this.mute.frequency.value=9e3,this.bus.connect(this.mute),this.mute.connect(n),u.connect(this.mute);let f=(g,m,d,y,x,_=this.bus)=>{let b=e.createBufferSource();b.buffer=g,b.loop=!0;let M=e.createBiquadFilter();M.type=m,M.frequency.value=d,M.Q.value=y;let w=e.createGain();return w.gain.value=x,b.connect(M),M.connect(w),w.connect(_),b.start(0,Math.random()*3),{a:M,v:w}};this.low=f(o,"lowpass",260,.4,.5),this.mid=f(o,"bandpass",720,.5,.24),this.people=f(o,"bandpass",1350,.9,.1),this.rail=f(o,"bandpass",420,.8,0,n),this.whine=e.createOscillator(),this.whine.type="triangle",this.whine.frequency.value=180,this.wg=e.createGain(),this.wg.gain.value=0,this.whine.connect(this.wg),this.wg.connect(n),this.whine.start(),this.rot=f(o,"lowpass",520,.7,0,n);let p=e.createOscillator();p.type="sawtooth",p.frequency.value=13;let v=this.rl=e.createGain();v.gain.value=0,p.connect(v),v.connect(this.rot.v.gain),p.start(),this.jet=f(o,"bandpass",640,.4,0,n)}this.c.resume(),this.on=!0,this.fade(.5,2.2)}stop(){this.on=!1,this.fade(0,.4),setTimeout(()=>{!this.on&&this.c&&this.c.suspend()},600)}fade(t,e){if(!this.c)return;let n=this.out.gain,s=this.c.currentTime;n.cancelScheduledValues(s),n.setValueAtTime(n.value,s),n.linearRampToValueAtTime(t,s+e)}tone(t,e){let n=this.c,s=n.currentTime+(e.at||0),r=n.createGain(),o=n.createStereoPanner?n.createStereoPanner():null,a=n.createBiquadFilter();a.type="lowpass",a.frequency.value=e.lp||2400,r.gain.setValueAtTime(0,s),r.gain.linearRampToValueAtTime(e.g,s+(e.a||.015)),r.gain.setValueAtTime(e.g,s+e.d-(e.r||.05)),r.gain.exponentialRampToValueAtTime(4e-4,s+e.d);for(let c of t){let l=n.createOscillator();l.type=e.type||"square",l.frequency.setValueAtTime(c,s),e.to&&l.frequency.linearRampToValueAtTime(c*e.to,s+e.d);let h=n.createGain();h.gain.value=1/t.length,l.connect(h),h.connect(a),l.start(s),l.stop(s+e.d+.05)}a.connect(r),o?(o.pan.value=e.pan??Math.random()*1.5-.75,r.connect(o),o.connect(e.dry?this.out:this.bus),o.connect(this.rv)):(r.connect(this.bus),r.connect(this.rv))}horn(t){let e=Math.random(),n=.012+t*.022,s=Math.random()*1.6-.8,r=1+(Math.random()-.5)*.08;if(e<.38)for(let o=0,a=1+(Math.random()*3|0);o<a;o++)this.tone([402*r,508*r],{g:n,d:.13+Math.random()*.12,at:o*.24,pan:s,lp:1900,type:"sawtooth"});else if(e<.7)for(let o=0,a=2+(Math.random()*2|0);o<a;o++)this.tone([620*r],{g:n*.8,d:.1,at:o*.17,pan:s,lp:1700});else if(e<.9)this.tone([233*r,294*r],{g:n*1.25,d:.55+Math.random()*.5,pan:s,lp:1100,type:"sawtooth",a:.04,r:.12});else for(let o=0;o<4;o++)this.tone([[470,590][o%2]*r],{g:n*.7,d:.2,at:o*.2,pan:s,lp:1500})}bell(t){let e=Math.random()*1.6-.8,n=.008+t*.02,s=2300+Math.random()*500;for(let r=0;r<4+(Math.random()*4|0);r++)this.tone([s,s*2.76],{type:"sine",g:n*(1-r*.08),d:.34,a:.002,r:.32,at:r*.085,pan:e,lp:9e3})}crow(){let t=Math.random()*1.8-.9,e=1+(Math.random()*3|0);for(let n=0;n<e;n++)this.tone([690,731,1385],{type:"sawtooth",g:.012,d:.26,a:.03,r:.12,to:.8,at:n*.42,pan:t,lp:2100})}cricket(){let t=Math.random()*1.8-.9;for(let e=0;e<5;e++)this.tone([4350+Math.random()*120],{type:"sine",g:.0045,d:.045,a:.008,r:.025,at:e*.062,pan:t,lp:9e3})}chime(){this.on&&[659,523,587,392].forEach((t,e)=>this.tone([t,t*2.01],{type:"sine",g:.05,d:.9,a:.006,r:.8,at:e*.32,pan:0,dry:1,lp:5e3}))}update(t,e){if(!this.on||!this.c)return;let n=this.c.currentTime,s=(c,l,h=.35)=>c.setTargetAtTime(l,n,h),r=e.near,o=e.night;s(this.mute.frequency,e.inside==="car"?520:e.inside==="hall"?1800:9e3);let a=e.inside==="car"?.55:1;s(this.low.v.gain,(.26+r*.34)*(1-o*.35)*a),s(this.mid.v.gain,(.05+r*.2)*(1-o*.45)*a),s(this.people.v.gain,(.015+r*.12+(e.inside==="hall"?.22:0))*(1-o*.5)),s(this.rail.v.gain,Math.min(.6,e.rail*.55)),s(this.wg.gain,e.inside==="car"?.006+e.v*.0012:e.rail*.006),s(this.whine.frequency,110+e.v*23,.15),s(this.rail.a.frequency,260+e.v*34),s(this.rot.v.gain,e.heli*.42),s(this.rl.gain,e.heli*.4),s(this.jet.v.gain,e.jet*.55);for(let c in this.next)this.next[c]-=t;this.next.horn<0&&(this.horn(r),this.next.horn=(1.2+Math.random()*6.5)*(1+o*1.6)*(1.5-r*.6)),this.next.bell<0&&(this.bell(r),this.next.bell=4+Math.random()*9+o*9),this.next.crow<0&&(o>.5?this.cricket():this.crow(),this.next.crow=o>.5?.7+Math.random()*1.6:7+Math.random()*15)}};xe.enabled=!1;var he=i=>document.querySelector(i),wi=i=>[...document.querySelectorAll(i)],We=document.documentElement,da=matchMedia("(pointer:coarse)").matches,pa=Math.min(innerWidth,innerHeight)<620,Hi=da||pa,hi=matchMedia("(prefers-reduced-motion:reduce)").matches,ol=(i,t)=>{try{return localStorage.getItem(i)||t}catch{return t}},rl=(i,t)=>{try{localStorage.setItem(i,t)}catch{}},Vr=ol("town-lang","bn"),St=(i,t)=>Vr==="bn"?i:t,Je=i=>Vr==="bn"?Nn(i):String(i),Vi=he("#stage"),wn=he("#c"),ma=he("#load"),F1=23.80695,B1=90.36865,Hr=i=>{try{/fardinraafi\.com$/.test(location.hostname)&&navigator.sendBeacon&&navigator.sendBeacon("/api/track",new Blob([JSON.stringify({e:i})],{type:"application/json"}))}catch{}},Gr=null;try{Gr=wn.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"})}catch{}Gr?k1().catch(i=>{console.error(i),We.classList.add("no3d"),ma.remove()}):(We.classList.add("no3d"),ma.remove());async function k1(){let i=document.fonts?Promise.race([Promise.all(['700 40px "Hind Siliguri"','600 40px "Hind Siliguri"'].map(I=>document.fonts.load(I,"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6 Mirpur"))),new Promise(I=>setTimeout(I,4e3))]):0,t=await(await fetch(wn.dataset.src)).json();await i,await new Promise(I=>setTimeout(I,30));let e=new wr({canvas:wn,context:Gr,antialias:!1});e.outputColorSpace=$n,e.info.autoReset=!0,e.shadowMap.enabled=!0,e.shadowMap.type=Vo,e.shadowMap.autoUpdate=!1;let n=new ss,s=new xn(32,1,2,4e3),r=new Zt("#f3ecdc"),o=new Zt("#0f1329");n.background=r.clone();let a=new ko("#ffffff",Math.PI);a.position.set(-420,620,380),a.target.position.set(-70,0,-35),a.castShadow=!0;let c=a.shadow.camera;c.left=-760,c.right=760,c.top=620,c.bottom=-620,c.near=50,c.far=1700,a.shadow.mapSize.set(Hi?2048:4096,Hi?2048:4096),a.shadow.bias=-6e-4,a.shadow.normalBias=.9,n.add(a,a.target);let l=Du(n,t,Hi),h=new oa(n,l,t,Hi),u=new $o(e,0),f=Hi;{let I=Gr.getExtension("WEBGL_debug_renderer_info"),N=I?String(Gr.getParameter(I.UNMASKED_RENDERER_WEBGL)):"";Hi||(f=!/nvidia|geforce|rtx|radeon rx|apple m|apple gpu|arc\(tm\)|arc a/i.test(N))}u.aa(f?0:4),u.aoOK=!matchMedia("(pointer: coarse)").matches;{let I=new Ks(e),N=new ss;N.add(new _e(new Fo(50,32,24),new De({side:an,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;void main(){vec3 d=normalize(p);vec3 c=mix(mix(vec3(.62,.55,.47),vec3(.40,.37,.36),clamp(-d.y*1.4,0.,1.)),mix(vec3(.96,.93,.85),vec3(.36,.60,.90),pow(clamp(d.y,0.,1.),.55)),smoothstep(-.05,.05,d.y));c+=vec3(1.,.86,.6)*2.5*smoothstep(.93,1.,dot(d,normalize(vec3(-350.,620.,415.))));gl_FragColor=vec4(c,1.);}"}))),n.environment=I.fromScene(N,.02).texture,I.dispose()}let p=!0,v=I=>{p=I,u.bloom=I,we.uHQ.value=I?1:0,a.shadow.radius=I?2.4:1,a.shadow.bias=I?-.0016:-6e-4,a.shadow.normalBias=I?1.6:.9,e.shadowMap.needsUpdate=!0;let N=he("#b-hq");N&&(N.setAttribute("aria-pressed",I),N.dataset.q=I?"HD":"SD"),Z=1};{let I=new _e(new ri(1900,1850).rotateX(-Math.PI/2),new De({transparent:!0,depthWrite:!1,uniforms:{uN:we.uN},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float uN;void main(){vec2 q=max(abs(v)-vec2(.60,.58),0.);float d=1.-smoothstep(0.,.17,length(q));gl_FragColor=vec4(mix(vec3(.52,.46,.42),vec3(.03,.04,.10),uN),d*.36);}",blending:Rr,blendSrc:ts,blendDst:es,blendSrcAlpha:Cr,blendDstAlpha:Qs}));I.position.set(-55,-27.5,-18),I.renderOrder=-20,n.add(I)}let g=new Yo(s,wn);Object.assign(g,{enableDamping:!0,dampingFactor:.08,minDistance:16,maxDistance:2300,maxPolarAngle:1.47,minPolarAngle:.05,zoomSpeed:1.1,rotateSpeed:.55,panSpeed:.9,screenSpacePanning:!1,zoomToCursor:!1}),g.mouseButtons={LEFT:Jn.ROTATE,MIDDLE:Jn.DOLLY,RIGHT:Jn.PAN},g.touches={ONE:ai.ROTATE,TWO:ai.DOLLY_PAN};let m=0,d=0,y=0;Vi.addEventListener("wheel",I=>{if(I.target!==wn)return;I.preventDefault(),I.stopPropagation();let N=Math.max(-160,Math.min(160,I.deltaY*(I.deltaMode?32:1)));if(B.on){B.wh=Math.max(-2.2,Math.min(2.2,(B.wh||0)-N*.012));return}W&&!W.b.live&&(W=null,g.enabled=!0);let lt=Vi.getBoundingClientRect();d=I.clientX-lt.left,y=I.clientY-lt.top,m=Math.max(-1.4,Math.min(1.4,m+N*.0017)),We.classList.add("used")},{capture:!0,passive:!1});let x=1,_=1,b=1,M=Math.min(devicePixelRatio||1,Hi?1.75:2),w=(I,N,lt,wt,kt,ct)=>{let Ct=wt*Math.PI/180,Dt=kt*Math.PI/180;return{t:new V(I,N,lt),p:new V(I+Math.sin(Ct)*Math.cos(Dt)*ct,N+Math.sin(Dt)*ct,lt+Math.cos(Ct)*Math.cos(Dt)*ct)}},k=()=>Math.max(1,1.28/(x/_)),S=()=>w(x/_<.8?-14:-34,0,x/_<.8?-30:-46,30,x/_<.8?44:35,430*(x/_<.8?1.35:Math.max(1,1.6/(x/_)))),R=()=>w(x/_>1.3?-118:-70,0,x/_<.8?-60:34,24,x/_<.8?46:39,1760*(x/_<.8?Math.min(1.16,k()):k())),F=()=>{let I=Vi.getBoundingClientRect();x=Math.max(1,I.width),_=Math.max(1,Vi.clientHeight),s.aspect=x/_,s.updateProjectionMatrix(),e.setPixelRatio(b),e.setSize(x,_,!1),u.size(Math.round(x*b),Math.round(_*b),b),Z=1},G=()=>{try{let I=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZone:"Asia/Dhaka"}).format(new Date).split(":");return[+I[0],+I[1]]}catch{return[10,10]}},B=new ha(n,l,h,t,s,{lite:Hi,bn:Nn,dhaka:G,hud:()=>pt()}),U=new fa,Z=1;b=M,F(),v(p);{let I=he("#b-hq");I&&(I.onclick=()=>v(!p))}addEventListener("resize",F);let P=R();s.position.copy(P.p),g.target.copy(P.t),g.update();let Y=!0,X=0,W=null,rt=(I,N=1500,lt)=>{W={a:{t:g.target.clone(),p:s.position.clone()},b:I,k:0,ms:hi?1:N,cb:lt},g.enabled=!1},ut=I=>I<.5?4*I*I*I:1-Math.pow(-2*I+2,3)/2,ft=()=>{try{return+new Intl.DateTimeFormat("en-GB",{hour:"numeric",hourCycle:"h23",timeZone:"Asia/Dhaka"}).format(new Date)}catch{return 12}},K=0,mt=0,Tt=(I,N)=>{mt=I?1:0,N&&(K=mt),We.classList.toggle("night",!!I),he("#b-day").setAttribute("aria-pressed",!!I),Z=1};Tt(0,1);let Pt=he("#live"),Lt="",Wt=()=>{let I=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Dhaka"}).format(new Date),[N]=h.nextTrain(),lt=N<=0?St("\u099F\u09CD\u09B0\u09C7\u09A8 \u098F\u0996\u09A8 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7","train at the platform"):St(`\u09AA\u09B0\u09C7\u09B0 \u09AE\u09C7\u099F\u09CD\u09B0\u09CB ${Nn(Math.round(N))} \u09B8\u09C7\u0995\u09C7\u09A8\u09CD\u09A1\u09C7`,`next metro in ${Math.round(N)} s`);Pt.textContent=St(`\u09A2\u09BE\u0995\u09BE\u09AF\u09BC \u098F\u0996\u09A8 ${Nn(I)}, \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09AF\u09BC ${Nn(h.V.length)}\u099F\u09BF \u0997\u09BE\u09A1\u09BC\u09BF \u0993 ${Nn(h.P.length)} \u099C\u09A8 \u09AE\u09BE\u09A8\u09C1\u09B7, ${lt}`,`${I} in Dhaka, ${h.V.length} vehicles and ${h.P.length} people out, ${lt}`)};setInterval(()=>{ne&&Wt()},1e3);let qt=he("#marks"),Vt=Hn.map(I=>{let N=document.createElement("button");return N.className="mk",N.type="button",N.innerHTML=`<i>${Nn(I.n)}</i><span></span>`,N.onclick=()=>tt(I.id),qt.append(N),{l:I,b:N,v:new V(I.x,I.h,I.z)}}),ue=()=>Vt.forEach(I=>{I.b.lastChild.textContent=St(...I.l.t),I.b.setAttribute("aria-label",I.l.t.join(", "))}),nt=new V,Et=null,Nt=!1,Yt=he("#card"),zt=new Set(JSON.parse(ol("town-dogs","[]")||"[]")),ye=new V,ie=(I,N)=>{let lt=l.near(I,N,l.edges.filter(wt=>wt.n>=0),30);return lt[1]&&lt[0]<6?l.names[lt[1].n]:null},D=(I,N)=>{let lt=null,wt=1e9;for(let kt of Hn){let ct=Math.hypot(kt.x-I,kt.z-N);ct<wt&&(wt=ct,lt=kt)}return[lt,wt]},T=(I,N)=>`<div><dt>${I}</dt><dd>${N}</dd></div>`,ot=0,yt="";function vt(I){if(!Et)return;let N=Et,lt,wt="",kt=[],ct="",Ct="",Dt="",Ot=ie(N.x,N.z),[$t,jt]=D(N.x,N.z),Fe=Ot?St(Ot[0]||Ot[1],Ot[1]):St($t.t[0]+"\u09B0 \u0995\u09BE\u099B\u09C7","near "+$t.t[1]);if(N.kind==="v"){let Ie=li[N.k];lt=St(Ie[0],Ie[1]),ct=`<p class="plate" style="background:${N.plate[2]};color:${N.plate[3]}"><span>${N.plate[0]}</span><b>${N.plate[1]}</b></p>`;let fn=Math.round(N.v*3.6);kt=[[St("\u0997\u09A4\u09BF","Speed"),`<b id="spd">${Je(fn)}</b> ${St("\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE","km/h")}`],[St("\u098F\u0996\u09A8 \u0986\u099B\u09C7","Now on"),Fe],[St("\u09AF\u09BE\u099A\u09CD\u099B\u09C7","Heading for"),N.to?St(N.to[1],N.to[2]):N.dst>=0&&l.names[N.dst]?St(l.names[N.dst][0]||l.names[N.dst][1],l.names[N.dst][1]):St("\u09AA\u09BE\u09B6\u09C7\u09B0 \u0997\u09B2\u09BF","a side lane")],[St("\u09AF\u09BE\u09A4\u09CD\u09B0\u09C0","On board"),Je(N.pax)],[St("\u099A\u09B2\u09C7\u099B\u09C7","Travelled"),bt(N.trip)]],wt=fn<1?St("\u099C\u09CD\u09AF\u09BE\u09AE\u09C7 \u09A6\u09BE\u0981\u09A1\u09BC\u09BF\u09AF\u09BC\u09C7","stuck in traffic"):St("\u099A\u09B2\u099B\u09C7","moving")}else if(N.kind==="p")lt=St("\u09AA\u09A5\u099A\u09BE\u09B0\u09C0","Passer-by"),wt=St(...N.act),kt=[[St("\u098F\u0996\u09A8 \u0986\u099B\u09C7\u09A8","Now on"),Fe],[St("\u09B9\u09C7\u0981\u099F\u09C7\u099B\u09C7\u09A8","Walked"),bt(N.trip)]];else if(N.kind==="d")lt=St(N.n[0],N.n[1]),wt=St(...N.acts[N.st]),kt=[[St("\u098F\u09B2\u09BE\u0995\u09BE","Patch"),St($t.t[0],$t.t[1])],[St("\u0998\u09C1\u09B0\u09C7\u099B\u09C7","Wandered"),bt(N.trip)],[St("\u0995\u09C1\u0995\u09C1\u09B0 \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8","Dogs found"),`${Je(zt.size)} / ${Je(9)}`]],zt.size===9&&(wt=St("\u09B8\u09AC\u09BE\u0987\u0995\u09C7 \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8! \u09AA\u09BE\u09A1\u09BC\u09BE\u09B0 \u0995\u09C1\u0995\u09C1\u09B0\u09C7\u09B0\u09BE \u0986\u09AA\u09A8\u09BE\u0995\u09C7 \u099A\u09BF\u09A8\u09C7 \u09AB\u09C7\u09B2\u09C7\u099B\u09C7\u0964","You found all nine. The whole para knows you now."));else if(N.kind==="s"){let Ie=N.q,fn=t.kinds[Ie[2]];lt=St(Ie[3]||Ie[4],Ie[4]||Ie[3]),wt=Ie[3]&&Ie[4]?St(Ie[4],Ie[3]):"",kt=[[St("\u09A7\u09B0\u09A8","Type"),St(fn[0],fn[1])],[St("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Road"),Fe]],Ct=St("\u09A8\u09BE\u09AE\u099F\u09BE \u0993\u09AA\u09C7\u09A8\u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u099F\u09AE\u09CD\u09AF\u09BE\u09AA \u09A5\u09C7\u0995\u09C7 \u09A8\u09C7\u0993\u09AF\u09BC\u09BE\u0964 \u09A6\u09CB\u0995\u09BE\u09A8 \u09AC\u09A6\u09B2\u09C7 \u0997\u09BF\u09AF\u09BC\u09C7 \u09A5\u09BE\u0995\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964","The name comes from OpenStreetMap. The shop may have changed since.")}else if(N.kind==="h")lt=St(N.n[0],N.n[1]),wt=St(N.n[2],N.n[3]),kt=[[St("\u09AB\u09C1\u099F\u09AA\u09BE\u09A4","Footpath"),Fe]],Ct=St("\u09A6\u09CB\u0995\u09BE\u09A8\u0997\u09C1\u09B2\u09CB \u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6-\u098F\u09B0 \u09AB\u09C1\u099F\u09AA\u09BE\u09A4\u09C7\u09B0 \u09AE\u09A4\u09CB \u0995\u09B0\u09C7 \u09B8\u09BE\u099C\u09BE\u09A8\u09CB, \u0995\u09CB\u09A8\u09CB \u09A8\u09BF\u09B0\u09CD\u09A6\u09BF\u09B7\u09CD\u099F \u09A6\u09CB\u0995\u09BE\u09A8 \u09A8\u09AF\u09BC\u0964","Set out the way the Mirpur 10 footpath looks, not a particular stall.");else if(N.kind==="a"){lt=St(...N.op),wt=N.st==="fly"?St(...N.job):St("\u09A8\u09C7\u09AE\u09C7 \u0997\u09C7\u099B\u09C7","landed");let Ie=[["\u09AA\u09C2\u09B0\u09CD\u09AC","east"],["\u0989\u09A4\u09CD\u09A4\u09B0-\u09AA\u09C2\u09B0\u09CD\u09AC","north-east"],["\u0989\u09A4\u09CD\u09A4\u09B0","north"],["\u0989\u09A4\u09CD\u09A4\u09B0-\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","north-west"],["\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","west"],["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3-\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","south-west"],["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3","south"],["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3-\u09AA\u09C2\u09B0\u09CD\u09AC","south-east"]][(Math.round(N.h/.7854)%8+8)%8];ct=`<p class="plate" style="background:${N.col};color:#fff"><span>${St("\u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09C7\u09B6\u09A8","Registration")} *</span><b>${N.reg}</b></p>`,kt=[[St("\u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),`${Je(Math.round(N.y))} ${St("\u09AE\u09BF","m")}`],[St("\u0997\u09A4\u09BF","Speed"),`${Je(Math.round(N.v*3.6))} ${St("\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE","km/h")}`],[St("\u09AF\u09BE\u099A\u09CD\u099B\u09C7","Heading"),St(...Ie)],...N.crew.map(fn=>[St(fn[0],fn[1]),`${St(fn[2],fn[3])}<small>${St("\u09AC\u09CD\u09AF\u09BE\u099C","Badge")} ${Vr==="bn"?fn[4]:fn[4].replace(/[০-৯]/g,Fu=>"\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF".indexOf(Fu))}</small>`])],Ct=St("* \u0995\u09BE\u09B2\u09CD\u09AA\u09A8\u09BF\u0995\u0964 \u09A8\u09BE\u09AE, \u09AC\u09CD\u09AF\u09BE\u099C \u0986\u09B0 \u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09C7\u09B6\u09A8 \u09A8\u09AE\u09CD\u09AC\u09B0 \u09AC\u09BE\u09A8\u09BE\u09A8\u09CB, \u09AC\u09BE\u09B8\u09CD\u09A4\u09AC\u09C7\u09B0 \u0995\u09BE\u09B0\u0993 \u09A8\u09AF\u09BC\u0964","* Fictional (kalponik). Names, badges and registration are made up and belong to no real person or aircraft.")}else lt=St("\u09AE\u09C7\u099F\u09CD\u09B0\u09CB\u09B0\u09C7\u09B2, \u098F\u09AE\u0986\u09B0\u099F\u09BF \u09B2\u09BE\u0987\u09A8 \u09EC","Metro, MRT Line 6"),wt=N.st==="dwell"?St("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7 \u09A6\u09BE\u0981\u09A1\u09BC\u09BF\u09AF\u09BC\u09C7","stopped at Mirpur 10"):St("\u099A\u09B2\u099B\u09C7","moving"),kt=[[St("\u0997\u09A4\u09BF","Speed"),`<b>${Je(Math.round(N.v*3.6))}</b> ${St("\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE","km/h")}`],[St("\u09AF\u09BE\u099A\u09CD\u099B\u09C7","Heading for"),N.dir>0?St("\u0995\u09BE\u099C\u09C0\u09AA\u09BE\u09A1\u09BC\u09BE","Kazipara"):St("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E7","Mirpur 11")],[St("\u09AF\u09BE\u09A4\u09CD\u09B0\u09C0","On board"),Je(N.pax)]],Dt=`<div class="bogie"><p>${St("\u0995\u09CB\u09A8 \u0995\u09CB\u099A\u09C7 \u0989\u09A0\u09AC\u09C7\u09A8?","Which coach?")}</p><button type="button" data-cab>${St("\u099A\u09BE\u09B2\u0995","Driver")}</button>${[1,2,3,4,5,6].map(Ie=>`<button type="button" data-n="${Ie}"${Ie===1?' class="w"':""}>${Je(Ie)}</button>`).join("")}</div>`;let Xe=`${ct}<h2>${lt}</h2><p class="st">${wt}</p><dl>${kt.map(Ie=>T(...Ie)).join("")}</dl>${Dt}${Ct?`<p class="note">${Ct}</p>`:""}`,zn=N.kind==="t"?Xe.replace(/<b>.*?<\/b>/,""):Xe;if(N.kind!=="t"||yt!==zn)he("#card-b").innerHTML=Xe,yt=zn;else{let Ie=he("#card-b dd b"),fn=Xe.match(/<dd><b>(.*?)<\/b>/);Ie&&fn&&(Ie.textContent=fn[1])}he("#c-follow").hidden=N.kind==="s"||N.kind==="h"||B.on,he("#c-follow").textContent=Nt?St("\u099B\u09C7\u09A1\u09BC\u09C7 \u09A6\u09BF\u09A8","Stop following"):St("\u09AA\u09BF\u099B\u09C1 \u09A8\u09BF\u09A8","Follow"),he("#c-next").textContent=St("\u09AA\u09B0\u09C7\u09B0\u099F\u09BF","Next")}let bt=I=>I<1e3?`${Je(Math.round(I))} ${St("\u09AE\u09BF","m")}`:`${Je((I/1e3).toFixed(1))} ${St("\u0995\u09BF\u09AE\u09BF","km")}`;he("#card-b").addEventListener("click",I=>{let N=I.target.closest("button");if(!N||!Et)return;let lt=Et;N.dataset.n?z("coach",{train:lt,n:+N.dataset.n}):z("cab",{train:lt})});function It(I,N=!0){if(Oe&&at(!0),j(!1),yt="",Et=I,Yt.hidden=!I,We.classList.toggle("carded",!!I),!I){Nt=!1;return}if(I.kind==="d"&&!zt.has(I.id)&&(zt.add(I.id),rl("town-dogs",JSON.stringify([...zt])),H()),I.kind==="s"||I.kind==="h"){if(Nt=!1,!B.on){let lt=I.kind==="s"?[I.nx,I.nz]:[Math.cos(I.h),-Math.sin(I.h)],wt=I.kind==="s"?I.y:1.2,kt=I.kind==="s"?17:10,ct=I.kind==="s"?.32:.5;rt({t:new V(I.x,wt,I.z),p:new V(I.x+(lt[0]+lt[1]*ct)*kt,wt+kt*.34,I.z+(lt[1]-lt[0]*ct)*kt)},1300)}}else At(N&&!B.on);vt()}function At(I){if(Nt=I&&!!Et,Nt){let N=Et,lt=(N.y||0)+1.4,wt=N.kind==="a"?N.ty==="heli"?52:120:N.kind==="t"?95:N.kind==="v"?N.k==="bus"||N.k==="truck"?42:26:N.kind==="d"?14:18;x/_<.8&&(N.kind==="a"||N.kind==="t")&&(wt*=1.55),Y=!0;let kt=N.kind==="a"?N.h+2.3:N.kind==="t"?N.h+2.5:N.h+Math.PI+.42,ct=new V(Math.cos(kt),0,-Math.sin(kt)),Ct=N.kind==="a"?.36:N.kind==="t"?.42:.52,Dt={t:new V(N.x,lt,N.z),p:new V(N.x+ct.x*Math.cos(Ct)*wt,lt+Math.sin(Ct)*wt,N.z+ct.z*Math.cos(Ct)*wt)};Dt.live=N,rt(Dt,1300)}vt()}he("#c-follow").onclick=()=>At(!Nt),he("#c-close").onclick=()=>It(null),he("#c-next").onclick=A;function A(){if(!Et)return It(h.V.find(wt=>wt.k==="rick"&&wt.v>1)||h.V[0]);let I=Et.kind==="v"?h.V:Et.kind==="p"?h.P:Et.kind==="d"?h.dogs:Et.kind==="s"?l.shops:Et.kind==="h"?l.stalls:Et.kind==="a"?h.air.filter(wt=>wt.st==="fly"||wt===Et):h.trains.filter(wt=>wt.st!=="wait");if(!I.length)return;let N=I.indexOf(Et),lt=Et.kind==="v"?Et.k:0;for(let wt=1;wt<=I.length;wt++){let kt=I[(N+wt)%I.length];if(!lt||kt.k===lt){It(kt);return}}}let H=()=>{he("#b-dog b").textContent=`${Je(zt.size)}/${Je(9)}`,he("#b-dog").setAttribute("aria-label",St(`\u09AA\u09A5\u09C7\u09B0 \u0995\u09C1\u0995\u09C1\u09B0 \u0996\u09C1\u0981\u099C\u09C1\u09A8, \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8 ${zt.size} / \u09EF`,`Find the street dogs, ${zt.size} of 9 found`))};he("#b-dog").onclick=()=>{let I=h.dogs.filter(N=>!zt.has(N.id));It((I.length?I:h.dogs)[Math.random()*(I.length||9)|0])};let J=he("#veil"),O=he("#ride"),it=0,E=I=>{j(!1),J.classList.add("on"),clearTimeout(it),it=setTimeout(()=>{I(),it=setTimeout(()=>J.classList.remove("on"),140)},hi?30:280)};function z(I,N={}){E(()=>{It(null),Oe&&at(!0),W=null,Nt=!1,g.enabled=!1,B.enter(I,N),We.classList.add("inside"),We.dataset.in=I,He.hidden=!0,pt(),history.replaceState(null,"","#"+{coach:"coach",cab:"driver",station:"station",street:"footpath"}[I])}),Hr("tool:town-"+I)}function $(){E(()=>{let I=B.on,N=B.tr,lt=B.leave();We.classList.remove("inside"),delete We.dataset.in,It(null),s.up.set(0,1,0),g.enabled=!0;let wt=I==="coach"||I==="cab"?w(N.x,13,N.z,58,26,150):I==="station"?w(l.st.cx,6,l.st.cz,58,28,190):w(lt.x,0,lt.z,28,40,120);g.target.copy(wt.t),s.position.copy(wt.p),Y=!0,history.replaceState(null,"",location.pathname),pt()})}let q=null,st=(I,N,lt,wt,kt="")=>`<button type="button" data-k="${I}"${wt!==void 0?` aria-pressed="${!!wt}"`:""}${kt?` class="${kt}"`:""}>${St(N,lt)}</button>`;function pt(){let I=B.on;if(!I){O.hidden=!0;return}O.hidden=!1;let N="";I==="coach"||I==="cab"?N=`<span class="g"><em>${St("\u0995\u09CB\u099A","Coach")}</em>${st("cab","\u099A\u09BE\u09B2\u0995","Driver",I==="cab")}${[1,2,3,4,5,6].map(lt=>`<button type="button" data-n="${lt}" aria-pressed="${I==="coach"&&B.n===lt}" aria-label="${St("\u0995\u09CB\u099A","Coach")} ${Je(lt)}">${Je(lt)}</button>`).join("")}</span><span class="g">${I==="coach"?st("l","\u09AC\u09BE\u0981 \u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Left window")+st("r","\u09A1\u09BE\u09A8 \u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Right window"):""}${st("off","\u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7 \u09A8\u09BE\u09AE\u09C1\u09A8","Get off here",void 0,"dw")}</span>`:I==="station"?N=`<span class="g">${st("hall","\u099F\u09BF\u0995\u09BF\u099F \u0998\u09B0","Ticket hall",B.at==="hall")}${st("ticket","\u099F\u09BF\u0995\u09BF\u099F \u09AE\u09C7\u09B6\u09BF\u09A8","Ticket machines",B.at==="ticket")}${st("south","\u09AE\u09A4\u09BF\u099D\u09BF\u09B2\u09C7\u09B0 \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE","Motijheel platform",B.at==="south")}${st("north","\u0989\u09A4\u09CD\u09A4\u09B0\u09BE\u09B0 \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE","Uttara platform",B.at==="north")}</span><span class="g">${st("board",q?"\u099F\u09CD\u09B0\u09C7\u09A8 \u098F\u09B2\u09C7\u0987 \u0989\u09A0\u09AC\u09C7\u09A8":"\u099F\u09CD\u09B0\u09C7\u09A8\u09C7 \u0989\u09A0\u09C1\u09A8",q?"Boarding when it stops":"Board the train",!!q)}</span>`:N=`<span class="g">${st("stall","\u09AA\u09B0\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","Next stall")}${st("st","\u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7 \u09A2\u09C1\u0995\u09C1\u09A8","Into the station")}</span>`,O.innerHTML=N+st("x","\u09AE\u09BE\u09A8\u099A\u09BF\u09A4\u09CD\u09B0\u09C7 \u09AB\u09BF\u09B0\u09C1\u09A8","Back to the map",void 0,"out"),he("#say").dataset.k=""}O.addEventListener("click",I=>{let N=I.target.closest("button");if(!N)return;let lt=N.dataset.k;if(te(),N.dataset.n)return E(()=>{B.enter("coach",{train:B.tr,n:+N.dataset.n}),pt()});if(lt==="cab")return z("cab",{train:B.tr});if(lt==="l"||lt==="r"){let wt=Math.PI/2*(lt==="l"?1:-1);return E(()=>{B.p.set(.3,B.p.y,lt==="l"?.35:-.35),B.yaw=wt,B.pitch=-.06})}if(lt==="off")return z("station",{at:B.tr.dir>0?"south":"north"});if(lt==="x")return q=null,$();if(lt==="st")return z("station");if(lt==="stall"){let wt=l.stalls.filter(ct=>Math.hypot(ct.x+4,ct.z+16)<230),kt=wt.indexOf(B.stall);return B.stall=wt[(kt+1+(Math.random()*6|0))%wt.length],E(()=>B.enter("street",{stall:B.stall}))}if(lt==="board"){let wt=B.p.y>11.5?B.p.z<0?1:-1:h.eta(1)<h.eta(-1)?1:-1;if(q=q?null:{dir:wt},q){let kt=h.trains[wt>0?0:1];if(kt.st==="wait"&&(kt.t=Math.min(kt.t,.1)),B.p.y<11.5)return E(()=>{B.enter("station",{at:wt>0?"south":"north"}),pt()})}return pt()}E(()=>{B.enter("station",{at:lt}),pt()})});let gt="";function xt(){let I=B.on,N=he("#say"),lt="";if(I==="coach"||I==="cab"){let wt=B.tr,kt=wt.st+wt.done;We.classList.toggle("dwell",wt.st==="dwell"),kt!==gt&&(wt.st==="dwell"&&U.chime(),gt=kt);let ct=wt.dir>0?["\u09AE\u09A4\u09BF\u099D\u09BF\u09B2","Motijheel"]:["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0","Uttara North"],Ct=B.nx||or[5];lt=B.veil>.7?St("\u09AE\u09CD\u09AF\u09BE\u09AA \u098F\u0996\u09BE\u09A8\u09C7\u0987 \u09B6\u09C7\u09B7\u0964 \u099F\u09CD\u09B0\u09C7\u09A8 \u0986\u09AC\u09BE\u09B0 \u0998\u09C1\u09B0\u09C7 \u0986\u09B8\u099B\u09C7\u0964","The map ends here. The train is coming round again."):wt.st==="dwell"?St("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6\u0964 \u09A6\u09B0\u099C\u09BE \u09AC\u09BE\u0981 \u09A6\u09BF\u0995\u09C7 \u0996\u09C1\u09B2\u09C7\u099B\u09C7\u0964","Mirpur 10. Doors are open on the left."):St(`\u09AA\u09B0\u09C7\u09B0 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8 ${Ct[0]}, ${Nn(Math.round(wt.v*3.6))} \u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE`,`Next station ${Ct[1]}, ${Math.round(wt.v*3.6)} km/h`),I==="coach"&&B.n===1&&(lt+=St(" \xB7 \u09AE\u09B9\u09BF\u09B2\u09BE \u0995\u09CB\u099A"," \xB7 women's coach"))}else if(I==="station"){let wt=h.eta(1),kt=h.eta(-1),ct=Ct=>Ct<=0?St("\u098F\u0996\u09A8 \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE\u09C7","at the platform"):St(`${Nn(Math.round(Ct))} \u09B8\u09C7\u0995\u09C7\u09A8\u09CD\u09A1\u09C7`,`in ${Math.round(Ct)} s`);if(lt=St(`\u09AE\u09A4\u09BF\u099D\u09BF\u09B2\u09C7\u09B0 \u099F\u09CD\u09B0\u09C7\u09A8 ${ct(wt)}, \u0989\u09A4\u09CD\u09A4\u09B0\u09BE\u09B0 \u099F\u09CD\u09B0\u09C7\u09A8 ${ct(kt)}`,`Motijheel train ${ct(wt)}, Uttara train ${ct(kt)}`),q&&h.trains[q.dir>0?0:1].st==="dwell"){let Ct=h.trains[q.dir>0?0:1];q=null,z("coach",{train:Ct,n:3})}}else lt=St("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6-\u098F\u09B0 \u09AB\u09C1\u099F\u09AA\u09BE\u09A4\u0964 \u09A6\u09CB\u0995\u09BE\u09A8\u09C7 \u0995\u09CD\u09B2\u09BF\u0995 \u0995\u09B0\u09B2\u09C7 \u09A8\u09BE\u09AE \u09A6\u09C7\u0996\u09BE \u09AF\u09BE\u09AC\u09C7\u0964","The Mirpur 10 footpath. Click a shop to see its name.");B.since<6&&I!=="cab"&&(lt=da?St("\u0986\u0999\u09C1\u09B2 \u099F\u09C7\u09A8\u09C7 \u099A\u09BE\u09B0\u09A6\u09BF\u0995\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8, \u09A4\u09C0\u09B0\u09C7 \u099A\u09BE\u09AA \u09A6\u09BF\u09AF\u09BC\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Drag to look around, hold the arrows to walk"):St("\u099F\u09C7\u09A8\u09C7 \u099A\u09BE\u09B0\u09A6\u09BF\u0995\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8, W A S D \u09AC\u09BE \u09B8\u09CD\u0995\u09CD\u09B0\u09B2 \u0995\u09B0\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Drag to look around, W A S D or scroll to walk")),N.textContent!==lt&&(N.textContent=lt)}{let I=he("#walk");for(let N of I.querySelectorAll("button")){let lt=+N.dataset.d;N.addEventListener("pointerdown",wt=>{wt.preventDefault(),B.mv=lt;try{N.setPointerCapture(wt.pointerId)}catch{}});for(let wt of["pointerup","pointercancel","lostpointercapture"])N.addEventListener(wt,()=>{B.mv=0});N.addEventListener("contextmenu",wt=>wt.preventDefault())}}let et=he("#menu"),L=he("#b-ex");function j(I){et.hidden!==!I&&(et.hidden=!I,L.setAttribute("aria-expanded",I),We.classList.toggle("menued",I))}L.onclick=()=>{te(),Oe&&at(!0),Et&&It(null),j(et.hidden)};let Q=I=>{j(!1);let N=h.air.find(lt=>lt.ty===I&&lt.st==="fly"&&lt.s<lt.len*.75);N||(N=h.air.find(lt=>lt.ty===I&&lt.st==="wait")||h.air.find(lt=>lt.ty===I),h.launch(N),N.s=N.len*(I==="heli"?.16:.3),h.fly(.02)),It(N),Hr("tool:town-"+I)},Mt={coach:()=>{let I=h.trains.filter(N=>N.st!=="wait"&&!(N.done&&N.st==="run"));z("coach",{train:I[0]||h.trains[0],n:3})},cab:()=>{let I=h.trains.filter(N=>N.st!=="wait"&&!(N.done&&N.st==="run"));z("cab",{train:I[0]||h.trains[0]})},station:()=>z("station"),street:()=>z("street"),heli:()=>Q("heli"),plane:()=>Q("plane")};wi("[data-act]").forEach(I=>{I.onclick=()=>{te(),Mt[I.dataset.act]()}});let _t=!1,Ut=he("#b-snd"),Bt=()=>{Ut.setAttribute("aria-pressed",U.on),We.classList.toggle("snd",U.on)};function te(){_t||ol("town-sound","1")==="0"||(_t=!0,U.start(),Bt())}Ut.onclick=()=>{_t=!0,U.on?U.stop():U.start(),rl("town-sound",U.on?"1":"0"),Bt()};function re(I,N){let lt=null,wt=1e9,kt=(ct,Ct,Dt)=>{if(nt.set(ct.x,Ct,ct.z).project(s),nt.z>1)return;let Ot=(nt.x*.5+.5)*x,$t=(-nt.y*.5+.5)*_,jt=Math.hypot(Ot-I,$t-N),Fe=s.position.distanceTo(nt.set(ct.x,Ct,ct.z)),Xe=Dt*_/(2*Math.tan(s.fov*Math.PI/360)*Fe),zn=Math.max(da?24:13,Xe);jt<zn&&jt/zn*40+Fe*.02<wt&&(wt=jt/zn*40+Fe*.02,lt=ct)};for(let ct of h.V)kt(ct,1.2,ct.L*.55);if(s.position.distanceTo(g.target)<420)for(let ct of h.P)kt(ct,(ct.y||0)+1,1.1);for(let ct of h.dogs)kt(ct,.6,1.4);for(let ct of h.air)ct.st==="fly"&&kt(ct,ct.y+3,ct.ty==="heli"?9:24);if(B.on||s.position.distanceTo(g.target)<300){for(let ct of l.stalls)kt(ct,1.3,1.25);if(!lt)for(let ct of l.shops)(s.position.x-ct.x)*ct.nx+(s.position.z-ct.z)*ct.nz>1&&kt(ct,ct.y,1.15)}for(let ct of h.trains)if(ct.st!=="wait")for(let Ct=-2;Ct<=2;Ct++){let Dt=h.rail(Math.max(0,Math.min(h.ml,ct.s+Ct*22)),0),Ot={x:Dt[0],z:Dt[1]},$t=lt;kt(Ot,15,11),lt===Ot?lt=ct:lt=$t===lt?lt:$t}return lt}let se=I=>{if(I.kind!=="s"&&I.kind!=="h")return!0;nt.set(I.x,I.kind==="s"?I.y:1.4,I.z).sub(s.position);let N=nt.length();pe.set(s.position,nt.normalize()),pe.far=N-2.5;let lt=pe.intersectObjects(l.blocks,!1);return pe.far=1/0,!lt.length},pe=new Ho,ce=new Rn(new V(0,1,0),0),Me=new Xt,tn=(I,N)=>(Me.set(I/x*2-1,-(N/_)*2+1),pe.setFromCamera(Me,s),pe.ray.intersectPlane(ce,new V)),Ye=null,sn=null;wn.addEventListener("pointerdown",I=>{if(te(),j(!1),B.on){sn=[I.clientX,I.clientY,I.pointerId],B.drag=1,B.yv=0;try{wn.setPointerCapture(I.pointerId)}catch{}}Ye=[I.clientX,I.clientY,performance.now()],W&&!W.b.live&&(W=null,g.enabled=!0),We.classList.add("used")}),wn.addEventListener("pointermove",I=>{!B.on||!sn||sn[2]!==I.pointerId||(B.look(I.clientX-sn[0],I.clientY-sn[1]),sn[0]=I.clientX,sn[1]=I.clientY)});let Se=()=>{sn=null,B.drag=0};wn.addEventListener("pointercancel",Se),addEventListener("pointerup",Se),wn.addEventListener("pointerup",I=>{if(!Ye||Math.hypot(I.clientX-Ye[0],I.clientY-Ye[1])>7||performance.now()-Ye[2]>600)return;let N=Vi.getBoundingClientRect(),lt=I.clientX-N.left,wt=I.clientY-N.top,kt=re(lt,wt);if(kt&&se(kt))return It(kt);if(B.on)return Et?It(null):0;let ct=tn(lt,wt);if(ct){let[Ct,Dt]=D(ct.x,ct.z);if(Dt<Math.max(24,Ct.id==="stadium"?95:32)&&s.position.distanceTo(g.target)<900)return tt(Ct.id)}Et&&It(null)}),wn.addEventListener("dblclick",I=>{if(B.on)return;let N=Vi.getBoundingClientRect(),lt=tn(I.clientX-N.left,I.clientY-N.top);if(lt&&Math.abs(lt.x+70)<600&&Math.abs(lt.z+35)<560){let wt=Math.max(90,s.position.distanceTo(g.target)*.45),kt=s.position.clone().sub(g.target).normalize().multiplyScalar(wt);rt({t:lt,p:lt.clone().add(kt)},900)}});let He=he("#tip");if(!da){let I=0;wn.addEventListener("pointermove",N=>{if(N.buttons||performance.now()-I<60){N.buttons&&(He.hidden=!0);return}I=performance.now();let lt=Vi.getBoundingClientRect(),wt=N.clientX-lt.left,kt=N.clientY-lt.top,ct=re(wt,kt);wn.style.cursor=ct?"pointer":"";let Ct="";if(ct)Ct=ct.kind==="v"?`${St(li[ct.k][0],li[ct.k][1])}, ${ct.plate[0]} ${ct.plate[1]}`:ct.kind==="d"?St(ct.n[0],ct.n[1]):ct.kind==="t"?St("\u09AE\u09C7\u099F\u09CD\u09B0\u09CB\u09B0\u09C7\u09B2","Metro train"):ct.kind==="s"?St(ct.q[3]||ct.q[4],ct.q[4]||ct.q[3]):ct.kind==="h"?St(ct.n[0],ct.n[1]):ct.kind==="a"?`${St(ct.op[0],ct.op[1])}, ${ct.reg}`:St(...ct.act);else if(!B.on&&s.position.distanceTo(g.target)<900){let Dt=tn(wt,kt);if(Dt){let Ot=l.near(Dt.x,Dt.z,l.edges,12);if(Ot[1]&&Ot[0]<.5&&Ot[1].n>=0){let $t=l.names[Ot[1].n];Ct=$t[0]?`${$t[0]}, ${$t[1]}`:$t[1]}}}He.hidden=!Ct,Ct&&(He.textContent=Ct,He.style.transform=`translate(${Math.min(x-230,wt+14)}px,${kt+16}px)`)}),wn.addEventListener("pointerleave",()=>{He.hidden=!0})}let Un=he("#panel"),ge=he("#panel-b"),Oe=null,Vn=0,C=0;function tt(I,N=!0){let lt=Hn.find(jt=>jt.id===I);if(!lt)return;if(B.on){E(()=>{B.leave(),We.classList.remove("inside"),g.enabled=!0,pt();let jt=w(lt.x,0,lt.z,lt.az,lt.el+8,lt.d*2);g.target.copy(jt.t),s.position.copy(jt.p),tt(I,N)});return}j(!1),It(null);let wt=he("#story-"+I);ge.innerHTML="";let kt=wt.cloneNode(!0);kt.removeAttribute("id"),kt.querySelectorAll("[id]").forEach(jt=>jt.removeAttribute("id")),kt.querySelectorAll(".tomap").forEach(jt=>jt.remove());{let jt={metro:[["station","\u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u09AF\u09BE\u09A8","Go inside the station"],["coach","\u099F\u09CD\u09B0\u09C7\u09A8\u09C7 \u0989\u09A0\u09C1\u09A8","Ride the train"],["cab","\u099A\u09BE\u09B2\u0995\u09C7\u09B0 \u0986\u09B8\u09A8\u09C7 \u09AC\u09B8\u09C1\u09A8","Take the driver's seat"]],circle:[["street","\u09AB\u09C1\u099F\u09AA\u09BE\u09A4\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Walk the footpath"],["heli","\u09B9\u09C7\u09B2\u09BF\u0995\u09AA\u09CD\u099F\u09BE\u09B0 \u09A5\u09C7\u0995\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Follow a helicopter"]]}[I];if(jt){let Fe=document.createElement("div");Fe.className="doit",Fe.innerHTML=jt.map(Xe=>`<button type="button" data-a="${Xe[0]}" data-bn="${Xe[1]}" data-en="${Xe[2]}">${St(Xe[1],Xe[2])}</button>`).join(""),Fe.onclick=Xe=>{let zn=Xe.target.closest("button");zn&&(te(),zn.dataset.a==="heli"&&at(!0),Mt[zn.dataset.a]())},kt.querySelector("header").after(Fe)}}ge.append(kt),ge.append(dt(lt)),Un.hidden=!1,Oe=I,We.classList.add("paneled"),ge.scrollTop=0,wi("#strip a").forEach(jt=>{let Fe=jt.dataset.l===I;jt.toggleAttribute("aria-current",Fe)}),we.uFocus.value.set(lt.fx??lt.x,lt.fz??lt.z,lt.r),Vn=1;let ct=x>900,Ct=lt.d*(x/_<.8?1.75:1.08),Dt=w(lt.x,Math.min(12,lt.h*.3),lt.z,lt.az,lt.el,Ct),Ot=Dt.t.clone().sub(Dt.p).setY(0).normalize(),$t=new V(-Ot.z,0,Ot.x);if(ct){let jt=Ct*.17;Dt.t.addScaledVector($t,jt),Dt.p.addScaledVector($t,jt)}else{let jt=Ct*.24;Dt.t.addScaledVector(Ot,-jt),Dt.p.addScaledVector(Ot,-jt)}rt(Dt,1700),N&&history.replaceState(null,"","#"+I),Hr("tool:town-"+I.slice(0,18))}function at(I){Oe&&(Un.hidden=!0,Oe=null,We.classList.remove("paneled"),Vn=0,wi("#strip a").forEach(N=>N.removeAttribute("aria-current")),I||rt(R(),1500),history.replaceState(null,"",location.pathname))}function dt(I){let N=(F1-I.z/110750).toFixed(5),lt=(B1+I.x/101800).toFixed(5),wt=document.createElement("section");wt.className="where";let kt=t.poi.map(Ot=>[Math.hypot(Ot[0]-I.x,Ot[1]-I.z),Ot]).filter(Ot=>Ot[0]>14&&Ot[0]<320&&/school|health|faith|bank|food|bus|hall/.test(Ot[1][2])).sort((Ot,$t)=>Ot[0]-$t[0]),ct=[],Ct={};for(let[Ot,$t]of kt)if(Ct[$t[2]]=(Ct[$t[2]]||0)+1,!(Ct[$t[2]]>2)&&(ct.push([Ot,$t]),ct.length>6))break;let Dt=Hn.filter(Ot=>Ot!==I).map(Ot=>[Math.hypot(Ot.x-I.x,Ot.z-I.z),Ot]).sort((Ot,$t)=>Ot[0]-$t[0]).slice(0,3);return wt.innerHTML=`<h3>${St("\u0995\u09CB\u09A5\u09BE\u09AF\u09BC","Where it is")}</h3><p>${Je(N)}, ${Je(lt)}</p><button type="button" class="osm">${St("\u0993\u09AA\u09C7\u09A8\u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u099F\u09AE\u09CD\u09AF\u09BE\u09AA\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Show on OpenStreetMap")}</button><h3>${St("\u09B9\u09BE\u0981\u099F\u09BE \u09A6\u09C2\u09B0\u09A4\u09CD\u09AC\u09C7","Within a short walk")}</h3><ul class="near">${Dt.map(([Ot,$t])=>`<li><button type="button" data-go="${$t.id}">${St(...$t.t)}</button><span>${Je(Math.round(Ot/5)*5)} ${St("\u09AE\u09BF","m")}</span></li>`).join("")}${ct.map(([Ot,$t])=>`<li><span>${ht(St($t[4]||$t[3],$t[3]))}</span><span>${Je(Math.round(Ot/5)*5)} ${St("\u09AE\u09BF","m")}</span></li>`).join("")}</ul>`,wt.querySelectorAll("[data-go]").forEach(Ot=>Ot.onclick=()=>tt(Ot.dataset.go)),wt.querySelector(".osm").onclick=Ot=>{let jt=document.createElement("iframe");jt.title="OpenStreetMap",jt.loading="lazy",jt.src=`https://www.openstreetmap.org/export/embed.html?bbox=${+lt-.0016*1.4}%2C${+N-.0016}%2C${+lt+.0016*1.4}%2C${+N+.0016}&layer=mapnik&marker=${N}%2C${lt}`,Ot.target.replaceWith(jt)},wt}let ht=I=>I.replace(/[&<>"]/g,N=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[N]);he("#b-more").onclick=I=>{I.preventDefault(),he("#stories").scrollIntoView({behavior:hi?"auto":"smooth"})},he("#p-close").onclick=()=>at();let Ft=I=>{let N=Hn.findIndex(lt=>lt.id===Oe);tt(Hn[(N+I+Hn.length)%Hn.length].id)};he("#p-next").onclick=()=>Ft(1),he("#p-prev").onclick=()=>Ft(-1),wi("#strip a[data-l]").forEach(I=>I.onclick=N=>{N.preventDefault(),tt(I.dataset.l)}),wi(".tomap").forEach(I=>{I.hidden=!1,I.onclick=()=>{scrollTo({top:0,behavior:hi?"auto":"smooth"}),tt(I.dataset.l)}});let Gt=I=>{let N=s.position.clone().sub(g.target),lt=Math.max(g.minDistance,Math.min(g.maxDistance,N.length()*I));rt({t:g.target.clone(),p:g.target.clone().add(N.setLength(lt))},380)};he("#b-in").onclick=()=>Gt(.6),he("#b-out").onclick=()=>Gt(1.65);let Kt=()=>{if(B.on)return $();j(!1),It(null),Oe?at():rt(R(),1400)};he("#b-home").onclick=Kt,he("#b-day").onclick=()=>{Tt(!mt),Hr("tool:town-night")};function Qt(I){if(Vr=I,We.dataset.l=I,rl("town-lang",I),wi("#b-lang button").forEach(N=>N.setAttribute("aria-pressed",N.dataset.v===I)),wi("[data-bn]").forEach(N=>{N.textContent=I==="bn"?N.dataset.bn:N.dataset.en}),wi("[data-abn]").forEach(N=>{let lt=I==="bn"?N.dataset.abn:N.dataset.aen;N.setAttribute("aria-label",lt),N.title=lt}),ue(),H(),Wt(),yt="",vt(),pt(),Oe){let N=ge.scrollTop,lt=Oe,wt=W,kt=Hn.find(ct=>ct.id===lt);ge.lastChild.replaceWith(dt(kt)),ge.scrollTop=N}}wi("#b-lang button").forEach(I=>I.onclick=()=>Qt(I.dataset.v));let Jt={};addEventListener("keydown",I=>{if(I.metaKey||I.ctrlKey||I.altKey||/input|textarea|select/i.test(I.target.tagName)||scrollY>_*.6)return;let N=I.key.toLowerCase();if(B.on){if(N==="escape")return $();/^(w|a|s|d|q|e|arrow.*)$/.test(N)&&(B.keys[N]=1,I.preventDefault());return}if(N==="escape"&&!et.hidden)return j(!1);if(["w","a","s","d","q","e"].includes(N))Jt[N]=1,Nt&&At(!1),W&&!W.b.live&&(W=null,g.enabled=!0);else if(N==="f"&&Et)At(!Nt);else if(N==="n")Et?A():Tt(!mt);else if(N==="escape")Et?It(null):Oe&&at();else if(N==="+"||N==="=")Gt(.7);else if(N==="-")Gt(1.4);else return;We.classList.add("used")}),addEventListener("keyup",I=>{Jt[I.key.toLowerCase()]=0,B.keys[I.key.toLowerCase()]=0}),addEventListener("blur",()=>{for(let I in Jt)Jt[I]=0;B.keys={}}),g.addEventListener("start",()=>{Y=!1,Nt&&W&&W.b.live&&(W=null,g.enabled=!0)}),Qt(Vr),Hr("tool:mirpur-10");let ne=!0,oe=!0,Ee=performance.now(),$e=16,ze=0,En=0;new IntersectionObserver(I=>{oe=I[0].isIntersecting,ne=oe&&!document.hidden,Ee=performance.now()},{threshold:.02}).observe(Vi),document.addEventListener("visibilitychange",()=>{ne=oe&&!document.hidden,Ee=performance.now()}),we.uGrow.value=hi?1.2:0;let ee=hi?1.2:0,Wr=0,Te=()=>{e.shadowMap.needsUpdate=!0};for(let I=0;I<40;I++)h.step(.1);let On=[0,0,0],ar=0,ui=!1,Gi=0,Le=new V(-70,0,-35),me=new V;function Wi(I){if(ee<1.2&&(ee=Math.min(1.2,ee+I/2.1),we.uGrow.value=ee,Te()),C+=(Vn-C)*(1-Math.exp(-I*(hi?60:4.2))),Math.abs(Vn-C)<.002&&(C=Vn),C!==we.uFold.value&&(we.uFold.value=C,Te()),K!==mt&&(K+=(mt-K)*(1-Math.exp(-I*3.2)),Math.abs(K-mt)<.004&&(K=mt)),we.uN.value=K,n.background.copy(r).lerp(o,K),l.roadText.color.setRGB(1-K*.45,1-K*.42,1-K*.3),we.uT.value+=I,h.step(Math.min(I,.05)),h.sync(K,Math.min(1,s.position.distanceTo(g.target)/1400)),B.near=!B.on&&s.position.distanceTo(g.target)<420&&Math.hypot(g.target.x-l.st.cx,g.target.z-l.st.cz)<260,B.update(I),J.style.opacity=B.on&&B.veil>0?B.veil:"",!B.on){if(W){W.k=Math.min(1,W.k+I*1e3/W.ms);let ct=ut(W.k);if(W.b.live){let Dt=W.b.live,Ot=(Dt.y||0)+1.4;me.set(Dt.x,Ot,Dt.z).sub(W.b.t),W.b.t.add(me),W.b.p.add(me)}g.target.lerpVectors(W.a.t,W.b.t,ct),s.position.lerpVectors(W.a.p,W.b.p,ct);let Ct=Math.sin(Math.PI*ct)*Math.min(70,W.a.t.distanceTo(W.b.t)*.16);if(s.position.y+=Ct,s.lookAt(g.target),W.k>=1){let Dt=W.cb;W=null,g.enabled=!0,Dt&&Dt()}}else if(Nt&&Et){if(me.set(Et.x,(Et.y||0)+1.4,Et.z).sub(g.target),Et.kind==="a"&&Et.st!=="fly")It(null),rt(S(),2200);else if(me.length()>60)At(!0);else if(g.target.add(me),s.position.add(me),Y&&Et.kind==="v"&&Et.v>1){me.copy(s.position).sub(g.target);let ct=Et.h+Math.PI+.42,Ct=Math.atan2(-me.z,me.x),Dt=ct-Ct;Dt=Math.atan2(Math.sin(Dt),Math.cos(Dt)),me.applyAxisAngle(s.up,Dt*(1-Math.exp(-I*.9))),s.position.copy(g.target).add(me)}}if(!W){let ct=(Jt.w?1:0)-(Jt.s?1:0),Ct=(Jt.d?1:0)-(Jt.a?1:0),Dt=(Jt.q?1:0)-(Jt.e?1:0);if(ct||Ct){let Ot=g.target.clone().sub(s.position).setY(0).normalize(),$t=s.position.distanceTo(g.target)*I*.75;me.set(Ot.x*ct-Ot.z*Ct,0,Ot.z*ct+Ot.x*Ct).multiplyScalar($t),g.target.add(me),s.position.add(me)}if(Dt&&(me.copy(s.position).sub(g.target).applyAxisAngle(s.up,Dt*I*1.2),s.position.copy(g.target).add(me)),m){let Ot=Math.abs(m)<.002?m:m*(1-Math.exp(-I*10));m-=Ot;let $t=Math.exp(Ot),jt=s.position.distanceTo(g.target),Fe=Math.max(g.minDistance,Math.min(g.maxDistance,jt*$t));$t=Fe/jt;let Xe=Nt||$t>1?null:tn(d,y);(!Xe||Xe.distanceTo(g.target)>jt*1.1)&&(Xe=g.target),me.copy(g.target).sub(Xe).multiplyScalar($t).add(Xe),$t>1&&Fe>700&&!Nt&&me.lerp(R().t,Math.min(1,($t-1)*1.6));let zn=s.position.clone().sub(g.target).multiplyScalar($t);g.target.copy(me),s.position.copy(me).add(zn)}if(!(Nt&&Et&&Et.kind==="a")){let Ot=Math.max(-660,Math.min(520,g.target.x)),$t=Math.max(-590,Math.min(520,g.target.z)),jt=Math.max(0,Math.min(30,g.target.y));me.set(Ot,jt,$t).sub(g.target),me.lengthSq()>0&&(g.target.add(me),s.position.add(me))}g.update()}}let N;if(B.on)N=96,s.fov=Math.min(88,B.fov*(x/_<1?1.28:1)),s.near=.07,s.far=1900,s.clearViewOffset(),s.updateProjectionMatrix(),g.target.set(s.position.x+B.dir.x*34,0,s.position.z+B.dir.z*34);else{N=s.position.distanceTo(g.target),s.fov=32,s.near=Math.max(.5,Math.min(24,N*.04)),s.far=N+2600;let ct=pa&&Et?_*.17:0;X+=(ct-X)*(1-Math.exp(-I*5)),Math.abs(X)>.5?s.setViewOffset(x,_,0,X,x,_):(s.clearViewOffset(),s.updateProjectionMatrix())}let lt=Et&&(Et.kind==="s"||Et.kind==="h");if(Et&&!B.on&&(Nt||lt)){s.updateMatrixWorld(),nt.set(Et.x+(Et.kind==="s"?Et.nx*1.4:0),Et.kind==="s"?Et.y:(Et.y||0)+1.2,Et.z+(Et.kind==="s"?Et.nz*1.4:0)).applyMatrix4(s.matrixWorldInverse);let ct=lt?5.2:Et.kind==="t"||Et.kind==="a"?0:Et.kind==="v"?Et.L*.5+3.5:3.6;we.uCut.value.set(nt.x,nt.y,nt.z,we.uCut.value.w+(ct-we.uCut.value.w)*(1-Math.exp(-I*4)))}else we.uCut.value.w*=Math.exp(-I*6);{let ct=N<330&&ee>=1.2,Ct=g.target,Dt=ct?Math.max(75,Math.min(230,N*1.7)):0;(ct?!ui||Math.hypot(Ct.x-Le.x,Ct.z-Le.z)>Dt*.22||Dt>Gi*1.3||Dt<Gi*.6:ui)&&(Gi=Dt,ui=ct,Le.set(ct?Ct.x:-70,0,ct?Ct.z:-35),c.left=ct?-Dt:-760,c.right=ct?Dt:760,c.top=ct?Dt:620,c.bottom=ct?-Dt:-620,c.updateProjectionMatrix(),a.target.position.copy(Le),a.position.set(Le.x-350,620,Le.z+415),a.target.updateMatrixWorld(),a.updateMatrixWorld(),a.shadow.normalBias=ct?Dt*.0016:.9,Te())}l.tanks.visible=N<1100,l.lampsM.visible=N<800,l.polesM.visible=N<620;{let ct=ee>=1.2&&C<.02?Math.max(0,Math.min(1,(520-N)/260))*.55:0;l.wires.visible=ct>.01,l.wires.material.opacity=ct}{let ct=g.target,Ct=p?640:330;l.det.focus(ct.x,ct.z,N<Ct&&ee>=1?p?270:150:0)&&Te()}u.tilt=B.on||Nt?0:Math.max(0,Math.min(1,(N-60)/120))*(N>800?.8-Math.min(.5,(N-800)/1400):.8);let wt=B.on&&B.on!=="street";u.gl=wt?.25:1,u.ao=wt?0:B.on?.45:N>500?Math.max(.3,1-(N-500)/1100):1;for(let ct of l.stallM)ct.visible=N<900;h.plm.visible=N<420;for(let[ct,Ct,Dt,Ot]of il)ct.visible=N<Dt,Ct.visible=N>=Dt&&N<Ot;{let ct=g.target,Ct=N<260?150:0;(Ct!==On[2]||Ct&&Math.hypot(ct.x-On[0],ct.z-On[1])>30)&&(On=[ct.x,ct.z,Ct],l.focus(ct.x,ct.z,Ct))}h.dm.visible=N<700,B.station.visible=B.on?Math.hypot(s.position.x-l.st.cx,s.position.z-l.st.cz)<420:N<360;for(let ct in B.cm)B.cm[ct].visible=B.station.visible&&N<260;u.m.uniforms.uIn.value=B.on==="coach"||B.on==="cab"||B.on==="station"?1:0;{let ct=we.uCut.value.w>.02,Ct=ct?l.bcut:l.bmat;for(let Dt of l.blocks)Dt.userData.fine&&(Dt.visible=N<(p?1100:380)),Dt.userData.d=Dt.userData.c.distanceToSquared(s.position),Dt.material!==Ct&&(Dt.material=Ct);l.blocks.slice().sort((Dt,Ot)=>Dt.userData.d-Ot.userData.d).forEach((Dt,Ot)=>{Dt.renderOrder=-7+Ot*.01})}u.render(n,s),We.classList.toggle("zoomed",N<700);let kt=N<760;for(let ct of Vt){nt.copy(ct.v).project(s);let Ct=(nt.x*.5+.5)*x,Dt=(-nt.y*.5+.5)*_,Ot=nt.z<1&&Ct>-40&&Ct<x+40&&Dt>0&&Dt<_&&!Nt&&!Oe&&!B.on;ct.b.style.visibility=Ot?"":"hidden",Ot&&(ct.b.style.transform=`translate(${Ct.toFixed(1)}px,${Dt.toFixed(1)}px)`,ct.b.classList.toggle("nm",kt&&!pa))}B.on&&(ar-=I)<0&&(ar=.3,xt());{let ct=B.on?3:s.position.distanceTo(g.target),Ct=h.air,Dt=jt=>jt.st==="fly"?Math.hypot(jt.x-s.position.x,jt.y-s.position.y,jt.z-s.position.z):1e9,Ot=h.trains.reduce((jt,Fe)=>Fe.st==="wait"?jt:Math.min(jt,Math.hypot(Fe.x-s.position.x,13-s.position.y,Fe.z-s.position.z)),1e9),$t=B.on==="coach"||B.on==="cab";U.update(I,{near:Math.max(0,Math.min(1,1-(ct-20)/620)),night:K,inside:$t?"car":B.on==="station"?"hall":"",rail:$t?Math.min(1,B.tr.v/15):Math.max(0,1-Ot/110)*.7,v:$t?B.tr.v:13,heli:Math.max(...Ct.map(jt=>jt.ty==="heli"?Math.max(0,1-Dt(jt)/420)**2:0))*($t?.3:1),jet:Math.max(...Ct.map(jt=>jt.ty==="plane"?Math.max(0,1-Dt(jt)/1100)**1.5:0))*($t?.3:1)})}Et&&performance.now()-ot>400&&(ot=performance.now(),vt())}function un(I){if(requestAnimationFrame(un),!ne||window.__hold)return;let N=Math.max(0,Math.min(.1,(I-Ee)/1e3));if(Ee=I,Wi(N),$e+=(N*1e3-$e)*.05,ze+=N,ze>1.6&&(ze=0,ee>=1.2&&!W)){let lt=Math.min(1,M);$e>25?(u.samples?u.aa(0):b>lt+.01?(b=Math.max(lt,b*.86),F()):$e>40&&b>.72&&(b=Math.max(.72,b*.88),F()),En=-4):$e<13&&b<M&&En++>3&&(En=0,b=Math.min(M,b*1.12),F())}}window.__town={ins:B,inside:z,outside:$,snd:U,menu:j,air:Q,arrive:S,hud:pt,insTick:xt,T:l,sim:h,comp:u,scene:n,frame:Wi,cam:s,ctl:g,go:rt,openL:tt,closeL:at,select:It,setNight:Tt,setLang:Qt,pose:w,renderer:e,resize:F,U:we,setPR:I=>{b=M=I,F()},end:()=>{W&&(W.k=.9999),X=pa&&Et?_*.17:0,we.uCut.value.w=Et&&(Nt||Et.kind==="s"||Et.kind==="h")?5.2:0,C=Vn,K=mt,ee=1.19}},Wi(.001),ma.classList.add("gone"),setTimeout(()=>ma.remove(),900),We.classList.add("ready"),Ee=performance.now(),requestAnimationFrame(un);let Ei=location.hash.slice(1),Xr={coach:"coach",driver:"cab",station:"station",footpath:"street"};Hn.some(I=>I.id===Ei)?setTimeout(()=>tt(Ei,!1),hi?0:2300):Xr[Ei]?setTimeout(()=>Mt[Xr[Ei]](),hi?0:2e3):hi||setTimeout(()=>{!We.classList.contains("used")&&!Oe&&!Et&&!W&&!B.on&&et.hidden&&scrollY<80&&rt(S(),3600)},2500)}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
