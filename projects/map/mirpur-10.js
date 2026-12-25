(()=>{var $n={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ri={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yu=0,Jc=1,vu=2;var No=1,bu=2,pi=3,ei=0,mn=1,Sn=2;var Ii=0,Us=1,Kc=2,jc=3,Qc=4,Mr=5,mi=100,Mu=101,Su=102,tl=103,el=104,Sr=200,Ys=201,wu=202,Eu=203,Ki=204,ji=205,Tu=206,Au=207,Ru=208,Cu=209,Pu=210,Lu=211,Iu=212,Du=213,Uu=214,Nu=0,Ou=1,Fu=2,uo=3,zu=4,Bu=5,ku=6,Hu=7,Sc=0,Vu=1,Gu=2,Di=0,Wu=1,Xu=2,qu=3,Yu=4,$u=5,Zu=6;var Sh=300,Fs=301,zs=302,Ha=303,Va=304,Oo=306,Ga=1e3,Gn=1001,Wa=1002,ln=1003,nl=1004;var ca=1005;var hn=1006,Ju=1007;var fr=1008;var Ui=1009,Ku=1010,ju=1011,wc=1012,wh=1013,ti=1014,Li=1015,dr=1016,Eh=1017,Th=1018,$i=1020,Qu=1021,Wn=1023,tf=1024,ef=1025,Zi=1026,Bs=1027,nf=1028,Ah=1029,sf=1030,Rh=1031,Ch=1033,la=33776,ha=33777,ua=33778,fa=33779,il=35840,sl=35841,rl=35842,ol=35843,Ph=36196,al=37492,cl=37496,ll=37808,hl=37809,ul=37810,fl=37811,dl=37812,pl=37813,ml=37814,gl=37815,xl=37816,_l=37817,yl=37818,vl=37819,bl=37820,Ml=37821,da=36492,Sl=36494,wl=36495,rf=36283,El=36284,Tl=36285,Al=36286;var fo=2300,po=2301,pa=2302,Rl=2400,Cl=2401,Pl=2402;var Lh=3e3,Ji=3001,of=3200,Ec=3201,Ih=0,af=1,Dn="",Ke="srgb",Xn="srgb-linear",Tc="display-p3",Fo="display-p3-linear",mo="linear",Ee="srgb",go="rec709",xo="p3";var ds=7680;var Ll=519,cf=512,lf=513,hf=514,Dh=515,uf=516,ff=517,df=518,pf=519,Il=35044,ns=35048;var Dl="300 es",Xa=1035,gi=2e3,_o=2001,ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ul=1234567,cr=Math.PI/180,pr=180/Math.PI;function $s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function Ye(i,t,e){return Math.max(t,Math.min(e,i))}function Ac(i,t){return(i%t+t)%t}function mf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function gf(i,t,e){return i!==t?(e-i)/(t-i):0}function lr(i,t,e){return(1-e)*i+e*t}function xf(i,t,e,n){return lr(i,t,1-Math.exp(-e*n))}function _f(i,t=1){return t-Math.abs(Ac(i,t*2)-t)}function yf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function vf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function bf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Mf(i,t){return i+Math.random()*(t-i)}function Sf(i){return i*(.5-Math.random())}function wf(i){i!==void 0&&(Ul=i);let t=Ul+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ef(i){return i*cr}function Tf(i){return i*pr}function qa(i){return(i&i-1)===0&&i!==0}function Af(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rf(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),y=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*y,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*y,a*l);break;case"ZYZ":i.set(c*y,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ps(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function an(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Uh={DEG2RAD:cr,RAD2DEG:pr,generateUUID:$s,clamp:Ye,euclideanModulo:Ac,mapLinear:mf,inverseLerp:gf,lerp:lr,damp:xf,pingpong:_f,smoothstep:yf,smootherstep:vf,randInt:bf,randFloat:Mf,randFloatSpread:Sf,seededRandom:wf,degToRad:Ef,radToDeg:Tf,isPowerOfTwo:qa,ceilPowerOfTwo:Af,floorPowerOfTwo:yo,setQuaternionFromProperEuler:Rf,normalize:an,denormalize:Ps},qt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},le=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],y=n[8],_=s[0],m=s[3],d=s[6],x=s[1],g=s[4],v=s[7],b=s[2],E=s[5],C=s[8];return r[0]=o*_+a*x+c*b,r[3]=o*m+a*g+c*E,r[6]=o*d+a*v+c*C,r[1]=l*_+h*x+u*b,r[4]=l*m+h*g+u*E,r[7]=l*d+h*v+u*C,r[2]=f*_+p*x+y*b,r[5]=f*m+p*g+y*E,r[8]=f*d+p*v+y*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,y=e*u+n*f+s*p;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/y;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ma.makeScale(t,e)),this}rotate(t){return this.premultiply(ma.makeRotation(-t)),this}translate(t,e){return this.premultiply(ma.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ma=new le;function Nh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function vo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cf(){let i=vo("canvas");return i.style.display="block",i}var Nl={};function hr(i){i in Nl||(Nl[i]=!0,console.warn(i))}var Ol=new le().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Fl=new le().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),kr={[Xn]:{transfer:mo,primaries:go,toReference:i=>i,fromReference:i=>i},[Ke]:{transfer:Ee,primaries:go,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Fo]:{transfer:mo,primaries:xo,toReference:i=>i.applyMatrix3(Fl),fromReference:i=>i.applyMatrix3(Ol)},[Tc]:{transfer:Ee,primaries:xo,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Fl),fromReference:i=>i.applyMatrix3(Ol).convertLinearToSRGB()}},Pf=new Set([Xn,Fo]),pe={enabled:!0,_workingColorSpace:Xn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Pf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=kr[t].toReference,s=kr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return kr[i].primaries},getTransfer:function(i){return i===Dn?mo:kr[i].transfer}};function Ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ga(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ps,bo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ps===void 0&&(ps=vo("canvas")),ps.width=t.width,ps.height=t.height;let n=ps.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ps}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ns(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ns(e[n]/255)*255):e[n]=Ns(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lf=0,Mo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=$s(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xa(s[o].image)):r.push(xa(s[o]))}else r=xa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var If=0,Un=class i extends ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=hn,o=fr,a=Wn,c=Ui,l=i.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=$s(),this.name="",this.source=new Mo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(hr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ji?Ke:Dn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ga:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ga:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return hr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ke?Ji:Lh}set encoding(t){hr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Ji?Ke:Dn}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Sh;Un.DEFAULT_ANISOTROPY=1;var Oe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],y=c[9],_=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(y-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(y+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let g=(l+1)/2,v=(p+1)/2,b=(d+1)/2,E=(h+f)/4,C=(u+_)/4,G=(y+m)/4;return g>v&&g>b?g<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(g),s=E/n,r=C/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=G/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=C/r,s=G/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-y)*(m-y)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-y)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((l+p+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ya=class extends ni{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(hr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ji?Ke:Dn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Un(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Mo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Ya{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},So=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $a=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var En=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],y=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=y,t[e+3]=_;return}if(u!==_||c!==f||l!==p||h!==y){let m=1-a,d=c*f+l*p+h*y+u*_,x=d>=0?1:-1,g=1-d*d;if(g>Number.EPSILON){let b=Math.sqrt(g),E=Math.atan2(b,d*x);m=Math.sin(m*E)/b,a=Math.sin(a*E)/b}let v=a*x;if(c=c*m+f*v,l=l*m+p*v,h=h*m+y*v,u=u*m+_*v,m===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],y=r[o+3];return t[e]=a*y+h*u+c*p-l*f,t[e+1]=c*y+h*f+l*u-a*p,t[e+2]=l*y+h*p+a*f-c*u,t[e+3]=h*y-a*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),p=c(s/2),y=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*y,this._y=l*p*u-f*h*y,this._z=l*h*y+f*p*u,this._w=l*h*u-f*p*y;break;case"YXZ":this._x=f*h*u+l*p*y,this._y=l*p*u-f*h*y,this._z=l*h*y-f*p*u,this._w=l*h*u+f*p*y;break;case"ZXY":this._x=f*h*u-l*p*y,this._y=l*p*u+f*h*y,this._z=l*h*y+f*p*u,this._w=l*h*u-f*p*y;break;case"ZYX":this._x=f*h*u-l*p*y,this._y=l*p*u+f*h*y,this._z=l*h*y-f*p*u,this._w=l*h*u+f*p*y;break;case"YZX":this._x=f*h*u+l*p*y,this._y=l*p*u+f*h*y,this._z=l*h*y-f*p*u,this._w=l*h*u-f*p*y;break;case"XZY":this._x=f*h*u-l*p*y,this._y=l*p*u-f*h*y,this._z=l*h*y+f*p*u,this._w=l*h*u+f*p*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _a.copy(this).projectOnVector(t),this.sub(_a)}reflect(t){return this.sub(_a.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_a=new B,zl=new En,qn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hr.copy(n.boundingBox)),Hr.applyMatrix4(t.matrixWorld),this.union(Hr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),Vr.subVectors(this.max,nr),ms.subVectors(t.a,nr),gs.subVectors(t.b,nr),xs.subVectors(t.c,nr),Ti.subVectors(gs,ms),Ai.subVectors(xs,gs),Vi.subVectors(ms,xs);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Vi.z,Vi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Vi.z,0,-Vi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Vi.y,Vi.x,0];return!ya(e,ms,gs,xs,Vr)||(e=[1,0,0,0,1,0,0,0,1],!ya(e,ms,gs,xs,Vr))?!1:(Gr.crossVectors(Ti,Ai),e=[Gr.x,Gr.y,Gr.z],ya(e,ms,gs,xs,Vr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},li=[new B,new B,new B,new B,new B,new B,new B,new B],kn=new B,Hr=new qn,ms=new B,gs=new B,xs=new B,Ti=new B,Ai=new B,Vi=new B,nr=new B,Vr=new B,Gr=new B,Gi=new B;function ya(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gi.fromArray(i,r);let a=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),c=t.dot(Gi),l=e.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Df=new qn,ir=new B,va=new B,xi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Df.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);let e=ir.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(va.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(va)),this.expandByPoint(ir.copy(t.center).sub(va))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},hi=new B,ba=new B,Wr=new B,Ri=new B,Ma=new B,Xr=new B,Sa=new B,ks=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ba.copy(t).add(e).multiplyScalar(.5),Wr.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(ba);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Wr),a=Ri.dot(this.direction),c=-Ri.dot(Wr),l=Ri.lengthSq(),h=Math.abs(1-o*o),u,f,p,y;if(h>0)if(u=o*c-a,f=o*a-c,y=r*h,u>=0)if(f>=-y)if(f<=y){let _=1/h;u*=_,f*=_,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-y?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=y?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ba).addScaledVector(Wr,f),p}intersectSphere(t,e){hi.subVectors(t.center,this.origin);let n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,n,s,r){Ma.subVectors(e,t),Xr.subVectors(n,t),Sa.crossVectors(Ma,Xr);let o=this.direction.dot(Sa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,t);let c=a*this.direction.dot(Xr.crossVectors(Ri,Xr));if(c<0)return null;let l=a*this.direction.dot(Ma.cross(Ri));if(l<0||c+l>o)return null;let h=-a*Ri.dot(Sa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,p,y,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,p,y,_,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,p,y,_,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=y,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/_s.setFromMatrixColumn(t,0).length(),r=1/_s.setFromMatrixColumn(t,1).length(),o=1/_s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,y=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+y*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=y+p*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,p=c*u,y=l*h,_=l*u;e[0]=f+_*a,e[4]=y*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-y,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,p=c*u,y=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=y+p*a,e[1]=p+y*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,p=o*u,y=a*h,_=a*u;e[0]=c*h,e[4]=y*l-p,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=p*l-y,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*l,y=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=y*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+y,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*c,p=o*l,y=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=p*u-y,e[2]=y*u-p,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uf,t,Nf)}lookAt(t,e,n){let s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Ci.crossVectors(n,vn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Ci.crossVectors(n,vn)),Ci.normalize(),qr.crossVectors(vn,Ci),s[0]=Ci.x,s[4]=qr.x,s[8]=vn.x,s[1]=Ci.y,s[5]=qr.y,s[9]=vn.y,s[2]=Ci.z,s[6]=qr.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],y=n[2],_=n[6],m=n[10],d=n[14],x=n[3],g=n[7],v=n[11],b=n[15],E=s[0],C=s[4],G=s[8],M=s[12],A=s[1],P=s[5],Q=s[9],bt=s[13],O=s[2],$=s[6],D=s[10],H=s[14],X=s[3],K=s[7],ct=s[11],rt=s[15];return r[0]=o*E+a*A+c*O+l*X,r[4]=o*C+a*P+c*$+l*K,r[8]=o*G+a*Q+c*D+l*ct,r[12]=o*M+a*bt+c*H+l*rt,r[1]=h*E+u*A+f*O+p*X,r[5]=h*C+u*P+f*$+p*K,r[9]=h*G+u*Q+f*D+p*ct,r[13]=h*M+u*bt+f*H+p*rt,r[2]=y*E+_*A+m*O+d*X,r[6]=y*C+_*P+m*$+d*K,r[10]=y*G+_*Q+m*D+d*ct,r[14]=y*M+_*bt+m*H+d*rt,r[3]=x*E+g*A+v*O+b*X,r[7]=x*C+g*P+v*$+b*K,r[11]=x*G+g*Q+v*D+b*ct,r[15]=x*M+g*bt+v*H+b*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],y=t[3],_=t[7],m=t[11],d=t[15];return y*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*p-n*c*p)+_*(+e*c*p-e*l*f+r*o*f-s*o*p+s*l*h-r*c*h)+m*(+e*l*u-e*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+d*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],y=t[12],_=t[13],m=t[14],d=t[15],x=u*m*l-_*f*l+_*c*p-a*m*p-u*c*d+a*f*d,g=y*f*l-h*m*l-y*c*p+o*m*p+h*c*d-o*f*d,v=h*_*l-y*u*l+y*a*p-o*_*p-h*a*d+o*u*d,b=y*u*c-h*_*c-y*a*f+o*_*f+h*a*m-o*u*m,E=e*x+n*g+s*v+r*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return t[0]=x*C,t[1]=(_*f*r-u*m*r-_*s*p+n*m*p+u*s*d-n*f*d)*C,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*d+n*c*d)*C,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*p-n*c*p)*C,t[4]=g*C,t[5]=(h*m*r-y*f*r+y*s*p-e*m*p-h*s*d+e*f*d)*C,t[6]=(y*c*r-o*m*r-y*s*l+e*m*l+o*s*d-e*c*d)*C,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*p+e*c*p)*C,t[8]=v*C,t[9]=(y*u*r-h*_*r-y*n*p+e*_*p+h*n*d-e*u*d)*C,t[10]=(o*_*r-y*a*r+y*n*l-e*_*l-o*n*d+e*a*d)*C,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*p-e*a*p)*C,t[12]=b*C,t[13]=(h*_*s-y*u*s+y*n*f-e*_*f-h*n*m+e*u*m)*C,t[14]=(y*a*s-o*_*s-y*n*c+e*_*c+o*n*m-e*a*m)*C,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,y=r*u,_=o*h,m=o*u,d=a*u,x=c*l,g=c*h,v=c*u,b=n.x,E=n.y,C=n.z;return s[0]=(1-(_+d))*b,s[1]=(p+v)*b,s[2]=(y-g)*b,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(f+d))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(y+g)*C,s[9]=(m-x)*C,s[10]=(1-(f+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=_s.set(s[0],s[1],s[2]).length(),o=_s.set(s[4],s[5],s[6]).length(),a=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Hn.copy(this);let l=1/r,h=1/o,u=1/a;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,e.setFromRotationMatrix(Hn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=gi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,y;if(a===gi)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===_o)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=gi){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,p=(n+s)*h,y,_;if(a===gi)y=(o+r)*u,_=-2*u;else if(a===_o)y=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_s=new B,Hn=new be,Uf=new B(0,0,0),Nf=new B(1,1,1),Ci=new B,qr=new B,vn=new B,Bl=new be,kl=new En,wo=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kl.setFromEuler(this),this.setFromQuaternion(kl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wo.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Of=0,Hl=new B,ys=new En,ui=new be,Yr=new B,sr=new B,Ff=new B,zf=new En,Vl=new B(1,0,0),Gl=new B(0,1,0),Wl=new B(0,0,1),Bf={type:"added"},kf={type:"removed"},gn=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new wo,n=new En,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new le}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(Vl,t)}rotateY(t){return this.rotateOnAxis(Gl,t)}rotateZ(t){return this.rotateOnAxis(Wl,t)}translateOnAxis(t,e){return Hl.copy(t).applyQuaternion(this.quaternion),this.position.add(Hl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vl,t)}translateY(t){return this.translateOnAxis(Gl,t)}translateZ(t){return this.translateOnAxis(Wl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yr.copy(t):Yr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(sr,Yr,this.up):ui.lookAt(Yr,sr,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(ui),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Bf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kf)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t,Ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,zf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),y=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),y.length>0&&(n.nodes=y)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};gn.DEFAULT_UP=new B(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new B,fi=new B,wa=new B,di=new B,vs=new B,bs=new B,Xl=new B,Ea=new B,Ta=new B,Aa=new B,$r=!1,Ls=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vn.subVectors(s,e),fi.subVectors(n,e),wa.subVectors(t,e);let o=Vn.dot(Vn),a=Vn.dot(fi),c=Vn.dot(wa),l=fi.dot(fi),h=fi.dot(wa),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-a*h)*f,y=(o*h-a*c)*f;return r.set(1-p-y,y,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getUV(t,e,n,s,r,o,a,c){return $r===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),$r=!0),this.getInterpolation(t,e,n,s,r,o,a,c)}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,di.x),c.addScaledVector(o,di.y),c.addScaledVector(a,di.z),c)}static isFrontFacing(t,e,n,s){return Vn.subVectors(n,e),fi.subVectors(t,e),Vn.cross(fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Vn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return $r===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),$r=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;vs.subVectors(s,n),bs.subVectors(r,n),Ea.subVectors(t,n);let c=vs.dot(Ea),l=bs.dot(Ea);if(c<=0&&l<=0)return e.copy(n);Ta.subVectors(t,s);let h=vs.dot(Ta),u=bs.dot(Ta);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(vs,o);Aa.subVectors(t,r);let p=vs.dot(Aa),y=bs.dot(Aa);if(y>=0&&p<=y)return e.copy(r);let _=p*l-c*y;if(_<=0&&l>=0&&y<=0)return a=l/(l-y),e.copy(n).addScaledVector(bs,a);let m=h*y-p*u;if(m<=0&&u-h>=0&&p-y>=0)return Xl.subVectors(r,s),a=(u-h)/(u-h+(p-y)),e.copy(s).addScaledVector(Xl,a);let d=1/(m+_+f);return o=_*d,a=f*d,e.copy(n).addScaledVector(vs,o).addScaledVector(bs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function Ra(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=Ac(t,1),e=Ye(e,0,1),n=Ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ra(o,r,t+1/3),this.g=Ra(o,r,t),this.b=Ra(o,r,t-1/3)}return pe.toWorkingColorSpace(this,s),this}setStyle(t,e=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let n=Oh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}copyLinearToSRGB(t){return this.r=ga(t.r),this.g=ga(t.g),this.b=ga(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return pe.fromWorkingColorSpace(nn.copy(this),t),Math.round(Ye(nn.r*255,0,255))*65536+Math.round(Ye(nn.g*255,0,255))*256+Math.round(Ye(nn.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(nn.copy(this),e);let n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=Ke){pe.fromWorkingColorSpace(nn.copy(this),t);let e=nn.r,n=nn.g,s=nn.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(Zr);let n=lr(Pi.h,Zr.h,e),s=lr(Pi.s,Zr.s,e),r=lr(Pi.l,Zr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new ee;ee.NAMES=Oh;var Hf=0,Qi=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=Us,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ki,this.blendDst=ji,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ki&&(n.blendSrc=this.blendSrc),this.blendDst!==ji&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==uo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Hs=class extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new B,Jr=new qt,De=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Il,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Jr.fromBufferAttribute(this,e),Jr.applyMatrix3(t),this.setXY(e,Jr.x,Jr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ps(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=an(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ps(e,this.array)),e}setX(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ps(e,this.array)),e}setY(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ps(e,this.array)),e}setZ(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ps(e,this.array)),e}setW(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array),s=an(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array),s=an(s,this.array),r=an(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Il&&(t.usage=this.usage),t}};var Eo=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var To=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fn=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}};var Vf=0,In=new be,Ca=new gn,Ms=new B,bn=new qn,rr=new qn,qe=new B,Tn=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nh(t)?To:Eo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return Ca.lookAt(t),Ca.updateMatrix(),this.applyMatrix4(Ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new fn(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];rr.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(bn.min,rr.min),bn.expandByPoint(qe),qe.addVectors(bn.max,rr.max),bn.expandByPoint(qe)):(bn.expandByPoint(rr.min),bn.expandByPoint(rr.max))}bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)qe.fromBufferAttribute(a,l),c&&(Ms.fromBufferAttribute(t,l),qe.add(Ms)),s=Math.max(s,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let A=0;A<a;A++)l[A]=new B,h[A]=new B;let u=new B,f=new B,p=new B,y=new qt,_=new qt,m=new qt,d=new B,x=new B;function g(A,P,Q){u.fromArray(s,A*3),f.fromArray(s,P*3),p.fromArray(s,Q*3),y.fromArray(o,A*2),_.fromArray(o,P*2),m.fromArray(o,Q*2),f.sub(u),p.sub(u),_.sub(y),m.sub(y);let bt=1/(_.x*m.y-m.x*_.y);isFinite(bt)&&(d.copy(f).multiplyScalar(m.y).addScaledVector(p,-_.y).multiplyScalar(bt),x.copy(p).multiplyScalar(_.x).addScaledVector(f,-m.x).multiplyScalar(bt),l[A].add(d),l[P].add(d),l[Q].add(d),h[A].add(x),h[P].add(x),h[Q].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:n.length}]);for(let A=0,P=v.length;A<P;++A){let Q=v[A],bt=Q.start,O=Q.count;for(let $=bt,D=bt+O;$<D;$+=3)g(n[$+0],n[$+1],n[$+2])}let b=new B,E=new B,C=new B,G=new B;function M(A){C.fromArray(r,A*3),G.copy(C);let P=l[A];b.copy(P),b.sub(C.multiplyScalar(C.dot(P))).normalize(),E.crossVectors(G,P);let bt=E.dot(h[A])<0?-1:1;c[A*4]=b.x,c[A*4+1]=b.y,c[A*4+2]=b.z,c[A*4+3]=bt}for(let A=0,P=v.length;A<P;++A){let Q=v[A],bt=Q.start,O=Q.count;for(let $=bt,D=bt+O;$<D;$+=3)M(n[$+0]),M(n[$+1]),M(n[$+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,h=new B,u=new B;if(t)for(let f=0,p=t.count;f<p;f+=3){let y=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,y),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),p=0,y=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let d=0;d<h;d++)f[y++]=l[p++]}return new De(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ql=new be,Wi=new ks,Kr=new xi,Yl=new B,Ss=new B,ws=new B,Es=new B,Pa=new B,jr=new B,Qr=new qt,to=new qt,eo=new qt,$l=new B,Zl=new B,Jl=new B,no=new B,io=new B,ye=class extends gn{constructor(t=new Tn,e=new Hs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){jr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Pa.fromBufferAttribute(u,t),o?jr.addScaledVector(Pa,h):jr.addScaledVector(Pa.sub(e),h))}e.add(jr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(Kr.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Kr,Yl)===null||Wi.origin.distanceToSquared(Yl)>(t.far-t.near)**2))&&(ql.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(ql),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,_=f.length;y<_;y++){let m=f[y],d=o[m.materialIndex],x=Math.max(m.start,p.start),g=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,b=g;v<b;v+=3){let E=a.getX(v),C=a.getX(v+1),G=a.getX(v+2);s=so(this,d,t,n,l,h,u,E,C,G),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let y=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=y,d=_;m<d;m+=3){let x=a.getX(m),g=a.getX(m+1),v=a.getX(m+2);s=so(this,o,t,n,l,h,u,x,g,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let y=0,_=f.length;y<_;y++){let m=f[y],d=o[m.materialIndex],x=Math.max(m.start,p.start),g=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,b=g;v<b;v+=3){let E=v,C=v+1,G=v+2;s=so(this,d,t,n,l,h,u,E,C,G),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let y=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=y,d=_;m<d;m+=3){let x=m,g=m+1,v=m+2;s=so(this,o,t,n,l,h,u,x,g,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Gf(i,t,e,n,s,r,o,a){let c;if(t.side===mn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ei,a),c===null)return null;io.copy(a),io.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(io);return l<e.near||l>e.far?null:{distance:l,point:io.clone(),object:i}}function so(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ss),i.getVertexPosition(c,ws),i.getVertexPosition(l,Es);let h=Gf(i,t,e,n,Ss,ws,Es,no);if(h){s&&(Qr.fromBufferAttribute(s,a),to.fromBufferAttribute(s,c),eo.fromBufferAttribute(s,l),h.uv=Ls.getInterpolation(no,Ss,ws,Es,Qr,to,eo,new qt)),r&&(Qr.fromBufferAttribute(r,a),to.fromBufferAttribute(r,c),eo.fromBufferAttribute(r,l),h.uv1=Ls.getInterpolation(no,Ss,ws,Es,Qr,to,eo,new qt),h.uv2=h.uv1),o&&($l.fromBufferAttribute(o,a),Zl.fromBufferAttribute(o,c),Jl.fromBufferAttribute(o,l),h.normal=Ls.getInterpolation(no,Ss,ws,Es,$l,Zl,Jl,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new B,materialIndex:0};Ls.getNormal(Ss,ws,Es,u.normal),h.face=u}return h}var gr=class i extends Tn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,p=0;y("z","y","x",-1,-1,n,e,t,o,r,0),y("z","y","x",1,-1,n,e,-t,o,r,1),y("x","z","y",1,1,t,n,e,s,o,2),y("x","z","y",1,-1,t,n,-e,s,o,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new fn(l,3)),this.setAttribute("normal",new fn(h,3)),this.setAttribute("uv",new fn(u,2));function y(_,m,d,x,g,v,b,E,C,G,M){let A=v/C,P=b/G,Q=v/2,bt=b/2,O=E/2,$=C+1,D=G+1,H=0,X=0,K=new B;for(let ct=0;ct<D;ct++){let rt=ct*P-bt;for(let _t=0;_t<$;_t++){let tt=_t*A-Q;K[_]=tt*x,K[m]=rt*g,K[d]=O,l.push(K.x,K.y,K.z),K[_]=0,K[m]=0,K[d]=E>0?1:-1,h.push(K.x,K.y,K.z),u.push(_t/C),u.push(1-ct/G),H+=1}}for(let ct=0;ct<G;ct++)for(let rt=0;rt<C;rt++){let _t=f+rt+$*ct,tt=f+rt+$*(ct+1),vt=f+(rt+1)+$*(ct+1),Lt=f+(rt+1)+$*ct;c.push(_t,tt,Lt),c.push(tt,vt,Lt),X+=6}a.addGroup(p,X,M),p+=X,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function cn(i){let t={};for(let e=0;e<i.length;e++){let n=Vs(i[e]);for(let s in n)t[s]=n[s]}return t}function Wf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fh(i){return i.getRenderTarget()===null?i.outputColorSpace:pe.workingColorSpace}var Xf={clone:Vs,merge:cn},qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends Qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qf,this.fragmentShader=Yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=Wf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Gs=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=gi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},un=class extends Gs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=pr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ts=-90,As=1,Za=class extends gn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Ts,As,t,e);s.layers=this.layers,this.add(s);let r=new un(Ts,As,t,e);r.layers=this.layers,this.add(r);let o=new un(Ts,As,t,e);o.layers=this.layers,this.add(o);let a=new un(Ts,As,t,e);a.layers=this.layers,this.add(a);let c=new un(Ts,As,t,e);c.layers=this.layers,this.add(c);let l=new un(Ts,As,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===_o)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Ao=class extends Un{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Fs,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ja=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(hr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Ji?Ke:Dn),this.texture=new Ao(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gr(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Ii});r.uniforms.tEquirect.value=e;let o=new ye(s,r),a=e.minFilter;return e.minFilter===fr&&(e.minFilter=hn),new Za(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},La=new B,$f=new B,Zf=new le,Mn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=La.subVectors(n,e).cross($f.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(La),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zf.getNormalMatrix(t),s=this.coplanarPoint(La).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new xi,ro=new B,xr=class{constructor(t=new Mn,e=new Mn,n=new Mn,s=new Mn,r=new Mn,o=new Mn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],p=s[8],y=s[9],_=s[10],m=s[11],d=s[12],x=s[13],g=s[14],v=s[15];if(n[0].setComponents(c-r,f-l,m-p,v-d).normalize(),n[1].setComponents(c+r,f+l,m+p,v+d).normalize(),n[2].setComponents(c+o,f+h,m+y,v+x).normalize(),n[3].setComponents(c-o,f-h,m-y,v-x).normalize(),n[4].setComponents(c-a,f-u,m-_,v-g).normalize(),e===gi)n[5].setComponents(c+a,f+u,m+_,v+g).normalize();else if(e===_o)n[5].setComponents(a,u,_,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){return Xi.center.set(0,0,0),Xi.radius=.7071067811865476,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ro.x=s.normal.x>0?t.max.x:t.min.x,ro.y=s.normal.y>0?t.max.y:t.min.y,ro.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function zh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Jf(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,f=l.usage,p=u.byteLength,y=i.createBuffer();i.bindBuffer(h,y),i.bufferData(h,u,f),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:y,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function r(l,h,u){let f=h.array,p=h._updateRange,y=h.updateRanges;if(i.bindBuffer(u,l),p.count===-1&&y.length===0&&i.bufferSubData(u,0,f),y.length!==0){for(let _=0,m=y.length;_<m;_++){let d=y[_];e?i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}p.count!==-1&&(e?i.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):i.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var ii=class i extends Tn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,p=[],y=[],_=[],m=[];for(let d=0;d<h;d++){let x=d*f-o;for(let g=0;g<l;g++){let v=g*u-r;y.push(v,-x,0),_.push(0,0,1),m.push(g/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let x=0;x<a;x++){let g=x+l*d,v=x+l*(d+1),b=x+1+l*(d+1),E=x+1+l*d;p.push(g,v,E),p.push(v,b,E)}this.setIndex(p),this.setAttribute("position",new fn(y,3)),this.setAttribute("normal",new fn(_,3)),this.setAttribute("uv",new fn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jf=`#ifdef USE_ALPHAHASH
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
#endif`,Qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,td=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ed=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,nd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,id=`#ifdef USE_AOMAP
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
#endif`,sd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rd=`#ifdef USE_BATCHING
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
#endif`,od=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,ad=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ld=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hd=`#ifdef USE_IRIDESCENCE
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
#endif`,ud=`#ifdef USE_BUMPMAP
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
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,yd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,vd=`#define PI 3.141592653589793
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
} // validated`,bd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Md=`vec3 transformedNormal = objectNormal;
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
#endif`,Sd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ed=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Td=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ad="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rd=`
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
}`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Pd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Id=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dd=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Od=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zd=`#ifdef USE_GRADIENTMAP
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
}`,Bd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,kd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gd=`uniform bool receiveShadow;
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
#endif`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zd=`PhysicalMaterial material;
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
#endif`,Jd=`struct PhysicalMaterial {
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
}`,Kd=`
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
#endif`,jd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ep=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,np=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,ip=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,sp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,op=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ap=`#if defined( USE_POINTS_UV )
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
#endif`,cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,up=`#ifdef USE_MORPHNORMALS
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
#endif`,fp=`#ifdef USE_MORPHTARGETS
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
#endif`,dp=`#ifdef USE_MORPHTARGETS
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
#endif`,pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_p=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yp=`#ifdef USE_NORMALMAP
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
#endif`,vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ep=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Up=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Np=`float getShadowMask() {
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
}`,Op=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fp=`#ifdef USE_SKINNING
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
#endif`,zp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bp=`#ifdef USE_SKINNING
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
#endif`,kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wp=`#ifdef USE_TRANSMISSION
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
#endif`,Xp=`#ifdef USE_TRANSMISSION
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kp=`uniform sampler2D t2D;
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nm=`#include <common>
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
}`,im=`#if DEPTH_PACKING == 3200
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
}`,sm=`#define DISTANCE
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
}`,rm=`#define DISTANCE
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,am=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`uniform float scale;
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
}`,lm=`uniform vec3 diffuse;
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
}`,hm=`#include <common>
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
}`,um=`uniform vec3 diffuse;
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
}`,fm=`#define LAMBERT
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
}`,dm=`#define LAMBERT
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
}`,pm=`#define MATCAP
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
}`,mm=`#define MATCAP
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
}`,gm=`#define NORMAL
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
}`,xm=`#define NORMAL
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
}`,_m=`#define PHONG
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
}`,ym=`#define PHONG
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
}`,vm=`#define STANDARD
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
}`,bm=`#define STANDARD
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
}`,Mm=`#define TOON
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
}`,Sm=`#define TOON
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
}`,wm=`uniform float size;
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
}`,Em=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,Am=`uniform vec3 color;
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
}`,Rm=`uniform float rotation;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Kf,alphahash_pars_fragment:jf,alphamap_fragment:Qf,alphamap_pars_fragment:td,alphatest_fragment:ed,alphatest_pars_fragment:nd,aomap_fragment:id,aomap_pars_fragment:sd,batching_pars_vertex:rd,batching_vertex:od,begin_vertex:ad,beginnormal_vertex:cd,bsdfs:ld,iridescence_fragment:hd,bumpmap_pars_fragment:ud,clipping_planes_fragment:fd,clipping_planes_pars_fragment:dd,clipping_planes_pars_vertex:pd,clipping_planes_vertex:md,color_fragment:gd,color_pars_fragment:xd,color_pars_vertex:_d,color_vertex:yd,common:vd,cube_uv_reflection_fragment:bd,defaultnormal_vertex:Md,displacementmap_pars_vertex:Sd,displacementmap_vertex:wd,emissivemap_fragment:Ed,emissivemap_pars_fragment:Td,colorspace_fragment:Ad,colorspace_pars_fragment:Rd,envmap_fragment:Cd,envmap_common_pars_fragment:Pd,envmap_pars_fragment:Ld,envmap_pars_vertex:Id,envmap_physical_pars_fragment:Wd,envmap_vertex:Dd,fog_vertex:Ud,fog_pars_vertex:Nd,fog_fragment:Od,fog_pars_fragment:Fd,gradientmap_pars_fragment:zd,lightmap_fragment:Bd,lightmap_pars_fragment:kd,lights_lambert_fragment:Hd,lights_lambert_pars_fragment:Vd,lights_pars_begin:Gd,lights_toon_fragment:Xd,lights_toon_pars_fragment:qd,lights_phong_fragment:Yd,lights_phong_pars_fragment:$d,lights_physical_fragment:Zd,lights_physical_pars_fragment:Jd,lights_fragment_begin:Kd,lights_fragment_maps:jd,lights_fragment_end:Qd,logdepthbuf_fragment:tp,logdepthbuf_pars_fragment:ep,logdepthbuf_pars_vertex:np,logdepthbuf_vertex:ip,map_fragment:sp,map_pars_fragment:rp,map_particle_fragment:op,map_particle_pars_fragment:ap,metalnessmap_fragment:cp,metalnessmap_pars_fragment:lp,morphcolor_vertex:hp,morphnormal_vertex:up,morphtarget_pars_vertex:fp,morphtarget_vertex:dp,normal_fragment_begin:pp,normal_fragment_maps:mp,normal_pars_fragment:gp,normal_pars_vertex:xp,normal_vertex:_p,normalmap_pars_fragment:yp,clearcoat_normal_fragment_begin:vp,clearcoat_normal_fragment_maps:bp,clearcoat_pars_fragment:Mp,iridescence_pars_fragment:Sp,opaque_fragment:wp,packing:Ep,premultiplied_alpha_fragment:Tp,project_vertex:Ap,dithering_fragment:Rp,dithering_pars_fragment:Cp,roughnessmap_fragment:Pp,roughnessmap_pars_fragment:Lp,shadowmap_pars_fragment:Ip,shadowmap_pars_vertex:Dp,shadowmap_vertex:Up,shadowmask_pars_fragment:Np,skinbase_vertex:Op,skinning_pars_vertex:Fp,skinning_vertex:zp,skinnormal_vertex:Bp,specularmap_fragment:kp,specularmap_pars_fragment:Hp,tonemapping_fragment:Vp,tonemapping_pars_fragment:Gp,transmission_fragment:Wp,transmission_pars_fragment:Xp,uv_pars_fragment:qp,uv_pars_vertex:Yp,uv_vertex:$p,worldpos_vertex:Zp,background_vert:Jp,background_frag:Kp,backgroundCube_vert:jp,backgroundCube_frag:Qp,cube_vert:tm,cube_frag:em,depth_vert:nm,depth_frag:im,distanceRGBA_vert:sm,distanceRGBA_frag:rm,equirect_vert:om,equirect_frag:am,linedashed_vert:cm,linedashed_frag:lm,meshbasic_vert:hm,meshbasic_frag:um,meshlambert_vert:fm,meshlambert_frag:dm,meshmatcap_vert:pm,meshmatcap_frag:mm,meshnormal_vert:gm,meshnormal_frag:xm,meshphong_vert:_m,meshphong_frag:ym,meshphysical_vert:vm,meshphysical_frag:bm,meshtoon_vert:Mm,meshtoon_frag:Sm,points_vert:wm,points_frag:Em,shadow_vert:Tm,shadow_frag:Am,sprite_vert:Rm,sprite_frag:Cm},Pt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Qn={basic:{uniforms:cn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:cn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ee(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:cn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:cn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:cn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new ee(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:cn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:cn([Pt.points,Pt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:cn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:cn([Pt.common,Pt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:cn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:cn([Pt.sprite,Pt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:cn([Pt.common,Pt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:cn([Pt.lights,Pt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Qn.physical={uniforms:cn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var oo={r:0,b:0,g:0};function Pm(i,t,e,n,s,r,o){let a=new ee(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function y(m,d){let x=!1,g=d.isScene===!0?d.background:null;g&&g.isTexture&&(g=(d.backgroundBlurriness>0?e:t).get(g)),g===null?_(a,c):g&&g.isColor&&(_(g,1),x=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),g&&(g.isCubeTexture||g.mapping===Oo)?(h===void 0&&(h=new ye(new gr(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:Vs(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=g,h.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=pe.getTransfer(g.colorSpace)!==Ee,(u!==g||f!==g.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=g,f=g.version,p=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ye(new ii(2,2),new je({name:"BackgroundMaterial",uniforms:Vs(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=pe.getTransfer(g.colorSpace)!==Ee,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,f=g.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,d){m.getRGB(oo,Fh(i)),n.buffers.color.setClear(oo.r,oo.g,oo.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(m,d=1){a.set(m),c=d,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,_(a,c)},render:y}}function Lm(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function u(O,$,D,H,X){let K=!1;if(o){let ct=_(H,D,$);l!==ct&&(l=ct,p(l.object)),K=d(O,H,D,X),K&&x(O,H,D,X)}else{let ct=$.wireframe===!0;(l.geometry!==H.id||l.program!==D.id||l.wireframe!==ct)&&(l.geometry=H.id,l.program=D.id,l.wireframe=ct,K=!0)}X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(K||h)&&(h=!1,G(O,$,D,H),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(O){return n.isWebGL2?i.bindVertexArray(O):r.bindVertexArrayOES(O)}function y(O){return n.isWebGL2?i.deleteVertexArray(O):r.deleteVertexArrayOES(O)}function _(O,$,D){let H=D.wireframe===!0,X=a[O.id];X===void 0&&(X={},a[O.id]=X);let K=X[$.id];K===void 0&&(K={},X[$.id]=K);let ct=K[H];return ct===void 0&&(ct=m(f()),K[H]=ct),ct}function m(O){let $=[],D=[],H=[];for(let X=0;X<s;X++)$[X]=0,D[X]=0,H[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:D,attributeDivisors:H,object:O,attributes:{},index:null}}function d(O,$,D,H){let X=l.attributes,K=$.attributes,ct=0,rt=D.getAttributes();for(let _t in rt)if(rt[_t].location>=0){let vt=X[_t],Lt=K[_t];if(Lt===void 0&&(_t==="instanceMatrix"&&O.instanceMatrix&&(Lt=O.instanceMatrix),_t==="instanceColor"&&O.instanceColor&&(Lt=O.instanceColor)),vt===void 0||vt.attribute!==Lt||Lt&&vt.data!==Lt.data)return!0;ct++}return l.attributesNum!==ct||l.index!==H}function x(O,$,D,H){let X={},K=$.attributes,ct=0,rt=D.getAttributes();for(let _t in rt)if(rt[_t].location>=0){let vt=K[_t];vt===void 0&&(_t==="instanceMatrix"&&O.instanceMatrix&&(vt=O.instanceMatrix),_t==="instanceColor"&&O.instanceColor&&(vt=O.instanceColor));let Lt={};Lt.attribute=vt,vt&&vt.data&&(Lt.data=vt.data),X[_t]=Lt,ct++}l.attributes=X,l.attributesNum=ct,l.index=H}function g(){let O=l.newAttributes;for(let $=0,D=O.length;$<D;$++)O[$]=0}function v(O){b(O,0)}function b(O,$){let D=l.newAttributes,H=l.enabledAttributes,X=l.attributeDivisors;D[O]=1,H[O]===0&&(i.enableVertexAttribArray(O),H[O]=1),X[O]!==$&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](O,$),X[O]=$)}function E(){let O=l.newAttributes,$=l.enabledAttributes;for(let D=0,H=$.length;D<H;D++)$[D]!==O[D]&&(i.disableVertexAttribArray(D),$[D]=0)}function C(O,$,D,H,X,K,ct){ct===!0?i.vertexAttribIPointer(O,$,D,X,K):i.vertexAttribPointer(O,$,D,H,X,K)}function G(O,$,D,H){if(n.isWebGL2===!1&&(O.isInstancedMesh||H.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;g();let X=H.attributes,K=D.getAttributes(),ct=$.defaultAttributeValues;for(let rt in K){let _t=K[rt];if(_t.location>=0){let tt=X[rt];if(tt===void 0&&(rt==="instanceMatrix"&&O.instanceMatrix&&(tt=O.instanceMatrix),rt==="instanceColor"&&O.instanceColor&&(tt=O.instanceColor)),tt!==void 0){let vt=tt.normalized,Lt=tt.itemSize,Ut=e.get(tt);if(Ut===void 0)continue;let Bt=Ut.buffer,$t=Ut.type,Kt=Ut.bytesPerElement,Dt=n.isWebGL2===!0&&($t===i.INT||$t===i.UNSIGNED_INT||tt.gpuType===wh);if(tt.isInterleavedBufferAttribute){let St=tt.data,Z=St.stride,Me=tt.offset;if(St.isInstancedInterleavedBuffer){for(let Ft=0;Ft<_t.locationSize;Ft++)b(_t.location+Ft,St.meshPerAttribute);O.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Ft=0;Ft<_t.locationSize;Ft++)v(_t.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let Ft=0;Ft<_t.locationSize;Ft++)C(_t.location+Ft,Lt/_t.locationSize,$t,vt,Z*Kt,(Me+Lt/_t.locationSize*Ft)*Kt,Dt)}else{if(tt.isInstancedBufferAttribute){for(let St=0;St<_t.locationSize;St++)b(_t.location+St,tt.meshPerAttribute);O.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let St=0;St<_t.locationSize;St++)v(_t.location+St);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let St=0;St<_t.locationSize;St++)C(_t.location+St,Lt/_t.locationSize,$t,vt,Lt*Kt,Lt/_t.locationSize*St*Kt,Dt)}}else if(ct!==void 0){let vt=ct[rt];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(_t.location,vt);break;case 3:i.vertexAttrib3fv(_t.location,vt);break;case 4:i.vertexAttrib4fv(_t.location,vt);break;default:i.vertexAttrib1fv(_t.location,vt)}}}}E()}function M(){Q();for(let O in a){let $=a[O];for(let D in $){let H=$[D];for(let X in H)y(H[X].object),delete H[X];delete $[D]}delete a[O]}}function A(O){if(a[O.id]===void 0)return;let $=a[O.id];for(let D in $){let H=$[D];for(let X in H)y(H[X].object),delete H[X];delete $[D]}delete a[O.id]}function P(O){for(let $ in a){let D=a[$];if(D[O.id]===void 0)continue;let H=D[O.id];for(let X in H)y(H[X].object),delete H[X];delete D[O.id]}}function Q(){bt(),h=!0,l!==c&&(l=c,p(l.object))}function bt(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:Q,resetDefaultState:bt,dispose:M,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:g,enableAttribute:v,disableUnusedAttributes:E}}function Im(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,f){if(f===0)return;let p,y;if(s)p=i,y="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),y="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[y](r,h,u,f),e.update(u,r,f)}function l(h,u,f){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let y=0;y<f;y++)this.render(h[y],u[y]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,f);let y=0;for(let _=0;_<f;_++)y+=u[_];e.update(y,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Dm(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),g=f>0,v=o||t.has("OES_texture_float"),b=g&&v,E=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:x,vertexTextures:g,floatFragmentTextures:v,floatVertexTextures:b,maxSamples:E}}function Um(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Mn,a=new le,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let y=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||y===null||y.length===0||r&&!m)r?h(null):l();else{let x=r?0:n,g=x*4,v=d.clippingState||null;c.value=v,v=h(y,f,g,p);for(let b=0;b!==g;++b)v[b]=e[b];d.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,y){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,y!==!0||m===null){let d=p+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<d)&&(m=new Float32Array(d));for(let g=0,v=p;g!==_;++g,v+=4)o.copy(u[g]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Nm(i){let t=new WeakMap;function e(o,a){return a===Ha?o.mapping=Fs:a===Va&&(o.mapping=zs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ha||a===Va)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ja(c.height/2);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ro=class extends Gs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Is=4,Kl=[.125,.215,.35,.446,.526,.582],Yi=20,Ia=new Ro,jl=new ee,Da=null,Ua=0,Na=0,qi=(1+Math.sqrt(5))/2,Rs=1/qi,Ql=[new B(1,1,1),new B(-1,1,1),new B(1,1,-1),new B(-1,1,-1),new B(0,qi,Rs),new B(0,qi,-Rs),new B(Rs,0,qi),new B(-Rs,0,qi),new B(qi,Rs,0),new B(-qi,Rs,0)],Co=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Da=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Na=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Da,Ua,Na),t.scissorTest=!1,ao(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fs||t.mapping===zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Da=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Na=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:dr,format:Wn,colorSpace:Xn,depthBuffer:!1},s=th(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=th(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Om(r)),this._blurMaterial=Fm(r,t,e)}return s}_compileMaterial(t){let e=new ye(this._lodPlanes[0],t);this._renderer.compile(e,Ia)}_sceneToCubeUV(t,e,n,s){let a=new un(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(jl),h.toneMapping=Di,h.autoClear=!1;let p=new Hs({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),y=new ye(new gr,p),_=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(jl),_=!0);for(let d=0;d<6;d++){let x=d%3;x===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):x===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let g=this._cubeSize;ao(s,x*g,d>2?g:0,g,g),h.setRenderTarget(s),_&&h.render(y,a),h.render(t,a)}y.geometry.dispose(),y.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Fs||t.mapping===zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ao(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ia)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ql[(s-1)%Ql.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ye(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Yi-1),_=r/y,m=isFinite(r)?1+Math.floor(h*_):Yi;m>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yi}`);let d=[],x=0;for(let C=0;C<Yi;++C){let G=C/_,M=Math.exp(-G*G/2);d.push(M),C===0?x+=M:C<m&&(x+=2*M)}for(let C=0;C<d.length;C++)d[C]=d[C]/x;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:g}=this;f.dTheta.value=y,f.mipInt.value=g-n;let v=this._sizeLods[s],b=3*v*(s>g-Is?s-g+Is:0),E=4*(this._cubeSize-v);ao(e,b,E,3*v,2*v),c.setRenderTarget(e),c.render(u,Ia)}};function Om(i){let t=[],e=[],n=[],s=i,r=i-Is+1+Kl.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Is?c=Kl[o-i+Is-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,y=6,_=3,m=2,d=1,x=new Float32Array(_*y*p),g=new Float32Array(m*y*p),v=new Float32Array(d*y*p);for(let E=0;E<p;E++){let C=E%3*2/3-1,G=E>2?0:-1,M=[C,G,0,C+2/3,G,0,C+2/3,G+1,0,C,G,0,C+2/3,G+1,0,C,G+1,0];x.set(M,_*y*E),g.set(f,m*y*E);let A=[E,E,E,E,E,E];v.set(A,d*y*E)}let b=new Tn;b.setAttribute("position",new De(x,_)),b.setAttribute("uv",new De(g,m)),b.setAttribute("faceIndex",new De(v,d)),t.push(b),s>Is&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function th(i,t,e){let n=new Nn(i,t,e);return n.texture.mapping=Oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ao(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Fm(i,t,e){let n=new Float32Array(Yi),s=new B(0,1,0);return new je({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function eh(){return new je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function nh(){return new je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Rc(){return`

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
	`}function zm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ha||c===Va,h=c===Fs||c===zs;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Co(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Co(i));let f=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Bm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function km(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let y in f.attributes)t.remove(f.attributes[y]);for(let y in f.morphAttributes){let _=f.morphAttributes[y];for(let m=0,d=_.length;m<d;m++)t.remove(_[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let y in f)t.update(f[y],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let y in p){let _=p[y];for(let m=0,d=_.length;m<d;m++)t.update(_[m],i.ARRAY_BUFFER)}}function l(u){let f=[],p=u.index,y=u.attributes.position,_=0;if(p!==null){let x=p.array;_=p.version;for(let g=0,v=x.length;g<v;g+=3){let b=x[g+0],E=x[g+1],C=x[g+2];f.push(b,E,E,C,C,b)}}else if(y!==void 0){let x=y.array;_=y.version;for(let g=0,v=x.length/3-1;g<v;g+=3){let b=g+0,E=g+1,C=g+2;f.push(b,E,E,C,C,b)}}else return;let m=new(Nh(f)?To:Eo)(f,1);m.version=_;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Hm(i,t,e,n){let s=n.isWebGL2,r;function o(p){r=p}let a,c;function l(p){a=p.type,c=p.bytesPerElement}function h(p,y){i.drawElements(r,y,a,p*c),e.update(y,r,1)}function u(p,y,_){if(_===0)return;let m,d;if(s)m=i,d="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](r,y,a,p*c,_),e.update(y,r,_)}function f(p,y,_){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<_;d++)this.render(p[d]/c,y[d]);else{m.multiDrawElementsWEBGL(r,y,0,a,p,0,_);let d=0;for(let x=0;x<_;x++)d+=y[x];e.update(d,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function Vm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gm(i,t){return i[0]-t[0]}function Wm(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Xm(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new Oe,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let f=l.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,y=p!==void 0?p.length:0,_=r.get(h);if(_===void 0||_.count!==y){let O=function(){Q.dispose(),r.delete(h),h.removeEventListener("dispose",O)};_!==void 0&&_.texture.dispose();let x=h.morphAttributes.position!==void 0,g=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,b=h.morphAttributes.position||[],E=h.morphAttributes.normal||[],C=h.morphAttributes.color||[],G=0;x===!0&&(G=1),g===!0&&(G=2),v===!0&&(G=3);let M=h.attributes.position.count*G,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let P=new Float32Array(M*A*4*y),Q=new So(P,M,A,y);Q.type=Li,Q.needsUpdate=!0;let bt=G*4;for(let $=0;$<y;$++){let D=b[$],H=E[$],X=C[$],K=M*A*4*$;for(let ct=0;ct<D.count;ct++){let rt=ct*bt;x===!0&&(o.fromBufferAttribute(D,ct),P[K+rt+0]=o.x,P[K+rt+1]=o.y,P[K+rt+2]=o.z,P[K+rt+3]=0),g===!0&&(o.fromBufferAttribute(H,ct),P[K+rt+4]=o.x,P[K+rt+5]=o.y,P[K+rt+6]=o.z,P[K+rt+7]=0),v===!0&&(o.fromBufferAttribute(X,ct),P[K+rt+8]=o.x,P[K+rt+9]=o.y,P[K+rt+10]=o.z,P[K+rt+11]=X.itemSize===4?o.w:1)}}_={count:y,texture:Q,size:new qt(M,A)},r.set(h,_),h.addEventListener("dispose",O)}let m=0;for(let x=0;x<f.length;x++)m+=f[x];let d=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",d),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let p=f===void 0?0:f.length,y=n[h.id];if(y===void 0||y.length!==p){y=[];for(let g=0;g<p;g++)y[g]=[g,0];n[h.id]=y}for(let g=0;g<p;g++){let v=y[g];v[0]=g,v[1]=f[g]}y.sort(Wm);for(let g=0;g<8;g++)g<p&&y[g][1]?(a[g][0]=y[g][0],a[g][1]=y[g][1]):(a[g][0]=Number.MAX_SAFE_INTEGER,a[g][1]=0);a.sort(Gm);let _=h.morphAttributes.position,m=h.morphAttributes.normal,d=0;for(let g=0;g<8;g++){let v=a[g],b=v[0],E=v[1];b!==Number.MAX_SAFE_INTEGER&&E?(_&&h.getAttribute("morphTarget"+g)!==_[b]&&h.setAttribute("morphTarget"+g,_[b]),m&&h.getAttribute("morphNormal"+g)!==m[b]&&h.setAttribute("morphNormal"+g,m[b]),s[g]=E,d+=E):(_&&h.hasAttribute("morphTarget"+g)===!0&&h.deleteAttribute("morphTarget"+g),m&&h.hasAttribute("morphNormal"+g)===!0&&h.deleteAttribute("morphNormal"+g),s[g]=0)}let x=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(i,"morphTargetBaseInfluence",x),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function qm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Ws=class extends Un{constructor(t,e,n,s,r,o,a,c,l,h){if(h=h!==void 0?h:Zi,h!==Zi&&h!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Zi&&(n=ti),n===void 0&&h===Bs&&(n=$i),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ln,this.minFilter=c!==void 0?c:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Bh=new Un,kh=new Ws(1,1);kh.compareFunction=Dh;var Hh=new So,Vh=new $a,Gh=new Ao,ih=[],sh=[],rh=new Float32Array(16),oh=new Float32Array(9),ah=new Float32Array(4);function Zs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ih[s];if(r===void 0&&(r=new Float32Array(s),ih[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zo(i,t){let e=sh[t];e===void 0&&(e=new Int32Array(t),sh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ym(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function Jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function Km(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;ah.set(n),i.uniformMatrix2fv(this.addr,!1,ah),We(e,n)}}function jm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;oh.set(n),i.uniformMatrix3fv(this.addr,!1,oh),We(e,n)}}function Qm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;rh.set(n),i.uniformMatrix4fv(this.addr,!1,rh),We(e,n)}}function t0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function e0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function n0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function i0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function s0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function r0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function o0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function a0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function c0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?kh:Bh;e.setTexture2D(t||r,s)}function l0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vh,s)}function h0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Gh,s)}function u0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hh,s)}function f0(i){switch(i){case 5126:return Ym;case 35664:return $m;case 35665:return Zm;case 35666:return Jm;case 35674:return Km;case 35675:return jm;case 35676:return Qm;case 5124:case 35670:return t0;case 35667:case 35671:return e0;case 35668:case 35672:return n0;case 35669:case 35673:return i0;case 5125:return s0;case 36294:return r0;case 36295:return o0;case 36296:return a0;case 35678:case 36198:case 36298:case 36306:case 35682:return c0;case 35679:case 36299:case 36307:return l0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return u0}}function d0(i,t){i.uniform1fv(this.addr,t)}function p0(i,t){let e=Zs(t,this.size,2);i.uniform2fv(this.addr,e)}function m0(i,t){let e=Zs(t,this.size,3);i.uniform3fv(this.addr,e)}function g0(i,t){let e=Zs(t,this.size,4);i.uniform4fv(this.addr,e)}function x0(i,t){let e=Zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _0(i,t){let e=Zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function y0(i,t){let e=Zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function v0(i,t){i.uniform1iv(this.addr,t)}function b0(i,t){i.uniform2iv(this.addr,t)}function M0(i,t){i.uniform3iv(this.addr,t)}function S0(i,t){i.uniform4iv(this.addr,t)}function w0(i,t){i.uniform1uiv(this.addr,t)}function E0(i,t){i.uniform2uiv(this.addr,t)}function T0(i,t){i.uniform3uiv(this.addr,t)}function A0(i,t){i.uniform4uiv(this.addr,t)}function R0(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Bh,r[o])}function C0(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vh,r[o])}function P0(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Gh,r[o])}function L0(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hh,r[o])}function I0(i){switch(i){case 5126:return d0;case 35664:return p0;case 35665:return m0;case 35666:return g0;case 35674:return x0;case 35675:return _0;case 35676:return y0;case 5124:case 35670:return v0;case 35667:case 35671:return b0;case 35668:case 35672:return M0;case 35669:case 35673:return S0;case 5125:return w0;case 36294:return E0;case 36295:return T0;case 36296:return A0;case 35678:case 36198:case 36298:case 36306:case 35682:return R0;case 35679:case 36299:case 36307:return C0;case 35680:case 36300:case 36308:case 36293:return P0;case 36289:case 36303:case 36311:case 36292:return L0}}var Ka=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=f0(e.type)}},ja=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=I0(e.type)}},Qa=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Oa=/(\w+)(\])?(\[|\.)?/g;function ch(i,t){i.seq.push(t),i.map[t.id]=t}function D0(i,t,e){let n=i.name,s=n.length;for(Oa.lastIndex=0;;){let r=Oa.exec(n),o=Oa.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ch(e,l===void 0?new Ka(a,i,t):new ja(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Qa(a),ch(e,u)),e=u}}}var Os=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);D0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function lh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var U0=37297,N0=0;function O0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function F0(i){let t=pe.getPrimaries(pe.workingColorSpace),e=pe.getPrimaries(i),n;switch(t===e?n="":t===xo&&e===go?n="LinearDisplayP3ToLinearSRGB":t===go&&e===xo&&(n="LinearSRGBToLinearDisplayP3"),i){case Xn:case Fo:return[n,"LinearTransferOETF"];case Ke:case Tc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function hh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+O0(i.getShaderSource(t),o)}else return s}function z0(i,t){let e=F0(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function B0(i,t){let e;switch(t){case Wu:e="Linear";break;case Xu:e="Reinhard";break;case qu:e="OptimizedCineon";break;case Yu:e="ACESFilmic";break;case Zu:e="AgX";break;case $u:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function k0(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ds).join(`
`)}function H0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ds).join(`
`)}function V0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function G0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ds(i){return i!==""}function uh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var W0=/^[ \t]*#include +<([\w\d./]+)>/gm;function tc(i){return i.replace(W0,q0)}var X0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function q0(i,t){let e=ae[t];if(e===void 0){let n=X0.get(t);if(n!==void 0)e=ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return tc(e)}var Y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(i){return i.replace(Y0,$0)}function $0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ph(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Z0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===No?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===bu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function J0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fs:case zs:t="ENVMAP_TYPE_CUBE";break;case Oo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function K0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===zs&&(t="ENVMAP_MODE_REFRACTION"),t}function j0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sc:t="ENVMAP_BLENDING_MULTIPLY";break;case Vu:t="ENVMAP_BLENDING_MIX";break;case Gu:t="ENVMAP_BLENDING_ADD";break}return t}function Q0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function tg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Z0(e),l=J0(e),h=K0(e),u=j0(e),f=Q0(e),p=e.isWebGL2?"":k0(e),y=H0(e),_=V0(r),m=s.createProgram(),d,x,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ds).join(`
`),d.length>0&&(d+=`
`),x=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ds).join(`
`),x.length>0&&(x+=`
`)):(d=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),x=[p,ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?ae.tonemapping_pars_fragment:"",e.toneMapping!==Di?B0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,z0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ds).join(`
`)),o=tc(o),o=uh(o,e),o=fh(o,e),a=tc(a),a=uh(a,e),a=fh(a,e),o=dh(o),a=dh(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,d=[y,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,x=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=g+d+o,b=g+x+a,E=lh(s,s.VERTEX_SHADER,v),C=lh(s,s.FRAGMENT_SHADER,b);s.attachShader(m,E),s.attachShader(m,C),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function G(Q){if(i.debug.checkShaderErrors){let bt=s.getProgramInfoLog(m).trim(),O=s.getShaderInfoLog(E).trim(),$=s.getShaderInfoLog(C).trim(),D=!0,H=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,E,C);else{let X=hh(s,E,"vertex"),K=hh(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+bt+`
`+X+`
`+K)}else bt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",bt):(O===""||$==="")&&(H=!1);H&&(Q.diagnostics={runnable:D,programLog:bt,vertexShader:{log:O,prefix:d},fragmentShader:{log:$,prefix:x}})}s.deleteShader(E),s.deleteShader(C),M=new Os(s,m),A=G0(s,m)}let M;this.getUniforms=function(){return M===void 0&&G(this),M};let A;this.getAttributes=function(){return A===void 0&&G(this),A};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,U0)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=N0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=C,this}var eg=0,ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nc(t),e.set(t,n)),n}},nc=class{constructor(t){this.id=eg++,this.code=t,this.usedTimes=0}};function ng(i,t,e,n,s,r,o){let a=new mr,c=new ec,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return M===0?"uv":`uv${M}`}function m(M,A,P,Q,bt){let O=Q.fog,$=bt.geometry,D=M.isMeshStandardMaterial?Q.environment:null,H=(M.isMeshStandardMaterial?e:t).get(M.envMap||D),X=H&&H.mapping===Oo?H.image.height:null,K=y[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let ct=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,rt=ct!==void 0?ct.length:0,_t=0;$.morphAttributes.position!==void 0&&(_t=1),$.morphAttributes.normal!==void 0&&(_t=2),$.morphAttributes.color!==void 0&&(_t=3);let tt,vt,Lt,Ut;if(K){let Gt=Qn[K];tt=Gt.vertexShader,vt=Gt.fragmentShader}else tt=M.vertexShader,vt=M.fragmentShader,c.update(M),Lt=c.getVertexShaderID(M),Ut=c.getFragmentShaderID(M);let Bt=i.getRenderTarget(),$t=bt.isInstancedMesh===!0,Kt=bt.isBatchedMesh===!0,Dt=!!M.map,St=!!M.matcap,Z=!!H,Me=!!M.aoMap,Ft=!!M.lightMap,jt=!!M.bumpMap,zt=!!M.normalMap,he=!!M.displacementMap,Qt=!!M.emissiveMap,L=!!M.metalnessMap,w=!!M.roughnessMap,nt=M.anisotropy>0,wt=M.clearcoat>0,xt=M.iridescence>0,S=M.sheen>0,z=M.transmission>0,k=nt&&!!M.anisotropyMap,W=wt&&!!M.clearcoatMap,q=wt&&!!M.clearcoatNormalMap,ht=wt&&!!M.clearcoatRoughnessMap,F=xt&&!!M.iridescenceMap,at=xt&&!!M.iridescenceThicknessMap,T=S&&!!M.sheenColorMap,V=S&&!!M.sheenRoughnessMap,et=!!M.specularMap,J=!!M.specularColorMap,ut=!!M.specularIntensityMap,Mt=z&&!!M.transmissionMap,mt=z&&!!M.thicknessMap,dt=!!M.gradientMap,j=!!M.alphaMap,N=M.alphaTest>0,ft=!!M.alphaHash,gt=!!M.extensions,Rt=!!$.attributes.uv1,Ct=!!$.attributes.uv2,Ot=!!$.attributes.uv3,Xt=Di;return M.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(Xt=i.toneMapping),{isWebGL2:h,shaderID:K,shaderType:M.type,shaderName:M.name,vertexShader:tt,fragmentShader:vt,defines:M.defines,customVertexShaderID:Lt,customFragmentShaderID:Ut,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Kt,instancing:$t,instancingColor:$t&&bt.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Bt===null?i.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:Xn,map:Dt,matcap:St,envMap:Z,envMapMode:Z&&H.mapping,envMapCubeUVHeight:X,aoMap:Me,lightMap:Ft,bumpMap:jt,normalMap:zt,displacementMap:f&&he,emissiveMap:Qt,normalMapObjectSpace:zt&&M.normalMapType===af,normalMapTangentSpace:zt&&M.normalMapType===Ih,metalnessMap:L,roughnessMap:w,anisotropy:nt,anisotropyMap:k,clearcoat:wt,clearcoatMap:W,clearcoatNormalMap:q,clearcoatRoughnessMap:ht,iridescence:xt,iridescenceMap:F,iridescenceThicknessMap:at,sheen:S,sheenColorMap:T,sheenRoughnessMap:V,specularMap:et,specularColorMap:J,specularIntensityMap:ut,transmission:z,transmissionMap:Mt,thicknessMap:mt,gradientMap:dt,opaque:M.transparent===!1&&M.blending===Us,alphaMap:j,alphaTest:N,alphaHash:ft,combine:M.combine,mapUv:Dt&&_(M.map.channel),aoMapUv:Me&&_(M.aoMap.channel),lightMapUv:Ft&&_(M.lightMap.channel),bumpMapUv:jt&&_(M.bumpMap.channel),normalMapUv:zt&&_(M.normalMap.channel),displacementMapUv:he&&_(M.displacementMap.channel),emissiveMapUv:Qt&&_(M.emissiveMap.channel),metalnessMapUv:L&&_(M.metalnessMap.channel),roughnessMapUv:w&&_(M.roughnessMap.channel),anisotropyMapUv:k&&_(M.anisotropyMap.channel),clearcoatMapUv:W&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:q&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:F&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:at&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:T&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:V&&_(M.sheenRoughnessMap.channel),specularMapUv:et&&_(M.specularMap.channel),specularColorMapUv:J&&_(M.specularColorMap.channel),specularIntensityMapUv:ut&&_(M.specularIntensityMap.channel),transmissionMapUv:Mt&&_(M.transmissionMap.channel),thicknessMapUv:mt&&_(M.thicknessMap.channel),alphaMapUv:j&&_(M.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(zt||nt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,vertexUv1s:Rt,vertexUv2s:Ct,vertexUv3s:Ot,pointsUvs:bt.isPoints===!0&&!!$.attributes.uv&&(Dt||j),fog:!!O,useFog:M.fog===!0,fogExp2:O&&O.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:bt.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:_t,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Dt&&M.map.isVideoTexture===!0&&pe.getTransfer(M.map.colorSpace)===Ee,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Sn,flipSided:M.side===mn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:gt&&M.extensions.derivatives===!0,extensionFragDepth:gt&&M.extensions.fragDepth===!0,extensionDrawBuffers:gt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:gt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:gt&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function d(M){let A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)A.push(P),A.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(x(A,M),g(A,M),A.push(i.outputColorSpace)),A.push(M.customProgramCacheKey),A.join()}function x(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapCubeUVHeight),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.morphAttributeCount),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbes),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function g(M,A){a.disableAll(),A.isWebGL2&&a.enable(0),A.supportsVertexTextures&&a.enable(1),A.instancing&&a.enable(2),A.instancingColor&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),M.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.skinning&&a.enable(4),A.morphTargets&&a.enable(5),A.morphNormals&&a.enable(6),A.morphColors&&a.enable(7),A.premultipliedAlpha&&a.enable(8),A.shadowMapEnabled&&a.enable(9),A.useLegacyLights&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function v(M){let A=y[M.type],P;if(A){let Q=Qn[A];P=Xf.clone(Q.uniforms)}else P=M.uniforms;return P}function b(M,A){let P;for(let Q=0,bt=l.length;Q<bt;Q++){let O=l[Q];if(O.cacheKey===A){P=O,++P.usedTimes;break}}return P===void 0&&(P=new tg(i,A,M,r),l.push(P)),P}function E(M){if(--M.usedTimes===0){let A=l.indexOf(M);l[A]=l[l.length-1],l.pop(),M.destroy()}}function C(M){c.remove(M)}function G(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:b,releaseProgram:E,releaseShaderCache:C,programs:l,dispose:G}}function ig(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function sg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function mh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,p,y,_,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:y,renderOrder:u.renderOrder,z:_,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=y,d.renderOrder=u.renderOrder,d.z=_,d.group=m),t++,d}function a(u,f,p,y,_,m){let d=o(u,f,p,y,_,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(u,f,p,y,_,m){let d=o(u,f,p,y,_,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||sg),n.length>1&&n.sort(f||mh),s.length>1&&s.sort(f||mh)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function rg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new gh,i.set(n,[o])):s>=r.length?(o=new gh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function og(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new ee};break;case"SpotLight":e={position:new B,direction:new B,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function ag(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var cg=0;function lg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hg(i,t){let e=new og,n=ag(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new B);let r=new B,o=new be,a=new be;function c(h,u){let f=0,p=0,y=0;for(let Q=0;Q<9;Q++)s.probe[Q].set(0,0,0);let _=0,m=0,d=0,x=0,g=0,v=0,b=0,E=0,C=0,G=0,M=0;h.sort(lg);let A=u===!0?Math.PI:1;for(let Q=0,bt=h.length;Q<bt;Q++){let O=h[Q],$=O.color,D=O.intensity,H=O.distance,X=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)f+=$.r*D*A,p+=$.g*D*A,y+=$.b*D*A;else if(O.isLightProbe){for(let K=0;K<9;K++)s.probe[K].addScaledVector(O.sh.coefficients[K],D);M++}else if(O.isDirectionalLight){let K=e.get(O);if(K.color.copy(O.color).multiplyScalar(O.intensity*A),O.castShadow){let ct=O.shadow,rt=n.get(O);rt.shadowBias=ct.bias,rt.shadowNormalBias=ct.normalBias,rt.shadowRadius=ct.radius,rt.shadowMapSize=ct.mapSize,s.directionalShadow[_]=rt,s.directionalShadowMap[_]=X,s.directionalShadowMatrix[_]=O.shadow.matrix,v++}s.directional[_]=K,_++}else if(O.isSpotLight){let K=e.get(O);K.position.setFromMatrixPosition(O.matrixWorld),K.color.copy($).multiplyScalar(D*A),K.distance=H,K.coneCos=Math.cos(O.angle),K.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),K.decay=O.decay,s.spot[d]=K;let ct=O.shadow;if(O.map&&(s.spotLightMap[C]=O.map,C++,ct.updateMatrices(O),O.castShadow&&G++),s.spotLightMatrix[d]=ct.matrix,O.castShadow){let rt=n.get(O);rt.shadowBias=ct.bias,rt.shadowNormalBias=ct.normalBias,rt.shadowRadius=ct.radius,rt.shadowMapSize=ct.mapSize,s.spotShadow[d]=rt,s.spotShadowMap[d]=X,E++}d++}else if(O.isRectAreaLight){let K=e.get(O);K.color.copy($).multiplyScalar(D),K.halfWidth.set(O.width*.5,0,0),K.halfHeight.set(0,O.height*.5,0),s.rectArea[x]=K,x++}else if(O.isPointLight){let K=e.get(O);if(K.color.copy(O.color).multiplyScalar(O.intensity*A),K.distance=O.distance,K.decay=O.decay,O.castShadow){let ct=O.shadow,rt=n.get(O);rt.shadowBias=ct.bias,rt.shadowNormalBias=ct.normalBias,rt.shadowRadius=ct.radius,rt.shadowMapSize=ct.mapSize,rt.shadowCameraNear=ct.camera.near,rt.shadowCameraFar=ct.camera.far,s.pointShadow[m]=rt,s.pointShadowMap[m]=X,s.pointShadowMatrix[m]=O.shadow.matrix,b++}s.point[m]=K,m++}else if(O.isHemisphereLight){let K=e.get(O);K.skyColor.copy(O.color).multiplyScalar(D*A),K.groundColor.copy(O.groundColor).multiplyScalar(D*A),s.hemi[g]=K,g++}}x>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Pt.LTC_FLOAT_1,s.rectAreaLTC2=Pt.LTC_FLOAT_2):(s.rectAreaLTC1=Pt.LTC_HALF_1,s.rectAreaLTC2=Pt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Pt.LTC_FLOAT_1,s.rectAreaLTC2=Pt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Pt.LTC_HALF_1,s.rectAreaLTC2=Pt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=p,s.ambient[2]=y;let P=s.hash;(P.directionalLength!==_||P.pointLength!==m||P.spotLength!==d||P.rectAreaLength!==x||P.hemiLength!==g||P.numDirectionalShadows!==v||P.numPointShadows!==b||P.numSpotShadows!==E||P.numSpotMaps!==C||P.numLightProbes!==M)&&(s.directional.length=_,s.spot.length=d,s.rectArea.length=x,s.point.length=m,s.hemi.length=g,s.directionalShadow.length=v,s.directionalShadowMap.length=v,s.pointShadow.length=b,s.pointShadowMap.length=b,s.spotShadow.length=E,s.spotShadowMap.length=E,s.directionalShadowMatrix.length=v,s.pointShadowMatrix.length=b,s.spotLightMatrix.length=E+C-G,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=G,s.numLightProbes=M,P.directionalLength=_,P.pointLength=m,P.spotLength=d,P.rectAreaLength=x,P.hemiLength=g,P.numDirectionalShadows=v,P.numPointShadows=b,P.numSpotShadows=E,P.numSpotMaps=C,P.numLightProbes=M,s.version=cg++)}function l(h,u){let f=0,p=0,y=0,_=0,m=0,d=u.matrixWorldInverse;for(let x=0,g=h.length;x<g;x++){let v=h[x];if(v.isDirectionalLight){let b=s.directional[f];b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(d),f++}else if(v.isSpotLight){let b=s.spot[y];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(d),b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(d),y++}else if(v.isRectAreaLight){let b=s.rectArea[_];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(d),a.identity(),o.copy(v.matrixWorld),o.premultiply(d),a.extractRotation(o),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let b=s.point[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(d),p++}else if(v.isHemisphereLight){let b=s.hemi[m];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(d),m++}}}return{setup:c,setupView:l,state:s}}function xh(i,t){let e=new hg(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function ug(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new xh(i,t),e.set(r,[c])):o>=a.length?(c=new xh(i,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var _r=class extends Qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ic=class extends Qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},fg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dg=`uniform sampler2D shadow_pass;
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
}`;function pg(i,t,e){let n=new xr,s=new qt,r=new qt,o=new Oe,a=new _r({depthPacking:Ec}),c=new ic,l={},h=e.maxTextureSize,u={[ei]:mn,[mn]:ei,[Sn]:Sn},f=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:fg,fragmentShader:dg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let y=new Tn;y.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ye(y,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=No;let d=this.type;this.render=function(E,C,G){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),Q=i.state;Q.setBlending(Ii),Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);let bt=d!==pi&&this.type===pi,O=d===pi&&this.type!==pi;for(let $=0,D=E.length;$<D;$++){let H=E[$],X=H.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let K=X.getFrameExtents();if(s.multiply(K),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,X.mapSize.y=r.y)),X.map===null||bt===!0||O===!0){let rt=this.type!==pi?{minFilter:ln,magFilter:ln}:{};X.map!==null&&X.map.dispose(),X.map=new Nn(s.x,s.y,rt),X.map.texture.name=H.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let ct=X.getViewportCount();for(let rt=0;rt<ct;rt++){let _t=X.getViewport(rt);o.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),Q.viewport(o),X.updateMatrices(H,rt),n=X.getFrustum(),v(C,G,X.camera,H,this.type)}X.isPointLightShadow!==!0&&this.type===pi&&x(X,G),X.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(M,A,P)};function x(E,C){let G=t.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Nn(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(C,null,G,f,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(C,null,G,p,_,null)}function g(E,C,G,M){let A=null,P=G.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)A=P;else if(A=G.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let Q=A.uuid,bt=C.uuid,O=l[Q];O===void 0&&(O={},l[Q]=O);let $=O[bt];$===void 0&&($=A.clone(),O[bt]=$,C.addEventListener("dispose",b)),A=$}if(A.visible=C.visible,A.wireframe=C.wireframe,M===pi?A.side=C.shadowSide!==null?C.shadowSide:C.side:A.side=C.shadowSide!==null?C.shadowSide:u[C.side],A.alphaMap=C.alphaMap,A.alphaTest=C.alphaTest,A.map=C.map,A.clipShadows=C.clipShadows,A.clippingPlanes=C.clippingPlanes,A.clipIntersection=C.clipIntersection,A.displacementMap=C.displacementMap,A.displacementScale=C.displacementScale,A.displacementBias=C.displacementBias,A.wireframeLinewidth=C.wireframeLinewidth,A.linewidth=C.linewidth,G.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let Q=i.properties.get(A);Q.light=G}return A}function v(E,C,G,M,A){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&A===pi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld);let bt=t.update(E),O=E.material;if(Array.isArray(O)){let $=bt.groups;for(let D=0,H=$.length;D<H;D++){let X=$[D],K=O[X.materialIndex];if(K&&K.visible){let ct=g(E,K,M,A);E.onBeforeShadow(i,E,C,G,bt,ct,X),i.renderBufferDirect(G,null,bt,ct,E,X),E.onAfterShadow(i,E,C,G,bt,ct,X)}}}else if(O.visible){let $=g(E,O,M,A);E.onBeforeShadow(i,E,C,G,bt,$,null),i.renderBufferDirect(G,null,bt,$,E,null),E.onAfterShadow(i,E,C,G,bt,$,null)}}let Q=E.children;for(let bt=0,O=Q.length;bt<O;bt++)v(Q[bt],C,G,M,A)}function b(E){E.target.removeEventListener("dispose",b);for(let G in l){let M=l[G],A=E.target.uuid;A in M&&(M[A].dispose(),delete M[A])}}}function mg(i,t,e){let n=e.isWebGL2;function s(){let N=!1,ft=new Oe,gt=null,Rt=new Oe(0,0,0,0);return{setMask:function(Ct){gt!==Ct&&!N&&(i.colorMask(Ct,Ct,Ct,Ct),gt=Ct)},setLocked:function(Ct){N=Ct},setClear:function(Ct,Ot,Xt,fe,Gt){Gt===!0&&(Ct*=fe,Ot*=fe,Xt*=fe),ft.set(Ct,Ot,Xt,fe),Rt.equals(ft)===!1&&(i.clearColor(Ct,Ot,Xt,fe),Rt.copy(ft))},reset:function(){N=!1,gt=null,Rt.set(-1,0,0,0)}}}function r(){let N=!1,ft=null,gt=null,Rt=null;return{setTest:function(Ct){Ct?Kt(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(Ct){ft!==Ct&&!N&&(i.depthMask(Ct),ft=Ct)},setFunc:function(Ct){if(gt!==Ct){switch(Ct){case Nu:i.depthFunc(i.NEVER);break;case Ou:i.depthFunc(i.ALWAYS);break;case Fu:i.depthFunc(i.LESS);break;case uo:i.depthFunc(i.LEQUAL);break;case zu:i.depthFunc(i.EQUAL);break;case Bu:i.depthFunc(i.GEQUAL);break;case ku:i.depthFunc(i.GREATER);break;case Hu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=Ct}},setLocked:function(Ct){N=Ct},setClear:function(Ct){Rt!==Ct&&(i.clearDepth(Ct),Rt=Ct)},reset:function(){N=!1,ft=null,gt=null,Rt=null}}}function o(){let N=!1,ft=null,gt=null,Rt=null,Ct=null,Ot=null,Xt=null,fe=null,Gt=null;return{setTest:function(Zt){N||(Zt?Kt(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(Zt){ft!==Zt&&!N&&(i.stencilMask(Zt),ft=Zt)},setFunc:function(Zt,ge,Te){(gt!==Zt||Rt!==ge||Ct!==Te)&&(i.stencilFunc(Zt,ge,Te),gt=Zt,Rt=ge,Ct=Te)},setOp:function(Zt,ge,Te){(Ot!==Zt||Xt!==ge||fe!==Te)&&(i.stencilOp(Zt,ge,Te),Ot=Zt,Xt=ge,fe=Te)},setLocked:function(Zt){N=Zt},setClear:function(Zt){Gt!==Zt&&(i.clearStencil(Zt),Gt=Zt)},reset:function(){N=!1,ft=null,gt=null,Rt=null,Ct=null,Ot=null,Xt=null,fe=null,Gt=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,u=new WeakMap,f={},p={},y=new WeakMap,_=[],m=null,d=!1,x=null,g=null,v=null,b=null,E=null,C=null,G=null,M=new ee(0,0,0),A=0,P=!1,Q=null,bt=null,O=null,$=null,D=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,K=0,ct=i.getParameter(i.VERSION);ct.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(ct)[1]),X=K>=1):ct.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(ct)[1]),X=K>=2);let rt=null,_t={},tt=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),Lt=new Oe().fromArray(tt),Ut=new Oe().fromArray(vt);function Bt(N,ft,gt,Rt){let Ct=new Uint8Array(4),Ot=i.createTexture();i.bindTexture(N,Ot),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<gt;Xt++)n&&(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)?i.texImage3D(ft,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(ft+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Ot}let $t={};$t[i.TEXTURE_2D]=Bt(i.TEXTURE_2D,i.TEXTURE_2D,1),$t[i.TEXTURE_CUBE_MAP]=Bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&($t[i.TEXTURE_2D_ARRAY]=Bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$t[i.TEXTURE_3D]=Bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Kt(i.DEPTH_TEST),c.setFunc(uo),Qt(!1),L(Jc),Kt(i.CULL_FACE),zt(Ii);function Kt(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function Dt(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function St(N,ft){return p[N]!==ft?(i.bindFramebuffer(N,ft),p[N]=ft,n&&(N===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=ft),N===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=ft)),!0):!1}function Z(N,ft){let gt=_,Rt=!1;if(N)if(gt=y.get(ft),gt===void 0&&(gt=[],y.set(ft,gt)),N.isWebGLMultipleRenderTargets){let Ct=N.texture;if(gt.length!==Ct.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let Ot=0,Xt=Ct.length;Ot<Xt;Ot++)gt[Ot]=i.COLOR_ATTACHMENT0+Ot;gt.length=Ct.length,Rt=!0}}else gt[0]!==i.COLOR_ATTACHMENT0&&(gt[0]=i.COLOR_ATTACHMENT0,Rt=!0);else gt[0]!==i.BACK&&(gt[0]=i.BACK,Rt=!0);Rt&&(e.isWebGL2?i.drawBuffers(gt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(gt))}function Me(N){return m!==N?(i.useProgram(N),m=N,!0):!1}let Ft={[mi]:i.FUNC_ADD,[Mu]:i.FUNC_SUBTRACT,[Su]:i.FUNC_REVERSE_SUBTRACT};if(n)Ft[tl]=i.MIN,Ft[el]=i.MAX;else{let N=t.get("EXT_blend_minmax");N!==null&&(Ft[tl]=N.MIN_EXT,Ft[el]=N.MAX_EXT)}let jt={[Sr]:i.ZERO,[Ys]:i.ONE,[wu]:i.SRC_COLOR,[Ki]:i.SRC_ALPHA,[Pu]:i.SRC_ALPHA_SATURATE,[Ru]:i.DST_COLOR,[Tu]:i.DST_ALPHA,[Eu]:i.ONE_MINUS_SRC_COLOR,[ji]:i.ONE_MINUS_SRC_ALPHA,[Cu]:i.ONE_MINUS_DST_COLOR,[Au]:i.ONE_MINUS_DST_ALPHA,[Lu]:i.CONSTANT_COLOR,[Iu]:i.ONE_MINUS_CONSTANT_COLOR,[Du]:i.CONSTANT_ALPHA,[Uu]:i.ONE_MINUS_CONSTANT_ALPHA};function zt(N,ft,gt,Rt,Ct,Ot,Xt,fe,Gt,Zt){if(N===Ii){d===!0&&(Dt(i.BLEND),d=!1);return}if(d===!1&&(Kt(i.BLEND),d=!0),N!==Mr){if(N!==x||Zt!==P){if((g!==mi||E!==mi)&&(i.blendEquation(i.FUNC_ADD),g=mi,E=mi),Zt)switch(N){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kc:i.blendFunc(i.ONE,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,b=null,C=null,G=null,M.set(0,0,0),A=0,x=N,P=Zt}return}Ct=Ct||ft,Ot=Ot||gt,Xt=Xt||Rt,(ft!==g||Ct!==E)&&(i.blendEquationSeparate(Ft[ft],Ft[Ct]),g=ft,E=Ct),(gt!==v||Rt!==b||Ot!==C||Xt!==G)&&(i.blendFuncSeparate(jt[gt],jt[Rt],jt[Ot],jt[Xt]),v=gt,b=Rt,C=Ot,G=Xt),(fe.equals(M)===!1||Gt!==A)&&(i.blendColor(fe.r,fe.g,fe.b,Gt),M.copy(fe),A=Gt),x=N,P=!1}function he(N,ft){N.side===Sn?Dt(i.CULL_FACE):Kt(i.CULL_FACE);let gt=N.side===mn;ft&&(gt=!gt),Qt(gt),N.blending===Us&&N.transparent===!1?zt(Ii):zt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),c.setFunc(N.depthFunc),c.setTest(N.depthTest),c.setMask(N.depthWrite),a.setMask(N.colorWrite);let Rt=N.stencilWrite;l.setTest(Rt),Rt&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),nt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Kt(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(N){Q!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),Q=N)}function L(N){N!==yu?(Kt(i.CULL_FACE),N!==bt&&(N===Jc?i.cullFace(i.BACK):N===vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),bt=N}function w(N){N!==O&&(X&&i.lineWidth(N),O=N)}function nt(N,ft,gt){N?(Kt(i.POLYGON_OFFSET_FILL),($!==ft||D!==gt)&&(i.polygonOffset(ft,gt),$=ft,D=gt)):Dt(i.POLYGON_OFFSET_FILL)}function wt(N){N?Kt(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function xt(N){N===void 0&&(N=i.TEXTURE0+H-1),rt!==N&&(i.activeTexture(N),rt=N)}function S(N,ft,gt){gt===void 0&&(rt===null?gt=i.TEXTURE0+H-1:gt=rt);let Rt=_t[gt];Rt===void 0&&(Rt={type:void 0,texture:void 0},_t[gt]=Rt),(Rt.type!==N||Rt.texture!==ft)&&(rt!==gt&&(i.activeTexture(gt),rt=gt),i.bindTexture(N,ft||$t[N]),Rt.type=N,Rt.texture=ft)}function z(){let N=_t[rt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function k(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function W(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function F(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function T(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(N){Lt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Lt.copy(N))}function Mt(N){Ut.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Ut.copy(N))}function mt(N,ft){let gt=u.get(ft);gt===void 0&&(gt=new WeakMap,u.set(ft,gt));let Rt=gt.get(N);Rt===void 0&&(Rt=i.getUniformBlockIndex(ft,N.name),gt.set(N,Rt))}function dt(N,ft){let Rt=u.get(ft).get(N);h.get(ft)!==Rt&&(i.uniformBlockBinding(ft,Rt,N.__bindingPointIndex),h.set(ft,Rt))}function j(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},rt=null,_t={},p={},y=new WeakMap,_=[],m=null,d=!1,x=null,g=null,v=null,b=null,E=null,C=null,G=null,M=new ee(0,0,0),A=0,P=!1,Q=null,bt=null,O=null,$=null,D=null,Lt.set(0,0,i.canvas.width,i.canvas.height),Ut.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Kt,disable:Dt,bindFramebuffer:St,drawBuffers:Z,useProgram:Me,setBlending:zt,setMaterial:he,setFlipSided:Qt,setCullFace:L,setLineWidth:w,setPolygonOffset:nt,setScissorTest:wt,activeTexture:xt,bindTexture:S,unbindTexture:z,compressedTexImage2D:k,compressedTexImage3D:W,texImage2D:et,texImage3D:J,updateUBOMapping:mt,uniformBlockBinding:dt,texStorage2D:T,texStorage3D:V,texSubImage2D:q,texSubImage3D:ht,compressedTexSubImage2D:F,compressedTexSubImage3D:at,scissor:ut,viewport:Mt,reset:j}}function gg(i,t,e,n,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(L,w){return p?new OffscreenCanvas(L,w):vo("canvas")}function _(L,w,nt,wt){let xt=1;if((L.width>wt||L.height>wt)&&(xt=wt/Math.max(L.width,L.height)),xt<1||w===!0)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap){let S=w?yo:Math.floor,z=S(xt*L.width),k=S(xt*L.height);u===void 0&&(u=y(z,k));let W=nt?y(z,k):u;return W.width=z,W.height=k,W.getContext("2d").drawImage(L,0,0,z,k),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+z+"x"+k+")."),W}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),L;return L}function m(L){return qa(L.width)&&qa(L.height)}function d(L){return a?!1:L.wrapS!==Gn||L.wrapT!==Gn||L.minFilter!==ln&&L.minFilter!==hn}function x(L,w){return L.generateMipmaps&&w&&L.minFilter!==ln&&L.minFilter!==hn}function g(L){i.generateMipmap(L)}function v(L,w,nt,wt,xt=!1){if(a===!1)return w;if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let S=w;if(w===i.RED&&(nt===i.FLOAT&&(S=i.R32F),nt===i.HALF_FLOAT&&(S=i.R16F),nt===i.UNSIGNED_BYTE&&(S=i.R8)),w===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(S=i.R8UI),nt===i.UNSIGNED_SHORT&&(S=i.R16UI),nt===i.UNSIGNED_INT&&(S=i.R32UI),nt===i.BYTE&&(S=i.R8I),nt===i.SHORT&&(S=i.R16I),nt===i.INT&&(S=i.R32I)),w===i.RG&&(nt===i.FLOAT&&(S=i.RG32F),nt===i.HALF_FLOAT&&(S=i.RG16F),nt===i.UNSIGNED_BYTE&&(S=i.RG8)),w===i.RGBA){let z=xt?mo:pe.getTransfer(wt);nt===i.FLOAT&&(S=i.RGBA32F),nt===i.HALF_FLOAT&&(S=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(S=z===Ee?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT_4_4_4_4&&(S=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(S=i.RGB5_A1)}return(S===i.R16F||S===i.R32F||S===i.RG16F||S===i.RG32F||S===i.RGBA16F||S===i.RGBA32F)&&t.get("EXT_color_buffer_float"),S}function b(L,w,nt){return x(L,nt)===!0||L.isFramebufferTexture&&L.minFilter!==ln&&L.minFilter!==hn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function E(L){return L===ln||L===nl||L===ca?i.NEAREST:i.LINEAR}function C(L){let w=L.target;w.removeEventListener("dispose",C),M(w),w.isVideoTexture&&h.delete(w)}function G(L){let w=L.target;w.removeEventListener("dispose",G),P(w)}function M(L){let w=n.get(L);if(w.__webglInit===void 0)return;let nt=L.source,wt=f.get(nt);if(wt){let xt=wt[w.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&A(L),Object.keys(wt).length===0&&f.delete(nt)}n.remove(L)}function A(L){let w=n.get(L);i.deleteTexture(w.__webglTexture);let nt=L.source,wt=f.get(nt);delete wt[w.__cacheKey],o.memory.textures--}function P(L){let w=L.texture,nt=n.get(L),wt=n.get(w);if(wt.__webglTexture!==void 0&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(nt.__webglFramebuffer[xt]))for(let S=0;S<nt.__webglFramebuffer[xt].length;S++)i.deleteFramebuffer(nt.__webglFramebuffer[xt][S]);else i.deleteFramebuffer(nt.__webglFramebuffer[xt]);nt.__webglDepthbuffer&&i.deleteRenderbuffer(nt.__webglDepthbuffer[xt])}else{if(Array.isArray(nt.__webglFramebuffer))for(let xt=0;xt<nt.__webglFramebuffer.length;xt++)i.deleteFramebuffer(nt.__webglFramebuffer[xt]);else i.deleteFramebuffer(nt.__webglFramebuffer);if(nt.__webglDepthbuffer&&i.deleteRenderbuffer(nt.__webglDepthbuffer),nt.__webglMultisampledFramebuffer&&i.deleteFramebuffer(nt.__webglMultisampledFramebuffer),nt.__webglColorRenderbuffer)for(let xt=0;xt<nt.__webglColorRenderbuffer.length;xt++)nt.__webglColorRenderbuffer[xt]&&i.deleteRenderbuffer(nt.__webglColorRenderbuffer[xt]);nt.__webglDepthRenderbuffer&&i.deleteRenderbuffer(nt.__webglDepthRenderbuffer)}if(L.isWebGLMultipleRenderTargets)for(let xt=0,S=w.length;xt<S;xt++){let z=n.get(w[xt]);z.__webglTexture&&(i.deleteTexture(z.__webglTexture),o.memory.textures--),n.remove(w[xt])}n.remove(w),n.remove(L)}let Q=0;function bt(){Q=0}function O(){let L=Q;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),Q+=1,L}function $(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function D(L,w){let nt=n.get(L);if(L.isVideoTexture&&he(L),L.isRenderTargetTexture===!1&&L.version>0&&nt.__version!==L.version){let wt=L.image;if(wt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(nt,L,w);return}}e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+w)}function H(L,w){let nt=n.get(L);if(L.version>0&&nt.__version!==L.version){Lt(nt,L,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+w)}function X(L,w){let nt=n.get(L);if(L.version>0&&nt.__version!==L.version){Lt(nt,L,w);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+w)}function K(L,w){let nt=n.get(L);if(L.version>0&&nt.__version!==L.version){Ut(nt,L,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+w)}let ct={[Ga]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[Wa]:i.MIRRORED_REPEAT},rt={[ln]:i.NEAREST,[nl]:i.NEAREST_MIPMAP_NEAREST,[ca]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[Ju]:i.LINEAR_MIPMAP_NEAREST,[fr]:i.LINEAR_MIPMAP_LINEAR},_t={[cf]:i.NEVER,[pf]:i.ALWAYS,[lf]:i.LESS,[Dh]:i.LEQUAL,[hf]:i.EQUAL,[df]:i.GEQUAL,[uf]:i.GREATER,[ff]:i.NOTEQUAL};function tt(L,w,nt){if(nt?(i.texParameteri(L,i.TEXTURE_WRAP_S,ct[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ct[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ct[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,rt[w.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,rt[w.minFilter])):(i.texParameteri(L,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(L,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(w.wrapS!==Gn||w.wrapT!==Gn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(L,i.TEXTURE_MAG_FILTER,E(w.magFilter)),i.texParameteri(L,i.TEXTURE_MIN_FILTER,E(w.minFilter)),w.minFilter!==ln&&w.minFilter!==hn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,_t[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let wt=t.get("EXT_texture_filter_anisotropic");if(w.magFilter===ln||w.minFilter!==ca&&w.minFilter!==fr||w.type===Li&&t.has("OES_texture_float_linear")===!1||a===!1&&w.type===dr&&t.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||n.get(w).__currentAnisotropy)&&(i.texParameterf(L,wt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy)}}function vt(L,w){let nt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",C));let wt=w.source,xt=f.get(wt);xt===void 0&&(xt={},f.set(wt,xt));let S=$(w);if(S!==L.__cacheKey){xt[S]===void 0&&(xt[S]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),xt[S].usedTimes++;let z=xt[L.__cacheKey];z!==void 0&&(xt[L.__cacheKey].usedTimes--,z.usedTimes===0&&A(w)),L.__cacheKey=S,L.__webglTexture=xt[S].texture}return nt}function Lt(L,w,nt){let wt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(wt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(wt=i.TEXTURE_3D);let xt=vt(L,w),S=w.source;e.bindTexture(wt,L.__webglTexture,i.TEXTURE0+nt);let z=n.get(S);if(S.version!==z.__version||xt===!0){e.activeTexture(i.TEXTURE0+nt);let k=pe.getPrimaries(pe.workingColorSpace),W=w.colorSpace===Dn?null:pe.getPrimaries(w.colorSpace),q=w.colorSpace===Dn||k===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let ht=d(w)&&m(w.image)===!1,F=_(w.image,ht,!1,s.maxTextureSize);F=Qt(w,F);let at=m(F)||a,T=r.convert(w.format,w.colorSpace),V=r.convert(w.type),et=v(w.internalFormat,T,V,w.colorSpace,w.isVideoTexture);tt(wt,w,at);let J,ut=w.mipmaps,Mt=a&&w.isVideoTexture!==!0&&et!==Ph,mt=z.__version===void 0||xt===!0,dt=b(w,F,at);if(w.isDepthTexture)et=i.DEPTH_COMPONENT,a?w.type===Li?et=i.DEPTH_COMPONENT32F:w.type===ti?et=i.DEPTH_COMPONENT24:w.type===$i?et=i.DEPTH24_STENCIL8:et=i.DEPTH_COMPONENT16:w.type===Li&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===Zi&&et===i.DEPTH_COMPONENT&&w.type!==wc&&w.type!==ti&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=ti,V=r.convert(w.type)),w.format===Bs&&et===i.DEPTH_COMPONENT&&(et=i.DEPTH_STENCIL,w.type!==$i&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=$i,V=r.convert(w.type))),mt&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,et,F.width,F.height):e.texImage2D(i.TEXTURE_2D,0,et,F.width,F.height,0,T,V,null));else if(w.isDataTexture)if(ut.length>0&&at){Mt&&mt&&e.texStorage2D(i.TEXTURE_2D,dt,et,ut[0].width,ut[0].height);for(let j=0,N=ut.length;j<N;j++)J=ut[j],Mt?e.texSubImage2D(i.TEXTURE_2D,j,0,0,J.width,J.height,T,V,J.data):e.texImage2D(i.TEXTURE_2D,j,et,J.width,J.height,0,T,V,J.data);w.generateMipmaps=!1}else Mt?(mt&&e.texStorage2D(i.TEXTURE_2D,dt,et,F.width,F.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,F.width,F.height,T,V,F.data)):e.texImage2D(i.TEXTURE_2D,0,et,F.width,F.height,0,T,V,F.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Mt&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,et,ut[0].width,ut[0].height,F.depth);for(let j=0,N=ut.length;j<N;j++)J=ut[j],w.format!==Wn?T!==null?Mt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,J.width,J.height,F.depth,T,J.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,et,J.width,J.height,F.depth,0,J.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,J.width,J.height,F.depth,T,V,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,et,J.width,J.height,F.depth,0,T,V,J.data)}else{Mt&&mt&&e.texStorage2D(i.TEXTURE_2D,dt,et,ut[0].width,ut[0].height);for(let j=0,N=ut.length;j<N;j++)J=ut[j],w.format!==Wn?T!==null?Mt?e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,J.width,J.height,T,J.data):e.compressedTexImage2D(i.TEXTURE_2D,j,et,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?e.texSubImage2D(i.TEXTURE_2D,j,0,0,J.width,J.height,T,V,J.data):e.texImage2D(i.TEXTURE_2D,j,et,J.width,J.height,0,T,V,J.data)}else if(w.isDataArrayTexture)Mt?(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,et,F.width,F.height,F.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,T,V,F.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,et,F.width,F.height,F.depth,0,T,V,F.data);else if(w.isData3DTexture)Mt?(mt&&e.texStorage3D(i.TEXTURE_3D,dt,et,F.width,F.height,F.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,T,V,F.data)):e.texImage3D(i.TEXTURE_3D,0,et,F.width,F.height,F.depth,0,T,V,F.data);else if(w.isFramebufferTexture){if(mt)if(Mt)e.texStorage2D(i.TEXTURE_2D,dt,et,F.width,F.height);else{let j=F.width,N=F.height;for(let ft=0;ft<dt;ft++)e.texImage2D(i.TEXTURE_2D,ft,et,j,N,0,T,V,null),j>>=1,N>>=1}}else if(ut.length>0&&at){Mt&&mt&&e.texStorage2D(i.TEXTURE_2D,dt,et,ut[0].width,ut[0].height);for(let j=0,N=ut.length;j<N;j++)J=ut[j],Mt?e.texSubImage2D(i.TEXTURE_2D,j,0,0,T,V,J):e.texImage2D(i.TEXTURE_2D,j,et,T,V,J);w.generateMipmaps=!1}else Mt?(mt&&e.texStorage2D(i.TEXTURE_2D,dt,et,F.width,F.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,T,V,F)):e.texImage2D(i.TEXTURE_2D,0,et,T,V,F);x(w,at)&&g(wt),z.__version=S.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Ut(L,w,nt){if(w.image.length!==6)return;let wt=vt(L,w),xt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+nt);let S=n.get(xt);if(xt.version!==S.__version||wt===!0){e.activeTexture(i.TEXTURE0+nt);let z=pe.getPrimaries(pe.workingColorSpace),k=w.colorSpace===Dn?null:pe.getPrimaries(w.colorSpace),W=w.colorSpace===Dn||z===k?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let q=w.isCompressedTexture||w.image[0].isCompressedTexture,ht=w.image[0]&&w.image[0].isDataTexture,F=[];for(let j=0;j<6;j++)!q&&!ht?F[j]=_(w.image[j],!1,!0,s.maxCubemapSize):F[j]=ht?w.image[j].image:w.image[j],F[j]=Qt(w,F[j]);let at=F[0],T=m(at)||a,V=r.convert(w.format,w.colorSpace),et=r.convert(w.type),J=v(w.internalFormat,V,et,w.colorSpace),ut=a&&w.isVideoTexture!==!0,Mt=S.__version===void 0||wt===!0,mt=b(w,at,T);tt(i.TEXTURE_CUBE_MAP,w,T);let dt;if(q){ut&&Mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,J,at.width,at.height);for(let j=0;j<6;j++){dt=F[j].mipmaps;for(let N=0;N<dt.length;N++){let ft=dt[N];w.format!==Wn?V!==null?ut?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,N,0,0,ft.width,ft.height,V,ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,N,J,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,N,0,0,ft.width,ft.height,V,et,ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,N,J,ft.width,ft.height,0,V,et,ft.data)}}}else{dt=w.mipmaps,ut&&Mt&&(dt.length>0&&mt++,e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,J,F[0].width,F[0].height));for(let j=0;j<6;j++)if(ht){ut?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,F[j].width,F[j].height,V,et,F[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,J,F[j].width,F[j].height,0,V,et,F[j].data);for(let N=0;N<dt.length;N++){let gt=dt[N].image[j].image;ut?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,N+1,0,0,gt.width,gt.height,V,et,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,N+1,J,gt.width,gt.height,0,V,et,gt.data)}}else{ut?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,V,et,F[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,J,V,et,F[j]);for(let N=0;N<dt.length;N++){let ft=dt[N];ut?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,N+1,0,0,V,et,ft.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,N+1,J,V,et,ft.image[j])}}}x(w,T)&&g(i.TEXTURE_CUBE_MAP),S.__version=xt.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Bt(L,w,nt,wt,xt,S){let z=r.convert(nt.format,nt.colorSpace),k=r.convert(nt.type),W=v(nt.internalFormat,z,k,nt.colorSpace);if(!n.get(w).__hasExternalTextures){let ht=Math.max(1,w.width>>S),F=Math.max(1,w.height>>S);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,S,W,ht,F,w.depth,0,z,k,null):e.texImage2D(xt,S,W,ht,F,0,z,k,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),zt(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,xt,n.get(nt).__webglTexture,0,jt(w)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,wt,xt,n.get(nt).__webglTexture,S),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(L,w,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer&&!w.stencilBuffer){let wt=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(nt||zt(w)){let xt=w.depthTexture;xt&&xt.isDepthTexture&&(xt.type===Li?wt=i.DEPTH_COMPONENT32F:xt.type===ti&&(wt=i.DEPTH_COMPONENT24));let S=jt(w);zt(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,S,wt,w.width,w.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,S,wt,w.width,w.height)}else i.renderbufferStorage(i.RENDERBUFFER,wt,w.width,w.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,L)}else if(w.depthBuffer&&w.stencilBuffer){let wt=jt(w);nt&&zt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,i.DEPTH24_STENCIL8,w.width,w.height):zt(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,i.DEPTH24_STENCIL8,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,L)}else{let wt=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let xt=0;xt<wt.length;xt++){let S=wt[xt],z=r.convert(S.format,S.colorSpace),k=r.convert(S.type),W=v(S.internalFormat,z,k,S.colorSpace),q=jt(w);nt&&zt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,q,W,w.width,w.height):zt(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q,W,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,W,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Kt(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),D(w.depthTexture,0);let wt=n.get(w.depthTexture).__webglTexture,xt=jt(w);if(w.depthTexture.format===Zi)zt(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,wt,0,xt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,wt,0);else if(w.depthTexture.format===Bs)zt(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,wt,0,xt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,wt,0);else throw new Error("Unknown depthTexture format")}function Dt(L){let w=n.get(L),nt=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");Kt(w.__webglFramebuffer,L)}else if(nt){w.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[wt]),w.__webglDepthbuffer[wt]=i.createRenderbuffer(),$t(w.__webglDepthbuffer[wt],L,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=i.createRenderbuffer(),$t(w.__webglDepthbuffer,L,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(L,w,nt){let wt=n.get(L);w!==void 0&&Bt(wt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&Dt(L)}function Z(L){let w=L.texture,nt=n.get(L),wt=n.get(w);L.addEventListener("dispose",G),L.isWebGLMultipleRenderTargets!==!0&&(wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture()),wt.__version=w.version,o.memory.textures++);let xt=L.isWebGLCubeRenderTarget===!0,S=L.isWebGLMultipleRenderTargets===!0,z=m(L)||a;if(xt){nt.__webglFramebuffer=[];for(let k=0;k<6;k++)if(a&&w.mipmaps&&w.mipmaps.length>0){nt.__webglFramebuffer[k]=[];for(let W=0;W<w.mipmaps.length;W++)nt.__webglFramebuffer[k][W]=i.createFramebuffer()}else nt.__webglFramebuffer[k]=i.createFramebuffer()}else{if(a&&w.mipmaps&&w.mipmaps.length>0){nt.__webglFramebuffer=[];for(let k=0;k<w.mipmaps.length;k++)nt.__webglFramebuffer[k]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(S)if(s.drawBuffers){let k=L.texture;for(let W=0,q=k.length;W<q;W++){let ht=n.get(k[W]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&L.samples>0&&zt(L)===!1){let k=S?w:[w];nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let W=0;W<k.length;W++){let q=k[W];nt.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[W]);let ht=r.convert(q.format,q.colorSpace),F=r.convert(q.type),at=v(q.internalFormat,ht,F,q.colorSpace,L.isXRRenderTarget===!0),T=jt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,T,at,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,nt.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),$t(nt.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,wt.__webglTexture),tt(i.TEXTURE_CUBE_MAP,w,z);for(let k=0;k<6;k++)if(a&&w.mipmaps&&w.mipmaps.length>0)for(let W=0;W<w.mipmaps.length;W++)Bt(nt.__webglFramebuffer[k][W],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+k,W);else Bt(nt.__webglFramebuffer[k],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);x(w,z)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(S){let k=L.texture;for(let W=0,q=k.length;W<q;W++){let ht=k[W],F=n.get(ht);e.bindTexture(i.TEXTURE_2D,F.__webglTexture),tt(i.TEXTURE_2D,ht,z),Bt(nt.__webglFramebuffer,L,ht,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,0),x(ht,z)&&g(i.TEXTURE_2D)}e.unbindTexture()}else{let k=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(a?k=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(k,wt.__webglTexture),tt(k,w,z),a&&w.mipmaps&&w.mipmaps.length>0)for(let W=0;W<w.mipmaps.length;W++)Bt(nt.__webglFramebuffer[W],L,w,i.COLOR_ATTACHMENT0,k,W);else Bt(nt.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,k,0);x(w,z)&&g(k),e.unbindTexture()}L.depthBuffer&&Dt(L)}function Me(L){let w=m(L)||a,nt=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let wt=0,xt=nt.length;wt<xt;wt++){let S=nt[wt];if(x(S,w)){let z=L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,k=n.get(S).__webglTexture;e.bindTexture(z,k),g(z),e.unbindTexture()}}}function Ft(L){if(a&&L.samples>0&&zt(L)===!1){let w=L.isWebGLMultipleRenderTargets?L.texture:[L.texture],nt=L.width,wt=L.height,xt=i.COLOR_BUFFER_BIT,S=[],z=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=n.get(L),W=L.isWebGLMultipleRenderTargets===!0;if(W)for(let q=0;q<w.length;q++)e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,k.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let q=0;q<w.length;q++){S.push(i.COLOR_ATTACHMENT0+q),L.depthBuffer&&S.push(z);let ht=k.__ignoreDepthValues!==void 0?k.__ignoreDepthValues:!1;if(ht===!1&&(L.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),W&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,k.__webglColorRenderbuffer[q]),ht===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[z]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[z])),W){let F=n.get(w[q]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,nt,wt,0,0,nt,wt,xt,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,S)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let q=0;q<w.length;q++){e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,k.__webglColorRenderbuffer[q]);let ht=n.get(w[q]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,k.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.TEXTURE_2D,ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}}function jt(L){return Math.min(s.maxSamples,L.samples)}function zt(L){let w=n.get(L);return a&&L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function he(L){let w=o.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function Qt(L,w){let nt=L.colorSpace,wt=L.format,xt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===Xa||nt!==Xn&&nt!==Dn&&(pe.getTransfer(nt)===Ee?a===!1?t.has("EXT_sRGB")===!0&&wt===Wn?(L.format=Xa,L.minFilter=hn,L.generateMipmaps=!1):w=bo.sRGBToLinear(w):(wt!==Wn||xt!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),w}this.allocateTextureUnit=O,this.resetTextureUnits=bt,this.setTexture2D=D,this.setTexture2DArray=H,this.setTexture3D=X,this.setTextureCube=K,this.rebindTextures=St,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=zt}function xg(i,t,e){let n=e.isWebGL2;function s(r,o=Dn){let a,c=pe.getTransfer(o);if(r===Ui)return i.UNSIGNED_BYTE;if(r===Eh)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Th)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Ku)return i.BYTE;if(r===ju)return i.SHORT;if(r===wc)return i.UNSIGNED_SHORT;if(r===wh)return i.INT;if(r===ti)return i.UNSIGNED_INT;if(r===Li)return i.FLOAT;if(r===dr)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Qu)return i.ALPHA;if(r===Wn)return i.RGBA;if(r===tf)return i.LUMINANCE;if(r===ef)return i.LUMINANCE_ALPHA;if(r===Zi)return i.DEPTH_COMPONENT;if(r===Bs)return i.DEPTH_STENCIL;if(r===Xa)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===nf)return i.RED;if(r===Ah)return i.RED_INTEGER;if(r===sf)return i.RG;if(r===Rh)return i.RG_INTEGER;if(r===Ch)return i.RGBA_INTEGER;if(r===la||r===ha||r===ua||r===fa)if(c===Ee)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===la)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ha)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ua)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===fa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===la)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ha)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ua)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===fa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===il||r===sl||r===rl||r===ol)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===il)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===sl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===rl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ol)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ph)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===al||r===cl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===al)return c===Ee?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===cl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ll||r===hl||r===ul||r===fl||r===dl||r===pl||r===ml||r===gl||r===xl||r===_l||r===yl||r===vl||r===bl||r===Ml)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===ll)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===hl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ul)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===fl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===dl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===pl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ml)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===gl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===xl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===_l)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===yl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===vl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===bl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ml)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===da||r===Sl||r===wl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===da)return c===Ee?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Sl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===wl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===rf||r===El||r===Tl||r===Al)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===da)return a.COMPRESSED_RED_RGTC1_EXT;if(r===El)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Tl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Al)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===$i?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var sc=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},wn=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},_g={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),d=this._getHandJoint(l,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,y=.005;l.inputState.pinching&&f>p+y?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-y&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_g)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rc=class extends ni{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,y=null,_=e.getContextAttributes(),m=null,d=null,x=[],g=[],v=new qt,b=null,E=new un;E.layers.enable(1),E.viewport=new Oe;let C=new un;C.layers.enable(2),C.viewport=new Oe;let G=[E,C],M=new sc;M.layers.enable(1),M.layers.enable(2);let A=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let vt=x[tt];return vt===void 0&&(vt=new ur,x[tt]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(tt){let vt=x[tt];return vt===void 0&&(vt=new ur,x[tt]=vt),vt.getGripSpace()},this.getHand=function(tt){let vt=x[tt];return vt===void 0&&(vt=new ur,x[tt]=vt),vt.getHandSpace()};function Q(tt){let vt=g.indexOf(tt.inputSource);if(vt===-1)return;let Lt=x[vt];Lt!==void 0&&(Lt.update(tt.inputSource,tt.frame,l||o),Lt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function bt(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",bt),s.removeEventListener("inputsourceschange",O);for(let tt=0;tt<x.length;tt++){let vt=g[tt];vt!==null&&(g[tt]=null,x[tt].disconnect(vt))}A=null,P=null,t.setRenderTarget(m),p=null,f=null,u=null,s=null,d=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",bt),s.addEventListener("inputsourceschange",O),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let vt={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new Nn(p.framebufferWidth,p.framebufferHeight,{format:Wn,type:Ui,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let vt=null,Lt=null,Ut=null;_.depth&&(Ut=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=_.stencil?Bs:Zi,Lt=_.stencil?$i:ti);let Bt={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),d=new Nn(f.textureWidth,f.textureHeight,{format:Wn,type:Ui,depthTexture:new Ws(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let $t=t.properties.get(d);$t.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function O(tt){for(let vt=0;vt<tt.removed.length;vt++){let Lt=tt.removed[vt],Ut=g.indexOf(Lt);Ut>=0&&(g[Ut]=null,x[Ut].disconnect(Lt))}for(let vt=0;vt<tt.added.length;vt++){let Lt=tt.added[vt],Ut=g.indexOf(Lt);if(Ut===-1){for(let $t=0;$t<x.length;$t++)if($t>=g.length){g.push(Lt),Ut=$t;break}else if(g[$t]===null){g[$t]=Lt,Ut=$t;break}if(Ut===-1)break}let Bt=x[Ut];Bt&&Bt.connect(Lt)}}let $=new B,D=new B;function H(tt,vt,Lt){$.setFromMatrixPosition(vt.matrixWorld),D.setFromMatrixPosition(Lt.matrixWorld);let Ut=$.distanceTo(D),Bt=vt.projectionMatrix.elements,$t=Lt.projectionMatrix.elements,Kt=Bt[14]/(Bt[10]-1),Dt=Bt[14]/(Bt[10]+1),St=(Bt[9]+1)/Bt[5],Z=(Bt[9]-1)/Bt[5],Me=(Bt[8]-1)/Bt[0],Ft=($t[8]+1)/$t[0],jt=Kt*Me,zt=Kt*Ft,he=Ut/(-Me+Ft),Qt=he*-Me;vt.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Qt),tt.translateZ(he),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert();let L=Kt+he,w=Dt+he,nt=jt-Qt,wt=zt+(Ut-Qt),xt=St*Dt/w*L,S=Z*Dt/w*L;tt.projectionMatrix.makePerspective(nt,wt,xt,S,L,w),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}function X(tt,vt){vt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(vt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;M.near=C.near=E.near=tt.near,M.far=C.far=E.far=tt.far,(A!==M.near||P!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),A=M.near,P=M.far);let vt=tt.parent,Lt=M.cameras;X(M,vt);for(let Ut=0;Ut<Lt.length;Ut++)X(Lt[Ut],vt);Lt.length===2?H(M,E,C):M.projectionMatrix.copy(E.projectionMatrix),K(tt,M,vt)};function K(tt,vt,Lt){Lt===null?tt.matrix.copy(vt.matrixWorld):(tt.matrix.copy(Lt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(vt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(vt.projectionMatrix),tt.projectionMatrixInverse.copy(vt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=pr*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(tt){c=tt,f!==null&&(f.fixedFoveation=tt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=tt)};let ct=null;function rt(tt,vt){if(h=vt.getViewerPose(l||o),y=vt,h!==null){let Lt=h.views;p!==null&&(t.setRenderTargetFramebuffer(d,p.framebuffer),t.setRenderTarget(d));let Ut=!1;Lt.length!==M.cameras.length&&(M.cameras.length=0,Ut=!0);for(let Bt=0;Bt<Lt.length;Bt++){let $t=Lt[Bt],Kt=null;if(p!==null)Kt=p.getViewport($t);else{let St=u.getViewSubImage(f,$t);Kt=St.viewport,Bt===0&&(t.setRenderTargetTextures(d,St.colorTexture,f.ignoreDepthValues?void 0:St.depthStencilTexture),t.setRenderTarget(d))}let Dt=G[Bt];Dt===void 0&&(Dt=new un,Dt.layers.enable(Bt),Dt.viewport=new Oe,G[Bt]=Dt),Dt.matrix.fromArray($t.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray($t.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Bt===0&&(M.matrix.copy(Dt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Ut===!0&&M.cameras.push(Dt)}}for(let Lt=0;Lt<x.length;Lt++){let Ut=g[Lt],Bt=x[Lt];Ut!==null&&Bt!==void 0&&Bt.update(Ut,vt,l||o)}ct&&ct(tt,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),y=null}let _t=new zh;_t.setAnimationLoop(rt),this.setAnimationLoop=function(tt){ct=tt},this.dispose=function(){}}};function yg(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Fh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,x,g,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),y(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,x,g):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===mn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===mn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let x=t.get(d).envMap;if(x&&(m.envMap.value=x,m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let g=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*g,e(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,x,g){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*x,m.scale.value=g*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),t.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,x){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===mn&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function y(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let x=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vg(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(x,g){let v=g.program;n.uniformBlockBinding(x,v)}function l(x,g){let v=s[x.id];v===void 0&&(y(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",m));let b=g.program;n.updateUBOMapping(x,b);let E=t.render.frame;r[x.id]!==E&&(f(x),r[x.id]=E)}function h(x){let g=u();x.__bindingPointIndex=g;let v=i.createBuffer(),b=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,v),v}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let g=s[x.id],v=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let E=0,C=v.length;E<C;E++){let G=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,A=G.length;M<A;M++){let P=G[M];if(p(P,E,M,b)===!0){let Q=P.__offset,bt=Array.isArray(P.value)?P.value:[P.value],O=0;for(let $=0;$<bt.length;$++){let D=bt[$],H=_(D);typeof D=="number"||typeof D=="boolean"?(P.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,Q+O,P.__data)):D.isMatrix3?(P.__data[0]=D.elements[0],P.__data[1]=D.elements[1],P.__data[2]=D.elements[2],P.__data[3]=0,P.__data[4]=D.elements[3],P.__data[5]=D.elements[4],P.__data[6]=D.elements[5],P.__data[7]=0,P.__data[8]=D.elements[6],P.__data[9]=D.elements[7],P.__data[10]=D.elements[8],P.__data[11]=0):(D.toArray(P.__data,O),O+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Q,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(x,g,v,b){let E=x.value,C=g+"_"+v;if(b[C]===void 0)return typeof E=="number"||typeof E=="boolean"?b[C]=E:b[C]=E.clone(),!0;{let G=b[C];if(typeof E=="number"||typeof E=="boolean"){if(G!==E)return b[C]=E,!0}else if(G.equals(E)===!1)return G.copy(E),!0}return!1}function y(x){let g=x.uniforms,v=0,b=16;for(let C=0,G=g.length;C<G;C++){let M=Array.isArray(g[C])?g[C]:[g[C]];for(let A=0,P=M.length;A<P;A++){let Q=M[A],bt=Array.isArray(Q.value)?Q.value:[Q.value];for(let O=0,$=bt.length;O<$;O++){let D=bt[O],H=_(D),X=v%b;X!==0&&b-X<H.boundary&&(v+=b-X),Q.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=v,v+=H.storage}}}let E=v%b;return E>0&&(v+=b-E),x.__size=v,x.__cache={},this}function _(x){let g={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(g.boundary=4,g.storage=4):x.isVector2?(g.boundary=8,g.storage=8):x.isVector3||x.isColor?(g.boundary=16,g.storage=12):x.isVector4?(g.boundary=16,g.storage=16):x.isMatrix3?(g.boundary=48,g.storage=48):x.isMatrix4?(g.boundary=64,g.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),g}function m(x){let g=x.target;g.removeEventListener("dispose",m);let v=o.indexOf(g.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[g.id]),delete s[g.id],delete r[g.id]}function d(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var yr=class{constructor(t={}){let{canvas:e=Cf(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let p=new Uint32Array(4),y=new Int32Array(4),_=null,m=null,d=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ke,this._useLegacyLights=!1,this.toneMapping=Di,this.toneMappingExposure=1;let g=this,v=!1,b=0,E=0,C=null,G=-1,M=null,A=new Oe,P=new Oe,Q=null,bt=new ee(0),O=0,$=e.width,D=e.height,H=1,X=null,K=null,ct=new Oe(0,0,$,D),rt=new Oe(0,0,$,D),_t=!1,tt=new xr,vt=!1,Lt=!1,Ut=null,Bt=new be,$t=new qt,Kt=new B,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function St(){return C===null?H:1}let Z=n;function Me(R,Y){for(let ot=0;ot<R.length;ot++){let lt=R[ot],st=e.getContext(lt,Y);if(st!==null)return st}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",ft,!1),Z===null){let Y=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&Y.shift(),Z=Me(Y,R),Z===null)throw Me(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Z.getShaderPrecisionFormat===void 0&&(Z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ft,jt,zt,he,Qt,L,w,nt,wt,xt,S,z,k,W,q,ht,F,at,T,V,et,J,ut,Mt;function mt(){Ft=new Bm(Z),jt=new Dm(Z,Ft,t),Ft.init(jt),J=new xg(Z,Ft,jt),zt=new mg(Z,Ft,jt),he=new Vm(Z),Qt=new ig,L=new gg(Z,Ft,zt,Qt,jt,J,he),w=new Nm(g),nt=new zm(g),wt=new Jf(Z,jt),ut=new Lm(Z,Ft,wt,jt),xt=new km(Z,wt,he,ut),S=new qm(Z,xt,wt,he),T=new Xm(Z,jt,L),ht=new Um(Qt),z=new ng(g,w,nt,Ft,jt,ut,ht),k=new yg(g,Qt),W=new rg,q=new ug(Ft,jt),at=new Pm(g,w,nt,zt,S,f,c),F=new pg(g,S,jt),Mt=new vg(Z,he,jt,zt),V=new Im(Z,Ft,he,jt),et=new Hm(Z,Ft,he,jt),he.programs=z.programs,g.capabilities=jt,g.extensions=Ft,g.properties=Qt,g.renderLists=W,g.shadowMap=F,g.state=zt,g.info=he}mt();let dt=new rc(g,Z);this.xr=dt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let R=Ft.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ft.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(R){R!==void 0&&(H=R,this.setSize($,D,!1))},this.getSize=function(R){return R.set($,D)},this.setSize=function(R,Y,ot=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=R,D=Y,e.width=Math.floor(R*H),e.height=Math.floor(Y*H),ot===!0&&(e.style.width=R+"px",e.style.height=Y+"px"),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set($*H,D*H).floor()},this.setDrawingBufferSize=function(R,Y,ot){$=R,D=Y,H=ot,e.width=Math.floor(R*ot),e.height=Math.floor(Y*ot),this.setViewport(0,0,R,Y)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(ct)},this.setViewport=function(R,Y,ot,lt){R.isVector4?ct.set(R.x,R.y,R.z,R.w):ct.set(R,Y,ot,lt),zt.viewport(A.copy(ct).multiplyScalar(H).floor())},this.getScissor=function(R){return R.copy(rt)},this.setScissor=function(R,Y,ot,lt){R.isVector4?rt.set(R.x,R.y,R.z,R.w):rt.set(R,Y,ot,lt),zt.scissor(P.copy(rt).multiplyScalar(H).floor())},this.getScissorTest=function(){return _t},this.setScissorTest=function(R){zt.setScissorTest(_t=R)},this.setOpaqueSort=function(R){X=R},this.setTransparentSort=function(R){K=R},this.getClearColor=function(R){return R.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor.apply(at,arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha.apply(at,arguments)},this.clear=function(R=!0,Y=!0,ot=!0){let lt=0;if(R){let st=!1;if(C!==null){let It=C.texture.format;st=It===Ch||It===Rh||It===Ah}if(st){let It=C.texture.type,kt=It===Ui||It===ti||It===wc||It===$i||It===Eh||It===Th,Ht=at.getClearColor(),Jt=at.getClearAlpha(),se=Ht.r,te=Ht.g,ne=Ht.b;kt?(p[0]=se,p[1]=te,p[2]=ne,p[3]=Jt,Z.clearBufferuiv(Z.COLOR,0,p)):(y[0]=se,y[1]=te,y[2]=ne,y[3]=Jt,Z.clearBufferiv(Z.COLOR,0,y))}else lt|=Z.COLOR_BUFFER_BIT}Y&&(lt|=Z.DEPTH_BUFFER_BIT),ot&&(lt|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),W.dispose(),q.dispose(),Qt.dispose(),w.dispose(),nt.dispose(),S.dispose(),ut.dispose(),Mt.dispose(),z.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Gt),dt.removeEventListener("sessionend",Zt),Ut&&(Ut.dispose(),Ut=null),ge.stop()};function j(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let R=he.autoReset,Y=F.enabled,ot=F.autoUpdate,lt=F.needsUpdate,st=F.type;mt(),he.autoReset=R,F.enabled=Y,F.autoUpdate=ot,F.needsUpdate=lt,F.type=st}function ft(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function gt(R){let Y=R.target;Y.removeEventListener("dispose",gt),Rt(Y)}function Rt(R){Ct(R),Qt.remove(R)}function Ct(R){let Y=Qt.get(R).programs;Y!==void 0&&(Y.forEach(function(ot){z.releaseProgram(ot)}),R.isShaderMaterial&&z.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,ot,lt,st,It){Y===null&&(Y=Dt);let kt=st.isMesh&&st.matrixWorld.determinant()<0,Ht=Si(R,Y,ot,lt,st);zt.setMaterial(lt,kt);let Jt=ot.index,se=1;if(lt.wireframe===!0){if(Jt=xt.getWireframeAttribute(ot),Jt===void 0)return;se=2}let te=ot.drawRange,ne=ot.attributes.position,Se=te.start*se,Ze=(te.start+te.count)*se;It!==null&&(Se=Math.max(Se,It.start*se),Ze=Math.min(Ze,(It.start+It.count)*se)),Jt!==null?(Se=Math.max(Se,0),Ze=Math.min(Ze,Jt.count)):ne!=null&&(Se=Math.max(Se,0),Ze=Math.min(Ze,ne.count));let Ve=Ze-Se;if(Ve<0||Ve===1/0)return;ut.setup(st,lt,Ht,ot,Jt);let Je,Ae=V;if(Jt!==null&&(Je=wt.get(Jt),Ae=et,Ae.setIndex(Je)),st.isMesh)lt.wireframe===!0?(zt.setLineWidth(lt.wireframeLinewidth*St()),Ae.setMode(Z.LINES)):Ae.setMode(Z.TRIANGLES);else if(st.isLine){let re=lt.linewidth;re===void 0&&(re=1),zt.setLineWidth(re*St()),st.isLineSegments?Ae.setMode(Z.LINES):st.isLineLoop?Ae.setMode(Z.LINE_LOOP):Ae.setMode(Z.LINE_STRIP)}else st.isPoints?Ae.setMode(Z.POINTS):st.isSprite&&Ae.setMode(Z.TRIANGLES);if(st.isBatchedMesh)Ae.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else if(st.isInstancedMesh)Ae.renderInstances(Se,Ve,st.count);else if(ot.isInstancedBufferGeometry){let re=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,wi=Math.min(ot.instanceCount,re);Ae.renderInstances(Se,Ve,wi)}else Ae.render(Se,Ve)};function Ot(R,Y,ot){R.transparent===!0&&R.side===Sn&&R.forceSinglePass===!1?(R.side=mn,R.needsUpdate=!0,xe(R,Y,ot),R.side=ei,R.needsUpdate=!0,xe(R,Y,ot),R.side=Sn):xe(R,Y,ot)}this.compile=function(R,Y,ot=null){ot===null&&(ot=R),m=q.get(ot),m.init(),x.push(m),ot.traverseVisible(function(st){st.isLight&&st.layers.test(Y.layers)&&(m.pushLight(st),st.castShadow&&m.pushShadow(st))}),R!==ot&&R.traverseVisible(function(st){st.isLight&&st.layers.test(Y.layers)&&(m.pushLight(st),st.castShadow&&m.pushShadow(st))}),m.setupLights(g._useLegacyLights);let lt=new Set;return R.traverse(function(st){let It=st.material;if(It)if(Array.isArray(It))for(let kt=0;kt<It.length;kt++){let Ht=It[kt];Ot(Ht,ot,st),lt.add(Ht)}else Ot(It,ot,st),lt.add(It)}),x.pop(),m=null,lt},this.compileAsync=function(R,Y,ot=null){let lt=this.compile(R,Y,ot);return new Promise(st=>{function It(){if(lt.forEach(function(kt){Qt.get(kt).currentProgram.isReady()&&lt.delete(kt)}),lt.size===0){st(R);return}setTimeout(It,10)}Ft.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Xt=null;function fe(R){Xt&&Xt(R)}function Gt(){ge.stop()}function Zt(){ge.start()}let ge=new zh;ge.setAnimationLoop(fe),typeof self<"u"&&ge.setContext(self),this.setAnimationLoop=function(R){Xt=R,dt.setAnimationLoop(R),R===null?ge.stop():ge.start()},dt.addEventListener("sessionstart",Gt),dt.addEventListener("sessionend",Zt),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(Y),Y=dt.getCamera()),R.isScene===!0&&R.onBeforeRender(g,R,Y,C),m=q.get(R,x.length),m.init(),x.push(m),Bt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),tt.setFromProjectionMatrix(Bt),Lt=this.localClippingEnabled,vt=ht.init(this.clippingPlanes,Lt),_=W.get(R,d.length),_.init(),d.push(_),Te(R,Y,0,g.sortObjects),_.finish(),g.sortObjects===!0&&_.sort(X,K),this.info.render.frame++,vt===!0&&ht.beginShadows();let ot=m.state.shadowsArray;if(F.render(ot,R,Y),vt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset(),at.render(_,R),m.setupLights(g._useLegacyLights),Y.isArrayCamera){let lt=Y.cameras;for(let st=0,It=lt.length;st<It;st++){let kt=lt[st];yn(_,R,kt,kt.viewport)}}else yn(_,R,Y);C!==null&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(g,R,Y),ut.resetDefaultState(),G=-1,M=null,x.pop(),x.length>0?m=x[x.length-1]:m=null,d.pop(),d.length>0?_=d[d.length-1]:_=null};function Te(R,Y,ot,lt){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)ot=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||tt.intersectsSprite(R)){lt&&Kt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Bt);let kt=S.update(R),Ht=R.material;Ht.visible&&_.push(R,kt,Ht,ot,Kt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||tt.intersectsObject(R))){let kt=S.update(R),Ht=R.material;if(lt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Kt.copy(R.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),Kt.copy(kt.boundingSphere.center)),Kt.applyMatrix4(R.matrixWorld).applyMatrix4(Bt)),Array.isArray(Ht)){let Jt=kt.groups;for(let se=0,te=Jt.length;se<te;se++){let ne=Jt[se],Se=Ht[ne.materialIndex];Se&&Se.visible&&_.push(R,kt,Se,ot,Kt.z,ne)}}else Ht.visible&&_.push(R,kt,Ht,ot,Kt.z,null)}}let It=R.children;for(let kt=0,Ht=It.length;kt<Ht;kt++)Te(It[kt],Y,ot,lt)}function yn(R,Y,ot,lt){let st=R.opaque,It=R.transmissive,kt=R.transparent;m.setupLightsView(ot),vt===!0&&ht.setGlobalState(g.clippingPlanes,ot),It.length>0&&de(st,It,Y,ot),lt&&zt.viewport(A.copy(lt)),st.length>0&&ke(st,Y,ot),It.length>0&&ke(It,Y,ot),kt.length>0&&ke(kt,Y,ot),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function de(R,Y,ot,lt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;let It=jt.isWebGL2;Ut===null&&(Ut=new Nn(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")?dr:Ui,minFilter:fr,samples:It?4:0})),g.getDrawingBufferSize($t),It?Ut.setSize($t.x,$t.y):Ut.setSize(yo($t.x),yo($t.y));let kt=g.getRenderTarget();g.setRenderTarget(Ut),g.getClearColor(bt),O=g.getClearAlpha(),O<1&&g.setClearColor(16777215,.5),g.clear();let Ht=g.toneMapping;g.toneMapping=Di,ke(R,ot,lt),L.updateMultisampleRenderTarget(Ut),L.updateRenderTargetMipmap(Ut);let Jt=!1;for(let se=0,te=Y.length;se<te;se++){let ne=Y[se],Se=ne.object,Ze=ne.geometry,Ve=ne.material,Je=ne.group;if(Ve.side===Sn&&Se.layers.test(lt.layers)){let Ae=Ve.side;Ve.side=mn,Ve.needsUpdate=!0,Qe(Se,ot,lt,Ze,Ve,Je),Ve.side=Ae,Ve.needsUpdate=!0,Jt=!0}}Jt===!0&&(L.updateMultisampleRenderTarget(Ut),L.updateRenderTargetMipmap(Ut)),g.setRenderTarget(kt),g.setClearColor(bt,O),g.toneMapping=Ht}function ke(R,Y,ot){let lt=Y.isScene===!0?Y.overrideMaterial:null;for(let st=0,It=R.length;st<It;st++){let kt=R[st],Ht=kt.object,Jt=kt.geometry,se=lt===null?kt.material:lt,te=kt.group;Ht.layers.test(ot.layers)&&Qe(Ht,Y,ot,Jt,se,te)}}function Qe(R,Y,ot,lt,st,It){R.onBeforeRender(g,Y,ot,lt,st,It),R.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),st.onBeforeRender(g,Y,ot,lt,R,It),st.transparent===!0&&st.side===Sn&&st.forceSinglePass===!1?(st.side=mn,st.needsUpdate=!0,g.renderBufferDirect(ot,Y,lt,st,R,It),st.side=ei,st.needsUpdate=!0,g.renderBufferDirect(ot,Y,lt,st,R,It),st.side=Sn):g.renderBufferDirect(ot,Y,lt,st,R,It),R.onAfterRender(g,Y,ot,lt,st,It)}function xe(R,Y,ot){Y.isScene!==!0&&(Y=Dt);let lt=Qt.get(R),st=m.state.lights,It=m.state.shadowsArray,kt=st.state.version,Ht=z.getParameters(R,st.state,It,Y,ot),Jt=z.getProgramCacheKey(Ht),se=lt.programs;lt.environment=R.isMeshStandardMaterial?Y.environment:null,lt.fog=Y.fog,lt.envMap=(R.isMeshStandardMaterial?nt:w).get(R.envMap||lt.environment),se===void 0&&(R.addEventListener("dispose",gt),se=new Map,lt.programs=se);let te=se.get(Jt);if(te!==void 0){if(lt.currentProgram===te&&lt.lightsStateVersion===kt)return He(R,Ht),te}else Ht.uniforms=z.getUniforms(R),R.onBuild(ot,Ht,g),R.onBeforeCompile(Ht,g),te=z.acquireProgram(Ht,Jt),se.set(Jt,te),lt.uniforms=Ht.uniforms;let ne=lt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ne.clippingPlanes=ht.uniform),He(R,Ht),lt.needsLights=zn(R),lt.lightsStateVersion=kt,lt.needsLights&&(ne.ambientLightColor.value=st.state.ambient,ne.lightProbe.value=st.state.probe,ne.directionalLights.value=st.state.directional,ne.directionalLightShadows.value=st.state.directionalShadow,ne.spotLights.value=st.state.spot,ne.spotLightShadows.value=st.state.spotShadow,ne.rectAreaLights.value=st.state.rectArea,ne.ltc_1.value=st.state.rectAreaLTC1,ne.ltc_2.value=st.state.rectAreaLTC2,ne.pointLights.value=st.state.point,ne.pointLightShadows.value=st.state.pointShadow,ne.hemisphereLights.value=st.state.hemi,ne.directionalShadowMap.value=st.state.directionalShadowMap,ne.directionalShadowMatrix.value=st.state.directionalShadowMatrix,ne.spotShadowMap.value=st.state.spotShadowMap,ne.spotLightMatrix.value=st.state.spotLightMatrix,ne.spotLightMap.value=st.state.spotLightMap,ne.pointShadowMap.value=st.state.pointShadowMap,ne.pointShadowMatrix.value=st.state.pointShadowMatrix),lt.currentProgram=te,lt.uniformsList=null,te}function $e(R){if(R.uniformsList===null){let Y=R.currentProgram.getUniforms();R.uniformsList=Os.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function He(R,Y){let ot=Qt.get(R);ot.outputColorSpace=Y.outputColorSpace,ot.batching=Y.batching,ot.instancing=Y.instancing,ot.instancingColor=Y.instancingColor,ot.skinning=Y.skinning,ot.morphTargets=Y.morphTargets,ot.morphNormals=Y.morphNormals,ot.morphColors=Y.morphColors,ot.morphTargetsCount=Y.morphTargetsCount,ot.numClippingPlanes=Y.numClippingPlanes,ot.numIntersection=Y.numClipIntersection,ot.vertexAlphas=Y.vertexAlphas,ot.vertexTangents=Y.vertexTangents,ot.toneMapping=Y.toneMapping}function Si(R,Y,ot,lt,st){Y.isScene!==!0&&(Y=Dt),L.resetTextureUnits();let It=Y.fog,kt=lt.isMeshStandardMaterial?Y.environment:null,Ht=C===null?g.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Xn,Jt=(lt.isMeshStandardMaterial?nt:w).get(lt.envMap||kt),se=lt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,te=!!ot.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),ne=!!ot.morphAttributes.position,Se=!!ot.morphAttributes.normal,Ze=!!ot.morphAttributes.color,Ve=Di;lt.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ve=g.toneMapping);let Je=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Ae=Je!==void 0?Je.length:0,re=Qt.get(lt),wi=m.state.lights;if(vt===!0&&(Lt===!0||R!==M)){let rn=R===M&&lt.id===G;ht.setState(lt,R,rn)}let we=!1;lt.version===re.__version?(re.needsLights&&re.lightsStateVersion!==wi.state.version||re.outputColorSpace!==Ht||st.isBatchedMesh&&re.batching===!1||!st.isBatchedMesh&&re.batching===!0||st.isInstancedMesh&&re.instancing===!1||!st.isInstancedMesh&&re.instancing===!0||st.isSkinnedMesh&&re.skinning===!1||!st.isSkinnedMesh&&re.skinning===!0||st.isInstancedMesh&&re.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&re.instancingColor===!1&&st.instanceColor!==null||re.envMap!==Jt||lt.fog===!0&&re.fog!==It||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==ht.numPlanes||re.numIntersection!==ht.numIntersection)||re.vertexAlphas!==se||re.vertexTangents!==te||re.morphTargets!==ne||re.morphNormals!==Se||re.morphColors!==Ze||re.toneMapping!==Ve||jt.isWebGL2===!0&&re.morphTargetsCount!==Ae)&&(we=!0):(we=!0,re.__version=lt.version);let Bn=re.currentProgram;we===!0&&(Bn=xe(lt,Y,st));let fs=!1,Ln=!1,_e=!1,ze=Bn.getUniforms(),Kn=re.uniforms;if(zt.useProgram(Bn.program)&&(fs=!0,Ln=!0,_e=!0),lt.id!==G&&(G=lt.id,Ln=!0),fs||M!==R){ze.setValue(Z,"projectionMatrix",R.projectionMatrix),ze.setValue(Z,"viewMatrix",R.matrixWorldInverse);let rn=ze.map.cameraPosition;rn!==void 0&&rn.setValue(Z,Kt.setFromMatrixPosition(R.matrixWorld)),jt.logarithmicDepthBuffer&&ze.setValue(Z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&ze.setValue(Z,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,Ln=!0,_e=!0)}if(st.isSkinnedMesh){ze.setOptional(Z,st,"bindMatrix"),ze.setOptional(Z,st,"bindMatrixInverse");let rn=st.skeleton;rn&&(jt.floatVertexTextures?(rn.boneTexture===null&&rn.computeBoneTexture(),ze.setValue(Z,"boneTexture",rn.boneTexture,L)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}st.isBatchedMesh&&(ze.setOptional(Z,st,"batchingTexture"),ze.setValue(Z,"batchingTexture",st._matricesTexture,L));let Ei=ot.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0&&jt.isWebGL2===!0)&&T.update(st,ot,Bn),(Ln||re.receiveShadow!==st.receiveShadow)&&(re.receiveShadow=st.receiveShadow,ze.setValue(Z,"receiveShadow",st.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(Kn.envMap.value=Jt,Kn.flipEnvMap.value=Jt.isCubeTexture&&Jt.isRenderTargetTexture===!1?-1:1),Ln&&(ze.setValue(Z,"toneMappingExposure",g.toneMappingExposure),re.needsLights&&ci(Kn,_e),It&&lt.fog===!0&&k.refreshFogUniforms(Kn,It),k.refreshMaterialUniforms(Kn,lt,H,D,Ut),Os.upload(Z,$e(re),Kn,L)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Os.upload(Z,$e(re),Kn,L),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&ze.setValue(Z,"center",st.center),ze.setValue(Z,"modelViewMatrix",st.modelViewMatrix),ze.setValue(Z,"normalMatrix",st.normalMatrix),ze.setValue(Z,"modelMatrix",st.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){let rn=lt.uniformsGroups;for(let I=0,U=rn.length;I<U;I++)if(jt.isWebGL2){let it=rn[I];Mt.update(it,Bn),Mt.bind(it,Bn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Bn}function ci(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function zn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,Y,ot){Qt.get(R.texture).__webglTexture=Y,Qt.get(R.depthTexture).__webglTexture=ot;let lt=Qt.get(R);lt.__hasExternalTextures=!0,lt.__hasExternalTextures&&(lt.__autoAllocateDepthBuffer=ot===void 0,lt.__autoAllocateDepthBuffer||Ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),lt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,Y){let ot=Qt.get(R);ot.__webglFramebuffer=Y,ot.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(R,Y=0,ot=0){C=R,b=Y,E=ot;let lt=!0,st=null,It=!1,kt=!1;if(R){let Jt=Qt.get(R);Jt.__useDefaultFramebuffer!==void 0?(zt.bindFramebuffer(Z.FRAMEBUFFER,null),lt=!1):Jt.__webglFramebuffer===void 0?L.setupRenderTarget(R):Jt.__hasExternalTextures&&L.rebindTextures(R,Qt.get(R.texture).__webglTexture,Qt.get(R.depthTexture).__webglTexture);let se=R.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(kt=!0);let te=Qt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(te[Y])?st=te[Y][ot]:st=te[Y],It=!0):jt.isWebGL2&&R.samples>0&&L.useMultisampledRTT(R)===!1?st=Qt.get(R).__webglMultisampledFramebuffer:Array.isArray(te)?st=te[ot]:st=te,A.copy(R.viewport),P.copy(R.scissor),Q=R.scissorTest}else A.copy(ct).multiplyScalar(H).floor(),P.copy(rt).multiplyScalar(H).floor(),Q=_t;if(zt.bindFramebuffer(Z.FRAMEBUFFER,st)&&jt.drawBuffers&&lt&&zt.drawBuffers(R,st),zt.viewport(A),zt.scissor(P),zt.setScissorTest(Q),It){let Jt=Qt.get(R.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Jt.__webglTexture,ot)}else if(kt){let Jt=Qt.get(R.texture),se=Y||0;Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Jt.__webglTexture,ot||0,se)}G=-1},this.readRenderTargetPixels=function(R,Y,ot,lt,st,It,kt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=Qt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&kt!==void 0&&(Ht=Ht[kt]),Ht){zt.bindFramebuffer(Z.FRAMEBUFFER,Ht);try{let Jt=R.texture,se=Jt.format,te=Jt.type;if(se!==Wn&&J.convert(se)!==Z.getParameter(Z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ne=te===dr&&(Ft.has("EXT_color_buffer_half_float")||jt.isWebGL2&&Ft.has("EXT_color_buffer_float"));if(te!==Ui&&J.convert(te)!==Z.getParameter(Z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(te===Li&&(jt.isWebGL2||Ft.has("OES_texture_float")||Ft.has("WEBGL_color_buffer_float")))&&!ne){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-lt&&ot>=0&&ot<=R.height-st&&Z.readPixels(Y,ot,lt,st,J.convert(se),J.convert(te),It)}finally{let Jt=C!==null?Qt.get(C).__webglFramebuffer:null;zt.bindFramebuffer(Z.FRAMEBUFFER,Jt)}}},this.copyFramebufferToTexture=function(R,Y,ot=0){let lt=Math.pow(2,-ot),st=Math.floor(Y.image.width*lt),It=Math.floor(Y.image.height*lt);L.setTexture2D(Y,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,ot,0,0,R.x,R.y,st,It),zt.unbindTexture()},this.copyTextureToTexture=function(R,Y,ot,lt=0){let st=Y.image.width,It=Y.image.height,kt=J.convert(ot.format),Ht=J.convert(ot.type);L.setTexture2D(ot,0),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,ot.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ot.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,ot.unpackAlignment),Y.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,lt,R.x,R.y,st,It,kt,Ht,Y.image.data):Y.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,lt,R.x,R.y,Y.mipmaps[0].width,Y.mipmaps[0].height,kt,Y.mipmaps[0].data):Z.texSubImage2D(Z.TEXTURE_2D,lt,R.x,R.y,kt,Ht,Y.image),lt===0&&ot.generateMipmaps&&Z.generateMipmap(Z.TEXTURE_2D),zt.unbindTexture()},this.copyTextureToTexture3D=function(R,Y,ot,lt,st=0){if(g.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let It=R.max.x-R.min.x+1,kt=R.max.y-R.min.y+1,Ht=R.max.z-R.min.z+1,Jt=J.convert(lt.format),se=J.convert(lt.type),te;if(lt.isData3DTexture)L.setTexture3D(lt,0),te=Z.TEXTURE_3D;else if(lt.isDataArrayTexture||lt.isCompressedArrayTexture)L.setTexture2DArray(lt,0),te=Z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,lt.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,lt.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,lt.unpackAlignment);let ne=Z.getParameter(Z.UNPACK_ROW_LENGTH),Se=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),Ze=Z.getParameter(Z.UNPACK_SKIP_PIXELS),Ve=Z.getParameter(Z.UNPACK_SKIP_ROWS),Je=Z.getParameter(Z.UNPACK_SKIP_IMAGES),Ae=ot.isCompressedTexture?ot.mipmaps[st]:ot.image;Z.pixelStorei(Z.UNPACK_ROW_LENGTH,Ae.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ae.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,R.min.x),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,R.min.y),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,R.min.z),ot.isDataTexture||ot.isData3DTexture?Z.texSubImage3D(te,st,Y.x,Y.y,Y.z,It,kt,Ht,Jt,se,Ae.data):ot.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Z.compressedTexSubImage3D(te,st,Y.x,Y.y,Y.z,It,kt,Ht,Jt,Ae.data)):Z.texSubImage3D(te,st,Y.x,Y.y,Y.z,It,kt,Ht,Jt,se,Ae),Z.pixelStorei(Z.UNPACK_ROW_LENGTH,ne),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Se),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ze),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,Ve),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,Je),st===0&&lt.generateMipmaps&&Z.generateMipmap(te),zt.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),zt.unbindTexture()},this.resetState=function(){b=0,E=0,C=null,zt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Tc?"display-p3":"srgb",e.unpackColorSpace=pe.workingColorSpace===Fo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ke?Ji:Lh}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Ji?Ke:Xn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},oc=class extends yr{};oc.prototype.isWebGL1Renderer=!0;var Xs=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var si=class extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cs=new be,_h=new be,co=[],yh=new qn,bg=new be,or=new ye,ar=new xi,Ni=class extends ye{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new si(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),yh.copy(t.boundingBox).applyMatrix4(Cs),this.boundingBox.union(yh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),ar.copy(t.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(n),t.ray.intersectsSphere(ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cs),_h.multiplyMatrices(n,Cs),or.matrixWorld=_h,or.raycast(t,co);for(let o=0,a=co.length;o<a;o++){let c=co[o];c.instanceId=r,c.object=this,e.push(c)}co.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new si(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var _i=class extends Un{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ac=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new qt:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new B,s=[],r=[],o=[],a=new B,c=new be;for(let p=0;p<=t;p++){let y=p/t;s[p]=this.getTangentAt(y,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let y=Math.acos(Ye(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,y))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ye(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let y=1;y<=t;y++)r[y].applyMatrix4(c.makeRotationAxis(s[y],p*y)),o[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Cc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var lo=new B,Fa=new Cc,za=new Cc,Ba=new Cc,Po=class extends ac{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(lo.subVectors(s[0],s[1]).add(s[0]),l=lo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(lo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=lo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,y=Math.pow(l.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),y<1e-4&&(y=_),m<1e-4&&(m=_),Fa.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,y,_,m),za.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,y,_,m),Ba.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,y,_,m)}else this.curveType==="catmullrom"&&(Fa.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),za.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ba.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Fa.calc(c),za.calc(c),Ba.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var cc=class i extends Tn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new fn(r,3)),this.setAttribute("normal",new fn(r.slice(),3)),this.setAttribute("uv",new fn(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let g=new B,v=new B,b=new B;for(let E=0;E<e.length;E+=3)p(e[E+0],g),p(e[E+1],v),p(e[E+2],b),c(g,v,b,x)}function c(x,g,v,b){let E=b+1,C=[];for(let G=0;G<=E;G++){C[G]=[];let M=x.clone().lerp(v,G/E),A=g.clone().lerp(v,G/E),P=E-G;for(let Q=0;Q<=P;Q++)Q===0&&G===E?C[G][Q]=M:C[G][Q]=M.clone().lerp(A,Q/P)}for(let G=0;G<E;G++)for(let M=0;M<2*(E-G)-1;M++){let A=Math.floor(M/2);M%2===0?(f(C[G][A+1]),f(C[G+1][A]),f(C[G][A])):(f(C[G][A+1]),f(C[G+1][A+1]),f(C[G+1][A]))}}function l(x){let g=new B;for(let v=0;v<r.length;v+=3)g.x=r[v+0],g.y=r[v+1],g.z=r[v+2],g.normalize().multiplyScalar(x),r[v+0]=g.x,r[v+1]=g.y,r[v+2]=g.z}function h(){let x=new B;for(let g=0;g<r.length;g+=3){x.x=r[g+0],x.y=r[g+1],x.z=r[g+2];let v=m(x)/2/Math.PI+.5,b=d(x)/Math.PI+.5;o.push(v,1-b)}y(),u()}function u(){for(let x=0;x<o.length;x+=6){let g=o[x+0],v=o[x+2],b=o[x+4],E=Math.max(g,v,b),C=Math.min(g,v,b);E>.9&&C<.1&&(g<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),b<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function p(x,g){let v=x*3;g.x=t[v+0],g.y=t[v+1],g.z=t[v+2]}function y(){let x=new B,g=new B,v=new B,b=new B,E=new qt,C=new qt,G=new qt;for(let M=0,A=0;M<r.length;M+=9,A+=6){x.set(r[M+0],r[M+1],r[M+2]),g.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),E.set(o[A+0],o[A+1]),C.set(o[A+2],o[A+3]),G.set(o[A+4],o[A+5]),b.copy(x).add(g).add(v).divideScalar(3);let P=m(b);_(E,A+0,x,P),_(C,A+2,g,P),_(G,A+4,v,P)}}function _(x,g,v,b){b<0&&x.x===1&&(o[g]=x.x-1),v.x===0&&v.z===0&&(o[g]=b/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Lo=class i extends cc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Io=class extends Qi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ih,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ho(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Mg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var qs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lc=class extends qs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rl,endingEnd:Rl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cl:r=t,a=2*e-n;break;case Pl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Cl:o=t,c=2*n-e;break;case Pl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,y=(n-e)/(s-e),_=y*y,m=_*y,d=-f*m+2*f*_-f*y,x=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*y+1,g=(-1-p)*m+(1.5+p)*_+.5*y,v=p*m-p*_;for(let b=0;b!==a;++b)r[b]=d*o[h+b]+x*o[l+b]+g*o[c+b]+v*o[u+b];return r}},hc=class extends qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},uc=class extends qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ho(e,this.TimeBufferType),this.values=ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ho(t.times,Array),values:ho(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case fo:e=this.InterpolantFactoryMethodDiscrete;break;case po:e=this.InterpolantFactoryMethodLinear;break;case pa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return po;case this.InterpolantFactoryMethodSmooth:return pa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Mg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,p=u+n;for(let y=0;y!==n;++y){let _=e[u+y];if(_!==e[f+y]||_!==e[p+y]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=po;var ts=class extends Yn{};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=fo;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends Yn{};fc.prototype.ValueTypeName="color";var dc=class extends Yn{};dc.prototype.ValueTypeName="number";var pc=class extends qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)En.slerpFlat(r,0,o,l-a,o,l,c);return r}},vr=class extends Yn{InterpolantFactoryMethodLinear(t){return new pc(this.times,this.values,this.getValueSize(),t)}};vr.prototype.ValueTypeName="quaternion";vr.prototype.DefaultInterpolation=po;vr.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Yn{};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=fo;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends Yn{};mc.prototype.ValueTypeName="vector";var gc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],y=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return y}return null}}},Sg=new gc,xc=class{constructor(t){this.manager=t!==void 0?t:Sg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var _c=class extends gn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}};var ka=new be,vh=new B,bh=new B,yc=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;vh.setFromMatrixPosition(t.matrixWorld),e.position.copy(vh),bh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bh),e.updateMatrixWorld(),ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ka),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var vc=class extends yc{constructor(){super(new Ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Do=class extends _c{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new vc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Pc="\\[\\]\\.:\\/",wg=new RegExp("["+Pc+"]","g"),Lc="[^"+Pc+"]",Eg="[^"+Pc.replace("\\.","")+"]",Tg=/((?:WC+[\/:])*)/.source.replace("WC",Lc),Ag=/(WCOD+)?/.source.replace("WCOD",Eg),Rg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),Cg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),Pg=new RegExp("^"+Tg+Ag+Rg+Cg+"$"),Lg=["material","materials","bones","map"],bc=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wg,"")}static parseTrackName(t){let e=Pg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=bc;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vx=new Float32Array(1);var Uo=class{constructor(t,e,n=0,s=1/0){this.ray=new ks(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Mc(t,this,n,e),n.sort(Mh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Mc(t[s],this,n,e);return n.sort(Mh),n}};function Mh(i,t){return i.distance-t.distance}function Mc(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)Mc(s[r],t,e,!0)}}var br=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ye(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Wh={type:"change"},Ic={type:"start"},Xh={type:"end"},Bo=new ks,qh=new Mn,Ig=Math.cos(70*Uh.DEG2RAD),ko=class extends ni{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$n.ROTATE,MIDDLE:$n.DOLLY,RIGHT:$n.PAN},this.touches={ONE:ri.ROTATE,TWO:ri.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(T){T.addEventListener("keydown",S),this._domElementKeyEvents=T},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",S),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(Wh),n.update(),r=s.NONE},this.update=(function(){let T=new B,V=new En().setFromUnitVectors(t.up,new B(0,1,0)),et=V.clone().invert(),J=new B,ut=new En,Mt=new B,mt=2*Math.PI;return function(j=null){let N=n.object.position;T.copy(N).sub(n.target),T.applyQuaternion(V),a.setFromVector3(T),n.autoRotate&&r===s.NONE&&P(M(j)),n.enableDamping?(a.theta+=c.theta*n.dampingFactor,a.phi+=c.phi*n.dampingFactor):(a.theta+=c.theta,a.phi+=c.phi);let ft=n.minAzimuthAngle,gt=n.maxAzimuthAngle;isFinite(ft)&&isFinite(gt)&&(ft<-Math.PI?ft+=mt:ft>Math.PI&&(ft-=mt),gt<-Math.PI?gt+=mt:gt>Math.PI&&(gt-=mt),ft<=gt?a.theta=Math.max(ft,Math.min(gt,a.theta)):a.theta=a.theta>(ft+gt)/2?Math.max(ft,a.theta):Math.min(gt,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&E||n.object.isOrthographicCamera?a.radius=K(a.radius):a.radius=K(a.radius*l),T.setFromSpherical(a),T.applyQuaternion(et),N.copy(n.target).add(T),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),h.set(0,0,0));let Rt=!1;if(n.zoomToCursor&&E){let Ct=null;if(n.object.isPerspectiveCamera){let Ot=T.length();Ct=K(Ot*l);let Xt=Ot-Ct;n.object.position.addScaledVector(v,Xt),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let Ot=new B(b.x,b.y,0);Ot.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/l)),n.object.updateProjectionMatrix(),Rt=!0;let Xt=new B(b.x,b.y,0);Xt.unproject(n.object),n.object.position.sub(Xt).add(Ot),n.object.updateMatrixWorld(),Ct=T.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Ct!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Ct).add(n.object.position):(Bo.origin.copy(n.object.position),Bo.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Bo.direction))<Ig?t.lookAt(n.target):(qh.setFromNormalAndCoplanarPoint(n.object.up,n.target),Bo.intersectPlane(qh,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/l)),n.object.updateProjectionMatrix(),Rt=!0);return l=1,E=!1,Rt||J.distanceToSquared(n.object.position)>o||8*(1-ut.dot(n.object.quaternion))>o||Mt.distanceToSquared(n.target)>0?(n.dispatchEvent(Wh),J.copy(n.object.position),ut.copy(n.object.quaternion),Mt.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",W),n.domElement.removeEventListener("pointerdown",Qt),n.domElement.removeEventListener("pointercancel",w),n.domElement.removeEventListener("wheel",xt),n.domElement.removeEventListener("pointermove",L),n.domElement.removeEventListener("pointerup",w),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",S),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,o=1e-6,a=new br,c=new br,l=1,h=new B,u=new qt,f=new qt,p=new qt,y=new qt,_=new qt,m=new qt,d=new qt,x=new qt,g=new qt,v=new B,b=new qt,E=!1,C=[],G={};function M(T){return T!==null?2*Math.PI/60*n.autoRotateSpeed*T:2*Math.PI/60/60*n.autoRotateSpeed}function A(T){let V=Math.abs(T)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*V)}function P(T){c.theta-=T}function Q(T){c.phi-=T}let bt=(function(){let T=new B;return function(et,J){T.setFromMatrixColumn(J,0),T.multiplyScalar(-et),h.add(T)}})(),O=(function(){let T=new B;return function(et,J){n.screenSpacePanning===!0?T.setFromMatrixColumn(J,1):(T.setFromMatrixColumn(J,0),T.crossVectors(n.object.up,T)),T.multiplyScalar(et),h.add(T)}})(),$=(function(){let T=new B;return function(et,J){let ut=n.domElement;if(n.object.isPerspectiveCamera){let Mt=n.object.position;T.copy(Mt).sub(n.target);let mt=T.length();mt*=Math.tan(n.object.fov/2*Math.PI/180),bt(2*et*mt/ut.clientHeight,n.object.matrix),O(2*J*mt/ut.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(bt(et*(n.object.right-n.object.left)/n.object.zoom/ut.clientWidth,n.object.matrix),O(J*(n.object.top-n.object.bottom)/n.object.zoom/ut.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function D(T){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?l/=T:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function H(T){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?l*=T:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function X(T,V){if(!n.zoomToCursor)return;E=!0;let et=n.domElement.getBoundingClientRect(),J=T-et.left,ut=V-et.top,Mt=et.width,mt=et.height;b.x=J/Mt*2-1,b.y=-(ut/mt)*2+1,v.set(b.x,b.y,1).unproject(n.object).sub(n.object.position).normalize()}function K(T){return Math.max(n.minDistance,Math.min(n.maxDistance,T))}function ct(T){u.set(T.clientX,T.clientY)}function rt(T){X(T.clientX,T.clientX),d.set(T.clientX,T.clientY)}function _t(T){y.set(T.clientX,T.clientY)}function tt(T){f.set(T.clientX,T.clientY),p.subVectors(f,u).multiplyScalar(n.rotateSpeed);let V=n.domElement;P(2*Math.PI*p.x/V.clientHeight),Q(2*Math.PI*p.y/V.clientHeight),u.copy(f),n.update()}function vt(T){x.set(T.clientX,T.clientY),g.subVectors(x,d),g.y>0?D(A(g.y)):g.y<0&&H(A(g.y)),d.copy(x),n.update()}function Lt(T){_.set(T.clientX,T.clientY),m.subVectors(_,y).multiplyScalar(n.panSpeed),$(m.x,m.y),y.copy(_),n.update()}function Ut(T){X(T.clientX,T.clientY),T.deltaY<0?H(A(T.deltaY)):T.deltaY>0&&D(A(T.deltaY)),n.update()}function Bt(T){let V=!1;switch(T.code){case n.keys.UP:T.ctrlKey||T.metaKey||T.shiftKey?Q(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):$(0,n.keyPanSpeed),V=!0;break;case n.keys.BOTTOM:T.ctrlKey||T.metaKey||T.shiftKey?Q(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):$(0,-n.keyPanSpeed),V=!0;break;case n.keys.LEFT:T.ctrlKey||T.metaKey||T.shiftKey?P(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):$(n.keyPanSpeed,0),V=!0;break;case n.keys.RIGHT:T.ctrlKey||T.metaKey||T.shiftKey?P(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):$(-n.keyPanSpeed,0),V=!0;break}V&&(T.preventDefault(),n.update())}function $t(T){if(C.length===1)u.set(T.pageX,T.pageY);else{let V=at(T),et=.5*(T.pageX+V.x),J=.5*(T.pageY+V.y);u.set(et,J)}}function Kt(T){if(C.length===1)y.set(T.pageX,T.pageY);else{let V=at(T),et=.5*(T.pageX+V.x),J=.5*(T.pageY+V.y);y.set(et,J)}}function Dt(T){let V=at(T),et=T.pageX-V.x,J=T.pageY-V.y,ut=Math.sqrt(et*et+J*J);d.set(0,ut)}function St(T){n.enableZoom&&Dt(T),n.enablePan&&Kt(T)}function Z(T){n.enableZoom&&Dt(T),n.enableRotate&&$t(T)}function Me(T){if(C.length==1)f.set(T.pageX,T.pageY);else{let et=at(T),J=.5*(T.pageX+et.x),ut=.5*(T.pageY+et.y);f.set(J,ut)}p.subVectors(f,u).multiplyScalar(n.rotateSpeed);let V=n.domElement;P(2*Math.PI*p.x/V.clientHeight),Q(2*Math.PI*p.y/V.clientHeight),u.copy(f)}function Ft(T){if(C.length===1)_.set(T.pageX,T.pageY);else{let V=at(T),et=.5*(T.pageX+V.x),J=.5*(T.pageY+V.y);_.set(et,J)}m.subVectors(_,y).multiplyScalar(n.panSpeed),$(m.x,m.y),y.copy(_)}function jt(T){let V=at(T),et=T.pageX-V.x,J=T.pageY-V.y,ut=Math.sqrt(et*et+J*J);x.set(0,ut),g.set(0,Math.pow(x.y/d.y,n.zoomSpeed)),D(g.y),d.copy(x);let Mt=(T.pageX+V.x)*.5,mt=(T.pageY+V.y)*.5;X(Mt,mt)}function zt(T){n.enableZoom&&jt(T),n.enablePan&&Ft(T)}function he(T){n.enableZoom&&jt(T),n.enableRotate&&Me(T)}function Qt(T){n.enabled!==!1&&(C.length===0&&(n.domElement.setPointerCapture(T.pointerId),n.domElement.addEventListener("pointermove",L),n.domElement.addEventListener("pointerup",w)),q(T),T.pointerType==="touch"?z(T):nt(T))}function L(T){n.enabled!==!1&&(T.pointerType==="touch"?k(T):wt(T))}function w(T){ht(T),C.length===0&&(n.domElement.releasePointerCapture(T.pointerId),n.domElement.removeEventListener("pointermove",L),n.domElement.removeEventListener("pointerup",w)),n.dispatchEvent(Xh),r=s.NONE}function nt(T){let V;switch(T.button){case 0:V=n.mouseButtons.LEFT;break;case 1:V=n.mouseButtons.MIDDLE;break;case 2:V=n.mouseButtons.RIGHT;break;default:V=-1}switch(V){case $n.DOLLY:if(n.enableZoom===!1)return;rt(T),r=s.DOLLY;break;case $n.ROTATE:if(T.ctrlKey||T.metaKey||T.shiftKey){if(n.enablePan===!1)return;_t(T),r=s.PAN}else{if(n.enableRotate===!1)return;ct(T),r=s.ROTATE}break;case $n.PAN:if(T.ctrlKey||T.metaKey||T.shiftKey){if(n.enableRotate===!1)return;ct(T),r=s.ROTATE}else{if(n.enablePan===!1)return;_t(T),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Ic)}function wt(T){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;tt(T);break;case s.DOLLY:if(n.enableZoom===!1)return;vt(T);break;case s.PAN:if(n.enablePan===!1)return;Lt(T);break}}function xt(T){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(T.preventDefault(),n.dispatchEvent(Ic),Ut(T),n.dispatchEvent(Xh))}function S(T){n.enabled===!1||n.enablePan===!1||Bt(T)}function z(T){switch(F(T),C.length){case 1:switch(n.touches.ONE){case ri.ROTATE:if(n.enableRotate===!1)return;$t(T),r=s.TOUCH_ROTATE;break;case ri.PAN:if(n.enablePan===!1)return;Kt(T),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case ri.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;St(T),r=s.TOUCH_DOLLY_PAN;break;case ri.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Z(T),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Ic)}function k(T){switch(F(T),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;Me(T),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;Ft(T),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;zt(T),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;he(T),n.update();break;default:r=s.NONE}}function W(T){n.enabled!==!1&&T.preventDefault()}function q(T){C.push(T.pointerId)}function ht(T){delete G[T.pointerId];for(let V=0;V<C.length;V++)if(C[V]==T.pointerId){C.splice(V,1);return}}function F(T){let V=G[T.pointerId];V===void 0&&(V=new qt,G[T.pointerId]=V),V.set(T.pageX,T.pageY)}function at(T){let V=T.pointerId===C[0]?C[1]:C[0];return G[V]}n.domElement.addEventListener("contextmenu",W),n.domElement.addEventListener("pointerdown",Qt),n.domElement.addEventListener("pointercancel",w),n.domElement.addEventListener("wheel",xt,{passive:!1}),this.update()}};var Ce={uT:{value:0},uN:{value:0},uGrow:{value:0},uFold:{value:0},uFocus:{value:new B(0,0,60)},uRect:{value:new Oe(-640,-570,500,500)},uCut:{value:new Oe(0,0,-1,0)}},Yh=`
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
`,$h=`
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
`,Dg=`
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
 q=instanceMatrix*q; vId=fract(aId+iPh*.731);
#endif
 vW=(modelMatrix*q).xyz;}
`,Ug=`
varying float vId; varying vec3 vW; uniform float uN,uT; uniform vec4 uRect,uCut;
#ifdef WIN
 varying vec4 vWn;
#endif
float h1(float n){return fract(sin(n*91.345)*47453.545);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.545);}
float bx(vec2 p,vec2 a,vec2 b,vec2 w){vec2 q=smoothstep(a-w,a+w,p)*(1.-smoothstep(b-w,b+w,p));return q.x*q.y;}
vec3 glow=vec3(0.); float kdR=0.;
`,Ng=`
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
    wall=mix(wall,sc,o*lod+(1.-lod)*.25);
    glow=vec3(1.,.82,.50)*o*sl*mix(.25,1.,lod)*.95;
   }else{
    float wd=mix(.31,.24,step(.5,h1(sd*7.7)));
    float win=bx(f,vec2(wd,.34),vec2(1.-wd,.78),w);
    vec3 glass=mix(vec3(.62,.75,.82),vec3(.52,.66,.76),r);
    float bal=step(.66,h1(id.x*5.3+sd*11.))*step(.5,id.y)*step(.35,h1(sd*2.3));
    float rail=bal*bx(f,vec2(.12,.02),vec2(.88,.26),w);
    vec3 col=mix(wall,glass,win); col=mix(col,wall*.80,rail);
    wall=mix(mix(wall,glass,.13),col,lod);
    float on=step(.56,h2(id+sd*29.+3.));
    vec3 lc=mix(vec3(1.,.80,.44),vec3(.86,.92,1.),step(.82,h2(id*1.7+sd)));
    glow=lc*mix(.20,on*win,lod);
   }
   diffuseColor.rgb=wall;
  }else if(kd<3.5){ // corrugated tin
   float s=abs(fract(p.x*1.4)-.5)*2.; float l=1.-smoothstep(.2,.6,fw.x*1.4);
   diffuseColor.rgb*=mix(.97,.91+.12*s,l);
  }else if(kd<4.5){ // water
   float a=sin(vW.x*.9+uT*1.1+sin(vW.z*.7+uT))+sin(vW.z*1.2-uT*.8);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.98,1.),smoothstep(1.35,1.6,a)*(1.-smoothstep(.1,.6,fwidth(vW.x))));
   glow=diffuseColor.rgb*.25;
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
`,Og=`
{
 vec3 alb=diffuseColor.rgb;
 float sh=dot(reflectedLight.directDiffuse,vec3(1.))/max(dot(alb,vec3(1.)),.001);
 float L=smoothstep(.03,.34,sh);
 vec3 day=alb*mix(vec3(.80,.785,.82),vec3(1.0,.995,.98)*(.93+.07*smoothstep(.3,.8,sh)),L);
#ifndef FLAT
 float s=dot(vW,vec3(.72,1.15,.61))*2.6; float hw=fwidth(s);
 float h=(1.-smoothstep(.09,.09+hw*1.2,abs(fract(s)-.5)))*(1.-smoothstep(.14,.36,hw));
 day*=1.-.12*h*(1.-L)*smoothstep(22.,75.,length(vViewPosition));
#endif
 vec3 ngt=alb*vec3(.27,.32,.56)*(.70+.30*L)+glow;
#ifdef ROOM
 vec3 wn=inverseTransformDirection(normal,viewMatrix); float sf=.955+.04*wn.y+.03*wn.x-.018*abs(wn.z);
 day=alb*sf; ngt=mix(alb*vec3(1.,.97,.91)*sf*.9,alb,step(4.5,kdR)*step(kdR,5.5));
#endif
 gl_FragColor=vec4(mix(day,ngt,uN),vId);
}
`;function An(i={}){let t=new Io({vertexColors:!0,side:i.double?Sn:ei});return t.defines=Object.assign(t.defines||{},i.defs||{}),t.onBeforeCompile=e=>{Object.assign(e.uniforms,Ce),e.vertexShader=Yh+e.vertexShader.replace("#include <begin_vertex>",$h).replace("#include <color_vertex>",`#include <color_vertex>
#ifdef INST
 vColor*=mix(vec3(1.),iCol,aTint);
#endif`).replace("#include <project_vertex>",`#include <project_vertex>
`+Dg),e.fragmentShader=Ug+e.fragmentShader.replace("#include <color_fragment>",Ng).replace("#include <opaque_fragment>",Og)},t.customProgramCacheKey=()=>"ink"+JSON.stringify(i.defs||{}),t}function Dc(i={}){let t=new _r({depthPacking:Ec});return t.defines=Object.assign(t.defines||{},i.defs||{}),t.onBeforeCompile=e=>{Object.assign(e.uniforms,Ce),e.vertexShader=Yh+e.vertexShader.replace("#include <begin_vertex>",$h)},t.customProgramCacheKey=()=>"dep"+JSON.stringify(i.defs||{}),t}var wr={blending:Mr,blendEquation:mi,blendSrc:Ki,blendDst:ji,blendSrcAlpha:Sr,blendDstAlpha:Ys,transparent:!0,depthWrite:!1},Zh={...wr,blendDst:Ys},Ho=class{constructor(t,e){this.r=t,this.samples=e;let n={minFilter:hn,magFilter:hn};this.rt=new Nn(4,4,{...n,samples:e,depthTexture:new Ws(4,4,ti)}),this.r2=new Nn(4,4,{...n,depthBuffer:!1});let s="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",r={depthTest:!1,depthWrite:!1};this.m=new je({uniforms:{tC:{value:this.rt.texture},tD:{value:this.rt.depthTexture},uR:{value:new qt(1,1)},uNF:{value:new qt(1,100)},uP:{value:1},uN:Ce.uN,uIn:{value:0}},vertexShader:s,...r,fragmentShader:`
varying vec2 v; uniform sampler2D tC,tD; uniform vec2 uR,uNF; uniform float uP,uN,uIn;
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
 float e=max(e1,e2)*mix(1.,.62,uIn);
 vec3 ink=mix(vec3(.16,.15,.21),vec3(.62,.70,.98),uN);
 vec3 col=mix(c.rgb,ink,e*mix(1.,.42,uN));
 float vg=smoothstep(1.3,.5,length((v-.5)*vec2(1.2,1.05))); col*=mix(mix(.97,.80,uN),1.,vg);
 gl_FragColor=vec4(col,dot(col,vec3(.299,.587,.114)));
}`}),this.f=new je({uniforms:{t:{value:this.r2.texture},uR:this.m.uniforms.uR},vertexShader:s,...r,fragmentShader:`
varying vec2 v; uniform sampler2D t; uniform vec2 uR;
void main(){ vec2 px=1./uR; vec4 c=texture2D(t,v);
 float a=texture2D(t,v+vec2(-.5,-.5)*px).a,b=texture2D(t,v+vec2(.5,-.5)*px).a,d=texture2D(t,v+vec2(-.5,.5)*px).a,e=texture2D(t,v+vec2(.5,.5)*px).a;
 float lo=min(c.a,min(min(a,b),min(d,e))),hi=max(c.a,max(max(a,b),max(d,e)));
 if(hi-lo<.035){gl_FragColor=vec4(c.rgb,1.);return;}
 vec2 g=vec2(-((a+b)-(d+e)),(a+d)-(b+e)); float q=max((a+b+d+e)*.03,.008); g=clamp(g/(min(abs(g.x),abs(g.y))+q),-6.,6.)*px;
 vec3 m=.5*(texture2D(t,v+g*(1./3.-.5)).rgb+texture2D(t,v+g*(2./3.-.5)).rgb);
 vec4 n1=texture2D(t,v-g*.5),n2=texture2D(t,v+g*.5); vec3 n=m*.5+.25*(n1.rgb+n2.rgb); float l=dot(n,vec3(.299,.587,.114));
 gl_FragColor=vec4(l<lo||l>hi?m:n,1.); }`}),this.s=new Xs,this.q=new ye(new ii(2,2),this.m),this.q.frustumCulled=!1,this.s.add(this.q),this.c=new Gs,this.smooth=!0}aa(t){this.samples=this.rt.samples=t,this.rt.dispose()}size(t,e,n){this.rt.setSize(t,e),this.r2.setSize(t,e),this.m.uniforms.uR.value.set(t,e),this.m.uniforms.uP.value=n}render(t,e){this.m.uniforms.uNF.value.set(e.near,e.far);let n=this.r;n.setRenderTarget(this.rt),n.render(t,e),this.q.material=this.m,n.setRenderTarget(this.smooth?this.r2:null),n.render(this.s,this.c),this.smooth&&(this.q.material=this.f,n.setRenderTarget(null),n.render(this.s,this.c))}};var Ar=new Set,Uc=[],Nc=!1,tu=0,Hc=0;function Vc(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length;Ar.size&&Ar.clear(),tu=Hc=0;let r=eu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a=0,c=0,l=0;if(n&&(r=Vg(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let f=e;f<s;f+=e){let p=i[f],y=i[f+1];p<a&&(a=p),y<c&&(c=y),p>h&&(h=p),y>u&&(u=y)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}for(Jh(r,o,a,c,l);Uc.length;)Jh(Uc.pop(),o,a,c,l);return o}function eu(i,t,e,n,s){let r=null,o=ex(i,t,e,n);if(tu+=s?Math.abs(o):-Math.abs(o),s===o>0)for(let a=t;a<e;a+=n)r=Qh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Qh(a/n|0,i[a],i[a+1],r);return r&&Rr(r,r.next)&&(Pr(r),r=r.next),r}function rs(i,t=i){let e=t===i,n=i,s;do s=!1,n!==n.next&&(Ar.size===0||!Ar.has(n))&&(Rr(n,n.next)||Le(n.prev,n,n.next)===0)?((e||n===t)&&(t=n.prev),Nc=!0,Pr(n),n=n.prev,s=!0):(e||n!==t)&&(n=n.next,s=!e);while(s||n!==t);return t}function Jh(i,t,e,n,s){s&&Zg(i,e,n,s);let r=i,o=!1,a=s?Fg(i):!1,c=0;for(;i.prev!==i.next;){let l=i.prev,h=i.next,u=Le(l,i,h);if(u<0&&(a||(s?Bg(i,e,n,s):zg(i)))){t.push(l.i,i.i,h.i),c-=u,Pr(i),i=h,r=h;continue}if(a=!1,i=h,i===r){if(Nc=!1,i=rs(i),Nc){r=i;continue}if(!o){i=kg(i,t),r=i,o=!0;continue}Hg(i);break}}Hc+=c}function Fg(i){let t=i;do{if(Le(t.prev,t,t.next)>=0)return!1;t=t.next}while(t!==i);return!0}function zg(i){let t=i.prev,e=i,n=i.next,s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),p=Math.max(a,c,l),y=n.next;for(;y!==t;){if(y.x>=h&&y.x<=f&&y.y>=u&&y.y<=p&&!(s===y.x&&a===y.y)&&Xo(s,a,r,c,o,l,y.x,y.y)&&Le(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function Bg(i,t,e,n){let s=i.prev,r=i,o=i.next,a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(a,c,l),y=Math.min(h,u,f),_=Math.max(a,c,l),m=Math.max(h,u,f),d=Bc(p,y,t,e,n),x=Bc(_,m,t,e,n),g=i.prevZ;for(;g&&g.z>=d;){if(g.x>=p&&g.x<=_&&g.y>=y&&g.y<=m&&g!==o&&!(a===g.x&&h===g.y)&&Xo(a,h,c,u,l,f,g.x,g.y)&&Le(g.prev,g,g.next)>=0)return!1;g=g.prevZ}let v=i.nextZ;for(;v&&v.z<=x;){if(v.x>=p&&v.x<=_&&v.y>=y&&v.y<=m&&v!==o&&!(a===v.x&&h===v.y)&&Xo(a,h,c,u,l,f,v.x,v.y)&&Le(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function kg(i,t){let e=i,n=!1;do{let s=e.prev,r=e.next.next;su(s,e,e.next,r,!1)&&Cr(s,r)&&Cr(r,s)&&(t.push(s.i,e.i,r.i),Hc+=Math.abs(Le(s,e,r)),Pr(e),Pr(e.next),e=i=r,n=!0),e=e.next}while(e!==i);return n?rs(e):e}function Hg(i){let t=i;do{let e=t.next.next;for(;e!==t.prev;){if(t.i!==e.i&&jg(t,e)){let n=ru(t,e);t=rs(t,t.next),n=rs(n,n.next),Uc.push(n,t);return}e=e.next}t=t.next}while(t!==i)}var Oc=!1;function Vg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=eu(i,a,c,n,!1);l===l.next&&Ar.add(l),s.push(Kg(l))}s.sort(Gg),Xg(i.length/n,t.length),iu(e,e),Oc=!0;for(let r=0;r<s.length;r++)e=Wg(s[r],e);return Oc=!1,rs(e)}function Gg(i,t){return i.x-t.x||i.y-t.y||(i.next.y-i.y)/(i.next.x-i.x)-(t.next.y-t.y)/(t.next.x-t.x)}function Wg(i,t){let e=Yg(i,t);if(!e)return t;let n=ru(e,i),s=n.next;iu(e,s.next),rs(n.prev,n);let r=e.prev;return Le(r,e,i)===0&&(r.x-e.x)*(i.x-e.x)+(r.y-e.y)*(i.y-e.y)<0?e:rs(e,e.next)}var nu=16,Ue=new Float64Array(0),Wo=0,Fc=[],zc=[];function Xg(i,t){let e=Math.ceil((i+2*t)/nu)+t+2;Ue.length<e*4&&(Ue=new Float64Array(e*4)),Wo=0}function iu(i,t){let e=i;do{let n=Wo++;Fc[n]=e;let s=e.x,r=e.y,o=e.x,a=e.y,c=0;do{let h=e.next;e.z=n,h.x<s&&(s=h.x),h.x>o&&(o=h.x),h.y<r&&(r=h.y),h.y>a&&(a=h.y),e=h}while(++c<nu&&e!==t);zc[n]=e;let l=n*4;Ue[l]=s,Ue[l+1]=r,Ue[l+2]=o,Ue[l+3]=a}while(e!==t)}function qg(i,t){let e=i.z*4;t.x<Ue[e]&&(Ue[e]=t.x),t.y<Ue[e+1]&&(Ue[e+1]=t.y),t.x>Ue[e+2]&&(Ue[e+2]=t.x),t.y>Ue[e+3]&&(Ue[e+3]=t.y)}function Kh(i){let t=zc[i];for(;t.prev.next!==t;)t=t.next;return zc[i]=t,t}function jh(i){let t=Fc[i];for(;t.prev.next!==t;)t=t.next;return Fc[i]=t,t}function Yg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Rr(i,e))return e;for(let f=0,p=0;f<Wo;f++,p+=4){if(s<Ue[p+1]||s>Ue[p+3]||Ue[p]>n||Ue[p+2]<=r)continue;let y=Kh(f);e=jh(f);do{if(Rr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let _=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(_<=n&&_>r&&(r=_,o=e.x<e.next.x?e:e.next,_===n))return o}e=e.next}while(e!==y)}if(!o)return null;let a=o.x,c=o.y,l=Math.min(s,c),h=Math.max(s,c),u=1/0;for(let f=0,p=0;f<Wo;f++,p+=4){if(Ue[p+2]<a||Ue[p]>n||Ue[p+3]<l||Ue[p+1]>h)continue;let y=Kh(f);e=jh(f);do{if(n>=e.x&&e.x>=a&&n!==e.x&&Xo(s<c?n:r,s,a,c,s<c?r:n,s,e.x,e.y)){let _=Math.abs(s-e.y)/(n-e.x);(Cr(e,i)||e.y===s&&e.next.y===s&&e.next.x>n)&&(_<u||_===u&&(e.x>o.x||e.x===o.x&&$g(o,e)))&&(o=e,u=_)}e=e.next}while(e!==y)}return o}function $g(i,t){return Le(i.prev,i,t.prev)<0&&Le(t.next,i,i.next)<0}var Rn=[],Js=[],ss=new Uint32Array(0),Er=new Uint32Array(0),Tr=new Uint32Array(256);function Zg(i,t,e,n){let s=i,r=0;do s.z=Bc(s.x,s.y,t,e,n),Rn[r++]=s,s=s.next;while(s!==i);Jg(r);let o=null;for(let a=0;a<r;a++){let c=Rn[a];c.prevZ=o,o&&(o.nextZ=c),o=c}o.nextZ=null,Rn.fill(null,0,r),Js.fill(null,0,r)}function Jg(i){if(i<=32){for(let t=1;t<i;t++){let e=Rn[t],n=e.z,s=t-1;for(;s>=0&&Rn[s].z>n;)Rn[s+1]=Rn[s],s--;Rn[s+1]=e}return}ss.length<i&&(ss=new Uint32Array(i),Er=new Uint32Array(i),Js=new Array(i));for(let t=0;t<i;t++)ss[t]=Rn[t].z;Vo(i,Rn,ss,Js,Er,0),Vo(i,Js,Er,Rn,ss,8),Vo(i,Rn,ss,Js,Er,16),Vo(i,Js,Er,Rn,ss,24)}function Vo(i,t,e,n,s,r){Tr.fill(0);for(let a=0;a<i;a++)Tr[e[a]>>>r&255]++;let o=0;for(let a=0;a<256;a++){let c=Tr[a];Tr[a]=o,o+=c}for(let a=0;a<i;a++){let c=e[a],l=Tr[c>>>r&255]++;n[l]=t[a],s[l]=c}}function Bc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Kg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xo(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function jg(i,t){let e=Rr(i,t)&&Le(i.prev,i,i.next)>0&&Le(t.prev,t,t.next)>0;return i.next.i!==t.i&&(e||Cr(i,t)&&Cr(t,i)&&(Le(i.prev,i,t.prev)!==0||Le(i,t.prev,t)!==0))&&!Qg(i,t)&&(e||tx(i,t))}function Le(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Rr(i,t){return i.x===t.x&&i.y===t.y}function su(i,t,e,n,s=!0){let r=Le(i,t,e),o=Le(i,t,n),a=Le(e,n,i),c=Le(e,n,t);return(r>0&&o<0||r<0&&o>0)&&(a>0&&c<0||a<0&&c>0)?!0:s?!!(r===0&&Go(i,e,t)||o===0&&Go(i,n,t)||a===0&&Go(e,i,n)||c===0&&Go(e,t,n)):!1}function Go(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Qg(i,t){let e=Math.min(i.x,t.x),n=Math.max(i.x,t.x),s=Math.min(i.y,t.y),r=Math.max(i.y,t.y),o=i;do{let a=o.next;if(o.x>n&&a.x>n||o.x<e&&a.x<e||o.y>r&&a.y>r||o.y<s&&a.y<s){o=a;continue}if(o.i!==i.i&&a.i!==i.i&&o.i!==t.i&&a.i!==t.i&&su(o,a,i,t))return!0;o=a}while(o!==i);return!1}function Cr(i,t){return Le(i.prev,i,i.next)<0?Le(i,t,i.next)>=0&&Le(i,i.prev,t)>=0:Le(i,t,i.prev)<0||Le(i,i.next,t)<0}function tx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do{let o=e.next;e.y>r!=o.y>r&&s<(o.x-e.x)*(r-e.y)/(o.y-e.y)+e.x&&(n=!n),e=o}while(e!==i);return n}function ru(i,t){let e=kc(i.i,i.x,i.y),n=kc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Qh(i,t,e,n){let s=kc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Pr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ),Oc&&qg(i.prev,i.next)}function kc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function ex(i,t,e,n){let s=i[t+1],r=0;for(let o=t,a=e-n;o<e;o+=n)r+=(i[a]-i[o])*(i[o+1]-s+(i[a+1]-s)),a=o;return r}var qo=new ee,Gc={},Ks=i=>Array.isArray(i)?i:Gc[i]?Gc[i]:(qo.set(i),Gc[i]=[qo.r,qo.g,qo.b]),Wc=1,yi=()=>(Wc=(Wc*.61803398875+.137)%1,.04+Wc*.92),Yt=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[],this.w=[],this.ct=[],this.x=[],this.t=[],this.sw=[],this.ctr=[9999,0],this.tint=0,this.swing=0,this.M=null}at(t,e){return this.ctr=[t,e],this}xf(t=0,e=0,n=0,s=0){return this.M=[t,e,n,Math.cos(s),Math.sin(s)],this}v(t,e,n,s,r,o,a,c,l){let h=this.M;if(h){let u=t*h[3]+n*h[4],f=-t*h[4]+n*h[3];t=u+h[0],e+=h[1],n=f+h[2];let p=s*h[3]+o*h[4],y=-s*h[4]+o*h[3];s=p,o=y}return this.p.push(t,e,n),this.n.push(s,r,o),this.c.push(a[0],a[1],a[2]),this.i.push(c),this.ct.push(this.ctr[0],this.ctr[1]),this.t.push(this.tint),this.sw.push(this.swing),l?this.w.push(l[0],l[1],l[2],l[3]):this.w.push(0,0,0,0),this.p.length/3-1}quad(t,e,n,s,r,o={}){let a=e[0]-t[0],c=e[1]-t[1],l=e[2]-t[2],h=s[0]-t[0],u=s[1]-t[1],f=s[2]-t[2],p=c*f-l*u,y=l*h-a*f,_=a*u-c*h,m=Math.hypot(p,y,_)||1;p/=m,y/=m,_/=m,o.n&&([p,y,_]=o.n),r=Ks(r);let d=o.id??yi(),x=o.w||[],g=this.v(...t,p,y,_,r,d,x[0]),v=this.v(...e,p,y,_,r,d,x[1]),b=this.v(...n,p,y,_,r,d,x[2]),E=this.v(...s,p,y,_,r,d,x[3]);return this.x.push(g,v,b,g,b,E),this}tri(t,e,n,s,r={}){let o=e[0]-t[0],a=e[1]-t[1],c=e[2]-t[2],l=n[0]-t[0],h=n[1]-t[1],u=n[2]-t[2],f=a*u-c*h,p=c*l-o*u,y=o*h-a*l,_=Math.hypot(f,p,y)||1;s=Ks(s);let m=r.id??yi(),d=[f/_,p/_,y/_];return this.x.push(this.v(...t,...d,s,m),this.v(...e,...d,s,m),this.v(...n,...d,s,m)),this}box(t,e,n,s,r,o,a,c={}){let l=c.r||0,h=Math.cos(l),u=Math.sin(l),f=s/2,p=o/2,y=e,_=e+r,m=f*(c.tx??1),d=p*(c.tz??1),x=c.sh||0,g=(G,M,A)=>[t+G*h+A*u,M,n-G*u+A*h],v=c.top||a,b=c.win||0,E=Math.round(c.seed??Math.random()*90),C=G=>b?[[0,0,E,b],[G,0,E,b],[G,r,E,b],[0,r,E,b]]:null;return this.quad(g(-f,y,p),g(f,y,p),g(m+x,_,d),g(-m+x,_,d),a,{w:C(s)}),this.quad(g(f,y,-p),g(-f,y,-p),g(-m+x,_,-d),g(m+x,_,-d),a,{w:C(s)}),this.quad(g(f,y,p),g(f,y,-p),g(m+x,_,-d),g(m+x,_,d),c.front||a,{w:C(o)}),this.quad(g(-f,y,-p),g(-f,y,p),g(-m+x,_,d),g(-m+x,_,-d),c.back||a,{w:C(o)}),this.quad(g(-m+x,_,d),g(m+x,_,d),g(m+x,_,-d),g(-m+x,_,-d),v,c.topId!==void 0?{id:c.topId}:{}),c.bot&&this.quad(g(-f,y,-p),g(f,y,-p),g(f,y,p),g(-f,y,p),a),this}prism(t,e,n,s,r={}){let o=0,a=t.length;for(let u=0;u<a;u++){let[f,p]=t[(u+a-1)%a],[y,_]=t[u];o+=f*_-y*p}o>0&&(t=t.slice().reverse());let c=r.win||0,l=Math.round(r.seed??Math.random()*90),h=0;for(let u=0;u<a;u++){let[f,p]=t[u],[y,_]=t[(u+1)%a],m=Math.hypot(y-f,_-p);if(m<.05)continue;let d=typeof s=="function"?s(u):s;this.quad([f,e,p],[y,e,_],[y,n,_],[f,n,p],d,{w:c?[[h,e,l,c],[h+m,e,l,c],[h+m,n,l,c],[h,n,l,c]]:null}),h+=Math.ceil(m/3)*3}return r.top!==null&&this.flat(t,n,r.top||s,r.topW),this}court(t,e,n,s,r={}){let o=Oi(t),a=t.map(([f,p])=>[o[0]+(f-o[0])*e,o[1]+(p-o[1])*e]),c=t.length,l=0;for(let f=0;f<c;f++){let[p,y]=t[(f+c-1)%c],[_,m]=t[f];l+=p*m-_*y}this.prism(t,0,n,s,{...r,top:null});let h=yi(),u=yi();this.flat(a,.3,"#b9d29a");for(let f=0;f<c;f++){let p=(f+1)%c,y=t[f],_=t[p],m=a[f],d=a[p],x=Math.hypot(d[0]-m[0],d[1]-m[1]),g=[[y[0],n,y[1]],[_[0],n,_[1]],[d[0],n,d[1]],[m[0],n,m[1]]],v=[[d[0],0,d[1]],[m[0],0,m[1]],[m[0],n,m[1]],[d[0],n,d[1]]],b=[[0,0,44,1],[x,0,44,1],[x,n,44,1],[0,n,44,1]];l>0?(this.quad(g[1],g[0],g[3],g[2],r.top,{id:h}),this.quad(v[1],v[0],v[3],v[2],s,{w:b,id:u})):(this.quad(...g,r.top,{id:h}),this.quad(...v,s,{w:b,id:u}))}return this}flat(t,e,n,s,r){let o=t.flat(),a=Vc(o);n=Ks(n),r=r??yi();let c=this.p.length/3;for(let[l,h]of t)this.v(l,typeof e=="function"?e(l,h):e,h,0,1,0,n,r,s);for(let l=0;l<a.length;l+=3){let[h,u,f]=[a[l],a[l+1],a[l+2]],[p,y]=t[h],[_,m]=t[u],[d,x]=t[f];(_-p)*(x-y)-(m-y)*(d-p)<0?this.x.push(c+h,c+u,c+f):this.x.push(c+h,c+f,c+u)}return this}cyl(t,e,n,s,r,o,a,c,l={}){c=Ks(c);let h=yi(),u=l.axis,f=(_,m,d)=>{let x=Math.cos(_)*m,g=Math.sin(_)*m;return u==="z"?[t+x,e+g,n+d]:u==="x"?[t+d,e+x,n+g]:[t+x,e+d,n+g]},p=_=>{let m=Math.cos(_),d=Math.sin(_);return u==="z"?[m,d,0]:u==="x"?[0,m,d]:[m,0,d]},y=this.p.length/3;for(let _=0;_<=a;_++){let m=_/a*Math.PI*2;this.v(...f(m,s,0),...p(m),c,h),this.v(...f(m,r,o),...p(m),c,h)}for(let _=0;_<a;_++){let m=y+_*2;u?this.x.push(m,m+2,m+1,m+1,m+2,m+3):this.x.push(m,m+1,m+2,m+1,m+3,m+2)}if(l.cap!==!1){let _=Ks(l.capCol||c),m=yi();for(let[d,x,g]of u?[[0,s,-1],[o,r,1]]:[[o,r,1]]){if(x<.01)continue;let v=u==="z"?[0,0,g]:u==="x"?[g,0,0]:[0,1,0],b=this.v(...f(0,0,d),...v,_,m);for(let E=0;E<=a;E++)this.v(...f(E/a*Math.PI*2,x,d),...v,_,m);for(let E=1;E<=a;E++)(u==="z"||u==="x"?g>0:!1)?this.x.push(b,b+E,b+E+1):this.x.push(b,b+E+1,b+E)}}return this}blob(t,e,n,s,r,o,a,c=1,l=1){a=Ks(a);let h=new Lo(1,l),u=h.attributes.position,f=yi(),p=this.p.length/3;for(let y=0;y<u.count;y++){let _=u.getX(y),m=u.getY(y),d=u.getZ(y),x=c===0?1:1+.13*Math.sin(_*5+c)*Math.cos(d*4+c*2)+.08*Math.sin(m*7+c);this.v(t+_*s*x,e+m*r*x,n+d*o*x,_,m,d,a,f),this.x.push(p+y)}return this}ribbon(t,e,n,s,r,o){let a=dn(t,e/2,o),c=dn(t,-e/2,o);r=r??yi();for(let l=0;l<t.length-1;l++)this.quad([a[l][0],n,a[l][1]],[c[l][0],n,c[l][1]],[c[l+1][0],n,c[l+1][1]],[a[l+1][0],n,a[l+1][1]],s,{n:[0,1,0],id:r});return this}disc(t,e,n,s,r,o,a){let c=[];for(let l=0;l<r;l++)c.push([t+Math.cos(l/r*6.2832)*s,n+Math.sin(l/r*6.2832)*s]);return this.flat(c,e,o,null,a)}build(t){let e=new Tn,n=(s,r,o,a=Float32Array)=>e.setAttribute(s,new De(new a(r),o));return n("position",this.p,3),n("normal",this.n,3),n("color",this.c,3),n("aId",this.i,1),t?(n("aTint",this.t,1),n("aSw",this.sw,1)):(n("aW",this.w,4),n("aC",this.ct,2)),e.setIndex(this.p.length/3>65535?new De(new Uint32Array(this.x),1):new De(new Uint16Array(this.x),1)),e}};function dn(i,t,e){let n=i.length,s=[];for(let r=0;r<n;r++){let o=i[r?r-1:e?n-2:0],a=i[r],c=i[r<n-1?r+1:e?1:n-1],l=a[0]-o[0],h=a[1]-o[1],u=c[0]-a[0],f=c[1]-a[1],p=Math.hypot(l,h),y=Math.hypot(u,f);p<1e-6?(l=u/y,h=f/y):(l/=p,h/=p),y<1e-6?(u=l,f=h):(u/=y,f/=y);let _=l+u,m=h+f,d=Math.hypot(_,m)||1;_/=d,m/=d;let x=Math.min(1.8,1/Math.max(.3,_*l+m*h));s.push([a[0]+m*t*x,a[1]-_*t*x])}return s}var os=i=>{let t=[],e=0,n=0;for(let s=0;s<i.length;s+=2)e+=i[s],n+=i[s+1],t.push([e/2,n/2]);return t},Oi=i=>{let t=0,e=0,n=0;for(let s=0;s<i.length;s++){let[r,o]=i[(s+i.length-1)%i.length],[a,c]=i[s],l=r*c-a*o;t+=l,e+=(r+a)*l,n+=(o+c)*l}return Math.abs(t)<1e-6?i[0]:[e/(3*t),n/(3*t),Math.abs(t/2)]},Lr=i=>()=>(i=Math.imul(i^i>>>15,1|i),i^=i+Math.imul(i^i>>>7,61|i),((i^i>>>14)>>>0)/4294967296);var nx="#2b2a33",cs="#b4d0dc",oe="#ffffff",Cn=(i,t,e,n,s=.22)=>{i.tint=0,i.cyl(t,n,e-s/2,n,n,s,9,nx,{axis:"z",capCol:"#8d8c94"})};function Ir(i,t,e,n,s,r,o){i.tint=1,i.box(0,n,0,t,s,e,r||oe,o),i.tint=0}var js=(i,t,e,n,s,r={})=>{let o=i.tint;i.tint=r.tint?1:0,i.box(t,e,n,.28,.55,.42,s),i.tint=0,i.blob(t+.02,e+.72,n,.15,.17,.14,"#8a5a3c",1,0),i.blob(t-.02,e+.8,n,.155,.12,.15,"#26202a",2,0),r.legs!==!1&&i.box(t+.25,e-.05,n,.5,.16,.36,r.pant||"#5b6377"),i.tint=o},xn={car(){let i=new Yt;Ir(i,4.2,1.72,.32,.62,oe,{tx:.98,tz:.95}),i.tint=0,i.box(-.25,.94,0,2.5,.56,1.6,cs,{tx:.68,tz:.84}),i.tint=1,i.box(-.27,1.49,0,1.66,.06,1.33,oe),i.tint=0,i.box(2.08,.62,0,.06,.14,1.4,"#fff2c4"),i.box(-2.08,.62,0,.06,.14,1.4,"#d2473f"),i.box(2.06,.36,0,.1,.16,1.6,"#55545e"),i.box(-2.06,.36,0,.1,.16,1.6,"#55545e");for(let t of[1.35,-1.3])for(let e of[.78,-.78])Cn(i,t,e,.32);return i},micro(){let i=new Yt;Ir(i,4.6,1.75,.36,.75,oe),i.tint=0,i.box(-.12,1.11,0,4.2,.62,1.66,cs,{tx:.9,tz:.9}),i.tint=1,i.box(-.15,1.72,0,3.75,.1,1.5,oe);for(let t of[-1.1,.3])i.box(t,1.11,0,.1,.62,1.68,oe,{tz:.92});i.tint=0,i.box(2.29,.62,0,.05,.16,1.4,"#fff2c4"),i.box(-2.29,.7,0,.05,.3,1.5,"#d2473f");for(let t of[1.45,-1.4])for(let e of[.8,-.8])Cn(i,t,e,.33);return i},cng(){let i=new Yt;i.tint=1,i.box(-.35,.3,0,1.9,.62,1.32,oe),i.box(.95,.3,0,.75,.8,.95,oe,{tx:.55,tz:.7}),i.box(-.3,1.62,0,2.05,.1,1.3,oe,{tx:.94,tz:.9}),i.box(-1.24,.9,0,.1,.75,1.3,oe),i.tint=0,i.box(.68,1,0,.06,.62,1.15,cs);for(let t of[.63,-.63]){for(let e=0;e<5;e++)i.box(-1+e*.38,.92,t,.05,.72,.04,"#2f5e41");i.box(-.25,1.24,t,1.7,.05,.04,"#2f5e41")}return js(i,.28,.75,0,"#7a8fb0"),i.box(1.3,.72,0,.06,.16,.3,"#fff2c4"),i.box(-1.32,.48,0,.05,.14,1.1,"#d2473f"),Cn(i,1.12,0,.24,.16),Cn(i,-.95,.6,.26),Cn(i,-.95,-.6,.26),i},rick(){let i=new Yt,t="#4a4754";i.cyl(1.35,.42,-.03,.42,.42,.06,14,"#5c5966",{axis:"z",capCol:"#cfc9b8"});for(let n of[.56,-.62])i.cyl(-.6,.42,n,.42,.42,.06,14,"#5c5966",{axis:"z",capCol:"#cfc9b8"});i.box(.35,.55,0,2,.06,.06,t),i.box(1.3,.5,0,.08,.72,.06,t),i.box(1.22,1.18,0,.06,.05,.55,t),i.box(.62,.85,0,.3,.08,.2,"#26202a"),i.box(-.62,.5,0,.85,.2,1.02,"#c33b4c",{front:"#e9b23c"}),i.box(-.68,.7,0,.55,.22,.95,"#3f7fae"),i.box(-.98,.7,0,.1,.7,.95,"#e25d8a"),i.tint=1;let e=[[-1.12,.95],[-1.2,1.5],[-1.02,1.92],[-.6,2.08],[-.12,1.98]];for(let n=0;n<4;n++){let[s,r]=e[n],[o,a]=e[n+1];i.quad([s,r,-.54],[s,r,.54],[o,a,.54],[o,a,-.54],n%2?"#ffffff":"#ffd9a8"),i.quad([s,r,.54],[s,r,-.54],[o,a,-.54],[o,a,.54],"#f3e6d8");for(let c of[.54,-.54]){let l=[[s,r,c],[-.62,.95,c],[o,a,c]];c>0?i.tri(l[0],l[1],l[2],"#ffe7c9"):i.tri(l[0],l[2],l[1],"#ffe7c9"),c>0?i.tri(l[0],l[2],l[1],"#ffe7c9"):i.tri(l[0],l[1],l[2],"#ffe7c9")}}return i.tint=0,i.box(-1.06,.5,0,.04,.42,.9,"#f2c54b"),js(i,-.62,.92,.22,"#d8607e",{pant:"#7d4a78"}),js(i,-.62,.92,-.22,"#5f9a86"),i.box(.66,.95,0,.3,.6,.38,"#e8e2d2",{sh:.16}),i.blob(.9,1.72,0,.15,.17,.14,"#7a4c31",1,0),i.blob(.88,1.8,0,.155,.11,.15,"#26202a",2,0),i.box(1.02,1.32,0,.5,.08,.4,"#7a4c31"),i.box(.68,.4,.1,.14,.55,.12,"#3f6f9c"),i.box(.8,.32,-.1,.14,.62,.12,"#3f6f9c"),i},auto(){let i=new Yt;i.tint=1,i.box(-.3,.34,0,2,.3,1.1,oe),i.box(1,.34,0,.5,.95,.8,oe,{tx:.5}),i.box(-.3,1.72,0,2.3,.08,1.15,oe),i.tint=0;for(let[t,e]of[[.75,.5],[.75,-.5],[-1.3,.5],[-1.3,-.5]])i.box(t,.6,e,.05,1.14,.05,"#6b6876");return js(i,.4,.72,0,"#8d9cc0"),js(i,-.55,.72,.25,"#c96f4a"),js(i,-.55,.72,-.25,"#87a95f"),i.box(-1,.64,0,.14,.7,1.05,"#b3364c"),Cn(i,1.15,0,.26,.12),Cn(i,-.95,.5,.28,.14),Cn(i,-.95,-.5,.28,.14),i},bus(){let i=new Yt;Ir(i,9.6,2.42,.5,.95,oe),i.tint=0,i.box(0,1.45,0,9.5,.92,2.36,cs),i.tint=1,i.box(0,2.37,0,9.6,.42,2.42,oe);for(let t=-4;t<=4;t++)i.box(t*1.05,1.45,0,.12,.92,2.42,oe);i.tint=0,i.box(0,1.02,0,9.62,.2,2.44,"#f4ead0"),i.box(4.72,1.3,0,.2,1.15,2.2,"#8fa9ba"),i.box(4.8,.72,0,.08,.22,2,"#fff2c4"),i.box(-4.8,.8,0,.06,.3,2.1,"#d2473f"),i.box(2.9,.5,-1.22,.95,1.86,.06,"#4c4a58"),i.box(-1,2.79,0,3,.22,1.6,"#d9d2c2"),i.box(4.7,.42,0,.3,.24,2.4,"#55545e");for(let t of[3.1,-2.9])for(let e of[1.08,-1.08])Cn(i,t,e,.5,.3);return i.box(2.2,1,-1.32,.24,.9,.22,"#3f7fae"),i.blob(2.2,2.05,-1.34,.14,.16,.13,"#7a4c31",1,0),i},truck(){let i=new Yt;Ir(i,1.7,2.1,.6,1.5,oe,{});let t=i.p;for(let e=0;e<t.length;e+=3)t[e]+=2.5;i.tint=0,i.box(3.2,1.35,0,.4,.6,1.8,cs),i.box(-.75,.75,0,4.7,.2,2.2,"#7b5b45"),i.tint=0;for(let e of[1.06,-1.06])i.box(-.75,.95,e,4.7,.85,.1,"#d9a441");i.box(-3.05,.95,0,.1,.85,2.2,"#c2573f"),i.box(1.55,.95,0,.1,1.1,2.2,"#4f8a6d"),i.box(-.8,.95,0,4.3,.62,1.9,"#b79a6d");for(let e of[2.5,-1.9])for(let n of[.95,-.95])Cn(i,e,n,.46,.28);return i},moto(){let i=new Yt;return Cn(i,.62,0,.3,.1),Cn(i,-.6,0,.3,.12),i.tint=1,i.box(.12,.5,0,.62,.28,.26,oe,{tx:.8}),i.tint=0,i.box(-.42,.62,0,.72,.14,.26,"#26202a"),i.box(.55,.55,0,.08,.5,.08,"#6b6876"),i.box(.5,1,0,.06,.05,.62,"#6b6876"),i.box(-.18,.76,0,.26,.56,.4,"#4a6d8c",{sh:.1}),i.box(.14,.66,0,.44,.16,.34,"#5b6377"),i.box(.18,1.08,0,.46,.08,.5,"#4a6d8c"),i.tint=1,i.blob(-.04,1.5,0,.19,.2,.18,oe,1,1),i.tint=0,i.box(-.56,.78,0,.24,.5,.38,"#c96f4a"),i.blob(-.54,1.43,0,.15,.17,.14,"#3b2a2a",1,0),i},amb(){let i=new Yt;Ir(i,4.9,1.8,.38,.85,oe),i.tint=1,i.box(-.2,1.23,0,4.4,.95,1.74,oe,{tx:.92,tz:.94}),i.tint=0,i.box(2,1.25,0,.3,.55,1.6,cs),i.box(0,.8,0,4.92,.16,1.82,"#d2473f"),i.box(1,2.18,0,.3,.16,1,"#d2473f");for(let t of[.89,-.89])i.box(-.8,1.35,t,.16,.56,.03,"#2f9e68"),i.box(-.8,1.55,t,.56,.16,.03,"#2f9e68");for(let t of[1.5,-1.5])for(let e of[.82,-.82])Cn(i,t,e,.35);return i},person(){let i=new Yt;return i.swing=.6,i.cyl(0,0,0,.2,.19,.8,8,"#4d5570",{cap:!1}),i.swing=0,i.tint=1,i.cyl(0,.74,0,.27,.15,.72,8,oe),i.tint=0,i.blob(.01,1.6,0,.17,.185,.17,"#8a5a3c",0,1),i.blob(-.03,1.68,0,.178,.14,.178,"#26202a",0,1),i},woman(){let i=new Yt;return i.swing=.4,i.tint=1,i.cyl(0,0,0,.32,.15,1.42,9,oe),i.swing=0,i.tint=0,i.blob(.03,1.55,0,.155,.17,.155,"#94623f",0,1),i.tint=1,i.blob(-.035,1.59,0,.185,.19,.185,"#f0f0f0",0,1),i},student(){let i=new Yt;return i.swing=.6,i.cyl(0,0,0,.18,.17,.64,8,"#33405f",{cap:!1}),i.swing=0,i.cyl(0,.6,0,.22,.13,.56,8,"#ffffff"),i.tint=1,i.box(-.2,.66,0,.18,.4,.3,oe),i.tint=0,i.blob(.01,1.3,0,.155,.165,.155,"#8a5a3c",0,1),i.blob(-.03,1.37,0,.162,.125,.162,"#26202a",0,1),i},dog(){let i=new Yt;return i.tint=1,i.box(0,.3,0,.62,.25,.22,oe),i.box(.36,.46,0,.22,.22,.18,oe),i.tint=0,i.box(.5,.47,0,.12,.1,.1,"#3a3036"),i.tint=1,i.box(.32,.66,.06,.06,.1,.05,"#c9c0b4"),i.box(.32,.66,-.06,.06,.1,.05,"#c9c0b4"),i.box(-.36,.5,0,.07,.28,.06,oe,{sh:-.08}),i.swing=.6,i.box(.24,0,.07,.07,.32,.06,oe),i.box(-.24,0,-.07,.07,.32,.06,oe),i.swing=-.6,i.box(.24,0,-.07,.07,.32,.06,oe),i.box(-.24,0,.07,.07,.32,.06,oe),i},coach(){let i=new Yt;i.box(0,.1,0,19.2,.7,2.5,"#6f7280"),i.box(0,.8,0,19.4,1,2.8,"#e9ebe8"),i.box(0,1.8,0,19.3,.95,2.74,"#5d7686"),i.box(0,2.75,0,19.4,.55,2.8,"#e9ebe8",{tz:.86}),i.box(0,1.55,0,19.44,.18,2.84,"#1f8a55"),i.box(0,.95,0,19.44,.1,2.84,"#d0453c");for(let t of[-7.2,-2.4,2.4,7.2])for(let e of[1.39,-1.39])i.box(t,.85,e,1.5,1.95,.05,"#d5d9d6"),i.box(t,1.7,e,1.1,.95,.07,"#5d7686");return i.box(-4,3.3,0,3,.3,1.7,"#c9ccc9"),i.box(4,3.3,0,3,.3,1.7,"#c9ccc9"),i},nose(){let i=new Yt;return i.box(0,.8,0,1.1,2.4,2.7,"#e9ebe8",{sh:-0,tx:.35,tz:.86}),i.box(.2,1.7,0,.9,1,2.3,"#33414d",{tx:.5}),i.box(.46,1,0,.2,.22,2.2,"#fff2c4"),i.box(.2,1.42,0,.85,.18,2.74,"#1f8a55",{tx:.9}),i},tree(){let i=new Yt;return i.box(0,0,0,.34,3,.34,"#7b6152",{tx:.7,tz:.7}),i.tint=1,i.blob(0,4.2,0,2.2,1.8,2.1,oe,1,1),i.blob(.9,5.3,.5,1.5,1.25,1.5,"#f4fff0",3,1),i.blob(-1,4.9,-.7,1.3,1.1,1.3,"#e9f6e2",5,1),i},palm(){let i=new Yt;i.cyl(0,0,0,.2,.13,7,6,"#94816b"),i.tint=1;for(let t=0;t<9;t++){let e=t/9*6.283,n=Math.cos(e),s=Math.sin(e),r=7,o=[n*1.5,r+.55,s*1.5],a=[n*2.9,r-.55,s*2.9],c=.34;for(let l of[1,-1]){let h=[0,r,0],u=[o[0]-s*c*l,o[1],o[2]+n*c*l],f=[o[0]+s*c*l,o[1],o[2]-n*c*l];i.quad(h,u,a,f,oe)}}return i},pole(){let i=new Yt;return i.box(0,0,0,.22,8.2,.22,"#a7a29a",{tx:.7,tz:.7}),i.box(0,7.2,0,.12,.12,1.7,"#8d877f"),i.box(0,6.4,0,.12,.12,1.2,"#8d877f"),i.box(.15,5,0,.3,.5,.34,"#c9c3b6"),i},lamp(){let i=new Yt;return i.cyl(0,0,0,.1,.07,7.4,6,"#77767f"),i.box(.8,7.3,0,1.7,.08,.1,"#77767f"),i.box(1.6,7.18,0,.6,.12,.26,"#ffedb0"),i},tank(){let i=new Yt;return i.cyl(0,0,0,.62,.62,1.3,10,"#4a4852",{cap:!1}),i.cyl(0,1.3,0,.62,.2,.3,10,"#5a5863"),i},stall(){let i=new Yt;i.box(0,0,0,2.2,.95,1.3,"#8a6a4e"),i.box(0,.95,0,2.3,.06,1.4,"#c39a6b");for(let[t,e]of[[1,.6],[1,-.6],[-1,.6],[-1,-.6]])i.box(t,.95,e,.07,1.35,.07,"#7b5b45");i.tint=1,i.box(0,2.3,0,2.9,.1,2.1,oe,{tx:.9}),i.tint=0,i.cyl(.5,1,.2,.17,.15,.3,8,"#c9ccc9");for(let t=0;t<5;t++)i.cyl(-.7+t*.22,1,.4,.05,.06,.14,6,"#e8c08a");return i.box(-.4,1.4,-.55,1.2,.6,.12,"#e2574c"),i.box(0,.42,1.5,2.2,.08,.34,"#a77b52"),i.box(-.9,0,1.5,.08,.42,.3,"#7b5b45"),i.box(.9,0,1.5,.08,.42,.3,"#7b5b45"),i.box(-.35,.5,1.5,.28,.6,.4,"#7a8fb0"),i.blob(-.35,1.28,1.5,.14,.17,.14,"#8a5a3c",1,0),i.box(.45,.5,1.5,.28,.6,.4,"#b7604f"),i.blob(.45,1.28,1.5,.14,.17,.14,"#6f4630",1,0),i},cart(){let i=new Yt;return i.box(0,.7,0,1.7,.5,.95,"#e3b23c",{front:"#c33b4c"}),i.box(0,1.2,0,1.6,.42,.85,"#cfe0e6"),i.cyl(-.5,.36,.5,.36,.36,.05,12,"#5c5966",{axis:"z",capCol:"#cfc9b8"}),i.cyl(-.5,.36,-.55,.36,.36,.05,12,"#5c5966",{axis:"z",capCol:"#cfc9b8"}),i.box(.7,0,0,.08,.7,.08,"#7b5b45"),i.box(0,1.2,0,.06,1.2,.06,"#7b5b45"),i.tint=1,i.cyl(0,2.3,0,1.35,.05,.5,8,oe),i.tint=0,i.blob(.2,1.7,.1,.35,.2,.3,"#e8c793",4,1),i}},as=(i,t,e,n,s,r,o,a=0,c)=>()=>{let l=new Yt;return l.tint=1,l.box(0,e,0,i,n,t,oe),l.tint=0,l.box(a,s,0,o,r,t*.92,cs),c&&(l.tint=1,l.box(a,s+r,0,o,.1,t*.94,oe)),l},Dr={car:as(4.2,1.72,.2,.74,.94,.58,2.1,-.25,1),micro:as(4.6,1.75,.2,.9,1.1,.68,4,-.1,1),cng:as(2.5,1.32,.2,.75,.95,.7,1.9,-.2,1),auto:as(2.6,1.1,.3,.4,.7,1,1.9,-.2,1),bus:as(9.6,2.42,.3,1.15,1.45,.92,9.5,0,1),truck:as(6.4,2.1,.4,1.4,1.35,.6,1.4,2.5),amb:as(4.9,1.8,.2,1.05,1.25,.9,4.2,-.2,1),rick(){let i=new Yt;return i.box(.2,.3,0,2.2,.3,.8,"#4a4754"),i.tint=1,i.box(-.7,.7,0,1,1.35,1,oe,{tx:.8}),i.tint=0,i.box(.7,.5,0,.4,1.3,.4,"#e8e2d2"),i},moto(){let i=new Yt;return i.tint=1,i.box(0,.15,0,1.6,.55,.3,oe),i.tint=0,i.box(-.2,.7,0,.4,.95,.4,"#4a6d8c"),i},person(){let i=new Yt;return i.box(0,0,0,.34,.78,.34,"#4d5570"),i.tint=1,i.box(0,.74,0,.46,.72,.5,oe,{tx:.6,tz:.6}),i.tint=0,i.box(0,1.44,0,.28,.36,.28,"#3a2a2a"),i},woman(){let i=new Yt;return i.tint=1,i.box(0,0,0,.58,1.4,.58,oe,{tx:.5,tz:.5}),i.box(-.02,1.4,0,.32,.36,.32,"#f0f0f0"),i.tint=0,i},student(){let i=new Yt;return i.box(0,0,0,.32,.62,.32,"#33405f"),i.box(0,.6,0,.4,.56,.4,"#ffffff",{tx:.6,tz:.6}),i.box(0,1.14,0,.28,.33,.28,"#3a2a2a"),i},tree(){let i=new Yt;return i.box(0,0,0,.34,3,.34,"#7b6152"),i.tint=1,i.blob(0,4.3,0,2.4,2,2.3,oe,1,0),i.blob(.4,5.3,0,1.7,1.5,1.7,"#f4fff0",3,0),i}},ou={heli(i){let t=new Yt;t.blob(.4,1.75,0,2.5,1.25,1.15,i,0,2),t.blob(1.55,1.95,0,1.5,.98,1,"#bfe0ec",0,2),t.box(.2,2.75,0,1.7,.45,.8,i,{tx:.7}),t.box(.2,3,0,.18,.3,.18,"#6b7486"),t.box(-4.2,1.7,0,5,.52,.5,i),t.box(-6.5,2,0,.9,1.7,.14,i,{tx:.6,sh:-.3}),t.box(-5.8,1.95,0,.6,.1,2,"#ffffff"),t.box(-.2,1.35,0,3.2,.16,2.36,"#ffffff");for(let e of[1.05,-1.05]){t.box(.3,0,e,4,.12,.14,"#4b5263");for(let n of[-.8,1.3])t.box(n,.1,e*.9,.1,.9,.1,"#4b5263")}return t},rotor(){let i=new Yt;for(let t of[0,Math.PI/2])i.xf(0,0,0,t),i.box(0,0,0,11.4,.07,.34,"#4b5263",{bot:1});return i.M=null,i.cyl(0,-.1,0,.28,.2,.3,8,"#6b7486"),i},tail(){let i=new Yt;return i.box(0,-.95,0,.16,1.9,.06,"#4b5263"),i.box(0,-.08,0,1.9,.16,.06,"#4b5263"),i},plane(i){let t=new Yt,e="#ffffff";t.cyl(-13,2.3,0,1.9,1.9,26,18,e,{axis:"x"}),t.blob(13,2.3,0,3.6,1.9,1.9,e,0,2),t.cyl(-21,2.3,0,.4,1.9,8.02,18,e,{axis:"x"}),t.box(14.7,2.75,0,1,.5,1.9,"#5f7f92",{tx:.5,tz:.8});for(let n of[1.9,-1.9])for(let s=0;s<22;s++)Math.abs(s-14.5)>0&&t.box(-10.5+s*1,2.55,n,.34,.5,.06,"#7fa3b5");t.box(-1,1.35,0,27,.5,3.5,i);for(let n of[1,-1]){let s=(r,o,a,c,l)=>{let[h,u,f]=r,[p,y,_]=o,m=[h,a,f*n],d=[u,a,f*n],x=[y,c,_*n],g=[p,c,_*n];n>0?t.quad(m,g,x,d,l):t.quad(d,x,g,m,l);let v=b=>[b[0],b[1]-.22,b[2]];n>0?t.quad(v(d),v(x),v(g),v(m),"#d9dee2"):t.quad(v(m),v(g),v(x),v(d),"#d9dee2"),t.quad(v(d),v(x),x,d,"#eceff1"),t.quad(v(x),v(d),d,x,"#eceff1")};s([-3,4.6,1.4],[-7.6,-4.9,17],1.7,2.9,"#eef1f3"),s([-19.6,-16.2,.4],[-21.6,-19.9,6.2],3.2,3.6,"#eef1f3"),t.cyl(-.2,1,n*5.6,.95,.85,3.6,12,i,{axis:"x",capCol:"#4b5263"}),t.box(1,1.7,n*5.6,2,.5,.3,e)}return t.box(-18.6,3.6,0,4.4,6,.32,i,{tx:.5,sh:-2.2}),t}},oi={car:["\u09AA\u09CD\u09B0\u09BE\u0987\u09AD\u09C7\u099F \u0995\u09BE\u09B0","Private car",["\u0997","\u0995","\u0996"],42,4.4,5,1],micro:["\u09AE\u09BE\u0987\u0995\u09CD\u09B0\u09CB\u09AC\u09BE\u09B8","Microbus",["\u099A"],38,4.8,10,1],cng:["\u09B8\u09BF\u098F\u09A8\u099C\u09BF \u0985\u099F\u09CB\u09B0\u09BF\u0995\u09B6\u09BE","CNG auto-rickshaw",["\u09A5"],32,3,3,1.05],rick:["\u09B0\u09BF\u0995\u09B6\u09BE","Rickshaw",null,12,3,2,1.12],auto:["\u09AC\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09BF \u09B0\u09BF\u0995\u09B6\u09BE","Battery rickshaw",null,19,3,5,1.08],bus:["\u09B2\u09CB\u0995\u09BE\u09B2 \u09AC\u09BE\u09B8","Local bus",["\u09AC"],32,10,42,1],truck:["\u099F\u09CD\u09B0\u09BE\u0995","Truck",["\u099F"],28,7,2,1],moto:["\u09AE\u09CB\u099F\u09B0\u09B8\u09BE\u0987\u0995\u09C7\u09B2","Motorcycle",["\u09B2","\u09B9"],46,2,2,1.1],amb:["\u0985\u09CD\u09AF\u09BE\u09AE\u09CD\u09AC\u09C1\u09B2\u09C7\u09A8\u09CD\u09B8","Ambulance",["\u099B"],44,5.2,5,1]};var vi="#ffffff",Fi="#c99a66",zi="#8a6345",au={cloth:["\u0995\u09BE\u09AA\u09A1\u09BC\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","Clothes rack","\u0997\u09C7\u099E\u09CD\u099C\u09BF, \u09B6\u09BE\u09B0\u09CD\u099F, \u09A5\u09CD\u09B0\u09BF \u09AA\u09BF\u09B8","T-shirts, shirts, three-piece sets"],fruit:["\u09AB\u09B2\u09C7\u09B0 \u09AD\u09CD\u09AF\u09BE\u09A8","Fruit van","\u0995\u09AE\u09B2\u09BE, \u0986\u09AA\u09C7\u09B2, \u09AA\u09C7\u09AF\u09BC\u09BE\u09B0\u09BE, \u0995\u09B2\u09BE","Oranges, apples, guavas, bananas"],shoe:["\u099C\u09C1\u09A4\u09BE \u09B8\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09C7\u09B2","Shoe stall","\u09B8\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09C7\u09B2, \u0995\u09C7\u09A1\u09B8, \u09A8\u09BE\u0997\u09B0\u09BE","Sandals, sneakers, nagra"],tea:["\u099F\u0982 \u09A6\u09CB\u0995\u09BE\u09A8","Tea stall","\u09A6\u09C1\u09A7 \u099A\u09BE, \u09B0\u0982 \u099A\u09BE, \u09AC\u09BF\u09B8\u09CD\u0995\u09C1\u099F","Milk tea, black tea, biscuits"],cover:["\u09AE\u09CB\u09AC\u09BE\u0987\u09B2\u09C7\u09B0 \u0995\u09AD\u09BE\u09B0","Phone covers","\u0995\u09AD\u09BE\u09B0, \u099A\u09BE\u09B0\u09CD\u099C\u09BE\u09B0, \u0987\u09AF\u09BC\u09BE\u09B0\u09AB\u09CB\u09A8","Covers, chargers, earphones"],jhal:["\u099D\u09BE\u09B2\u09AE\u09C1\u09A1\u09BC\u09BF","Jhalmuri","\u099D\u09BE\u09B2\u09AE\u09C1\u09A1\u09BC\u09BF, \u099A\u09BE\u09A8\u09BE\u099A\u09C1\u09B0, \u099B\u09CB\u09B2\u09BE","Spicy puffed rice, chanachur, chickpeas"],juice:["\u0986\u0996\u09C7\u09B0 \u09B0\u09B8","Sugarcane juice","\u09AC\u09B0\u09AB \u09A6\u09C7\u0993\u09AF\u09BC\u09BE \u0986\u0996\u09C7\u09B0 \u09B0\u09B8","Cold sugarcane juice"],bag:["\u09AC\u09CD\u09AF\u09BE\u0997\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","Bags","\u09AD\u09CD\u09AF\u09BE\u09A8\u09BF\u099F\u09BF \u09AC\u09CD\u09AF\u09BE\u0997, \u09B8\u09CD\u0995\u09C1\u09B2 \u09AC\u09CD\u09AF\u09BE\u0997","Handbags, school bags"],fuchka:["\u09AB\u09C1\u099A\u0995\u09BE \u099A\u099F\u09AA\u099F\u09BF","Fuchka cart","\u09AB\u09C1\u099A\u0995\u09BE, \u099A\u099F\u09AA\u099F\u09BF, \u09A6\u0987 \u09AB\u09C1\u099A\u0995\u09BE","Fuchka, chotpoti, yoghurt fuchka"],watch:["\u0998\u09A1\u09BC\u09BF \u0993 \u099A\u09B6\u09AE\u09BE","Watches and sunglasses","\u0998\u09A1\u09BC\u09BF, \u09B0\u09CB\u09A6\u099A\u09B6\u09AE\u09BE, \u09AC\u09C7\u09B2\u09CD\u099F","Watches, sunglasses, belts"],veg:["\u09B8\u09AC\u099C\u09BF\u09B0 \u09AD\u09CD\u09AF\u09BE\u09A8","Vegetable van","\u099F\u09AE\u09C7\u099F\u09CB, \u09B2\u09BE\u0989, \u09B6\u09BF\u09AE, \u09A7\u09A8\u09C7\u09AA\u09BE\u09A4\u09BE","Tomatoes, gourds, beans, coriander"],kebab:["\u0995\u09BE\u09AC\u09BE\u09AC \u0993 \u099A\u09BE\u09AA","Kebab grill","\u09B6\u09BF\u0995 \u0995\u09BE\u09AC\u09BE\u09AC, \u0997\u09B0\u09C1\u09B0 \u099A\u09BE\u09AA, \u09B2\u09C1\u099A\u09BF","Seekh kebab, beef chap, luchi"],toy:["\u0996\u09C7\u09B2\u09A8\u09BE\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","Toys and balloons","\u09AC\u09C7\u09B2\u09C1\u09A8, \u0997\u09BE\u09A1\u09BC\u09BF, \u09AA\u09C1\u09A4\u09C1\u09B2","Balloons, cars, dolls"],dab:["\u09A1\u09BE\u09AC\u09C7\u09B0 \u09AD\u09CD\u09AF\u09BE\u09A8","Green coconuts","\u0995\u099A\u09BF \u09A1\u09BE\u09AC","Fresh green coconuts"],rice:["\u09AD\u09BE\u09A4\u09C7\u09B0 \u09B9\u09CB\u099F\u09C7\u09B2","Street kitchen","\u09AD\u09BE\u09A4, \u09A1\u09BE\u09B2, \u09AD\u09B0\u09CD\u09A4\u09BE, \u09AE\u09BE\u099B","Rice, dal, bhorta, fish"],book:["\u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u09AC\u0987","Second-hand books","\u0997\u09B2\u09CD\u09AA, \u0989\u09AA\u09A8\u09CD\u09AF\u09BE\u09B8, \u0997\u09BE\u0987\u09A1, \u09AE\u09CD\u09AF\u09BE\u0997\u09BE\u099C\u09BF\u09A8","Novels, stories, guides, magazines"]},Ie=(i,t,e,n,s)=>{let r=s?-.35:0;i.cyl(t,Math.max(0,r),e,.2,.17,.75,7,"#4d5570"),i.cyl(t,.7+r,e,.24,.15,.66,7,n),i.blob(t,1.52+r,e,.155,.17,.155,"#8a5a3c",0,1),i.blob(t-.02,1.6+r,e,.165,.12,.165,"#26202a",0,1)},ls=(i,t,e,n=2.5,s=1.35)=>{i.box(t,.4,e,.06,n-.1,.06,zi),i.tint=1;let r=[t,n+.45,e];for(let o=0;o<8;o++){let a=o/8*6.2832,c=(o+1)/8*6.2832,l=[t+Math.cos(c)*s,n,e+Math.sin(c)*s],h=[t+Math.cos(a)*s,n,e+Math.sin(a)*s];i.tri(l,h,r,o%2?vi:"#fff3d6",{id:.3+o%2*.2}),i.tri(h,l,r,"#e9e4da",{id:.3+o%2*.2})}i.tint=0},Qs=(i,t=2.6,e=1.9,n=2.35)=>{for(let o of[e/2-.1,.1-e/2])for(let a of[t/2-.1,.1-t/2])i.box(o,0,a,.06,n+(o>0?-.2:.1),.06,zi);i.tint=1;let s=[[e/2+.3,n-.25],[-e/2,n+.15]],r=(o,a,c)=>[s[o][0],s[o][1]+c,a];i.quad(r(0,t/2,.05),r(0,-t/2,.05),r(1,-t/2,.05),r(1,t/2,.05),vi),i.quad(r(1,t/2,0),r(1,-t/2,0),r(0,-t/2,0),r(0,t/2,0),"#e3ded2"),i.quad(r(0,t/2,-.28),r(0,-t/2,-.28),r(0,-t/2,.05),r(0,t/2,.05),vi),i.tint=0},Yo=(i,t=.75,e=2.2,n=1,s=Fi)=>{i.box(0,t,0,n,.1,e,s);for(let r of[n/2-.08,.08-n/2])for(let o of[e/2-.1,.1-e/2])i.box(r,0,o,.08,t,.08,zi)},Ur=(i,t=Fi)=>{i.box(0,.62,0,1.15,.12,2.1,t),i.box(.56,.74,0,.05,.16,2.1,t),i.box(-.56,.74,0,.05,.16,2.1,t);for(let[e,n]of[[.62,.5],[-.62,.5]])i.cyl(e-.03,.36,n,.36,.36,.06,12,"#3a3a45",{axis:"x",capCol:"#d9d4c6"});i.cyl(-.03,.3,-.85,.3,.3,.06,12,"#3a3a45",{axis:"x",capCol:"#d9d4c6"})},Zn=(i,t,e,n,s=.13,r=.8)=>{for(let[o,a,c]of[[0,0,0],[.22,.05,0],[-.05,.22,0],[.2,.27,0],[.1,.13,.17]])i.blob(t+o-.1,r+s*.6+c,e+a-.1,s*1.12,s*1.12,s*1.12,n,0,0)},ix=i=>{let t=new Yt,e=/fruit|shoe|jhal|juice|fuchka|watch|dab/.test(i);return t.box(0,0,0,1.1,.85,2.1,{cloth:"#e58fb0",fruit:"#f29a3a",tea:"#7fb3cf",juice:"#69b08d",fuchka:"#f6cb4f",veg:"#8fbf58",kebab:"#3a3a45",dab:"#8fbf58",cover:"#2f3b68"}[i]||Fi),i!=="toy"&&i!=="veg"&&i!=="cover"&&(t.tint=1,e?t.cyl(-.3,2.4,0,1.35,.05,.5,7,vi,{cap:!1}):t.box(0,2.3,0,2,.12,2.6,vi),t.tint=0),t.box(-.85,0,.3,.36,1.7,.4,"#5b6f9a"),t};function Xc(i,t){if(t)return ix(i);let e=new Yt,n=["#ef6a5a","#5b9bc4","#f6cb4f","#69b08d","#e58fb0","#f29a56","#8f7fc0"];if(i==="cloth"){Qs(e),e.box(0,1.62,0,.05,.05,2.2,"#6b6876");for(let s=0;s<7;s++)e.box(0,.82,s*.32-.96,.42,.8,.13,n[s],{tx:.72});Yo(e,.5,2.1,.7);for(let s=0;s<4;s++)e.box(0,.6,s*.5-.75,.5,.12+s%2*.07,.4,n[(s*2+1)%7]);Ie(e,-.75,.6,"#f4f0e6")}else if(i==="fruit")Ur(e),Zn(e,.25,-.75,"#f29a3a"),Zn(e,.25,-.2,"#d8433a"),Zn(e,.25,.35,"#a9cf5e"),Zn(e,-.2,-.5,"#f6cb4f"),Zn(e,-.2,.1,"#f29a3a"),Zn(e,.1,.85,"#d8433a",.11),ls(e,-.35,0,2.6,1.45),Ie(e,-.95,.4,"#7fb3cf");else if(i==="shoe"){e.box(0,0,0,1.3,.3,2.3,vi),e.box(-.35,.3,0,.55,.3,2.3,vi);for(let s=0;s<6;s++)for(let[r,o]of[[.3,.3],[-.35,.6]])e.box(r,o,s*.37-.98,.3,.1,.1,n[(s+(o>.5?3:0))%7]),e.box(r,o,s*.37-.84,.3,.1,.1,n[(s+(o>.5?3:0))%7]);ls(e,-.5,.7,2.5,1.2),Ie(e,-1,-.3,"#ef6a5a",1)}else if(i==="tea"){Qs(e,2.4,1.9),e.box(-.1,0,0,.9,.9,2,"#7fb3cf"),e.box(-.1,.9,0,1,.07,2.1,Fi),e.cyl(0,.97,-.55,.2,.16,.32,9,"#d9dcdc"),e.cyl(0,.97,-.05,.17,.13,.28,9,"#d9dcdc");for(let s=0;s<4;s++)e.cyl(.2,.97,.25+s*.17,.05,.06,.13,6,"#d98f4a");for(let s=0;s<5;s++)e.cyl(-.38,1,.1+s*.2,.08,.08,.28,7,n[s]);Ie(e,-.8,0,"#f4f0e6"),e.box(1.5,.4,0,.34,.07,2.1,Fi);for(let s of[.9,-.9])e.box(1.5,0,s,.28,.4,.08,zi);Ie(e,1.5,.55,"#69b08d",1),Ie(e,1.5,-.45,"#ef6a5a",1)}else if(i==="cover"){Yo(e,.7,2,.8,vi),e.box(-.35,.8,0,.06,1.35,2,"#2f3b68");for(let s=0;s<3;s++)for(let r=0;r<6;r++)e.box(-.3,.92+s*.4,r*.31-.78,.04,.3,.17,n[(r+s*2)%7]);for(let s=0;s<5;s++)e.box(.15,.8,s*.38-.76,.4,.06,.24,n[(s+3)%7]);Ie(e,-.85,.5,"#f6cb4f")}else if(i==="jhal"){e.cyl(0,0,0,.3,.42,.8,9,Fi),e.cyl(0,.8,0,.62,.66,.12,14,"#f0e2c4"),e.cyl(0,.9,0,.36,.1,.35,10,"#fbeecb");for(let s=0;s<6;s++)e.cyl(Math.cos(s)*.47,.92,Math.sin(s)*.47,.08,.08,.2,7,n[s]);Ie(e,-.8,0,"#69b08d"),ls(e,-.45,-.5,2.45,1.1)}else if(i==="juice"){Ur(e,"#69b08d"),e.box(0,.74,.3,.8,.55,.8,"#ef6a5a");for(let s of[1.3,1.52])e.cyl(-.25,s,.3,.11,.11,.55,10,"#d9dcdc",{axis:"x"});e.cyl(-.45,1.42,.3,.42,.42,.05,14,"#f6cb4f",{axis:"x"});for(let s=0;s<7;s++)e.box(-.3+s%3*.1,.8+(s/3|0)*.09,-.62,.07,.07,1.2,"#b9c96a");for(let s=0;s<3;s++)e.cyl(.4,.74,-.2-s*.22,.07,.09,.2,7,"#e2ecae");ls(e,-.4,-.3,2.6,1.3),Ie(e,-1,.3,"#f29a56")}else if(i==="bag"){Qs(e);for(let s of[1.75,1.15])for(let r=0;r<5;r++)e.box(-.1,s-.42,r*.46-.92,.2,.42,.36,n[(r*2+(s>1.5?0:3))%7]),e.box(-.1,s,r*.46-.92,.04,.2,.18,zi);e.box(.2,0,0,.8,.35,2.2,vi);for(let s=0;s<4;s++)e.box(.2,.35,s*.5-.75,.5,.36,.36,n[(s+2)%7]);Ie(e,-.8,.2,"#8f7fc0")}else if(i==="fuchka"){Ur(e,"#f6cb4f"),e.box(-.05,.74,.1,.9,.62,1.3,"#dcebee"),e.blob(-.05,.98,.1,.36,.3,.55,"#eebf6e",4,1),e.box(.35,.74,-.75,.4,.18,.4,"#ef6a5a"),e.cyl(-.15,.74,-.75,.26,.3,.3,10,"#d9dcdc"),ls(e,-.1,.1,2.65,1.5),Ie(e,-1,.1,"#ef6a5a");for(let s of[.6,-.6])e.cyl(1.4,0,s,.18,.2,.42,8,n[s>0?1:0]);Ie(e,1.4,.6,"#e58fb0",1)}else if(i==="watch"){Yo(e,.8,1.7,.8,"#2f3b68"),e.quad([.4,.92,.8],[.4,.92,-.8],[-.4,1.35,-.8],[-.4,1.35,.8],"#fffdf4");for(let s=0;s<3;s++)for(let r=0;r<6;r++)e.box(.22-s*.22,.99+s*.12,r*.26-.65,.1,.06,.14,s===1?"#26202a":n[r]);Ie(e,-.8,0,"#fffdf4"),ls(e,-.5,.7,2.45,1.1)}else if(i==="veg"){Ur(e),Zn(e,.3,-.8,"#e04b3c",.12),Zn(e,.3,-.3,"#7fb04f",.13),Zn(e,-.15,-.75,"#8a5aa8",.13);for(let s=0;s<5;s++)e.cyl(-.35,.82,.05+s*.17,.08,.06,.7,7,"#a9cf5e",{axis:"x"});Zn(e,.35,.8,"#f4efe2",.12),Zn(e,-.2,.95,"#69b04f",.12),Ie(e,-1,0,"#c9a27a")}else if(i==="kebab"){Qs(e,2.6,2),e.box(.1,.5,-.5,.8,.28,1.4,"#3a3a45"),e.box(.1,.78,-.5,.66,.05,1.25,"#ff8a4a");for(let s=0;s<6;s++)e.box(.1,.87,-1.05+s*.22,.85,.07,.07,"#9a4a2c");for(let s of[-1.1,.1])e.box(.1,0,s,.7,.5,.08,"#3a3a45");e.cyl(0,0,.75,.4,.45,.55,10,"#3a3a45"),e.cyl(0,.55,.75,.5,.5,.06,14,"#5a5a66"),e.cyl(0,.6,.75,.3,.3,.05,10,"#f6cb4f"),Ie(e,-.8,0,"#fffdf4"),e.box(1.7,.68,0,.7,.06,1.8,"#dcebee"),e.box(1.7,0,0,.1,.68,.1,zi),Ie(e,2.3,.4,"#5b9bc4",1),Ie(e,2.3,-.4,"#f6cb4f",1)}else if(i==="toy"){e.box(0,0,0,1.1,.12,2,"#7fb3cf");for(let s=0;s<5;s++)e.box(.2,.12,s*.4-.8,.34,.2,.22,n[s]),e.blob(-.25,.3,s*.4-.8,.15,.18,.15,n[(s+3)%7],0,1);Ie(e,-.8,0,"#f6cb4f");for(let s=0;s<7;s++){let r=s/7*6.28;e.box(-.8+Math.cos(r)*.13,1.5,.3+Math.sin(r)*.13,.02,.9,.02,"#6b6876"),e.blob(-.8+Math.cos(r)*.36,2.55+s%3*.24,.3+Math.sin(r)*.36,.22,.27,.22,n[s],0,1)}}else if(i==="dab"){Ur(e);for(let s=0;s<14;s++)e.blob(s%3*.34-.34+(s>8?.15:0),.92+(s>8?.26:0),(s%9/3|0)*.42-.75+(s>8?.2:0),.2,.23,.2,s%4?"#8fbf58":"#a9cf5e",0,1);Ie(e,-.95,.5,"#69b08d"),ls(e,-.4,.75,2.5,1.2)}else if(i==="rice"){Qs(e,3,2.2,2.5),Yo(e,.75,2.4,.8);for(let s=0;s<4;s++)e.cyl(0,.85,s*.58-.87,.22,.26,.24,10,"#d9dcdc"),e.cyl(0,1.06,s*.58-.87,.22,.2,.05,10,["#fffdf4","#f6cb4f","#69b08d","#d9763a"][s]);Ie(e,-.8,.4,"#ef6a5a"),e.box(1.7,.7,0,.7,.06,2.2,"#f8dcc6");for(let s of[.9,-.9])e.box(1.7,0,s,.5,.7,.08,zi);e.box(2.35,.4,0,.3,.06,2.2,Fi);for(let s of[.9,-.9])e.box(2.35,0,s,.25,.4,.08,zi);Ie(e,2.35,.6,"#7fb3cf",1),Ie(e,2.35,-.4,"#fffdf4",1)}else if(i==="book"){Qs(e,3.6,1.8,2.3),e.box(0,0,0,1.2,.65,3.4,Fi);for(let s=0;s<2;s++)for(let r=0;r<9;r++)e.box(.25-s*.5,.65,r*.37-1.48,.42,.14+(r*5+s*3)%4*.09,.3,n[(r+s*2)%7]);Ie(e,-.95,.8,"#fffdf4")}return e}var On=[{id:"circle",n:1,x:-4,z:-16,r:52,az:28,el:38,d:135,h:24,t:["\u0997\u09CB\u09B2\u099A\u09A4\u09CD\u09AC\u09B0","The Circle"]},{id:"metro",n:2,x:-37,z:-148,r:26,az:58,el:25,d:205,h:27,t:["\u09AE\u09C7\u099F\u09CD\u09B0\u09CB \u09B8\u09CD\u099F\u09C7\u09B6\u09A8","Metro Station"]},{id:"stadium",n:3,x:-513,z:3,r:60,az:40,el:34,d:340,h:34,t:["\u09B6\u09C7\u09B0-\u0987-\u09AC\u09BE\u0982\u09B2\u09BE \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE","Sher-e-Bangla Stadium"]},{id:"benarasi",n:4,x:152,z:-372,r:34,az:12,el:38,d:125,h:18,t:["\u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF \u09AA\u09B2\u09CD\u09B2\u09C0","Benarasi Palli"]},{id:"shah-ali",n:5,x:42,z:28,r:12,az:-52,el:30,d:140,h:38,t:["\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE","Shah Ali Plaza"]},{id:"fire-service",n:6,x:-184,z:-28,r:30,az:26,el:34,d:150,h:25,t:["\u09AB\u09BE\u09AF\u09BC\u09BE\u09B0 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8","Fire Service"]},{id:"furniture",n:7,x:104,z:250,r:24,fx:54,fz:262,az:62,el:30,d:105,h:16,t:["\u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0 \u09AA\u09BE\u09A1\u09BC\u09BE","Furniture Row"]},{id:"abu-taleb",n:8,x:62,z:-323,r:12,az:24,el:36,d:110,h:24,t:["\u09B6\u09B9\u09C0\u09A6 \u0986\u09AC\u09C1 \u09A4\u09BE\u09B2\u09C7\u09AC \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC","Shaheed Abu Taleb High School"]},{id:"bmis",n:9,x:-2,z:272,r:9,az:24,el:40,d:112,h:20,t:["\u09AC\u09CD\u09AF\u09BE\u09AA\u099F\u09BF\u09B8\u09CD\u099F \u09AE\u09BF\u09B6\u09A8 \u09B8\u09CD\u0995\u09C1\u09B2","Baptist Mission School"]},{id:"radda",n:10,x:113,z:-64,r:12,az:18,el:34,d:95,h:22,t:["\u09B0\u09BE\u09A1\u09CD\u09A1\u09BE","RADDA"]},{id:"swimming",n:11,x:-323,z:-3,r:26,az:48,el:44,d:150,h:16,t:["\u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u09B8\u09C1\u0987\u09AE\u09BF\u0982 \u0995\u09AE\u09AA\u09CD\u09B2\u09C7\u0995\u09CD\u09B8","National Swimming Complex"]},{id:"indoor",n:12,x:-228,z:-519,r:26,az:22,el:32,d:180,h:26,t:["\u09B8\u09CB\u09B9\u09B0\u09BE\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A6\u09C0 \u0987\u09A8\u09A1\u09CB\u09B0","Suhrawardi Indoor Stadium"]},{id:"adarsha",n:13,x:214,z:48,r:34,fx:215,fz:62,az:16,el:38,d:135,h:20,t:["\u0986\u09A6\u09B0\u09CD\u09B6 \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC","Adarsha High School"]}],$o=(i,t,e,n=11)=>{i.cyl(t,0,e,.09,.06,n,6,"#8d877f");for(let s of[0,1]){let r=[t+.1,n-2.1,e],o=[t+3.4,n-2.1,e+.5],a=[t+3.4,n-.1,e+.5],c=[t+.1,n-.1,e];s?i.quad(r,o,a,c,"#11684a"):i.quad(o,r,c,a,"#11684a");for(let l of[.03,-.03]){let h=[];for(let u=0;u<10;u++){let f=u/10*6.283*(l>0?1:-1);h.push([t+1.6+Math.cos(f)*.66,n-1.1+Math.sin(f)*.66,e+.23+l+Math.cos(f)*.1])}for(let u=1;u<9;u++)i.tri(h[0],h[u],h[u+1],"#d6322f",{id:.5})}}},Nr=(i,t,e,n,s,r,o)=>{let a=dn(t,e/2),c=dn(t,-e/2),l=Math.random(),h=Math.random(),u=Math.random();for(let f=0;f<t.length-1;f++){let p=a[f],y=c[f],_=a[f+1],m=c[f+1];i.quad([p[0],s,p[1]],[y[0],s,y[1]],[m[0],s,m[1]],[_[0],s,_[1]],r,{id:l}),i.quad([y[0],n,y[1]],[m[0],n,m[1]],[m[0],s,m[1]],[y[0],s,y[1]],o||r,{id:h}),i.quad([_[0],n,_[1]],[p[0],n,p[1]],[p[0],s,p[1]],[_[0],s,_[1]],o||r,{id:h}),i.quad([y[0],n,y[1]],[p[0],n,p[1]],[_[0],n,_[1]],[m[0],n,m[1]],o||r,{id:u})}},cu=(i,t,e,n)=>{let s=Math.cos(n),r=Math.sin(n),o=0;for(let a=0;a<i.length;a++){let[c,l]=i[a],[h,u]=i[(a+1)%i.length],f=h-c,p=u-l,y=s*p-r*f;if(Math.abs(y)<1e-9)continue;let _=((c-t)*p-(l-e)*f)/y,m=((c-t)*r-(l-e)*s)/y;_>0&&m>=0&&m<=1&&(o=Math.max(o,_))}return o},hs=12.1,me=[4.6,16.2];function lu(i,t,e){i.at(9999,0);let n=t.metro;Nr(i,n,9.6,10.4,11.9,"#f4f2ea","#e4e1d6");for(let x of[4.7,-4.7])Nr(i,dn(n,x),.3,11.9,13,"#fbfaf4","#efece2");for(let x of[2.1+.72,2.1-.72,-2.1+.72,-2.1-.72])Nr(i,dn(n,x),.16,11.9,12.1,"#77757f");let s=0;for(let x=0;x<n.length-1;x++){let[g,v]=n[x],[b,E]=n[x+1],C=Math.hypot(b-g,E-v),G=Math.atan2(-(E-v),b-g);for(;s<C;){let M=s/C,A=g+(b-g)*M,P=v+(E-v)*M;if(P>-565&&P<495&&!(P>-232&&P<-62)&&(i.cyl(A,0,P,1.15,1.05,8.2,12,"#ece8dc"),i.xf(A,0,P,G),i.box(0,8.2,0,2.6,2.2,3,"#ece8dc",{tz:2.7,r:0}),i.M=null),i.xf(A,0,P,G),!(P>-240&&P<-54)&&P>-565&&P<495){for(let Q of[4.55,-4.55])i.box(0,11.9,Q,.22,6.6,.22,"#8f9aa1");i.box(0,18.3,0,.2,.22,9.3,"#8f9aa1")}i.M=null,s+=29}s-=C}let r=[-58.7,-233],o=[-16,-62],a=Math.hypot(o[0]-r[0],o[1]-r[1]),c=Math.atan2(-(o[1]-r[1]),o[0]-r[0]),l=(r[0]+o[0])/2,h=(r[1]+o[1])/2;i.at(l,h).xf(l,0,h,c);let u=a/2-2,f="#f7f5ee";for(let x=-u+6;x<=u-5;x+=13.4){for(let g of[9.4,-9.4])i.cyl(x,0,g,.8,.8,6.6,10,"#e6e2d6");i.box(x,5.8,0,1.4,1,23,"#e6e2d6")}i.box(0,6.7,0,u*2-6,.7,25,f,{top:"#eef0ee"});let p=u-27.6;for(let x of[1,-1]){for(let[g,v]of[[-u+4,-p-1.7],[-p+1.7,p-1.7],[p+1.7,u-4]])i.box((g+v)/2,7.4,x*12.1,v-g,1.05,.3,"#1f8a55"),i.box((g+v)/2,8.45,x*12.1,v-g,.1,.4,"#dfe6e2");for(let g=-u+4;g<=u-3.9;g+=(u*2-8)/26)i.box(g,7.4,x*12.1,.16,3.4,.2,"#dfe6e2");i.box(0,10.7,x*11.9,u*2-6,.8,1,f)}for(let x of[1,-1])i.box(x*(u-4),7.4,0,.4,3.3,24,f);for(let x of[1,-1]){let g="#ece8dc",v="#f3f1ea",b=.2+x*.03,E=(G,M,A,P)=>i.box((G+M)/2,11.5,x*(A+P)/2,M-G,1.4,P-A,g,{top:v,topId:b}),C=u-4;E(-C,C,4.4,7.2),E(-C,C,9.2,12),E(-C,-me[1],7.2,9.2),E(-me[0],me[0],7.2,9.2),E(me[1],C,7.2,9.2),i.box(0,12.905,x*5.5,u*2-10,.03,.45,"#f6cb4f"),i.box(0,12.9,x*11.9,u*2-8,1.3,.16,"#dcebee")}for(let x=-u+8;x<=u-7;x+=13.4)for(let g of[1,-1])i.box(x,12.9,g*10.6,.35,4.4,.35,"#7d8891");let y=9,_=x=>{let g=x/y*2-1;return[g*13.6,17.2+4.4*Math.cos(g*1.45)]},m=u-5;for(let x=0;x<y;x++){let[g,v]=_(x),[b,E]=_(x+1),C=x%2?"#f3f7f5":"#ffffff";x!==4&&(i.quad([-m,E,b],[-m,v,g],[m,v,g],[m,E,b],C,{id:.3+x*.01}),i.quad([-m,v,g],[-m,E,b],[m,E,b],[m,v,g],"#dfe6e2",{id:.7}))}for(let x=-m;x<=m+.1;x+=m/6)for(let g=0;g<y;g++){let[v,b]=_(g),[E,C]=_(g+1);i.quad([x-.15,C+.12,E],[x-.15,b+.12,v],[x+.15,b+.12,v],[x+.15,C+.12,E],"#1f8a55",{id:.55})}for(let[x,g,v]of[[u-26,15,1],[-u+26,15,-1],[u-26,-15,1],[-u+26,-15,-1]]){for(let b=0;b<12;b++)i.box(x+v*b*1.05,7.4-(b+1)*.617,g,1.1,.617,3,"#ece8dc",{top:"#efe9da"});for(let b of[1.6,-1.6]){let G=[x-v*.5,7.4,g+b],M=[x+v*12,.6,g+b],A=[x+v*12,.6+1,g+b],P=[x-v*.5,7.4+1,g+b];i.quad(G,M,A,P,"#c3d4dc",{id:.4}),i.quad(M,G,P,A,"#c3d4dc",{id:.4})}i.box(x+v*5.4,6.2,g,14,.16,3.8,"#1f8a55",{r:0});for(let b of[.6,11])for(let E of[1.6,-1.6])i.box(x+v*b,b>5?.2:6.7,g+E,.14,b>5?6:-.4,.14,"#7d8891")}i.M=null;let d=(x,g)=>[l+x*Math.cos(c)+g*Math.sin(c),h-x*Math.sin(c)+g*Math.cos(c)];for(let[x,g]of[[0,1],[0,-1],[48,1],[-48,-1]]){let v=d(x,g*12.35);e({t:"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6",e:"Mirpur 10",x:v[0],y:9,z:v[1],w:17,h:2.6,r:c+(g<0?Math.PI:0),bg:"#f7f5ec",fg:"#17614a",ctr:[l,h]})}return{cx:l,cz:h,r:c,L:a}}function hu(i,t,e,n){let s=t.sp,r=t.ar,o=h=>{let u=On.find(f=>f.id===h);return i.at(u.fx??u.x,u.fz??u.z),u};o("circle");let a=[];for(let h=0;h<28;h++){let u=h/28*6.2832;a.push([-4+Math.cos(u)*9.6,-16+Math.sin(u)*9.6])}i.prism(a,0,.45,"#e9e2cf",{top:"#a9c58c"}),i.disc(-4,.47,-16,6.4,24,"#c2d6a0"),i.disc(-4,.49,-16,3.4,20,"#dcb98e");for(let h=0;h<14;h++){let u=h/14*6.2832;i.blob(-4+Math.cos(u)*7.9,.9,-16+Math.sin(u)*7.9,.8,.7,.8,h%3?"#7fae6a":"#e07a8c",h,0)}i.box(8.5,0,-40,2.4,2.6,2.4,"#e9ecee",{r:.5}),i.box(8.5,2.6,-40,3,.3,3,"#3f6f9c",{r:.5});let c="#c7ccd0",l="#e6e2d6";for(let h of[[[-22,-25],[17,-4]],[[7,-37],[-15,3]]]){Nr(i,h,3.4,5.6,6.1,l,c);for(let _ of[1.7,-1.7])Nr(i,dn(h,_),.12,6.1,7.3,"#b7473f","#cf5a4f");let[u,f]=h[0],[p,y]=h[1];for(let _ of[.03,.24,.76,.97]){let m=u+(p-u)*_,d=f+(y-f)*_;i.cyl(m,0,d,.38,.38,5.6,8,c)}}for(let[h,u,f,p]of[[17,-4,20.5,12],[-15,3,-27,7],[-22,-25,-34,-22],[7,-37,18,-39.5],[7,-37,3,-52]]){let y=Math.hypot(f-h,p-u),_=Math.atan2(-(p-u),f-h),m=Math.round(y/.9);for(let d=0;d<m;d++){let x=(d+.5)/m;i.box(h+(f-h)*x,5.7*(1-x),u+(p-u)*x,.95,.4,2.4,l,{r:_})}}o("stadium");{let y=v=>v/72*6.2832,_=[],m=[];for(let v=0;v<=72;v++)_.push(cu(r.pitch,-513,2,y(v))*1.03+2),m.push(Math.max(_[v]+16,cu(r.stadium,-513,2,y(v))));let d=(v,b,E)=>[-513+Math.cos(y(v))*b,E,2+Math.sin(y(v))*b],x=[];for(let v=0;v<72;v++){let b=d(v,_[v]-.5,0);x.push([b[0],b[2]])}i.flat(x,.3,"#a5c97f");for(let v=9;v>0;v--){let b=[];for(let E=0;E<72;E++){let C=d(E,(_[E]-7)*v/9.5,0);b.push([C[0],C[2]])}i.flat(b,.3+(10-v)*.02,v%2?"#9cc275":"#b1d28c",null,.5+v%2*.004)}let g=[];for(let v=0;v<=72;v++){let b=d(v,_[v]-7,0);g.push([b[0],b[2]])}i.ribbon(g,.7,.56,"#fffdf4"),i.box(-511,.55,2,3.2,.06,22,"#e2cda0",{r:.42});for(let v of[1,-1])i.box(-511+v*9.2*Math.sin(.42),.6,2+v*9.2*Math.cos(.42),.5,.8,.12,"#7b5b45",{r:.42});for(let v=0;v<72;v++){let b=Math.floor(v/4),E=v%12===5,G=E?"#f8f4e8":["#c8504a","#2f7d5b","#e0a93f","#4b7ba6"][b%4];for(let P=0;P<7;P++){let Q=P/7,bt=(P+1)/7,O=1.6+Q*Q*13,$=1.6+bt*bt*13,D=_[v]+(m[v]-_[v])*Q,H=_[v]+(m[v]-_[v])*bt,X=_[v+1]+(m[v+1]-_[v+1])*Q,K=_[v+1]+(m[v+1]-_[v+1])*bt,ct=6,rt=[[v*ct,0,1,6],[v*ct+ct,0,1,6],[v*ct+ct,4,1,6],[v*ct,4,1,6]];i.quad(d(v,D,O),d(v+1,X,O),d(v+1,K,$),d(v,H,$),G,{w:rt,id:.12+b%7*.1+(E?.05:0)+(P>3?.03:0)})}let M=14.6;i.quad(d(v,m[v],0),d(v+1,m[v+1],0).map((P,Q)=>P),d(v+1,m[v+1],M+1.4),d(v,m[v],M+1.4),"#f8f4e8",{n:[Math.cos(y(v)),0,Math.sin(y(v))],id:.33});let A=i.x.length;for(let P=A-6;P<A;P+=3){let Q=i.x[P+1];i.x[P+1]=i.x[P+2],i.x[P+2]=Q}if(i.quad(d(v,_[v],0),d(v+1,_[v+1],0),d(v+1,_[v+1],1.7),d(v,_[v],1.7),v%2?"#f4efe0":"#3f6f9c",{id:.44}),v%2===0){let P=d(v,m[v]+.2,0);i.box(P[0],0,P[2],1.2,15.4,.8,"#cfc9ba",{r:-y(v)})}if(v>24&&v<47||v<9||v>64){let P=_[v]+(m[v]-_[v])*.28,Q=_[v+1]+(m[v+1]-_[v+1])*.28,bt=20.5,O=18.2;if(i.quad(d(v+1,Q,bt),d(v,P,bt),d(v,m[v]+1.5,O),d(v+1,m[v+1]+1.5,O),"#ffffff",{id:.81+v%2*.004}),i.quad(d(v,P,bt-.2),d(v+1,Q,bt-.2),d(v+1,m[v+1]+1.5,O-.2),d(v,m[v]+1.5,O-.2),"#f3f1e8",{id:.81+v%2*.004}),v%3===0){let $=d(v,m[v]-1.5,0);i.box($[0],13,$[2],.4,6,.4,"#7d8891")}}}for(let v=0;v<6;v++){let b=.5+v/6*6.2832,E=Math.round(b/6.2832*72)%72,C=m[E]+4,G=-513+Math.cos(b)*C,M=2+Math.sin(b)*C,A=-b;i.xf(G,0,M,A);for(let[P,Q]of[[.9,.9],[.9,-.9],[-.9,.9],[-.9,-.9]])i.box(P,0,Q,.3,40,.3,"#7d8891",{tx:1,tz:1});for(let P=4;P<40;P+=4.5)i.box(0,P,0,2.1,.22,2.1,"#7d8891");i.box(-.8,39.5,0,.8,7,9.5,"#5b6470",{back:"#fff6cf"});for(let P=0;P<4;P++)for(let Q=-2;Q<=2;Q++)i.box(-1.3,40.2+P*1.6,Q*1.8,.3,1.1,1.3,"#fffbe6",{win:5});i.M=null,n.flood.push([G,43,M])}e({t:"\u09B6\u09C7\u09B0-\u0987-\u09AC\u09BE\u0982\u09B2\u09BE \u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u0995\u09CD\u09B0\u09BF\u0995\u09C7\u099F \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE",x:-409,y:11.5,z:66,w:34,h:4,r:1.02,bg:"#17614a",fg:"#fff8dc",ctr:[-513,3],single:1}),$o(i,-404,86,13)}o("benarasi");{let h=Math.atan2(92,-22);i.xf(163.5,0,-318,h);for(let m of[5.4,-5.4])i.box(0,0,m,1.5,6.4,1.5,"#b5324a"),i.box(0,6.4,m,1.9,.5,1.9,"#e9b23c"),i.blob(0,7.6,m,.7,.9,.7,"#e9b23c",1,1);i.box(0,5.2,0,1.1,2,10.8,"#7d2742"),i.box(0,7.2,0,1.2,.3,11.2,"#e9b23c"),i.M=null;let u=Math.hypot(22,92),f=-22/u,p=-92/u;for(let m of[1,-1])e({t:"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF \u09AA\u09B2\u09CD\u09B2\u09C0",x:163.5-f*.62*m,y:6.2,z:-318-p*.62*m,w:9.6,h:1.7,r:h+(m>0?-Math.PI/2:Math.PI/2),bg:"#7d2742",fg:"#ffe08a",ctr:[152,-372]});let y=["#c5283d","#d9478a","#7b2d8b","#1f7a6b","#e08a1e","#2f5fa8","#b01e55","#0f8a5f","#e5b92f"],_=0;for(let m=12;m<96;m+=9){let d=161-22*m/95,x=-328-92*m/95,g=-p,v=f;for(let b=-2;b<=2;b++){let E=d+g*b*1.75,C=x+v*b*1.75,G=.72,M=6.4-Math.abs(b)*.12,A=M-2.3-_*7%5*.16,P=y[_++%9],Q=[E-g*G,A,C-v*G],bt=[E+g*G,A,C+v*G],O=[E+g*G,M,C+v*G],$=[E-g*G,M,C-v*G];i.quad(Q,bt,O,$,P),i.quad(bt,Q,$,O,P);let D=H=>[H[0],H[1]===A?A+.35:H[1],H[2]];for(let H of[.03,-.03]){let X=K=>[K[0]+f*H,K[1],K[2]+p*H];H>0?i.quad(X(Q),X(bt),X(D(bt)),X(D(Q)),"#f2cf6a"):i.quad(X(bt),X(Q),X(D(Q)),X(D(bt)),"#f2cf6a")}}i.box(d,6.45,x,.06,.06,9.4,"#6b6876",{r:Math.atan2(-v,g)+Math.PI/2})}i.xf(176,0,-352,.25);for(let[m,d]of[[-3,2.2],[3,2.2],[-3,-2.2],[3,-2.2]])i.box(m,0,d,.2,3.4,.2,"#7b5b45");i.quad([-3.6,3.1,2.9],[3.6,3.1,2.9],[3.6,4.3,0],[-3.6,4.3,0],"#a9b6bd",{w:[[0,0,1,3],[7,0,1,3],[7,3,1,3],[0,3,1,3]]}),i.quad([3.6,3.1,-2.9],[-3.6,3.1,-2.9],[-3.6,4.3,0],[3.6,4.3,0],"#a9b6bd",{w:[[0,0,1,3],[7,0,1,3],[7,3,1,3],[0,3,1,3]]}),i.box(0,.5,0,4,.08,1.4,"#c5283d"),i.box(1.2,.58,0,1.4,.03,1.4,"#f2cf6a");for(let m of[-2,0,2])i.box(m,0,.8,.14,2,.14,"#7b5b45"),i.box(m,0,-.8,.14,2,.14,"#7b5b45"),i.box(m,2,0,.14,.14,1.8,"#7b5b45");i.box(-2.7,.3,0,.5,.7,.5,"#4a6d8c"),i.blob(-2.7,1.25,0,.16,.18,.15,"#8a5a3c",1,0),i.M=null}o("shah-ali"),i.prism(s.shahali,0,30,"#e8cfae",{win:2,seed:12,top:"#fbf8f0"});{let h=s.shahali,u=Oi(h),f=p=>h.map(([y,_])=>[u[0]+(y-u[0])*p,u[1]+(_-u[1])*p]);for(let p of[4.2,11,20])i.prism(f(1.015),p,p+.7,"#b5473f",{top:"#b5473f"});i.prism(f(1.01),30,31.2,"#b5473f",{top:null}),i.box(42,30,22,9,4,8,"#dcd3c0",{r:.23,win:1}),i.box(52,30,40,6,3,6,"#dcd3c0",{r:.23}),e({t:"\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE",e:"Shah Ali Plaza",x:27.7,y:27,z:16.1,w:19,h:4.4,r:Math.atan2(6.5,21)+Math.PI,bg:"#7d2027",fg:"#ffe9b8",ctr:[42,28]}),e({t:"\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE",x:22.6,y:24.5,z:40.4,w:26,h:4.6,r:Math.atan2(-40.5,10),bg:"#7d2027",fg:"#ffe9b8",ctr:[42,28]}),e({t:"\u09B6\u09AA\u09BF\u0982 \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0",x:22.4,y:13.6,z:40.5,w:30,h:2.6,r:Math.atan2(-40.5,10),bg:"#1f5f8a",fg:"#ffffff",ctr:[42,28]})}o("fire-service"),i.prism(s.fire,0,17,"#e9d9c3",{win:1,seed:40,top:"#fbf8f0"}),i.box(-186,0,14.5,26,6,7,"#e9e2d3",{r:.21});for(let h=-2;h<=2;h++){let u=-186+Math.cos(.21)*h*5+Math.sin(.21)*3.6,f=14.5-Math.sin(.21)*h*5+Math.cos(.21)*3.6;i.box(u,0,f,4,4.4,.2,h===0||h===1?"#4a4452":"#c4362f",{r:.21})}i.box(-207,0,-30,5,24,5,"#d9c9ae",{win:1,seed:9}),i.box(-207,24,-30,6.2,.8,6.2,"#c4362f");for(let h=3;h<24;h+=3.4)i.box(-203.9,h,-30,1.2,.2,4,"#c4362f");e({t:"\u09AB\u09BE\u09AF\u09BC\u09BE\u09B0 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8 \u0993 \u09B8\u09BF\u09AD\u09BF\u09B2 \u09A1\u09BF\u09AB\u09C7\u09A8\u09CD\u09B8",x:-185.2,y:5.35,z:18.1,w:22,h:1.7,r:.21,bg:"#c4362f",fg:"#fff8dc",ctr:[-184,-28]});for(let[h,u,f]of[[-229,0,1.4],[-196,-28,.2]]){i.xf(h,.15,u,f),i.box(2.7,.5,0,1.7,2,2.2,"#d8362e"),i.box(3.4,1.3,0,.5,.8,2,"#9fb6c4"),i.box(-.9,.5,0,5.2,2,2.2,"#d8362e"),i.box(-.9,1.1,0,5.24,.22,2.24,"#fff8dc"),i.box(-.3,2.6,.3,6,.22,.8,"#d9d9d2"),i.box(2.8,2.5,0,.5,.25,1.2,"#3f6fc0");for(let p of[2.6,-2])for(let y of[1,-1])i.cyl(p,.5,y*1-.14,.5,.5,.28,10,"#2b2a33",{axis:"z",capCol:"#8d8c94"});i.M=null}{let h=o("furniture"),u=[[84,201],[90,215],[142,329]],f=_=>{let m=u[0],d=u[1],x=Math.hypot(6,14);_>x&&(_-=x,m=u[1],d=u[2],x=Math.hypot(52,114));let g=_/x,v=(d[0]-m[0])/x,b=(d[1]-m[1])/x;return[m[0]+(d[0]-m[0])*g+b*7.7,m[1]+(d[1]-m[1])*g-v*7.7,Math.atan2(-b,v)]},p=["#9c6238","#7a4a2b","#b98350","#6d3f2c"],y=["#c44a4f","#3f7f8f","#d9a441","#6b5b95"];for(let _=0;_<17;_++){let[m,d,x]=f(8+_*7);i.xf(m,.15,d,x);let g=p[_%4],v=y[_*3%4];switch(_%5){case 0:i.box(0,.1,0,2.6,.5,1.1,v),i.box(0,.1,.5,2.6,1.15,.3,v),i.box(1.35,.1,0,.3,.8,1.2,v),i.box(-1.35,.1,0,.3,.8,1.2,v);break;case 1:i.box(0,0,0,2.2,.5,1.9,g,{top:"#f4ead0"}),i.box(-1.1,0,0,.14,1.6,2,g),i.box(1.1,0,0,.14,.8,2,g),i.box(-.75,.5,.45,.5,.18,.7,"#fffdf4"),i.box(-.75,.5,-.45,.5,.18,.7,"#fffdf4");break;case 2:i.box(0,0,.2,1.8,2.5,.7,g),i.box(-.44,.2,-.17,.8,2.1,.06,"#d9b68c"),i.box(.44,.2,-.17,.8,2.1,.06,"#d9b68c");break;case 3:for(let b=0;b<4;b++)i.box(b*.5-.8,0,b*.12,1,2.3,.09,p[b],{r:.15});break;default:i.box(0,.75,0,2,.1,1.1,g);for(let[b,E]of[[.8,.4],[.8,-.4],[-.8,.4],[-.8,-.4]])i.box(b,0,E,.1,.75,.1,g);for(let b of[1,-1])for(let E of[-.5,.5])i.box(E,.3,b*.95,.45,.1,.45,g),i.box(E,.3,b*1.17,.45,.8,.07,g)}i.M=null}}o("abu-taleb"),i.prism(s.abutaleb,0,15.6,"#f1d9a4",{win:1,seed:21,top:"#fbf8f0"}),i.prism(s.abutaleb2,0,12.4,"#e7c98f",{win:1,seed:22,top:"#fbf8f0"}),$o(i,58,-298,11),e({t:"\u09B6\u09B9\u09C0\u09A6 \u0986\u09AC\u09C1 \u09A4\u09BE\u09B2\u09C7\u09AC \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC",x:68,y:11.6,z:-310.4,w:24,h:2.4,r:.252,bg:"#fff8dc",fg:"#7d2027",ctr:[62,-323]}),o("bmis"),i.court(s.bmis,.5,9.3,"#cfe0d2",{win:1,seed:25,top:"#fbf8f0"}),i.blob(-6,2.6,270,1.8,1.6,1.8,"#86b06c",2,1),i.box(-6,0,270,.3,1.6,.3,"#7b6152"),i.blob(3,2.4,273,1.5,1.4,1.5,"#9cc07a",4,1),i.box(3,0,273,.3,1.4,.3,"#7b6152"),$o(i,26,262,10),e({t:"\u09AC\u09CD\u09AF\u09BE\u09AA\u099F\u09BF\u09B8\u09CD\u099F \u09AE\u09BF\u09B6\u09A8 \u0987\u09A8\u09CD\u099F\u09BF\u0997\u09CD\u09B0\u09C7\u099F\u09C7\u09A1 \u09B8\u09CD\u0995\u09C1\u09B2",x:2.6,y:7.6,z:284.9,w:24,h:2,r:.39,bg:"#2f5f8a",fg:"#ffffff",ctr:[-2,272]}),i.at(-149,190),i.prism(s.church,0,7.5,"#f3ece0",{win:1,seed:30,top:"#d9d2c2"}),i.xf(-151,7.5,181,.27),i.quad([-20,0,7],[20,0,7],[20,5,0],[-20,5,0],"#b5594a"),i.quad([20,0,-7],[-20,0,-7],[-20,5,0],[20,5,0],"#b5594a"),i.tri([20,0,7],[20,0,-7],[20,5,0],"#f3ece0"),i.tri([-20,0,-7],[-20,0,7],[-20,5,0],"#f3ece0"),i.M=null,i.box(-131,0,178,4.4,15,4.4,"#f3ece0",{r:.27}),i.box(-131,15,178,4.8,4,4.8,"#b5594a",{r:.27,tx:.02,tz:.02}),i.box(-131,18.6,178,.3,3,.3,"#6b6876"),i.box(-131,20.2,178,1.7,.3,.3,"#6b6876",{r:.27}),o("radda"),i.prism([[101,-74],[101,-52],[125,-48.5],[125.5,-58],[122.5,-78]],0,12.4,"#dbe8ea",{win:1,seed:50,top:"#fbf8f0"}),i.box(113,12.4,-64,7,3,6,"#dbe8ea"),i.box(113,0,-48.2,7,3.6,3,"#f7f5ee");for(let h of[0])i.box(120.2,9.2,-48.9,3.6,1.1,.3,"#1f8a55",{r:-.14}),i.box(120.2,7.95,-48.9,1.1,3.6,.3,"#1f8a55",{r:-.14});e({t:"\u09B0\u09BE\u09A1\u09CD\u09A1\u09BE \u098F\u09AE\u09B8\u09BF\u098F\u0987\u099A-\u098F\u09AB\u09AA\u09BF \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0",x:109.5,y:8.8,z:-50.4,w:14,h:2.2,r:-.144,bg:"#ffffff",fg:"#17614a",ctr:[113,-64]}),o("swimming");for(let h of["stand1","stand2"])if(s[h]){let u=s[h];i.prism(u,0,6.2,"#dfe6e6",{top:"#c9d6d8"});let f=[-323,-4];for(let p=1;p<4;p++)i.prism(u.map(([y,_])=>{let m=y-f[0],d=_-f[1],x=Math.hypot(m,d);return[y-m/x*-p*0,_]}).map(([y,_])=>[y,_]),6.2,6.21,"#c9d6d8",{top:null})}i.flat(r.swim,.22,"#e6ded0"),t.areas.filter(h=>h[0]==="pool").forEach(([,h],u)=>{let f=Oi(h);if(!(Math.hypot(f[0]+323,f[1])>70)&&(i.flat(h,.34,"#8fd0dc",[0,0,1,4]),i.ribbon([...h,h[0]],1.2,.4,"#f7f5ec"),f[2]>900)){let[p,y,_,m]=h;for(let d=1;d<8;d++){let x=d/8,g=(E,C)=>[E[0]+(C[0]-E[0])*x,E[1]+(C[1]-E[1])*x],v=g(p,y),b=g(m,_);i.ribbon([v,b],.28,.42,d%2?"#d8574e":"#f7f5ec")}}}),i.box(-303,0,8,2.4,10,2.4,"#f8f4e8",{r:.5});for(let h of[3,5,7.5,10])i.box(-306,h,9.6,6,.25,2,"#4b7ba6",{r:.5});e({t:"\u09B8\u09C8\u09AF\u09BC\u09A6 \u09A8\u099C\u09B0\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE \u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u09B8\u09C1\u0987\u09AE\u09BF\u0982 \u0995\u09AE\u09AA\u09CD\u09B2\u09C7\u0995\u09CD\u09B8",x:-305,y:4.2,z:37.6,w:26,h:2.4,r:-.05,bg:"#1f5f8a",fg:"#ffffff",ctr:[-323,-3]}),o("indoor");{let[h,u,f,p]=s.indoor;i.prism(s.indoor,0,11,"#f8f1e0",{win:0,top:"#fbf8f0"});let y=10,_=(d,x,g)=>[d[0]+(x[0]-d[0])*g,d[1]+(x[1]-d[1])*g],m=d=>11+9.5*Math.sin(Math.PI*d)**.8;for(let d=0;d<y;d++){let x=d/y,g=(d+1)/y,v=_(h,u,x),b=_(h,u,g),E=_(p,f,g),C=_(p,f,x);i.quad([C[0],m(x),C[1]],[E[0],m(g),E[1]],[b[0],m(g),b[1]],[v[0],m(x),v[1]],d%2?"#7fa7b5":"#92b7c2",{id:.2+d*.055,w:[[0,x*70,1,3],[0,g*70,1,3],[80,g*70,1,3],[80,x*70,1,3]]}),i.quad([C[0],11,C[1]],[E[0],11,E[1]],[E[0],m(g),E[1]],[C[0],m(x),C[1]],"#f3ece0",{id:.77}),i.quad([b[0],11,b[1]],[v[0],11,v[1]],[v[0],m(x),v[1]],[b[0],m(g),b[1]],"#f3ece0",{id:.78})}for(let[d,x]of[[p,f],[h,u]])for(let g=0;g<=8;g++){let v=_(d,x,g/8);i.box(v[0],0,v[1],1.3,11.6,1.3,"#b5594a",{r:.23})}i.box(-219,0,-474,22,5,9,"#efe8d8",{r:.23,win:2}),e({t:"\u09B6\u09B9\u09C0\u09A6 \u09B8\u09CB\u09B9\u09B0\u09BE\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A6\u09C0 \u0987\u09A8\u09A1\u09CB\u09B0 \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE",x:-217.6,y:9,z:-479.2,w:34,h:2.8,r:.228,bg:"#17614a",fg:"#fff8dc",ctr:[-228,-519]})}o("adarsha"),i.prism([[177,39],[176,18],[251.5,15],[252,29.5],[190,32],[190.5,38]],0,13.3,"#f8dcc6",{win:1,seed:33,top:"#fdfbf5"}),i.prism([[202.5,112],[232.5,113],[232,123],[202.5,122]],0,7.1,"#e9efd2",{win:1,seed:34,top:"#fdfbf5"});for(let h of[3.4,6.5,9.6])i.box(221,h,31.2,60,.22,1.5,"#fffdf4",{r:.024});for(let h=0;h<13;h++)i.box(191.6+h*4.9,0,32.7-h*.118,.3,9.8,.3,"#fffdf4");$o(i,220,42,12),i.disc(221,.3,42,2.4,16,"#f8dcc6");for(let h=0;h<5;h++)for(let u=0;u<9;u++){let f=208+u*2.6,p=50+h*2.2;i.cyl(f,.2,p,.3,.26,.8,7,"#33405f",{cap:!1}),i.cyl(f,1,p,.3,.17,.75,7,"#ffffff"),i.blob(f,1.95,p,.22,.22,.22,h%2?"#8a5a3c":"#26202a",0,1)}for(let h of[70,102]){for(let u of[217.5,224.5])i.box(u,.2,h,.16,2.4,.16,"#ffffff");i.box(221,2.5,h,7.2,.16,.16,"#ffffff")}e({t:"\u0986\u09A6\u09B0\u09CD\u09B6 \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC",e:"Adarsha High School",x:222,y:11.9,z:31,w:22,h:2.5,r:.035,bg:"#1c7a5c",fg:"#fff8dc",ctr:[215,62]}),e({t:"\u0986\u09A6\u09B0\u09CD\u09B6 \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC",x:214,y:5.6,z:3,w:11,h:1.7,r:Math.PI,bg:"#1c7a5c",fg:"#fff8dc",ctr:[215,62]})}var sx=[-640,-570,500,500],Zo='"Hind Siliguri",sans-serif';var rx=(i,t,e,n)=>{let s=n[0]-e[0],r=n[1]-e[1],o=s*s+r*r,a=o?Math.max(0,Math.min(1,((i-e[0])*s+(t-e[1])*r)/o)):0;return[Math.hypot(i-e[0]-a*s,t-e[1]-a*r),a]};function Fn(i,t,e,n={}){let s=new Ni(i,An({defs:{INST:1,...n.defs||{}}}),t),r=new Float32Array(t*3).fill(1),o=new Float32Array(t),a=new Float32Array(t);for(let c=0;c<t;c++)o[c]=Math.random();if(i.setAttribute("iCol",new si(r,3)),i.setAttribute("iPh",new si(o,1)),n.defs&&n.defs.SWING){let c=new si(a,1);c.setUsage(ns),i.setAttribute("iMv",c)}return s.frustumCulled=!1,s.receiveShadow=!0,s.castShadow=!!n.cast,n.cast&&(s.customDepthMaterial=Dc({defs:{INST:1,...n.defs||{}}})),n.dyn&&s.instanceMatrix.setUsage(ns),e.add(s),s}var qc=[];function Jo(i,t,e,n){let s=t.build(1),r=new Ni(s,i.material,i.count);for(let o of["iCol","iPh","iMv"])i.geometry.attributes[o]&&s.setAttribute(o,i.geometry.attributes[o]);return r.instanceMatrix=i.instanceMatrix,r.frustumCulled=!1,r.receiveShadow=i.receiveShadow,r.castShadow=i.castShadow,r.customDepthMaterial=i.customDepthMaterial,r.visible=!1,i.parent.add(r),qc.push([i,r,e,n]),r}var uu=new be,fu=new En,ox=new B(0,1,0),ax=new B,cx=new B,sn=(i,t,e,n,s,r,o=1,a)=>{fu.setFromAxisAngle(ox,r),uu.compose(ax.set(e,n,s),fu,cx.set(o,a||o,o)),i.setMatrixAt(t,uu)};function du(i,t,e){let n=Lr(1010),s=os(t.nodes),r=t.names,o={nodes:s,names:r,anim:[]},a={flood:[],lamp:[]},c=o.edges=t.edges.map(S=>({a:S[0],b:S[1],ty:S[2],w:S[3],ow:S[4],n:S[5],jn:S[6],big:S[7],P:[S[0],...S.slice(8),S[1]].map(z=>s[z])})),l=new Yt,[h,u,f,p]=sx,y=27,_=(S,z,k)=>l.quad([S[0],-y,S[1]],[z[0],-y,z[1]],[z[0],0,z[1]],[S[0],0,S[1]],"#f0dfbd",{w:[[0,-y,1,7],[k,-y,1,7],[k,0,1,7],[0,0,1,7]]});_([h,p],[f,p],f-h),_([f,p],[f,u],p-u),_([f,u],[h,u],f-h),_([h,u],[h,p],p-u),l.quad([h,0,p],[f,0,p],[f,0,u],[h,0,u],"#fbf8ea",{id:.01});for(let[S,z,k]of[[h,t.l5[0],-1],[f,t.l5[1],1]])for(let W of[-8,8]){let q=(ht,F,at)=>{let T=[];for(let V=0;V<24;V++){let et=V/24*6.2832;T.push([S+k*F,-15+Math.cos(et)*ht,z+W+Math.sin(et)*ht])}for(let V=1;V<23;V++)k>0?l.tri(T[0],T[V],T[V+1],at,{id:ht/10}):l.tri(T[0],T[V+1],T[V],at,{id:ht/10})};q(4.4,.15,"#cfcabd"),q(3.6,.3,"#5a5563"),q(1.2,.4,"#8a8593")}let m=new ye(l.build(),An({defs:{WIN:1}}));m.receiveShadow=!0,m.renderOrder=-10,i.add(m);let d=new Yt,x=.15,g=o.areas=t.areas.map(S=>[S[0],os(S[1])]);t.areas=g,t.ar=Object.fromEntries(Object.entries(t.ar).map(([S,z])=>[S,os(z)])),t.sp=Object.fromEntries(Object.entries(t.sp).map(([S,z])=>[S,os(z)])),t.metro=os(t.metro);let v={park:"#d6e6b4",play:"#efe9c0",pitch:"#cbe0a4",grave:"#dbe6be",yard:"#f7ecd2",water:"#a9dbe6",tank:"#ebe7dc"};for(let[S,z]of g)v[S]&&d.flat(z,x,v[S]);d.flat(t.ar.stadium.map(([S,z])=>[-513+(S+513)*1.12,3+(z-3)*1.12]),x,"#f6eed9"),d.flat(t.ar.swim,x,"#f3ecda"),d.flat([[-238,24],[-150,6],[-168,-78],[-250,-62]],x,"#f6eed9");let b=S=>S[0]>h+.5&&S[0]<f-.5&&S[1]>u+.5&&S[1]<p-.5,E=S=>[Math.max(h,Math.min(f,S[0])),Math.max(u,Math.min(p,S[1]))],C=(S,z,k,W)=>{let q=dn(S,z/2).map(E),ht=dn(S,-z/2).map(E);for(let F=0;F<S.length-1;F++)d.quad([q[F][0],x,q[F][1]],[ht[F][0],x,ht[F][1]],[ht[F+1][0],x,ht[F+1][1]],[q[F+1][0],x,q[F+1][1]],k,{n:[0,1,0],id:W})},G=(S,z,k,W)=>{let q=[];for(let ht=0;ht<12;ht++)q.push(E([S[0]+Math.cos(ht/12*6.2832)*z,S[1]+Math.sin(ht/12*6.2832)*z]));d.flat(q,x,k,null,W)},M=S=>S.ty===0||S.ty===2||S.ty===1,A=S=>S.ty===0?7:5;for(let S of c)if(M(S)){C(S.P,S.w+A(S),"#fbf2dc",.2);for(let z of S.P)G(z,(S.w+A(S))/2,"#fbf2dc",.2)}for(let S of c){let z=M(S)?"#eee3d8":"#f6ecdf",k=.42;if(C(S.P,S.w,z,k),!M(S))for(let W of S.P)G(W,S.w/2,z,k)}for(let S of c)if(M(S)){C(S.P,S.w,"#eee3d8",.42);for(let z of S.P)b(z)&&G(z,S.w/2,"#eee3d8",.42)}G([-4,-16],22,"#eee3d8",.42);let P=(S,z,k,W,q,ht="#ffffff")=>{let F=dn(S,z),at=W;for(let T=0;T<F.length-1;T++){let[V,et]=F[T],[J,ut]=F[T+1],Mt=Math.hypot(J-V,ut-et);if(Mt<.1)continue;let mt=(J-V)/Mt,dt=(ut-et)/Mt;for(;at<Mt;){let j=Math.min(at+k,Mt),N=[V+mt*at,et+dt*at],ft=[V+mt*j,et+dt*j];b(N)&&b(ft)&&d.quad([N[0]+dt*q,x,N[1]-mt*q],[N[0]-dt*q,x,N[1]+mt*q],[ft[0]-dt*q,x,ft[1]+mt*q],[ft[0]+dt*q,x,ft[1]-mt*q],ht,{n:[0,1,0],id:.43}),at+=k+W}at-=Mt}};for(let S of c)if(!S.jn&&S.ty<=2){if(S.P.reduce((W,q,ht)=>ht?W+Math.hypot(q[0]-S.P[ht-1][0],q[1]-S.P[ht-1][1]):0,0)<14)continue;let k=S.ow?Math.max(1,Math.round(S.w/3.4)):2;for(let W=1;W<k;W++)P(S.P,S.w/2-S.w*W/k,3,5,.12)}for(let S of c)if(S.ty===0&&!S.jn)for(let z of[0,1]){let k=z?S.P.slice().reverse():S.P;if(Math.hypot(k[0][0]+4,k[0][1]+16)>24)continue;let W=17,q=0;for(;q<k.length-1;){let V=Math.hypot(k[q+1][0]-k[q][0],k[q+1][1]-k[q][1]);if(W<V)break;W-=V,q++}if(q>=k.length-1)continue;let ht=Math.hypot(k[q+1][0]-k[q][0],k[q+1][1]-k[q][1]),F=(k[q+1][0]-k[q][0])/ht,at=(k[q+1][1]-k[q][1])/ht,T=[k[q][0]+F*W,k[q][1]+at*W];for(let V=-S.w/2+.6;V<S.w/2-.3;V+=1.15){let et=[T[0]-at*V,T[1]+F*V],J=.3,ut=1.7;d.quad([et[0]-F*ut-at*J,x,et[1]-at*ut+F*J],[et[0]+F*ut-at*J,x,et[1]+at*ut+F*J],[et[0]+F*ut+at*J,x,et[1]+at*ut-F*J],[et[0]-F*ut+at*J,x,et[1]-at*ut-F*J],"#ffffff",{n:[0,1,0],id:.43})}}let Q=An({double:!0});Q.depthWrite=!1;let bt=new ye(d.build(),Q);bt.receiveShadow=!0,bt.renderOrder=-9,i.add(bt);let O=new Yt,$=["#ffffff","#fbf5e2","#f8f0c8","#f8dcc6","#e9efd2","#dcebee","#fdfaf0","#f4c8ad","#fffdf6","#f3ead8","#fbeecb","#e6eef0"],D=["#ffffff","#fdfbf5","#fffefa","#f8f5ec","#ffffff"],H=["#dfe8ea","#f0c9b2","#d3e0e4","#f3e2c4"],X=t.shop||[],K=(S,z,k)=>X.some(W=>Math.abs(W[0]-S)<k&&Math.abs(W[1]-z)<k),ct=[],rt=[],_t=[],tt=o.walls=[],vt=c.filter(M),Lt=c.filter(S=>M(S)||/বেনারসি|ফলপট্টি|এভিনিউ|মেইন/.test((r[S.n]||[""])[0])),Ut=(S,z,k,W)=>{let q=[1e9];for(let ht of k)for(let F=0;F<ht.P.length-1;F++){let at=ht.P[F],T=ht.P[F+1];if(Math.min(at[0],T[0])-W>S||Math.max(at[0],T[0])+W<S||Math.min(at[1],T[1])-W>z||Math.max(at[1],T[1])+W<z)continue;let[V,et]=rx(S,z,at,T);V-ht.w/2<q[0]&&(q=[V-ht.w/2,ht,at[0]+(T[0]-at[0])*et,at[1]+(T[1]-at[1])*et])}return q};o.near=Ut,o.blds=[];let Bt=[],$t=S=>Bt.push([Math.min(...S.map(z=>z[0])),Math.max(...S.map(z=>z[0])),Math.min(...S.map(z=>z[1])),Math.max(...S.map(z=>z[1])),S]);for(let S in t.sp)/stand/.test(S)||$t(t.sp[S]);$t([[177,39],[176,18],[251.5,15],[252,29.5],[190,32],[190.5,38]]);let Kt=o.inB=(S,z)=>{for(let[k,W,q,ht,F]of Bt){if(S<k||S>W||z<q||z>ht)continue;let at=!1;for(let T=0,V=F.length-1;T<F.length;V=T++)F[T][1]>z!=F[V][1]>z&&S<(F[V][0]-F[T][0])*(z-F[T][1])/(F[V][1]-F[T][1])+F[T][0]&&(at=!at);if(at)return!0}return!1};for(let S of t.b){let z=os(S.slice(2)),[k,W,q]=Oi(z),ht=S[0],F=ht*3.1+(q<38?.1:.9),at=n()*90;if(Math.hypot(k+4,W+16)<20||q<36||Math.abs(k-212)<9&&Math.abs(W-25)<7||Math.abs(k-217)<4&&Math.abs(W-117.5)<4||ht===1&&q<52)continue;O.at(k,W),$t(z),o.blds.push([k,W,Math.sqrt(q)*.7,F]);let T=Ut(k,W,Lt,34),V=K(k,W,Math.sqrt(q)*.75+7),et=T[0]<24||V;if(ht===1&&q<60)O.prism(z,0,2.7,H[at*7%4|0],{win:3,seed:at,top:H[at*3%4|0]});else{let J=S[1]?"#e6ecd9":$[at*13%12|0];if(O.prism(z,0,F,J,{win:et?2:1,seed:at,top:D[at*5%5|0]}),q>95&&n()<.5){let ut=2.8+n()*1.2,Mt=z[0],mt=z[1],dt=Math.atan2(-(mt[1]-Mt[1]),mt[0]-Mt[0]);O.box(k,F,W,ut+1,2.3,ut,n()<.3?["#dcebee","#f8dcc6","#f8f0c8"][n()*3|0]:J,{r:dt}),n()<.55&&ct.push([k+Math.cos(dt)*4,F,W-Math.sin(dt)*4,1])}if(S[1]){O.blob(k,F+1.2,W,2.6,2.6,2.6,"#8fb8a4",0,2),O.box(k,F+3.4,W,.16,1.5,.16,"#c9a23f");let ut=z[0];O.cyl(k+(ut[0]-k)*.8,F,W+(ut[1]-W)*.8,.8,.65,9,8,"#e6ecd9"),O.blob(k+(ut[0]-k)*.8,F+9.4,W+(ut[1]-W)*.8,.95,1.2,.95,"#8fb8a4",0,1)}}if(et){let J=V&&T[0]>24?Ut(k,W,c,40):T,ut=null;if(J[1])for(let Mt=0;Mt<z.length;Mt++){let mt=z[Mt],dt=z[(Mt+1)%z.length],j=Math.hypot(dt[0]-mt[0],dt[1]-mt[1]);if(j<4)continue;let N=(mt[0]+dt[0])/2,ft=(mt[1]+dt[1])/2,gt=Ut(N,ft,[J[1]],40),Rt=-(dt[1]-mt[1])/j,Ct=(dt[0]-mt[0])/j;(N-k)*Rt+(ft-W)*Ct<0&&(Rt=-Rt,Ct=-Ct),((gt[2]-N)*Rt+(gt[3]-ft)*Ct)/(Math.hypot(gt[2]-N,gt[3]-ft)||1)>.75&&(!ut||gt[0]<ut.d)&&(ut={d:gt[0],mx:N,mz:ft,nx:Rt,nz:Ct,l:j,h:F,cx:k,cz:W,e:J[1],tx:(dt[0]-mt[0])/j,tz:(dt[1]-mt[1])/j})}ut&&ut.d<22&&(ut.main=T[0]<24,tt.push(ut))}}{let S=t.sp.shahali,[z,k]=Oi(S);for(let W=0;W<S.length;W++){let q=S[W],ht=S[(W+1)%S.length],F=Math.hypot(ht[0]-q[0],ht[1]-q[1]);if(F<7)continue;let at=(q[0]+ht[0])/2,T=(q[1]+ht[1])/2,V=(ht[0]-q[0])/F,et=(ht[1]-q[1])/F,J=-et,ut=V;if(Kt(at+J,T+ut)&&(J=-J,ut=-ut),Kt(at+J*2,T+ut*2))continue;let Mt=Ut(at,T,vt,60);Mt[1]&&tt.push({d:Mt[0],mx:at,mz:T,nx:J,nz:ut,l:F,h:8,cx:42,cz:28,e:Mt[1],tx:V,tz:et,main:1,y0:3.2})}}let Dt={gen:["\u099A\u09BE","\u09AB\u09BE\u09B0\u09CD\u09AE\u09C7\u09B8\u09BF","\u09AE\u09BF\u09B7\u09CD\u099F\u09BF","\u09AE\u09CB\u09AC\u09BE\u0987\u09B2","\u09AC\u09BF\u09B0\u09BF\u09AF\u09BC\u09BE\u09A8\u09BF","\u099C\u09C1\u09A4\u09BE","\u09AC\u0987\u0998\u09B0","\u09B8\u09C7\u09B2\u09C1\u09A8","\u09AB\u09C1\u099A\u0995\u09BE","\u0995\u09A8\u09AB\u09C7\u0995\u09B6\u09A8\u09BE\u09B0\u09BF","\u099F\u09C7\u0987\u09B2\u09BE\u09B0\u09CD\u09B8","\u099A\u09B6\u09AE\u09BE","\u0995\u09BE\u09AC\u09BE\u09AC","\u09AB\u099F\u09CB\u0995\u09AA\u09BF","\u09B9\u09CB\u099F\u09C7\u09B2","\u0998\u09A1\u09BC\u09BF","\u09AC\u09CD\u09AF\u09BE\u0982\u0995","\u0995\u09CB\u099A\u09BF\u0982","\u09A1\u09C7\u09A8\u09CD\u099F\u09BE\u09B2","\u0995\u09AE\u09CD\u09AA\u09BF\u0989\u099F\u09BE\u09B0"],sari:["\u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF","\u099C\u09BE\u09AE\u09A6\u09BE\u09A8\u09BF","\u0995\u09BE\u09A4\u09BE\u09A8","\u09B6\u09BE\u09A1\u09BC\u09BF \u0998\u09B0","\u09AC\u09BF\u09AF\u09BC\u09C7\u09B0 \u09AC\u09BE\u099C\u09BE\u09B0","\u09B8\u09BF\u09B2\u09CD\u0995"],fur:["\u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0","\u09B8\u09CB\u09AB\u09BE","\u09A6\u09B0\u099C\u09BE","\u0996\u09BE\u099F","\u0986\u09B2\u09AE\u09BE\u09B0\u09BF","\u09A1\u09CB\u09B0"],fruit:["\u09AB\u09B2\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","\u0986\u09AE","\u0995\u09BE\u0981\u099A\u09BE\u09AC\u09BE\u099C\u09BE\u09B0"]};o.shops=[];let St=[["#d8433a","#ffffff"],["#1c7a5c","#fff3c4"],["#2a6f9e","#ffffff"],["#f6cb4f","#7d2027"],["#8c2f4c","#ffe9ad"],["#fffdf4","#c4362f"],["#ef8a45","#ffffff"],["#2f3b68","#ffe2b0"],["#fffdf4","#1c7a5c"]],Z=["#e2574c","#f2c54b","#5aa7a0","#7fb3cf","#f29a72","#9cc27a"],Me=S=>_t.push(S),Ft=S=>Math.atan2(S.nx,S.nz);for(let S of X){let z=null,k=27;for(let W of tt){let q=Math.max(-W.l/2,Math.min(W.l/2,(S[0]-W.mx)*W.tx+(S[1]-W.mz)*W.tz)),ht=Math.hypot(S[0]-W.mx-W.tx*q,S[1]-W.mz-W.tz*q)+(W.q?W.q.length*.7:0),F=Math.max(1,Math.floor(W.l/4.4))*Math.max(1,Math.min(4,Math.floor((W.h-1.5)/3.1)));ht<k&&(!W.q||W.q.length<F)&&(k=ht,z=W,z.u0=q)}z?(z.q=z.q||[]).push(S):o.lost=(o.lost||0)+1}tt.forEach((S,z)=>{let k=Ft(S);if(S.q){let W=Math.max(1,Math.floor(S.l/4.4)),q=Math.min(W,S.q.length),ht=Math.min(8.4,S.l/q*.9);S.q.sort((F,at)=>(F[0]-at[0])*S.tx+(F[1]-at[1])*S.tz).forEach((F,at)=>{let T=Math.floor(at/W),V=Math.min(W,S.q.length-T*W),et=(at%W+.5)/V*S.l-S.l/2,J=S.mx+S.tx*et,ut=S.mz+S.tz*et,Mt=(S.y0||3.62)+T*3.1,mt=Math.min(8.4,S.l/V*.9);Me({t:F[3]||F[4],e:F[3]&&F[4]&&mt>5?F[4]:"",x:J,y:Mt,z:ut,w:mt,h:mt>5?1.5:1.2,r:k,c:St[(F[0]*7+F[1]*13+9e4)%9],ctr:[S.cx,S.cz],k:1}),o.shops.push({kind:"s",x:J+S.nx*.4,z:ut+S.nz*.4,y:Mt,q:F,h:Math.atan2(-S.nz,S.nx),r:mt*.5,nx:S.nx,nz:S.nz})})}else if(S.main&&S.l>4.5&&(n()<.62||S.y0)){let W=(r[S.e.n]||[""])[0],q=/বেনারসি/.test(W)||S.mz<-330&&S.mx>20&&S.mx<220?"sari":S.mz>150&&Math.abs(S.mx-95)<90&&S.e.ty===0?"fur":/ফলপট্টি/.test(W)?"fruit":"gen",ht=Dt[q],F=(z*7+(n()*3|0))%ht.length;Me({t:ht[F],x:S.mx,y:S.y0||3.62,z:S.mz,w:Math.min(S.l*.8,7),h:1.2,r:k,c:St[F*5%9],ctr:[S.cx,S.cz],k:1})}if(S.main&&S.l>5&&n()<.5){let W=Math.min(S.l*.9,9),q=Z[n()*6|0];O.at(S.cx,S.cz);let ht=(V,et,J)=>[S.mx+S.tx*V+S.nx*et,J,S.mz+S.tz*V+S.nz*et],F=S.tx*S.nz-S.tz*S.nx>0?1:-1,at=-W/2*F,T=W/2*F;O.quad(ht(at,1.5,2.42),ht(T,1.5,2.42),ht(T,.06,2.92),ht(at,.06,2.92),q),O.quad(ht(at,1.5,2.2),ht(T,1.5,2.2),ht(T,1.5,2.42),ht(at,1.5,2.42),q)}}),hu(O,t,Me,a),o.st=lu(O,t,Me);{let S=O.build(),z=S.index.array,k=5,W=Array.from({length:k*k+1},()=>[]),q=O.p,ht=O.ct;o.bmat=An({defs:{WIN:1}}),o.bcut=An({defs:{WIN:1,CUT:1}});let F=Dc();o.blocks=[];for(let at=0;at<z.length;at+=3){let T=z[at],V=k*k,et=ht[T*2]>9e3?q[T*3]:ht[T*2],J=ht[T*2]>9e3?q[T*3+2]:ht[T*2+1];ht[T*2]<9e3,V=Math.min(k-1,Math.max(0,Math.floor((et+640)/1140*k)))+k*Math.min(k-1,Math.max(0,Math.floor((J+570)/1070*k))),W[V].push(z[at],z[at+1],z[at+2])}for(let at of W){if(!at.length)continue;let T=new Tn;for(let ut in S.attributes)T.setAttribute(ut,S.attributes[ut]);T.setIndex(new De(new Uint32Array(at),1));let V=new qn,et=new B;for(let ut of at)V.expandByPoint(et.set(q[ut*3],q[ut*3+1],q[ut*3+2]));V.min.y=0,V.max.y*=1.12,T.boundingBox=V,T.boundingSphere=V.getBoundingSphere(new xi);let J=new ye(T,o.bmat);J.castShadow=J.receiveShadow=!0,J.customDepthMaterial=F,J.userData.c=V.getCenter(new B),i.add(J),o.blocks.push(J)}}o.tris=O.x.length/3;{let S=document.createElement("canvas"),z=4096,k=e?2048:3072,W=e?42:52;S.width=k,S.height=z;let q=S.getContext("2d");q.fillStyle="#fff",q.fillRect(0,0,k,z);let ht=0,F=0,at=0,T={},V=new Yt,et=[];q.textAlign="center",q.textBaseline="middle",_t.sort((dt,j)=>(dt.k||0)-(j.k||0));for(let dt of _t){let j=dt.bg||dt.c[0],N=dt.fg||dt.c[1],ft=dt.k?Math.max(2,Math.min(6,Math.round(dt.w/dt.h/2)*2)):Math.round(dt.w/dt.h*2)/2,gt=dt.t+j+ft+(dt.e||""),Rt=T[gt];if(!Rt){let de=dt.k?W:e?90:118,ke=Math.min(k-8,Math.round(de*ft));if(ht+ke>k-2&&(ht=0,F+=at+2,at=0),at=Math.max(at,de),F+de>z-2){o.missed=(o.missed||0)+1;continue}else{q.save(),q.translate(ht,F),q.fillStyle=j,q.fillRect(0,0,ke,de),q.fillStyle=N;let Qe=!!dt.e,xe=de*(Qe?.52:.66);q.font=`700 ${xe}px ${Zo}`;let $e=q.measureText(dt.t).width,He=ke-de*.3;$e>He&&(xe*=He/$e,q.font=`700 ${xe}px ${Zo}`),q.fillText(dt.t,ke/2,de*(Qe?.38:.53)),Qe&&(q.font=`600 ${de*.22}px ${Zo}`,q.fillText(dt.e,ke/2,de*.78,ke-de*.3)),q.restore(),Rt=T[gt]=[ht/k,1-(F+de)/z,(ht+ke)/k,1-F/z],ht+=ke+2}}V.at(...dt.ctr);let Ct=Math.sin(dt.r),Ot=Math.cos(dt.r),Xt=Ot,fe=-Ct,Gt=dt.w/2,Zt=dt.h/2,ge=dt.x+Ct*.22,Te=dt.z+Ot*.22,yn=[[0,0,1,5],[0,0,1,5],[0,0,1,5],[0,0,1,5]];V.quad([ge-Xt*Gt,dt.y-Zt,Te-fe*Gt],[ge+Xt*Gt,dt.y-Zt,Te+fe*Gt],[ge+Xt*Gt,dt.y+Zt,Te+fe*Gt],[ge-Xt*Gt,dt.y+Zt,Te-fe*Gt],"#ffffff",{w:yn}),et.push(Rt[0],Rt[1],Rt[2],Rt[1],Rt[2],Rt[3],Rt[0],Rt[3])}let J=new _i(S);J.anisotropy=8,J.generateMipmaps=!0;let ut=An({defs:{WIN:1}});ut.map=J;let Mt=V.build();Mt.setAttribute("uv",new De(new Float32Array(et),2));let mt=new ye(Mt,ut);mt.frustumCulled=!1,mt.receiveShadow=!0,i.add(mt),o.signs=_t.length,o.atlasY=F}{let S=document.createElement("canvas");S.width=1024,S.height=2048;let z=S.getContext("2d");z.textAlign="center",z.textBaseline="middle";let k={},W=0,q=[],ht=[],F=[],at={},T=c.filter(Mt=>Mt.n>=0&&!Mt.jn).map(Mt=>{let mt=0;for(let dt=1;dt<Mt.P.length;dt++)mt+=Math.hypot(Mt.P[dt][0]-Mt.P[dt-1][0],Mt.P[dt][1]-Mt.P[dt-1][1]);return{e:Mt,L:mt}}).sort((Mt,mt)=>mt.L-Mt.L);for(let{e:Mt,L:mt}of T){let dt=r[Mt.n];if(!dt[0])continue;let j=Mt.ty<=2,N=j?6.4:3.6;if(W>40&&k[Mt.n]===void 0)continue;let ft=k[Mt.n];if(ft===void 0){ft=k[Mt.n]={i:W++,w:0},z.font=`600 34px ${Zo}`;let xe=Math.min(1e3,z.measureText(dt[0]).width+8);ft.w=xe,z.fillStyle="#4a4560",z.fillText(dt[0],xe/2,ft.i*48+25,1e3)}let gt=N*ft.w/48;if(mt<gt*1.05)continue;let Rt=Mt.P.length>2?Mt.P[Mt.P.length/2|0]:[(Mt.P[0][0]+Mt.P[1][0])/2,(Mt.P[0][1]+Mt.P[1][1])/2],Ct=Mt.P[0],Ot=Mt.P[1];for(let xe=0;xe<Mt.P.length-1;xe++)Math.hypot(Mt.P[xe+1][0]-Mt.P[xe][0],Mt.P[xe+1][1]-Mt.P[xe][1])>Math.hypot(Ot[0]-Ct[0],Ot[1]-Ct[1])&&(Ct=Mt.P[xe],Ot=Mt.P[xe+1]);let Xt=(Ct[0]+Ot[0])/2,fe=(Ct[1]+Ot[1])/2;if((at[Mt.n]||[]).some(xe=>Math.hypot(xe[0]-Xt,xe[1]-fe)<190))continue;(at[Mt.n]=at[Mt.n]||[]).push([Xt,fe]);let Gt=Ot[0]-Ct[0],Zt=Ot[1]-Ct[1],ge=Math.hypot(Gt,Zt);Gt/=ge,Zt/=ge,(Gt<0||Math.abs(Gt)<.12&&Zt>0)&&(Gt=-Gt,Zt=-Zt);let Te=-Zt,yn=Gt,de=q.length/3;for(let[xe,$e]of[[-1,1],[1,1],[1,-1],[-1,-1]])q.push(Xt+Gt*xe*gt/2+Te*$e*N/2,.17,fe+Zt*xe*gt/2+yn*$e*N/2);let ke=1-(ft.i+1)*48/2048,Qe=1-ft.i*48/2048;ht.push(0,ke,ft.w/1024,ke,ft.w/1024,Qe,0,Qe),F.push(de,de+1,de+2,de,de+2,de+3)}let V=new Tn;V.setAttribute("position",new fn(q,3)),V.setAttribute("uv",new fn(ht,2)),V.setIndex(F);let et=new _i(S);et.anisotropy=8;let J=o.roadText=new Hs({map:et,side:Sn,...wr}),ut=new ye(V,J);ut.renderOrder=-8,ut.frustumCulled=!1,i.add(ut)}let jt=[...Object.values(t.sp),t.ar.swim,...g.filter(S=>S[0]==="pool"||S[0]==="water"||S[0]==="pitch").map(S=>S[1]),[[-10,-240],[-80,-240],[-80,-55],[0,-55]],[[97,-82],[130,-44]]].map(S=>[Math.min(...S.map(z=>z[0])),Math.max(...S.map(z=>z[0])),Math.min(...S.map(z=>z[1])),Math.max(...S.map(z=>z[1]))]),zt=(S,z,k)=>{if(Math.hypot(S+513,z-3)<118)return!1;for(let W of jt)if(S>W[0]-k&&S<W[1]+k&&z>W[2]-k&&z<W[3]+k)return!1;for(let W of o.blds)if(Math.abs(W[0]-S)<W[2]+k&&Math.abs(W[1]-z)<W[2]+k)return!1;return!0},he=[],Qt=[],L=[],w=[],nt=[],wt=["#a9cf86","#94c077","#c3dc92","#8fbb7c","#b8d6a0"];for(let[S,z]of g)if(/park|grave|yard|play/.test(S)){let k=z.map(F=>F[0]),W=z.map(F=>F[1]),q=Oi(z)[2],ht=Math.min(26,q/(S==="park"?42:120)|0);for(let F=0;F<ht;F++){let at=Math.min(...k)+n()*(Math.max(...k)-Math.min(...k)),T=Math.min(...W)+n()*(Math.max(...W)-Math.min(...W)),V=!1;for(let et=0,J=z.length-1;et<z.length;J=et++)z[et][1]>T!=z[J][1]>T&&at<(z[J][0]-z[et][0])*(T-z[et][1])/(z[J][1]-z[et][1])+z[et][0]&&(V=!V);V&&!(at>199&&at<243&&T>43&&T<105)&&he.push([at,T,.7+n()*.6])}}for(let S of c){let z=8+n()*10,k=dn(S.P,S.w/2+(M(S)?2.4:.5)),W=null;for(let q=0;q<k.length-1;q++){let[ht,F]=k[q],[at,T]=k[q+1],V=Math.hypot(at-ht,T-F);for(;z<V;){let et=z/V,J=ht+(at-ht)*et,ut=F+(T-F)*et;b([J-2,ut-2])&&b([J+2,ut+2])&&!S.jn&&M(S)&&(Math.hypot(J+4,ut+16)<42||(n()<.5&&zt(J,ut,.4)&&!(ut>195&&ut<335&&J>80&&J<160)&&he.push([J,ut,.62+n()*.4]),w.push([J,ut,Math.atan2(-(T-F),at-ht)-Math.PI/2]))),z+=M(S)?30:60}z-=V}}for(let S=0;S<230&&!e||S<110;S++){let z=h+n()*(f-h),k=u+n()*(p-u);zt(z,k,1.4)&&Ut(z,k,c,8)[0]>1.6&&(n()<.22?Qt:he).push([z,k,.7+n()*.55])}for(let S=0;S<26;S++){let z=S/26*6.283;he.push([-513+Math.cos(z)*131,3+Math.sin(z)*137,.75+n()*.3])}let xt=(S,z,k,W)=>{let q=Fn(S,z.length,i,{defs:{INST:1,FOLD:1},cast:!0,...W});return z.forEach((ht,F)=>{sn(q,F,ht[0],.1,ht[1],ht[2]!==void 0&&W&&W.rot?ht[2]:n()*6.28,W&&W.rot?1:ht[2]||1);let at=new ee(k?k[n()*k.length|0]:"#fff");q.geometry.attributes.iCol.setXYZ(F,at.r,at.g,at.b)}),q};o.trees_=xt(xn.tree().build(1),he,wt),Jo(o.trees_,Dr.tree(),260,1e9),xt(xn.palm().build(1),Qt,["#9cc07a","#86b06c"]),o.polesM=null,o.lampsM=xt(xn.lamp().build(1),w,null,{rot:1,cast:!1});{let S=Fn(xn.tank().build(1),ct.length,i,{defs:{INST:1,TANK:1}});S.visible=!0,ct.forEach((z,k)=>sn(S,k,z[0],z[1],z[2],0,z[3])),o.tanks=S}{let S=au,z={},k=o.stalls=[];for(let mt in S)z[mt]=[];let W=Object.keys(S),q=["#ef6a5a","#f6cb4f","#5aa7a0","#7fb3cf","#f29a72","#9cc27a","#e58fb0"],ht=[...w,...he],F=(mt,dt)=>ht.some(j=>Math.abs(j[0]-mt)<2&&Math.abs(j[1]-dt)<2)||k.some(j=>Math.hypot(j.x-mt,j.z-dt)<3.3)||[[0,0],[1.3,0],[-1.3,0],[0,1.3],[0,-1.3]].some(j=>Kt(mt+j[0],dt+j[1])),at=t.metro,T=(mt,dt)=>dt>-236&&dt<-58&&mt>-84&&mt<4,V=(mt,dt,j,N)=>{let ft={kind:"h",ty:mt,x:dt,z:j,h:N,i:z[mt].length,id:k.length,n:S[mt]};return z[mt].push(ft),k.push(ft),ft},et=0,J=["cloth","fruit","shoe","tea","cover","jhal","cloth","juice","bag","fuchka","watch","cloth","veg","kebab","toy","shoe","dab","fruit","rice","cover"];for(let mt of c)if(!(mt.jn||!M(mt)||mt.ty===1))for(let dt of mt.ow?[1]:[1,-1]){let j=dn(mt.P,dt*(mt.w/2+(mt.ty===0?2.55:1.9))),N=3+n()*4;for(let ft=0;ft<j.length-1;ft++){let[gt,Rt]=j[ft],[Ct,Ot]=j[ft+1],Xt=Math.hypot(Ct-gt,Ot-Rt);for(;N<Xt;){let fe=N/Xt,Gt=gt+(Ct-gt)*fe,Zt=Rt+(Ot-Rt)*fe,ge=Math.hypot(Gt+4,Zt+16),Te=Gt>100&&Gt<190&&Zt<-290,de=Gt>60&&Zt>185&&Zt<345||ge<45?0:ge<230?.8:Te?.5:.28;n()<de&&b([Gt-3,Zt-3])&&b([Gt+3,Zt+3])&&!T(Gt,Zt)&&!F(Gt,Zt)&&V(J[et++%20],Gt,Zt,Math.atan2(-(Ot-Rt),Ct-gt)+(dt>0?-Math.PI/2:Math.PI/2)),N+=4.4+n()*2.4}N-=Xt}}for(let[mt,dt]of[[-428,141],[30,-300],[-94,-300],[330,-372],[-300,262],[258,118],[440,-120],[-560,262],[-240,-350],[120,420],[-360,-470]]){let j=Ut(mt,dt,c,60);if(!j[1])continue;let N=Math.hypot(mt-j[2],dt-j[3])||1,ft=j[1].w/2+(M(j[1])?2.2:1.2),gt=j[2]+(mt-j[2])/N*ft,Rt=j[3]+(dt-j[3])/N*ft;F(gt,Rt)||V(["tea","fuchka","rice"][et++%3],gt,Rt,Math.atan2(-(j[3]-Rt),j[2]-gt))}let ut=dn([[-399,121],[-382,110],[-330,77],[-292,58]],8.3);for(let mt=0;mt<9;mt++){let dt=mt*6.2,j=0;for(;j<2&&dt>Math.hypot(ut[j+1][0]-ut[j][0],ut[j+1][1]-ut[j][1]);)dt-=Math.hypot(ut[j+1][0]-ut[j][0],ut[j+1][1]-ut[j][1]),j++;let N=ut[j+1][0]-ut[j][0],ft=ut[j+1][1]-ut[j][1],gt=Math.hypot(N,ft);V("book",ut[j][0]+N/gt*dt,ut[j][1]+ft/gt*dt,Math.atan2(-ft,N)-Math.PI/2)}o.near_=[];for(let mt in z)if(z[mt].length){let dt=z[mt],j=(gt,Rt)=>Fn(gt.build(1),dt.length,i,{defs:{INST:1,FOLD:1},cast:Rt}),N=j(Xc(mt),!0),ft=j(Xc(mt,1),!0);o.near_.push([dt,N,ft])}let Mt=new ee;o.focus=(mt,dt,j)=>{for(let[N,ft,gt]of o.near_){let Rt=0,Ct=0;for(let Ot of N){let Xt=Math.hypot(Ot.x-mt,Ot.z-dt)<j,fe=Xt?ft:gt,Gt=Xt?Rt++:Ct++;sn(fe,Gt,Ot.x,.15,Ot.z,Ot.h),Mt.set(q[Ot.id*5%7]),fe.geometry.attributes.iCol.setXYZ(Gt,Mt.r,Mt.g,Mt.b)}for(let[Ot,Xt]of[[ft,Rt],[gt,Ct]])Ot.count=Xt,Ot.instanceMatrix.needsUpdate=!0,Ot.geometry.attributes.iCol.needsUpdate=!0}},o.focus(0,0,0),o.stallM=o.near_.flatMap(mt=>[mt[1],mt[2]])}return o.lamps=w,o.flood=a.flood,o.trees=he,o.counts={b:t.b.length,trees:he.length+Qt.length,stalls:o.stalls.length,shops:o.shops.length,lost:o.lost||0,lamps:w.length},o}var pu='"Hind Siliguri",sans-serif',mu=(i,t)=>{let e=Math.sin(t.r),n=Math.cos(t.r),s=n,r=-e,o=t.w/2,a=t.h/2,c=[0,0,1,t.dim?0:5];i.quad([t.x-s*o,t.y-a,t.z-r*o],[t.x+s*o,t.y-a,t.z+r*o],[t.x+s*o,t.y+a,t.z+r*o],[t.x-s*o,t.y+a,t.z-r*o],"#ffffff",{w:[c,c,c,c]})},gu=(i,t,e)=>{let n=new _i(e);n.anisotropy=8;let s=An({defs:{WIN:1,ROOM:1}});s.map=n;let r=i.build();r.setAttribute("uv",new De(new Float32Array(t),2));let o=new ye(r,s);return o.frustumCulled=!1,o};function pn(i,t,e,n,s,r,o=700){i.font=`${o} ${r}px ${pu}`;let a=i.measureText(t).width;a>s&&(i.font=`${o} ${r*s/a}px ${pu}`),i.fillText(t,e,n)}function tr(i,t=1024,e=1024,n=90){let s=document.createElement("canvas");s.width=t,s.height=e;let r=s.getContext("2d");r.textAlign="center",r.textBaseline="middle";let o=new Yt,a=[],c={},l=0,h=0;for(let u of i){let f=Math.min(t-4,Math.round(n*u.w/u.h)),p=[u.t,u.e,u.bg,f].join(),y=c[p];if(!y){if(l+f>t-2&&(l=0,h+=n+2),h+n>e){console.warn("sign sheet full",u.t);continue}r.save(),r.beginPath(),r.rect(l,h,f,n),r.clip(),r.fillStyle=u.bg,r.fillRect(l,h,f,n),r.fillStyle=u.fg,u.draw?u.draw(r,l,h,f,n):(pn(r,u.t,l+f/2,h+n*(u.e?.38:.54),f-n*.3,n*(u.e?.5:.62)),u.e&&pn(r,u.e,l+f/2,h+n*.78,f-n*.3,n*.24,600)),r.restore(),y=c[p]=[l/t,1-(h+n)/e,(l+f)/t,1-h/e],l+=f+2}for(let _ of u.both?[u.r,u.r+Math.PI]:[u.r]){let m=u.both?.06:0;mu(o,{...u,r:_,x:u.x+Math.sin(_)*m,z:u.z+Math.cos(_)*m}),a.push(y[0],y[1],y[2],y[1],y[2],y[3],y[0],y[3])}}return gu(o,a,s)}var Bi=class{constructor(t,e,n){let s=this.c=document.createElement("canvas");s.width=t,s.height=e,this.g=s.getContext("2d"),this.g.textBaseline="middle";let r=new Yt,o=[];for(let a of n)mu(r,a),o.push(0,0,1,0,1,1,0,1);this.mesh=gu(r,o,s),this.k=""}set(t,e){t!==this.k&&(this.k=t,this.g.save(),e(this.g,this.c.width,this.c.height),this.g.restore(),this.mesh.material.map.needsUpdate=!0)}};var Ko=[-640,-570,500,500],lx="\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF",Pn=i=>String(i).replace(/\d/g,t=>lx[t]),Jn=i=>i[Math.random()*i.length|0],ie=Math.random,hx=[[[-155,-570],"\u09AA\u09B2\u09CD\u09B2\u09AC\u09C0","Pallabi"],[[205,500],"\u09AB\u09BE\u09B0\u09CD\u09AE\u0997\u09C7\u099F","Farmgate"],[[-640,290],"\u0997\u09BE\u09AC\u09A4\u09B2\u09C0","Gabtoli"],[[500,55],"\u0995\u099A\u09C1\u0995\u09CD\u09B7\u09C7\u09A4","Kachukhet"]],jo=class{constructor(t,e,n,s){this.T=e,this.lite=s;let r=e.edges,o=this.DE=[],a=this.out={};r.forEach((D,H)=>{let X=K=>{let ct=K?D.P.slice().reverse():D.P,rt=[0];for(let tt=1;tt<ct.length;tt++)rt.push(rt[tt-1]+Math.hypot(ct[tt][0]-ct[tt-1][0],ct[tt][1]-ct[tt-1][1]));let _t={i:o.length,e:D,u:H,a:K?D.b:D.a,b:K?D.a:D.b,P:ct,L:rt,len:rt[rt.length-1],ty:D.ty,w:D.w,ow:D.ow,n:D.n,jn:D.jn,big:D.big,v:[]};o.push(_t),(a[_t.a]=a[_t.a]||[]).push(_t)};X(!1),D.ow||X(!0)});let c=D=>Math.min(D[0]-Ko[0],Ko[2]-D[0],D[1]-Ko[1],Ko[3]-D[1])<1;this.ent=o.filter(D=>c(D.P[0])&&D.big&&D.len>6),this.exi=o.filter(D=>c(D.P[D.P.length-1])&&D.big);let l=D=>H=>{let X=H?D.P[D.P.length-1]:D.P[0],K=null,ct=90;for(let rt of hx){let _t=Math.hypot(rt[0][0]-X[0],rt[0][1]-X[1]);_t<ct&&D.ty===0&&(ct=_t,K=rt)}return K};this.arm=(D,H)=>l(D)(H),this.entMain=this.ent.filter(D=>D.ty===0),this.exiMain=this.exi.filter(D=>D.ty===0);let h=[-4,-16];for(let D of o)if(!D.jn&&(a[D.b]||[]).some(H=>H.jn)){let H=D.P[0],X=Math.atan2(H[1]-h[1],H[0]-h[0]);D.sig=D.ty===0?Math.round((X+Math.PI)/(Math.PI/2))%4:-1}let u=s?{bus:9,car:24,micro:5,cng:17,rick:34,auto:12,truck:3,moto:14,amb:1}:{bus:16,car:42,micro:8,cng:30,rick:46,auto:14,truck:4,moto:22,amb:2};this.V=[],this.meshes={},this.S=1.14;let f=document.createElement("canvas");f.width=2048,f.height=1824,this.pc=f;let p=f.getContext("2d"),y=0,_={car:["#f4f2ea","#d9dadb","#c3392f","#51606e","#f4f2ea","#8c97a1","#2e3b57","#e9e4d2"],micro:["#f4f2ea","#cfd4d6","#e9e4d2"],cng:["#3f9f5a","#4bab62","#379052"],rick:["#e25d8a","#3f7fae","#e5b92f","#3f9f7f","#d8574e","#8a5fb0","#e07a2e"],auto:["#3f7fae","#d8574e","#e5b92f","#3f9f7f"],bus:["#c4504a","#3f7fae","#4f9a6b","#e0a43f","#7f6fae","#d9d4c4"],truck:["#e0a43f","#c4504a","#3f7fae"],moto:["#2e3b57","#c4362f","#26202a","#3f7fae"],amb:["#fbfaf5"]};for(let D in u){let H=u[D],X=this.meshes[D]=Fn(xn[D]().build(1),H,t,{defs:{INST:1,CLIPR:1},dyn:1});Jo(X,Dr[D](),330,1e9);for(let K=0;K<H;K++){let ct=Jn(_[D]),rt=new ee(ct);X.geometry.attributes.iCol.setXYZ(K,rt.r,rt.g,rt.b);let _t={kind:"v",k:D,m:X,i:K,col:ct,id:this.V.length,vmax:oi[D][3]/3.6*(.86+ie()*.24),v:0,trip:0,x:0,z:0,h:0,L:oi[D][4]*1.12,scale:oi[D][6]*this.S};_t.pax=D==="bus"?14+(ie()*34|0):D==="rick"?2:D==="amb"?3:D==="truck"?2:1+(ie()*oi[D][5]|0),_t.pi=y++,this.plate(p,_t),this.spawn(_t,!0),this.V.push(_t)}}this.plates(t,f);let m=this.np=s?140:300;this.P=[];let d=["person","person","woman","student"],x={person:0,woman:0,student:0},g=[];for(let D=0;D<m;D++){let H=D%9===8?"student":D%2?"woman":"person";g.push(H),x[H]++}this.pm={};let v={person:["#6f8fb8","#c96f4a","#e8e2d2","#87a95f","#4d5f86","#b7604f","#d9b14a","#f4f0e6","#74747f"],woman:["#d8607e","#7b4c98","#2f8a7c","#e07a2e","#3a3646","#c5283d","#4f7fae","#d9a441","#95b36a"],student:["#c4362f","#3f7fae","#e5b92f","#8a5fb0"]};for(let D in x)this.pm[D]=Fn(xn[D]().build(1),x[D],t,{defs:{INST:1,SWING:1,CLIPR:1},dyn:1}),Jo(this.pm[D],Dr[D](),190,900);let b={person:0,woman:0,student:0},E=this.walk=o.filter(D=>D.big&&!D.jn&&D.len>14&&D.ty!==1),C=E.map(D=>D.len*(D.ty===0?5:D.ty===2?3:D.n>=0?1.2:.6)),G=0;this.wc=C.map(D=>G+=D),this.ws=G;let M=[["\u099A\u09BE \u0996\u09C7\u09A4\u09C7 \u09AF\u09BE\u099A\u09CD\u099B\u09C7\u09A8","off for a cup of tea"],["\u0985\u09AB\u09BF\u09B8\u09C7\u09B0 \u09AA\u09A5\u09C7","on the way to the office"],["\u09AC\u09BE\u099C\u09BE\u09B0 \u0995\u09B0\u09C7 \u09AB\u09BF\u09B0\u099B\u09C7\u09A8","coming home from the bazaar"],["\u09AE\u09C7\u099F\u09CD\u09B0\u09CB \u09A7\u09B0\u09AC\u09C7\u09A8","catching the metro"],["\u09AB\u09C1\u099A\u0995\u09BE\u09B0 \u0996\u09CB\u0981\u099C\u09C7","looking for fuchka"],["\u09AC\u09A8\u09CD\u09A7\u09C1\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE","waiting for a friend"],["\u0996\u09C7\u09B2\u09BE \u09A6\u09C7\u0996\u09A4\u09C7 \u09AF\u09BE\u099A\u09CD\u099B\u09C7\u09A8","going to the match"],["\u09B6\u09BE\u09A1\u09BC\u09BF \u09A6\u09C7\u0996\u09A4\u09C7 \u098F\u09B8\u09C7\u099B\u09C7\u09A8","here to look at saris"],["\u09AB\u09CB\u09A8\u09C7 \u0995\u09A5\u09BE \u09AC\u09B2\u099B\u09C7\u09A8","on the phone"],["\u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0\u09C7\u09B0 \u09A6\u09BE\u09AE \u0995\u09B0\u099B\u09C7\u09A8","bargaining over a sofa"]];g.forEach((D,H)=>{let X=this.pm[D],K=b[D]++,ct=new ee(Jn(v[D]));X.geometry.attributes.iCol.setXYZ(K,ct.r,ct.g,ct.b);let rt={kind:"p",k:D,m:X,i:K,sp:.85+ie()*.55,scale:D==="student"?1.25:1.3,act:D==="student"?["\u09B8\u09CD\u0995\u09C1\u09B2 \u09A5\u09C7\u0995\u09C7 \u09AB\u09BF\u09B0\u099B\u09C7","walking home from school"]:Jn(M),id:H,trip:0};if(H%5===0){let _t=Jn(e.stalls),tt=1.35+ie()*.5,vt=(ie()-.5)*1.8;rt.still=1,rt.x=_t.x+Math.cos(_t.h)*tt+Math.sin(_t.h)*vt,rt.z=_t.z-Math.sin(_t.h)*tt+Math.cos(_t.h)*vt,rt.h=_t.h+Math.PI,rt.act=[_t.n[0]+", \u09A6\u09B0\u09A6\u09BE\u09AE \u099A\u09B2\u099B\u09C7","bargaining at the "+_t.n[1].toLowerCase()]}else if(H%11===0){let _t=e.st,tt=(ie()-.5)*124,vt=(ie()<.5?1:-1)*(5.6+ie()*3.6);rt.still=2,rt.y=12.9,rt.scale=1.02;{let Lt=Math.abs(tt);Lt>3.5&&Lt<18&&(vt=Math.sign(vt)*(5.6+ie()*.9))}rt.x=_t.cx+tt*Math.cos(_t.r)+vt*Math.sin(_t.r),rt.z=_t.cz-tt*Math.sin(_t.r)+vt*Math.cos(_t.r),rt.h=_t.r+(vt>0?1.57:-1.57),rt.act=["\u099F\u09CD\u09B0\u09C7\u09A8\u09C7\u09B0 \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE\u09AF\u09BC","waiting for the train"]}else this.stroll(rt);this.P.push(rt)});let A=[["\u09B2\u09BE\u09B2\u09C1","Lalu","#c98a52"],["\u0995\u09BE\u09B2\u09C1","Kalu","#4a4452"],["\u09AD\u09C1\u09B2\u09C1","Bhulu","#d9b98c"],["\u099F\u09BE\u0987\u0997\u09BE\u09B0","Tiger","#b8713a"],["\u09AC\u09BE\u0998\u09BE","Bagha","#a86a3c"],["\u09AE\u09BF\u09A0\u09C1","Mithu","#efe3cc"],["\u099F\u09AE\u09BF","Tommy","#8c6a4f"],["\u099D\u09A8\u09CD\u099F\u09C1","Jhontu","#6e5a52"],["\u09AA\u09C1\u099F\u09BF","Puti","#f4ecdc"]],P=[[-20,-58],[150,-372],[104,262],[-150,24],[-405,128],[30,-320],[-110,-300],[240,126],[12,262]],Q=[["\u0998\u09C1\u09AE\u09BE\u099A\u09CD\u099B\u09C7","fast asleep"],["\u09B9\u09C7\u0981\u099F\u09C7 \u09AC\u09C7\u09A1\u09BC\u09BE\u099A\u09CD\u099B\u09C7","out for a stroll"],["\u0995\u09BF\u099B\u09C1 \u098F\u0995\u099F\u09BE \u09B6\u09C1\u0981\u0995\u099B\u09C7","sniffing at something"]];this.dm=Fn(xn.dog().build(1),9,t,{defs:{INST:1,SWING:1,CLIPR:1},dyn:1}),this.dogs=A.map((D,H)=>{let X=new ee(D[2]);this.dm.geometry.attributes.iCol.setXYZ(H,X.r,X.g,X.b);let K={kind:"d",m:this.dm,i:H,n:D,home:P[H],sp:1.1,scale:1.55,acts:Q,st:0,tm:0,trip:0,id:H};return this.stroll(K,P[H]),K});let bt=n.metro,O=[0];for(let D=1;D<bt.length;D++)O.push(O[D-1]+Math.hypot(bt[D][0]-bt[D-1][0],bt[D][1]-bt[D-1][1]));this.ml=O[O.length-1],this.mP=bt,this.mL=O;let $=0;{let D=e.st,H=1e9;for(let X=0;X<this.ml;X+=1){let K=this.rail(X,0),ct=Math.hypot(K[0]-D.cx,K[1]-D.cz);ct<H&&(H=ct,$=X)}}this.stop=$,this.cm=Fn(xn.coach().build(1),12,t,{defs:{INST:1,CLIPR:1},dyn:1,cast:!1}),this.nm=Fn(xn.nose().build(1),4,t,{defs:{INST:1,CLIPR:1},dyn:1}),this.trains=[0,1].map(D=>({kind:"t",i:D,dir:D?-1:1,s:0,v:0,trip:0,t:D?34:4,st:"wait",pax:600+(ie()*900|0),id:D})),this.trains.forEach(D=>{D.s=D.dir>0?-70:this.ml+70}),this.sky(t),this.time=0,this.glow(t,e),this.fuel=this.V.length}plate(t,e){let n=e.pi%10*204,s=(e.pi/10|0)*96,r=oi[e.k],o=()=>10+(ie()*89|0),a=()=>1e3+(ie()*8999|0),c,l,h="#fdfcf6",u="#1c1a26";if(r[2]){let f=Jn(r[2]),p=e.k==="bus"||e.k==="cng"||e.k==="truck";c="\u09A2\u09BE\u0995\u09BE \u09AE\u09C7\u099F\u09CD\u09B0\u09CB-"+f,l=Pn(o())+"-"+Pn(a()),p&&(h="#17734c",u="#fffef4")}else c=e.k==="rick"?"\u09B0\u09BF\u0995\u09B6\u09BE \xB7 \u09A2\u09BE\u0995\u09BE":"\u0985\u099F\u09CB \xB7 \u09AE\u09BF\u09B0\u09AA\u09C1\u09B0",l=Pn(1e4+(ie()*89999|0)),h="#f2c54b",u="#7d2027";e.plate=[c,l,h,u],t.fillStyle=h,t.fillRect(n,s,202,94),t.strokeStyle=u,t.lineWidth=3,t.strokeRect(n+5,s+5,192,84),t.fillStyle=u,t.textAlign="center",t.textBaseline="middle",t.font='700 29px "Hind Siliguri",sans-serif',t.fillText(c,n+101,s+30,184),t.font='700 42px "Hind Siliguri",sans-serif',t.fillText(l,n+101,s+66,184)}plates(t,e){let n=this.V.length*2,s=new ii(.96,.455),r=new Float32Array(n*4);this.V.forEach((l,h)=>{let u=l.pi%10*204/2048,f=1-((l.pi/10|0)*96+94)/1824;for(let p of[0,1])r.set([u,f,202/2048,94/1824],(h*2+p)*4)}),s.setAttribute("iU",new si(r,4));let o=new _i(e);o.anisotropy=4;let a=new je({uniforms:{t:{value:o},uN:Ce.uN,uRect:Ce.uRect},vertexShader:"attribute vec4 iU;varying vec2 v;varying vec3 w;void main(){v=iU.xy+uv*iU.zw;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"uniform sampler2D t;uniform float uN;uniform vec4 uRect;varying vec2 v;varying vec3 w;void main(){if(w.x<uRect.x||w.x>uRect.z||w.z<uRect.y||w.z>uRect.w)discard;vec3 c=texture2D(t,v).rgb;gl_FragColor=vec4(c*mix(1.,.72,uN),.93);}"});this.plm=new Ni(s,a,n),this.plm.frustumCulled=!1,this.plm.instanceMatrix.setUsage(ns),t.add(this.plm);let c={car:[2.12,.5],micro:[2.33,.5],cng:[1.35,.42],rick:[1.27,.62],auto:[1.33,.5],bus:[4.88,.62],truck:[3.42,.8],moto:[.95,.5],amb:[2.5,.55]};this.V.forEach(l=>{l.po=c[l.k]})}glow(t,e){let n=(s,r,o,a)=>{let c=new ii(1,1);c.rotateX(-Math.PI/2);let l=o?Zh:wr,h=new je({uniforms:{c:{value:new ee(r)},a:{value:1},uRect:Ce.uRect,uG:Ce.uGrow},vertexShader:"varying vec2 v;varying vec3 w;void main(){v=uv*2.-1.;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"uniform vec3 c;uniform float a;uniform vec4 uRect;varying vec2 v;varying vec3 w;void main(){if(w.x<uRect.x||w.x>uRect.z||w.z<uRect.y||w.z>uRect.w)discard;float d=1.-smoothstep("+(o?"0.,1.":".55,1.")+",length(v));gl_FragColor=vec4(c,d*a);}",...l,depthTest:!0}),u=new Ni(c,h,s);return u.frustumCulled=!1,u.renderOrder=a,t.add(u),u};this.nV=this.V.length,this.sh=n(this.nV+this.P.length+9+this.air.length,"#4b4668",0,5),this.sh.material.uniforms.a.value=.34,this.sh.instanceMatrix.setUsage(ns),this.head=n(this.nV,"#ffdf9a",1,6),this.head.instanceMatrix.setUsage(ns),this.pool=n(e.lamps.length,"#ffc76b",1,6),e.lamps.forEach((s,r)=>sn(this.pool,r,s[0]+Math.cos(s[2])*1.8,.22,s[1]-Math.sin(s[2])*1.8,0,17))}rail(t,e){let n=this.mP,s=this.mL,r=0;for(;r<s.length-2&&t>s[r+1];)r++;let o=(t-s[r])/(s[r+1]-s[r]),a=(n[r+1][0]-n[r][0])/(s[r+1]-s[r]),c=(n[r+1][1]-n[r][1])/(s[r+1]-s[r]);return[n[r][0]+(n[r+1][0]-n[r][0])*o+c*e,n[r][1]+(n[r+1][1]-n[r][1])*o-a*e,Math.atan2(-c,a)]}coach(t,e){let n=this.rail(t-7,e),s=this.rail(t+7,e);return[(n[0]+s[0])/2,(n[1]+s[1])/2,Math.atan2(-(s[1]-n[1]),s[0]-n[0])]}eta(t){let e=this.trains[t>0?0:1];if(e.st==="dwell")return 0;let n=Math.abs(this.stop-(e.dir>0?-70:this.ml+70))/14.5+6;return e.st==="wait"?e.t+n:e.done?(e.dir>0?this.ml-e.s:e.s)/17+28+n:Math.abs(this.stop-e.s)/14.5+4}stroll(t,e){let n;if(e){n=null;let r=1e9;for(let o of this.walk){let a=o.P[o.P.length>>1],c=Math.hypot(a[0]-e[0],a[1]-e[1]);c<r&&(r=c,n=o)}}else{let r=ie()*this.ws,o=0;for(;this.wc[o]<r;)o++;n=this.walk[o]}t.d=n,t.s=ie()*n.len,t.dir=ie()<.5?1:-1,t.side=n.ow||ie()<.5?1:-1,t.off=n.w/2+(n.ty===0?.35+ie()*.85:n.ty===2?.8+ie()*1.4:-.3-ie()*.5);let s=this.at(n,t.s,t.off*t.side);t.x=s[0],t.z=s[1],t.h=s[2],t.tm=3+ie()*20,t.go=1}at(t,e,n){let s=t.L,r=t.P,o=0;for(;o<s.length-2&&e>s[o+1];)o++;let a=s[o+1]-s[o]||1,c=(e-s[o])/a,l=(r[o+1][0]-r[o][0])/a,h=(r[o+1][1]-r[o][1])/a;return[r[o][0]+(r[o+1][0]-r[o][0])*c+h*n,r[o][1]+(r[o+1][1]-r[o][1])*c-l*n,Math.atan2(-h,l)]}route(t,e,n,s){let r=new Map,o=new Map,a=[[0,t]];r.set(t,0);let c=u=>u.len/[9,7,7,5,3.6,3,3][u.ty]*(1+u.i*37%10*.02);for(;a.length;){let u=0;for(let y=1;y<a.length;y++)a[y][0]<a[u][0]&&(u=y);let[f,p]=a.splice(u,1)[0];if(p===e)break;if(!(f>r.get(p)))for(let y of this.out[p.b]||[]){if(y.u===p.u&&this.out[p.b].length>1||y.ty>n)continue;let _=f+c(y);_<(r.get(y)??1e9)&&(r.set(y,_),o.set(y,p),a.push([_,y]))}}if(!r.has(e))return null;let l=[e],h=e;for(;h!==t;)h=o.get(h),l.push(h);return l.reverse()}spawn(t,e){let n=t.k==="bus"||t.k==="truck",s=n||t.k==="micro"||t.k==="amb"||t.k==="car"&&t.i%3||t.k==="moto"&&t.i%2||t.k==="cng"&&t.i%2,r=n?3:5,o=null;for(let c=0;c<14&&!o;c++)if(s){let l=Jn(this.entMain.length?this.entMain:this.ent),h=Jn(this.exiMain);if(Math.hypot(l.P[0][0]-h.P[h.P.length-1][0],l.P[0][1]-h.P[h.P.length-1][1])<60)continue;o=this.route(l,h,r),o&&(t.from=this.arm(l,0),t.to=this.arm(h,1),t.thru=1)}else{let l=this.pool0=this.pool0||this.DE.filter(f=>f.big&&!f.jn&&f.ty!==6&&f.ty!==1),h=t.d&&!e?t.d:Jn(l),u=Jn(l);if(h===u)continue;o=this.route(h,u,r),o&&o.length<3&&(o=null),o&&(t.from=t.to=null,t.thru=0,t.dst=u.n)}if(o||(o=[Jn(this.entMain)],t.thru=1),t.r=o,t.ri=0,t.d=o[0],t.lane=n||t.k==="rick"?0:ie(),e){let c=0;for(let h of o)c+=h.len;let l=ie()*c*.9;for(;t.ri<o.length-1&&l>t.d.len;)l-=t.d.len,t.d=o[++t.ri];t.s=Math.min(l,t.d.len-.1)}else t.thru&&(t.s=0);let a=this.at(t.d,t.s,this.lo(t,t.d));(e||t.thru)&&(t.x=a[0],t.z=a[1],t.h=a[2]),t.v=t.vmax*.5}lo(t,e){let n=e.w;if(e.ow){let s=Math.max(1,Math.floor(n/3)),r=Math.min(s-1,Math.floor(t.lane*s));return s===1?0:n/2-n*(r+.5)/s}return n>8?n/2-(t.lane<.55?1.7:Math.min(4.6,n/2-1.6)):n*.24}green(t){return t<0||Math.floor(this.time/17)%2===t%2}step(t){this.time+=t;let e=this.V;for(let s of this.DE)s.v.length&&(s.v.length=0);for(let s of e)s.d.v.push(s);for(let s of e){let r=s.d,o=60,a=this.lo(s,r);for(let g of r.v)if(g!==s&&g.s>s.s-.01&&(g.s>s.s||g.id<s.id)&&Math.abs(this.lo(g,r)-a)<1.7){let v=g.s-s.s-(g.L+s.L)/2;v<o&&(o=v)}let c=s.r[s.ri+1],l=r.len-s.s;if(c&&l<34){let g=this.lo(s,c);for(let v of c.v)if(v!==s&&v.s<30&&Math.abs(this.lo(v,c)-g)<1.9){let b=l+v.s-(v.L+s.L)/2;b<o&&b>-2&&(o=b)}}let h=!1;if(s.ghost>0&&(s.ghost-=t,o=14),c&&c.jn&&!r.jn&&r.sig!==void 0&&!this.green(r.sig)){h=l<90;let g=l-9-s.L/2;g>-3&&g<o&&(o=g)}let u=s.vmax*[1,.8,.8,.7,.52,.4,.4][r.ty];if(r.jn&&(u=Math.min(u,6)),c&&l<12){let g=r.P,v=c.P,b=Math.atan2(g[g.length-1][1]-g[g.length-2][1],g[g.length-1][0]-g[g.length-2][0]),E=Math.atan2(v[1][1]-v[0][1],v[1][0]-v[0][0]),C=Math.abs(b-E);C>Math.PI&&(C=2*Math.PI-C),C>.5&&(u=Math.min(u,3.4))}u=Math.min(u,Math.max(0,(o-1.1)*.85)),s.v+=Math.max(-7*t,Math.min(2.4*t,u-s.v)),s.v<.02&&(s.v=0),s.v===0?(s.wait=(s.wait||0)+t,s.wait>(r.big&&l<120&&r.sig!==void 0?40:14)&&!h&&(s.ghost=3.5,s.wait=0)):s.wait=0;let f=s.v*t;for(s.s+=f,s.trip+=f;s.s>=s.d.len;)if(s.ri<s.r.length-1)s.s-=s.d.len,s.d=s.r[++s.ri];else{s.thru&&(s.gone=1),s.s=Math.min(s.s,s.d.len);let g=s.d;this.spawn(s,!1),s.thru||(s.d=s.r[0],s.s=s.d===g?s.d.len:0,s.d===g&&s.r.length>1&&(s.ri=1,s.d=s.r[1],s.s=0));break}let p=this.at(s.d,s.s,this.lo(s,s.d));s.gone&&(s.x=p[0],s.z=p[1],s.h=p[2],s.gone=0,s.left=this.time);let y=1-Math.exp(-t*5.5),_=s.x,m=s.z;s.x+=(p[0]-s.x)*y,s.z+=(p[1]-s.z)*y;let d=s.x-_,x=s.z-m;if(Math.hypot(d,x)>.004){let v=(s.v>.6?Math.atan2(-x,d):p[2])-s.h;v=Math.atan2(Math.sin(v),Math.cos(v)),s.h+=v*(1-Math.exp(-t*6))}}for(let s of this.P)s.still||(s.tm-=t,s.tm<0&&(s.go=s.go&&ie()<.3?0:1,s.tm=s.go?6+ie()*24:2+ie()*5),s.go&&this.stepWalk(s,t));for(let s of this.dogs)s.tm-=t,s.tm<0&&(s.st=ie()<.3?0:ie()<.75?1:2,s.tm=s.st===1?7+ie()*9:5+ie()*9),s.st===1&&this.stepWalk(s,t);this.fly(t);let n=this.trains;for(let s of n){if(s.t-=t,s.st==="wait")s.t<=0&&(s.st="run",s.s=s.dir>0?-118/2-12:this.ml+118/2+12,s.v=15,s.done=0,s.pax=600+(ie()*1200|0),s.trip=0);else if(s.st==="run"){let a=(this.stop-s.s)*s.dir,c=17;!s.done&&a>-1&&(c=Math.min(17,Math.sqrt(Math.max(0,2*.95*a)))),s.v+=Math.max(-1.3*t,Math.min(1*t,c-s.v)),!s.done&&a<.35&&(s.v=0,s.st="dwell",s.t=13,s.done=1),s.s+=s.v*t*s.dir,s.trip+=s.v*t,(s.dir>0&&s.s>this.ml+118/2+8||s.dir<0&&s.s<-118/2-8)&&(s.st="wait",s.t=s.ride?.5:22+ie()*8)}else s.t<=0&&(s.st="run");let o=this.rail(Math.max(0,Math.min(this.ml,s.s)),0);s.x=o[0],s.z=o[1],s.y=hs+1.6,s.h=o[2]+(s.dir<0?Math.PI:0)}}stepWalk(t,e){let n=t.d;if(t.s+=t.sp*e*t.dir,t.trip+=t.sp*e,t.s>n.len||t.s<0){let u=t.dir>0?n.b:n.a,f=this.DE.filter(y=>(y.a===u||y.b===u)&&y!==n&&y.u!==n.u&&y.big&&!y.jn&&y.ty!==1&&y.ty!==0==(n.ty!==0)),p=t.home&&Math.hypot(t.x-t.home[0],t.z-t.home[1])>90;if(f.length&&ie()<.8&&!p){let y=Jn(f);t.d=y,t.dir=y.a===u?1:-1,t.s=t.dir>0?0:y.len,t.side=y.ow?1:t.side,t.off=y.w/2+(y.ty===0?.9+ie()*2.2:y.ty===2?1+ie():-.3-ie()*.5)}else t.dir*=-1,t.s=Math.max(0,Math.min(n.len,t.s))}let s=this.at(t.d,Math.max(0,Math.min(t.d.len,t.s)),t.off*t.side),r=1-Math.exp(-e*3),o=s[0]-t.x,a=s[1]-t.z,c=Math.min(1,2.6*t.sp*e/(Math.hypot(o,a)*r+1e-6));t.x+=o*r*c,t.z+=a*r*c;let h=s[2]+(t.dir<0?Math.PI:0)-t.h;h=Math.atan2(Math.sin(h),Math.cos(h)),t.h+=h*(1-Math.exp(-e*5))}sync(t,e=0){let s=0;for(let c of this.V){sn(c.m,c.i,c.x,.16,c.z,c.h,c.scale);let l=Math.cos(c.h),h=Math.sin(c.h),u=c.po,f=c.scale;sn(this.plm,c.id*2,c.x+l*(u[0]+.03)*f,.16+u[1]*f,c.z-h*(u[0]+.03)*f,c.h+Math.PI/2,1),sn(this.plm,c.id*2+1,c.x-l*(u[0]+.03)*f,.16+u[1]*f,c.z+h*(u[0]+.03)*f,c.h-Math.PI/2,1);let p=c.k==="bus"||c.k==="truck"?3.3:c.k==="moto"?1:2.2;this.mat(this.sh,s++,c.x,c.z,c.h,c.L*1.14,p),t>.02&&this.mat(this.head,c.id,c.x+l*(c.L*.5+3.6),c.z-h*(c.L*.5+3.6),c.h,c.k==="rick"?.01:9,4.2,.2)}for(let c of this.P)sn(c.m,c.i,c.x,c.y||.16,c.z,c.h,c.scale),c.m.geometry.attributes.iMv.array[c.i]=c.still||!c.go?0:1,c.y?this.mat(this.sh,s++,0,0,0,.001,.001):this.mat(this.sh,s++,c.x,c.z,0,.95,.95);for(let c of this.dogs)sn(c.m,c.i,c.x,.16,c.z,c.h,c.scale,c.st===0?c.scale*.62:c.scale),c.m.geometry.attributes.iMv.array[c.i]=c.st===1?1:0,this.mat(this.sh,s++,c.x,c.z,c.h,1.5,.8);let r=0,o=0,a=this.hide||[-1,-1];for(let c of this.trains){let l=c.st!=="wait",h=c.dir>0?2.1:-2.1;for(let u=0;u<6;u++){let f=c.s+(u-2.5)*19.8,p=u===0||u===5,y=u===0?-1:1;if(l&&r!==a[0]){let _=this.coach(f,h);sn(this.cm,r,_[0],hs,_[1],_[2],1)}else sn(this.cm,r,0,-99,0,0,.001);if(p){if(l&&o!==a[1]){let _=this.coach(f,h);sn(this.nm,o,_[0]+Math.cos(_[2])*y*10.2,hs,_[1]-Math.sin(_[2])*y*10.2,_[2]+(y<0?Math.PI:0),1)}else sn(this.nm,o,0,-99,0,0,.001);o++}r++}}for(let c of this.air){let l=c.g;if(l.visible=c.st==="fly",l.visible){l.position.set(c.x,c.y,c.z),l.rotation.set(0,0,0),l.rotateY(c.h),l.rotateZ(c.pit),l.rotateX(c.bank),l.scale.setScalar(c.sc);for(let h of c.rot)h.rotateY(c.spin);for(let h of c.rot2)h.rotateZ(c.spin);this.mat(this.sh,s++,c.x+c.y*.2,c.z-c.y*.2,c.h,c.ty==="heli"?12:44,c.ty==="heli"?7:30)}else this.mat(this.sh,s++,0,0,0,.001,.001)}for(let c in this.meshes)this.meshes[c].instanceMatrix.needsUpdate=!0;for(let c in this.pm)this.pm[c].instanceMatrix.needsUpdate=!0,this.pm[c].geometry.attributes.iMv.needsUpdate=!0;this.dm.instanceMatrix.needsUpdate=!0,this.dm.geometry.attributes.iMv.needsUpdate=!0,this.cm.instanceMatrix.needsUpdate=this.nm.instanceMatrix.needsUpdate=this.plm.instanceMatrix.needsUpdate=this.sh.instanceMatrix.needsUpdate=!0,this.head.visible=this.pool.visible=t>.02,this.head.material.uniforms.a.value=t*.5,this.pool.material.uniforms.a.value=t*(.34+e*.4),t>.02&&(this.head.instanceMatrix.needsUpdate=!0),this.sh.material.uniforms.a.value=.34*(1-t*.5)}mat(t,e,n,s,r,o,a,c=.19){let l=t.instanceMatrix.array,h=e*16,u=Math.cos(r),f=Math.sin(r);l[h]=u*o,l[h+1]=0,l[h+2]=-f*o,l[h+3]=0,l[h+4]=0,l[h+5]=1,l[h+6]=0,l[h+7]=0,l[h+8]=f*a,l[h+9]=0,l[h+10]=u*a,l[h+11]=0,l[h+12]=n,l[h+13]=c,l[h+14]=s,l[h+15]=1}sky(t){let e=[{ty:"heli",reg:"S2-KAK",col:"#ef6a5a",op:["\u0995\u09BE\u0995 \u09B9\u09C7\u09B2\u09BF \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8","Kaak Heli Service"],job:["\u099F\u09CD\u09B0\u09BE\u09AB\u09BF\u0995 \u09A6\u09C7\u0996\u099B\u09C7","watching the traffic"],crew:[["\u09AA\u09BE\u0987\u09B2\u099F","Pilot","\u0995\u09CD\u09AF\u09BE\u09AA\u09CD\u099F\u09C7\u09A8 \u0986\u09B0\u09BF\u09AB \u09B9\u09BE\u09B8\u09A8\u09BE\u09A4","Capt. Arif Hasnat","KH-\u09E7\u09E6\u09E7"],["\u09B8\u09B9-\u09AA\u09BE\u0987\u09B2\u099F","Co-pilot","\u09A8\u09BE\u09AC\u09BF\u09B2\u09BE \u09B0\u09B9\u09BF\u09AE","Nabila Rahim","KH-\u09E7\u09E7\u09EA"]],t:9},{ty:"heli",reg:"S2-CIL",col:"#5b9bc4",op:["\u099A\u09BF\u09B2 \u098F\u09AD\u09BF\u09AF\u09BC\u09C7\u09B6\u09A8","Cheel Aviation"],job:["\u0986\u0995\u09BE\u09B6 \u09A5\u09C7\u0995\u09C7 \u099B\u09AC\u09BF \u09A4\u09C1\u09B2\u099B\u09C7","filming from the air"],crew:[["\u09AA\u09BE\u0987\u09B2\u099F","Pilot","\u0995\u09CD\u09AF\u09BE\u09AA\u09CD\u099F\u09C7\u09A8 \u09A4\u09BE\u09A8\u09BF\u09AF\u09BC\u09BE \u09B8\u09B0\u0995\u09BE\u09B0","Capt. Tania Sarkar","CA-\u09E6\u09ED"],["\u0995\u09CD\u09AF\u09BE\u09AE\u09C7\u09B0\u09BE","Camera","\u09B0\u09BE\u0995\u09BF\u09AC \u09AE\u09CB\u09B2\u09CD\u09B2\u09BE","Rakib Molla","CA-\u09E8\u09E9"]],t:58},{ty:"plane",reg:"S2-DOS",col:"#1c7a5c",op:["\u098F\u09AF\u09BC\u09BE\u09B0 \u09A6\u09B6 \u09A8\u09AE\u09CD\u09AC\u09B0","Air Dosh Number"],job:["\u09AB\u09CD\u09B2\u09BE\u0987\u099F \u09A1\u09BF\u098F\u09A8 \u09E7\u09E6, \u09A8\u09BE\u09AE\u09BE\u09B0 \u09AA\u09A5\u09C7","flight DN 10, on its way down"],crew:[["\u0995\u09CD\u09AF\u09BE\u09AA\u09CD\u099F\u09C7\u09A8","Captain","\u0987\u09AE\u09B0\u09BE\u09A8 \u09B6\u09BF\u0995\u09A6\u09BE\u09B0","Imran Shikder","DN-\u09E6\u09E6\u09E7"],["\u09AB\u09BE\u09B0\u09CD\u09B8\u09CD\u099F \u0985\u09AB\u09BF\u09B8\u09BE\u09B0","First officer","\u09B8\u09BE\u09A6\u09BF\u09AF\u09BC\u09BE \u099C\u09BE\u09B9\u09BE\u09A8","Sadia Jahan","DN-\u09E6\u09E7\u09EE"],["\u0995\u09C7\u09AC\u09BF\u09A8 \u0995\u09CD\u09B0\u09C1","Cabin crew","\u09B0\u09C1\u09AE\u09BF \u09B9\u0995","Rumi Haque","DN-\u09E7\u09E6\u09EB"],["\u0995\u09C7\u09AC\u09BF\u09A8 \u0995\u09CD\u09B0\u09C1","Cabin crew","\u09AA\u09B2\u09BE\u09B6 \u09A6\u09A4\u09CD\u09A4","Palash Datta","DN-\u09E7\u09E7\u09E6"]],t:26}];this.air=e.map((n,s)=>{let r=n.g=new wn,o=An({defs:{WIN:1}}),a=(l,h)=>{let u=new ye(ou[l](n.col).build(),o);return u.frustumCulled=!1,h.add(u),u};if(a(n.ty,r),n.rot=[],n.rot2=[],n.ty==="heli"){let l=new wn;l.position.set(.2,3.15,0),a("rotor",l),r.add(l),n.rot.push(l);let h=new wn;h.position.set(-6.4,2.5,.3),a("tail",h),r.add(h),n.rot2.push(h)}let c=n.ty==="heli"?[-3.6,1.93,.27,2.6,.5]:[6.5,2.75,1.97,7.5,1.2];return r.add(tr([1,-1].map(l=>({t:n.ty==="heli"?n.reg:"\u098F\u09AF\u09BC\u09BE\u09B0 \u09A6\u09B6 \u09A8\u09AE\u09CD\u09AC\u09B0",x:c[0],y:c[1],z:c[2]*l,w:c[3],h:c[4],r:l>0?0:Math.PI,bg:n.ty==="heli"?n.col:"#ffffff",fg:n.ty==="heli"?"#ffffff":n.col})).concat(n.ty==="heli"?[]:[1,-1].map(l=>({t:n.reg,x:-12.5,y:2.75,z:1.75*l,w:4.2,h:.8,r:l>0?0:Math.PI,bg:"#ffffff",fg:"#26262e"}))),512,256,80)),r.visible=!1,t.add(r),Object.assign(n,{kind:"a",id:s,st:"wait",sc:n.ty==="heli"?1.7:1.35,spd:n.ty==="heli"?30:74,x:0,y:200,z:0,h:0,pit:0,bank:0,trip:0,spin:0,pax:n.ty==="plane"?132:2})})}launch(t){let e=ie()*6.283,n=(c,l,h)=>new B(c,l,h),s=[-60,-30],r;if(t.ty==="plane"){let c=2.36+(ie()-.5)*.5,l=(ie()-.5)*420,h=[Math.cos(c),Math.sin(c)],u=[-h[1],h[0]],f=(p,y,_=0)=>n(s[0]+h[0]*p+u[0]*(l+_),y,s[1]+h[1]*p+u[1]*(l+_));r=[f(-2300,420),f(-900,330,30),f(300,270,30),f(1300,220),f(2400,170,-60)]}else{let c=[[-4,-16],[-513,3],[120,-330],[-20,210]][ie()*4|0],l=84+ie()*40,h=58+ie()*40;r=[n(s[0]+Math.cos(e)*1250,l+60,s[1]+Math.sin(e)*1250),n(s[0]+Math.cos(e)*620,l+20,s[1]+Math.sin(e)*620)];let u=e+.7;for(let p=0;p<=7;p++){let y=u+p*.785;r.push(n(c[0]+Math.cos(y)*h,l,c[1]+Math.sin(y)*h))}let f=u+7*.785+.5;r.push(n(s[0]+Math.cos(f)*700,l+25,s[1]+Math.sin(f)*700),n(s[0]+Math.cos(f)*1350,l+80,s[1]+Math.sin(f)*1350))}t.path=new Po(r,!1,"centripetal"),t.path.arcLengthDivisions=300,t.len=t.path.getLength(),t.s=0,t.trip=0,t.st="fly",t.v=t.spd,t.bank=t.pit=0;let o=t.path.getPointAt(0),a=t.path.getTangentAt(0);t.x=o.x,t.y=o.y,t.z=o.z,t.h=Math.atan2(-a.z,a.x)}fly(t){for(let e of this.air){if(e.st==="wait"){e.t-=t,e.t<=0&&this.launch(e);continue}if(e.s+=e.v*t,e.trip+=e.v*t,e.spin=t*24,e.s>=e.len){e.st="wait",e.t=e.ty==="heli"?40+ie()*50:55+ie()*60;continue}let n=e.s/e.len,s=e.path.getPointAt(n),r=e.path.getTangentAt(n);e.x=s.x,e.y=s.y,e.z=s.z;let a=Math.atan2(-r.z,r.x)-e.h;a=Math.atan2(Math.sin(a),Math.cos(a));let c=a/Math.max(t,.001);e.h+=a;let l=1-Math.exp(-t*1.6);e.bank+=(Math.max(-.42,Math.min(.42,-c*(e.ty==="heli"?.55:2.2)))-e.bank)*l,e.pit+=((e.ty==="heli"?-.1:r.y*.6+.03)-e.pit)*l,e.y+=e.ty==="heli"?Math.sin(this.time*1.1+e.id)*.8:0}}nextTrain(){let t=1e9,e=1;for(let n of this.trains){let s=n.st==="wait"?n.t+46:n.done?n.st==="dwell"?0:1e9:Math.max(1,Math.abs(this.stop-n.s)/14+6);s<t&&(t=s,e=n.dir)}return[t,e]}};var ve=.84,Qo=3.1,Yc=[-7.2,-2.4,2.4,7.2],ux="#a9e650",ta="#f8f7fb",bi="#c3c9d0",us="#17614a",xu=B,Or=["#ef6a5a","#5b9bc4","#f6cb4f","#69b08d","#e58fb0","#f29a56","#8f7fc0","#fffdf4","#3f6f9c","#7d2742"],er=[["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0","Uttara North"],["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0","Uttara Center"],["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u09A6\u0995\u09CD\u09B7\u09BF\u09A3","Uttara South"],["\u09AA\u09B2\u09CD\u09B2\u09AC\u09C0","Pallabi"],["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E7","Mirpur 11"],["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6","Mirpur 10"],["\u0995\u09BE\u099C\u09C0\u09AA\u09BE\u09A1\u09BC\u09BE","Kazipara"],["\u09B6\u09C7\u0993\u09A1\u09BC\u09BE\u09AA\u09BE\u09A1\u09BC\u09BE","Shewrapara"],["\u0986\u0997\u09BE\u09B0\u0997\u09BE\u0981\u0993","Agargaon"],["\u09AC\u09BF\u099C\u09AF\u09BC \u09B8\u09B0\u09A3\u09BF","Bijoy Sarani"],["\u09AB\u09BE\u09B0\u09CD\u09AE\u0997\u09C7\u099F","Farmgate"],["\u0995\u09BE\u09B0\u0993\u09AF\u09BC\u09BE\u09A8 \u09AC\u09BE\u099C\u09BE\u09B0","Karwan Bazar"],["\u09B6\u09BE\u09B9\u09AC\u09BE\u0997","Shahbagh"],["\u09A2\u09BE\u0995\u09BE \u09AC\u09BF\u09B6\u09CD\u09AC\u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC","Dhaka University"],["\u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6 \u09B8\u099A\u09BF\u09AC\u09BE\u09B2\u09AF\u09BC","Bangladesh Secretariat"],["\u09AE\u09A4\u09BF\u099D\u09BF\u09B2","Motijheel"]],fx=["#8a5a3c","#a5714b","#74492f","#b98358"],ea=(i,t,e,n,s,r={})=>{let o=r.skin||fx[Math.abs(Math.round(t*7+n*13))%4];if(r.sit){let h=r.sit;if(r.lady)i.cyl(t,e+.06,n+h*.36,.24,.2,.42,8,s),i.box(t,e+.42,n+h*.2,.36,.16,.46,s);else for(let u of[.1,-.1])i.box(t+u,e,n+h*.42,.13,.46,.14,"#4d5570"),i.box(t+u,e+.42,n+h*.2,.15,.15,.5,"#4d5570");i.cyl(t,e+.46,n,.22,.14,.58,8,s),i.blob(t,e+1.2,n,.145,.16,.145,o,0,1),r.lady?i.blob(t,e+1.23,n-h*.035,.165,.175,.165,r.scarf||s,0,1):i.blob(t,e+1.28,n-h*.02,.155,.11,.155,"#26202a",0,1);return}r.lady?i.cyl(t,e,n,.28,.14,1.3,9,s):(i.cyl(t,e,n,.17,.16,.78,8,"#4d5570"),i.cyl(t,e+.72,n,.23,.13,.62,8,s)),i.blob(t,e+1.47,n,.145,.16,.145,o,0,1);let a=r.h||0,c=-Math.cos(a)*.035,l=Math.sin(a)*.035;r.lady?i.blob(t+c,e+1.5,n+l,.168,.18,.168,r.scarf||"#f6f0e6",0,1):i.blob(t+c,e+1.55,n+l,.155,.115,.155,"#26202a",0,1)},dx=(i,t,e,n)=>{let s=(o,a,c)=>[t+c,e+Math.cos(o)*a,n+Math.sin(o)*a];for(let o=0;o<9;o++){let a=o/9*6.2832,c=(o+1)/9*6.2832;i.quad(s(a,.055,.008),s(c,.055,.008),s(c,.082,.008),s(a,.082,.008),"#ffffff",{id:.37}),i.quad(s(c,.055,-.008),s(a,.055,-.008),s(a,.082,-.008),s(c,.082,-.008),"#ffffff",{id:.37})}},ia=i=>{let t=new ye(i.build(),An({defs:{WIN:1,ROOM:1}}));return t.frustumCulled=!1,t};function px(){let i=new Yt,t=[[-9.55,-7.9],[-6.5,-3.1],[-1.7,1.7],[3.1,6.5],[7.9,9.55]];i.box(0,ve-.06,0,19.2,.06,2.7,"#d9d6e2"),i.box(0,Qo,0,19.2,.06,2.8,"#fbfafd",{bot:1});for(let e of[1,-1]){for(let[n,s]of t){let r=(n+s)/2,o=s-n;i.box(r,ve,e*1.38,o,.92,.08,ta),i.box(r,2.56,e*1.38,o,.56,.08,ta);for(let a of[n+.06,s-.06])i.box(a,1.74,e*1.38,.12,.84,.08,"#eceaf2");if(o>3){i.box(r,ve,e*1.18,o-.1,.38,.32,"#e2dfea");for(let a=0;a<7;a++){let c=r-1.41+a*.47;i.box(c,ve+.38,e*1.08,.45,.07,.5,ux),i.box(c,ve+.45,e*1.31,.45,.46,.07,"#94da3e")}for(let a of[n,s])i.box(a,ve+.32,e*1.08,.04,.78,.52,"#fdfcff"),i.cyl(a,ve,e*.82,.022,.022,Qo-ve,7,bi)}}for(let n of Yc){for(let s of[-.35,.35]){i.box(n+s,ve,e*1.39,.69,.92,.05,"#eceaf2");for(let r of[-.31,.31])i.box(n+s+r,ve+.92,e*1.39,.07,.84,.05,"#eceaf2")}i.box(n,2.6,e*1.37,1.38,.52,.1,"#fdfcff"),i.box(n,ve,e*1.13,1.36,.012,.1,"#f6cb4f")}i.cyl(-9.2,2.62,e*.62,.02,.02,18.4,6,bi,{axis:"x"});for(let n=-8.9;n<9;n+=.52)i.box(n,2.4,e*.62,.02,.22,.03,"#efeaf6"),dx(i,n,2.33,e*.62);i.box(0,3.04,e*.5,18.8,.06,.13,"#fffef0",{win:5});for(let n of[1,-1])i.box(n*9.58,ve,e*.96,.08,Qo-ve,.82,ta)}for(let e of[-4.8,0,4.8])i.cyl(e,ve,0,.022,.022,Qo-ve,7,bi),i.box(e+1.2,3.05,0,1.5,.05,.4,"#e2dfea");for(let e of[1,-1])i.box(e*9.58,ve,0,.06,1,1.1,"#eceaf2"),i.box(e*9.58,ve+1,0,.05,.85,1.1,"#bcd9e4"),i.box(e*9.58,ve+1.85,0,.08,.42,1.1,ta);return ia(i)}function mx(i){let t=new Yt,e=Lr(700+i*31),n=()=>i===1||e()<.42,s=()=>Or[e()*Or.length|0],r=()=>["#f6f0e6","#e58fb0","#7fb3cf","#3a3646","#f6cb4f"][e()*5|0];for(let o of[-4.8,0,4.8])for(let a of[1,-1])for(let c=0;c<7;c++)e()<(o===0?.2:.62)&&ea(t,o-1.41+c*.47,ve,a*1.08,s(),{sit:-a,lady:n(),scarf:r()});for(let o=0;o<7;o++){let a=[-8.4,-6.9,-5.4,3.3,5.2,6.8,8.3][o]+e()*.5;e()<.75&&ea(t,a,ve,(e()<.5?1:-1)*(.42+e()*.2),s(),{lady:n(),scarf:r(),h:e()*6})}return ia(t)}function gx(){let i=new Yt,t="#5a6377",e="#eef0f3";i.box(9.6,ve-.06,0,3.1,.06,2.75,"#8d93a3"),i.box(9.6,2.98,0,3.1,.06,2.8,"#f3f4f7",{bot:1}),i.box(8.05,ve,0,.08,2.2,2.75,e);for(let n of[1,-1]){i.box(9.6,ve,n*1.38,3.1,1,.08,e),i.box(9.6,2.66,n*1.38,3.1,.34,.08,e);for(let s of[8.2,9.55])i.box(s,1.8,n*1.38,.16,.9,.08,e);i.box(11,1.55,n*1.3,.14,1.45,.16,"#dfe3e8")}i.box(11.05,ve,0,.1,.78,2.75,e),i.box(11.02,2.74,0,.14,.26,2.75,"#dfe3e8"),i.box(10.55,ve,0,.95,.66,2.55,t,{top:"#707a90"}),i.box(10.78,1.5,0,.42,.16,2.5,"#4b5263",{top:"#667087"});for(let n of[-.5,.28])i.box(10.5,1.5,n,.08,.38,.66,"#2f3543");i.box(10.25,1.5,.92,.3,.05,.26,"#3b4252"),i.box(10.27,1.55,.92,.05,.17,.05,bi),i.box(10.27,1.71,.92,.09,.09,.17,"#d8433a");for(let n=0;n<6;n++)i.cyl(10.22+n%2*.11,1.5,-1.12+(n/2|0)*.12,.032,.032,.03,8,["#69b08d","#f6cb4f","#ef6a5a"][n%3]);return i.box(10.2,1.5,-.1,.16,.03,.5,"#3b4252"),ia(i)}var na=class{constructor(t,e,n,s,r,o){Object.assign(this,{scene:t,T:e,sim:n,D:s,cam:r,api:o,on:null,yaw:0,pitch:0,yv:0,pv:0,p:new xu,keys:{},mv:0,veil:0,blink:0,tm:0}),this.car=new wn,this.car.visible=!1,t.add(this.car),this.m4=new be,this.buildStation()}buildStation(){let t=this.T.st,e=t.L/2-2,n=new Yt,s=[],r=Math.cos(t.r),o=Math.sin(t.r);this.H=e,this.w=(x,g)=>[t.cx+x*r+g*o,t.cz-x*o+g*r],this.l=(x,g)=>(x-=t.cx,g-=t.cz,[x*r-g*o,x*o+g*r]);let a=x=>{let g=this.w(x.x,x.z);s.push({...x,x:g[0],z:g[1],r:t.r+x.r})},c={bg:us,fg:"#ffffff"},l={bg:"#fffdf4",fg:"#2b2940"};n.xf(t.cx,0,t.cz,t.r);for(let x of[1,-1]){for(let v=0;v<10;v++){let b=-7.6+v*1.7;if(n.box(x*24,7.4,b,1.7,1.02,.3,"#eef0f2",{top:"#cfd6da"}),n.box(x*24.6,7.4+1.02,b,.28,.06,.2,v%2?"#69d08d":"#ef6a5a",{win:5}),v<9)for(let E of[.32,-.32])n.box(x*24,7.4+.35,b+.85+E*1.25,.05,.55,.42,"#ef8a7a")}for(let v of[10,-10])n.box(x*24,7.4,v,.08,1.1,3.6,"#dcebee"),n.box(x*24,7.4+1.1,v,.12,.07,3.6,bi);for(let v=0;v<4;v++){let b=x*(34+v*2.5);n.box(b,7.4,-11.3,1.7,2.1,.7,"#c3c9ce"),n.box(b,7.4+1.05,-10.93,1.5,.1,.16,"#9aa3aa"),n.box(b-.25,7.4+1.22,-10.94,.62,.44,.04,"#d9f1fb",{win:5}),n.box(b+.42,7.4+1.2,-10.94,.3,.3,.04,"#2f3543"),n.box(b,7.4+.55,-10.94,1.3,.3,.04,us),a({t:"\u099F\u09BF\u0995\u09C7\u099F \u09AC\u09BF\u0995\u09CD\u09B0\u09AF\u09BC \u09AE\u09C7\u09B6\u09BF\u09A8",e:"Ticket Vending Machine",x:b,y:7.4+1.9,z:-10.92,w:1.64,h:.34,r:0,...c})}n.box(x*38,7.4,10.6,9,1.05,2,"#f7f5ee",{top:"#e2dfea"}),n.box(x*38,7.4+2.3,10.4,9.4,.6,2.5,us);for(let v=-2;v<=2;v++)n.box(x*38+v*2.2,7.4+1.05,9.7,.1,1.25,.1,bi);for(let v of[-1.5,.5])ea(n,x*38+v*2.2,7.4,11,"#69b08d",{lady:v<0,scarf:"#fffdf4"});a({t:"\u099F\u09BF\u0995\u09C7\u099F \u0995\u09BE\u0989\u09A8\u09CD\u099F\u09BE\u09B0",e:"Ticket Office",x:x*38,y:7.4+2.6,z:9.13,w:6,h:.52,r:Math.PI,...c}),a({t:"\u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE\u09C7 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE\u09B0 \u09AA\u09A5",e:"To the platforms",x:x*25.2,y:10,z:0,w:5.4,h:.8,r:x*Math.PI/2,...c}),a({t:"\u09AC\u09C7\u09B0 \u09B9\u0993\u09AF\u09BC\u09BE\u09B0 \u09AA\u09A5",e:"Way out",x:x*22.8,y:10,z:0,w:4.2,h:.8,r:-x*Math.PI/2,bg:"#f6cb4f",fg:"#2b2940"});for(let v of[1,-1]){let E=me[1]-me[0];for(let G=0;G<22;G++){let M=x*(me[1]-(G+.5)*E/22),A=(G+1)*5.5/22;n.box(M,7.4+A-.3,v*8.7,E/22+.02,.3,.95,"#f3f1ea",{bot:1}),n.box(M,7.4+A-.3,v*7.7,E/22+.02,.3,.95,G%2?"#8b93a5":"#7b8397",{bot:1})}for(let G of[7.22,8.2,9.18]){let M=(P,Q)=>[x*P,Q,v*G],A=[M(me[1],7.5),M(me[0],13),M(me[0],13.9),M(me[1],8.4)];n.quad(A[0],A[1],A[2],A[3],"#dcebee",{id:.4}),n.quad(A[1],A[0],A[3],A[2],"#dcebee",{id:.4})}n.box(x*(me[0]+me[1])/2,12.9,v*7.12,E,1.05,.07,"#dcebee"),n.box(x*(me[0]+me[1])/2,12.9,v*9.28,E,1.05,.07,"#dcebee"),n.box(x*(me[1]+.05),12.9,v*8.2,.07,1.05,2.2,"#dcebee");let C=v<0?["\u09AE\u09A4\u09BF\u099D\u09BF\u09B2 \u0985\u09AD\u09BF\u09AE\u09C1\u0996\u09C0","Towards Motijheel"]:["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0 \u0985\u09AD\u09BF\u09AE\u09C1\u0996\u09C0","Towards Uttara North"];a({t:C[0],e:C[1],x:x*17.4,y:10.1,z:v*8.2,w:3.6,h:.7,r:x*Math.PI/2,...l})}n.box(x*58,7.4,-11.2,4,2.6,1.4,"#ef8a45",{top:"#fffdf4"}),n.box(x*58,7.4+.95,-10.45,3.6,1.1,.06,"#dcebee");for(let v=0;v<8;v++)n.box(x*58-1.5+v*.42,7.4+1.05,-10.7,.26,.3+v%3*.1,.2,Or[v]);a({t:"\u099A\u09BE \u0993 \u09A8\u09BE\u09B8\u09CD\u09A4\u09BE",e:"Tea and snacks",x:x*58,y:7.4+2.3,z:-10.4,w:3.4,h:.5,r:0,bg:"#fffdf4",fg:"#c4362f"})}for(let x=-73.7;x<75;x+=13.4)for(let g of[5.9,-5.9])n.cyl(x,7.4,g,.42,.42,4.1,12,"#f7f5ee",{cap:!1});for(let x=-72;x<74;x+=8)for(let g of[3.2,-3.2,10.4,-10.4])n.box(x,Math.abs(g)<4?10.3:11.4,g,4.6,.07,.22,"#fffef0",{win:5,bot:1});a({t:"line",x:0,y:9.1,z:-11.75,w:26,h:2,r:0,bg:"#fffdf4",fg:us,draw:(x,g,v,b,E)=>{x.fillStyle=us,x.textAlign="left",pn(x,"\u098F\u09AE\u0986\u09B0\u099F\u09BF \u09B2\u09BE\u0987\u09A8 \u09EC",g+20,v+E*.16,400,E*.2),x.textAlign="center",x.fillRect(g+50,v+E*.52,b-100,E*.05),er.forEach((C,G)=>{let M=g+50+G*(b-100)/15;x.fillStyle=G===5?"#d8433a":"#fff",x.strokeStyle=us,x.lineWidth=4,x.beginPath(),x.arc(M,v+E*.545,G===5?11:7,0,7),x.fill(),x.stroke(),x.fillStyle=G===5?"#d8433a":"#2b2940",pn(x,C[0],M,v+E*(G%2?.82:.36),b/9,G===5?21:16)})}});let h=new Set;for(let x=0;x<6;x++)for(let g of Yc)h.add(+((x-2.5)*19.8+g).toFixed(2));let u=[...h].sort((x,g)=>x-g);for(let x of[1,-1]){let g=-64,v=(b,E)=>{E-b<.3||(n.box((b+E)/2,12.9,x*4.62,E-b,.55,.14,"#eef0f2"),n.box((b+E)/2,13.45,x*4.62,E-b,.85,.06,"#d9ecf3"),n.box((b+E)/2,14.3,x*4.62,E-b,.08,.14,bi))};for(let b of u)v(g,b-.95),n.box(b,12.9,x*4.6,1.8,1.3,.06,"#f7fafb"),n.box(b,13.45,x*4.6,1.5,.55,.09,"#c9e4ee"),n.box(b,12.91,x*5.5,1.8,.03,.44,"#69b08d"),g=b+.95;v(g,64);for(let b of[-52,-38,-26,26,38,52]){n.box(b,13.3,x*9.9,2.6,.09,.5,"#5aa7a0"),n.box(b,13.4,x*10.12,2.6,.5,.07,"#5aa7a0");for(let E of[1,-1])n.box(b+E,12.9,x*9.9,.1,.4,.4,bi);ea(n,b+.6,12.9,x*9.95,Or[Math.abs(b)%9],{sit:-x,lady:b<0,scarf:"#f6f0e6"})}for(let b of[-60,-31,31,60])a({t:"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6",e:"Mirpur 10",x:b,y:15.6,z:x*7.4,w:4.6,h:.95,r:Math.PI/2,both:1,...c}),n.box(b,16.1,x*7.4,.08,2.6,.08,bi);for(let b of[-68,68])a({t:x<0?"\u09AE\u09A4\u09BF\u099D\u09BF\u09B2":"\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0",e:x<0?"Motijheel":"Uttara North",x:b,y:14.9,z:x*11.7,w:5,h:1.1,r:x>0?Math.PI:0,...l})}n.M=null;let f=this.station=new wn;f.add(ia(n),tr(s,2048,1024,112)),this.scene.add(f);let p=(x,g)=>g.map(([v,b])=>{let E=this.w(v,x*7.4);return{x:E[0]+Math.sin(t.r+b)*.08,y:15.4,z:E[1]+Math.cos(t.r+b)*.08,w:3.4,h:.9,r:t.r+b}}),y=[[-18,Math.PI/2],[-18,-Math.PI/2],[18,Math.PI/2],[18,-Math.PI/2],[45,Math.PI/2],[45,-Math.PI/2],[-45,Math.PI/2],[-45,-Math.PI/2]];this.led=[-1,1].map(x=>{let g=new Bi(512,136,p(x,y));return f.add(g.mesh),g}),this.clock=new Bi(256,256,[-1,1].flatMap(x=>[[-10,1],[-10,-1]].map(([g,v])=>{let b=this.w(g,x*6.2),E=t.r+v*Math.PI/2;return{x:b[0]+Math.sin(E)*.07,y:15.7,z:b[1]+Math.cos(E)*.07,w:1.3,h:1.3,r:E}}))),f.add(this.clock.mesh);let _=this.api.lite?14:26;this.cr=[],this.cm={person:Fn(xn.person().build(1),_,this.scene,{defs:{INST:1,SWING:1,ROOM:1},dyn:1}),woman:Fn(xn.woman().build(1),_,this.scene,{defs:{INST:1,SWING:1,ROOM:1},dyn:1})};let m=Lr(77),d={person:0,woman:0};for(let x=0;x<_;x++){let g=x%2?"woman":"person",v=m()<.5?1:-1,b=m()<.5?1:-1,E=-6.75+(m()*9|0)*1.7,C=b*(x%3?8.7:7.7),G=(m()-.5)*90,M=[[v*(56+m()*12),7.4,(m()-.5)*18],[v*(34+m()*8),7.4,m()<.5?-9.6:8.2],[v*28,7.4,E],[v*21,7.4,E],[v*me[1],7.4,C],[v*me[0],12.9,C],[v*2.6,12.9,b*6.3],[G,12.9,b*(5.9+m()*.8)]],A=new ee(Or[m()*10|0]);this.cm[g].geometry.attributes.iCol.setXYZ(d[g],A.r,A.g,A.b),this.cr.push({m:this.cm[g],i:d[g]++,L:M,s:m()*7,d:m()<.5?1:-1,v:1.05+m()*.4,w:0,h:0})}for(let x in this.cm)this.cm[x].count=d[x]}crowd(t){for(let e of this.cr){let n=Math.max(0,Math.min(e.L.length-2,Math.floor(e.s))),s=e.L[n],r=e.L[n+1],o=Math.hypot(r[0]-s[0],r[1]-s[1],r[2]-s[2])||1;e.w>0?e.w-=t:(e.s+=e.d*e.v*t/o,(e.s>=e.L.length-1||e.s<=0)&&(e.s=Math.max(0,Math.min(e.L.length-1.001,e.s)),e.d*=-1,e.w=3+Math.random()*14));let a=e.s-n,c=s[0]+(r[0]-s[0])*a,l=s[2]+(r[2]-s[2])*a,h=s[1]+(r[1]-s[1])*a,u=this.w(c,l),p=Math.atan2(-(r[2]-s[2])*e.d,(r[0]-s[0])*e.d)+this.T.st.r-e.h;p=Math.atan2(Math.sin(p),Math.cos(p)),e.h+=p*(1-Math.exp(-t*6));let y=this.cam.position,_=this.on==="station"&&Math.abs(y.x-u[0])<1.5&&Math.abs(y.z-u[1])<1.5&&Math.abs(y.y-1.6-h)<2;sn(e.m,e.i,u[0],h,u[1],e.h,_?.001:1),e.m.geometry.attributes.iMv.array[e.i]=e.w>0?0:1}for(let e in this.cm)this.cm[e].instanceMatrix.needsUpdate=!0,this.cm[e].geometry.attributes.iMv.needsUpdate=!0}boards(){let t=this.sim,e=s=>(s=Math.max(0,Math.round(s)),`${s/60|0}:${String(s%60).padStart(2,"0")}`);this.led.forEach((s,r)=>{let o=t.eta(r?-1:1),a=o<=0?"\u098F\u0996\u09A8":this.api.bn(e(o)),c=a;s.set(c,(l,h,u)=>{l.fillStyle="#15171c",l.fillRect(0,0,h,u),l.fillStyle="#ff9d3c",l.textAlign="left",pn(l,r?"\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0":"\u09AE\u09A4\u09BF\u099D\u09BF\u09B2",18,u*.33,h*.62,54),pn(l,r?"Uttara North":"Motijheel",18,u*.76,h*.6,32,600),l.textAlign="right",pn(l,a,h-18,u*.52,h*.34,62)})});let n=this.api.dhaka();this.clock.set(n.join(),(s,r)=>{s.fillStyle="#26262e",s.fillRect(0,0,r,r),s.fillStyle="#fffef8",s.beginPath(),s.arc(r/2,r/2,r*.47,0,7),s.fill(),s.fillStyle="#26262e",s.textAlign="center";for(let o=1;o<=12;o++){let a=o/6*Math.PI;pn(s,this.api.bn(o),r/2+Math.sin(a)*r*.37,r/2-Math.cos(a)*r*.37,60,32)}s.strokeStyle="#26262e",s.lineCap="round";for(let[o,a,c]of[[(n[0]%12+n[1]/60)/6*Math.PI,.22,11],[n[1]/30*Math.PI,.33,7]])s.lineWidth=c,s.beginPath(),s.moveTo(r/2,r/2),s.lineTo(r/2+Math.sin(o)*r*a,r/2-Math.cos(o)*r*a),s.stroke()})}buildCar(){if(this.shell)return;let t=[],e=(o,a,c)=>t.push({x:o,y:c.y||2.82,z:a*1.325,w:c.w||2.6,h:c.h||.36,r:a>0?Math.PI:0,...c}),n=[["\u09A6\u09B0\u099C\u09BE\u09AF\u09BC \u09B9\u09C7\u09B2\u09BE\u09A8 \u09A6\u09C7\u09AC\u09C7\u09A8 \u09A8\u09BE","Do not lean on the doors","#fffdf4","#c4362f"],["\u09AC\u09AF\u09BC\u09B8\u09CD\u0995 \u0993 \u0997\u09B0\u09CD\u09AD\u09AC\u09A4\u09C0\u09A6\u09C7\u09B0 \u09AC\u09B8\u09A4\u09C7 \u09A6\u09BF\u09A8","Please give up your seat","#dff3e6",us],["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6, \u0995\u09BE\u0997\u099C\u09C7\u09B0 \u09B6\u09B9\u09B0","Mirpur 10 in miniature","#7d2742","#ffe9ad"]],s=0;for(let o of[1,-1])for(let a of[-4.8,0,4.8]){let c=n[s++%3];e(a,o,{t:c[0],e:c[1],bg:c[2],fg:c[3]})}this.shell=px(),this.shell.add(tr(t,1024,512,92));let r=[];for(let o of[1,-1])for(let a of Yc)r.push({x:a,y:2.82,z:o*1.31,w:1.36,h:.3,r:o>0?Math.PI:0});this.next=new Bi(512,112,r),this.shell.add(this.next.mesh),this.car.add(this.shell),this.pax={},this.lady=tr([1,-1].map(o=>({t:"\u09AE\u09B9\u09BF\u09B2\u09BE \u0995\u09CB\u099A",e:"Women's coach",x:o*9.5,y:2.9,z:0,w:1.7,h:.34,r:-o*Math.PI/2,bg:"#e25d8a",fg:"#ffffff"})),512,128,100),this.car.add(this.lady),this.cab=gx(),this.dash=new Bi(512,256,[{x:10.45,y:1.7,z:-.5,w:.6,h:.3,r:-Math.PI/2}]),this.dash2=new Bi(512,256,[{x:10.45,y:1.7,z:.28,w:.6,h:.3,r:-Math.PI/2}]),this.cab.add(this.dash.mesh,this.dash2.mesh),this.car.add(this.cab)}setCoach(t){this.n=t;for(let n in this.pax)this.pax[n].visible=!1;this.pax[t]||this.car.add(this.pax[t]=mx(t));let e=this.on==="cab";this.pax[t].visible=!e,this.shell.visible=!e,this.lady.visible=!e&&t===1,this.cab.visible=e,this.k=this.tr.dir>0?6-t:t-1,this.sim.hide=[this.tr.i*6+this.k,e||t===1?this.tr.i*2+(this.tr.dir>0?1:0):-1]}enter(t,e={}){if((this.on==="coach"||this.on==="cab")&&(this.tr&&(this.tr.ride=0),this.sim.hide=null),this.on=t,this.keys={},this.mv=0,this.yv=this.pv=0,this.car.visible=!1,this.auto=null,this.fov=62,t==="coach"||t==="cab"){this.buildCar(),this.car.visible=!0;let n=this.tr=e.train||this.tr||this.sim.trains[0];n.ride=1,n.st==="wait"&&(n.t=0,this.sim.step(.02)),t==="cab"?(this.setCoach(1),this.p.set(8.95,ve+1.42,0),this.yaw=0,this.pitch=-.07,this.fov=66):(this.setCoach(e.n||this.n||3),this.p.set(e.x??-2.6,ve+1.5,e.z??-.12),this.yaw=e.yaw??.42,this.pitch=-.05)}else if(t==="station"){let n={hall:[47,7.4,1,Math.PI,0],ticket:[43.5,7.4,-5.4,Math.PI/2+.42,.02],gate:[31,7.4,-1,Math.PI,0],south:[-2,12.9,-6.6,.32,0],north:[2,12.9,6.6,Math.PI-.32,0]}[e.at||"hall"];this.at=e.at||"hall",this.p.set(n[0],n[1],n[2]),this.yaw=n[3],this.pitch=n[4],this.fov=64}else{let n=e.stall||this.sim.T.stalls.filter(a=>Math.hypot(a.x+4,a.z+16)<90).sort((a,c)=>Math.hypot(a.x-40,a.z+10)-Math.hypot(c.x-40,c.z+10))[0]||this.T.stalls[0],s=Math.cos(n.h),r=-Math.sin(n.h);this.p.set(n.x+s*2.6+r*7,.15,n.z+r*2.6-s*7);let o=Math.atan2(-(n.z-this.p.z),n.x-this.p.x);this.yaw=o,this.pitch=-.03,this.fov=58}this.vy=this.p.y,this.since=0}leave(){let t=this.focus();return this.tr&&(this.tr.ride=0),this.sim.hide=null,this.on=null,this.car.visible=!1,this.veil=0,t}focus(){return{x:this.cam.position.x,y:this.cam.position.y,z:this.cam.position.z}}look(t,e){let n=this.fov/62*.0034;this.yaw+=t*n,this.pitch=Math.max(-1.15,Math.min(1.15,this.pitch+e*n)),this.yv=t*n,this.pv=0}floor(t,e,n){let s=Math.abs(t),r=Math.abs(e),o=this.H;if(r>7.25&&r<9.15&&s>me[0]-.2&&s<me[1]+.2){let a=12.9-(Math.max(me[0],Math.min(me[1],s))-me[0])/(me[1]-me[0])*5.5;return Math.abs(a-n)<.75||n<9&&s>13.5?a:null}return n>11.5?r>5&&r<11.5&&s<o-6&&!(r>6.9&&r<9.5&&s>me[0]+.1&&s<me[1]+.4)?12.9:null:s>o-6||r>11.4||r>6.95&&r<9.45&&s>me[0]&&s<me[1]-.3?null:7.4}update(t){this.tm+=t,this.since=(this.since||0)+t;let e=this.on;if((e==="station"||this.near)&&(this.crowd(t),this.bt=(this.bt||0)-t,this.bt<0&&(this.bt=.5,this.boards())),!e)return;let n=this.keys,s=(n.w||n.arrowup?1:0)-(n.s||n.arrowdown?1:0)+this.mv,r=(n.d?1:0)-(n.a?1:0),o=(n.q||n.arrowleft?1:0)-(n.e||n.arrowright?1:0);this.yaw+=o*t*1.5,this.drag||(this.yaw+=this.yv*t*22,this.yv*=Math.exp(-t*6)),this.wh=(this.wh||0)*Math.exp(-t*5);let a=(e==="street"?4.2:e==="coach"?1.7:3.1)*t,c=Math.max(-1.6,Math.min(1.6,s+this.wh)),l=Math.cos(this.yaw),h=Math.sin(this.yaw),u=(l*c+h*r)*a,f=(-h*c+l*r)*a,p=Math.hypot(u,f)>1e-4;this.step=p?(this.step||0)+Math.hypot(u,f):0;let y=this.cam;if(e==="coach"||e==="cab"){let _=this.tr;e==="coach"&&(this.p.x+=u,this.p.z=Math.max(-.6,Math.min(.6,this.p.z+f)),this.p.x>9.1&&(this.n>1?(this.setCoach(this.n-1),this.p.x=-9,this.api.hud()):this.p.x=9.1),this.p.x<-9.1&&(this.n<6?(this.setCoach(this.n+1),this.p.x=9,this.api.hud()):this.p.x=-9.1));let m=_.s+(this.k-2.5)*19.8,d=this.sim.coach(m,_.dir>0?2.1:-2.1),x=d[2]+(_.dir<0?Math.PI:0),g=Math.cos(x),v=Math.sin(x);this.car.position.set(d[0],hs,d[1]),this.car.rotation.set(0,x,0);let b=Math.min(1,_.v/14),E=(Math.sin(this.tm*11)*.004+Math.sin(this.tm*6.3)*.005)*b,C=Math.sin(this.tm*3.1)*.008*b,G=this.p.x,M=this.p.z+C;y.position.set(d[0]+G*g+M*v,hs+this.p.y+E,d[1]-G*v+M*g),this.aim(this.yaw+x);let A=_.dir>0?this.sim.ml-m:m,P=_.dir>0?m:this.sim.ml-m,Q=_.st==="wait"?1:Math.max(1-Math.max(0,A-18)/42,1-Math.max(0,P-4)/34);this.veil=Math.max(0,Math.min(1,Q));let bt=_.done&&_.st!=="dwell",O=_.done&&_.st!=="dwell"?_.dir>0?er[6]:er[4]:er[5],$=O[0]+_.st;if(this.next.set($,(D,H,X)=>{D.fillStyle="#15171c",D.fillRect(0,0,H,X),D.textAlign="center",D.fillStyle="#ff9d3c",pn(D,_.st==="dwell"?"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6":"\u09AA\u09B0\u09C7\u09B0 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8 "+O[0],H/2,X*.36,H-24,48),D.fillStyle="#ffd9a0",pn(D,_.st==="dwell"?"This is Mirpur 10":"Next: "+O[1],H/2,X*.78,H-24,28,600)}),this.nx=O,e==="cab"){let D=Math.round(_.v*3.6),H=_.done?0:Math.max(0,Math.round((this.sim.stop-_.s)*_.dir));this.dash.set(""+D,(X,K,ct)=>{X.fillStyle="#10141d",X.fillRect(0,0,K,ct),X.textAlign="center",X.fillStyle="#e9fbff",pn(X,this.api.bn(D),K*.36,ct*.45,K*.5,150),X.fillStyle="#7fd9b3",pn(X,"\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE",K*.36,ct*.85,K*.5,40,600);for(let rt=0;rt<12;rt++)X.fillStyle=rt<D/6?rt>9?"#ef6a5a":"#7fd9b3":"#29303f",X.fillRect(K*.74,ct*.9-rt*17,80,12)}),this.dash2.set(O[0]+H+_.st,(X,K,ct)=>{X.fillStyle="#10141d",X.fillRect(0,0,K,ct),X.textAlign="center",X.fillStyle="#ff9d3c",pn(X,O[0],K/2,ct*.3,K-40,72),X.fillStyle="#e9fbff",pn(X,_.st==="dwell"?"\u09A6\u09B0\u099C\u09BE \u0996\u09CB\u09B2\u09BE":H?this.api.bn(H)+" \u09AE\u09BF":"\u099A\u09B2\u099B\u09C7",K/2,ct*.72,K-40,62,600)})}}else if(e==="station"){let _=this.p,m=(x,g)=>{let v=this.floor(x,g,_.y);return v===null?!1:(_.x=x,_.z=g,_.y=v,!0)};p&&(m(_.x+u,_.z+f)||m(_.x+u,_.z)||m(_.x,_.z+f)),this.vy+=(_.y-this.vy)*(1-Math.exp(-t*12));let d=this.w(_.x,_.z);y.position.set(d[0],this.vy+1.6+Math.sin(this.step*5)*.018,d[1]),this.aim(this.yaw+this.T.st.r),this.veil=0}else{let _=this.p,m=(d,x)=>{let g=this.T.near(d,x,this.T.edges,16);return g[1]&&g[0]<(g[1].ty<=2?3.3:.5)&&!this.T.inB(d,x)&&!this.T.stalls.some(v=>Math.abs(v.x-d)<1.3&&Math.abs(v.z-x)<1.3&&Math.hypot(v.x-d,v.z-x)<1.15)};if(p){for(let[d,x]of[[_.x+u,_.z+f],[_.x+u,_.z],[_.x,_.z+f]])if(m(d,x)||!m(_.x,_.z)){_.x=d,_.z=x;break}}y.position.set(_.x,2.05+Math.sin(this.step*3.6)*.025,_.z),this.aim(this.yaw),this.veil=0}}aim(t){let e=Math.cos(this.pitch),n=this.cam.position;this.dir=this.dir||new xu,this.dir.set(Math.cos(t)*e,Math.sin(this.pitch),-Math.sin(t)*e),this.cam.up.set(0,1,0),this.cam.lookAt(n.x+this.dir.x,n.y+this.dir.y,n.z+this.dir.z)}};var sa=class{constructor(){this.on=!1,this.c=null,this.t=0,this.next={horn:1.5,bell:3,crow:6,talk:0}}start(){if(!this.c){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=this.out=e.createGain(),s=e.createDynamicsCompressor();n.gain.value=0,s.threshold.value=-20,s.ratio.value=5,n.connect(s),s.connect(e.destination);let r=e.sampleRate*4,o=this.brown=e.createBuffer(2,r,e.sampleRate);for(let _=0;_<2;_++){let m=o.getChannelData(_),d=0;for(let g=0;g<r;g++)d=(d+.02*(Math.random()*2-1))/1.02,m[g]=d*3.4;let x=4e3;for(let g=0;g<x;g++){let v=g/x;m[g]=m[g]*v+m[r-x+g]*(1-v)}}let a=this.white=e.createBuffer(1,e.sampleRate,e.sampleRate),c=a.getChannelData(0);for(let _=0;_<c.length;_++)c[_]=Math.random()*2-1;let l=e.createBuffer(2,e.sampleRate*1.6,e.sampleRate);for(let _=0;_<2;_++){let m=l.getChannelData(_);for(let d=0;d<m.length;d++)m[d]=(Math.random()*2-1)*Math.pow(1-d/m.length,3.2)*(d<900?d/900:1)}let h=this.rv=e.createConvolver();h.buffer=l;let u=e.createGain();u.gain.value=.55,h.connect(u),this.bus=e.createGain(),this.mute=e.createBiquadFilter(),this.mute.type="lowpass",this.mute.frequency.value=9e3,this.bus.connect(this.mute),this.mute.connect(n),u.connect(this.mute);let f=(_,m,d,x,g,v=this.bus)=>{let b=e.createBufferSource();b.buffer=_,b.loop=!0;let E=e.createBiquadFilter();E.type=m,E.frequency.value=d,E.Q.value=x;let C=e.createGain();return C.gain.value=g,b.connect(E),E.connect(C),C.connect(v),b.start(0,Math.random()*3),{a:E,v:C}};this.low=f(o,"lowpass",260,.4,.5),this.mid=f(o,"bandpass",720,.5,.24),this.people=f(o,"bandpass",1350,.9,.1),this.rail=f(o,"bandpass",420,.8,0,n),this.whine=e.createOscillator(),this.whine.type="triangle",this.whine.frequency.value=180,this.wg=e.createGain(),this.wg.gain.value=0,this.whine.connect(this.wg),this.wg.connect(n),this.whine.start(),this.rot=f(o,"lowpass",520,.7,0,n);let p=e.createOscillator();p.type="sawtooth",p.frequency.value=13;let y=this.rl=e.createGain();y.gain.value=0,p.connect(y),y.connect(this.rot.v.gain),p.start(),this.jet=f(o,"bandpass",640,.4,0,n)}this.c.resume(),this.on=!0,this.fade(.5,2.2)}stop(){this.on=!1,this.fade(0,.4),setTimeout(()=>{!this.on&&this.c&&this.c.suspend()},600)}fade(t,e){if(!this.c)return;let n=this.out.gain,s=this.c.currentTime;n.cancelScheduledValues(s),n.setValueAtTime(n.value,s),n.linearRampToValueAtTime(t,s+e)}tone(t,e){let n=this.c,s=n.currentTime+(e.at||0),r=n.createGain(),o=n.createStereoPanner?n.createStereoPanner():null,a=n.createBiquadFilter();a.type="lowpass",a.frequency.value=e.lp||2400,r.gain.setValueAtTime(0,s),r.gain.linearRampToValueAtTime(e.g,s+(e.a||.015)),r.gain.setValueAtTime(e.g,s+e.d-(e.r||.05)),r.gain.exponentialRampToValueAtTime(4e-4,s+e.d);for(let c of t){let l=n.createOscillator();l.type=e.type||"square",l.frequency.setValueAtTime(c,s),e.to&&l.frequency.linearRampToValueAtTime(c*e.to,s+e.d);let h=n.createGain();h.gain.value=1/t.length,l.connect(h),h.connect(a),l.start(s),l.stop(s+e.d+.05)}a.connect(r),o?(o.pan.value=e.pan??Math.random()*1.5-.75,r.connect(o),o.connect(e.dry?this.out:this.bus),o.connect(this.rv)):(r.connect(this.bus),r.connect(this.rv))}horn(t){let e=Math.random(),n=.012+t*.022,s=Math.random()*1.6-.8,r=1+(Math.random()-.5)*.08;if(e<.38)for(let o=0,a=1+(Math.random()*3|0);o<a;o++)this.tone([402*r,508*r],{g:n,d:.13+Math.random()*.12,at:o*.24,pan:s,lp:1900,type:"sawtooth"});else if(e<.7)for(let o=0,a=2+(Math.random()*2|0);o<a;o++)this.tone([620*r],{g:n*.8,d:.1,at:o*.17,pan:s,lp:1700});else if(e<.9)this.tone([233*r,294*r],{g:n*1.25,d:.55+Math.random()*.5,pan:s,lp:1100,type:"sawtooth",a:.04,r:.12});else for(let o=0;o<4;o++)this.tone([[470,590][o%2]*r],{g:n*.7,d:.2,at:o*.2,pan:s,lp:1500})}bell(t){let e=Math.random()*1.6-.8,n=.008+t*.02,s=2300+Math.random()*500;for(let r=0;r<4+(Math.random()*4|0);r++)this.tone([s,s*2.76],{type:"sine",g:n*(1-r*.08),d:.34,a:.002,r:.32,at:r*.085,pan:e,lp:9e3})}crow(){let t=Math.random()*1.8-.9,e=1+(Math.random()*3|0);for(let n=0;n<e;n++)this.tone([690,731,1385],{type:"sawtooth",g:.012,d:.26,a:.03,r:.12,to:.8,at:n*.42,pan:t,lp:2100})}cricket(){let t=Math.random()*1.8-.9;for(let e=0;e<5;e++)this.tone([4350+Math.random()*120],{type:"sine",g:.0045,d:.045,a:.008,r:.025,at:e*.062,pan:t,lp:9e3})}chime(){this.on&&[659,523,587,392].forEach((t,e)=>this.tone([t,t*2.01],{type:"sine",g:.05,d:.9,a:.006,r:.8,at:e*.32,pan:0,dry:1,lp:5e3}))}update(t,e){if(!this.on||!this.c)return;let n=this.c.currentTime,s=(c,l,h=.35)=>c.setTargetAtTime(l,n,h),r=e.near,o=e.night;s(this.mute.frequency,e.inside==="car"?520:e.inside==="hall"?1800:9e3);let a=e.inside==="car"?.55:1;s(this.low.v.gain,(.26+r*.34)*(1-o*.35)*a),s(this.mid.v.gain,(.05+r*.2)*(1-o*.45)*a),s(this.people.v.gain,(.015+r*.12+(e.inside==="hall"?.22:0))*(1-o*.5)),s(this.rail.v.gain,Math.min(.6,e.rail*.55)),s(this.wg.gain,e.inside==="car"?.006+e.v*.0012:e.rail*.006),s(this.whine.frequency,110+e.v*23,.15),s(this.rail.a.frequency,260+e.v*34),s(this.rot.v.gain,e.heli*.42),s(this.rl.gain,e.heli*.4),s(this.jet.v.gain,e.jet*.55);for(let c in this.next)this.next[c]-=t;this.next.horn<0&&(this.horn(r),this.next.horn=(1.2+Math.random()*6.5)*(1+o*1.6)*(1.5-r*.6)),this.next.bell<0&&(this.bell(r),this.next.bell=4+Math.random()*9+o*9),this.next.crow<0&&(o>.5?this.cricket():this.crow(),this.next.crow=o>.5?.7+Math.random()*1.6:7+Math.random()*15)}};pe.enabled=!1;var ce=i=>document.querySelector(i),Mi=i=>[...document.querySelectorAll(i)],Fe=document.documentElement,ra=matchMedia("(pointer:coarse)").matches,oa=Math.min(innerWidth,innerHeight)<620,ki=ra||oa,ai=matchMedia("(prefers-reduced-motion:reduce)").matches,Zc=(i,t)=>{try{return localStorage.getItem(i)||t}catch{return t}},$c=(i,t)=>{try{localStorage.setItem(i,t)}catch{}},zr=Zc("town-lang",(navigator.languages||[]).some(i=>/^bn/i.test(i))?"bn":"en"),Et=(i,t)=>zr==="bn"?i:t,Xe=i=>zr==="bn"?Pn(i):String(i),Hi=ce("#stage"),_n=ce("#c"),aa=ce("#load"),xx=23.80695,_x=90.36865,Fr=i=>{try{/fardinraafi\.com$/.test(location.hostname)&&navigator.sendBeacon&&navigator.sendBeacon("/api/track",new Blob([JSON.stringify({e:i})],{type:"application/json"}))}catch{}},Br=null;try{Br=_n.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"})}catch{}Br?yx().catch(i=>{console.error(i),Fe.classList.add("no3d"),aa.remove()}):(Fe.classList.add("no3d"),aa.remove());async function yx(){let i=document.fonts?Promise.race([Promise.all(['700 40px "Hind Siliguri"','600 40px "Hind Siliguri"'].map(I=>document.fonts.load(I,"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6 Mirpur"))),new Promise(I=>setTimeout(I,4e3))]):0,t=await(await fetch(_n.dataset.src)).json();await i,await new Promise(I=>setTimeout(I,30));let e=new yr({canvas:_n,context:Br,antialias:!1});e.outputColorSpace=Xn,e.info.autoReset=!0,e.shadowMap.enabled=!0,e.shadowMap.type=No,e.shadowMap.autoUpdate=!1;let n=new Xs,s=new un(32,1,2,4e3),r=new ee("#f3ecdc"),o=new ee("#171c36");n.background=r.clone();let a=new Do("#fff",Math.PI);a.position.set(-420,620,380),a.target.position.set(-70,0,-35),a.castShadow=!0;let c=a.shadow.camera;c.left=-760,c.right=760,c.top=620,c.bottom=-620,c.near=50,c.far=1700,a.shadow.mapSize.set(ki?2048:4096,ki?2048:4096),a.shadow.bias=-6e-4,a.shadow.normalBias=.9,n.add(a,a.target);let l=du(n,t,ki),h=new jo(n,l,t,ki),u=new Ho(e,0),f=ki;{let I=Br.getExtension("WEBGL_debug_renderer_info"),U=I?String(Br.getParameter(I.UNMASKED_RENDERER_WEBGL)):"";ki||(f=!/nvidia|geforce|rtx|radeon rx|apple m|apple gpu|arc\(tm\)|arc a/i.test(U))}u.aa(f?0:4);{let I=new ye(new ii(1900,1850).rotateX(-Math.PI/2),new je({transparent:!0,depthWrite:!1,uniforms:{uN:Ce.uN},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float uN;void main(){vec2 q=max(abs(v)-vec2(.60,.58),0.);float d=1.-smoothstep(0.,.17,length(q));gl_FragColor=vec4(mix(vec3(.52,.46,.42),vec3(.03,.04,.10),uN),d*.36);}",blending:Mr,blendSrc:Ki,blendDst:ji,blendSrcAlpha:Sr,blendDstAlpha:Ys}));I.position.set(-55,-27.5,-18),I.renderOrder=-20,n.add(I)}let p=new ko(s,_n);Object.assign(p,{enableDamping:!0,dampingFactor:.08,minDistance:16,maxDistance:2300,maxPolarAngle:1.47,minPolarAngle:.05,zoomSpeed:1.1,rotateSpeed:.55,panSpeed:.9,screenSpacePanning:!1,zoomToCursor:!1}),p.mouseButtons={LEFT:$n.ROTATE,MIDDLE:$n.DOLLY,RIGHT:$n.PAN},p.touches={ONE:ri.ROTATE,TWO:ri.DOLLY_PAN};let y=0,_=0,m=0;Hi.addEventListener("wheel",I=>{if(I.target!==_n)return;I.preventDefault(),I.stopPropagation();let U=Math.max(-160,Math.min(160,I.deltaY*(I.deltaMode?32:1)));if(P.on){P.wh=Math.max(-2.2,Math.min(2.2,(P.wh||0)-U*.012));return}H&&!H.b.live&&(H=null,p.enabled=!0);let it=Hi.getBoundingClientRect();_=I.clientX-it.left,m=I.clientY-it.top,y=Math.max(-1.4,Math.min(1.4,y+U*.0017)),Fe.classList.add("used")},{capture:!0,passive:!1});let d=1,x=1,g=1,v=Math.min(devicePixelRatio||1,ki?1.75:2),b=(I,U,it,Tt,yt,pt)=>{let At=Tt*Math.PI/180,Wt=yt*Math.PI/180;return{t:new B(I,U,it),p:new B(I+Math.sin(At)*Math.cos(Wt)*pt,U+Math.sin(Wt)*pt,it+Math.cos(At)*Math.cos(Wt)*pt)}},E=()=>Math.max(1,1.28/(d/x)),C=()=>b(d/x<.8?-14:-34,0,d/x<.8?-30:-46,30,d/x<.8?44:35,430*(d/x<.8?1.35:Math.max(1,1.6/(d/x)))),G=()=>b(d/x>1.3?-118:-70,0,d/x<.8?-60:34,24,d/x<.8?46:39,1760*(d/x<.8?Math.min(1.16,E()):E())),M=()=>{let I=Hi.getBoundingClientRect();d=Math.max(1,I.width),x=Math.max(1,Hi.clientHeight),s.aspect=d/x,s.updateProjectionMatrix(),e.setPixelRatio(g),e.setSize(d,x,!1),u.size(Math.round(d*g),Math.round(x*g),g),bt=1},A=()=>{try{let I=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZone:"Asia/Dhaka"}).format(new Date).split(":");return[+I[0],+I[1]]}catch{return[10,10]}},P=new na(n,l,h,t,s,{lite:ki,bn:Pn,dhaka:A,hud:()=>J()}),Q=new sa,bt=1;g=v,M(),addEventListener("resize",M);let O=G();s.position.copy(O.p),p.target.copy(O.t),p.update();let $=!0,D=0,H=null,X=(I,U=1500,it)=>{H={a:{t:p.target.clone(),p:s.position.clone()},b:I,k:0,ms:ai?1:U,cb:it},p.enabled=!1},K=I=>I<.5?4*I*I*I:1-Math.pow(-2*I+2,3)/2,ct=()=>{try{return+new Intl.DateTimeFormat("en-GB",{hour:"numeric",hourCycle:"h23",timeZone:"Asia/Dhaka"}).format(new Date)}catch{return 12}},rt=0,_t=0,tt=(I,U)=>{_t=I?1:0,U&&(rt=_t),Fe.classList.toggle("night",!!I),ce("#b-day").setAttribute("aria-pressed",!!I),bt=1};{let I=ct();tt(I<6||I>=18,1)}let vt=ce("#live"),Lt="",Ut=()=>{let I=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Dhaka"}).format(new Date),[U]=h.nextTrain(),it=U<=0?Et("\u099F\u09CD\u09B0\u09C7\u09A8 \u098F\u0996\u09A8 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7","train at the platform"):Et(`\u09AA\u09B0\u09C7\u09B0 \u09AE\u09C7\u099F\u09CD\u09B0\u09CB ${Pn(Math.round(U))} \u09B8\u09C7\u0995\u09C7\u09A8\u09CD\u09A1\u09C7`,`next metro in ${Math.round(U)} s`);vt.textContent=Et(`\u09A2\u09BE\u0995\u09BE\u09AF\u09BC \u098F\u0996\u09A8 ${Pn(I)}, \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09AF\u09BC ${Pn(h.V.length)}\u099F\u09BF \u0997\u09BE\u09A1\u09BC\u09BF \u0993 ${Pn(h.P.length)} \u099C\u09A8 \u09AE\u09BE\u09A8\u09C1\u09B7, ${it}`,`${I} in Dhaka, ${h.V.length} vehicles and ${h.P.length} people out, ${it}`)};setInterval(()=>{Jt&&Ut()},1e3);let Bt=ce("#marks"),$t=On.map(I=>{let U=document.createElement("button");return U.className="mk",U.type="button",U.innerHTML=`<i>${Pn(I.n)}</i><span></span>`,U.onclick=()=>zn(I.id),Bt.append(U),{l:I,b:U,v:new B(I.x,I.h,I.z)}}),Kt=()=>$t.forEach(I=>{I.b.lastChild.textContent=Et(...I.l.t),I.b.setAttribute("aria-label",I.l.t.join(", "))}),Dt=new B,St=null,Z=!1,Me=ce("#card"),Ft=new Set(JSON.parse(Zc("town-dogs","[]")||"[]")),jt=new B,zt=(I,U)=>{let it=l.near(I,U,l.edges.filter(Tt=>Tt.n>=0),30);return it[1]&&it[0]<6?l.names[it[1].n]:null},he=(I,U)=>{let it=null,Tt=1e9;for(let yt of On){let pt=Math.hypot(yt.x-I,yt.z-U);pt<Tt&&(Tt=pt,it=yt)}return[it,Tt]},Qt=(I,U)=>`<div><dt>${I}</dt><dd>${U}</dd></div>`,L=0,w="";function nt(I){if(!St)return;let U=St,it,Tt="",yt=[],pt="",At="",Wt="",Nt=zt(U.x,U.z),[Vt,ue]=he(U.x,U.z),Ne=Nt?Et(Nt[0]||Nt[1],Nt[1]):Et(Vt.t[0]+"\u09B0 \u0995\u09BE\u099B\u09C7","near "+Vt.t[1]);if(U.kind==="v"){let Pe=oi[U.k];it=Et(Pe[0],Pe[1]),pt=`<p class="plate" style="background:${U.plate[2]};color:${U.plate[3]}"><span>${U.plate[0]}</span><b>${U.plate[1]}</b></p>`;let on=Math.round(U.v*3.6);yt=[[Et("\u0997\u09A4\u09BF","Speed"),`<b id="spd">${Xe(on)}</b> ${Et("\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE","km/h")}`],[Et("\u098F\u0996\u09A8 \u0986\u099B\u09C7","Now on"),Ne],[Et("\u09AF\u09BE\u099A\u09CD\u099B\u09C7","Heading for"),U.to?Et(U.to[1],U.to[2]):U.dst>=0&&l.names[U.dst]?Et(l.names[U.dst][0]||l.names[U.dst][1],l.names[U.dst][1]):Et("\u09AA\u09BE\u09B6\u09C7\u09B0 \u0997\u09B2\u09BF","a side lane")],[Et("\u09AF\u09BE\u09A4\u09CD\u09B0\u09C0","On board"),Xe(U.pax)],[Et("\u099A\u09B2\u09C7\u099B\u09C7","Travelled"),wt(U.trip)]],Tt=on<1?Et("\u099C\u09CD\u09AF\u09BE\u09AE\u09C7 \u09A6\u09BE\u0981\u09A1\u09BC\u09BF\u09AF\u09BC\u09C7","stuck in traffic"):Et("\u099A\u09B2\u099B\u09C7","moving")}else if(U.kind==="p")it=Et("\u09AA\u09A5\u099A\u09BE\u09B0\u09C0","Passer-by"),Tt=Et(...U.act),yt=[[Et("\u098F\u0996\u09A8 \u0986\u099B\u09C7\u09A8","Now on"),Ne],[Et("\u09B9\u09C7\u0981\u099F\u09C7\u099B\u09C7\u09A8","Walked"),wt(U.trip)]];else if(U.kind==="d")it=Et(U.n[0],U.n[1]),Tt=Et(...U.acts[U.st]),yt=[[Et("\u098F\u09B2\u09BE\u0995\u09BE","Patch"),Et(Vt.t[0],Vt.t[1])],[Et("\u0998\u09C1\u09B0\u09C7\u099B\u09C7","Wandered"),wt(U.trip)],[Et("\u0995\u09C1\u0995\u09C1\u09B0 \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8","Dogs found"),`${Xe(Ft.size)} / ${Xe(9)}`]],Ft.size===9&&(Tt=Et("\u09B8\u09AC\u09BE\u0987\u0995\u09C7 \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8! \u09AA\u09BE\u09A1\u09BC\u09BE\u09B0 \u0995\u09C1\u0995\u09C1\u09B0\u09C7\u09B0\u09BE \u0986\u09AA\u09A8\u09BE\u0995\u09C7 \u099A\u09BF\u09A8\u09C7 \u09AB\u09C7\u09B2\u09C7\u099B\u09C7\u0964","You found all nine. The whole para knows you now."));else if(U.kind==="s"){let Pe=U.q,on=t.kinds[Pe[2]];it=Et(Pe[3]||Pe[4],Pe[4]||Pe[3]),Tt=Pe[3]&&Pe[4]?Et(Pe[4],Pe[3]):"",yt=[[Et("\u09A7\u09B0\u09A8","Type"),Et(on[0],on[1])],[Et("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Road"),Ne]],At=Et("\u09A8\u09BE\u09AE\u099F\u09BE \u0993\u09AA\u09C7\u09A8\u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u099F\u09AE\u09CD\u09AF\u09BE\u09AA \u09A5\u09C7\u0995\u09C7 \u09A8\u09C7\u0993\u09AF\u09BC\u09BE\u0964 \u09A6\u09CB\u0995\u09BE\u09A8 \u09AC\u09A6\u09B2\u09C7 \u0997\u09BF\u09AF\u09BC\u09C7 \u09A5\u09BE\u0995\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964","The name comes from OpenStreetMap. The shop may have changed since.")}else if(U.kind==="h")it=Et(U.n[0],U.n[1]),Tt=Et(U.n[2],U.n[3]),yt=[[Et("\u09AB\u09C1\u099F\u09AA\u09BE\u09A4","Footpath"),Ne]],At=Et("\u09A6\u09CB\u0995\u09BE\u09A8\u0997\u09C1\u09B2\u09CB \u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6-\u098F\u09B0 \u09AB\u09C1\u099F\u09AA\u09BE\u09A4\u09C7\u09B0 \u09AE\u09A4\u09CB \u0995\u09B0\u09C7 \u09B8\u09BE\u099C\u09BE\u09A8\u09CB, \u0995\u09CB\u09A8\u09CB \u09A8\u09BF\u09B0\u09CD\u09A6\u09BF\u09B7\u09CD\u099F \u09A6\u09CB\u0995\u09BE\u09A8 \u09A8\u09AF\u09BC\u0964","Set out the way the Mirpur 10 footpath looks, not a particular stall.");else if(U.kind==="a"){it=Et(...U.op),Tt=U.st==="fly"?Et(...U.job):Et("\u09A8\u09C7\u09AE\u09C7 \u0997\u09C7\u099B\u09C7","landed");let Pe=[["\u09AA\u09C2\u09B0\u09CD\u09AC","east"],["\u0989\u09A4\u09CD\u09A4\u09B0-\u09AA\u09C2\u09B0\u09CD\u09AC","north-east"],["\u0989\u09A4\u09CD\u09A4\u09B0","north"],["\u0989\u09A4\u09CD\u09A4\u09B0-\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","north-west"],["\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","west"],["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3-\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","south-west"],["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3","south"],["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3-\u09AA\u09C2\u09B0\u09CD\u09AC","south-east"]][(Math.round(U.h/.7854)%8+8)%8];pt=`<p class="plate" style="background:${U.col};color:#fff"><span>${Et("\u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09C7\u09B6\u09A8","Registration")} *</span><b>${U.reg}</b></p>`,yt=[[Et("\u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),`${Xe(Math.round(U.y))} ${Et("\u09AE\u09BF","m")}`],[Et("\u0997\u09A4\u09BF","Speed"),`${Xe(Math.round(U.v*3.6))} ${Et("\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE","km/h")}`],[Et("\u09AF\u09BE\u099A\u09CD\u099B\u09C7","Heading"),Et(...Pe)],...U.crew.map(on=>[Et(on[0],on[1]),`${Et(on[2],on[3])}<small>${Et("\u09AC\u09CD\u09AF\u09BE\u099C","Badge")} ${zr==="bn"?on[4]:on[4].replace(/[০-৯]/g,_u=>"\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF".indexOf(_u))}</small>`])],At=Et("* \u0995\u09BE\u09B2\u09CD\u09AA\u09A8\u09BF\u0995\u0964 \u09A8\u09BE\u09AE, \u09AC\u09CD\u09AF\u09BE\u099C \u0986\u09B0 \u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09C7\u09B6\u09A8 \u09A8\u09AE\u09CD\u09AC\u09B0 \u09AC\u09BE\u09A8\u09BE\u09A8\u09CB, \u09AC\u09BE\u09B8\u09CD\u09A4\u09AC\u09C7\u09B0 \u0995\u09BE\u09B0\u0993 \u09A8\u09AF\u09BC\u0964","* Fictional (kalponik). Names, badges and registration are made up and belong to no real person or aircraft.")}else it=Et("\u09AE\u09C7\u099F\u09CD\u09B0\u09CB\u09B0\u09C7\u09B2, \u098F\u09AE\u0986\u09B0\u099F\u09BF \u09B2\u09BE\u0987\u09A8 \u09EC","Metro, MRT Line 6"),Tt=U.st==="dwell"?Et("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7 \u09A6\u09BE\u0981\u09A1\u09BC\u09BF\u09AF\u09BC\u09C7","stopped at Mirpur 10"):Et("\u099A\u09B2\u099B\u09C7","moving"),yt=[[Et("\u0997\u09A4\u09BF","Speed"),`<b>${Xe(Math.round(U.v*3.6))}</b> ${Et("\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE","km/h")}`],[Et("\u09AF\u09BE\u099A\u09CD\u099B\u09C7","Heading for"),U.dir>0?Et("\u0995\u09BE\u099C\u09C0\u09AA\u09BE\u09A1\u09BC\u09BE","Kazipara"):Et("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E7","Mirpur 11")],[Et("\u09AF\u09BE\u09A4\u09CD\u09B0\u09C0","On board"),Xe(U.pax)]],Wt=`<div class="bogie"><p>${Et("\u0995\u09CB\u09A8 \u0995\u09CB\u099A\u09C7 \u0989\u09A0\u09AC\u09C7\u09A8?","Which coach?")}</p><button type="button" data-cab>${Et("\u099A\u09BE\u09B2\u0995","Driver")}</button>${[1,2,3,4,5,6].map(Pe=>`<button type="button" data-n="${Pe}"${Pe===1?' class="w"':""}>${Xe(Pe)}</button>`).join("")}</div>`;let tn=`${pt}<h2>${it}</h2><p class="st">${Tt}</p><dl>${yt.map(Pe=>Qt(...Pe)).join("")}</dl>${Wt}${At?`<p class="note">${At}</p>`:""}`,jn=U.kind==="t"?tn.replace(/<b>.*?<\/b>/,""):tn;if(U.kind!=="t"||w!==jn)ce("#card-b").innerHTML=tn,w=jn;else{let Pe=ce("#card-b dd b"),on=tn.match(/<dd><b>(.*?)<\/b>/);Pe&&on&&(Pe.textContent=on[1])}ce("#c-follow").hidden=U.kind==="s"||U.kind==="h"||P.on,ce("#c-follow").textContent=Z?Et("\u099B\u09C7\u09A1\u09BC\u09C7 \u09A6\u09BF\u09A8","Stop following"):Et("\u09AA\u09BF\u099B\u09C1 \u09A8\u09BF\u09A8","Follow"),ce("#c-next").textContent=Et("\u09AA\u09B0\u09C7\u09B0\u099F\u09BF","Next")}let wt=I=>I<1e3?`${Xe(Math.round(I))} ${Et("\u09AE\u09BF","m")}`:`${Xe((I/1e3).toFixed(1))} ${Et("\u0995\u09BF\u09AE\u09BF","km")}`;ce("#card-b").addEventListener("click",I=>{let U=I.target.closest("button");if(!U||!St)return;let it=St;U.dataset.n?at("coach",{train:it,n:+U.dataset.n}):at("cab",{train:it})});function xt(I,U=!0){if(He&&R(!0),j(!1),w="",St=I,Me.hidden=!I,Fe.classList.toggle("carded",!!I),!I){Z=!1;return}if(I.kind==="d"&&!Ft.has(I.id)&&(Ft.add(I.id),$c("town-dogs",JSON.stringify([...Ft])),k()),I.kind==="s"||I.kind==="h"){if(Z=!1,!P.on){let it=I.kind==="s"?[I.nx,I.nz]:[Math.cos(I.h),-Math.sin(I.h)],Tt=I.kind==="s"?I.y:1.2,yt=I.kind==="s"?17:10,pt=I.kind==="s"?.32:.5;X({t:new B(I.x,Tt,I.z),p:new B(I.x+(it[0]+it[1]*pt)*yt,Tt+yt*.34,I.z+(it[1]-it[0]*pt)*yt)},1300)}}else S(U&&!P.on);nt()}function S(I){if(Z=I&&!!St,Z){let U=St,it=(U.y||0)+1.4,Tt=U.kind==="a"?U.ty==="heli"?52:120:U.kind==="t"?95:U.kind==="v"?U.k==="bus"||U.k==="truck"?42:26:U.kind==="d"?14:18;d/x<.8&&(U.kind==="a"||U.kind==="t")&&(Tt*=1.55),$=!0;let yt=U.kind==="a"?U.h+2.3:U.kind==="t"?U.h+2.5:U.h+Math.PI+.42,pt=new B(Math.cos(yt),0,-Math.sin(yt)),At=U.kind==="a"?.36:U.kind==="t"?.42:.52,Wt={t:new B(U.x,it,U.z),p:new B(U.x+pt.x*Math.cos(At)*Tt,it+Math.sin(At)*Tt,U.z+pt.z*Math.cos(At)*Tt)};Wt.live=U,X(Wt,1300)}nt()}ce("#c-follow").onclick=()=>S(!Z),ce("#c-close").onclick=()=>xt(null),ce("#c-next").onclick=z;function z(){if(!St)return xt(h.V.find(Tt=>Tt.k==="rick"&&Tt.v>1)||h.V[0]);let I=St.kind==="v"?h.V:St.kind==="p"?h.P:St.kind==="d"?h.dogs:St.kind==="s"?l.shops:St.kind==="h"?l.stalls:St.kind==="a"?h.air.filter(Tt=>Tt.st==="fly"||Tt===St):h.trains.filter(Tt=>Tt.st!=="wait");if(!I.length)return;let U=I.indexOf(St),it=St.kind==="v"?St.k:0;for(let Tt=1;Tt<=I.length;Tt++){let yt=I[(U+Tt)%I.length];if(!it||yt.k===it){xt(yt);return}}}let k=()=>{ce("#b-dog b").textContent=`${Xe(Ft.size)}/${Xe(9)}`,ce("#b-dog").setAttribute("aria-label",Et(`\u09AA\u09A5\u09C7\u09B0 \u0995\u09C1\u0995\u09C1\u09B0 \u0996\u09C1\u0981\u099C\u09C1\u09A8, \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8 ${Ft.size} / \u09EF`,`Find the street dogs, ${Ft.size} of 9 found`))};ce("#b-dog").onclick=()=>{let I=h.dogs.filter(U=>!Ft.has(U.id));xt((I.length?I:h.dogs)[Math.random()*(I.length||9)|0])};let W=ce("#veil"),q=ce("#ride"),ht=0,F=I=>{j(!1),W.classList.add("on"),clearTimeout(ht),ht=setTimeout(()=>{I(),ht=setTimeout(()=>W.classList.remove("on"),140)},ai?30:280)};function at(I,U={}){F(()=>{xt(null),He&&R(!0),H=null,Z=!1,p.enabled=!1,P.enter(I,U),Fe.classList.add("inside"),Fe.dataset.in=I,Qe.hidden=!0,J(),history.replaceState(null,"","#"+{coach:"coach",cab:"driver",station:"station",street:"footpath"}[I])}),Fr("tool:town-"+I)}function T(){F(()=>{let I=P.on,U=P.tr,it=P.leave();Fe.classList.remove("inside"),delete Fe.dataset.in,xt(null),s.up.set(0,1,0),p.enabled=!0;let Tt=I==="coach"||I==="cab"?b(U.x,13,U.z,58,26,150):I==="station"?b(l.st.cx,6,l.st.cz,58,28,190):b(it.x,0,it.z,28,40,120);p.target.copy(Tt.t),s.position.copy(Tt.p),$=!0,history.replaceState(null,"",location.pathname),J()})}let V=null,et=(I,U,it,Tt,yt="")=>`<button type="button" data-k="${I}"${Tt!==void 0?` aria-pressed="${!!Tt}"`:""}${yt?` class="${yt}"`:""}>${Et(U,it)}</button>`;function J(){let I=P.on;if(!I){q.hidden=!0;return}q.hidden=!1;let U="";I==="coach"||I==="cab"?U=`<span class="g"><em>${Et("\u0995\u09CB\u099A","Coach")}</em>${et("cab","\u099A\u09BE\u09B2\u0995","Driver",I==="cab")}${[1,2,3,4,5,6].map(it=>`<button type="button" data-n="${it}" aria-pressed="${I==="coach"&&P.n===it}" aria-label="${Et("\u0995\u09CB\u099A","Coach")} ${Xe(it)}">${Xe(it)}</button>`).join("")}</span><span class="g">${I==="coach"?et("l","\u09AC\u09BE\u0981 \u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Left window")+et("r","\u09A1\u09BE\u09A8 \u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Right window"):""}${et("off","\u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7 \u09A8\u09BE\u09AE\u09C1\u09A8","Get off here",void 0,"dw")}</span>`:I==="station"?U=`<span class="g">${et("hall","\u099F\u09BF\u0995\u09BF\u099F \u0998\u09B0","Ticket hall",P.at==="hall")}${et("ticket","\u099F\u09BF\u0995\u09BF\u099F \u09AE\u09C7\u09B6\u09BF\u09A8","Ticket machines",P.at==="ticket")}${et("south","\u09AE\u09A4\u09BF\u099D\u09BF\u09B2\u09C7\u09B0 \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE","Motijheel platform",P.at==="south")}${et("north","\u0989\u09A4\u09CD\u09A4\u09B0\u09BE\u09B0 \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE","Uttara platform",P.at==="north")}</span><span class="g">${et("board",V?"\u099F\u09CD\u09B0\u09C7\u09A8 \u098F\u09B2\u09C7\u0987 \u0989\u09A0\u09AC\u09C7\u09A8":"\u099F\u09CD\u09B0\u09C7\u09A8\u09C7 \u0989\u09A0\u09C1\u09A8",V?"Boarding when it stops":"Board the train",!!V)}</span>`:U=`<span class="g">${et("stall","\u09AA\u09B0\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","Next stall")}${et("st","\u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7 \u09A2\u09C1\u0995\u09C1\u09A8","Into the station")}</span>`,q.innerHTML=U+et("x","\u09AE\u09BE\u09A8\u099A\u09BF\u09A4\u09CD\u09B0\u09C7 \u09AB\u09BF\u09B0\u09C1\u09A8","Back to the map",void 0,"out"),ce("#say").dataset.k=""}q.addEventListener("click",I=>{let U=I.target.closest("button");if(!U)return;let it=U.dataset.k;if(Ot(),U.dataset.n)return F(()=>{P.enter("coach",{train:P.tr,n:+U.dataset.n}),J()});if(it==="cab")return at("cab",{train:P.tr});if(it==="l"||it==="r"){let Tt=Math.PI/2*(it==="l"?1:-1);return F(()=>{P.p.set(.3,P.p.y,it==="l"?.35:-.35),P.yaw=Tt,P.pitch=-.06})}if(it==="off")return at("station",{at:P.tr.dir>0?"south":"north"});if(it==="x")return V=null,T();if(it==="st")return at("station");if(it==="stall"){let Tt=l.stalls.filter(pt=>Math.hypot(pt.x+4,pt.z+16)<230),yt=Tt.indexOf(P.stall);return P.stall=Tt[(yt+1+(Math.random()*6|0))%Tt.length],F(()=>P.enter("street",{stall:P.stall}))}if(it==="board"){let Tt=P.p.y>11.5?P.p.z<0?1:-1:h.eta(1)<h.eta(-1)?1:-1;if(V=V?null:{dir:Tt},V){let yt=h.trains[Tt>0?0:1];if(yt.st==="wait"&&(yt.t=Math.min(yt.t,.1)),P.p.y<11.5)return F(()=>{P.enter("station",{at:Tt>0?"south":"north"}),J()})}return J()}F(()=>{P.enter("station",{at:it}),J()})});let ut="";function Mt(){let I=P.on,U=ce("#say"),it="";if(I==="coach"||I==="cab"){let Tt=P.tr,yt=Tt.st+Tt.done;Fe.classList.toggle("dwell",Tt.st==="dwell"),yt!==ut&&(Tt.st==="dwell"&&Q.chime(),ut=yt);let pt=Tt.dir>0?["\u09AE\u09A4\u09BF\u099D\u09BF\u09B2","Motijheel"]:["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0","Uttara North"],At=P.nx||er[5];it=P.veil>.7?Et("\u09AE\u09CD\u09AF\u09BE\u09AA \u098F\u0996\u09BE\u09A8\u09C7\u0987 \u09B6\u09C7\u09B7\u0964 \u099F\u09CD\u09B0\u09C7\u09A8 \u0986\u09AC\u09BE\u09B0 \u0998\u09C1\u09B0\u09C7 \u0986\u09B8\u099B\u09C7\u0964","The map ends here. The train is coming round again."):Tt.st==="dwell"?Et("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6\u0964 \u09A6\u09B0\u099C\u09BE \u09AC\u09BE\u0981 \u09A6\u09BF\u0995\u09C7 \u0996\u09C1\u09B2\u09C7\u099B\u09C7\u0964","Mirpur 10. Doors are open on the left."):Et(`\u09AA\u09B0\u09C7\u09B0 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8 ${At[0]}, ${Pn(Math.round(Tt.v*3.6))} \u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE`,`Next station ${At[1]}, ${Math.round(Tt.v*3.6)} km/h`),I==="coach"&&P.n===1&&(it+=Et(" \xB7 \u09AE\u09B9\u09BF\u09B2\u09BE \u0995\u09CB\u099A"," \xB7 women's coach"))}else if(I==="station"){let Tt=h.eta(1),yt=h.eta(-1),pt=At=>At<=0?Et("\u098F\u0996\u09A8 \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE\u09C7","at the platform"):Et(`${Pn(Math.round(At))} \u09B8\u09C7\u0995\u09C7\u09A8\u09CD\u09A1\u09C7`,`in ${Math.round(At)} s`);if(it=Et(`\u09AE\u09A4\u09BF\u099D\u09BF\u09B2\u09C7\u09B0 \u099F\u09CD\u09B0\u09C7\u09A8 ${pt(Tt)}, \u0989\u09A4\u09CD\u09A4\u09B0\u09BE\u09B0 \u099F\u09CD\u09B0\u09C7\u09A8 ${pt(yt)}`,`Motijheel train ${pt(Tt)}, Uttara train ${pt(yt)}`),V&&h.trains[V.dir>0?0:1].st==="dwell"){let At=h.trains[V.dir>0?0:1];V=null,at("coach",{train:At,n:3})}}else it=Et("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6-\u098F\u09B0 \u09AB\u09C1\u099F\u09AA\u09BE\u09A4\u0964 \u09A6\u09CB\u0995\u09BE\u09A8\u09C7 \u0995\u09CD\u09B2\u09BF\u0995 \u0995\u09B0\u09B2\u09C7 \u09A8\u09BE\u09AE \u09A6\u09C7\u0996\u09BE \u09AF\u09BE\u09AC\u09C7\u0964","The Mirpur 10 footpath. Click a shop to see its name.");P.since<6&&I!=="cab"&&(it=ra?Et("\u0986\u0999\u09C1\u09B2 \u099F\u09C7\u09A8\u09C7 \u099A\u09BE\u09B0\u09A6\u09BF\u0995\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8, \u09A4\u09C0\u09B0\u09C7 \u099A\u09BE\u09AA \u09A6\u09BF\u09AF\u09BC\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Drag to look around, hold the arrows to walk"):Et("\u099F\u09C7\u09A8\u09C7 \u099A\u09BE\u09B0\u09A6\u09BF\u0995\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8, W A S D \u09AC\u09BE \u09B8\u09CD\u0995\u09CD\u09B0\u09B2 \u0995\u09B0\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Drag to look around, W A S D or scroll to walk")),U.textContent!==it&&(U.textContent=it)}{let I=ce("#walk");for(let U of I.querySelectorAll("button")){let it=+U.dataset.d;U.addEventListener("pointerdown",Tt=>{Tt.preventDefault(),P.mv=it;try{U.setPointerCapture(Tt.pointerId)}catch{}});for(let Tt of["pointerup","pointercancel","lostpointercapture"])U.addEventListener(Tt,()=>{P.mv=0});U.addEventListener("contextmenu",Tt=>Tt.preventDefault())}}let mt=ce("#menu"),dt=ce("#b-ex");function j(I){mt.hidden!==!I&&(mt.hidden=!I,dt.setAttribute("aria-expanded",I),Fe.classList.toggle("menued",I))}dt.onclick=()=>{Ot(),He&&R(!0),St&&xt(null),j(mt.hidden)};let N=I=>{j(!1);let U=h.air.find(it=>it.ty===I&&it.st==="fly"&&it.s<it.len*.75);U||(U=h.air.find(it=>it.ty===I&&it.st==="wait")||h.air.find(it=>it.ty===I),h.launch(U),U.s=U.len*(I==="heli"?.16:.3),h.fly(.02)),xt(U),Fr("tool:town-"+I)},ft={coach:()=>{let I=h.trains.filter(U=>U.st!=="wait"&&!(U.done&&U.st==="run"));at("coach",{train:I[0]||h.trains[0],n:3})},cab:()=>{let I=h.trains.filter(U=>U.st!=="wait"&&!(U.done&&U.st==="run"));at("cab",{train:I[0]||h.trains[0]})},station:()=>at("station"),street:()=>at("street"),heli:()=>N("heli"),plane:()=>N("plane")};Mi("[data-act]").forEach(I=>{I.onclick=()=>{Ot(),ft[I.dataset.act]()}});let gt=!1,Rt=ce("#b-snd"),Ct=()=>{Rt.setAttribute("aria-pressed",Q.on),Fe.classList.toggle("snd",Q.on)};function Ot(){gt||Zc("town-sound","1")==="0"||(gt=!0,Q.start(),Ct())}Rt.onclick=()=>{gt=!0,Q.on?Q.stop():Q.start(),$c("town-sound",Q.on?"1":"0"),Ct()};function Xt(I,U){let it=null,Tt=1e9,yt=(pt,At,Wt)=>{if(Dt.set(pt.x,At,pt.z).project(s),Dt.z>1)return;let Nt=(Dt.x*.5+.5)*d,Vt=(-Dt.y*.5+.5)*x,ue=Math.hypot(Nt-I,Vt-U),Ne=s.position.distanceTo(Dt.set(pt.x,At,pt.z)),tn=Wt*x/(2*Math.tan(s.fov*Math.PI/360)*Ne),jn=Math.max(ra?24:13,tn);ue<jn&&ue/jn*40+Ne*.02<Tt&&(Tt=ue/jn*40+Ne*.02,it=pt)};for(let pt of h.V)yt(pt,1.2,pt.L*.55);if(s.position.distanceTo(p.target)<420)for(let pt of h.P)yt(pt,(pt.y||0)+1,1.1);for(let pt of h.dogs)yt(pt,.6,1.4);for(let pt of h.air)pt.st==="fly"&&yt(pt,pt.y+3,pt.ty==="heli"?9:24);if(P.on||s.position.distanceTo(p.target)<300){for(let pt of l.stalls)yt(pt,1.3,1.25);if(!it)for(let pt of l.shops)(s.position.x-pt.x)*pt.nx+(s.position.z-pt.z)*pt.nz>1&&yt(pt,pt.y,1.15)}for(let pt of h.trains)if(pt.st!=="wait")for(let At=-2;At<=2;At++){let Wt=h.rail(Math.max(0,Math.min(h.ml,pt.s+At*22)),0),Nt={x:Wt[0],z:Wt[1]},Vt=it;yt(Nt,15,11),it===Nt?it=pt:it=Vt===it?it:Vt}return it}let fe=I=>{if(I.kind!=="s"&&I.kind!=="h")return!0;Dt.set(I.x,I.kind==="s"?I.y:1.4,I.z).sub(s.position);let U=Dt.length();Gt.set(s.position,Dt.normalize()),Gt.far=U-2.5;let it=Gt.intersectObjects(l.blocks,!1);return Gt.far=1/0,!it.length},Gt=new Uo,Zt=new Mn(new B(0,1,0),0),ge=new qt,Te=(I,U)=>(ge.set(I/d*2-1,-(U/x)*2+1),Gt.setFromCamera(ge,s),Gt.ray.intersectPlane(Zt,new B)),yn=null,de=null;_n.addEventListener("pointerdown",I=>{if(Ot(),j(!1),P.on){de=[I.clientX,I.clientY,I.pointerId],P.drag=1,P.yv=0;try{_n.setPointerCapture(I.pointerId)}catch{}}yn=[I.clientX,I.clientY,performance.now()],H&&!H.b.live&&(H=null,p.enabled=!0),Fe.classList.add("used")}),_n.addEventListener("pointermove",I=>{!P.on||!de||de[2]!==I.pointerId||(P.look(I.clientX-de[0],I.clientY-de[1]),de[0]=I.clientX,de[1]=I.clientY)});let ke=()=>{de=null,P.drag=0};_n.addEventListener("pointercancel",ke),addEventListener("pointerup",ke),_n.addEventListener("pointerup",I=>{if(!yn||Math.hypot(I.clientX-yn[0],I.clientY-yn[1])>7||performance.now()-yn[2]>600)return;let U=Hi.getBoundingClientRect(),it=I.clientX-U.left,Tt=I.clientY-U.top,yt=Xt(it,Tt);if(yt&&fe(yt))return xt(yt);if(P.on)return St?xt(null):0;let pt=Te(it,Tt);if(pt){let[At,Wt]=he(pt.x,pt.z);if(Wt<Math.max(24,At.id==="stadium"?95:32)&&s.position.distanceTo(p.target)<900)return zn(At.id)}St&&xt(null)}),_n.addEventListener("dblclick",I=>{if(P.on)return;let U=Hi.getBoundingClientRect(),it=Te(I.clientX-U.left,I.clientY-U.top);if(it&&Math.abs(it.x+70)<600&&Math.abs(it.z+35)<560){let Tt=Math.max(90,s.position.distanceTo(p.target)*.45),yt=s.position.clone().sub(p.target).normalize().multiplyScalar(Tt);X({t:it,p:it.clone().add(yt)},900)}});let Qe=ce("#tip");if(!ra){let I=0;_n.addEventListener("pointermove",U=>{if(U.buttons||performance.now()-I<60){U.buttons&&(Qe.hidden=!0);return}I=performance.now();let it=Hi.getBoundingClientRect(),Tt=U.clientX-it.left,yt=U.clientY-it.top,pt=Xt(Tt,yt);_n.style.cursor=pt?"pointer":"";let At="";if(pt)At=pt.kind==="v"?`${Et(oi[pt.k][0],oi[pt.k][1])}, ${pt.plate[0]} ${pt.plate[1]}`:pt.kind==="d"?Et(pt.n[0],pt.n[1]):pt.kind==="t"?Et("\u09AE\u09C7\u099F\u09CD\u09B0\u09CB\u09B0\u09C7\u09B2","Metro train"):pt.kind==="s"?Et(pt.q[3]||pt.q[4],pt.q[4]||pt.q[3]):pt.kind==="h"?Et(pt.n[0],pt.n[1]):pt.kind==="a"?`${Et(pt.op[0],pt.op[1])}, ${pt.reg}`:Et(...pt.act);else if(!P.on&&s.position.distanceTo(p.target)<900){let Wt=Te(Tt,yt);if(Wt){let Nt=l.near(Wt.x,Wt.z,l.edges,12);if(Nt[1]&&Nt[0]<.5&&Nt[1].n>=0){let Vt=l.names[Nt[1].n];At=Vt[0]?`${Vt[0]}, ${Vt[1]}`:Vt[1]}}}Qe.hidden=!At,At&&(Qe.textContent=At,Qe.style.transform=`translate(${Math.min(d-230,Tt+14)}px,${yt+16}px)`)}),_n.addEventListener("pointerleave",()=>{Qe.hidden=!0})}let xe=ce("#panel"),$e=ce("#panel-b"),He=null,Si=0,ci=0;function zn(I,U=!0){let it=On.find(ue=>ue.id===I);if(!it)return;if(P.on){F(()=>{P.leave(),Fe.classList.remove("inside"),p.enabled=!0,J();let ue=b(it.x,0,it.z,it.az,it.el+8,it.d*2);p.target.copy(ue.t),s.position.copy(ue.p),zn(I,U)});return}j(!1),xt(null);let Tt=ce("#story-"+I);$e.innerHTML="";let yt=Tt.cloneNode(!0);yt.removeAttribute("id"),yt.querySelectorAll("[id]").forEach(ue=>ue.removeAttribute("id")),yt.querySelectorAll(".tomap").forEach(ue=>ue.remove());{let ue={metro:[["station","\u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u09AF\u09BE\u09A8","Go inside the station"],["coach","\u099F\u09CD\u09B0\u09C7\u09A8\u09C7 \u0989\u09A0\u09C1\u09A8","Ride the train"],["cab","\u099A\u09BE\u09B2\u0995\u09C7\u09B0 \u0986\u09B8\u09A8\u09C7 \u09AC\u09B8\u09C1\u09A8","Take the driver's seat"]],circle:[["street","\u09AB\u09C1\u099F\u09AA\u09BE\u09A4\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Walk the footpath"],["heli","\u09B9\u09C7\u09B2\u09BF\u0995\u09AA\u09CD\u099F\u09BE\u09B0 \u09A5\u09C7\u0995\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Follow a helicopter"]]}[I];if(ue){let Ne=document.createElement("div");Ne.className="doit",Ne.innerHTML=ue.map(tn=>`<button type="button" data-a="${tn[0]}" data-bn="${tn[1]}" data-en="${tn[2]}">${Et(tn[1],tn[2])}</button>`).join(""),Ne.onclick=tn=>{let jn=tn.target.closest("button");jn&&(Ot(),jn.dataset.a==="heli"&&R(!0),ft[jn.dataset.a]())},yt.querySelector("header").after(Ne)}}$e.append(yt),$e.append(Y(it)),xe.hidden=!1,He=I,Fe.classList.add("paneled"),$e.scrollTop=0,Mi("#strip a").forEach(ue=>{let Ne=ue.dataset.l===I;ue.toggleAttribute("aria-current",Ne)}),Ce.uFocus.value.set(it.fx??it.x,it.fz??it.z,it.r),Si=1;let pt=d>900,At=it.d*(d/x<.8?1.75:1.08),Wt=b(it.x,Math.min(12,it.h*.3),it.z,it.az,it.el,At),Nt=Wt.t.clone().sub(Wt.p).setY(0).normalize(),Vt=new B(-Nt.z,0,Nt.x);if(pt){let ue=At*.17;Wt.t.addScaledVector(Vt,ue),Wt.p.addScaledVector(Vt,ue)}else{let ue=At*.24;Wt.t.addScaledVector(Nt,-ue),Wt.p.addScaledVector(Nt,-ue)}X(Wt,1700),U&&history.replaceState(null,"","#"+I),Fr("tool:town-"+I.slice(0,18))}function R(I){He&&(xe.hidden=!0,He=null,Fe.classList.remove("paneled"),Si=0,Mi("#strip a").forEach(U=>U.removeAttribute("aria-current")),I||X(G(),1500),history.replaceState(null,"",location.pathname))}function Y(I){let U=(xx-I.z/110750).toFixed(5),it=(_x+I.x/101800).toFixed(5),Tt=document.createElement("section");Tt.className="where";let yt=t.poi.map(Nt=>[Math.hypot(Nt[0]-I.x,Nt[1]-I.z),Nt]).filter(Nt=>Nt[0]>14&&Nt[0]<320&&/school|health|faith|bank|food|bus|hall/.test(Nt[1][2])).sort((Nt,Vt)=>Nt[0]-Vt[0]),pt=[],At={};for(let[Nt,Vt]of yt)if(At[Vt[2]]=(At[Vt[2]]||0)+1,!(At[Vt[2]]>2)&&(pt.push([Nt,Vt]),pt.length>6))break;let Wt=On.filter(Nt=>Nt!==I).map(Nt=>[Math.hypot(Nt.x-I.x,Nt.z-I.z),Nt]).sort((Nt,Vt)=>Nt[0]-Vt[0]).slice(0,3);return Tt.innerHTML=`<h3>${Et("\u0995\u09CB\u09A5\u09BE\u09AF\u09BC","Where it is")}</h3><p>${Xe(U)}, ${Xe(it)}</p><button type="button" class="osm">${Et("\u0993\u09AA\u09C7\u09A8\u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u099F\u09AE\u09CD\u09AF\u09BE\u09AA\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Show on OpenStreetMap")}</button><h3>${Et("\u09B9\u09BE\u0981\u099F\u09BE \u09A6\u09C2\u09B0\u09A4\u09CD\u09AC\u09C7","Within a short walk")}</h3><ul class="near">${Wt.map(([Nt,Vt])=>`<li><button type="button" data-go="${Vt.id}">${Et(...Vt.t)}</button><span>${Xe(Math.round(Nt/5)*5)} ${Et("\u09AE\u09BF","m")}</span></li>`).join("")}${pt.map(([Nt,Vt])=>`<li><span>${ot(Et(Vt[4]||Vt[3],Vt[3]))}</span><span>${Xe(Math.round(Nt/5)*5)} ${Et("\u09AE\u09BF","m")}</span></li>`).join("")}</ul>`,Tt.querySelectorAll("[data-go]").forEach(Nt=>Nt.onclick=()=>zn(Nt.dataset.go)),Tt.querySelector(".osm").onclick=Nt=>{let ue=document.createElement("iframe");ue.title="OpenStreetMap",ue.loading="lazy",ue.src=`https://www.openstreetmap.org/export/embed.html?bbox=${+it-.0016*1.4}%2C${+U-.0016}%2C${+it+.0016*1.4}%2C${+U+.0016}&layer=mapnik&marker=${U}%2C${it}`,Nt.target.replaceWith(ue)},Tt}let ot=I=>I.replace(/[&<>"]/g,U=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[U]);ce("#b-more").onclick=I=>{I.preventDefault(),ce("#stories").scrollIntoView({behavior:ai?"auto":"smooth"})},ce("#p-close").onclick=()=>R();let lt=I=>{let U=On.findIndex(it=>it.id===He);zn(On[(U+I+On.length)%On.length].id)};ce("#p-next").onclick=()=>lt(1),ce("#p-prev").onclick=()=>lt(-1),Mi("#strip a[data-l]").forEach(I=>I.onclick=U=>{U.preventDefault(),zn(I.dataset.l)}),Mi(".tomap").forEach(I=>{I.hidden=!1,I.onclick=()=>{scrollTo({top:0,behavior:ai?"auto":"smooth"}),zn(I.dataset.l)}});let st=I=>{let U=s.position.clone().sub(p.target),it=Math.max(p.minDistance,Math.min(p.maxDistance,U.length()*I));X({t:p.target.clone(),p:p.target.clone().add(U.setLength(it))},380)};ce("#b-in").onclick=()=>st(.6),ce("#b-out").onclick=()=>st(1.65);let It=()=>{if(P.on)return T();j(!1),xt(null),He?R():X(G(),1400)};ce("#b-home").onclick=It,ce("#b-day").onclick=()=>{tt(!_t),Fr("tool:town-night")};function kt(I){if(zr=I,Fe.dataset.l=I,$c("town-lang",I),Mi("#b-lang button").forEach(U=>U.setAttribute("aria-pressed",U.dataset.v===I)),Mi("[data-bn]").forEach(U=>{U.textContent=I==="bn"?U.dataset.bn:U.dataset.en}),Mi("[data-abn]").forEach(U=>{let it=I==="bn"?U.dataset.abn:U.dataset.aen;U.setAttribute("aria-label",it),U.title=it}),Kt(),k(),Ut(),w="",nt(),J(),He){let U=$e.scrollTop,it=He,Tt=H,yt=On.find(pt=>pt.id===it);$e.lastChild.replaceWith(Y(yt)),$e.scrollTop=U}}Mi("#b-lang button").forEach(I=>I.onclick=()=>kt(I.dataset.v));let Ht={};addEventListener("keydown",I=>{if(I.metaKey||I.ctrlKey||I.altKey||/input|textarea|select/i.test(I.target.tagName)||scrollY>x*.6)return;let U=I.key.toLowerCase();if(P.on){if(U==="escape")return T();/^(w|a|s|d|q|e|arrow.*)$/.test(U)&&(P.keys[U]=1,I.preventDefault());return}if(U==="escape"&&!mt.hidden)return j(!1);if(["w","a","s","d","q","e"].includes(U))Ht[U]=1,Z&&S(!1),H&&!H.b.live&&(H=null,p.enabled=!0);else if(U==="f"&&St)S(!Z);else if(U==="n")St?z():tt(!_t);else if(U==="escape")St?xt(null):He&&R();else if(U==="+"||U==="=")st(.7);else if(U==="-")st(1.4);else return;Fe.classList.add("used")}),addEventListener("keyup",I=>{Ht[I.key.toLowerCase()]=0,P.keys[I.key.toLowerCase()]=0}),addEventListener("blur",()=>{for(let I in Ht)Ht[I]=0;P.keys={}}),p.addEventListener("start",()=>{$=!1,Z&&H&&H.b.live&&(H=null,p.enabled=!0)}),kt(zr),Fr("tool:mirpur-10");let Jt=!0,se=!0,te=performance.now(),ne=16,Se=0,Ze=0;new IntersectionObserver(I=>{se=I[0].isIntersecting,Jt=se&&!document.hidden,te=performance.now()},{threshold:.02}).observe(Hi),document.addEventListener("visibilitychange",()=>{Jt=se&&!document.hidden,te=performance.now()}),Ce.uGrow.value=ai?1.2:0;let Je=ai?1.2:0,Ae=0,re=()=>{e.shadowMap.needsUpdate=!0};for(let I=0;I<40;I++)h.step(.1);let wi=[0,0,0],we=0,Bn=!1,fs=0,Ln=new B(-70,0,-35),_e=new B;function ze(I){if(Je<1.2&&(Je=Math.min(1.2,Je+I/2.1),Ce.uGrow.value=Je,re()),ci+=(Si-ci)*(1-Math.exp(-I*(ai?60:4.2))),Math.abs(Si-ci)<.002&&(ci=Si),ci!==Ce.uFold.value&&(Ce.uFold.value=ci,re()),rt!==_t&&(rt+=(_t-rt)*(1-Math.exp(-I*3.2)),Math.abs(rt-_t)<.004&&(rt=_t)),Ce.uN.value=rt,n.background.copy(r).lerp(o,rt),l.roadText.color.setRGB(1+rt*.9,1+rt*1.1,1+rt*1.2),Ce.uT.value+=I,h.step(Math.min(I,.05)),h.sync(rt,Math.min(1,s.position.distanceTo(p.target)/1400)),P.near=!P.on&&s.position.distanceTo(p.target)<420&&Math.hypot(p.target.x-l.st.cx,p.target.z-l.st.cz)<260,P.update(I),W.style.opacity=P.on&&P.veil>0?P.veil:"",!P.on){if(H){H.k=Math.min(1,H.k+I*1e3/H.ms);let yt=K(H.k);if(H.b.live){let At=H.b.live,Wt=(At.y||0)+1.4;_e.set(At.x,Wt,At.z).sub(H.b.t),H.b.t.add(_e),H.b.p.add(_e)}p.target.lerpVectors(H.a.t,H.b.t,yt),s.position.lerpVectors(H.a.p,H.b.p,yt);let pt=Math.sin(Math.PI*yt)*Math.min(70,H.a.t.distanceTo(H.b.t)*.16);if(s.position.y+=pt,s.lookAt(p.target),H.k>=1){let At=H.cb;H=null,p.enabled=!0,At&&At()}}else if(Z&&St){if(_e.set(St.x,(St.y||0)+1.4,St.z).sub(p.target),St.kind==="a"&&St.st!=="fly")xt(null),X(C(),2200);else if(_e.length()>60)S(!0);else if(p.target.add(_e),s.position.add(_e),$&&St.kind==="v"&&St.v>1){_e.copy(s.position).sub(p.target);let yt=St.h+Math.PI+.42,pt=Math.atan2(-_e.z,_e.x),At=yt-pt;At=Math.atan2(Math.sin(At),Math.cos(At)),_e.applyAxisAngle(s.up,At*(1-Math.exp(-I*.9))),s.position.copy(p.target).add(_e)}}if(!H){let yt=(Ht.w?1:0)-(Ht.s?1:0),pt=(Ht.d?1:0)-(Ht.a?1:0),At=(Ht.q?1:0)-(Ht.e?1:0);if(yt||pt){let Wt=p.target.clone().sub(s.position).setY(0).normalize(),Nt=s.position.distanceTo(p.target)*I*.75;_e.set(Wt.x*yt-Wt.z*pt,0,Wt.z*yt+Wt.x*pt).multiplyScalar(Nt),p.target.add(_e),s.position.add(_e)}if(At&&(_e.copy(s.position).sub(p.target).applyAxisAngle(s.up,At*I*1.2),s.position.copy(p.target).add(_e)),y){let Wt=Math.abs(y)<.002?y:y*(1-Math.exp(-I*10));y-=Wt;let Nt=Math.exp(Wt),Vt=s.position.distanceTo(p.target),ue=Math.max(p.minDistance,Math.min(p.maxDistance,Vt*Nt));Nt=ue/Vt;let Ne=Z||Nt>1?null:Te(_,m);(!Ne||Ne.distanceTo(p.target)>Vt*1.1)&&(Ne=p.target),_e.copy(p.target).sub(Ne).multiplyScalar(Nt).add(Ne),Nt>1&&ue>700&&!Z&&_e.lerp(G().t,Math.min(1,(Nt-1)*1.6));let tn=s.position.clone().sub(p.target).multiplyScalar(Nt);p.target.copy(_e),s.position.copy(_e).add(tn)}if(!(Z&&St&&St.kind==="a")){let Wt=Math.max(-660,Math.min(520,p.target.x)),Nt=Math.max(-590,Math.min(520,p.target.z)),Vt=Math.max(0,Math.min(30,p.target.y));_e.set(Wt,Vt,Nt).sub(p.target),_e.lengthSq()>0&&(p.target.add(_e),s.position.add(_e))}p.update()}}let U;if(P.on)U=96,s.fov=Math.min(88,P.fov*(d/x<1?1.28:1)),s.near=.07,s.far=1900,s.clearViewOffset(),s.updateProjectionMatrix(),p.target.set(s.position.x+P.dir.x*34,0,s.position.z+P.dir.z*34);else{U=s.position.distanceTo(p.target),s.fov=32,s.near=Math.max(.5,Math.min(24,U*.04)),s.far=U+2600;let yt=oa&&St?x*.17:0;D+=(yt-D)*(1-Math.exp(-I*5)),Math.abs(D)>.5?s.setViewOffset(d,x,0,D,d,x):(s.clearViewOffset(),s.updateProjectionMatrix())}let it=St&&(St.kind==="s"||St.kind==="h");if(St&&!P.on&&(Z||it)){s.updateMatrixWorld(),Dt.set(St.x+(St.kind==="s"?St.nx*1.4:0),St.kind==="s"?St.y:(St.y||0)+1.2,St.z+(St.kind==="s"?St.nz*1.4:0)).applyMatrix4(s.matrixWorldInverse);let yt=it?5.2:St.kind==="t"||St.kind==="a"?0:St.kind==="v"?St.L*.5+3.5:3.6;Ce.uCut.value.set(Dt.x,Dt.y,Dt.z,Ce.uCut.value.w+(yt-Ce.uCut.value.w)*(1-Math.exp(-I*4)))}else Ce.uCut.value.w*=Math.exp(-I*6);{let yt=U<330&&Je>=1.2,pt=p.target,At=yt?Math.max(75,Math.min(230,U*1.7)):0;(yt?!Bn||Math.hypot(pt.x-Ln.x,pt.z-Ln.z)>At*.22||At>fs*1.3||At<fs*.6:Bn)&&(fs=At,Bn=yt,Ln.set(yt?pt.x:-70,0,yt?pt.z:-35),c.left=yt?-At:-760,c.right=yt?At:760,c.top=yt?At:620,c.bottom=yt?-At:-620,c.updateProjectionMatrix(),a.target.position.copy(Ln),a.position.set(Ln.x-350,620,Ln.z+415),a.target.updateMatrixWorld(),a.updateMatrixWorld(),a.shadow.normalBias=yt?At*.0016:.9,re())}l.tanks.visible=U<1100,l.lampsM.visible=U<800;for(let yt of l.stallM)yt.visible=U<900;h.plm.visible=U<420;for(let[yt,pt,At,Wt]of qc)yt.visible=U<At,pt.visible=U>=At&&U<Wt;{let yt=p.target,pt=U<260?150:0;(pt!==wi[2]||pt&&Math.hypot(yt.x-wi[0],yt.z-wi[1])>30)&&(wi=[yt.x,yt.z,pt],l.focus(yt.x,yt.z,pt))}h.dm.visible=U<700,P.station.visible=P.on?Math.hypot(s.position.x-l.st.cx,s.position.z-l.st.cz)<420:U<360;for(let yt in P.cm)P.cm[yt].visible=P.station.visible&&U<260;u.m.uniforms.uIn.value=P.on==="coach"||P.on==="cab"||P.on==="station"?1:0;{let yt=Ce.uCut.value.w>.02,pt=yt?l.bcut:l.bmat;for(let At of l.blocks)At.userData.d=At.userData.c.distanceToSquared(s.position),At.material!==pt&&(At.material=pt);l.blocks.slice().sort((At,Wt)=>At.userData.d-Wt.userData.d).forEach((At,Wt)=>{At.renderOrder=-7+Wt*.01})}u.render(n,s),Fe.classList.toggle("zoomed",U<700);let Tt=U<760;for(let yt of $t){Dt.copy(yt.v).project(s);let pt=(Dt.x*.5+.5)*d,At=(-Dt.y*.5+.5)*x,Wt=Dt.z<1&&pt>-40&&pt<d+40&&At>0&&At<x&&!Z&&!He&&!P.on;yt.b.style.visibility=Wt?"":"hidden",Wt&&(yt.b.style.transform=`translate(${pt.toFixed(1)}px,${At.toFixed(1)}px)`,yt.b.classList.toggle("nm",Tt&&!oa))}P.on&&(we-=I)<0&&(we=.3,Mt());{let yt=P.on?3:s.position.distanceTo(p.target),pt=h.air,At=Vt=>Vt.st==="fly"?Math.hypot(Vt.x-s.position.x,Vt.y-s.position.y,Vt.z-s.position.z):1e9,Wt=h.trains.reduce((Vt,ue)=>ue.st==="wait"?Vt:Math.min(Vt,Math.hypot(ue.x-s.position.x,13-s.position.y,ue.z-s.position.z)),1e9),Nt=P.on==="coach"||P.on==="cab";Q.update(I,{near:Math.max(0,Math.min(1,1-(yt-20)/620)),night:rt,inside:Nt?"car":P.on==="station"?"hall":"",rail:Nt?Math.min(1,P.tr.v/15):Math.max(0,1-Wt/110)*.7,v:Nt?P.tr.v:13,heli:Math.max(...pt.map(Vt=>Vt.ty==="heli"?Math.max(0,1-At(Vt)/420)**2:0))*(Nt?.3:1),jet:Math.max(...pt.map(Vt=>Vt.ty==="plane"?Math.max(0,1-At(Vt)/1100)**1.5:0))*(Nt?.3:1)})}St&&performance.now()-L>400&&(L=performance.now(),nt())}function Kn(I){if(requestAnimationFrame(Kn),!Jt||window.__hold)return;let U=Math.min(.1,(I-te)/1e3);if(te=I,ze(U),ne+=(U*1e3-ne)*.05,Se+=U,Se>1.6&&(Se=0,Je>=1.2&&!H)){let it=Math.min(1,v);ne>25?(u.samples?u.aa(0):g>it+.01?(g=Math.max(it,g*.86),M()):ne>40&&g>.72&&(g=Math.max(.72,g*.88),M()),Ze=-4):ne<13&&g<v&&Ze++>3&&(Ze=0,g=Math.min(v,g*1.12),M())}}window.__town={ins:P,inside:at,outside:T,snd:Q,menu:j,air:N,arrive:C,hud:J,insTick:Mt,T:l,sim:h,comp:u,scene:n,frame:ze,cam:s,ctl:p,go:X,openL:zn,closeL:R,select:xt,setNight:tt,setLang:kt,pose:b,renderer:e,resize:M,U:Ce,setPR:I=>{g=v=I,M()},end:()=>{H&&(H.k=.9999),D=oa&&St?x*.17:0,Ce.uCut.value.w=St&&(Z||St.kind==="s"||St.kind==="h")?5.2:0,ci=Si,rt=_t,Je=1.19}},ze(.001),aa.classList.add("gone"),setTimeout(()=>aa.remove(),900),Fe.classList.add("ready"),te=performance.now(),requestAnimationFrame(Kn);let Ei=location.hash.slice(1),rn={coach:"coach",driver:"cab",station:"station",footpath:"street"};On.some(I=>I.id===Ei)?setTimeout(()=>zn(Ei,!1),ai?0:2300):rn[Ei]?setTimeout(()=>ft[rn[Ei]](),ai?0:2e3):ai||setTimeout(()=>{!Fe.classList.contains("used")&&!He&&!St&&!H&&!P.on&&mt.hidden&&scrollY<80&&X(C(),3600)},2500)}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
