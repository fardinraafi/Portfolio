(()=>{var Xn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ni={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Cu=0,sl=1,Pu=2;var Tr=1,Dc=2,fi=3,jn=0,nn=1,Mn=2;var Pi=0,zs=1,rl=2,ol=3,al=4,Ar=5,di=100,Lu=101,Iu=102,cl=103,ll=104,Rr=200,Js=201,Du=202,Uu=203,Qi=204,ts=205,Nu=206,Ou=207,Fu=208,zu=209,Bu=210,ku=211,Hu=212,Vu=213,Gu=214,Wu=0,Xu=1,qu=2,yo=3,Yu=4,$u=5,Zu=6,Ju=7,Ih=0,Ku=1,ju=2,Li=0,Qu=1,tf=2,ef=3,nf=4,sf=5,rf=6;var Dh=300,Hs=301,Vs=302,ja=303,Qa=304,Go=306,tc=1e3,kn=1001,ec=1002,hn=1003,hl=1004;var _a=1005;var un=1006,of=1007;var _r=1008;var Ii=1009,af=1010,cf=1011,Uc=1012,Uh=1013,Kn=1014,Ci=1015,es=1016,Nh=1017,Oh=1018,Ji=1020,lf=1021,Hn=1023,hf=1024,uf=1025,Ki=1026,Gs=1027,ff=1028,Fh=1029,df=1030,zh=1031,Bh=1033,ya=33776,va=33777,ba=33778,Ma=33779,ul=35840,fl=35841,dl=35842,pl=35843,kh=36196,ml=37492,gl=37496,xl=37808,_l=37809,yl=37810,vl=37811,bl=37812,Ml=37813,Sl=37814,wl=37815,El=37816,Tl=37817,Al=37818,Rl=37819,Cl=37820,Pl=37821,Sa=36492,Ll=36494,Il=36495,pf=36283,Dl=36284,Ul=36285,Nl=36286;var vo=2300,bo=2301,wa=2302,Ol=2400,Fl=2401,zl=2402;var Hh=3e3,ji=3001,mf=3200,Nc=3201,Vh=0,gf=1,Dn="",Je="srgb",Vn="srgb-linear",Oc="display-p3",Wo="display-p3-linear",Mo="linear",Te="srgb",So="rec709",wo="p3";var xs=7680;var Bl=519,xf=512,_f=513,yf=514,Gh=515,vf=516,bf=517,Mf=518,Sf=519,kl=35044,as=35048;var Hl="300 es",nc=1035,pi=2e3,Eo=2001,Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vl=1234567,pr=Math.PI/180,yr=180/Math.PI;function Ks(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function Ze(i,t,e){return Math.max(t,Math.min(e,i))}function Fc(i,t){return(i%t+t)%t}function wf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ef(i,t,e){return i!==t?(e-i)/(t-i):0}function mr(i,t,e){return(1-e)*i+e*t}function Tf(i,t,e,n){return mr(i,t,1-Math.exp(-e*n))}function Af(i,t=1){return t-Math.abs(Fc(i,t*2)-t)}function Rf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Cf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Pf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Lf(i,t){return i+Math.random()*(t-i)}function If(i){return i*(.5-Math.random())}function Df(i){i!==void 0&&(Vl=i);let t=Vl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Uf(i){return i*pr}function Nf(i){return i*yr}function ic(i){return(i&i-1)===0&&i!==0}function Of(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function To(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ff(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),x=r((n-t)/2),v=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*v,c*x,a*l);break;case"YXY":i.set(c*x,a*h,c*v,a*l);break;case"ZYZ":i.set(c*v,c*x,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Us(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function cn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Wh={DEG2RAD:pr,RAD2DEG:yr,generateUUID:Ks,clamp:Ze,euclideanModulo:Fc,mapLinear:wf,inverseLerp:Ef,lerp:mr,damp:Tf,pingpong:Af,smoothstep:Rf,smootherstep:Cf,randInt:Pf,randFloat:Lf,randFloatSpread:If,seededRandom:Df,degToRad:Uf,radToDeg:Nf,isPowerOfTwo:ic,ceilPowerOfTwo:Of,floorPowerOfTwo:To,setQuaternionFromProperEuler:Ff,normalize:cn,denormalize:Us},Vt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fe=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],x=n[5],v=n[8],m=s[0],p=s[3],d=s[6],_=s[1],g=s[4],y=s[7],b=s[2],M=s[5],T=s[8];return r[0]=o*m+a*_+c*b,r[3]=o*p+a*g+c*M,r[6]=o*d+a*y+c*T,r[1]=l*m+h*_+u*b,r[4]=l*p+h*g+u*M,r[7]=l*d+h*y+u*T,r[2]=f*m+x*_+v*b,r[5]=f*p+x*g+v*M,r[8]=f*d+x*y+v*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,x=l*r-o*c,v=e*u+n*f+s*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/v;return t[0]=u*m,t[1]=(s*l-h*n)*m,t[2]=(a*n-s*o)*m,t[3]=f*m,t[4]=(h*e-s*c)*m,t[5]=(s*r-a*e)*m,t[6]=x*m,t[7]=(n*c-l*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ea.makeScale(t,e)),this}rotate(t){return this.premultiply(Ea.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ea.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ea=new fe;function Xh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zf(){let i=Ao("canvas");return i.style.display="block",i}var Gl={};function gr(i){i in Gl||(Gl[i]=!0,console.warn(i))}var Wl=new fe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Xl=new fe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Yr={[Vn]:{transfer:Mo,primaries:So,toReference:i=>i,fromReference:i=>i},[Je]:{transfer:Te,primaries:So,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Wo]:{transfer:Mo,primaries:wo,toReference:i=>i.applyMatrix3(Xl),fromReference:i=>i.applyMatrix3(Wl)},[Oc]:{transfer:Te,primaries:wo,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Xl),fromReference:i=>i.applyMatrix3(Wl).convertLinearToSRGB()}},Bf=new Set([Vn,Wo]),xe={enabled:!0,_workingColorSpace:Vn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Bf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Yr[t].toReference,s=Yr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Yr[i].primaries},getTransfer:function(i){return i===Dn?Mo:Yr[i].transfer}};function Bs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ta(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _s,Ro=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{_s===void 0&&(_s=Ao("canvas")),_s.width=t.width,_s.height=t.height;let n=_s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=_s}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ao("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bs(e[n]/255)*255):e[n]=Bs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kf=0,Co=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Ks(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Aa(s[o].image)):r.push(Aa(s[o]))}else r=Aa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Aa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hf=0,Un=class i extends Qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=kn,s=kn,r=un,o=_r,a=Hn,c=Ii,l=i.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Ks(),this.name="",this.source=new Co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ji?Je:Dn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tc:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tc:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Je?ji:Hh}set encoding(t){gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ji?Je:Dn}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Dh;Un.DEFAULT_ANISOTROPY=1;var Me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],x=c[5],v=c[9],m=c[2],p=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(v+p)<.1&&Math.abs(l+x+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let g=(l+1)/2,y=(x+1)/2,b=(d+1)/2,M=(h+f)/4,T=(u+m)/4,k=(v+p)/4;return g>y&&g>b?g<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(g),s=M/n,r=T/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=k/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=T/r,s=k/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-v)*(p-v)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-v)/_,this.y=(u-m)/_,this.z=(f-h)/_,this.w=Math.acos((l+x+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sc=class extends Qn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(gr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ji?Je:Dn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Un(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Co(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends sc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Po=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rc=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var En=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],x=r[o+1],v=r[o+2],m=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=x,t[e+2]=v,t[e+3]=m;return}if(u!==m||c!==f||l!==x||h!==v){let p=1-a,d=c*f+l*x+h*v+u*m,_=d>=0?1:-1,g=1-d*d;if(g>Number.EPSILON){let b=Math.sqrt(g),M=Math.atan2(b,d*_);p=Math.sin(p*M)/b,a=Math.sin(a*M)/b}let y=a*_;if(c=c*p+f*y,l=l*p+x*y,h=h*p+v*y,u=u*p+m*y,p===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],x=r[o+2],v=r[o+3];return t[e]=a*v+h*u+c*x-l*f,t[e+1]=c*v+h*f+l*u-a*x,t[e+2]=l*v+h*x+a*f-c*u,t[e+3]=h*v-a*u-c*f-l*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),x=c(s/2),v=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*x*v,this._y=l*x*u-f*h*v,this._z=l*h*v+f*x*u,this._w=l*h*u-f*x*v;break;case"YXZ":this._x=f*h*u+l*x*v,this._y=l*x*u-f*h*v,this._z=l*h*v-f*x*u,this._w=l*h*u+f*x*v;break;case"ZXY":this._x=f*h*u-l*x*v,this._y=l*x*u+f*h*v,this._z=l*h*v+f*x*u,this._w=l*h*u-f*x*v;break;case"ZYX":this._x=f*h*u-l*x*v,this._y=l*x*u+f*h*v,this._z=l*h*v-f*x*u,this._w=l*h*u+f*x*v;break;case"YZX":this._x=f*h*u+l*x*v,this._y=l*x*u+f*h*v,this._z=l*h*v-f*x*u,this._w=l*h*u-f*x*v;break;case"XZY":this._x=f*h*u-l*x*v,this._y=l*x*u-f*h*v,this._z=l*h*v+f*x*u,this._w=l*h*u+f*x*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let x=.5/Math.sqrt(f+1);this._w=.25/x,this._x=(h-c)*x,this._y=(r-l)*x,this._z=(o-s)*x}else if(n>a&&n>u){let x=2*Math.sqrt(1+n-a-u);this._w=(h-c)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+l)/x}else if(a>u){let x=2*Math.sqrt(1+a-n-u);this._w=(r-l)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(c+h)/x}else{let x=2*Math.sqrt(1+u-n-a);this._w=(o-s)/x,this._x=(r+l)/x,this._y=(c+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ze(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let x=1-e;return this._w=x*o+e*this._w,this._x=x*n+e*this._x,this._y=x*s+e*this._y,this._z=x*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ql.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ql.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ra.copy(this).projectOnVector(t),this.sub(Ra)}reflect(t){return this.sub(Ra.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ra=new z,ql=new En,Gn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$r.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$r.copy(n.boundingBox)),$r.applyMatrix4(t.matrixWorld),this.union($r)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ar),Zr.subVectors(this.max,ar),ys.subVectors(t.a,ar),vs.subVectors(t.b,ar),bs.subVectors(t.c,ar),wi.subVectors(vs,ys),Ei.subVectors(bs,vs),Wi.subVectors(ys,bs);let e=[0,-wi.z,wi.y,0,-Ei.z,Ei.y,0,-Wi.z,Wi.y,wi.z,0,-wi.x,Ei.z,0,-Ei.x,Wi.z,0,-Wi.x,-wi.y,wi.x,0,-Ei.y,Ei.x,0,-Wi.y,Wi.x,0];return!Ca(e,ys,vs,bs,Zr)||(e=[1,0,0,0,1,0,0,0,1],!Ca(e,ys,vs,bs,Zr))?!1:(Jr.crossVectors(wi,Ei),e=[Jr.x,Jr.y,Jr.z],Ca(e,ys,vs,bs,Zr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ai=[new z,new z,new z,new z,new z,new z,new z,new z],Fn=new z,$r=new Gn,ys=new z,vs=new z,bs=new z,wi=new z,Ei=new z,Wi=new z,ar=new z,Zr=new z,Jr=new z,Xi=new z;function Ca(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Xi.fromArray(i,r);let a=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),c=t.dot(Xi),l=e.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Vf=new Gn,cr=new z,Pa=new z,mi=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cr.subVectors(t,this.center);let e=cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(cr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cr.copy(t.center).add(Pa)),this.expandByPoint(cr.copy(t.center).sub(Pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ci=new z,La=new z,Kr=new z,Ti=new z,Ia=new z,jr=new z,Da=new z,Ws=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){La.copy(t).add(e).multiplyScalar(.5),Kr.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(La);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Kr),a=Ti.dot(this.direction),c=-Ti.dot(Kr),l=Ti.lengthSq(),h=Math.abs(1-o*o),u,f,x,v;if(h>0)if(u=o*c-a,f=o*a-c,v=r*h,u>=0)if(f>=-v)if(f<=v){let m=1/h;u*=m,f*=m,x=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),x=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),x=-u*u+f*(f+2*c)+l;else f<=-v?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),x=-u*u+f*(f+2*c)+l):f<=v?(u=0,f=Math.min(Math.max(-r,-c),r),x=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),x=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),x=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(La).addScaledVector(Kr,f),x}intersectSphere(t,e){ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){Ia.subVectors(e,t),jr.subVectors(n,t),Da.crossVectors(Ia,jr);let o=this.direction.dot(Da),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ti.subVectors(this.origin,t);let c=a*this.direction.dot(jr.crossVectors(Ti,jr));if(c<0)return null;let l=a*this.direction.dot(Ia.cross(Ti));if(l<0||c+l>o)return null;let h=-a*Ti.dot(Da);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,x,v,m,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,x,v,m,p)}set(t,e,n,s,r,o,a,c,l,h,u,f,x,v,m,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=x,d[7]=v,d[11]=m,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),o=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,x=o*u,v=a*h,m=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=x+v*l,e[5]=f-m*l,e[9]=-a*c,e[2]=m-f*l,e[6]=v+x*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,x=c*u,v=l*h,m=l*u;e[0]=f+m*a,e[4]=v*a-x,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=x*a-v,e[6]=m+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,x=c*u,v=l*h,m=l*u;e[0]=f-m*a,e[4]=-o*u,e[8]=v+x*a,e[1]=x+v*a,e[5]=o*h,e[9]=m-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,x=o*u,v=a*h,m=a*u;e[0]=c*h,e[4]=v*l-x,e[8]=f*l+m,e[1]=c*u,e[5]=m*l+f,e[9]=x*l-v,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,x=o*l,v=a*c,m=a*l;e[0]=c*h,e[4]=m-f*u,e[8]=v*u+x,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=x*u+v,e[10]=f-m*u}else if(t.order==="XZY"){let f=o*c,x=o*l,v=a*c,m=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+m,e[5]=o*h,e[9]=x*u-v,e[2]=v*u-x,e[6]=a*h,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gf,t,Wf)}lookAt(t,e,n){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ai.crossVectors(n,yn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ai.crossVectors(n,yn)),Ai.normalize(),Qr.crossVectors(yn,Ai),s[0]=Ai.x,s[4]=Qr.x,s[8]=yn.x,s[1]=Ai.y,s[5]=Qr.y,s[9]=yn.y,s[2]=Ai.z,s[6]=Qr.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],x=n[13],v=n[2],m=n[6],p=n[10],d=n[14],_=n[3],g=n[7],y=n[11],b=n[15],M=s[0],T=s[4],k=s[8],S=s[12],A=s[1],B=s[5],it=s[9],V=s[13],N=s[2],Z=s[6],I=s[10],j=s[14],q=s[3],G=s[7],st=s[11],dt=s[15];return r[0]=o*M+a*A+c*N+l*q,r[4]=o*T+a*B+c*Z+l*G,r[8]=o*k+a*it+c*I+l*st,r[12]=o*S+a*V+c*j+l*dt,r[1]=h*M+u*A+f*N+x*q,r[5]=h*T+u*B+f*Z+x*G,r[9]=h*k+u*it+f*I+x*st,r[13]=h*S+u*V+f*j+x*dt,r[2]=v*M+m*A+p*N+d*q,r[6]=v*T+m*B+p*Z+d*G,r[10]=v*k+m*it+p*I+d*st,r[14]=v*S+m*V+p*j+d*dt,r[3]=_*M+g*A+y*N+b*q,r[7]=_*T+g*B+y*Z+b*G,r[11]=_*k+g*it+y*I+b*st,r[15]=_*S+g*V+y*j+b*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],x=t[14],v=t[3],m=t[7],p=t[11],d=t[15];return v*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*x-n*c*x)+m*(+e*c*x-e*l*f+r*o*f-s*o*x+s*l*h-r*c*h)+p*(+e*l*u-e*a*x-r*o*u+n*o*x+r*a*h-n*l*h)+d*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],x=t[11],v=t[12],m=t[13],p=t[14],d=t[15],_=u*p*l-m*f*l+m*c*x-a*p*x-u*c*d+a*f*d,g=v*f*l-h*p*l-v*c*x+o*p*x+h*c*d-o*f*d,y=h*m*l-v*u*l+v*a*x-o*m*x-h*a*d+o*u*d,b=v*u*c-h*m*c-v*a*f+o*m*f+h*a*p-o*u*p,M=e*_+n*g+s*y+r*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return t[0]=_*T,t[1]=(m*f*r-u*p*r-m*s*x+n*p*x+u*s*d-n*f*d)*T,t[2]=(a*p*r-m*c*r+m*s*l-n*p*l-a*s*d+n*c*d)*T,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*x-n*c*x)*T,t[4]=g*T,t[5]=(h*p*r-v*f*r+v*s*x-e*p*x-h*s*d+e*f*d)*T,t[6]=(v*c*r-o*p*r-v*s*l+e*p*l+o*s*d-e*c*d)*T,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*x+e*c*x)*T,t[8]=y*T,t[9]=(v*u*r-h*m*r-v*n*x+e*m*x+h*n*d-e*u*d)*T,t[10]=(o*m*r-v*a*r+v*n*l-e*m*l-o*n*d+e*a*d)*T,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*x-e*a*x)*T,t[12]=b*T,t[13]=(h*m*s-v*u*s+v*n*f-e*m*f-h*n*p+e*u*p)*T,t[14]=(v*a*s-o*m*s-v*n*c+e*m*c+o*n*p-e*a*p)*T,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,x=r*h,v=r*u,m=o*h,p=o*u,d=a*u,_=c*l,g=c*h,y=c*u,b=n.x,M=n.y,T=n.z;return s[0]=(1-(m+d))*b,s[1]=(x+y)*b,s[2]=(v-g)*b,s[3]=0,s[4]=(x-y)*M,s[5]=(1-(f+d))*M,s[6]=(p+_)*M,s[7]=0,s[8]=(v+g)*T,s[9]=(p-_)*T,s[10]=(1-(f+m))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),a=Ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],zn.copy(this);let l=1/r,h=1/o,u=1/a;return zn.elements[0]*=l,zn.elements[1]*=l,zn.elements[2]*=l,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,e.setFromRotationMatrix(zn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=pi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),x,v;if(a===pi)x=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Eo)x=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=pi){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,x=(n+s)*h,v,m;if(a===pi)v=(o+r)*u,m=-2*u;else if(a===Eo)v=r*u,m=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-x,c[2]=0,c[6]=0,c[10]=m,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ms=new z,zn=new Se,Gf=new z(0,0,0),Wf=new z(1,1,1),Ai=new z,Qr=new z,yn=new z,Yl=new Se,$l=new En,Lo=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,x),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,x),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,x),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,x));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $l.setFromEuler(this),this.setFromQuaternion($l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Lo.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xf=0,Zl=new z,Ss=new En,li=new Se,to=new z,lr=new z,qf=new z,Yf=new En,Jl=new z(1,0,0),Kl=new z(0,1,0),jl=new z(0,0,1),$f={type:"added"},Zf={type:"removed"},mn=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Lo,n=new En,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new fe}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(Jl,t)}rotateY(t){return this.rotateOnAxis(Kl,t)}rotateZ(t){return this.rotateOnAxis(jl,t)}translateOnAxis(t,e){return Zl.copy(t).applyQuaternion(this.quaternion),this.position.add(Zl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jl,t)}translateY(t){return this.translateOnAxis(Kl,t)}translateZ(t){return this.translateOnAxis(jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?to.copy(t):to.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(lr,to,this.up):li.lookAt(to,lr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(li),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent($f)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zf)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,qf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,Yf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),x=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),x.length>0&&(n.animations=x),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};mn.DEFAULT_UP=new z(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new z,hi=new z,Ua=new z,ui=new z,ws=new z,Es=new z,Ql=new z,Na=new z,Oa=new z,Fa=new z,eo=!1,Ns=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),hi.subVectors(n,e),Ua.subVectors(t,e);let o=Bn.dot(Bn),a=Bn.dot(hi),c=Bn.dot(Ua),l=hi.dot(hi),h=hi.dot(Ua),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,x=(l*c-a*h)*f,v=(o*h-a*c)*f;return r.set(1-x-v,v,x)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getUV(t,e,n,s,r,o,a,c){return eo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),eo=!0),this.getInterpolation(t,e,n,s,r,o,a,c)}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ui.x),c.addScaledVector(o,ui.y),c.addScaledVector(a,ui.z),c)}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),hi.subVectors(t,e),Bn.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Bn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return eo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),eo=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ws.subVectors(s,n),Es.subVectors(r,n),Na.subVectors(t,n);let c=ws.dot(Na),l=Es.dot(Na);if(c<=0&&l<=0)return e.copy(n);Oa.subVectors(t,s);let h=ws.dot(Oa),u=Es.dot(Oa);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ws,o);Fa.subVectors(t,r);let x=ws.dot(Fa),v=Es.dot(Fa);if(v>=0&&x<=v)return e.copy(r);let m=x*l-c*v;if(m<=0&&l>=0&&v<=0)return a=l/(l-v),e.copy(n).addScaledVector(Es,a);let p=h*v-x*u;if(p<=0&&u-h>=0&&x-v>=0)return Ql.subVectors(r,s),a=(u-h)/(u-h+(x-v)),e.copy(s).addScaledVector(Ql,a);let d=1/(p+m+f);return o=m*d,a=f*d,e.copy(n).addScaledVector(ws,o).addScaledVector(Es,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},no={h:0,s:0,l:0};function za(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=Fc(t,1),e=Ze(e,0,1),n=Ze(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=za(o,r,t+1/3),this.g=za(o,r,t),this.b=za(o,r,t-1/3)}return xe.toWorkingColorSpace(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=qh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}copyLinearToSRGB(t){return this.r=Ta(t.r),this.g=Ta(t.g),this.b=Ta(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return xe.fromWorkingColorSpace(tn.copy(this),t),Math.round(Ze(tn.r*255,0,255))*65536+Math.round(Ze(tn.g*255,0,255))*256+Math.round(Ze(tn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.fromWorkingColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.fromWorkingColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=Je){xe.fromWorkingColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(no);let n=mr(Ri.h,no.h,e),s=mr(Ri.s,no.s,e),r=mr(Ri.l,no.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new ee;ee.NAMES=qh;var Jf=0,ns=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Ks(),this.name="",this.type="Material",this.blending=zs,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qi,this.blendDst=ts,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=yo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qi&&(n.blendSrc=this.blendSrc),this.blendDst!==ts&&(n.blendDst=this.blendDst),this.blendEquation!==di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==yo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Di=class extends ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var He=new z,io=new Vt,Oe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=kl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)io.fromBufferAttribute(this,e),io.applyMatrix3(t),this.setXY(e,io.x,io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Us(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=cn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Us(e,this.array)),e}setX(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Us(e,this.array)),e}setY(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Us(e,this.array)),e}setZ(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Us(e,this.array)),e}setW(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array),s=cn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array),s=cn(s,this.array),r=cn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kl&&(t.usage=this.usage),t}};var Io=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Do=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fn=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}};var Kf=0,In=new Se,Ba=new mn,Ts=new z,vn=new Gn,hr=new Gn,$e=new z,Tn=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Ks(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xh(t)?Do:Io)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return Ba.lookAt(t),Ba.updateMatrix(),this.applyMatrix4(Ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new fn(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];hr.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(vn.min,hr.min),vn.expandByPoint($e),$e.addVectors(vn.max,hr.max),vn.expandByPoint($e)):(vn.expandByPoint(hr.min),vn.expandByPoint(hr.max))}vn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)$e.fromBufferAttribute(a,l),c&&(Ts.fromBufferAttribute(t,l),$e.add(Ts)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oe(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let A=0;A<a;A++)l[A]=new z,h[A]=new z;let u=new z,f=new z,x=new z,v=new Vt,m=new Vt,p=new Vt,d=new z,_=new z;function g(A,B,it){u.fromArray(s,A*3),f.fromArray(s,B*3),x.fromArray(s,it*3),v.fromArray(o,A*2),m.fromArray(o,B*2),p.fromArray(o,it*2),f.sub(u),x.sub(u),m.sub(v),p.sub(v);let V=1/(m.x*p.y-p.x*m.y);isFinite(V)&&(d.copy(f).multiplyScalar(p.y).addScaledVector(x,-m.y).multiplyScalar(V),_.copy(x).multiplyScalar(m.x).addScaledVector(f,-p.x).multiplyScalar(V),l[A].add(d),l[B].add(d),l[it].add(d),h[A].add(_),h[B].add(_),h[it].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let A=0,B=y.length;A<B;++A){let it=y[A],V=it.start,N=it.count;for(let Z=V,I=V+N;Z<I;Z+=3)g(n[Z+0],n[Z+1],n[Z+2])}let b=new z,M=new z,T=new z,k=new z;function S(A){T.fromArray(r,A*3),k.copy(T);let B=l[A];b.copy(B),b.sub(T.multiplyScalar(T.dot(B))).normalize(),M.crossVectors(k,B);let V=M.dot(h[A])<0?-1:1;c[A*4]=b.x,c[A*4+1]=b.y,c[A*4+2]=b.z,c[A*4+3]=V}for(let A=0,B=y.length;A<B;++A){let it=y[A],V=it.start,N=it.count;for(let Z=V,I=V+N;Z<I;Z+=3)S(n[Z+0]),S(n[Z+1]),S(n[Z+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,x=n.count;f<x;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,u=new z;if(t)for(let f=0,x=t.count;f<x;f+=3){let v=t.getX(f+0),m=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,x=e.count;f<x;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),x=0,v=0;for(let m=0,p=c.length;m<p;m++){a.isInterleavedBufferAttribute?x=c[m]*a.data.stride+a.offset:x=c[m]*h;for(let d=0;d<h;d++)f[v++]=l[x++]}return new Oe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],x=t(f,n);c.push(x)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let x=l[u];h.push(x.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,x=u.length;f<x;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},th=new Se,qi=new Ws,so=new mi,eh=new z,As=new z,Rs=new z,Cs=new z,ka=new z,ro=new z,oo=new Vt,ao=new Vt,co=new Vt,nh=new z,ih=new z,sh=new z,lo=new z,ho=new z,oe=class extends mn{constructor(t=new Tn,e=new Di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ro.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(ka.fromBufferAttribute(u,t),o?ro.addScaledVector(ka,h):ro.addScaledVector(ka.sub(e),h))}e.add(ro)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(so.containsPoint(qi.origin)===!1&&(qi.intersectSphere(so,eh)===null||qi.origin.distanceToSquared(eh)>(t.far-t.near)**2))&&(th.copy(r).invert(),qi.copy(t.ray).applyMatrix4(th),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,x=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,m=f.length;v<m;v++){let p=f[v],d=o[p.materialIndex],_=Math.max(p.start,x.start),g=Math.min(a.count,Math.min(p.start+p.count,x.start+x.count));for(let y=_,b=g;y<b;y+=3){let M=a.getX(y),T=a.getX(y+1),k=a.getX(y+2);s=uo(this,d,t,n,l,h,u,M,T,k),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,x.start),m=Math.min(a.count,x.start+x.count);for(let p=v,d=m;p<d;p+=3){let _=a.getX(p),g=a.getX(p+1),y=a.getX(p+2);s=uo(this,o,t,n,l,h,u,_,g,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,m=f.length;v<m;v++){let p=f[v],d=o[p.materialIndex],_=Math.max(p.start,x.start),g=Math.min(c.count,Math.min(p.start+p.count,x.start+x.count));for(let y=_,b=g;y<b;y+=3){let M=y,T=y+1,k=y+2;s=uo(this,d,t,n,l,h,u,M,T,k),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,x.start),m=Math.min(c.count,x.start+x.count);for(let p=v,d=m;p<d;p+=3){let _=p,g=p+1,y=p+2;s=uo(this,o,t,n,l,h,u,_,g,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function jf(i,t,e,n,s,r,o,a){let c;if(t.side===nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===jn,a),c===null)return null;ho.copy(a),ho.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ho);return l<e.near||l>e.far?null:{distance:l,point:ho.clone(),object:i}}function uo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,As),i.getVertexPosition(c,Rs),i.getVertexPosition(l,Cs);let h=jf(i,t,e,n,As,Rs,Cs,lo);if(h){s&&(oo.fromBufferAttribute(s,a),ao.fromBufferAttribute(s,c),co.fromBufferAttribute(s,l),h.uv=Ns.getInterpolation(lo,As,Rs,Cs,oo,ao,co,new Vt)),r&&(oo.fromBufferAttribute(r,a),ao.fromBufferAttribute(r,c),co.fromBufferAttribute(r,l),h.uv1=Ns.getInterpolation(lo,As,Rs,Cs,oo,ao,co,new Vt),h.uv2=h.uv1),o&&(nh.fromBufferAttribute(o,a),ih.fromBufferAttribute(o,c),sh.fromBufferAttribute(o,l),h.normal=Ns.getInterpolation(lo,As,Rs,Cs,nh,ih,sh,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new z,materialIndex:0};Ns.getNormal(As,Rs,Cs,u.normal),h.face=u}return h}var is=class i extends Tn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,x=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new fn(l,3)),this.setAttribute("normal",new fn(h,3)),this.setAttribute("uv",new fn(u,2));function v(m,p,d,_,g,y,b,M,T,k,S){let A=y/T,B=b/k,it=y/2,V=b/2,N=M/2,Z=T+1,I=k+1,j=0,q=0,G=new z;for(let st=0;st<I;st++){let dt=st*B-V;for(let bt=0;bt<Z;bt++){let Q=bt*A-it;G[m]=Q*_,G[p]=dt*g,G[d]=N,l.push(G.x,G.y,G.z),G[m]=0,G[p]=0,G[d]=M>0?1:-1,h.push(G.x,G.y,G.z),u.push(bt/T),u.push(1-st/k),j+=1}}for(let st=0;st<k;st++)for(let dt=0;dt<T;dt++){let bt=f+dt+Z*st,Q=f+dt+Z*(st+1),gt=f+(dt+1)+Z*(st+1),Pt=f+(dt+1)+Z*st;c.push(bt,Q,Pt),c.push(Q,gt,Pt),q+=6}a.addGroup(x,q,S),x+=q,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ln(i){let t={};for(let e=0;e<i.length;e++){let n=Xs(i[e]);for(let s in n)t[s]=n[s]}return t}function Qf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yh(i){return i.getRenderTarget()===null?i.outputColorSpace:xe.workingColorSpace}var td={clone:Xs,merge:ln},ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ge=class extends ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ed,this.fragmentShader=nd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=Qf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},qs=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},en=class extends qs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ps=-90,Ls=1,oc=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Ps,Ls,t,e);s.layers=this.layers,this.add(s);let r=new en(Ps,Ls,t,e);r.layers=this.layers,this.add(r);let o=new en(Ps,Ls,t,e);o.layers=this.layers,this.add(o);let a=new en(Ps,Ls,t,e);a.layers=this.layers,this.add(a);let c=new en(Ps,Ls,t,e);c.layers=this.layers,this.add(c);let l=new en(Ps,Ls,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,x),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Uo=class extends Un{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Hs,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ac=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(gr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ji?Je:Dn),this.texture=new Uo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new is(5,5,5),r=new Ge({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Pi});r.uniforms.tEquirect.value=e;let o=new oe(s,r),a=e.minFilter;return e.minFilter===_r&&(e.minFilter=un),new oc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ha=new z,id=new z,sd=new fe,bn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ha.subVectors(n,e).cross(id.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ha),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||sd.getNormalMatrix(t),s=this.coplanarPoint(Ha).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new mi,fo=new z,br=class{constructor(t=new bn,e=new bn,n=new bn,s=new bn,r=new bn,o=new bn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],x=s[8],v=s[9],m=s[10],p=s[11],d=s[12],_=s[13],g=s[14],y=s[15];if(n[0].setComponents(c-r,f-l,p-x,y-d).normalize(),n[1].setComponents(c+r,f+l,p+x,y+d).normalize(),n[2].setComponents(c+o,f+h,p+v,y+_).normalize(),n[3].setComponents(c-o,f-h,p-v,y-_).normalize(),n[4].setComponents(c-a,f-u,p-m,y-g).normalize(),e===pi)n[5].setComponents(c+a,f+u,p+m,y+g).normalize();else if(e===Eo)n[5].setComponents(a,u,m,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fo.x=s.normal.x>0?t.max.x:t.min.x,fo.y=s.normal.y>0?t.max.y:t.min.y,fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $h(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function rd(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,f=l.usage,x=u.byteLength,v=i.createBuffer();i.bindBuffer(h,v),i.bufferData(h,u,f),l.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)m=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:v,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:x}}function r(l,h,u){let f=h.array,x=h._updateRange,v=h.updateRanges;if(i.bindBuffer(u,l),x.count===-1&&v.length===0&&i.bufferSubData(u,0,f),v.length!==0){for(let m=0,p=v.length;m<p;m++){let d=v[m];e?i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}x.count!==-1&&(e?i.bufferSubData(u,x.offset*f.BYTES_PER_ELEMENT,f,x.offset,x.count):i.bufferSubData(u,x.offset*f.BYTES_PER_ELEMENT,f.subarray(x.offset,x.offset+x.count)),x.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var ti=class i extends Tn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,x=[],v=[],m=[],p=[];for(let d=0;d<h;d++){let _=d*f-o;for(let g=0;g<l;g++){let y=g*u-r;v.push(y,-_,0),m.push(0,0,1),p.push(g/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<a;_++){let g=_+l*d,y=_+l*(d+1),b=_+1+l*(d+1),M=_+1+l*d;x.push(g,y,M),x.push(y,b,M)}this.setIndex(x),this.setAttribute("position",new fn(v,3)),this.setAttribute("normal",new fn(m,3)),this.setAttribute("uv",new fn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},od=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ad=`#ifdef USE_ALPHAHASH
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
#endif`,cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ld=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,ud=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fd=`#ifdef USE_AOMAP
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
#endif`,dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pd=`#ifdef USE_BATCHING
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
#endif`,md=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,gd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_d=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yd=`#ifdef USE_IRIDESCENCE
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
#endif`,vd=`#ifdef USE_BUMPMAP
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
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Cd=`#define PI 3.141592653589793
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
} // validated`,Pd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ld=`vec3 transformedNormal = objectNormal;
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
#endif`,Id=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ud=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Od="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fd=`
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
}`,zd=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yd=`#ifdef USE_GRADIENTMAP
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
}`,$d=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Zd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jd=`uniform bool receiveShadow;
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
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sp=`PhysicalMaterial material;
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
#endif`,rp=`struct PhysicalMaterial {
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
}`,op=`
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
#endif`,ap=`#if defined( RE_IndirectDiffuse )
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
#endif`,cp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,fp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,dp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gp=`#if defined( USE_POINTS_UV )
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
#endif`,xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vp=`#ifdef USE_MORPHNORMALS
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
#endif`,bp=`#ifdef USE_MORPHTARGETS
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
#endif`,Mp=`#ifdef USE_MORPHTARGETS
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
#endif`,Sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rp=`#ifdef USE_NORMALMAP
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
#endif`,Cp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Np=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wp=`float getShadowMask() {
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
}`,Xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,Yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$p=`#ifdef USE_SKINNING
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
#endif`,Zp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qp=`#ifdef USE_TRANSMISSION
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
#endif`,tm=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,om=`uniform sampler2D t2D;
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`#include <common>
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
}`,fm=`#if DEPTH_PACKING == 3200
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
}`,dm=`#define DISTANCE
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
}`,pm=`#define DISTANCE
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`uniform float scale;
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
}`,_m=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,vm=`uniform vec3 diffuse;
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
}`,bm=`#define LAMBERT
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
}`,Mm=`#define LAMBERT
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
}`,Sm=`#define MATCAP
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
}`,wm=`#define MATCAP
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
}`,Em=`#define NORMAL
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
}`,Tm=`#define NORMAL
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
}`,Am=`#define PHONG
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
}`,Rm=`#define PHONG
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
}`,Cm=`#define STANDARD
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
}`,Pm=`#define STANDARD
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
}`,Lm=`#define TOON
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
}`,Im=`#define TOON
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
}`,Dm=`uniform float size;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Nm=`#include <common>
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
}`,Om=`uniform vec3 color;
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
}`,Fm=`uniform float rotation;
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
}`,zm=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:od,alphahash_pars_fragment:ad,alphamap_fragment:cd,alphamap_pars_fragment:ld,alphatest_fragment:hd,alphatest_pars_fragment:ud,aomap_fragment:fd,aomap_pars_fragment:dd,batching_pars_vertex:pd,batching_vertex:md,begin_vertex:gd,beginnormal_vertex:xd,bsdfs:_d,iridescence_fragment:yd,bumpmap_pars_fragment:vd,clipping_planes_fragment:bd,clipping_planes_pars_fragment:Md,clipping_planes_pars_vertex:Sd,clipping_planes_vertex:wd,color_fragment:Ed,color_pars_fragment:Td,color_pars_vertex:Ad,color_vertex:Rd,common:Cd,cube_uv_reflection_fragment:Pd,defaultnormal_vertex:Ld,displacementmap_pars_vertex:Id,displacementmap_vertex:Dd,emissivemap_fragment:Ud,emissivemap_pars_fragment:Nd,colorspace_fragment:Od,colorspace_pars_fragment:Fd,envmap_fragment:zd,envmap_common_pars_fragment:Bd,envmap_pars_fragment:kd,envmap_pars_vertex:Hd,envmap_physical_pars_fragment:Qd,envmap_vertex:Vd,fog_vertex:Gd,fog_pars_vertex:Wd,fog_fragment:Xd,fog_pars_fragment:qd,gradientmap_pars_fragment:Yd,lightmap_fragment:$d,lightmap_pars_fragment:Zd,lights_lambert_fragment:Jd,lights_lambert_pars_fragment:Kd,lights_pars_begin:jd,lights_toon_fragment:tp,lights_toon_pars_fragment:ep,lights_phong_fragment:np,lights_phong_pars_fragment:ip,lights_physical_fragment:sp,lights_physical_pars_fragment:rp,lights_fragment_begin:op,lights_fragment_maps:ap,lights_fragment_end:cp,logdepthbuf_fragment:lp,logdepthbuf_pars_fragment:hp,logdepthbuf_pars_vertex:up,logdepthbuf_vertex:fp,map_fragment:dp,map_pars_fragment:pp,map_particle_fragment:mp,map_particle_pars_fragment:gp,metalnessmap_fragment:xp,metalnessmap_pars_fragment:_p,morphcolor_vertex:yp,morphnormal_vertex:vp,morphtarget_pars_vertex:bp,morphtarget_vertex:Mp,normal_fragment_begin:Sp,normal_fragment_maps:wp,normal_pars_fragment:Ep,normal_pars_vertex:Tp,normal_vertex:Ap,normalmap_pars_fragment:Rp,clearcoat_normal_fragment_begin:Cp,clearcoat_normal_fragment_maps:Pp,clearcoat_pars_fragment:Lp,iridescence_pars_fragment:Ip,opaque_fragment:Dp,packing:Up,premultiplied_alpha_fragment:Np,project_vertex:Op,dithering_fragment:Fp,dithering_pars_fragment:zp,roughnessmap_fragment:Bp,roughnessmap_pars_fragment:kp,shadowmap_pars_fragment:Hp,shadowmap_pars_vertex:Vp,shadowmap_vertex:Gp,shadowmask_pars_fragment:Wp,skinbase_vertex:Xp,skinning_pars_vertex:qp,skinning_vertex:Yp,skinnormal_vertex:$p,specularmap_fragment:Zp,specularmap_pars_fragment:Jp,tonemapping_fragment:Kp,tonemapping_pars_fragment:jp,transmission_fragment:Qp,transmission_pars_fragment:tm,uv_pars_fragment:em,uv_pars_vertex:nm,uv_vertex:im,worldpos_vertex:sm,background_vert:rm,background_frag:om,backgroundCube_vert:am,backgroundCube_frag:cm,cube_vert:lm,cube_frag:hm,depth_vert:um,depth_frag:fm,distanceRGBA_vert:dm,distanceRGBA_frag:pm,equirect_vert:mm,equirect_frag:gm,linedashed_vert:xm,linedashed_frag:_m,meshbasic_vert:ym,meshbasic_frag:vm,meshlambert_vert:bm,meshlambert_frag:Mm,meshmatcap_vert:Sm,meshmatcap_frag:wm,meshnormal_vert:Em,meshnormal_frag:Tm,meshphong_vert:Am,meshphong_frag:Rm,meshphysical_vert:Cm,meshphysical_frag:Pm,meshtoon_vert:Lm,meshtoon_frag:Im,points_vert:Dm,points_frag:Um,shadow_vert:Nm,shadow_frag:Om,sprite_vert:Fm,sprite_frag:zm},Lt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Jn={basic:{uniforms:ln([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:ln([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ee(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:ln([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:ln([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:ln([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new ee(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:ln([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:ln([Lt.points,Lt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:ln([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:ln([Lt.common,Lt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:ln([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:ln([Lt.sprite,Lt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:ln([Lt.common,Lt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:ln([Lt.lights,Lt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Jn.physical={uniforms:ln([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var po={r:0,b:0,g:0};function Bm(i,t,e,n,s,r,o){let a=new ee(0),c=r===!0?0:1,l,h,u=null,f=0,x=null;function v(p,d){let _=!1,g=d.isScene===!0?d.background:null;g&&g.isTexture&&(g=(d.backgroundBlurriness>0?e:t).get(g)),g===null?m(a,c):g&&g.isColor&&(m(g,1),_=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),g&&(g.isCubeTexture||g.mapping===Go)?(h===void 0&&(h=new oe(new is(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:Xs(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,M,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=g,h.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=xe.getTransfer(g.colorSpace)!==Te,(u!==g||f!==g.version||x!==i.toneMapping)&&(h.material.needsUpdate=!0,u=g,f=g.version,x=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new oe(new ti(2,2),new Ge({name:"BackgroundMaterial",uniforms:Xs(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=xe.getTransfer(g.colorSpace)!==Te,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||x!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,f=g.version,x=i.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function m(p,d){p.getRGB(po,Yh(i)),n.buffers.color.setClear(po.r,po.g,po.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(p,d=1){a.set(p),c=d,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,m(a,c)},render:v}}function km(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=p(null),l=c,h=!1;function u(N,Z,I,j,q){let G=!1;if(o){let st=m(j,I,Z);l!==st&&(l=st,x(l.object)),G=d(N,j,I,q),G&&_(N,j,I,q)}else{let st=Z.wireframe===!0;(l.geometry!==j.id||l.program!==I.id||l.wireframe!==st)&&(l.geometry=j.id,l.program=I.id,l.wireframe=st,G=!0)}q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(G||h)&&(h=!1,k(N,Z,I,j),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function x(N){return n.isWebGL2?i.bindVertexArray(N):r.bindVertexArrayOES(N)}function v(N){return n.isWebGL2?i.deleteVertexArray(N):r.deleteVertexArrayOES(N)}function m(N,Z,I){let j=I.wireframe===!0,q=a[N.id];q===void 0&&(q={},a[N.id]=q);let G=q[Z.id];G===void 0&&(G={},q[Z.id]=G);let st=G[j];return st===void 0&&(st=p(f()),G[j]=st),st}function p(N){let Z=[],I=[],j=[];for(let q=0;q<s;q++)Z[q]=0,I[q]=0,j[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:I,attributeDivisors:j,object:N,attributes:{},index:null}}function d(N,Z,I,j){let q=l.attributes,G=Z.attributes,st=0,dt=I.getAttributes();for(let bt in dt)if(dt[bt].location>=0){let gt=q[bt],Pt=G[bt];if(Pt===void 0&&(bt==="instanceMatrix"&&N.instanceMatrix&&(Pt=N.instanceMatrix),bt==="instanceColor"&&N.instanceColor&&(Pt=N.instanceColor)),gt===void 0||gt.attribute!==Pt||Pt&&gt.data!==Pt.data)return!0;st++}return l.attributesNum!==st||l.index!==j}function _(N,Z,I,j){let q={},G=Z.attributes,st=0,dt=I.getAttributes();for(let bt in dt)if(dt[bt].location>=0){let gt=G[bt];gt===void 0&&(bt==="instanceMatrix"&&N.instanceMatrix&&(gt=N.instanceMatrix),bt==="instanceColor"&&N.instanceColor&&(gt=N.instanceColor));let Pt={};Pt.attribute=gt,gt&&gt.data&&(Pt.data=gt.data),q[bt]=Pt,st++}l.attributes=q,l.attributesNum=st,l.index=j}function g(){let N=l.newAttributes;for(let Z=0,I=N.length;Z<I;Z++)N[Z]=0}function y(N){b(N,0)}function b(N,Z){let I=l.newAttributes,j=l.enabledAttributes,q=l.attributeDivisors;I[N]=1,j[N]===0&&(i.enableVertexAttribArray(N),j[N]=1),q[N]!==Z&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](N,Z),q[N]=Z)}function M(){let N=l.newAttributes,Z=l.enabledAttributes;for(let I=0,j=Z.length;I<j;I++)Z[I]!==N[I]&&(i.disableVertexAttribArray(I),Z[I]=0)}function T(N,Z,I,j,q,G,st){st===!0?i.vertexAttribIPointer(N,Z,I,q,G):i.vertexAttribPointer(N,Z,I,j,q,G)}function k(N,Z,I,j){if(n.isWebGL2===!1&&(N.isInstancedMesh||j.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;g();let q=j.attributes,G=I.getAttributes(),st=Z.defaultAttributeValues;for(let dt in G){let bt=G[dt];if(bt.location>=0){let Q=q[dt];if(Q===void 0&&(dt==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),dt==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let gt=Q.normalized,Pt=Q.itemSize,Ot=e.get(Q);if(Ot===void 0)continue;let zt=Ot.buffer,qt=Ot.type,Jt=Ot.bytesPerElement,kt=n.isWebGL2===!0&&(qt===i.INT||qt===i.UNSIGNED_INT||Q.gpuType===Uh);if(Q.isInterleavedBufferAttribute){let le=Q.data,J=le.stride,Rt=Q.offset;if(le.isInstancedInterleavedBuffer){for(let It=0;It<bt.locationSize;It++)b(bt.location+It,le.meshPerAttribute);N.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let It=0;It<bt.locationSize;It++)y(bt.location+It);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let It=0;It<bt.locationSize;It++)T(bt.location+It,Pt/bt.locationSize,qt,gt,J*Jt,(Rt+Pt/bt.locationSize*It)*Jt,kt)}else{if(Q.isInstancedBufferAttribute){for(let le=0;le<bt.locationSize;le++)b(bt.location+le,Q.meshPerAttribute);N.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let le=0;le<bt.locationSize;le++)y(bt.location+le);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let le=0;le<bt.locationSize;le++)T(bt.location+le,Pt/bt.locationSize,qt,gt,Pt*Jt,Pt/bt.locationSize*le*Jt,kt)}}else if(st!==void 0){let gt=st[dt];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(bt.location,gt);break;case 3:i.vertexAttrib3fv(bt.location,gt);break;case 4:i.vertexAttrib4fv(bt.location,gt);break;default:i.vertexAttrib1fv(bt.location,gt)}}}}M()}function S(){it();for(let N in a){let Z=a[N];for(let I in Z){let j=Z[I];for(let q in j)v(j[q].object),delete j[q];delete Z[I]}delete a[N]}}function A(N){if(a[N.id]===void 0)return;let Z=a[N.id];for(let I in Z){let j=Z[I];for(let q in j)v(j[q].object),delete j[q];delete Z[I]}delete a[N.id]}function B(N){for(let Z in a){let I=a[Z];if(I[N.id]===void 0)continue;let j=I[N.id];for(let q in j)v(j[q].object),delete j[q];delete I[N.id]}}function it(){V(),h=!0,l!==c&&(l=c,x(l.object))}function V(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:it,resetDefaultState:V,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfProgram:B,initAttributes:g,enableAttribute:y,disableUnusedAttributes:M}}function Hm(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,f){if(f===0)return;let x,v;if(s)x=i,v="drawArraysInstanced";else if(x=t.get("ANGLE_instanced_arrays"),v="drawArraysInstancedANGLE",x===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}x[v](r,h,u,f),e.update(u,r,f)}function l(h,u,f){if(f===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let v=0;v<f;v++)this.render(h[v],u[v]);else{x.multiDrawArraysWEBGL(r,h,0,u,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];e.update(v,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Vm(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),g=f>0,y=o||t.has("OES_texture_float"),b=g&&y,M=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:p,maxVaryings:d,maxFragmentUniforms:_,vertexTextures:g,floatFragmentTextures:y,floatVertexTextures:b,maxSamples:M}}function Gm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new bn,a=new fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let x=u.length!==0||f||n!==0||s;return s=f,n=u.length,x},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,x){let v=u.clippingPlanes,m=u.clipIntersection,p=u.clipShadows,d=i.get(u);if(!s||v===null||v.length===0||r&&!p)r?h(null):l();else{let _=r?0:n,g=_*4,y=d.clippingState||null;c.value=y,y=h(v,f,g,x);for(let b=0;b!==g;++b)y[b]=e[b];d.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,x,v){let m=u!==null?u.length:0,p=null;if(m!==0){if(p=c.value,v!==!0||p===null){let d=x+m*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<d)&&(p=new Float32Array(d));for(let g=0,y=x;g!==m;++g,y+=4)o.copy(u[g]).applyMatrix4(_,a),o.normal.toArray(p,y),p[y+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,p}}function Wm(i){let t=new WeakMap;function e(o,a){return a===ja?o.mapping=Hs:a===Qa&&(o.mapping=Vs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ja||a===Qa)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ac(c.height/2);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var No=class extends qs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Os=4,rh=[.125,.215,.35,.446,.526,.582],Zi=20,Va=new No,oh=new ee,Ga=null,Wa=0,Xa=0,$i=(1+Math.sqrt(5))/2,Is=1/$i,ah=[new z(1,1,1),new z(-1,1,1),new z(1,1,-1),new z(-1,1,-1),new z(0,$i,Is),new z(0,$i,-Is),new z(Is,0,$i),new z(-Is,0,$i),new z($i,Is,0),new z(-$i,Is,0)],Ys=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ga=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ga,Wa,Xa),t.scissorTest=!1,mo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hs||t.mapping===Vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ga=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:es,format:Hn,colorSpace:Vn,depthBuffer:!1},s=ch(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ch(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xm(r)),this._blurMaterial=qm(r,t,e)}return s}_compileMaterial(t){let e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,Va)}_sceneToCubeUV(t,e,n,s){let a=new en(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(oh),h.toneMapping=Li,h.autoClear=!1;let x=new Di({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),v=new oe(new is,x),m=!1,p=t.background;p?p.isColor&&(x.color.copy(p),t.background=null,m=!0):(x.color.copy(oh),m=!0);for(let d=0;d<6;d++){let _=d%3;_===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):_===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let g=this._cubeSize;mo(s,_*g,d>2?g:0,g,g),h.setRenderTarget(s),m&&h.render(v,a),h.render(t,a)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Hs||t.mapping===Vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;mo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Va)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ah[(s-1)%ah.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new oe(this._lodPlanes[s],l),f=l.uniforms,x=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*x):2*Math.PI/(2*Zi-1),m=r/v,p=isFinite(r)?1+Math.floor(h*m):Zi;p>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Zi}`);let d=[],_=0;for(let T=0;T<Zi;++T){let k=T/m,S=Math.exp(-k*k/2);d.push(S),T===0?_+=S:T<p&&(_+=2*S)}for(let T=0;T<d.length;T++)d[T]=d[T]/_;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:g}=this;f.dTheta.value=v,f.mipInt.value=g-n;let y=this._sizeLods[s],b=3*y*(s>g-Os?s-g+Os:0),M=4*(this._cubeSize-y);mo(e,b,M,3*y,2*y),c.setRenderTarget(e),c.render(u,Va)}};function Xm(i){let t=[],e=[],n=[],s=i,r=i-Os+1+rh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Os?c=rh[o-i+Os-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],x=6,v=6,m=3,p=2,d=1,_=new Float32Array(m*v*x),g=new Float32Array(p*v*x),y=new Float32Array(d*v*x);for(let M=0;M<x;M++){let T=M%3*2/3-1,k=M>2?0:-1,S=[T,k,0,T+2/3,k,0,T+2/3,k+1,0,T,k,0,T+2/3,k+1,0,T,k+1,0];_.set(S,m*v*M),g.set(f,p*v*M);let A=[M,M,M,M,M,M];y.set(A,d*v*M)}let b=new Tn;b.setAttribute("position",new Oe(_,m)),b.setAttribute("uv",new Oe(g,p)),b.setAttribute("faceIndex",new Oe(y,d)),t.push(b),s>Os&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ch(i,t,e){let n=new wn(i,t,e);return n.texture.mapping=Go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function qm(i,t,e){let n=new Float32Array(Zi),s=new z(0,1,0);return new Ge({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function lh(){return new Ge({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function hh(){return new Ge({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function zc(){return`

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
	`}function Ym(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ja||c===Qa,h=c===Hs||c===Vs;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Ys(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Ys(i));let f=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function $m(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Zm(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let v in f.attributes)t.remove(f.attributes[v]);for(let v in f.morphAttributes){let m=f.morphAttributes[v];for(let p=0,d=m.length;p<d;p++)t.remove(m[p])}f.removeEventListener("dispose",o),delete s[f.id];let x=r.get(f);x&&(t.remove(x),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let v in f)t.update(f[v],i.ARRAY_BUFFER);let x=u.morphAttributes;for(let v in x){let m=x[v];for(let p=0,d=m.length;p<d;p++)t.update(m[p],i.ARRAY_BUFFER)}}function l(u){let f=[],x=u.index,v=u.attributes.position,m=0;if(x!==null){let _=x.array;m=x.version;for(let g=0,y=_.length;g<y;g+=3){let b=_[g+0],M=_[g+1],T=_[g+2];f.push(b,M,M,T,T,b)}}else if(v!==void 0){let _=v.array;m=v.version;for(let g=0,y=_.length/3-1;g<y;g+=3){let b=g+0,M=g+1,T=g+2;f.push(b,M,M,T,T,b)}}else return;let p=new(Xh(f)?Do:Io)(f,1);p.version=m;let d=r.get(u);d&&t.remove(d),r.set(u,p)}function h(u){let f=r.get(u);if(f){let x=u.index;x!==null&&f.version<x.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Jm(i,t,e,n){let s=n.isWebGL2,r;function o(x){r=x}let a,c;function l(x){a=x.type,c=x.bytesPerElement}function h(x,v){i.drawElements(r,v,a,x*c),e.update(v,r,1)}function u(x,v,m){if(m===0)return;let p,d;if(s)p=i,d="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[d](r,v,a,x*c,m),e.update(v,r,m)}function f(x,v,m){if(m===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<m;d++)this.render(x[d]/c,v[d]);else{p.multiDrawElementsWEBGL(r,v,0,a,x,0,m);let d=0;for(let _=0;_<m;_++)d+=v[_];e.update(d,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function Km(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jm(i,t){return i[0]-t[0]}function Qm(i,t){return Math.abs(t[1])-Math.abs(i[1])}function t0(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new Me,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let f=l.morphTargetInfluences;if(t.isWebGL2===!0){let x=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=x!==void 0?x.length:0,m=r.get(h);if(m===void 0||m.count!==v){let N=function(){it.dispose(),r.delete(h),h.removeEventListener("dispose",N)};m!==void 0&&m.texture.dispose();let _=h.morphAttributes.position!==void 0,g=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,b=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],k=0;_===!0&&(k=1),g===!0&&(k=2),y===!0&&(k=3);let S=h.attributes.position.count*k,A=1;S>t.maxTextureSize&&(A=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let B=new Float32Array(S*A*4*v),it=new Po(B,S,A,v);it.type=Ci,it.needsUpdate=!0;let V=k*4;for(let Z=0;Z<v;Z++){let I=b[Z],j=M[Z],q=T[Z],G=S*A*4*Z;for(let st=0;st<I.count;st++){let dt=st*V;_===!0&&(o.fromBufferAttribute(I,st),B[G+dt+0]=o.x,B[G+dt+1]=o.y,B[G+dt+2]=o.z,B[G+dt+3]=0),g===!0&&(o.fromBufferAttribute(j,st),B[G+dt+4]=o.x,B[G+dt+5]=o.y,B[G+dt+6]=o.z,B[G+dt+7]=0),y===!0&&(o.fromBufferAttribute(q,st),B[G+dt+8]=o.x,B[G+dt+9]=o.y,B[G+dt+10]=o.z,B[G+dt+11]=q.itemSize===4?o.w:1)}}m={count:v,texture:it,size:new Vt(S,A)},r.set(h,m),h.addEventListener("dispose",N)}let p=0;for(let _=0;_<f.length;_++)p+=f[_];let d=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",d),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}else{let x=f===void 0?0:f.length,v=n[h.id];if(v===void 0||v.length!==x){v=[];for(let g=0;g<x;g++)v[g]=[g,0];n[h.id]=v}for(let g=0;g<x;g++){let y=v[g];y[0]=g,y[1]=f[g]}v.sort(Qm);for(let g=0;g<8;g++)g<x&&v[g][1]?(a[g][0]=v[g][0],a[g][1]=v[g][1]):(a[g][0]=Number.MAX_SAFE_INTEGER,a[g][1]=0);a.sort(jm);let m=h.morphAttributes.position,p=h.morphAttributes.normal,d=0;for(let g=0;g<8;g++){let y=a[g],b=y[0],M=y[1];b!==Number.MAX_SAFE_INTEGER&&M?(m&&h.getAttribute("morphTarget"+g)!==m[b]&&h.setAttribute("morphTarget"+g,m[b]),p&&h.getAttribute("morphNormal"+g)!==p[b]&&h.setAttribute("morphNormal"+g,p[b]),s[g]=M,d+=M):(m&&h.hasAttribute("morphTarget"+g)===!0&&h.deleteAttribute("morphTarget"+g),p&&h.hasAttribute("morphNormal"+g)===!0&&h.deleteAttribute("morphNormal"+g),s[g]=0)}let _=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(i,"morphTargetBaseInfluence",_),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function e0(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var $s=class extends Un{constructor(t,e,n,s,r,o,a,c,l,h){if(h=h!==void 0?h:Ki,h!==Ki&&h!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ki&&(n=Kn),n===void 0&&h===Gs&&(n=Ji),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:hn,this.minFilter=c!==void 0?c:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Zh=new Un,Jh=new $s(1,1);Jh.compareFunction=Gh;var Kh=new Po,jh=new rc,Qh=new Uo,uh=[],fh=[],dh=new Float32Array(16),ph=new Float32Array(9),mh=new Float32Array(4);function js(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=uh[s];if(r===void 0&&(r=new Float32Array(s),uh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xo(i,t){let e=fh[t];e===void 0&&(e=new Int32Array(t),fh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function n0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function i0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function s0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function r0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function o0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;mh.set(n),i.uniformMatrix2fv(this.addr,!1,mh),Xe(e,n)}}function a0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;ph.set(n),i.uniformMatrix3fv(this.addr,!1,ph),Xe(e,n)}}function c0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;dh.set(n),i.uniformMatrix4fv(this.addr,!1,dh),Xe(e,n)}}function l0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function h0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function u0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function f0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function d0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function p0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function m0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function g0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function x0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Jh:Zh;e.setTexture2D(t||r,s)}function _0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||jh,s)}function y0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Qh,s)}function v0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Kh,s)}function b0(i){switch(i){case 5126:return n0;case 35664:return i0;case 35665:return s0;case 35666:return r0;case 35674:return o0;case 35675:return a0;case 35676:return c0;case 5124:case 35670:return l0;case 35667:case 35671:return h0;case 35668:case 35672:return u0;case 35669:case 35673:return f0;case 5125:return d0;case 36294:return p0;case 36295:return m0;case 36296:return g0;case 35678:case 36198:case 36298:case 36306:case 35682:return x0;case 35679:case 36299:case 36307:return _0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return v0}}function M0(i,t){i.uniform1fv(this.addr,t)}function S0(i,t){let e=js(t,this.size,2);i.uniform2fv(this.addr,e)}function w0(i,t){let e=js(t,this.size,3);i.uniform3fv(this.addr,e)}function E0(i,t){let e=js(t,this.size,4);i.uniform4fv(this.addr,e)}function T0(i,t){let e=js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function A0(i,t){let e=js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function R0(i,t){let e=js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function C0(i,t){i.uniform1iv(this.addr,t)}function P0(i,t){i.uniform2iv(this.addr,t)}function L0(i,t){i.uniform3iv(this.addr,t)}function I0(i,t){i.uniform4iv(this.addr,t)}function D0(i,t){i.uniform1uiv(this.addr,t)}function U0(i,t){i.uniform2uiv(this.addr,t)}function N0(i,t){i.uniform3uiv(this.addr,t)}function O0(i,t){i.uniform4uiv(this.addr,t)}function F0(i,t,e){let n=this.cache,s=t.length,r=Xo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Zh,r[o])}function z0(i,t,e){let n=this.cache,s=t.length,r=Xo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||jh,r[o])}function B0(i,t,e){let n=this.cache,s=t.length,r=Xo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Qh,r[o])}function k0(i,t,e){let n=this.cache,s=t.length,r=Xo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Kh,r[o])}function H0(i){switch(i){case 5126:return M0;case 35664:return S0;case 35665:return w0;case 35666:return E0;case 35674:return T0;case 35675:return A0;case 35676:return R0;case 5124:case 35670:return C0;case 35667:case 35671:return P0;case 35668:case 35672:return L0;case 35669:case 35673:return I0;case 5125:return D0;case 36294:return U0;case 36295:return N0;case 36296:return O0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return z0;case 35680:case 36300:case 36308:case 36293:return B0;case 36289:case 36303:case 36311:case 36292:return k0}}var cc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=b0(e.type)}},lc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H0(e.type)}},hc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},qa=/(\w+)(\])?(\[|\.)?/g;function gh(i,t){i.seq.push(t),i.map[t.id]=t}function V0(i,t,e){let n=i.name,s=n.length;for(qa.lastIndex=0;;){let r=qa.exec(n),o=qa.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){gh(e,l===void 0?new cc(a,i,t):new lc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new hc(a),gh(e,u)),e=u}}}var ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);V0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function xh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var G0=37297,W0=0;function X0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function q0(i){let t=xe.getPrimaries(xe.workingColorSpace),e=xe.getPrimaries(i),n;switch(t===e?n="":t===wo&&e===So?n="LinearDisplayP3ToLinearSRGB":t===So&&e===wo&&(n="LinearSRGBToLinearDisplayP3"),i){case Vn:case Wo:return[n,"LinearTransferOETF"];case Je:case Oc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function _h(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+X0(i.getShaderSource(t),o)}else return s}function Y0(i,t){let e=q0(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function $0(i,t){let e;switch(t){case Qu:e="Linear";break;case tf:e="Reinhard";break;case ef:e="OptimizedCineon";break;case nf:e="ACESFilmic";break;case rf:e="AgX";break;case sf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Z0(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Fs).join(`
`)}function J0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Fs).join(`
`)}function K0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function j0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Fs(i){return i!==""}function yh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function uc(i){return i.replace(Q0,eg)}var tg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function eg(i,t){let e=he[t];if(e===void 0){let n=tg.get(t);if(n!==void 0)e=he[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return uc(e)}var ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bh(i){return i.replace(ng,ig)}function ig(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mh(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function sg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Tr?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Dc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===fi&&(t="SHADOWMAP_TYPE_VSM"),t}function rg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hs:case Vs:t="ENVMAP_TYPE_CUBE";break;case Go:t="ENVMAP_TYPE_CUBE_UV";break}return t}function og(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Vs&&(t="ENVMAP_MODE_REFRACTION"),t}function ag(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ih:t="ENVMAP_BLENDING_MULTIPLY";break;case Ku:t="ENVMAP_BLENDING_MIX";break;case ju:t="ENVMAP_BLENDING_ADD";break}return t}function cg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function lg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=sg(e),l=rg(e),h=og(e),u=ag(e),f=cg(e),x=e.isWebGL2?"":Z0(e),v=J0(e),m=K0(r),p=s.createProgram(),d,_,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Fs).join(`
`),d.length>0&&(d+=`
`),_=[x,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Fs).join(`
`),_.length>0&&(_+=`
`)):(d=[Mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),_=[x,Mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?he.tonemapping_pars_fragment:"",e.toneMapping!==Li?$0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Y0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fs).join(`
`)),o=uc(o),o=yh(o,e),o=vh(o,e),a=uc(a),a=yh(a,e),a=vh(a,e),o=bh(o),a=bh(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,d=[v,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,_=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let y=g+d+o,b=g+_+a,M=xh(s,s.VERTEX_SHADER,y),T=xh(s,s.FRAGMENT_SHADER,b);s.attachShader(p,M),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function k(it){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(p).trim(),N=s.getShaderInfoLog(M).trim(),Z=s.getShaderInfoLog(T).trim(),I=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,T);else{let q=_h(s,M,"vertex"),G=_h(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+V+`
`+q+`
`+G)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(N===""||Z==="")&&(j=!1);j&&(it.diagnostics={runnable:I,programLog:V,vertexShader:{log:N,prefix:d},fragmentShader:{log:Z,prefix:_}})}s.deleteShader(M),s.deleteShader(T),S=new ks(s,p),A=j0(s,p)}let S;this.getUniforms=function(){return S===void 0&&k(this),S};let A;this.getAttributes=function(){return A===void 0&&k(this),A};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(p,G0)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=W0++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}var hg=0,fc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new dc(t),e.set(t,n)),n}},dc=class{constructor(t){this.id=hg++,this.code=t,this.usedTimes=0}};function ug(i,t,e,n,s,r,o){let a=new vr,c=new fc,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,x=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(S){return S===0?"uv":`uv${S}`}function p(S,A,B,it,V){let N=it.fog,Z=V.geometry,I=S.isMeshStandardMaterial?it.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||I),q=j&&j.mapping===Go?j.image.height:null,G=v[S.type];S.precision!==null&&(x=s.getMaxPrecision(S.precision),x!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",x,"instead."));let st=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,dt=st!==void 0?st.length:0,bt=0;Z.morphAttributes.position!==void 0&&(bt=1),Z.morphAttributes.normal!==void 0&&(bt=2),Z.morphAttributes.color!==void 0&&(bt=3);let Q,gt,Pt,Ot;if(G){let jt=Jn[G];Q=jt.vertexShader,gt=jt.fragmentShader}else Q=S.vertexShader,gt=S.fragmentShader,c.update(S),Pt=c.getVertexShaderID(S),Ot=c.getFragmentShaderID(S);let zt=i.getRenderTarget(),qt=V.isInstancedMesh===!0,Jt=V.isBatchedMesh===!0,kt=!!S.map,le=!!S.matcap,J=!!j,Rt=!!S.aoMap,It=!!S.lightMap,Kt=!!S.bumpMap,Dt=!!S.normalMap,pe=!!S.displacementMap,te=!!S.emissiveMap,L=!!S.metalnessMap,E=!!S.roughnessMap,rt=S.anisotropy>0,St=S.clearcoat>0,Mt=S.iridescence>0,w=S.sheen>0,O=S.transmission>0,H=rt&&!!S.anisotropyMap,X=St&&!!S.clearcoatMap,$=St&&!!S.clearcoatNormalMap,ut=St&&!!S.clearcoatRoughnessMap,F=Mt&&!!S.iridescenceMap,ft=Mt&&!!S.iridescenceThicknessMap,R=w&&!!S.sheenColorMap,W=w&&!!S.sheenRoughnessMap,ct=!!S.specularMap,K=!!S.specularColorMap,ot=!!S.specularIntensityMap,_t=O&&!!S.transmissionMap,yt=O&&!!S.thicknessMap,pt=!!S.gradientMap,tt=!!S.alphaMap,U=S.alphaTest>0,lt=!!S.alphaHash,xt=!!S.extensions,At=!!Z.attributes.uv1,Ct=!!Z.attributes.uv2,Ft=!!Z.attributes.uv3,Wt=Li;return S.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(Wt=i.toneMapping),{isWebGL2:h,shaderID:G,shaderType:S.type,shaderName:S.name,vertexShader:Q,fragmentShader:gt,defines:S.defines,customVertexShaderID:Pt,customFragmentShaderID:Ot,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:x,batching:Jt,instancing:qt,instancingColor:qt&&V.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:Vn,map:kt,matcap:le,envMap:J,envMapMode:J&&j.mapping,envMapCubeUVHeight:q,aoMap:Rt,lightMap:It,bumpMap:Kt,normalMap:Dt,displacementMap:f&&pe,emissiveMap:te,normalMapObjectSpace:Dt&&S.normalMapType===gf,normalMapTangentSpace:Dt&&S.normalMapType===Vh,metalnessMap:L,roughnessMap:E,anisotropy:rt,anisotropyMap:H,clearcoat:St,clearcoatMap:X,clearcoatNormalMap:$,clearcoatRoughnessMap:ut,iridescence:Mt,iridescenceMap:F,iridescenceThicknessMap:ft,sheen:w,sheenColorMap:R,sheenRoughnessMap:W,specularMap:ct,specularColorMap:K,specularIntensityMap:ot,transmission:O,transmissionMap:_t,thicknessMap:yt,gradientMap:pt,opaque:S.transparent===!1&&S.blending===zs,alphaMap:tt,alphaTest:U,alphaHash:lt,combine:S.combine,mapUv:kt&&m(S.map.channel),aoMapUv:Rt&&m(S.aoMap.channel),lightMapUv:It&&m(S.lightMap.channel),bumpMapUv:Kt&&m(S.bumpMap.channel),normalMapUv:Dt&&m(S.normalMap.channel),displacementMapUv:pe&&m(S.displacementMap.channel),emissiveMapUv:te&&m(S.emissiveMap.channel),metalnessMapUv:L&&m(S.metalnessMap.channel),roughnessMapUv:E&&m(S.roughnessMap.channel),anisotropyMapUv:H&&m(S.anisotropyMap.channel),clearcoatMapUv:X&&m(S.clearcoatMap.channel),clearcoatNormalMapUv:$&&m(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&m(S.clearcoatRoughnessMap.channel),iridescenceMapUv:F&&m(S.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&m(S.iridescenceThicknessMap.channel),sheenColorMapUv:R&&m(S.sheenColorMap.channel),sheenRoughnessMapUv:W&&m(S.sheenRoughnessMap.channel),specularMapUv:ct&&m(S.specularMap.channel),specularColorMapUv:K&&m(S.specularColorMap.channel),specularIntensityMapUv:ot&&m(S.specularIntensityMap.channel),transmissionMapUv:_t&&m(S.transmissionMap.channel),thicknessMapUv:yt&&m(S.thicknessMap.channel),alphaMapUv:tt&&m(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Dt||rt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,vertexUv1s:At,vertexUv2s:Ct,vertexUv3s:Ft,pointsUvs:V.isPoints===!0&&!!Z.attributes.uv&&(kt||tt),fog:!!N,useFog:S.fog===!0,fogExp2:N&&N.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:V.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:bt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Wt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:kt&&S.map.isVideoTexture===!0&&xe.getTransfer(S.map.colorSpace)===Te,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Mn,flipSided:S.side===nn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:xt&&S.extensions.derivatives===!0,extensionFragDepth:xt&&S.extensions.fragDepth===!0,extensionDrawBuffers:xt&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:xt&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:xt&&S.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function d(S){let A=[];if(S.shaderID?A.push(S.shaderID):(A.push(S.customVertexShaderID),A.push(S.customFragmentShaderID)),S.defines!==void 0)for(let B in S.defines)A.push(B),A.push(S.defines[B]);return S.isRawShaderMaterial===!1&&(_(A,S),g(A,S),A.push(i.outputColorSpace)),A.push(S.customProgramCacheKey),A.join()}function _(S,A){S.push(A.precision),S.push(A.outputColorSpace),S.push(A.envMapMode),S.push(A.envMapCubeUVHeight),S.push(A.mapUv),S.push(A.alphaMapUv),S.push(A.lightMapUv),S.push(A.aoMapUv),S.push(A.bumpMapUv),S.push(A.normalMapUv),S.push(A.displacementMapUv),S.push(A.emissiveMapUv),S.push(A.metalnessMapUv),S.push(A.roughnessMapUv),S.push(A.anisotropyMapUv),S.push(A.clearcoatMapUv),S.push(A.clearcoatNormalMapUv),S.push(A.clearcoatRoughnessMapUv),S.push(A.iridescenceMapUv),S.push(A.iridescenceThicknessMapUv),S.push(A.sheenColorMapUv),S.push(A.sheenRoughnessMapUv),S.push(A.specularMapUv),S.push(A.specularColorMapUv),S.push(A.specularIntensityMapUv),S.push(A.transmissionMapUv),S.push(A.thicknessMapUv),S.push(A.combine),S.push(A.fogExp2),S.push(A.sizeAttenuation),S.push(A.morphTargetsCount),S.push(A.morphAttributeCount),S.push(A.numDirLights),S.push(A.numPointLights),S.push(A.numSpotLights),S.push(A.numSpotLightMaps),S.push(A.numHemiLights),S.push(A.numRectAreaLights),S.push(A.numDirLightShadows),S.push(A.numPointLightShadows),S.push(A.numSpotLightShadows),S.push(A.numSpotLightShadowsWithMaps),S.push(A.numLightProbes),S.push(A.shadowMapType),S.push(A.toneMapping),S.push(A.numClippingPlanes),S.push(A.numClipIntersection),S.push(A.depthPacking)}function g(S,A){a.disableAll(),A.isWebGL2&&a.enable(0),A.supportsVertexTextures&&a.enable(1),A.instancing&&a.enable(2),A.instancingColor&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),S.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.skinning&&a.enable(4),A.morphTargets&&a.enable(5),A.morphNormals&&a.enable(6),A.morphColors&&a.enable(7),A.premultipliedAlpha&&a.enable(8),A.shadowMapEnabled&&a.enable(9),A.useLegacyLights&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),S.push(a.mask)}function y(S){let A=v[S.type],B;if(A){let it=Jn[A];B=td.clone(it.uniforms)}else B=S.uniforms;return B}function b(S,A){let B;for(let it=0,V=l.length;it<V;it++){let N=l[it];if(N.cacheKey===A){B=N,++B.usedTimes;break}}return B===void 0&&(B=new lg(i,A,S,r),l.push(B)),B}function M(S){if(--S.usedTimes===0){let A=l.indexOf(S);l[A]=l[l.length-1],l.pop(),S.destroy()}}function T(S){c.remove(S)}function k(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:k}}function fg(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function dg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Sh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function wh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,x,v,m,p){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:x,groupOrder:v,renderOrder:u.renderOrder,z:m,group:p},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=x,d.groupOrder=v,d.renderOrder=u.renderOrder,d.z=m,d.group=p),t++,d}function a(u,f,x,v,m,p){let d=o(u,f,x,v,m,p);x.transmission>0?n.push(d):x.transparent===!0?s.push(d):e.push(d)}function c(u,f,x,v,m,p){let d=o(u,f,x,v,m,p);x.transmission>0?n.unshift(d):x.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||dg),n.length>1&&n.sort(f||Sh),s.length>1&&s.sort(f||Sh)}function h(){for(let u=t,f=i.length;u<f;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function pg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new wh,i.set(n,[o])):s>=r.length?(o=new wh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function mg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new ee};break;case"SpotLight":e={position:new z,direction:new z,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function gg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var xg=0;function _g(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function yg(i,t){let e=new mg,n=gg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new z);let r=new z,o=new Se,a=new Se;function c(h,u){let f=0,x=0,v=0;for(let it=0;it<9;it++)s.probe[it].set(0,0,0);let m=0,p=0,d=0,_=0,g=0,y=0,b=0,M=0,T=0,k=0,S=0;h.sort(_g);let A=u===!0?Math.PI:1;for(let it=0,V=h.length;it<V;it++){let N=h[it],Z=N.color,I=N.intensity,j=N.distance,q=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)f+=Z.r*I*A,x+=Z.g*I*A,v+=Z.b*I*A;else if(N.isLightProbe){for(let G=0;G<9;G++)s.probe[G].addScaledVector(N.sh.coefficients[G],I);S++}else if(N.isDirectionalLight){let G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity*A),N.castShadow){let st=N.shadow,dt=n.get(N);dt.shadowBias=st.bias,dt.shadowNormalBias=st.normalBias,dt.shadowRadius=st.radius,dt.shadowMapSize=st.mapSize,s.directionalShadow[m]=dt,s.directionalShadowMap[m]=q,s.directionalShadowMatrix[m]=N.shadow.matrix,y++}s.directional[m]=G,m++}else if(N.isSpotLight){let G=e.get(N);G.position.setFromMatrixPosition(N.matrixWorld),G.color.copy(Z).multiplyScalar(I*A),G.distance=j,G.coneCos=Math.cos(N.angle),G.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),G.decay=N.decay,s.spot[d]=G;let st=N.shadow;if(N.map&&(s.spotLightMap[T]=N.map,T++,st.updateMatrices(N),N.castShadow&&k++),s.spotLightMatrix[d]=st.matrix,N.castShadow){let dt=n.get(N);dt.shadowBias=st.bias,dt.shadowNormalBias=st.normalBias,dt.shadowRadius=st.radius,dt.shadowMapSize=st.mapSize,s.spotShadow[d]=dt,s.spotShadowMap[d]=q,M++}d++}else if(N.isRectAreaLight){let G=e.get(N);G.color.copy(Z).multiplyScalar(I),G.halfWidth.set(N.width*.5,0,0),G.halfHeight.set(0,N.height*.5,0),s.rectArea[_]=G,_++}else if(N.isPointLight){let G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity*A),G.distance=N.distance,G.decay=N.decay,N.castShadow){let st=N.shadow,dt=n.get(N);dt.shadowBias=st.bias,dt.shadowNormalBias=st.normalBias,dt.shadowRadius=st.radius,dt.shadowMapSize=st.mapSize,dt.shadowCameraNear=st.camera.near,dt.shadowCameraFar=st.camera.far,s.pointShadow[p]=dt,s.pointShadowMap[p]=q,s.pointShadowMatrix[p]=N.shadow.matrix,b++}s.point[p]=G,p++}else if(N.isHemisphereLight){let G=e.get(N);G.skyColor.copy(N.color).multiplyScalar(I*A),G.groundColor.copy(N.groundColor).multiplyScalar(I*A),s.hemi[g]=G,g++}}_>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Lt.LTC_FLOAT_1,s.rectAreaLTC2=Lt.LTC_FLOAT_2):(s.rectAreaLTC1=Lt.LTC_HALF_1,s.rectAreaLTC2=Lt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Lt.LTC_FLOAT_1,s.rectAreaLTC2=Lt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Lt.LTC_HALF_1,s.rectAreaLTC2=Lt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=x,s.ambient[2]=v;let B=s.hash;(B.directionalLength!==m||B.pointLength!==p||B.spotLength!==d||B.rectAreaLength!==_||B.hemiLength!==g||B.numDirectionalShadows!==y||B.numPointShadows!==b||B.numSpotShadows!==M||B.numSpotMaps!==T||B.numLightProbes!==S)&&(s.directional.length=m,s.spot.length=d,s.rectArea.length=_,s.point.length=p,s.hemi.length=g,s.directionalShadow.length=y,s.directionalShadowMap.length=y,s.pointShadow.length=b,s.pointShadowMap.length=b,s.spotShadow.length=M,s.spotShadowMap.length=M,s.directionalShadowMatrix.length=y,s.pointShadowMatrix.length=b,s.spotLightMatrix.length=M+T-k,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=k,s.numLightProbes=S,B.directionalLength=m,B.pointLength=p,B.spotLength=d,B.rectAreaLength=_,B.hemiLength=g,B.numDirectionalShadows=y,B.numPointShadows=b,B.numSpotShadows=M,B.numSpotMaps=T,B.numLightProbes=S,s.version=xg++)}function l(h,u){let f=0,x=0,v=0,m=0,p=0,d=u.matrixWorldInverse;for(let _=0,g=h.length;_<g;_++){let y=h[_];if(y.isDirectionalLight){let b=s.directional[f];b.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(d),f++}else if(y.isSpotLight){let b=s.spot[v];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(d),b.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(d),v++}else if(y.isRectAreaLight){let b=s.rectArea[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(d),a.identity(),o.copy(y.matrixWorld),o.premultiply(d),a.extractRotation(o),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let b=s.point[x];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(d),x++}else if(y.isHemisphereLight){let b=s.hemi[p];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(d),p++}}}return{setup:c,setupView:l,state:s}}function Eh(i,t){let e=new yg(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function vg(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new Eh(i,t),e.set(r,[c])):o>=a.length?(c=new Eh(i,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var Mr=class extends ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pc=class extends ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mg=`uniform sampler2D shadow_pass;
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
}`;function Sg(i,t,e){let n=new br,s=new Vt,r=new Vt,o=new Me,a=new Mr({depthPacking:Nc}),c=new pc,l={},h=e.maxTextureSize,u={[jn]:nn,[nn]:jn,[Mn]:Mn},f=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:bg,fragmentShader:Mg}),x=f.clone();x.defines.HORIZONTAL_PASS=1;let v=new Tn;v.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new oe(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let d=this.type;this.render=function(M,T,k){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;let S=i.getRenderTarget(),A=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),it=i.state;it.setBlending(Pi),it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);let V=d!==fi&&this.type===fi,N=d===fi&&this.type!==fi;for(let Z=0,I=M.length;Z<I;Z++){let j=M[Z],q=j.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let G=q.getFrameExtents();if(s.multiply(G),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,q.mapSize.y=r.y)),q.map===null||V===!0||N===!0){let dt=this.type!==fi?{minFilter:hn,magFilter:hn}:{};q.map!==null&&q.map.dispose(),q.map=new wn(s.x,s.y,dt),q.map.texture.name=j.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let st=q.getViewportCount();for(let dt=0;dt<st;dt++){let bt=q.getViewport(dt);o.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),it.viewport(o),q.updateMatrices(j,dt),n=q.getFrustum(),y(T,k,q.camera,j,this.type)}q.isPointLightShadow!==!0&&this.type===fi&&_(q,k),q.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(S,A,B)};function _(M,T){let k=t.update(m);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,x.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,x.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new wn(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(T,null,k,f,m,null),x.uniforms.shadow_pass.value=M.mapPass.texture,x.uniforms.resolution.value=M.mapSize,x.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(T,null,k,x,m,null)}function g(M,T,k,S){let A=null,B=k.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(B!==void 0)A=B;else if(A=k.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let it=A.uuid,V=T.uuid,N=l[it];N===void 0&&(N={},l[it]=N);let Z=N[V];Z===void 0&&(Z=A.clone(),N[V]=Z,T.addEventListener("dispose",b)),A=Z}if(A.visible=T.visible,A.wireframe=T.wireframe,S===fi?A.side=T.shadowSide!==null?T.shadowSide:T.side:A.side=T.shadowSide!==null?T.shadowSide:u[T.side],A.alphaMap=T.alphaMap,A.alphaTest=T.alphaTest,A.map=T.map,A.clipShadows=T.clipShadows,A.clippingPlanes=T.clippingPlanes,A.clipIntersection=T.clipIntersection,A.displacementMap=T.displacementMap,A.displacementScale=T.displacementScale,A.displacementBias=T.displacementBias,A.wireframeLinewidth=T.wireframeLinewidth,A.linewidth=T.linewidth,k.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let it=i.properties.get(A);it.light=k}return A}function y(M,T,k,S,A){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&A===fi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,M.matrixWorld);let V=t.update(M),N=M.material;if(Array.isArray(N)){let Z=V.groups;for(let I=0,j=Z.length;I<j;I++){let q=Z[I],G=N[q.materialIndex];if(G&&G.visible){let st=g(M,G,S,A);M.onBeforeShadow(i,M,T,k,V,st,q),i.renderBufferDirect(k,null,V,st,M,q),M.onAfterShadow(i,M,T,k,V,st,q)}}}else if(N.visible){let Z=g(M,N,S,A);M.onBeforeShadow(i,M,T,k,V,Z,null),i.renderBufferDirect(k,null,V,Z,M,null),M.onAfterShadow(i,M,T,k,V,Z,null)}}let it=M.children;for(let V=0,N=it.length;V<N;V++)y(it[V],T,k,S,A)}function b(M){M.target.removeEventListener("dispose",b);for(let k in l){let S=l[k],A=M.target.uuid;A in S&&(S[A].dispose(),delete S[A])}}}function wg(i,t,e){let n=e.isWebGL2;function s(){let U=!1,lt=new Me,xt=null,At=new Me(0,0,0,0);return{setMask:function(Ct){xt!==Ct&&!U&&(i.colorMask(Ct,Ct,Ct,Ct),xt=Ct)},setLocked:function(Ct){U=Ct},setClear:function(Ct,Ft,Wt,ue,jt){jt===!0&&(Ct*=ue,Ft*=ue,Wt*=ue),lt.set(Ct,Ft,Wt,ue),At.equals(lt)===!1&&(i.clearColor(Ct,Ft,Wt,ue),At.copy(lt))},reset:function(){U=!1,xt=null,At.set(-1,0,0,0)}}}function r(){let U=!1,lt=null,xt=null,At=null;return{setTest:function(Ct){Ct?Jt(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(Ct){lt!==Ct&&!U&&(i.depthMask(Ct),lt=Ct)},setFunc:function(Ct){if(xt!==Ct){switch(Ct){case Wu:i.depthFunc(i.NEVER);break;case Xu:i.depthFunc(i.ALWAYS);break;case qu:i.depthFunc(i.LESS);break;case yo:i.depthFunc(i.LEQUAL);break;case Yu:i.depthFunc(i.EQUAL);break;case $u:i.depthFunc(i.GEQUAL);break;case Zu:i.depthFunc(i.GREATER);break;case Ju:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Ct}},setLocked:function(Ct){U=Ct},setClear:function(Ct){At!==Ct&&(i.clearDepth(Ct),At=Ct)},reset:function(){U=!1,lt=null,xt=null,At=null}}}function o(){let U=!1,lt=null,xt=null,At=null,Ct=null,Ft=null,Wt=null,ue=null,jt=null;return{setTest:function(Yt){U||(Yt?Jt(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(Yt){lt!==Yt&&!U&&(i.stencilMask(Yt),lt=Yt)},setFunc:function(Yt,me,ze){(xt!==Yt||At!==me||Ct!==ze)&&(i.stencilFunc(Yt,me,ze),xt=Yt,At=me,Ct=ze)},setOp:function(Yt,me,ze){(Ft!==Yt||Wt!==me||ue!==ze)&&(i.stencilOp(Yt,me,ze),Ft=Yt,Wt=me,ue=ze)},setLocked:function(Yt){U=Yt},setClear:function(Yt){jt!==Yt&&(i.clearStencil(Yt),jt=Yt)},reset:function(){U=!1,lt=null,xt=null,At=null,Ct=null,Ft=null,Wt=null,ue=null,jt=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,u=new WeakMap,f={},x={},v=new WeakMap,m=[],p=null,d=!1,_=null,g=null,y=null,b=null,M=null,T=null,k=null,S=new ee(0,0,0),A=0,B=!1,it=null,V=null,N=null,Z=null,I=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,G=0,st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(st)[1]),q=G>=1):st.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),q=G>=2);let dt=null,bt={},Q=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),Pt=new Me().fromArray(Q),Ot=new Me().fromArray(gt);function zt(U,lt,xt,At){let Ct=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(U,Ft),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<xt;Wt++)n&&(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)?i.texImage3D(lt,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(lt+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Ft}let qt={};qt[i.TEXTURE_2D]=zt(i.TEXTURE_2D,i.TEXTURE_2D,1),qt[i.TEXTURE_CUBE_MAP]=zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(qt[i.TEXTURE_2D_ARRAY]=zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),qt[i.TEXTURE_3D]=zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Jt(i.DEPTH_TEST),c.setFunc(yo),te(!1),L(sl),Jt(i.CULL_FACE),Dt(Pi);function Jt(U){f[U]!==!0&&(i.enable(U),f[U]=!0)}function kt(U){f[U]!==!1&&(i.disable(U),f[U]=!1)}function le(U,lt){return x[U]!==lt?(i.bindFramebuffer(U,lt),x[U]=lt,n&&(U===i.DRAW_FRAMEBUFFER&&(x[i.FRAMEBUFFER]=lt),U===i.FRAMEBUFFER&&(x[i.DRAW_FRAMEBUFFER]=lt)),!0):!1}function J(U,lt){let xt=m,At=!1;if(U)if(xt=v.get(lt),xt===void 0&&(xt=[],v.set(lt,xt)),U.isWebGLMultipleRenderTargets){let Ct=U.texture;if(xt.length!==Ct.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,Wt=Ct.length;Ft<Wt;Ft++)xt[Ft]=i.COLOR_ATTACHMENT0+Ft;xt.length=Ct.length,At=!0}}else xt[0]!==i.COLOR_ATTACHMENT0&&(xt[0]=i.COLOR_ATTACHMENT0,At=!0);else xt[0]!==i.BACK&&(xt[0]=i.BACK,At=!0);At&&(e.isWebGL2?i.drawBuffers(xt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(xt))}function Rt(U){return p!==U?(i.useProgram(U),p=U,!0):!1}let It={[di]:i.FUNC_ADD,[Lu]:i.FUNC_SUBTRACT,[Iu]:i.FUNC_REVERSE_SUBTRACT};if(n)It[cl]=i.MIN,It[ll]=i.MAX;else{let U=t.get("EXT_blend_minmax");U!==null&&(It[cl]=U.MIN_EXT,It[ll]=U.MAX_EXT)}let Kt={[Rr]:i.ZERO,[Js]:i.ONE,[Du]:i.SRC_COLOR,[Qi]:i.SRC_ALPHA,[Bu]:i.SRC_ALPHA_SATURATE,[Fu]:i.DST_COLOR,[Nu]:i.DST_ALPHA,[Uu]:i.ONE_MINUS_SRC_COLOR,[ts]:i.ONE_MINUS_SRC_ALPHA,[zu]:i.ONE_MINUS_DST_COLOR,[Ou]:i.ONE_MINUS_DST_ALPHA,[ku]:i.CONSTANT_COLOR,[Hu]:i.ONE_MINUS_CONSTANT_COLOR,[Vu]:i.CONSTANT_ALPHA,[Gu]:i.ONE_MINUS_CONSTANT_ALPHA};function Dt(U,lt,xt,At,Ct,Ft,Wt,ue,jt,Yt){if(U===Pi){d===!0&&(kt(i.BLEND),d=!1);return}if(d===!1&&(Jt(i.BLEND),d=!0),U!==Ar){if(U!==_||Yt!==B){if((g!==di||M!==di)&&(i.blendEquation(i.FUNC_ADD),g=di,M=di),Yt)switch(U){case zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rl:i.blendFunc(i.ONE,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case al:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case al:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,b=null,T=null,k=null,S.set(0,0,0),A=0,_=U,B=Yt}return}Ct=Ct||lt,Ft=Ft||xt,Wt=Wt||At,(lt!==g||Ct!==M)&&(i.blendEquationSeparate(It[lt],It[Ct]),g=lt,M=Ct),(xt!==y||At!==b||Ft!==T||Wt!==k)&&(i.blendFuncSeparate(Kt[xt],Kt[At],Kt[Ft],Kt[Wt]),y=xt,b=At,T=Ft,k=Wt),(ue.equals(S)===!1||jt!==A)&&(i.blendColor(ue.r,ue.g,ue.b,jt),S.copy(ue),A=jt),_=U,B=!1}function pe(U,lt){U.side===Mn?kt(i.CULL_FACE):Jt(i.CULL_FACE);let xt=U.side===nn;lt&&(xt=!xt),te(xt),U.blending===zs&&U.transparent===!1?Dt(Pi):Dt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),c.setFunc(U.depthFunc),c.setTest(U.depthTest),c.setMask(U.depthWrite),a.setMask(U.colorWrite);let At=U.stencilWrite;l.setTest(At),At&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),rt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Jt(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(U){it!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),it=U)}function L(U){U!==Cu?(Jt(i.CULL_FACE),U!==V&&(U===sl?i.cullFace(i.BACK):U===Pu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),V=U}function E(U){U!==N&&(q&&i.lineWidth(U),N=U)}function rt(U,lt,xt){U?(Jt(i.POLYGON_OFFSET_FILL),(Z!==lt||I!==xt)&&(i.polygonOffset(lt,xt),Z=lt,I=xt)):kt(i.POLYGON_OFFSET_FILL)}function St(U){U?Jt(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function Mt(U){U===void 0&&(U=i.TEXTURE0+j-1),dt!==U&&(i.activeTexture(U),dt=U)}function w(U,lt,xt){xt===void 0&&(dt===null?xt=i.TEXTURE0+j-1:xt=dt);let At=bt[xt];At===void 0&&(At={type:void 0,texture:void 0},bt[xt]=At),(At.type!==U||At.texture!==lt)&&(dt!==xt&&(i.activeTexture(xt),dt=xt),i.bindTexture(U,lt||qt[U]),At.type=U,At.texture=lt)}function O(){let U=bt[dt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function H(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function F(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function R(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function W(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(U){Pt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Pt.copy(U))}function _t(U){Ot.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Ot.copy(U))}function yt(U,lt){let xt=u.get(lt);xt===void 0&&(xt=new WeakMap,u.set(lt,xt));let At=xt.get(U);At===void 0&&(At=i.getUniformBlockIndex(lt,U.name),xt.set(U,At))}function pt(U,lt){let At=u.get(lt).get(U);h.get(lt)!==At&&(i.uniformBlockBinding(lt,At,U.__bindingPointIndex),h.set(lt,At))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},dt=null,bt={},x={},v=new WeakMap,m=[],p=null,d=!1,_=null,g=null,y=null,b=null,M=null,T=null,k=null,S=new ee(0,0,0),A=0,B=!1,it=null,V=null,N=null,Z=null,I=null,Pt.set(0,0,i.canvas.width,i.canvas.height),Ot.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Jt,disable:kt,bindFramebuffer:le,drawBuffers:J,useProgram:Rt,setBlending:Dt,setMaterial:pe,setFlipSided:te,setCullFace:L,setLineWidth:E,setPolygonOffset:rt,setScissorTest:St,activeTexture:Mt,bindTexture:w,unbindTexture:O,compressedTexImage2D:H,compressedTexImage3D:X,texImage2D:ct,texImage3D:K,updateUBOMapping:yt,uniformBlockBinding:pt,texStorage2D:R,texStorage3D:W,texSubImage2D:$,texSubImage3D:ut,compressedTexSubImage2D:F,compressedTexSubImage3D:ft,scissor:ot,viewport:_t,reset:tt}}function Eg(i,t,e,n,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,E){return x?new OffscreenCanvas(L,E):Ao("canvas")}function m(L,E,rt,St){let Mt=1;if((L.width>St||L.height>St)&&(Mt=St/Math.max(L.width,L.height)),Mt<1||E===!0)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap){let w=E?To:Math.floor,O=w(Mt*L.width),H=w(Mt*L.height);u===void 0&&(u=v(O,H));let X=rt?v(O,H):u;return X.width=O,X.height=H,X.getContext("2d").drawImage(L,0,0,O,H),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+O+"x"+H+")."),X}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),L;return L}function p(L){return ic(L.width)&&ic(L.height)}function d(L){return a?!1:L.wrapS!==kn||L.wrapT!==kn||L.minFilter!==hn&&L.minFilter!==un}function _(L,E){return L.generateMipmaps&&E&&L.minFilter!==hn&&L.minFilter!==un}function g(L){i.generateMipmap(L)}function y(L,E,rt,St,Mt=!1){if(a===!1)return E;if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let w=E;if(E===i.RED&&(rt===i.FLOAT&&(w=i.R32F),rt===i.HALF_FLOAT&&(w=i.R16F),rt===i.UNSIGNED_BYTE&&(w=i.R8)),E===i.RED_INTEGER&&(rt===i.UNSIGNED_BYTE&&(w=i.R8UI),rt===i.UNSIGNED_SHORT&&(w=i.R16UI),rt===i.UNSIGNED_INT&&(w=i.R32UI),rt===i.BYTE&&(w=i.R8I),rt===i.SHORT&&(w=i.R16I),rt===i.INT&&(w=i.R32I)),E===i.RG&&(rt===i.FLOAT&&(w=i.RG32F),rt===i.HALF_FLOAT&&(w=i.RG16F),rt===i.UNSIGNED_BYTE&&(w=i.RG8)),E===i.RGBA){let O=Mt?Mo:xe.getTransfer(St);rt===i.FLOAT&&(w=i.RGBA32F),rt===i.HALF_FLOAT&&(w=i.RGBA16F),rt===i.UNSIGNED_BYTE&&(w=O===Te?i.SRGB8_ALPHA8:i.RGBA8),rt===i.UNSIGNED_SHORT_4_4_4_4&&(w=i.RGBA4),rt===i.UNSIGNED_SHORT_5_5_5_1&&(w=i.RGB5_A1)}return(w===i.R16F||w===i.R32F||w===i.RG16F||w===i.RG32F||w===i.RGBA16F||w===i.RGBA32F)&&t.get("EXT_color_buffer_float"),w}function b(L,E,rt){return _(L,rt)===!0||L.isFramebufferTexture&&L.minFilter!==hn&&L.minFilter!==un?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function M(L){return L===hn||L===hl||L===_a?i.NEAREST:i.LINEAR}function T(L){let E=L.target;E.removeEventListener("dispose",T),S(E),E.isVideoTexture&&h.delete(E)}function k(L){let E=L.target;E.removeEventListener("dispose",k),B(E)}function S(L){let E=n.get(L);if(E.__webglInit===void 0)return;let rt=L.source,St=f.get(rt);if(St){let Mt=St[E.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&A(L),Object.keys(St).length===0&&f.delete(rt)}n.remove(L)}function A(L){let E=n.get(L);i.deleteTexture(E.__webglTexture);let rt=L.source,St=f.get(rt);delete St[E.__cacheKey],o.memory.textures--}function B(L){let E=L.texture,rt=n.get(L),St=n.get(E);if(St.__webglTexture!==void 0&&(i.deleteTexture(St.__webglTexture),o.memory.textures--),L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let Mt=0;Mt<6;Mt++){if(Array.isArray(rt.__webglFramebuffer[Mt]))for(let w=0;w<rt.__webglFramebuffer[Mt].length;w++)i.deleteFramebuffer(rt.__webglFramebuffer[Mt][w]);else i.deleteFramebuffer(rt.__webglFramebuffer[Mt]);rt.__webglDepthbuffer&&i.deleteRenderbuffer(rt.__webglDepthbuffer[Mt])}else{if(Array.isArray(rt.__webglFramebuffer))for(let Mt=0;Mt<rt.__webglFramebuffer.length;Mt++)i.deleteFramebuffer(rt.__webglFramebuffer[Mt]);else i.deleteFramebuffer(rt.__webglFramebuffer);if(rt.__webglDepthbuffer&&i.deleteRenderbuffer(rt.__webglDepthbuffer),rt.__webglMultisampledFramebuffer&&i.deleteFramebuffer(rt.__webglMultisampledFramebuffer),rt.__webglColorRenderbuffer)for(let Mt=0;Mt<rt.__webglColorRenderbuffer.length;Mt++)rt.__webglColorRenderbuffer[Mt]&&i.deleteRenderbuffer(rt.__webglColorRenderbuffer[Mt]);rt.__webglDepthRenderbuffer&&i.deleteRenderbuffer(rt.__webglDepthRenderbuffer)}if(L.isWebGLMultipleRenderTargets)for(let Mt=0,w=E.length;Mt<w;Mt++){let O=n.get(E[Mt]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),o.memory.textures--),n.remove(E[Mt])}n.remove(E),n.remove(L)}let it=0;function V(){it=0}function N(){let L=it;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),it+=1,L}function Z(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function I(L,E){let rt=n.get(L);if(L.isVideoTexture&&pe(L),L.isRenderTargetTexture===!1&&L.version>0&&rt.__version!==L.version){let St=L.image;if(St===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(rt,L,E);return}}e.bindTexture(i.TEXTURE_2D,rt.__webglTexture,i.TEXTURE0+E)}function j(L,E){let rt=n.get(L);if(L.version>0&&rt.__version!==L.version){Pt(rt,L,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,rt.__webglTexture,i.TEXTURE0+E)}function q(L,E){let rt=n.get(L);if(L.version>0&&rt.__version!==L.version){Pt(rt,L,E);return}e.bindTexture(i.TEXTURE_3D,rt.__webglTexture,i.TEXTURE0+E)}function G(L,E){let rt=n.get(L);if(L.version>0&&rt.__version!==L.version){Ot(rt,L,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture,i.TEXTURE0+E)}let st={[tc]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[ec]:i.MIRRORED_REPEAT},dt={[hn]:i.NEAREST,[hl]:i.NEAREST_MIPMAP_NEAREST,[_a]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[of]:i.LINEAR_MIPMAP_NEAREST,[_r]:i.LINEAR_MIPMAP_LINEAR},bt={[xf]:i.NEVER,[Sf]:i.ALWAYS,[_f]:i.LESS,[Gh]:i.LEQUAL,[yf]:i.EQUAL,[Mf]:i.GEQUAL,[vf]:i.GREATER,[bf]:i.NOTEQUAL};function Q(L,E,rt){if(rt?(i.texParameteri(L,i.TEXTURE_WRAP_S,st[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,st[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,st[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,dt[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,dt[E.minFilter])):(i.texParameteri(L,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(L,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(E.wrapS!==kn||E.wrapT!==kn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(L,i.TEXTURE_MAG_FILTER,M(E.magFilter)),i.texParameteri(L,i.TEXTURE_MIN_FILTER,M(E.minFilter)),E.minFilter!==hn&&E.minFilter!==un&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,bt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let St=t.get("EXT_texture_filter_anisotropic");if(E.magFilter===hn||E.minFilter!==_a&&E.minFilter!==_r||E.type===Ci&&t.has("OES_texture_float_linear")===!1||a===!1&&E.type===es&&t.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||n.get(E).__currentAnisotropy)&&(i.texParameterf(L,St.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy)}}function gt(L,E){let rt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",T));let St=E.source,Mt=f.get(St);Mt===void 0&&(Mt={},f.set(St,Mt));let w=Z(E);if(w!==L.__cacheKey){Mt[w]===void 0&&(Mt[w]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,rt=!0),Mt[w].usedTimes++;let O=Mt[L.__cacheKey];O!==void 0&&(Mt[L.__cacheKey].usedTimes--,O.usedTimes===0&&A(E)),L.__cacheKey=w,L.__webglTexture=Mt[w].texture}return rt}function Pt(L,E,rt){let St=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(St=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(St=i.TEXTURE_3D);let Mt=gt(L,E),w=E.source;e.bindTexture(St,L.__webglTexture,i.TEXTURE0+rt);let O=n.get(w);if(w.version!==O.__version||Mt===!0){e.activeTexture(i.TEXTURE0+rt);let H=xe.getPrimaries(xe.workingColorSpace),X=E.colorSpace===Dn?null:xe.getPrimaries(E.colorSpace),$=E.colorSpace===Dn||H===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ut=d(E)&&p(E.image)===!1,F=m(E.image,ut,!1,s.maxTextureSize);F=te(E,F);let ft=p(F)||a,R=r.convert(E.format,E.colorSpace),W=r.convert(E.type),ct=y(E.internalFormat,R,W,E.colorSpace,E.isVideoTexture);Q(St,E,ft);let K,ot=E.mipmaps,_t=a&&E.isVideoTexture!==!0&&ct!==kh,yt=O.__version===void 0||Mt===!0,pt=b(E,F,ft);if(E.isDepthTexture)ct=i.DEPTH_COMPONENT,a?E.type===Ci?ct=i.DEPTH_COMPONENT32F:E.type===Kn?ct=i.DEPTH_COMPONENT24:E.type===Ji?ct=i.DEPTH24_STENCIL8:ct=i.DEPTH_COMPONENT16:E.type===Ci&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===Ki&&ct===i.DEPTH_COMPONENT&&E.type!==Uc&&E.type!==Kn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=Kn,W=r.convert(E.type)),E.format===Gs&&ct===i.DEPTH_COMPONENT&&(ct=i.DEPTH_STENCIL,E.type!==Ji&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=Ji,W=r.convert(E.type))),yt&&(_t?e.texStorage2D(i.TEXTURE_2D,1,ct,F.width,F.height):e.texImage2D(i.TEXTURE_2D,0,ct,F.width,F.height,0,R,W,null));else if(E.isDataTexture)if(ot.length>0&&ft){_t&&yt&&e.texStorage2D(i.TEXTURE_2D,pt,ct,ot[0].width,ot[0].height);for(let tt=0,U=ot.length;tt<U;tt++)K=ot[tt],_t?e.texSubImage2D(i.TEXTURE_2D,tt,0,0,K.width,K.height,R,W,K.data):e.texImage2D(i.TEXTURE_2D,tt,ct,K.width,K.height,0,R,W,K.data);E.generateMipmaps=!1}else _t?(yt&&e.texStorage2D(i.TEXTURE_2D,pt,ct,F.width,F.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,F.width,F.height,R,W,F.data)):e.texImage2D(i.TEXTURE_2D,0,ct,F.width,F.height,0,R,W,F.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){_t&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,ct,ot[0].width,ot[0].height,F.depth);for(let tt=0,U=ot.length;tt<U;tt++)K=ot[tt],E.format!==Hn?R!==null?_t?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,K.width,K.height,F.depth,R,K.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,ct,K.width,K.height,F.depth,0,K.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,K.width,K.height,F.depth,R,W,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,ct,K.width,K.height,F.depth,0,R,W,K.data)}else{_t&&yt&&e.texStorage2D(i.TEXTURE_2D,pt,ct,ot[0].width,ot[0].height);for(let tt=0,U=ot.length;tt<U;tt++)K=ot[tt],E.format!==Hn?R!==null?_t?e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,K.width,K.height,R,K.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,ct,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?e.texSubImage2D(i.TEXTURE_2D,tt,0,0,K.width,K.height,R,W,K.data):e.texImage2D(i.TEXTURE_2D,tt,ct,K.width,K.height,0,R,W,K.data)}else if(E.isDataArrayTexture)_t?(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,ct,F.width,F.height,F.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,R,W,F.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,F.width,F.height,F.depth,0,R,W,F.data);else if(E.isData3DTexture)_t?(yt&&e.texStorage3D(i.TEXTURE_3D,pt,ct,F.width,F.height,F.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,R,W,F.data)):e.texImage3D(i.TEXTURE_3D,0,ct,F.width,F.height,F.depth,0,R,W,F.data);else if(E.isFramebufferTexture){if(yt)if(_t)e.texStorage2D(i.TEXTURE_2D,pt,ct,F.width,F.height);else{let tt=F.width,U=F.height;for(let lt=0;lt<pt;lt++)e.texImage2D(i.TEXTURE_2D,lt,ct,tt,U,0,R,W,null),tt>>=1,U>>=1}}else if(ot.length>0&&ft){_t&&yt&&e.texStorage2D(i.TEXTURE_2D,pt,ct,ot[0].width,ot[0].height);for(let tt=0,U=ot.length;tt<U;tt++)K=ot[tt],_t?e.texSubImage2D(i.TEXTURE_2D,tt,0,0,R,W,K):e.texImage2D(i.TEXTURE_2D,tt,ct,R,W,K);E.generateMipmaps=!1}else _t?(yt&&e.texStorage2D(i.TEXTURE_2D,pt,ct,F.width,F.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,R,W,F)):e.texImage2D(i.TEXTURE_2D,0,ct,R,W,F);_(E,ft)&&g(St),O.__version=w.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Ot(L,E,rt){if(E.image.length!==6)return;let St=gt(L,E),Mt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+rt);let w=n.get(Mt);if(Mt.version!==w.__version||St===!0){e.activeTexture(i.TEXTURE0+rt);let O=xe.getPrimaries(xe.workingColorSpace),H=E.colorSpace===Dn?null:xe.getPrimaries(E.colorSpace),X=E.colorSpace===Dn||O===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let $=E.isCompressedTexture||E.image[0].isCompressedTexture,ut=E.image[0]&&E.image[0].isDataTexture,F=[];for(let tt=0;tt<6;tt++)!$&&!ut?F[tt]=m(E.image[tt],!1,!0,s.maxCubemapSize):F[tt]=ut?E.image[tt].image:E.image[tt],F[tt]=te(E,F[tt]);let ft=F[0],R=p(ft)||a,W=r.convert(E.format,E.colorSpace),ct=r.convert(E.type),K=y(E.internalFormat,W,ct,E.colorSpace),ot=a&&E.isVideoTexture!==!0,_t=w.__version===void 0||St===!0,yt=b(E,ft,R);Q(i.TEXTURE_CUBE_MAP,E,R);let pt;if($){ot&&_t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,K,ft.width,ft.height);for(let tt=0;tt<6;tt++){pt=F[tt].mipmaps;for(let U=0;U<pt.length;U++){let lt=pt[U];E.format!==Hn?W!==null?ot?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,U,0,0,lt.width,lt.height,W,lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,U,K,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,U,0,0,lt.width,lt.height,W,ct,lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,U,K,lt.width,lt.height,0,W,ct,lt.data)}}}else{pt=E.mipmaps,ot&&_t&&(pt.length>0&&yt++,e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,K,F[0].width,F[0].height));for(let tt=0;tt<6;tt++)if(ut){ot?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,F[tt].width,F[tt].height,W,ct,F[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,K,F[tt].width,F[tt].height,0,W,ct,F[tt].data);for(let U=0;U<pt.length;U++){let xt=pt[U].image[tt].image;ot?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,U+1,0,0,xt.width,xt.height,W,ct,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,U+1,K,xt.width,xt.height,0,W,ct,xt.data)}}else{ot?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,W,ct,F[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,K,W,ct,F[tt]);for(let U=0;U<pt.length;U++){let lt=pt[U];ot?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,U+1,0,0,W,ct,lt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,U+1,K,W,ct,lt.image[tt])}}}_(E,R)&&g(i.TEXTURE_CUBE_MAP),w.__version=Mt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function zt(L,E,rt,St,Mt,w){let O=r.convert(rt.format,rt.colorSpace),H=r.convert(rt.type),X=y(rt.internalFormat,O,H,rt.colorSpace);if(!n.get(E).__hasExternalTextures){let ut=Math.max(1,E.width>>w),F=Math.max(1,E.height>>w);Mt===i.TEXTURE_3D||Mt===i.TEXTURE_2D_ARRAY?e.texImage3D(Mt,w,X,ut,F,E.depth,0,O,H,null):e.texImage2D(Mt,w,X,ut,F,0,O,H,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Dt(E)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,Mt,n.get(rt).__webglTexture,0,Kt(E)):(Mt===i.TEXTURE_2D||Mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,St,Mt,n.get(rt).__webglTexture,w),e.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(L,E,rt){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer&&!E.stencilBuffer){let St=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(rt||Dt(E)){let Mt=E.depthTexture;Mt&&Mt.isDepthTexture&&(Mt.type===Ci?St=i.DEPTH_COMPONENT32F:Mt.type===Kn&&(St=i.DEPTH_COMPONENT24));let w=Kt(E);Dt(E)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,w,St,E.width,E.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,w,St,E.width,E.height)}else i.renderbufferStorage(i.RENDERBUFFER,St,E.width,E.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,L)}else if(E.depthBuffer&&E.stencilBuffer){let St=Kt(E);rt&&Dt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,i.DEPTH24_STENCIL8,E.width,E.height):Dt(E)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,i.DEPTH24_STENCIL8,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,L)}else{let St=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let Mt=0;Mt<St.length;Mt++){let w=St[Mt],O=r.convert(w.format,w.colorSpace),H=r.convert(w.type),X=y(w.internalFormat,O,H,w.colorSpace),$=Kt(E);rt&&Dt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$,X,E.width,E.height):Dt(E)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$,X,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,X,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Jt(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),I(E.depthTexture,0);let St=n.get(E.depthTexture).__webglTexture,Mt=Kt(E);if(E.depthTexture.format===Ki)Dt(E)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,St,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,St,0);else if(E.depthTexture.format===Gs)Dt(E)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,St,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function kt(L){let E=n.get(L),rt=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(rt)throw new Error("target.depthTexture not supported in Cube render targets");Jt(E.__webglFramebuffer,L)}else if(rt){E.__webglDepthbuffer=[];for(let St=0;St<6;St++)e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[St]),E.__webglDepthbuffer[St]=i.createRenderbuffer(),qt(E.__webglDepthbuffer[St],L,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=i.createRenderbuffer(),qt(E.__webglDepthbuffer,L,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function le(L,E,rt){let St=n.get(L);E!==void 0&&zt(St.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),rt!==void 0&&kt(L)}function J(L){let E=L.texture,rt=n.get(L),St=n.get(E);L.addEventListener("dispose",k),L.isWebGLMultipleRenderTargets!==!0&&(St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture()),St.__version=E.version,o.memory.textures++);let Mt=L.isWebGLCubeRenderTarget===!0,w=L.isWebGLMultipleRenderTargets===!0,O=p(L)||a;if(Mt){rt.__webglFramebuffer=[];for(let H=0;H<6;H++)if(a&&E.mipmaps&&E.mipmaps.length>0){rt.__webglFramebuffer[H]=[];for(let X=0;X<E.mipmaps.length;X++)rt.__webglFramebuffer[H][X]=i.createFramebuffer()}else rt.__webglFramebuffer[H]=i.createFramebuffer()}else{if(a&&E.mipmaps&&E.mipmaps.length>0){rt.__webglFramebuffer=[];for(let H=0;H<E.mipmaps.length;H++)rt.__webglFramebuffer[H]=i.createFramebuffer()}else rt.__webglFramebuffer=i.createFramebuffer();if(w)if(s.drawBuffers){let H=L.texture;for(let X=0,$=H.length;X<$;X++){let ut=n.get(H[X]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&L.samples>0&&Dt(L)===!1){let H=w?E:[E];rt.__webglMultisampledFramebuffer=i.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let X=0;X<H.length;X++){let $=H[X];rt.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,rt.__webglColorRenderbuffer[X]);let ut=r.convert($.format,$.colorSpace),F=r.convert($.type),ft=y($.internalFormat,ut,F,$.colorSpace,L.isXRRenderTarget===!0),R=Kt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,R,ft,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,rt.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(rt.__webglDepthRenderbuffer=i.createRenderbuffer(),qt(rt.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,St.__webglTexture),Q(i.TEXTURE_CUBE_MAP,E,O);for(let H=0;H<6;H++)if(a&&E.mipmaps&&E.mipmaps.length>0)for(let X=0;X<E.mipmaps.length;X++)zt(rt.__webglFramebuffer[H][X],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,X);else zt(rt.__webglFramebuffer[H],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);_(E,O)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(w){let H=L.texture;for(let X=0,$=H.length;X<$;X++){let ut=H[X],F=n.get(ut);e.bindTexture(i.TEXTURE_2D,F.__webglTexture),Q(i.TEXTURE_2D,ut,O),zt(rt.__webglFramebuffer,L,ut,i.COLOR_ATTACHMENT0+X,i.TEXTURE_2D,0),_(ut,O)&&g(i.TEXTURE_2D)}e.unbindTexture()}else{let H=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(a?H=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(H,St.__webglTexture),Q(H,E,O),a&&E.mipmaps&&E.mipmaps.length>0)for(let X=0;X<E.mipmaps.length;X++)zt(rt.__webglFramebuffer[X],L,E,i.COLOR_ATTACHMENT0,H,X);else zt(rt.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,H,0);_(E,O)&&g(H),e.unbindTexture()}L.depthBuffer&&kt(L)}function Rt(L){let E=p(L)||a,rt=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let St=0,Mt=rt.length;St<Mt;St++){let w=rt[St];if(_(w,E)){let O=L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,H=n.get(w).__webglTexture;e.bindTexture(O,H),g(O),e.unbindTexture()}}}function It(L){if(a&&L.samples>0&&Dt(L)===!1){let E=L.isWebGLMultipleRenderTargets?L.texture:[L.texture],rt=L.width,St=L.height,Mt=i.COLOR_BUFFER_BIT,w=[],O=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=n.get(L),X=L.isWebGLMultipleRenderTargets===!0;if(X)for(let $=0;$<E.length;$++)e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,H.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglFramebuffer);for(let $=0;$<E.length;$++){w.push(i.COLOR_ATTACHMENT0+$),L.depthBuffer&&w.push(O);let ut=H.__ignoreDepthValues!==void 0?H.__ignoreDepthValues:!1;if(ut===!1&&(L.depthBuffer&&(Mt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&(Mt|=i.STENCIL_BUFFER_BIT)),X&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,H.__webglColorRenderbuffer[$]),ut===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[O]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[O])),X){let F=n.get(E[$]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,rt,St,0,0,rt,St,Mt,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,w)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let $=0;$<E.length;$++){e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,H.__webglColorRenderbuffer[$]);let ut=n.get(E[$]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglMultisampledFramebuffer)}}function Kt(L){return Math.min(s.maxSamples,L.samples)}function Dt(L){let E=n.get(L);return a&&L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function pe(L){let E=o.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function te(L,E){let rt=L.colorSpace,St=L.format,Mt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===nc||rt!==Vn&&rt!==Dn&&(xe.getTransfer(rt)===Te?a===!1?t.has("EXT_sRGB")===!0&&St===Hn?(L.format=nc,L.minFilter=un,L.generateMipmaps=!1):E=Ro.sRGBToLinear(E):(St!==Hn||Mt!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",rt)),E}this.allocateTextureUnit=N,this.resetTextureUnits=V,this.setTexture2D=I,this.setTexture2DArray=j,this.setTexture3D=q,this.setTextureCube=G,this.rebindTextures=le,this.setupRenderTarget=J,this.updateRenderTargetMipmap=Rt,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=Dt}function Tg(i,t,e){let n=e.isWebGL2;function s(r,o=Dn){let a,c=xe.getTransfer(o);if(r===Ii)return i.UNSIGNED_BYTE;if(r===Nh)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Oh)return i.UNSIGNED_SHORT_5_5_5_1;if(r===af)return i.BYTE;if(r===cf)return i.SHORT;if(r===Uc)return i.UNSIGNED_SHORT;if(r===Uh)return i.INT;if(r===Kn)return i.UNSIGNED_INT;if(r===Ci)return i.FLOAT;if(r===es)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===lf)return i.ALPHA;if(r===Hn)return i.RGBA;if(r===hf)return i.LUMINANCE;if(r===uf)return i.LUMINANCE_ALPHA;if(r===Ki)return i.DEPTH_COMPONENT;if(r===Gs)return i.DEPTH_STENCIL;if(r===nc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===ff)return i.RED;if(r===Fh)return i.RED_INTEGER;if(r===df)return i.RG;if(r===zh)return i.RG_INTEGER;if(r===Bh)return i.RGBA_INTEGER;if(r===ya||r===va||r===ba||r===Ma)if(c===Te)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ya)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===va)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ba)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ma)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ya)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===va)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ba)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ma)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ul||r===fl||r===dl||r===pl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===ul)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===fl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===dl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===pl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===kh)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===ml||r===gl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===ml)return c===Te?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===gl)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===xl||r===_l||r===yl||r===vl||r===bl||r===Ml||r===Sl||r===wl||r===El||r===Tl||r===Al||r===Rl||r===Cl||r===Pl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===xl)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===_l)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===yl)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===vl)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===bl)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ml)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Sl)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===wl)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===El)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Tl)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Al)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Rl)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Cl)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Pl)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Sa||r===Ll||r===Il)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Sa)return c===Te?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ll)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Il)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===pf||r===Dl||r===Ul||r===Nl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Sa)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Dl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ul)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Nl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ji?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var mc=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Sn=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ag={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let m of t.hand.values()){let p=e.getJointPose(m,n),d=this._getHandJoint(l,m);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),x=.02,v=.005;l.inputState.pinching&&f>x+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=x-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ag)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Sn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gc=class extends Qn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,x=null,v=null,m=e.getContextAttributes(),p=null,d=null,_=[],g=[],y=new Vt,b=null,M=new en;M.layers.enable(1),M.viewport=new Me;let T=new en;T.layers.enable(2),T.viewport=new Me;let k=[M,T],S=new mc;S.layers.enable(1),S.layers.enable(2);let A=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let gt=_[Q];return gt===void 0&&(gt=new xr,_[Q]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Q){let gt=_[Q];return gt===void 0&&(gt=new xr,_[Q]=gt),gt.getGripSpace()},this.getHand=function(Q){let gt=_[Q];return gt===void 0&&(gt=new xr,_[Q]=gt),gt.getHandSpace()};function it(Q){let gt=g.indexOf(Q.inputSource);if(gt===-1)return;let Pt=_[gt];Pt!==void 0&&(Pt.update(Q.inputSource,Q.frame,l||o),Pt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",N);for(let Q=0;Q<_.length;Q++){let gt=g[Q];gt!==null&&(g[Q]=null,_[Q].disconnect(gt))}A=null,B=null,t.setRenderTarget(p),x=null,f=null,u=null,s=null,d=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:x},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",V),s.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(y),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let gt={antialias:s.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),d=new wn(x.framebufferWidth,x.framebufferHeight,{format:Hn,type:Ii,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let gt=null,Pt=null,Ot=null;m.depth&&(Ot=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=m.stencil?Gs:Ki,Pt=m.stencil?Ji:Kn);let zt={colorFormat:e.RGBA8,depthFormat:Ot,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),d=new wn(f.textureWidth,f.textureHeight,{format:Hn,type:Ii,depthTexture:new $s(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});let qt=t.properties.get(d);qt.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function N(Q){for(let gt=0;gt<Q.removed.length;gt++){let Pt=Q.removed[gt],Ot=g.indexOf(Pt);Ot>=0&&(g[Ot]=null,_[Ot].disconnect(Pt))}for(let gt=0;gt<Q.added.length;gt++){let Pt=Q.added[gt],Ot=g.indexOf(Pt);if(Ot===-1){for(let qt=0;qt<_.length;qt++)if(qt>=g.length){g.push(Pt),Ot=qt;break}else if(g[qt]===null){g[qt]=Pt,Ot=qt;break}if(Ot===-1)break}let zt=_[Ot];zt&&zt.connect(Pt)}}let Z=new z,I=new z;function j(Q,gt,Pt){Z.setFromMatrixPosition(gt.matrixWorld),I.setFromMatrixPosition(Pt.matrixWorld);let Ot=Z.distanceTo(I),zt=gt.projectionMatrix.elements,qt=Pt.projectionMatrix.elements,Jt=zt[14]/(zt[10]-1),kt=zt[14]/(zt[10]+1),le=(zt[9]+1)/zt[5],J=(zt[9]-1)/zt[5],Rt=(zt[8]-1)/zt[0],It=(qt[8]+1)/qt[0],Kt=Jt*Rt,Dt=Jt*It,pe=Ot/(-Rt+It),te=pe*-Rt;gt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(te),Q.translateZ(pe),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert();let L=Jt+pe,E=kt+pe,rt=Kt-te,St=Dt+(Ot-te),Mt=le*kt/E*L,w=J*kt/E*L;Q.projectionMatrix.makePerspective(rt,St,Mt,w,L,E),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}function q(Q,gt){gt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(gt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;S.near=T.near=M.near=Q.near,S.far=T.far=M.far=Q.far,(A!==S.near||B!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),A=S.near,B=S.far);let gt=Q.parent,Pt=S.cameras;q(S,gt);for(let Ot=0;Ot<Pt.length;Ot++)q(Pt[Ot],gt);Pt.length===2?j(S,M,T):S.projectionMatrix.copy(M.projectionMatrix),G(Q,S,gt)};function G(Q,gt,Pt){Pt===null?Q.matrix.copy(gt.matrixWorld):(Q.matrix.copy(Pt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(gt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(gt.projectionMatrix),Q.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=yr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&x===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=Q)};let st=null;function dt(Q,gt){if(h=gt.getViewerPose(l||o),v=gt,h!==null){let Pt=h.views;x!==null&&(t.setRenderTargetFramebuffer(d,x.framebuffer),t.setRenderTarget(d));let Ot=!1;Pt.length!==S.cameras.length&&(S.cameras.length=0,Ot=!0);for(let zt=0;zt<Pt.length;zt++){let qt=Pt[zt],Jt=null;if(x!==null)Jt=x.getViewport(qt);else{let le=u.getViewSubImage(f,qt);Jt=le.viewport,zt===0&&(t.setRenderTargetTextures(d,le.colorTexture,f.ignoreDepthValues?void 0:le.depthStencilTexture),t.setRenderTarget(d))}let kt=k[zt];kt===void 0&&(kt=new en,kt.layers.enable(zt),kt.viewport=new Me,k[zt]=kt),kt.matrix.fromArray(qt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(qt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),zt===0&&(S.matrix.copy(kt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Ot===!0&&S.cameras.push(kt)}}for(let Pt=0;Pt<_.length;Pt++){let Ot=g[Pt],zt=_[Pt];Ot!==null&&zt!==void 0&&zt.update(Ot,gt,l||o)}st&&st(Q,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),v=null}let bt=new $h;bt.setAnimationLoop(dt),this.setAnimationLoop=function(Q){st=Q},this.dispose=function(){}}};function Rg(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Yh(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,_,g,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&x(p,d,y)):d.isMeshMatcapMaterial?(r(p,d),v(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),m(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,_,g):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===nn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===nn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let _=t.get(d).envMap;if(_&&(p.envMap.value=_,p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap){p.lightMap.value=d.lightMap;let g=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=d.lightMapIntensity*g,e(d.lightMap,p.lightMapTransform)}d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,_,g){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*_,p.scale.value=g*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),t.get(d).envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function x(p,d,_){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===nn&&p.clearcoatNormalScale.value.negate())),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,d){d.matcap&&(p.matcap.value=d.matcap)}function m(p,d){let _=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cg(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(_,g){let y=g.program;n.uniformBlockBinding(_,y)}function l(_,g){let y=s[_.id];y===void 0&&(v(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",p));let b=g.program;n.updateUBOMapping(_,b);let M=t.render.frame;r[_.id]!==M&&(f(_),r[_.id]=M)}function h(_){let g=u();_.__bindingPointIndex=g;let y=i.createBuffer(),b=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let g=s[_.id],y=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let M=0,T=y.length;M<T;M++){let k=Array.isArray(y[M])?y[M]:[y[M]];for(let S=0,A=k.length;S<A;S++){let B=k[S];if(x(B,M,S,b)===!0){let it=B.__offset,V=Array.isArray(B.value)?B.value:[B.value],N=0;for(let Z=0;Z<V.length;Z++){let I=V[Z],j=m(I);typeof I=="number"||typeof I=="boolean"?(B.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,it+N,B.__data)):I.isMatrix3?(B.__data[0]=I.elements[0],B.__data[1]=I.elements[1],B.__data[2]=I.elements[2],B.__data[3]=0,B.__data[4]=I.elements[3],B.__data[5]=I.elements[4],B.__data[6]=I.elements[5],B.__data[7]=0,B.__data[8]=I.elements[6],B.__data[9]=I.elements[7],B.__data[10]=I.elements[8],B.__data[11]=0):(I.toArray(B.__data,N),N+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,it,B.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function x(_,g,y,b){let M=_.value,T=g+"_"+y;if(b[T]===void 0)return typeof M=="number"||typeof M=="boolean"?b[T]=M:b[T]=M.clone(),!0;{let k=b[T];if(typeof M=="number"||typeof M=="boolean"){if(k!==M)return b[T]=M,!0}else if(k.equals(M)===!1)return k.copy(M),!0}return!1}function v(_){let g=_.uniforms,y=0,b=16;for(let T=0,k=g.length;T<k;T++){let S=Array.isArray(g[T])?g[T]:[g[T]];for(let A=0,B=S.length;A<B;A++){let it=S[A],V=Array.isArray(it.value)?it.value:[it.value];for(let N=0,Z=V.length;N<Z;N++){let I=V[N],j=m(I),q=y%b;q!==0&&b-q<j.boundary&&(y+=b-q),it.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),it.__offset=y,y+=j.storage}}}let M=y%b;return M>0&&(y+=b-M),_.__size=y,_.__cache={},this}function m(_){let g={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(g.boundary=4,g.storage=4):_.isVector2?(g.boundary=8,g.storage=8):_.isVector3||_.isColor?(g.boundary=16,g.storage=12):_.isVector4?(g.boundary=16,g.storage=16):_.isMatrix3?(g.boundary=48,g.storage=48):_.isMatrix4?(g.boundary=64,g.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),g}function p(_){let g=_.target;g.removeEventListener("dispose",p);let y=o.indexOf(g.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[g.id]),delete s[g.id],delete r[g.id]}function d(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Sr=class{constructor(t={}){let{canvas:e=zf(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let x=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,d=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this._useLegacyLights=!1,this.toneMapping=Li,this.toneMappingExposure=1;let g=this,y=!1,b=0,M=0,T=null,k=-1,S=null,A=new Me,B=new Me,it=null,V=new ee(0),N=0,Z=e.width,I=e.height,j=1,q=null,G=null,st=new Me(0,0,Z,I),dt=new Me(0,0,Z,I),bt=!1,Q=new br,gt=!1,Pt=!1,Ot=null,zt=new Se,qt=new Vt,Jt=new z,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function le(){return T===null?j:1}let J=n;function Rt(C,Y){for(let nt=0;nt<C.length;nt++){let ht=C[nt],at=e.getContext(ht,Y);if(at!==null)return at}return null}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",lt,!1),J===null){let Y=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&Y.shift(),J=Rt(Y,C),J===null)throw Rt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&J instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),J.getShaderPrecisionFormat===void 0&&(J.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let It,Kt,Dt,pe,te,L,E,rt,St,Mt,w,O,H,X,$,ut,F,ft,R,W,ct,K,ot,_t;function yt(){It=new $m(J),Kt=new Vm(J,It,t),It.init(Kt),K=new Tg(J,It,Kt),Dt=new wg(J,It,Kt),pe=new Km(J),te=new fg,L=new Eg(J,It,Dt,te,Kt,K,pe),E=new Wm(g),rt=new Ym(g),St=new rd(J,Kt),ot=new km(J,It,St,Kt),Mt=new Zm(J,St,pe,ot),w=new e0(J,Mt,St,pe),R=new t0(J,Kt,L),ut=new Gm(te),O=new ug(g,E,rt,It,Kt,ot,ut),H=new Rg(g,te),X=new pg,$=new vg(It,Kt),ft=new Bm(g,E,rt,Dt,w,f,c),F=new Sg(g,w,Kt),_t=new Cg(J,pe,Kt,Dt),W=new Hm(J,It,pe,Kt),ct=new Jm(J,It,pe,Kt),pe.programs=O.programs,g.capabilities=Kt,g.extensions=It,g.properties=te,g.renderLists=X,g.shadowMap=F,g.state=Dt,g.info=pe}yt();let pt=new gc(g,J);this.xr=pt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let C=It.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=It.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(C){C!==void 0&&(j=C,this.setSize(Z,I,!1))},this.getSize=function(C){return C.set(Z,I)},this.setSize=function(C,Y,nt=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=C,I=Y,e.width=Math.floor(C*j),e.height=Math.floor(Y*j),nt===!0&&(e.style.width=C+"px",e.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(Z*j,I*j).floor()},this.setDrawingBufferSize=function(C,Y,nt){Z=C,I=Y,j=nt,e.width=Math.floor(C*nt),e.height=Math.floor(Y*nt),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(st)},this.setViewport=function(C,Y,nt,ht){C.isVector4?st.set(C.x,C.y,C.z,C.w):st.set(C,Y,nt,ht),Dt.viewport(A.copy(st).multiplyScalar(j).floor())},this.getScissor=function(C){return C.copy(dt)},this.setScissor=function(C,Y,nt,ht){C.isVector4?dt.set(C.x,C.y,C.z,C.w):dt.set(C,Y,nt,ht),Dt.scissor(B.copy(dt).multiplyScalar(j).floor())},this.getScissorTest=function(){return bt},this.setScissorTest=function(C){Dt.setScissorTest(bt=C)},this.setOpaqueSort=function(C){q=C},this.setTransparentSort=function(C){G=C},this.getClearColor=function(C){return C.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor.apply(ft,arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha.apply(ft,arguments)},this.clear=function(C=!0,Y=!0,nt=!0){let ht=0;if(C){let at=!1;if(T!==null){let Ut=T.texture.format;at=Ut===Bh||Ut===zh||Ut===Fh}if(at){let Ut=T.texture.type,Bt=Ut===Ii||Ut===Kn||Ut===Uc||Ut===Ji||Ut===Nh||Ut===Oh,$t=ft.getClearColor(),Qt=ft.getClearAlpha(),Zt=$t.r,ne=$t.g,se=$t.b;Bt?(x[0]=Zt,x[1]=ne,x[2]=se,x[3]=Qt,J.clearBufferuiv(J.COLOR,0,x)):(v[0]=Zt,v[1]=ne,v[2]=se,v[3]=Qt,J.clearBufferiv(J.COLOR,0,v))}else ht|=J.COLOR_BUFFER_BIT}Y&&(ht|=J.DEPTH_BUFFER_BIT),nt&&(ht|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),X.dispose(),$.dispose(),te.dispose(),E.dispose(),rt.dispose(),w.dispose(),ot.dispose(),_t.dispose(),O.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",jt),pt.removeEventListener("sessionend",Yt),Ot&&(Ot.dispose(),Ot=null),me.stop()};function tt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let C=pe.autoReset,Y=F.enabled,nt=F.autoUpdate,ht=F.needsUpdate,at=F.type;yt(),pe.autoReset=C,F.enabled=Y,F.autoUpdate=nt,F.needsUpdate=ht,F.type=at}function lt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function xt(C){let Y=C.target;Y.removeEventListener("dispose",xt),At(Y)}function At(C){Ct(C),te.remove(C)}function Ct(C){let Y=te.get(C).programs;Y!==void 0&&(Y.forEach(function(nt){O.releaseProgram(nt)}),C.isShaderMaterial&&O.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,nt,ht,at,Ut){Y===null&&(Y=kt);let Bt=at.isMesh&&at.matrixWorld.determinant()<0,$t=ri(C,Y,nt,ht,at);Dt.setMaterial(ht,Bt);let Qt=nt.index,Zt=1;if(ht.wireframe===!0){if(Qt=Mt.getWireframeAttribute(nt),Qt===void 0)return;Zt=2}let ne=nt.drawRange,se=nt.attributes.position,be=ne.start*Zt,Ve=(ne.start+ne.count)*Zt;Ut!==null&&(be=Math.max(be,Ut.start*Zt),Ve=Math.min(Ve,(Ut.start+Ut.count)*Zt)),Qt!==null?(be=Math.max(be,0),Ve=Math.min(Ve,Qt.count)):se!=null&&(be=Math.max(be,0),Ve=Math.min(Ve,se.count));let Ne=Ve-be;if(Ne<0||Ne===1/0)return;ot.setup(at,ht,$t,nt,Qt);let _n,Re=W;if(Qt!==null&&(_n=St.get(Qt),Re=ct,Re.setIndex(_n)),at.isMesh)ht.wireframe===!0?(Dt.setLineWidth(ht.wireframeLinewidth*le()),Re.setMode(J.LINES)):Re.setMode(J.TRIANGLES);else if(at.isLine){let ie=ht.linewidth;ie===void 0&&(ie=1),Dt.setLineWidth(ie*le()),at.isLineSegments?Re.setMode(J.LINES):at.isLineLoop?Re.setMode(J.LINE_LOOP):Re.setMode(J.LINE_STRIP)}else at.isPoints?Re.setMode(J.POINTS):at.isSprite&&Re.setMode(J.TRIANGLES);if(at.isBatchedMesh)Re.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else if(at.isInstancedMesh)Re.renderInstances(be,Ne,at.count);else if(nt.isInstancedBufferGeometry){let ie=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Xr=Math.min(nt.instanceCount,ie);Re.renderInstances(be,Ne,Xr)}else Re.render(be,Ne)};function Ft(C,Y,nt){C.transparent===!0&&C.side===Mn&&C.forceSinglePass===!1?(C.side=nn,C.needsUpdate=!0,ye(C,Y,nt),C.side=jn,C.needsUpdate=!0,ye(C,Y,nt),C.side=Mn):ye(C,Y,nt)}this.compile=function(C,Y,nt=null){nt===null&&(nt=C),p=$.get(nt),p.init(),_.push(p),nt.traverseVisible(function(at){at.isLight&&at.layers.test(Y.layers)&&(p.pushLight(at),at.castShadow&&p.pushShadow(at))}),C!==nt&&C.traverseVisible(function(at){at.isLight&&at.layers.test(Y.layers)&&(p.pushLight(at),at.castShadow&&p.pushShadow(at))}),p.setupLights(g._useLegacyLights);let ht=new Set;return C.traverse(function(at){let Ut=at.material;if(Ut)if(Array.isArray(Ut))for(let Bt=0;Bt<Ut.length;Bt++){let $t=Ut[Bt];Ft($t,nt,at),ht.add($t)}else Ft(Ut,nt,at),ht.add(Ut)}),_.pop(),p=null,ht},this.compileAsync=function(C,Y,nt=null){let ht=this.compile(C,Y,nt);return new Promise(at=>{function Ut(){if(ht.forEach(function(Bt){te.get(Bt).currentProgram.isReady()&&ht.delete(Bt)}),ht.size===0){at(C);return}setTimeout(Ut,10)}It.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let Wt=null;function ue(C){Wt&&Wt(C)}function jt(){me.stop()}function Yt(){me.start()}let me=new $h;me.setAnimationLoop(ue),typeof self<"u"&&me.setContext(self),this.setAnimationLoop=function(C){Wt=C,pt.setAnimationLoop(C),C===null?me.stop():me.start()},pt.addEventListener("sessionstart",jt),pt.addEventListener("sessionend",Yt),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(Y),Y=pt.getCamera()),C.isScene===!0&&C.onBeforeRender(g,C,Y,T),p=$.get(C,_.length),p.init(),_.push(p),zt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Q.setFromProjectionMatrix(zt),Pt=this.localClippingEnabled,gt=ut.init(this.clippingPlanes,Pt),m=X.get(C,d.length),m.init(),d.push(m),ze(C,Y,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(q,G),this.info.render.frame++,gt===!0&&ut.beginShadows();let nt=p.state.shadowsArray;if(F.render(nt,C,Y),gt===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset(),ft.render(m,C),p.setupLights(g._useLegacyLights),Y.isArrayCamera){let ht=Y.cameras;for(let at=0,Ut=ht.length;at<Ut;at++){let Bt=ht[at];$n(m,C,Bt,Bt.viewport)}}else $n(m,C,Y);T!==null&&(L.updateMultisampleRenderTarget(T),L.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(g,C,Y),ot.resetDefaultState(),k=-1,S=null,_.pop(),_.length>0?p=_[_.length-1]:p=null,d.pop(),d.length>0?m=d[d.length-1]:m=null};function ze(C,Y,nt,ht){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)nt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Q.intersectsSprite(C)){ht&&Jt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(zt);let Bt=w.update(C),$t=C.material;$t.visible&&m.push(C,Bt,$t,nt,Jt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Q.intersectsObject(C))){let Bt=w.update(C),$t=C.material;if(ht&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Jt.copy(C.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Jt.copy(Bt.boundingSphere.center)),Jt.applyMatrix4(C.matrixWorld).applyMatrix4(zt)),Array.isArray($t)){let Qt=Bt.groups;for(let Zt=0,ne=Qt.length;Zt<ne;Zt++){let se=Qt[Zt],be=$t[se.materialIndex];be&&be.visible&&m.push(C,Bt,be,nt,Jt.z,se)}}else $t.visible&&m.push(C,Bt,$t,nt,Jt.z,null)}}let Ut=C.children;for(let Bt=0,$t=Ut.length;Bt<$t;Bt++)ze(Ut[Bt],Y,nt,ht)}function $n(C,Y,nt,ht){let at=C.opaque,Ut=C.transmissive,Bt=C.transparent;p.setupLightsView(nt),gt===!0&&ut.setGlobalState(g.clippingPlanes,nt),Ut.length>0&&ve(at,Ut,Y,nt),ht&&Dt.viewport(A.copy(ht)),at.length>0&&Ue(at,Y,nt),Ut.length>0&&Ue(Ut,Y,nt),Bt.length>0&&Ue(Bt,Y,nt),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function ve(C,Y,nt,ht){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;let Ut=Kt.isWebGL2;Ot===null&&(Ot=new wn(1,1,{generateMipmaps:!0,type:It.has("EXT_color_buffer_half_float")?es:Ii,minFilter:_r,samples:Ut?4:0})),g.getDrawingBufferSize(qt),Ut?Ot.setSize(qt.x,qt.y):Ot.setSize(To(qt.x),To(qt.y));let Bt=g.getRenderTarget();g.setRenderTarget(Ot),g.getClearColor(V),N=g.getClearAlpha(),N<1&&g.setClearColor(16777215,.5),g.clear();let $t=g.toneMapping;g.toneMapping=Li,Ue(C,nt,ht),L.updateMultisampleRenderTarget(Ot),L.updateRenderTargetMipmap(Ot);let Qt=!1;for(let Zt=0,ne=Y.length;Zt<ne;Zt++){let se=Y[Zt],be=se.object,Ve=se.geometry,Ne=se.material,_n=se.group;if(Ne.side===Mn&&be.layers.test(ht.layers)){let Re=Ne.side;Ne.side=nn,Ne.needsUpdate=!0,Ye(be,nt,ht,Ve,Ne,_n),Ne.side=Re,Ne.needsUpdate=!0,Qt=!0}}Qt===!0&&(L.updateMultisampleRenderTarget(Ot),L.updateRenderTargetMipmap(Ot)),g.setRenderTarget(Bt),g.setClearColor(V,N),g.toneMapping=$t}function Ue(C,Y,nt){let ht=Y.isScene===!0?Y.overrideMaterial:null;for(let at=0,Ut=C.length;at<Ut;at++){let Bt=C[at],$t=Bt.object,Qt=Bt.geometry,Zt=ht===null?Bt.material:ht,ne=Bt.group;$t.layers.test(nt.layers)&&Ye($t,Y,nt,Qt,Zt,ne)}}function Ye(C,Y,nt,ht,at,Ut){C.onBeforeRender(g,Y,nt,ht,at,Ut),C.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),at.onBeforeRender(g,Y,nt,ht,C,Ut),at.transparent===!0&&at.side===Mn&&at.forceSinglePass===!1?(at.side=nn,at.needsUpdate=!0,g.renderBufferDirect(nt,Y,ht,at,C,Ut),at.side=jn,at.needsUpdate=!0,g.renderBufferDirect(nt,Y,ht,at,C,Ut),at.side=Mn):g.renderBufferDirect(nt,Y,ht,at,C,Ut),C.onAfterRender(g,Y,nt,ht,at,Ut)}function ye(C,Y,nt){Y.isScene!==!0&&(Y=kt);let ht=te.get(C),at=p.state.lights,Ut=p.state.shadowsArray,Bt=at.state.version,$t=O.getParameters(C,at.state,Ut,Y,nt),Qt=O.getProgramCacheKey($t),Zt=ht.programs;ht.environment=C.isMeshStandardMaterial?Y.environment:null,ht.fog=Y.fog,ht.envMap=(C.isMeshStandardMaterial?rt:E).get(C.envMap||ht.environment),Zt===void 0&&(C.addEventListener("dispose",xt),Zt=new Map,ht.programs=Zt);let ne=Zt.get(Qt);if(ne!==void 0){if(ht.currentProgram===ne&&ht.lightsStateVersion===Bt)return bi(C,$t),ne}else $t.uniforms=O.getUniforms(C),C.onBuild(nt,$t,g),C.onBeforeCompile($t,g),ne=O.acquireProgram($t,Qt),Zt.set(Qt,ne),ht.uniforms=$t.uniforms;let se=ht.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(se.clippingPlanes=ut.uniform),bi(C,$t),ht.needsLights=Mi(C),ht.lightsStateVersion=Bt,ht.needsLights&&(se.ambientLightColor.value=at.state.ambient,se.lightProbe.value=at.state.probe,se.directionalLights.value=at.state.directional,se.directionalLightShadows.value=at.state.directionalShadow,se.spotLights.value=at.state.spot,se.spotLightShadows.value=at.state.spotShadow,se.rectAreaLights.value=at.state.rectArea,se.ltc_1.value=at.state.rectAreaLTC1,se.ltc_2.value=at.state.rectAreaLTC2,se.pointLights.value=at.state.point,se.pointLightShadows.value=at.state.pointShadow,se.hemisphereLights.value=at.state.hemi,se.directionalShadowMap.value=at.state.directionalShadowMap,se.directionalShadowMatrix.value=at.state.directionalShadowMatrix,se.spotShadowMap.value=at.state.spotShadowMap,se.spotLightMatrix.value=at.state.spotLightMatrix,se.spotLightMap.value=at.state.spotLightMap,se.pointShadowMap.value=at.state.pointShadowMap,se.pointShadowMatrix.value=at.state.pointShadowMatrix),ht.currentProgram=ne,ht.uniformsList=null,ne}function Ke(C){if(C.uniformsList===null){let Y=C.currentProgram.getUniforms();C.uniformsList=ks.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function bi(C,Y){let nt=te.get(C);nt.outputColorSpace=Y.outputColorSpace,nt.batching=Y.batching,nt.instancing=Y.instancing,nt.instancingColor=Y.instancingColor,nt.skinning=Y.skinning,nt.morphTargets=Y.morphTargets,nt.morphNormals=Y.morphNormals,nt.morphColors=Y.morphColors,nt.morphTargetsCount=Y.morphTargetsCount,nt.numClippingPlanes=Y.numClippingPlanes,nt.numIntersection=Y.numClipIntersection,nt.vertexAlphas=Y.vertexAlphas,nt.vertexTangents=Y.vertexTangents,nt.toneMapping=Y.toneMapping}function ri(C,Y,nt,ht,at){Y.isScene!==!0&&(Y=kt),L.resetTextureUnits();let Ut=Y.fog,Bt=ht.isMeshStandardMaterial?Y.environment:null,$t=T===null?g.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Vn,Qt=(ht.isMeshStandardMaterial?rt:E).get(ht.envMap||Bt),Zt=ht.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ne=!!nt.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),se=!!nt.morphAttributes.position,be=!!nt.morphAttributes.normal,Ve=!!nt.morphAttributes.color,Ne=Li;ht.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ne=g.toneMapping);let _n=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Re=_n!==void 0?_n.length:0,ie=te.get(ht),Xr=p.state.lights;if(gt===!0&&(Pt===!0||C!==S)){let on=C===S&&ht.id===k;ut.setState(ht,C,on)}let Ee=!1;ht.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==Xr.state.version||ie.outputColorSpace!==$t||at.isBatchedMesh&&ie.batching===!1||!at.isBatchedMesh&&ie.batching===!0||at.isInstancedMesh&&ie.instancing===!1||!at.isInstancedMesh&&ie.instancing===!0||at.isSkinnedMesh&&ie.skinning===!1||!at.isSkinnedMesh&&ie.skinning===!0||at.isInstancedMesh&&ie.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&ie.instancingColor===!1&&at.instanceColor!==null||ie.envMap!==Qt||ht.fog===!0&&ie.fog!==Ut||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==ut.numPlanes||ie.numIntersection!==ut.numIntersection)||ie.vertexAlphas!==Zt||ie.vertexTangents!==ne||ie.morphTargets!==se||ie.morphNormals!==be||ie.morphColors!==Ve||ie.toneMapping!==Ne||Kt.isWebGL2===!0&&ie.morphTargetsCount!==Re)&&(Ee=!0):(Ee=!0,ie.__version=ht.version);let Ln=ie.currentProgram;Ee===!0&&(Ln=ye(ht,Y,at));let or=!1,oi=!1,Vi=!1,Pe=Ln.getUniforms(),ge=ie.uniforms;if(Dt.useProgram(Ln.program)&&(or=!0,oi=!0,Vi=!0),ht.id!==k&&(k=ht.id,oi=!0),or||S!==C){Pe.setValue(J,"projectionMatrix",C.projectionMatrix),Pe.setValue(J,"viewMatrix",C.matrixWorldInverse);let on=Pe.map.cameraPosition;on!==void 0&&on.setValue(J,Jt.setFromMatrixPosition(C.matrixWorld)),Kt.logarithmicDepthBuffer&&Pe.setValue(J,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&Pe.setValue(J,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,oi=!0,Vi=!0)}if(at.isSkinnedMesh){Pe.setOptional(J,at,"bindMatrix"),Pe.setOptional(J,at,"bindMatrixInverse");let on=at.skeleton;on&&(Kt.floatVertexTextures?(on.boneTexture===null&&on.computeBoneTexture(),Pe.setValue(J,"boneTexture",on.boneTexture,L)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}at.isBatchedMesh&&(Pe.setOptional(J,at,"batchingTexture"),Pe.setValue(J,"batchingTexture",at._matricesTexture,L));let Gi=nt.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0&&Kt.isWebGL2===!0)&&R.update(at,nt,Ln),(oi||ie.receiveShadow!==at.receiveShadow)&&(ie.receiveShadow=at.receiveShadow,Pe.setValue(J,"receiveShadow",at.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(ge.envMap.value=Qt,ge.flipEnvMap.value=Qt.isCubeTexture&&Qt.isRenderTargetTexture===!1?-1:1),oi&&(Pe.setValue(J,"toneMappingExposure",g.toneMappingExposure),ie.needsLights&&rn(ge,Vi),Ut&&ht.fog===!0&&H.refreshFogUniforms(ge,Ut),H.refreshMaterialUniforms(ge,ht,j,I,Ot),ks.upload(J,Ke(ie),ge,L)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(ks.upload(J,Ke(ie),ge,L),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&Pe.setValue(J,"center",at.center),Pe.setValue(J,"modelViewMatrix",at.modelViewMatrix),Pe.setValue(J,"normalMatrix",at.normalMatrix),Pe.setValue(J,"modelMatrix",at.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){let on=ht.uniformsGroups;for(let Si=0,qr=on.length;Si<qr;Si++)if(Kt.isWebGL2){let P=on[Si];_t.update(P,Ln),_t.bind(P,Ln)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ln}function rn(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function Mi(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,Y,nt){te.get(C.texture).__webglTexture=Y,te.get(C.depthTexture).__webglTexture=nt;let ht=te.get(C);ht.__hasExternalTextures=!0,ht.__hasExternalTextures&&(ht.__autoAllocateDepthBuffer=nt===void 0,ht.__autoAllocateDepthBuffer||It.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ht.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,Y){let nt=te.get(C);nt.__webglFramebuffer=Y,nt.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,nt=0){T=C,b=Y,M=nt;let ht=!0,at=null,Ut=!1,Bt=!1;if(C){let Qt=te.get(C);Qt.__useDefaultFramebuffer!==void 0?(Dt.bindFramebuffer(J.FRAMEBUFFER,null),ht=!1):Qt.__webglFramebuffer===void 0?L.setupRenderTarget(C):Qt.__hasExternalTextures&&L.rebindTextures(C,te.get(C.texture).__webglTexture,te.get(C.depthTexture).__webglTexture);let Zt=C.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Bt=!0);let ne=te.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ne[Y])?at=ne[Y][nt]:at=ne[Y],Ut=!0):Kt.isWebGL2&&C.samples>0&&L.useMultisampledRTT(C)===!1?at=te.get(C).__webglMultisampledFramebuffer:Array.isArray(ne)?at=ne[nt]:at=ne,A.copy(C.viewport),B.copy(C.scissor),it=C.scissorTest}else A.copy(st).multiplyScalar(j).floor(),B.copy(dt).multiplyScalar(j).floor(),it=bt;if(Dt.bindFramebuffer(J.FRAMEBUFFER,at)&&Kt.drawBuffers&&ht&&Dt.drawBuffers(C,at),Dt.viewport(A),Dt.scissor(B),Dt.setScissorTest(it),Ut){let Qt=te.get(C.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Qt.__webglTexture,nt)}else if(Bt){let Qt=te.get(C.texture),Zt=Y||0;J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,Qt.__webglTexture,nt||0,Zt)}k=-1},this.readRenderTargetPixels=function(C,Y,nt,ht,at,Ut,Bt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=te.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Bt!==void 0&&($t=$t[Bt]),$t){Dt.bindFramebuffer(J.FRAMEBUFFER,$t);try{let Qt=C.texture,Zt=Qt.format,ne=Qt.type;if(Zt!==Hn&&K.convert(Zt)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let se=ne===es&&(It.has("EXT_color_buffer_half_float")||Kt.isWebGL2&&It.has("EXT_color_buffer_float"));if(ne!==Ii&&K.convert(ne)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ne===Ci&&(Kt.isWebGL2||It.has("OES_texture_float")||It.has("WEBGL_color_buffer_float")))&&!se){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-ht&&nt>=0&&nt<=C.height-at&&J.readPixels(Y,nt,ht,at,K.convert(Zt),K.convert(ne),Ut)}finally{let Qt=T!==null?te.get(T).__webglFramebuffer:null;Dt.bindFramebuffer(J.FRAMEBUFFER,Qt)}}},this.copyFramebufferToTexture=function(C,Y,nt=0){let ht=Math.pow(2,-nt),at=Math.floor(Y.image.width*ht),Ut=Math.floor(Y.image.height*ht);L.setTexture2D(Y,0),J.copyTexSubImage2D(J.TEXTURE_2D,nt,0,0,C.x,C.y,at,Ut),Dt.unbindTexture()},this.copyTextureToTexture=function(C,Y,nt,ht=0){let at=Y.image.width,Ut=Y.image.height,Bt=K.convert(nt.format),$t=K.convert(nt.type);L.setTexture2D(nt,0),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,nt.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,nt.unpackAlignment),Y.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,ht,C.x,C.y,at,Ut,Bt,$t,Y.image.data):Y.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,ht,C.x,C.y,Y.mipmaps[0].width,Y.mipmaps[0].height,Bt,Y.mipmaps[0].data):J.texSubImage2D(J.TEXTURE_2D,ht,C.x,C.y,Bt,$t,Y.image),ht===0&&nt.generateMipmaps&&J.generateMipmap(J.TEXTURE_2D),Dt.unbindTexture()},this.copyTextureToTexture3D=function(C,Y,nt,ht,at=0){if(g.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ut=C.max.x-C.min.x+1,Bt=C.max.y-C.min.y+1,$t=C.max.z-C.min.z+1,Qt=K.convert(ht.format),Zt=K.convert(ht.type),ne;if(ht.isData3DTexture)L.setTexture3D(ht,0),ne=J.TEXTURE_3D;else if(ht.isDataArrayTexture||ht.isCompressedArrayTexture)L.setTexture2DArray(ht,0),ne=J.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,ht.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ht.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,ht.unpackAlignment);let se=J.getParameter(J.UNPACK_ROW_LENGTH),be=J.getParameter(J.UNPACK_IMAGE_HEIGHT),Ve=J.getParameter(J.UNPACK_SKIP_PIXELS),Ne=J.getParameter(J.UNPACK_SKIP_ROWS),_n=J.getParameter(J.UNPACK_SKIP_IMAGES),Re=nt.isCompressedTexture?nt.mipmaps[at]:nt.image;J.pixelStorei(J.UNPACK_ROW_LENGTH,Re.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Re.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,C.min.x),J.pixelStorei(J.UNPACK_SKIP_ROWS,C.min.y),J.pixelStorei(J.UNPACK_SKIP_IMAGES,C.min.z),nt.isDataTexture||nt.isData3DTexture?J.texSubImage3D(ne,at,Y.x,Y.y,Y.z,Ut,Bt,$t,Qt,Zt,Re.data):nt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),J.compressedTexSubImage3D(ne,at,Y.x,Y.y,Y.z,Ut,Bt,$t,Qt,Re.data)):J.texSubImage3D(ne,at,Y.x,Y.y,Y.z,Ut,Bt,$t,Qt,Zt,Re),J.pixelStorei(J.UNPACK_ROW_LENGTH,se),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,be),J.pixelStorei(J.UNPACK_SKIP_PIXELS,Ve),J.pixelStorei(J.UNPACK_SKIP_ROWS,Ne),J.pixelStorei(J.UNPACK_SKIP_IMAGES,_n),at===0&&ht.generateMipmaps&&J.generateMipmap(ne),Dt.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),Dt.unbindTexture()},this.resetState=function(){b=0,M=0,T=null,Dt.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Oc?"display-p3":"srgb",e.unpackColorSpace=xe.workingColorSpace===Wo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Je?ji:Hh}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ji?Je:Vn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},xc=class extends Sr{};xc.prototype.isWebGL1Renderer=!0;var Ui=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var ei=class extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ds=new Se,Th=new Se,go=[],Ah=new Gn,Pg=new Se,ur=new oe,fr=new mi,Ni=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ei(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Pg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),Ah.copy(t.boundingBox).applyMatrix4(Ds),this.boundingBox.union(Ah)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),fr.copy(t.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(n),t.ray.intersectsSphere(fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),Th.multiplyMatrices(n,Ds),ur.matrixWorld=Th,ur.raycast(t,go);for(let o=0,a=go.length;o<a;o++){let c=go[o];c.instanceId=r,c.object=this,e.push(c)}go.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ei(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var gi=class extends Un{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},_c=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,x=(o-h)/f;return(s+x)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Vt:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new z,s=[],r=[],o=[],a=new z,c=new Se;for(let x=0;x<=t;x++){let v=x/t;s[x]=this.getTangentAt(v,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let x=1;x<=t;x++){if(r[x]=r[x-1].clone(),o[x]=o[x-1].clone(),a.crossVectors(s[x-1],s[x]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(Ze(s[x-1].dot(s[x]),-1,1));r[x].applyMatrix4(c.makeRotationAxis(a,v))}o[x].crossVectors(s[x],r[x])}if(e===!0){let x=Math.acos(Ze(r[0].dot(r[t]),-1,1));x/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(x=-x);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],x*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Bc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,x=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,x*=h,s(o,a,f,x)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var xo=new z,Ya=new Bc,$a=new Bc,Za=new Bc,Oo=class extends _c{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(xo.subVectors(s[0],s[1]).add(s[0]),l=xo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(xo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xo),this.curveType==="centripetal"||this.curveType==="chordal"){let x=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(u),x),m=Math.pow(u.distanceToSquared(f),x),p=Math.pow(f.distanceToSquared(h),x);m<1e-4&&(m=1),v<1e-4&&(v=m),p<1e-4&&(p=m),Ya.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,v,m,p),$a.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,v,m,p),Za.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,v,m,p)}else this.curveType==="catmullrom"&&(Ya.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),$a.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Za.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Ya.calc(c),$a.calc(c),Za.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var yc=class i extends Tn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new fn(r,3)),this.setAttribute("normal",new fn(r.slice(),3)),this.setAttribute("uv",new fn(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let g=new z,y=new z,b=new z;for(let M=0;M<e.length;M+=3)x(e[M+0],g),x(e[M+1],y),x(e[M+2],b),c(g,y,b,_)}function c(_,g,y,b){let M=b+1,T=[];for(let k=0;k<=M;k++){T[k]=[];let S=_.clone().lerp(y,k/M),A=g.clone().lerp(y,k/M),B=M-k;for(let it=0;it<=B;it++)it===0&&k===M?T[k][it]=S:T[k][it]=S.clone().lerp(A,it/B)}for(let k=0;k<M;k++)for(let S=0;S<2*(M-k)-1;S++){let A=Math.floor(S/2);S%2===0?(f(T[k][A+1]),f(T[k+1][A]),f(T[k][A])):(f(T[k][A+1]),f(T[k+1][A+1]),f(T[k+1][A]))}}function l(_){let g=new z;for(let y=0;y<r.length;y+=3)g.x=r[y+0],g.y=r[y+1],g.z=r[y+2],g.normalize().multiplyScalar(_),r[y+0]=g.x,r[y+1]=g.y,r[y+2]=g.z}function h(){let _=new z;for(let g=0;g<r.length;g+=3){_.x=r[g+0],_.y=r[g+1],_.z=r[g+2];let y=p(_)/2/Math.PI+.5,b=d(_)/Math.PI+.5;o.push(y,1-b)}v(),u()}function u(){for(let _=0;_<o.length;_+=6){let g=o[_+0],y=o[_+2],b=o[_+4],M=Math.max(g,y,b),T=Math.min(g,y,b);M>.9&&T<.1&&(g<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function x(_,g){let y=_*3;g.x=t[y+0],g.y=t[y+1],g.z=t[y+2]}function v(){let _=new z,g=new z,y=new z,b=new z,M=new Vt,T=new Vt,k=new Vt;for(let S=0,A=0;S<r.length;S+=9,A+=6){_.set(r[S+0],r[S+1],r[S+2]),g.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),M.set(o[A+0],o[A+1]),T.set(o[A+2],o[A+3]),k.set(o[A+4],o[A+5]),b.copy(_).add(g).add(y).divideScalar(3);let B=p(b);m(M,A+0,_,B),m(T,A+2,g,B),m(k,A+4,y,B)}}function m(_,g,y,b){b<0&&_.x===1&&(o[g]=_.x-1),y.x===0&&y.z===0&&(o[g]=b/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Fo=class i extends yc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ss=class extends ns{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vh,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function _o(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Lg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Zs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vc=class extends Zs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ol,endingEnd:Ol}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fl:r=t,a=2*e-n;break;case zl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fl:o=t,c=2*n-e;break;case zl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,x=this._weightNext,v=(n-e)/(s-e),m=v*v,p=m*v,d=-f*p+2*f*m-f*v,_=(1+f)*p+(-1.5-2*f)*m+(-.5+f)*v+1,g=(-1-x)*p+(1.5+x)*m+.5*v,y=x*p-x*m;for(let b=0;b!==a;++b)r[b]=d*o[h+b]+_*o[l+b]+g*o[c+b]+y*o[u+b];return r}},bc=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Mc=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_o(e,this.TimeBufferType),this.values=_o(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_o(t.times,Array),values:_o(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case vo:e=this.InterpolantFactoryMethodDiscrete;break;case bo:e=this.InterpolantFactoryMethodLinear;break;case wa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vo;case this.InterpolantFactoryMethodLinear:return bo;case this.InterpolantFactoryMethodSmooth:return wa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Lg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,x=u+n;for(let v=0;v!==n;++v){let m=e[u+v];if(m!==e[f+v]||m!==e[x+v]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let x=0;x!==n;++x)e[f+x]=e[u+x]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=bo;var rs=class extends Wn{};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=vo;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Sc=class extends Wn{};Sc.prototype.ValueTypeName="color";var wc=class extends Wn{};wc.prototype.ValueTypeName="number";var Ec=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)En.slerpFlat(r,0,o,l-a,o,l,c);return r}},wr=class extends Wn{InterpolantFactoryMethodLinear(t){return new Ec(this.times,this.values,this.getValueSize(),t)}};wr.prototype.ValueTypeName="quaternion";wr.prototype.DefaultInterpolation=bo;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Wn{};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=vo;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends Wn{};Tc.prototype.ValueTypeName="vector";var Ac=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let x=l[u],v=l[u+1];if(x.global&&(x.lastIndex=0),x.test(h))return v}return null}}},Ig=new Ac,Rc=class{constructor(t){this.manager=t!==void 0?t:Ig,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var zo=class extends mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}};var Ja=new Se,Rh=new z,Ch=new z,Bo=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new br,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Rh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rh),Ch.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ch),e.updateMatrixWorld(),Ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ja),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ph=new Se,dr=new z,Ka=new z,Cc=class extends Bo{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Vt(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),dr.setFromMatrixPosition(t.matrixWorld),n.position.copy(dr),Ka.copy(n.position),Ka.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ka),n.updateMatrixWorld(),s.makeTranslation(-dr.x,-dr.y,-dr.z),Ph.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ph)}},ko=class extends zo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Cc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Pc=class extends Bo{constructor(){super(new No(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ho=class extends zo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Pc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var kc="\\[\\]\\.:\\/",Dg=new RegExp("["+kc+"]","g"),Hc="[^"+kc+"]",Ug="[^"+kc.replace("\\.","")+"]",Ng=/((?:WC+[\/:])*)/.source.replace("WC",Hc),Og=/(WCOD+)?/.source.replace("WCOD",Ug),Fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),zg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),Bg=new RegExp("^"+Ng+Og+Fg+zg+"$"),kg=["material","materials","bones","map"],Lc=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dg,"")}static parseTrackName(t){let e=Bg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Lc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cx=new Float32Array(1);var Vo=class{constructor(t,e,n=0,s=1/0){this.ray=new Ws(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Ic(t,this,n,e),n.sort(Lh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ic(t[s],this,n,e);return n.sort(Lh),n}};function Lh(i,t){return i.distance-t.distance}function Ic(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)Ic(s[r],t,e,!0)}}var Er=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ze(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var tu={type:"change"},Vc={type:"start"},eu={type:"end"},qo=new Ws,nu=new bn,Hg=Math.cos(70*Wh.DEG2RAD),Yo=class extends Qn{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xn.ROTATE,MIDDLE:Xn.DOLLY,RIGHT:Xn.PAN},this.touches={ONE:ni.ROTATE,TWO:ni.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(R){R.addEventListener("keydown",w),this._domElementKeyEvents=R},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",w),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(tu),n.update(),r=s.NONE},this.update=(function(){let R=new z,W=new En().setFromUnitVectors(t.up,new z(0,1,0)),ct=W.clone().invert(),K=new z,ot=new En,_t=new z,yt=2*Math.PI;return function(tt=null){let U=n.object.position;R.copy(U).sub(n.target),R.applyQuaternion(W),a.setFromVector3(R),n.autoRotate&&r===s.NONE&&B(S(tt)),n.enableDamping?(a.theta+=c.theta*n.dampingFactor,a.phi+=c.phi*n.dampingFactor):(a.theta+=c.theta,a.phi+=c.phi);let lt=n.minAzimuthAngle,xt=n.maxAzimuthAngle;isFinite(lt)&&isFinite(xt)&&(lt<-Math.PI?lt+=yt:lt>Math.PI&&(lt-=yt),xt<-Math.PI?xt+=yt:xt>Math.PI&&(xt-=yt),lt<=xt?a.theta=Math.max(lt,Math.min(xt,a.theta)):a.theta=a.theta>(lt+xt)/2?Math.max(lt,a.theta):Math.min(xt,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&M||n.object.isOrthographicCamera?a.radius=G(a.radius):a.radius=G(a.radius*l),R.setFromSpherical(a),R.applyQuaternion(ct),U.copy(n.target).add(R),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),h.set(0,0,0));let At=!1;if(n.zoomToCursor&&M){let Ct=null;if(n.object.isPerspectiveCamera){let Ft=R.length();Ct=G(Ft*l);let Wt=Ft-Ct;n.object.position.addScaledVector(y,Wt),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let Ft=new z(b.x,b.y,0);Ft.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/l)),n.object.updateProjectionMatrix(),At=!0;let Wt=new z(b.x,b.y,0);Wt.unproject(n.object),n.object.position.sub(Wt).add(Ft),n.object.updateMatrixWorld(),Ct=R.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Ct!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Ct).add(n.object.position):(qo.origin.copy(n.object.position),qo.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(qo.direction))<Hg?t.lookAt(n.target):(nu.setFromNormalAndCoplanarPoint(n.object.up,n.target),qo.intersectPlane(nu,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/l)),n.object.updateProjectionMatrix(),At=!0);return l=1,M=!1,At||K.distanceToSquared(n.object.position)>o||8*(1-ot.dot(n.object.quaternion))>o||_t.distanceToSquared(n.target)>0?(n.dispatchEvent(tu),K.copy(n.object.position),ot.copy(n.object.quaternion),_t.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",X),n.domElement.removeEventListener("pointerdown",te),n.domElement.removeEventListener("pointercancel",E),n.domElement.removeEventListener("wheel",Mt),n.domElement.removeEventListener("pointermove",L),n.domElement.removeEventListener("pointerup",E),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",w),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,o=1e-6,a=new Er,c=new Er,l=1,h=new z,u=new Vt,f=new Vt,x=new Vt,v=new Vt,m=new Vt,p=new Vt,d=new Vt,_=new Vt,g=new Vt,y=new z,b=new Vt,M=!1,T=[],k={};function S(R){return R!==null?2*Math.PI/60*n.autoRotateSpeed*R:2*Math.PI/60/60*n.autoRotateSpeed}function A(R){let W=Math.abs(R)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*W)}function B(R){c.theta-=R}function it(R){c.phi-=R}let V=(function(){let R=new z;return function(ct,K){R.setFromMatrixColumn(K,0),R.multiplyScalar(-ct),h.add(R)}})(),N=(function(){let R=new z;return function(ct,K){n.screenSpacePanning===!0?R.setFromMatrixColumn(K,1):(R.setFromMatrixColumn(K,0),R.crossVectors(n.object.up,R)),R.multiplyScalar(ct),h.add(R)}})(),Z=(function(){let R=new z;return function(ct,K){let ot=n.domElement;if(n.object.isPerspectiveCamera){let _t=n.object.position;R.copy(_t).sub(n.target);let yt=R.length();yt*=Math.tan(n.object.fov/2*Math.PI/180),V(2*ct*yt/ot.clientHeight,n.object.matrix),N(2*K*yt/ot.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(V(ct*(n.object.right-n.object.left)/n.object.zoom/ot.clientWidth,n.object.matrix),N(K*(n.object.top-n.object.bottom)/n.object.zoom/ot.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function I(R){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?l/=R:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function j(R){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?l*=R:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function q(R,W){if(!n.zoomToCursor)return;M=!0;let ct=n.domElement.getBoundingClientRect(),K=R-ct.left,ot=W-ct.top,_t=ct.width,yt=ct.height;b.x=K/_t*2-1,b.y=-(ot/yt)*2+1,y.set(b.x,b.y,1).unproject(n.object).sub(n.object.position).normalize()}function G(R){return Math.max(n.minDistance,Math.min(n.maxDistance,R))}function st(R){u.set(R.clientX,R.clientY)}function dt(R){q(R.clientX,R.clientX),d.set(R.clientX,R.clientY)}function bt(R){v.set(R.clientX,R.clientY)}function Q(R){f.set(R.clientX,R.clientY),x.subVectors(f,u).multiplyScalar(n.rotateSpeed);let W=n.domElement;B(2*Math.PI*x.x/W.clientHeight),it(2*Math.PI*x.y/W.clientHeight),u.copy(f),n.update()}function gt(R){_.set(R.clientX,R.clientY),g.subVectors(_,d),g.y>0?I(A(g.y)):g.y<0&&j(A(g.y)),d.copy(_),n.update()}function Pt(R){m.set(R.clientX,R.clientY),p.subVectors(m,v).multiplyScalar(n.panSpeed),Z(p.x,p.y),v.copy(m),n.update()}function Ot(R){q(R.clientX,R.clientY),R.deltaY<0?j(A(R.deltaY)):R.deltaY>0&&I(A(R.deltaY)),n.update()}function zt(R){let W=!1;switch(R.code){case n.keys.UP:R.ctrlKey||R.metaKey||R.shiftKey?it(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):Z(0,n.keyPanSpeed),W=!0;break;case n.keys.BOTTOM:R.ctrlKey||R.metaKey||R.shiftKey?it(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):Z(0,-n.keyPanSpeed),W=!0;break;case n.keys.LEFT:R.ctrlKey||R.metaKey||R.shiftKey?B(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):Z(n.keyPanSpeed,0),W=!0;break;case n.keys.RIGHT:R.ctrlKey||R.metaKey||R.shiftKey?B(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):Z(-n.keyPanSpeed,0),W=!0;break}W&&(R.preventDefault(),n.update())}function qt(R){if(T.length===1)u.set(R.pageX,R.pageY);else{let W=ft(R),ct=.5*(R.pageX+W.x),K=.5*(R.pageY+W.y);u.set(ct,K)}}function Jt(R){if(T.length===1)v.set(R.pageX,R.pageY);else{let W=ft(R),ct=.5*(R.pageX+W.x),K=.5*(R.pageY+W.y);v.set(ct,K)}}function kt(R){let W=ft(R),ct=R.pageX-W.x,K=R.pageY-W.y,ot=Math.sqrt(ct*ct+K*K);d.set(0,ot)}function le(R){n.enableZoom&&kt(R),n.enablePan&&Jt(R)}function J(R){n.enableZoom&&kt(R),n.enableRotate&&qt(R)}function Rt(R){if(T.length==1)f.set(R.pageX,R.pageY);else{let ct=ft(R),K=.5*(R.pageX+ct.x),ot=.5*(R.pageY+ct.y);f.set(K,ot)}x.subVectors(f,u).multiplyScalar(n.rotateSpeed);let W=n.domElement;B(2*Math.PI*x.x/W.clientHeight),it(2*Math.PI*x.y/W.clientHeight),u.copy(f)}function It(R){if(T.length===1)m.set(R.pageX,R.pageY);else{let W=ft(R),ct=.5*(R.pageX+W.x),K=.5*(R.pageY+W.y);m.set(ct,K)}p.subVectors(m,v).multiplyScalar(n.panSpeed),Z(p.x,p.y),v.copy(m)}function Kt(R){let W=ft(R),ct=R.pageX-W.x,K=R.pageY-W.y,ot=Math.sqrt(ct*ct+K*K);_.set(0,ot),g.set(0,Math.pow(_.y/d.y,n.zoomSpeed)),I(g.y),d.copy(_);let _t=(R.pageX+W.x)*.5,yt=(R.pageY+W.y)*.5;q(_t,yt)}function Dt(R){n.enableZoom&&Kt(R),n.enablePan&&It(R)}function pe(R){n.enableZoom&&Kt(R),n.enableRotate&&Rt(R)}function te(R){n.enabled!==!1&&(T.length===0&&(n.domElement.setPointerCapture(R.pointerId),n.domElement.addEventListener("pointermove",L),n.domElement.addEventListener("pointerup",E)),$(R),R.pointerType==="touch"?O(R):rt(R))}function L(R){n.enabled!==!1&&(R.pointerType==="touch"?H(R):St(R))}function E(R){ut(R),T.length===0&&(n.domElement.releasePointerCapture(R.pointerId),n.domElement.removeEventListener("pointermove",L),n.domElement.removeEventListener("pointerup",E)),n.dispatchEvent(eu),r=s.NONE}function rt(R){let W;switch(R.button){case 0:W=n.mouseButtons.LEFT;break;case 1:W=n.mouseButtons.MIDDLE;break;case 2:W=n.mouseButtons.RIGHT;break;default:W=-1}switch(W){case Xn.DOLLY:if(n.enableZoom===!1)return;dt(R),r=s.DOLLY;break;case Xn.ROTATE:if(R.ctrlKey||R.metaKey||R.shiftKey){if(n.enablePan===!1)return;bt(R),r=s.PAN}else{if(n.enableRotate===!1)return;st(R),r=s.ROTATE}break;case Xn.PAN:if(R.ctrlKey||R.metaKey||R.shiftKey){if(n.enableRotate===!1)return;st(R),r=s.ROTATE}else{if(n.enablePan===!1)return;bt(R),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Vc)}function St(R){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;Q(R);break;case s.DOLLY:if(n.enableZoom===!1)return;gt(R);break;case s.PAN:if(n.enablePan===!1)return;Pt(R);break}}function Mt(R){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(R.preventDefault(),n.dispatchEvent(Vc),Ot(R),n.dispatchEvent(eu))}function w(R){n.enabled===!1||n.enablePan===!1||zt(R)}function O(R){switch(F(R),T.length){case 1:switch(n.touches.ONE){case ni.ROTATE:if(n.enableRotate===!1)return;qt(R),r=s.TOUCH_ROTATE;break;case ni.PAN:if(n.enablePan===!1)return;Jt(R),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case ni.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;le(R),r=s.TOUCH_DOLLY_PAN;break;case ni.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;J(R),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Vc)}function H(R){switch(F(R),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;Rt(R),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;It(R),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Dt(R),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;pe(R),n.update();break;default:r=s.NONE}}function X(R){n.enabled!==!1&&R.preventDefault()}function $(R){T.push(R.pointerId)}function ut(R){delete k[R.pointerId];for(let W=0;W<T.length;W++)if(T[W]==R.pointerId){T.splice(W,1);return}}function F(R){let W=k[R.pointerId];W===void 0&&(W=new Vt,k[R.pointerId]=W),W.set(R.pageX,R.pageY)}function ft(R){let W=R.pointerId===T[0]?T[1]:T[0];return k[W]}n.domElement.addEventListener("contextmenu",X),n.domElement.addEventListener("pointerdown",te),n.domElement.addEventListener("pointercancel",E),n.domElement.addEventListener("wheel",Mt,{passive:!1}),this.update()}};var $o=class extends Ui{constructor(t=null){super();let e=new is;e.deleteAttribute("uv");let n=new ss({side:nn}),s=new ss,r=5;t!==null&&t._useLegacyLights===!1&&(r=900);let o=new ko(16777215,r,28,2);o.position.set(.418,16.199,.3),this.add(o);let a=new oe(e,n);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let c=new oe(e,s);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let l=new oe(e,s);l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),this.add(l);let h=new oe(e,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new oe(e,s);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let f=new oe(e,s);f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),this.add(f);let x=new oe(e,s);x.position.set(-2.193,-.369,-5.547),x.rotation.set(0,.516,0),x.scale.set(3.875,3.487,2.986),this.add(x);let v=new oe(e,Qs(50));v.position.set(-16.116,14.37,8.208),v.scale.set(.1,2.428,2.739),this.add(v);let m=new oe(e,Qs(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);let p=new oe(e,Qs(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let d=new oe(e,Qs(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let _=new oe(e,Qs(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);let g=new oe(e,Qs(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Qs(i){let t=new Di;return t.color.setScalar(i),t}var Ae={uT:{value:0},uN:{value:0},uGrow:{value:0},uFold:{value:0},uFocus:{value:new z(0,0,60)},uRect:{value:new Me(-640,-570,500,500)},uCut:{value:new Me(0,0,-1,0)},uExp:{value:.82}},iu=`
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
`,su=`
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
`,Vg=`
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
 q=instanceMatrix*q; vId=fract(aId+iPh*.731);
#endif
 vW=(modelMatrix*q).xyz;}
`,Gg=`
varying float vId; varying vec3 vW; uniform float uN,uT; uniform vec4 uRect,uCut;
#ifdef WIN
 varying vec4 vWn;
#endif
float h1(float n){return fract(sin(n*91.345)*47453.545);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.545);}
float bx(vec2 p,vec2 a,vec2 b,vec2 w){vec2 q=smoothstep(a-w,a+w,p)*(1.-smoothstep(b-w,b+w,p));return q.x*q.y;}
vec3 glow=vec3(0.); float kdR=0.; float gR=-1.,gM=-1.; uniform float uExp;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
`,Wg=`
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
`,Xg=`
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
`;function An(i={}){let t=new ss({vertexColors:!0,roughness:i.rough??.78,metalness:i.metal??0,envMapIntensity:.4,side:i.double?Mn:jn});return t.defines=Object.assign(t.defines||{},i.defs||{}),t.onBeforeCompile=e=>{Object.assign(e.uniforms,Ae),e.vertexShader=iu+e.vertexShader.replace("#include <begin_vertex>",su).replace("#include <color_vertex>",`#include <color_vertex>
#ifdef INST
 vColor*=mix(vec3(1.),iCol,aTint);
#endif`).replace("#include <project_vertex>",`#include <project_vertex>
`+Vg),e.fragmentShader=Gg+e.fragmentShader.replace("#include <color_fragment>",Wg).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 if(gR>=0.) roughnessFactor=gR;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 if(gM>=0.) metalnessFactor=gM;`).replace("#include <opaque_fragment>",Xg)},t.customProgramCacheKey=()=>"pbr"+JSON.stringify(i.defs||{}),t}function Gc(i={}){let t=new Mr({depthPacking:Nc});return t.defines=Object.assign(t.defines||{},i.defs||{}),t.onBeforeCompile=e=>{Object.assign(e.uniforms,Ae),e.vertexShader=iu+e.vertexShader.replace("#include <begin_vertex>",su)},t.customProgramCacheKey=()=>"dep"+JSON.stringify(i.defs||{}),t}var Cr={blending:Ar,blendEquation:di,blendSrc:Qi,blendDst:ts,blendSrcAlpha:Rr,blendDstAlpha:Js,transparent:!0,depthWrite:!1},ru={...Cr,blendDst:Js},Zo=class{constructor(t,e){this.r=t,this.samples=e;let n={minFilter:un,magFilter:un};this.rt=new wn(4,4,{...n,samples:e,depthTexture:new $s(4,4,Kn)}),this.r2=new wn(4,4,{...n,depthBuffer:!1});let s="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",r={depthTest:!1,depthWrite:!1};this.m=new Ge({uniforms:{tC:{value:this.rt.texture},tD:{value:this.rt.depthTexture},uR:{value:new Vt(1,1)},uNF:{value:new Vt(1,100)},uP:{value:1},uN:Ae.uN,uIn:{value:0},uInk:{value:0},tB:{value:null},uBl:{value:0}},vertexShader:s,...r,fragmentShader:`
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
}`}),this.f=new Ge({uniforms:{t:{value:this.r2.texture},uR:this.m.uniforms.uR},vertexShader:s,...r,fragmentShader:`
varying vec2 v; uniform sampler2D t; uniform vec2 uR;
void main(){ vec2 px=1./uR; vec4 c=texture2D(t,v);
 float a=texture2D(t,v+vec2(-.5,-.5)*px).a,b=texture2D(t,v+vec2(.5,-.5)*px).a,d=texture2D(t,v+vec2(-.5,.5)*px).a,e=texture2D(t,v+vec2(.5,.5)*px).a;
 float lo=min(c.a,min(min(a,b),min(d,e))),hi=max(c.a,max(max(a,b),max(d,e)));
 if(hi-lo<.035){gl_FragColor=vec4(c.rgb,1.);return;}
 vec2 g=vec2(-((a+b)-(d+e)),(a+d)-(b+e)); float q=max((a+b+d+e)*.03,.008); g=clamp(g/(min(abs(g.x),abs(g.y))+q),-6.,6.)*px;
 vec3 m=.5*(texture2D(t,v+g*(1./3.-.5)).rgb+texture2D(t,v+g*(2./3.-.5)).rgb);
 vec4 n1=texture2D(t,v-g*.5),n2=texture2D(t,v+g*.5); vec3 n=m*.5+.25*(n1.rgb+n2.rgb); float l=dot(n,vec3(.299,.587,.114));
 gl_FragColor=vec4(l<lo||l>hi?m:n,1.); }`}),this.b1=new wn(4,4,{...n,depthBuffer:!1,type:es}),this.b2=this.b1.clone(),this.bloom=!1,this.bp=new Ge({uniforms:{t:{value:this.rt.texture},uN:Ae.uN},vertexShader:s,...r,fragmentShader:"varying vec2 v;uniform sampler2D t;uniform float uN;void main(){vec3 c=texture2D(t,v).rgb;float l=max(c.r,max(c.g,c.b));float th=mix(.93,.55,uN);gl_FragColor=vec4(c*smoothstep(th,th+.25,l),1.);}"}),this.bb=new Ge({uniforms:{t:{value:null},d:{value:new Vt}},vertexShader:s,...r,fragmentShader:"varying vec2 v;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.07;gl_FragColor=vec4(c,1.);}"}),this.s=new Ui,this.q=new oe(new ti(2,2),this.m),this.q.frustumCulled=!1,this.s.add(this.q),this.c=new qs,this.smooth=!0}aa(t){this.samples=this.rt.samples=t,this.rt.dispose()}size(t,e,n){this.rt.setSize(t,e),this.r2.setSize(t,e),this.bw=Math.max(1,t>>2),this.bh=Math.max(1,e>>2),this.b1.setSize(this.bw,this.bh),this.b2.setSize(this.bw,this.bh),this.m.uniforms.uR.value.set(t,e),this.m.uniforms.uP.value=n}render(t,e){this.m.uniforms.uNF.value.set(e.near,e.far);let n=this.r;if(n.setRenderTarget(this.rt),n.render(t,e),this.bloom){let s=this.q;s.material=this.bp,n.setRenderTarget(this.b1),n.render(this.s,this.c),s.material=this.bb;for(let r=0;r<2;r++)this.bb.uniforms.t.value=this.b1.texture,this.bb.uniforms.d.value.set((1+r)/this.bw,0),n.setRenderTarget(this.b2),n.render(this.s,this.c),this.bb.uniforms.t.value=this.b2.texture,this.bb.uniforms.d.value.set(0,(1+r)/this.bh),n.setRenderTarget(this.b1),n.render(this.s,this.c);this.m.uniforms.tB.value=this.b1.texture,this.m.uniforms.uBl.value=1.1}else this.m.uniforms.uBl.value=0;this.q.material=this.m,n.setRenderTarget(this.smooth?this.r2:null),n.render(this.s,this.c),this.smooth&&(this.q.material=this.f,n.setRenderTarget(null),n.render(this.s,this.c))}};var Ir=new Set,Wc=[],Xc=!1,hu=0,Kc=0;function jc(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length;Ir.size&&Ir.clear(),hu=Kc=0;let r=uu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a=0,c=0,l=0;if(n&&(r=Kg(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let f=e;f<s;f+=e){let x=i[f],v=i[f+1];x<a&&(a=x),v<c&&(c=v),x>h&&(h=x),v>u&&(u=v)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}for(ou(r,o,a,c,l);Wc.length;)ou(Wc.pop(),o,a,c,l);return o}function uu(i,t,e,n,s){let r=null,o=hx(i,t,e,n);if(hu+=s?Math.abs(o):-Math.abs(o),s===o>0)for(let a=t;a<e;a+=n)r=lu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=lu(a/n|0,i[a],i[a+1],r);return r&&Dr(r,r.next)&&(Nr(r),r=r.next),r}function hs(i,t=i){let e=t===i,n=i,s;do s=!1,n!==n.next&&(Ir.size===0||!Ir.has(n))&&(Dr(n,n.next)||Ie(n.prev,n,n.next)===0)?((e||n===t)&&(t=n.prev),Xc=!0,Nr(n),n=n.prev,s=!0):(e||n!==t)&&(n=n.next,s=!e);while(s||n!==t);return t}function ou(i,t,e,n,s){s&&sx(i,e,n,s);let r=i,o=!1,a=s?qg(i):!1,c=0;for(;i.prev!==i.next;){let l=i.prev,h=i.next,u=Ie(l,i,h);if(u<0&&(a||(s?$g(i,e,n,s):Yg(i)))){t.push(l.i,i.i,h.i),c-=u,Nr(i),i=h,r=h;continue}if(a=!1,i=h,i===r){if(Xc=!1,i=hs(i),Xc){r=i;continue}if(!o){i=Zg(i,t),r=i,o=!0;continue}Jg(i);break}}Kc+=c}function qg(i){let t=i;do{if(Ie(t.prev,t,t.next)>=0)return!1;t=t.next}while(t!==i);return!0}function Yg(i){let t=i.prev,e=i,n=i.next,s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),x=Math.max(a,c,l),v=n.next;for(;v!==t;){if(v.x>=h&&v.x<=f&&v.y>=u&&v.y<=x&&!(s===v.x&&a===v.y)&&Qo(s,a,r,c,o,l,v.x,v.y)&&Ie(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function $g(i,t,e,n){let s=i.prev,r=i,o=i.next,a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,x=Math.min(a,c,l),v=Math.min(h,u,f),m=Math.max(a,c,l),p=Math.max(h,u,f),d=Zc(x,v,t,e,n),_=Zc(m,p,t,e,n),g=i.prevZ;for(;g&&g.z>=d;){if(g.x>=x&&g.x<=m&&g.y>=v&&g.y<=p&&g!==o&&!(a===g.x&&h===g.y)&&Qo(a,h,c,u,l,f,g.x,g.y)&&Ie(g.prev,g,g.next)>=0)return!1;g=g.prevZ}let y=i.nextZ;for(;y&&y.z<=_;){if(y.x>=x&&y.x<=m&&y.y>=v&&y.y<=p&&y!==o&&!(a===y.x&&h===y.y)&&Qo(a,h,c,u,l,f,y.x,y.y)&&Ie(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Zg(i,t){let e=i,n=!1;do{let s=e.prev,r=e.next.next;pu(s,e,e.next,r,!1)&&Ur(s,r)&&Ur(r,s)&&(t.push(s.i,e.i,r.i),Kc+=Math.abs(Ie(s,e,r)),Nr(e),Nr(e.next),e=i=r,n=!0),e=e.next}while(e!==i);return n?hs(e):e}function Jg(i){let t=i;do{let e=t.next.next;for(;e!==t.prev;){if(t.i!==e.i&&ax(t,e)){let n=mu(t,e);t=hs(t,t.next),n=hs(n,n.next),Wc.push(n,t);return}e=e.next}t=t.next}while(t!==i)}var qc=!1;function Kg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=uu(i,a,c,n,!1);l===l.next&&Ir.add(l),s.push(ox(l))}s.sort(jg),tx(i.length/n,t.length),du(e,e),qc=!0;for(let r=0;r<s.length;r++)e=Qg(s[r],e);return qc=!1,hs(e)}function jg(i,t){return i.x-t.x||i.y-t.y||(i.next.y-i.y)/(i.next.x-i.x)-(t.next.y-t.y)/(t.next.x-t.x)}function Qg(i,t){let e=nx(i,t);if(!e)return t;let n=mu(e,i),s=n.next;du(e,s.next),hs(n.prev,n);let r=e.prev;return Ie(r,e,i)===0&&(r.x-e.x)*(i.x-e.x)+(r.y-e.y)*(i.y-e.y)<0?e:hs(e,e.next)}var fu=16,Fe=new Float64Array(0),jo=0,Yc=[],$c=[];function tx(i,t){let e=Math.ceil((i+2*t)/fu)+t+2;Fe.length<e*4&&(Fe=new Float64Array(e*4)),jo=0}function du(i,t){let e=i;do{let n=jo++;Yc[n]=e;let s=e.x,r=e.y,o=e.x,a=e.y,c=0;do{let h=e.next;e.z=n,h.x<s&&(s=h.x),h.x>o&&(o=h.x),h.y<r&&(r=h.y),h.y>a&&(a=h.y),e=h}while(++c<fu&&e!==t);$c[n]=e;let l=n*4;Fe[l]=s,Fe[l+1]=r,Fe[l+2]=o,Fe[l+3]=a}while(e!==t)}function ex(i,t){let e=i.z*4;t.x<Fe[e]&&(Fe[e]=t.x),t.y<Fe[e+1]&&(Fe[e+1]=t.y),t.x>Fe[e+2]&&(Fe[e+2]=t.x),t.y>Fe[e+3]&&(Fe[e+3]=t.y)}function au(i){let t=$c[i];for(;t.prev.next!==t;)t=t.next;return $c[i]=t,t}function cu(i){let t=Yc[i];for(;t.prev.next!==t;)t=t.next;return Yc[i]=t,t}function nx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Dr(i,e))return e;for(let f=0,x=0;f<jo;f++,x+=4){if(s<Fe[x+1]||s>Fe[x+3]||Fe[x]>n||Fe[x+2]<=r)continue;let v=au(f);e=cu(f);do{if(Dr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,o=e.x<e.next.x?e:e.next,m===n))return o}e=e.next}while(e!==v)}if(!o)return null;let a=o.x,c=o.y,l=Math.min(s,c),h=Math.max(s,c),u=1/0;for(let f=0,x=0;f<jo;f++,x+=4){if(Fe[x+2]<a||Fe[x]>n||Fe[x+3]<l||Fe[x+1]>h)continue;let v=au(f);e=cu(f);do{if(n>=e.x&&e.x>=a&&n!==e.x&&Qo(s<c?n:r,s,a,c,s<c?r:n,s,e.x,e.y)){let m=Math.abs(s-e.y)/(n-e.x);(Ur(e,i)||e.y===s&&e.next.y===s&&e.next.x>n)&&(m<u||m===u&&(e.x>o.x||e.x===o.x&&ix(o,e)))&&(o=e,u=m)}e=e.next}while(e!==v)}return o}function ix(i,t){return Ie(i.prev,i,t.prev)<0&&Ie(t.next,i,i.next)<0}var Rn=[],tr=[],ls=new Uint32Array(0),Pr=new Uint32Array(0),Lr=new Uint32Array(256);function sx(i,t,e,n){let s=i,r=0;do s.z=Zc(s.x,s.y,t,e,n),Rn[r++]=s,s=s.next;while(s!==i);rx(r);let o=null;for(let a=0;a<r;a++){let c=Rn[a];c.prevZ=o,o&&(o.nextZ=c),o=c}o.nextZ=null,Rn.fill(null,0,r),tr.fill(null,0,r)}function rx(i){if(i<=32){for(let t=1;t<i;t++){let e=Rn[t],n=e.z,s=t-1;for(;s>=0&&Rn[s].z>n;)Rn[s+1]=Rn[s],s--;Rn[s+1]=e}return}ls.length<i&&(ls=new Uint32Array(i),Pr=new Uint32Array(i),tr=new Array(i));for(let t=0;t<i;t++)ls[t]=Rn[t].z;Jo(i,Rn,ls,tr,Pr,0),Jo(i,tr,Pr,Rn,ls,8),Jo(i,Rn,ls,tr,Pr,16),Jo(i,tr,Pr,Rn,ls,24)}function Jo(i,t,e,n,s,r){Lr.fill(0);for(let a=0;a<i;a++)Lr[e[a]>>>r&255]++;let o=0;for(let a=0;a<256;a++){let c=Lr[a];Lr[a]=o,o+=c}for(let a=0;a<i;a++){let c=e[a],l=Lr[c>>>r&255]++;n[l]=t[a],s[l]=c}}function Zc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ox(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Qo(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ax(i,t){let e=Dr(i,t)&&Ie(i.prev,i,i.next)>0&&Ie(t.prev,t,t.next)>0;return i.next.i!==t.i&&(e||Ur(i,t)&&Ur(t,i)&&(Ie(i.prev,i,t.prev)!==0||Ie(i,t.prev,t)!==0))&&!cx(i,t)&&(e||lx(i,t))}function Ie(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Dr(i,t){return i.x===t.x&&i.y===t.y}function pu(i,t,e,n,s=!0){let r=Ie(i,t,e),o=Ie(i,t,n),a=Ie(e,n,i),c=Ie(e,n,t);return(r>0&&o<0||r<0&&o>0)&&(a>0&&c<0||a<0&&c>0)?!0:s?!!(r===0&&Ko(i,e,t)||o===0&&Ko(i,n,t)||a===0&&Ko(e,i,n)||c===0&&Ko(e,t,n)):!1}function Ko(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function cx(i,t){let e=Math.min(i.x,t.x),n=Math.max(i.x,t.x),s=Math.min(i.y,t.y),r=Math.max(i.y,t.y),o=i;do{let a=o.next;if(o.x>n&&a.x>n||o.x<e&&a.x<e||o.y>r&&a.y>r||o.y<s&&a.y<s){o=a;continue}if(o.i!==i.i&&a.i!==i.i&&o.i!==t.i&&a.i!==t.i&&pu(o,a,i,t))return!0;o=a}while(o!==i);return!1}function Ur(i,t){return Ie(i.prev,i,i.next)<0?Ie(i,t,i.next)>=0&&Ie(i,i.prev,t)>=0:Ie(i,t,i.prev)<0||Ie(i,i.next,t)<0}function lx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do{let o=e.next;e.y>r!=o.y>r&&s<(o.x-e.x)*(r-e.y)/(o.y-e.y)+e.x&&(n=!n),e=o}while(e!==i);return n}function mu(i,t){let e=Jc(i.i,i.x,i.y),n=Jc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function lu(i,t,e,n){let s=Jc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Nr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ),qc&&ex(i.prev,i.next)}function Jc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function hx(i,t,e,n){let s=i[t+1],r=0;for(let o=t,a=e-n;o<e;o+=n)r+=(i[a]-i[o])*(i[o+1]-s+(i[a+1]-s)),a=o;return r}var ta=new ee,Qc={},er=i=>Array.isArray(i)?i:Qc[i]?Qc[i]:(ta.set(i),Qc[i]=[ta.r,ta.g,ta.b]),tl=1,xi=()=>(tl=(tl*.61803398875+.137)%1,.04+tl*.92),Xt=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[],this.w=[],this.ct=[],this.x=[],this.t=[],this.sw=[],this.ctr=[9999,0],this.tint=0,this.swing=0,this.M=null}at(t,e){return this.ctr=[t,e],this}xf(t=0,e=0,n=0,s=0){return this.M=[t,e,n,Math.cos(s),Math.sin(s)],this}v(t,e,n,s,r,o,a,c,l){let h=this.M;if(h){let u=t*h[3]+n*h[4],f=-t*h[4]+n*h[3];t=u+h[0],e+=h[1],n=f+h[2];let x=s*h[3]+o*h[4],v=-s*h[4]+o*h[3];s=x,o=v}return this.p.push(t,e,n),this.n.push(s,r,o),this.c.push(a[0],a[1],a[2]),this.i.push(c),this.ct.push(this.ctr[0],this.ctr[1]),this.t.push(this.tint),this.sw.push(this.swing),l?this.w.push(l[0],l[1],l[2],l[3]):this.w.push(0,0,0,0),this.p.length/3-1}quad(t,e,n,s,r,o={}){let a=e[0]-t[0],c=e[1]-t[1],l=e[2]-t[2],h=s[0]-t[0],u=s[1]-t[1],f=s[2]-t[2],x=c*f-l*u,v=l*h-a*f,m=a*u-c*h,p=Math.hypot(x,v,m)||1;x/=p,v/=p,m/=p,o.n&&([x,v,m]=o.n),r=er(r);let d=o.id??xi(),_=o.w||[],g=this.v(...t,x,v,m,r,d,_[0]),y=this.v(...e,x,v,m,r,d,_[1]),b=this.v(...n,x,v,m,r,d,_[2]),M=this.v(...s,x,v,m,r,d,_[3]);return this.x.push(g,y,b,g,b,M),this}tri(t,e,n,s,r={}){let o=e[0]-t[0],a=e[1]-t[1],c=e[2]-t[2],l=n[0]-t[0],h=n[1]-t[1],u=n[2]-t[2],f=a*u-c*h,x=c*l-o*u,v=o*h-a*l,m=Math.hypot(f,x,v)||1;s=er(s);let p=r.id??xi(),d=[f/m,x/m,v/m];return this.x.push(this.v(...t,...d,s,p),this.v(...e,...d,s,p),this.v(...n,...d,s,p)),this}box(t,e,n,s,r,o,a,c={}){let l=c.r||0,h=Math.cos(l),u=Math.sin(l),f=s/2,x=o/2,v=e,m=e+r,p=f*(c.tx??1),d=x*(c.tz??1),_=c.sh||0,g=(k,S,A)=>[t+k*h+A*u,S,n-k*u+A*h],y=c.top||a,b=c.win||0,M=Math.round(c.seed??Math.random()*90),T=k=>b?[[0,0,M,b],[k,0,M,b],[k,r,M,b],[0,r,M,b]]:null;return this.quad(g(-f,v,x),g(f,v,x),g(p+_,m,d),g(-p+_,m,d),a,{w:T(s)}),this.quad(g(f,v,-x),g(-f,v,-x),g(-p+_,m,-d),g(p+_,m,-d),a,{w:T(s)}),this.quad(g(f,v,x),g(f,v,-x),g(p+_,m,-d),g(p+_,m,d),c.front||a,{w:T(o)}),this.quad(g(-f,v,-x),g(-f,v,x),g(-p+_,m,d),g(-p+_,m,-d),c.back||a,{w:T(o)}),this.quad(g(-p+_,m,d),g(p+_,m,d),g(p+_,m,-d),g(-p+_,m,-d),y,c.topId!==void 0?{id:c.topId}:{}),c.bot&&this.quad(g(-f,v,-x),g(f,v,-x),g(f,v,x),g(-f,v,x),a),this}bevel(t,e,n,s,r={}){let o=0,a=t.length;for(let d=0;d<a;d++){let[_,g]=t[(d+a-1)%a],[y,b]=t[d];o+=_*b-y*g}o>0&&(t=t.slice().reverse());let c=r.b||.35,l=[];for(let d=0;d<a;d++){let _=t[(d+a-1)%a],g=t[d],y=t[(d+1)%a],b=Math.hypot(g[0]-_[0],g[1]-_[1]),M=Math.hypot(y[0]-g[0],y[1]-g[1]);if(b<.05||M<.05)continue;let T=Math.min(c,b*.3),k=Math.min(c,M*.3),S=((g[0]-_[0])*(y[1]-g[1])-(g[1]-_[1])*(y[0]-g[0]))/(b*M);if(Math.abs(S)<.17){l.push(g);continue}l.push([g[0]-(g[0]-_[0])/b*T,g[1]-(g[1]-_[1])/b*T],[g[0]+(y[0]-g[0])/M*k,g[1]+(y[1]-g[1])/M*k])}let h=l.length;if(h<3)return this.prism(t,e,n,s,r);let u=l.map((d,_)=>{let g=l[(_+h-1)%h],y=l[(_+1)%h],b=d[0]-g[0],M=d[1]-g[1],T=y[0]-d[0],k=y[1]-d[1],S=Math.hypot(b,M)||1,A=Math.hypot(T,k)||1;b/=S,M/=S,T/=A,k/=A;let B=M+k,it=-(b+T),V=Math.hypot(B,it)||1,N=Math.max(.35,(M*B-b*it)/V);return[d[0]-B/V*c/N,d[1]-it/V*c/N]}),f=r.win||0,x=Math.round(r.seed??Math.random()*90),v=n-c,m=0,p=r.id;for(let d=0;d<h;d++){let[_,g]=l[d],[y,b]=l[(d+1)%h],M=Math.hypot(y-_,b-g);if(M<.02)continue;let T=typeof s=="function"?s(d):s,k=M>1.2?f:0;this.quad([_,e,g],[y,e,b],[y,v,b],[_,v,g],T,{w:k?[[m,e,x,k],[m+M,e,x,k],[m+M,v,x,k],[m,v,x,k]]:null}),k&&(m+=Math.ceil(M/3)*3);let S=u[d],A=u[(d+1)%h];this.quad([_,v,g],[y,v,b],[A[0],n,A[1]],[S[0],n,S[1]],r.top||T,{id:r.edgeId})}if(r.top!==null&&this.flat(u,n,r.top||s,r.topW),r.par){let d=r.par,_=u.map((g,y)=>{let b=u.reduce((A,B)=>[A[0]+B[0]/h,A[1]+B[1]/h],[0,0]),M=b[0]-g[0],T=b[1]-g[1],k=Math.hypot(M,T)||1,S=Math.min(.28,k*.2);return[g[0]+M/k*S,g[1]+T/k*S]});for(let g=0;g<h;g++){let y=(g+1)%h,b=u[g],M=u[y],T=_[g],k=_[y];this.quad([b[0],n,b[1]],[M[0],n,M[1]],[M[0],n+d,M[1]],[b[0],n+d,b[1]],r.top||s),this.quad([k[0],n,k[1]],[T[0],n,T[1]],[T[0],n+d,T[1]],[k[0],n+d,k[1]],r.top||s),this.quad([b[0],n+d,b[1]],[M[0],n+d,M[1]],[k[0],n+d,k[1]],[T[0],n+d,T[1]],r.cap||"#ffffff")}}return this}prism(t,e,n,s,r={}){let o=0,a=t.length;for(let u=0;u<a;u++){let[f,x]=t[(u+a-1)%a],[v,m]=t[u];o+=f*m-v*x}o>0&&(t=t.slice().reverse());let c=r.win||0,l=Math.round(r.seed??Math.random()*90),h=0;for(let u=0;u<a;u++){let[f,x]=t[u],[v,m]=t[(u+1)%a],p=Math.hypot(v-f,m-x);if(p<.05)continue;let d=typeof s=="function"?s(u):s;this.quad([f,e,x],[v,e,m],[v,n,m],[f,n,x],d,{w:c?[[h,e,l,c],[h+p,e,l,c],[h+p,n,l,c],[h,n,l,c]]:null}),h+=Math.ceil(p/3)*3}return r.top!==null&&this.flat(t,n,r.top||s,r.topW),this}court(t,e,n,s,r={}){let o=Oi(t),a=t.map(([f,x])=>[o[0]+(f-o[0])*e,o[1]+(x-o[1])*e]),c=t.length,l=0;for(let f=0;f<c;f++){let[x,v]=t[(f+c-1)%c],[m,p]=t[f];l+=x*p-m*v}this.prism(t,0,n,s,{...r,top:null});let h=xi(),u=xi();this.flat(a,.3,"#b9d29a");for(let f=0;f<c;f++){let x=(f+1)%c,v=t[f],m=t[x],p=a[f],d=a[x],_=Math.hypot(d[0]-p[0],d[1]-p[1]),g=[[v[0],n,v[1]],[m[0],n,m[1]],[d[0],n,d[1]],[p[0],n,p[1]]],y=[[d[0],0,d[1]],[p[0],0,p[1]],[p[0],n,p[1]],[d[0],n,d[1]]],b=[[0,0,44,1],[_,0,44,1],[_,n,44,1],[0,n,44,1]];l>0?(this.quad(g[1],g[0],g[3],g[2],r.top,{id:h}),this.quad(y[1],y[0],y[3],y[2],s,{w:b,id:u})):(this.quad(...g,r.top,{id:h}),this.quad(...y,s,{w:b,id:u}))}return this}flat(t,e,n,s,r){let o=t.flat(),a=jc(o);n=er(n),r=r??xi();let c=this.p.length/3;for(let[l,h]of t)this.v(l,typeof e=="function"?e(l,h):e,h,0,1,0,n,r,s);for(let l=0;l<a.length;l+=3){let[h,u,f]=[a[l],a[l+1],a[l+2]],[x,v]=t[h],[m,p]=t[u],[d,_]=t[f];(m-x)*(_-v)-(p-v)*(d-x)<0?this.x.push(c+h,c+u,c+f):this.x.push(c+h,c+f,c+u)}return this}cyl(t,e,n,s,r,o,a,c,l={}){c=er(c);let h=xi(),u=l.axis,f=(m,p,d)=>{let _=Math.cos(m)*p,g=Math.sin(m)*p;return u==="z"?[t+_,e+g,n+d]:u==="x"?[t+d,e+_,n+g]:[t+_,e+d,n+g]},x=m=>{let p=Math.cos(m),d=Math.sin(m);return u==="z"?[p,d,0]:u==="x"?[0,p,d]:[p,0,d]},v=this.p.length/3;for(let m=0;m<=a;m++){let p=m/a*Math.PI*2;this.v(...f(p,s,0),...x(p),c,h),this.v(...f(p,r,o),...x(p),c,h)}for(let m=0;m<a;m++){let p=v+m*2;u?this.x.push(p,p+2,p+1,p+1,p+2,p+3):this.x.push(p,p+1,p+2,p+1,p+3,p+2)}if(l.cap!==!1){let m=er(l.capCol||c),p=xi();for(let[d,_,g]of u?[[0,s,-1],[o,r,1]]:[[o,r,1]]){if(_<.01)continue;let y=u==="z"?[0,0,g]:u==="x"?[g,0,0]:[0,1,0],b=this.v(...f(0,0,d),...y,m,p);for(let M=0;M<=a;M++)this.v(...f(M/a*Math.PI*2,_,d),...y,m,p);for(let M=1;M<=a;M++)(u==="z"||u==="x"?g>0:!1)?this.x.push(b,b+M,b+M+1):this.x.push(b,b+M+1,b+M)}}return this}blob(t,e,n,s,r,o,a,c=1,l=1){a=er(a);let h=new Fo(1,l),u=h.attributes.position,f=xi(),x=this.p.length/3;for(let v=0;v<u.count;v++){let m=u.getX(v),p=u.getY(v),d=u.getZ(v),_=c===0?1:1+.13*Math.sin(m*5+c)*Math.cos(d*4+c*2)+.08*Math.sin(p*7+c);this.v(t+m*s*_,e+p*r*_,n+d*o*_,m,p,d,a,f),this.x.push(x+v)}return this}ribbon(t,e,n,s,r,o){let a=dn(t,e/2,o),c=dn(t,-e/2,o);r=r??xi();for(let l=0;l<t.length-1;l++)this.quad([a[l][0],n,a[l][1]],[c[l][0],n,c[l][1]],[c[l+1][0],n,c[l+1][1]],[a[l+1][0],n,a[l+1][1]],s,{n:[0,1,0],id:r});return this}disc(t,e,n,s,r,o,a){let c=[];for(let l=0;l<r;l++)c.push([t+Math.cos(l/r*6.2832)*s,n+Math.sin(l/r*6.2832)*s]);return this.flat(c,e,o,null,a)}build(t){let e=new Tn,n=(s,r,o,a=Float32Array)=>e.setAttribute(s,new Oe(new a(r),o));return n("position",this.p,3),n("normal",this.n,3),n("color",this.c,3),n("aId",this.i,1),t?(n("aTint",this.t,1),n("aSw",this.sw,1)):(n("aW",this.w,4),n("aC",this.ct,2)),e.setIndex(this.p.length/3>65535?new Oe(new Uint32Array(this.x),1):new Oe(new Uint16Array(this.x),1)),e}};function dn(i,t,e){let n=i.length,s=[];for(let r=0;r<n;r++){let o=i[r?r-1:e?n-2:0],a=i[r],c=i[r<n-1?r+1:e?1:n-1],l=a[0]-o[0],h=a[1]-o[1],u=c[0]-a[0],f=c[1]-a[1],x=Math.hypot(l,h),v=Math.hypot(u,f);x<1e-6?(l=u/v,h=f/v):(l/=x,h/=x),v<1e-6?(u=l,f=h):(u/=v,f/=v);let m=l+u,p=h+f,d=Math.hypot(m,p)||1;m/=d,p/=d;let _=Math.min(1.8,1/Math.max(.3,m*l+p*h));s.push([a[0]+p*t*_,a[1]-m*t*_])}return s}var us=i=>{let t=[],e=0,n=0;for(let s=0;s<i.length;s+=2)e+=i[s],n+=i[s+1],t.push([e/2,n/2]);return t},Oi=i=>{let t=0,e=0,n=0;for(let s=0;s<i.length;s++){let[r,o]=i[(s+i.length-1)%i.length],[a,c]=i[s],l=r*c-a*o;t+=l,e+=(r+a)*l,n+=(o+c)*l}return Math.abs(t)<1e-6?i[0]:[e/(3*t),n/(3*t),Math.abs(t/2)]},Or=i=>()=>(i=Math.imul(i^i>>>15,1|i),i^=i+Math.imul(i^i>>>7,61|i),((i^i>>>14)>>>0)/4294967296);var ux="#2b2a33",ds="#b4d0dc",ae="#ffffff",Cn=(i,t,e,n,s=.22)=>{i.tint=0,i.cyl(t,n,e-s/2,n,n,s,9,ux,{axis:"z",capCol:"#8d8c94"})};function Fr(i,t,e,n,s,r,o){i.tint=1,i.box(0,n,0,t,s,e,r||ae,o),i.tint=0}var nr=(i,t,e,n,s,r={})=>{let o=i.tint;i.tint=r.tint?1:0,i.box(t,e,n,.28,.55,.42,s),i.tint=0,i.blob(t+.02,e+.72,n,.15,.17,.14,"#8a5a3c",1,0),i.blob(t-.02,e+.8,n,.155,.12,.15,"#26202a",2,0),r.legs!==!1&&i.box(t+.25,e-.05,n,.5,.16,.36,r.pant||"#5b6377"),i.tint=o},gn={car(){let i=new Xt;Fr(i,4.2,1.72,.32,.62,ae,{tx:.98,tz:.95}),i.tint=0,i.box(-.25,.94,0,2.5,.56,1.6,ds,{tx:.68,tz:.84}),i.tint=1,i.box(-.27,1.49,0,1.66,.06,1.33,ae),i.tint=0,i.box(2.08,.62,0,.06,.14,1.4,"#fff2c4"),i.box(-2.08,.62,0,.06,.14,1.4,"#d2473f"),i.box(2.06,.36,0,.1,.16,1.6,"#55545e"),i.box(-2.06,.36,0,.1,.16,1.6,"#55545e");for(let t of[1.35,-1.3])for(let e of[.78,-.78])Cn(i,t,e,.32);return i},micro(){let i=new Xt;Fr(i,4.6,1.75,.36,.75,ae),i.tint=0,i.box(-.12,1.11,0,4.2,.62,1.66,ds,{tx:.9,tz:.9}),i.tint=1,i.box(-.15,1.72,0,3.75,.1,1.5,ae);for(let t of[-1.1,.3])i.box(t,1.11,0,.1,.62,1.68,ae,{tz:.92});i.tint=0,i.box(2.29,.62,0,.05,.16,1.4,"#fff2c4"),i.box(-2.29,.7,0,.05,.3,1.5,"#d2473f");for(let t of[1.45,-1.4])for(let e of[.8,-.8])Cn(i,t,e,.33);return i},cng(){let i=new Xt;i.tint=1,i.box(-.35,.3,0,1.9,.62,1.32,ae),i.box(.95,.3,0,.75,.8,.95,ae,{tx:.55,tz:.7}),i.box(-.3,1.62,0,2.05,.1,1.3,ae,{tx:.94,tz:.9}),i.box(-1.24,.9,0,.1,.75,1.3,ae),i.tint=0,i.box(.68,1,0,.06,.62,1.15,ds);for(let t of[.63,-.63]){for(let e=0;e<5;e++)i.box(-1+e*.38,.92,t,.05,.72,.04,"#2f5e41");i.box(-.25,1.24,t,1.7,.05,.04,"#2f5e41")}return nr(i,.28,.75,0,"#7a8fb0"),i.box(1.3,.72,0,.06,.16,.3,"#fff2c4"),i.box(-1.32,.48,0,.05,.14,1.1,"#d2473f"),Cn(i,1.12,0,.24,.16),Cn(i,-.95,.6,.26),Cn(i,-.95,-.6,.26),i},rick(){let i=new Xt,t="#4a4754";i.cyl(1.35,.42,-.03,.42,.42,.06,14,"#5c5966",{axis:"z",capCol:"#cfc9b8"});for(let n of[.56,-.62])i.cyl(-.6,.42,n,.42,.42,.06,14,"#5c5966",{axis:"z",capCol:"#cfc9b8"});i.box(.35,.55,0,2,.06,.06,t),i.box(1.3,.5,0,.08,.72,.06,t),i.box(1.22,1.18,0,.06,.05,.55,t),i.box(.62,.85,0,.3,.08,.2,"#26202a"),i.box(-.62,.5,0,.85,.2,1.02,"#c33b4c",{front:"#e9b23c"}),i.box(-.68,.7,0,.55,.22,.95,"#3f7fae"),i.box(-.98,.7,0,.1,.7,.95,"#e25d8a"),i.tint=1;let e=[[-1.12,.95],[-1.2,1.5],[-1.02,1.92],[-.6,2.08],[-.12,1.98]];for(let n=0;n<4;n++){let[s,r]=e[n],[o,a]=e[n+1];i.quad([s,r,-.54],[s,r,.54],[o,a,.54],[o,a,-.54],n%2?"#ffffff":"#ffd9a8"),i.quad([s,r,.54],[s,r,-.54],[o,a,-.54],[o,a,.54],"#f3e6d8");for(let c of[.54,-.54]){let l=[[s,r,c],[-.62,.95,c],[o,a,c]];c>0?i.tri(l[0],l[1],l[2],"#ffe7c9"):i.tri(l[0],l[2],l[1],"#ffe7c9"),c>0?i.tri(l[0],l[2],l[1],"#ffe7c9"):i.tri(l[0],l[1],l[2],"#ffe7c9")}}return i.tint=0,i.box(-1.06,.5,0,.04,.42,.9,"#f2c54b"),nr(i,-.62,.92,.22,"#d8607e",{pant:"#7d4a78"}),nr(i,-.62,.92,-.22,"#5f9a86"),i.box(.66,.95,0,.3,.6,.38,"#e8e2d2",{sh:.16}),i.blob(.9,1.72,0,.15,.17,.14,"#7a4c31",1,0),i.blob(.88,1.8,0,.155,.11,.15,"#26202a",2,0),i.box(1.02,1.32,0,.5,.08,.4,"#7a4c31"),i.box(.68,.4,.1,.14,.55,.12,"#3f6f9c"),i.box(.8,.32,-.1,.14,.62,.12,"#3f6f9c"),i},auto(){let i=new Xt;i.tint=1,i.box(-.3,.34,0,2,.3,1.1,ae),i.box(1,.34,0,.5,.95,.8,ae,{tx:.5}),i.box(-.3,1.72,0,2.3,.08,1.15,ae),i.tint=0;for(let[t,e]of[[.75,.5],[.75,-.5],[-1.3,.5],[-1.3,-.5]])i.box(t,.6,e,.05,1.14,.05,"#6b6876");return nr(i,.4,.72,0,"#8d9cc0"),nr(i,-.55,.72,.25,"#c96f4a"),nr(i,-.55,.72,-.25,"#87a95f"),i.box(-1,.64,0,.14,.7,1.05,"#b3364c"),Cn(i,1.15,0,.26,.12),Cn(i,-.95,.5,.28,.14),Cn(i,-.95,-.5,.28,.14),i},bus(){let i=new Xt;Fr(i,9.6,2.42,.5,.95,ae),i.tint=0,i.box(0,1.45,0,9.5,.92,2.36,ds),i.tint=1,i.box(0,2.37,0,9.6,.42,2.42,ae);for(let t=-4;t<=4;t++)i.box(t*1.05,1.45,0,.12,.92,2.42,ae);i.tint=0,i.box(0,1.02,0,9.62,.2,2.44,"#f4ead0"),i.box(4.72,1.3,0,.2,1.15,2.2,"#8fa9ba"),i.box(4.8,.72,0,.08,.22,2,"#fff2c4"),i.box(-4.8,.8,0,.06,.3,2.1,"#d2473f"),i.box(2.9,.5,-1.22,.95,1.86,.06,"#4c4a58"),i.box(-1,2.79,0,3,.22,1.6,"#d9d2c2"),i.box(4.7,.42,0,.3,.24,2.4,"#55545e");for(let t of[3.1,-2.9])for(let e of[1.08,-1.08])Cn(i,t,e,.5,.3);return i.box(2.2,1,-1.32,.24,.9,.22,"#3f7fae"),i.blob(2.2,2.05,-1.34,.14,.16,.13,"#7a4c31",1,0),i},truck(){let i=new Xt;Fr(i,1.7,2.1,.6,1.5,ae,{});let t=i.p;for(let e=0;e<t.length;e+=3)t[e]+=2.5;i.tint=0,i.box(3.2,1.35,0,.4,.6,1.8,ds),i.box(-.75,.75,0,4.7,.2,2.2,"#7b5b45"),i.tint=0;for(let e of[1.06,-1.06])i.box(-.75,.95,e,4.7,.85,.1,"#d9a441");i.box(-3.05,.95,0,.1,.85,2.2,"#c2573f"),i.box(1.55,.95,0,.1,1.1,2.2,"#4f8a6d"),i.box(-.8,.95,0,4.3,.62,1.9,"#b79a6d");for(let e of[2.5,-1.9])for(let n of[.95,-.95])Cn(i,e,n,.46,.28);return i},moto(){let i=new Xt;return Cn(i,.62,0,.3,.1),Cn(i,-.6,0,.3,.12),i.tint=1,i.box(.12,.5,0,.62,.28,.26,ae,{tx:.8}),i.tint=0,i.box(-.42,.62,0,.72,.14,.26,"#26202a"),i.box(.55,.55,0,.08,.5,.08,"#6b6876"),i.box(.5,1,0,.06,.05,.62,"#6b6876"),i.box(-.18,.76,0,.26,.56,.4,"#4a6d8c",{sh:.1}),i.box(.14,.66,0,.44,.16,.34,"#5b6377"),i.box(.18,1.08,0,.46,.08,.5,"#4a6d8c"),i.tint=1,i.blob(-.04,1.5,0,.19,.2,.18,ae,1,1),i.tint=0,i.box(-.56,.78,0,.24,.5,.38,"#c96f4a"),i.blob(-.54,1.43,0,.15,.17,.14,"#3b2a2a",1,0),i},amb(){let i=new Xt;Fr(i,4.9,1.8,.38,.85,ae),i.tint=1,i.box(-.2,1.23,0,4.4,.95,1.74,ae,{tx:.92,tz:.94}),i.tint=0,i.box(2,1.25,0,.3,.55,1.6,ds),i.box(0,.8,0,4.92,.16,1.82,"#d2473f"),i.box(1,2.18,0,.3,.16,1,"#d2473f");for(let t of[.89,-.89])i.box(-.8,1.35,t,.16,.56,.03,"#2f9e68"),i.box(-.8,1.55,t,.56,.16,.03,"#2f9e68");for(let t of[1.5,-1.5])for(let e of[.82,-.82])Cn(i,t,e,.35);return i},person(){let i=new Xt;return i.swing=.6,i.cyl(0,0,0,.2,.19,.8,8,"#4d5570",{cap:!1}),i.swing=0,i.tint=1,i.cyl(0,.74,0,.27,.15,.72,8,ae),i.tint=0,i.blob(.01,1.6,0,.17,.185,.17,"#8a5a3c",0,1),i.blob(-.03,1.68,0,.178,.14,.178,"#26202a",0,1),i},woman(){let i=new Xt;return i.swing=.4,i.tint=1,i.cyl(0,0,0,.32,.15,1.42,9,ae),i.swing=0,i.tint=0,i.blob(.03,1.55,0,.155,.17,.155,"#94623f",0,1),i.tint=1,i.blob(-.035,1.59,0,.185,.19,.185,"#f0f0f0",0,1),i},student(){let i=new Xt;return i.swing=.6,i.cyl(0,0,0,.18,.17,.64,8,"#33405f",{cap:!1}),i.swing=0,i.cyl(0,.6,0,.22,.13,.56,8,"#ffffff"),i.tint=1,i.box(-.2,.66,0,.18,.4,.3,ae),i.tint=0,i.blob(.01,1.3,0,.155,.165,.155,"#8a5a3c",0,1),i.blob(-.03,1.37,0,.162,.125,.162,"#26202a",0,1),i},dog(){let i=new Xt;return i.tint=1,i.box(0,.3,0,.62,.25,.22,ae),i.box(.36,.46,0,.22,.22,.18,ae),i.tint=0,i.box(.5,.47,0,.12,.1,.1,"#3a3036"),i.tint=1,i.box(.32,.66,.06,.06,.1,.05,"#c9c0b4"),i.box(.32,.66,-.06,.06,.1,.05,"#c9c0b4"),i.box(-.36,.5,0,.07,.28,.06,ae,{sh:-.08}),i.swing=.6,i.box(.24,0,.07,.07,.32,.06,ae),i.box(-.24,0,-.07,.07,.32,.06,ae),i.swing=-.6,i.box(.24,0,-.07,.07,.32,.06,ae),i.box(-.24,0,.07,.07,.32,.06,ae),i},coach(){let i=new Xt;i.box(0,.1,0,19.2,.7,2.5,"#6f7280"),i.box(0,.8,0,19.4,1,2.8,"#e9ebe8"),i.box(0,1.8,0,19.3,.95,2.74,"#5d7686"),i.box(0,2.75,0,19.4,.55,2.8,"#e9ebe8",{tz:.86}),i.box(0,1.55,0,19.44,.18,2.84,"#1f8a55"),i.box(0,.95,0,19.44,.1,2.84,"#d0453c");for(let t of[-7.2,-2.4,2.4,7.2])for(let e of[1.39,-1.39])i.box(t,.85,e,1.5,1.95,.05,"#d5d9d6"),i.box(t,1.7,e,1.1,.95,.07,"#5d7686");return i.box(-4,3.3,0,3,.3,1.7,"#c9ccc9"),i.box(4,3.3,0,3,.3,1.7,"#c9ccc9"),i},nose(){let i=new Xt;return i.box(0,.8,0,1.1,2.4,2.7,"#e9ebe8",{sh:-0,tx:.35,tz:.86}),i.box(.2,1.7,0,.9,1,2.3,"#33414d",{tx:.5}),i.box(.46,1,0,.2,.22,2.2,"#fff2c4"),i.box(.2,1.42,0,.85,.18,2.74,"#1f8a55",{tx:.9}),i},tree(){let i=new Xt;return i.box(0,0,0,.34,3,.34,"#7b6152",{tx:.7,tz:.7}),i.tint=1,i.blob(0,4.2,0,2.2,1.8,2.1,ae,1,1),i.blob(.9,5.3,.5,1.5,1.25,1.5,"#f4fff0",3,1),i.blob(-1,4.9,-.7,1.3,1.1,1.3,"#e9f6e2",5,1),i},palm(){let i=new Xt;i.cyl(0,0,0,.2,.13,7,6,"#94816b"),i.tint=1;for(let t=0;t<9;t++){let e=t/9*6.283,n=Math.cos(e),s=Math.sin(e),r=7,o=[n*1.5,r+.55,s*1.5],a=[n*2.9,r-.55,s*2.9],c=.34;for(let l of[1,-1]){let h=[0,r,0],u=[o[0]-s*c*l,o[1],o[2]+n*c*l],f=[o[0]+s*c*l,o[1],o[2]-n*c*l];i.quad(h,u,a,f,ae)}}return i},pole(){let i=new Xt;return i.box(0,0,0,.22,8.2,.22,"#a7a29a",{tx:.7,tz:.7}),i.box(0,7.2,0,.12,.12,1.7,"#8d877f"),i.box(0,6.4,0,.12,.12,1.2,"#8d877f"),i.box(.15,5,0,.3,.5,.34,"#c9c3b6"),i},lamp(){let i=new Xt;return i.cyl(0,0,0,.1,.07,7.4,6,"#77767f"),i.box(.8,7.3,0,1.7,.08,.1,"#77767f"),i.box(1.6,7.18,0,.6,.12,.26,"#ffedb0"),i},tank(){let i=new Xt;return i.cyl(0,0,0,.62,.62,1.3,10,"#4a4852",{cap:!1}),i.cyl(0,1.3,0,.62,.2,.3,10,"#5a5863"),i},stall(){let i=new Xt;i.box(0,0,0,2.2,.95,1.3,"#8a6a4e"),i.box(0,.95,0,2.3,.06,1.4,"#c39a6b");for(let[t,e]of[[1,.6],[1,-.6],[-1,.6],[-1,-.6]])i.box(t,.95,e,.07,1.35,.07,"#7b5b45");i.tint=1,i.box(0,2.3,0,2.9,.1,2.1,ae,{tx:.9}),i.tint=0,i.cyl(.5,1,.2,.17,.15,.3,8,"#c9ccc9");for(let t=0;t<5;t++)i.cyl(-.7+t*.22,1,.4,.05,.06,.14,6,"#e8c08a");return i.box(-.4,1.4,-.55,1.2,.6,.12,"#e2574c"),i.box(0,.42,1.5,2.2,.08,.34,"#a77b52"),i.box(-.9,0,1.5,.08,.42,.3,"#7b5b45"),i.box(.9,0,1.5,.08,.42,.3,"#7b5b45"),i.box(-.35,.5,1.5,.28,.6,.4,"#7a8fb0"),i.blob(-.35,1.28,1.5,.14,.17,.14,"#8a5a3c",1,0),i.box(.45,.5,1.5,.28,.6,.4,"#b7604f"),i.blob(.45,1.28,1.5,.14,.17,.14,"#6f4630",1,0),i},cart(){let i=new Xt;return i.box(0,.7,0,1.7,.5,.95,"#e3b23c",{front:"#c33b4c"}),i.box(0,1.2,0,1.6,.42,.85,"#cfe0e6"),i.cyl(-.5,.36,.5,.36,.36,.05,12,"#5c5966",{axis:"z",capCol:"#cfc9b8"}),i.cyl(-.5,.36,-.55,.36,.36,.05,12,"#5c5966",{axis:"z",capCol:"#cfc9b8"}),i.box(.7,0,0,.08,.7,.08,"#7b5b45"),i.box(0,1.2,0,.06,1.2,.06,"#7b5b45"),i.tint=1,i.cyl(0,2.3,0,1.35,.05,.5,8,ae),i.tint=0,i.blob(.2,1.7,.1,.35,.2,.3,"#e8c793",4,1),i}},fs=(i,t,e,n,s,r,o,a=0,c)=>()=>{let l=new Xt;return l.tint=1,l.box(0,e,0,i,n,t,ae),l.tint=0,l.box(a,s,0,o,r,t*.92,ds),c&&(l.tint=1,l.box(a,s+r,0,o,.1,t*.94,ae)),l},zr={car:fs(4.2,1.72,.2,.74,.94,.58,2.1,-.25,1),micro:fs(4.6,1.75,.2,.9,1.1,.68,4,-.1,1),cng:fs(2.5,1.32,.2,.75,.95,.7,1.9,-.2,1),auto:fs(2.6,1.1,.3,.4,.7,1,1.9,-.2,1),bus:fs(9.6,2.42,.3,1.15,1.45,.92,9.5,0,1),truck:fs(6.4,2.1,.4,1.4,1.35,.6,1.4,2.5),amb:fs(4.9,1.8,.2,1.05,1.25,.9,4.2,-.2,1),rick(){let i=new Xt;return i.box(.2,.3,0,2.2,.3,.8,"#4a4754"),i.tint=1,i.box(-.7,.7,0,1,1.35,1,ae,{tx:.8}),i.tint=0,i.box(.7,.5,0,.4,1.3,.4,"#e8e2d2"),i},moto(){let i=new Xt;return i.tint=1,i.box(0,.15,0,1.6,.55,.3,ae),i.tint=0,i.box(-.2,.7,0,.4,.95,.4,"#4a6d8c"),i},person(){let i=new Xt;return i.box(0,0,0,.34,.78,.34,"#4d5570"),i.tint=1,i.box(0,.74,0,.46,.72,.5,ae,{tx:.6,tz:.6}),i.tint=0,i.box(0,1.44,0,.28,.36,.28,"#3a2a2a"),i},woman(){let i=new Xt;return i.tint=1,i.box(0,0,0,.58,1.4,.58,ae,{tx:.5,tz:.5}),i.box(-.02,1.4,0,.32,.36,.32,"#f0f0f0"),i.tint=0,i},student(){let i=new Xt;return i.box(0,0,0,.32,.62,.32,"#33405f"),i.box(0,.6,0,.4,.56,.4,"#ffffff",{tx:.6,tz:.6}),i.box(0,1.14,0,.28,.33,.28,"#3a2a2a"),i},tree(){let i=new Xt;return i.box(0,0,0,.34,3,.34,"#7b6152"),i.tint=1,i.blob(0,4.3,0,2.4,2,2.3,ae,1,0),i.blob(.4,5.3,0,1.7,1.5,1.7,"#f4fff0",3,0),i}},gu={heli(i){let t=new Xt;t.blob(.4,1.75,0,2.5,1.25,1.15,i,0,2),t.blob(1.55,1.95,0,1.5,.98,1,"#bfe0ec",0,2),t.box(.2,2.75,0,1.7,.45,.8,i,{tx:.7}),t.box(.2,3,0,.18,.3,.18,"#6b7486"),t.box(-4.2,1.7,0,5,.52,.5,i),t.box(-6.5,2,0,.9,1.7,.14,i,{tx:.6,sh:-.3}),t.box(-5.8,1.95,0,.6,.1,2,"#ffffff"),t.box(-.2,1.35,0,3.2,.16,2.36,"#ffffff");for(let e of[1.05,-1.05]){t.box(.3,0,e,4,.12,.14,"#4b5263");for(let n of[-.8,1.3])t.box(n,.1,e*.9,.1,.9,.1,"#4b5263")}return t},rotor(){let i=new Xt;for(let t of[0,Math.PI/2])i.xf(0,0,0,t),i.box(0,0,0,11.4,.07,.34,"#4b5263",{bot:1});return i.M=null,i.cyl(0,-.1,0,.28,.2,.3,8,"#6b7486"),i},tail(){let i=new Xt;return i.box(0,-.95,0,.16,1.9,.06,"#4b5263"),i.box(0,-.08,0,1.9,.16,.06,"#4b5263"),i},plane(i){let t=new Xt,e="#ffffff";t.cyl(-13,2.3,0,1.9,1.9,26,18,e,{axis:"x"}),t.blob(13,2.3,0,3.6,1.9,1.9,e,0,2),t.cyl(-21,2.3,0,.4,1.9,8.02,18,e,{axis:"x"}),t.box(14.7,2.75,0,1,.5,1.9,"#5f7f92",{tx:.5,tz:.8});for(let n of[1.9,-1.9])for(let s=0;s<22;s++)Math.abs(s-14.5)>0&&t.box(-10.5+s*1,2.55,n,.34,.5,.06,"#7fa3b5");t.box(-1,1.35,0,27,.5,3.5,i);for(let n of[1,-1]){let s=(r,o,a,c,l)=>{let[h,u,f]=r,[x,v,m]=o,p=[h,a,f*n],d=[u,a,f*n],_=[v,c,m*n],g=[x,c,m*n];n>0?t.quad(p,g,_,d,l):t.quad(d,_,g,p,l);let y=b=>[b[0],b[1]-.22,b[2]];n>0?t.quad(y(d),y(_),y(g),y(p),"#d9dee2"):t.quad(y(p),y(g),y(_),y(d),"#d9dee2"),t.quad(y(d),y(_),_,d,"#eceff1"),t.quad(y(_),y(d),d,_,"#eceff1")};s([-3,4.6,1.4],[-7.6,-4.9,17],1.7,2.9,"#eef1f3"),s([-19.6,-16.2,.4],[-21.6,-19.9,6.2],3.2,3.6,"#eef1f3"),t.cyl(-.2,1,n*5.6,.95,.85,3.6,12,i,{axis:"x",capCol:"#4b5263"}),t.box(1,1.7,n*5.6,2,.5,.3,e)}return t.box(-18.6,3.6,0,4.4,6,.32,i,{tx:.5,sh:-2.2}),t}},ii={car:["\u09AA\u09CD\u09B0\u09BE\u0987\u09AD\u09C7\u099F \u0995\u09BE\u09B0","Private car",["\u0997","\u0995","\u0996"],42,4.4,5,1],micro:["\u09AE\u09BE\u0987\u0995\u09CD\u09B0\u09CB\u09AC\u09BE\u09B8","Microbus",["\u099A"],38,4.8,10,1],cng:["\u09B8\u09BF\u098F\u09A8\u099C\u09BF \u0985\u099F\u09CB\u09B0\u09BF\u0995\u09B6\u09BE","CNG auto-rickshaw",["\u09A5"],32,3,3,1.05],rick:["\u09B0\u09BF\u0995\u09B6\u09BE","Rickshaw",null,12,3,2,1.12],auto:["\u09AC\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09BF \u09B0\u09BF\u0995\u09B6\u09BE","Battery rickshaw",null,19,3,5,1.08],bus:["\u09B2\u09CB\u0995\u09BE\u09B2 \u09AC\u09BE\u09B8","Local bus",["\u09AC"],32,10,42,1],truck:["\u099F\u09CD\u09B0\u09BE\u0995","Truck",["\u099F"],28,7,2,1],moto:["\u09AE\u09CB\u099F\u09B0\u09B8\u09BE\u0987\u0995\u09C7\u09B2","Motorcycle",["\u09B2","\u09B9"],46,2,2,1.1],amb:["\u0985\u09CD\u09AF\u09BE\u09AE\u09CD\u09AC\u09C1\u09B2\u09C7\u09A8\u09CD\u09B8","Ambulance",["\u099B"],44,5.2,5,1]};var _i="#ffffff",Fi="#c99a66",zi="#8a6345",xu={cloth:["\u0995\u09BE\u09AA\u09A1\u09BC\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","Clothes rack","\u0997\u09C7\u099E\u09CD\u099C\u09BF, \u09B6\u09BE\u09B0\u09CD\u099F, \u09A5\u09CD\u09B0\u09BF \u09AA\u09BF\u09B8","T-shirts, shirts, three-piece sets"],fruit:["\u09AB\u09B2\u09C7\u09B0 \u09AD\u09CD\u09AF\u09BE\u09A8","Fruit van","\u0995\u09AE\u09B2\u09BE, \u0986\u09AA\u09C7\u09B2, \u09AA\u09C7\u09AF\u09BC\u09BE\u09B0\u09BE, \u0995\u09B2\u09BE","Oranges, apples, guavas, bananas"],shoe:["\u099C\u09C1\u09A4\u09BE \u09B8\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09C7\u09B2","Shoe stall","\u09B8\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09C7\u09B2, \u0995\u09C7\u09A1\u09B8, \u09A8\u09BE\u0997\u09B0\u09BE","Sandals, sneakers, nagra"],tea:["\u099F\u0982 \u09A6\u09CB\u0995\u09BE\u09A8","Tea stall","\u09A6\u09C1\u09A7 \u099A\u09BE, \u09B0\u0982 \u099A\u09BE, \u09AC\u09BF\u09B8\u09CD\u0995\u09C1\u099F","Milk tea, black tea, biscuits"],cover:["\u09AE\u09CB\u09AC\u09BE\u0987\u09B2\u09C7\u09B0 \u0995\u09AD\u09BE\u09B0","Phone covers","\u0995\u09AD\u09BE\u09B0, \u099A\u09BE\u09B0\u09CD\u099C\u09BE\u09B0, \u0987\u09AF\u09BC\u09BE\u09B0\u09AB\u09CB\u09A8","Covers, chargers, earphones"],jhal:["\u099D\u09BE\u09B2\u09AE\u09C1\u09A1\u09BC\u09BF","Jhalmuri","\u099D\u09BE\u09B2\u09AE\u09C1\u09A1\u09BC\u09BF, \u099A\u09BE\u09A8\u09BE\u099A\u09C1\u09B0, \u099B\u09CB\u09B2\u09BE","Spicy puffed rice, chanachur, chickpeas"],juice:["\u0986\u0996\u09C7\u09B0 \u09B0\u09B8","Sugarcane juice","\u09AC\u09B0\u09AB \u09A6\u09C7\u0993\u09AF\u09BC\u09BE \u0986\u0996\u09C7\u09B0 \u09B0\u09B8","Cold sugarcane juice"],bag:["\u09AC\u09CD\u09AF\u09BE\u0997\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","Bags","\u09AD\u09CD\u09AF\u09BE\u09A8\u09BF\u099F\u09BF \u09AC\u09CD\u09AF\u09BE\u0997, \u09B8\u09CD\u0995\u09C1\u09B2 \u09AC\u09CD\u09AF\u09BE\u0997","Handbags, school bags"],fuchka:["\u09AB\u09C1\u099A\u0995\u09BE \u099A\u099F\u09AA\u099F\u09BF","Fuchka cart","\u09AB\u09C1\u099A\u0995\u09BE, \u099A\u099F\u09AA\u099F\u09BF, \u09A6\u0987 \u09AB\u09C1\u099A\u0995\u09BE","Fuchka, chotpoti, yoghurt fuchka"],watch:["\u0998\u09A1\u09BC\u09BF \u0993 \u099A\u09B6\u09AE\u09BE","Watches and sunglasses","\u0998\u09A1\u09BC\u09BF, \u09B0\u09CB\u09A6\u099A\u09B6\u09AE\u09BE, \u09AC\u09C7\u09B2\u09CD\u099F","Watches, sunglasses, belts"],veg:["\u09B8\u09AC\u099C\u09BF\u09B0 \u09AD\u09CD\u09AF\u09BE\u09A8","Vegetable van","\u099F\u09AE\u09C7\u099F\u09CB, \u09B2\u09BE\u0989, \u09B6\u09BF\u09AE, \u09A7\u09A8\u09C7\u09AA\u09BE\u09A4\u09BE","Tomatoes, gourds, beans, coriander"],kebab:["\u0995\u09BE\u09AC\u09BE\u09AC \u0993 \u099A\u09BE\u09AA","Kebab grill","\u09B6\u09BF\u0995 \u0995\u09BE\u09AC\u09BE\u09AC, \u0997\u09B0\u09C1\u09B0 \u099A\u09BE\u09AA, \u09B2\u09C1\u099A\u09BF","Seekh kebab, beef chap, luchi"],toy:["\u0996\u09C7\u09B2\u09A8\u09BE\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","Toys and balloons","\u09AC\u09C7\u09B2\u09C1\u09A8, \u0997\u09BE\u09A1\u09BC\u09BF, \u09AA\u09C1\u09A4\u09C1\u09B2","Balloons, cars, dolls"],dab:["\u09A1\u09BE\u09AC\u09C7\u09B0 \u09AD\u09CD\u09AF\u09BE\u09A8","Green coconuts","\u0995\u099A\u09BF \u09A1\u09BE\u09AC","Fresh green coconuts"],rice:["\u09AD\u09BE\u09A4\u09C7\u09B0 \u09B9\u09CB\u099F\u09C7\u09B2","Street kitchen","\u09AD\u09BE\u09A4, \u09A1\u09BE\u09B2, \u09AD\u09B0\u09CD\u09A4\u09BE, \u09AE\u09BE\u099B","Rice, dal, bhorta, fish"],book:["\u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u09AC\u0987","Second-hand books","\u0997\u09B2\u09CD\u09AA, \u0989\u09AA\u09A8\u09CD\u09AF\u09BE\u09B8, \u0997\u09BE\u0987\u09A1, \u09AE\u09CD\u09AF\u09BE\u0997\u09BE\u099C\u09BF\u09A8","Novels, stories, guides, magazines"]},De=(i,t,e,n,s)=>{let r=s?-.35:0;i.cyl(t,Math.max(0,r),e,.2,.17,.75,7,"#4d5570"),i.cyl(t,.7+r,e,.24,.15,.66,7,n),i.blob(t,1.52+r,e,.155,.17,.155,"#8a5a3c",0,1),i.blob(t-.02,1.6+r,e,.165,.12,.165,"#26202a",0,1)},ps=(i,t,e,n=2.5,s=1.35)=>{i.box(t,.4,e,.06,n-.1,.06,zi),i.tint=1;let r=[t,n+.45,e];for(let o=0;o<8;o++){let a=o/8*6.2832,c=(o+1)/8*6.2832,l=[t+Math.cos(c)*s,n,e+Math.sin(c)*s],h=[t+Math.cos(a)*s,n,e+Math.sin(a)*s];i.tri(l,h,r,o%2?_i:"#fff3d6",{id:.3+o%2*.2}),i.tri(h,l,r,"#e9e4da",{id:.3+o%2*.2})}i.tint=0},ir=(i,t=2.6,e=1.9,n=2.35)=>{for(let o of[e/2-.1,.1-e/2])for(let a of[t/2-.1,.1-t/2])i.box(o,0,a,.06,n+(o>0?-.2:.1),.06,zi);i.tint=1;let s=[[e/2+.3,n-.25],[-e/2,n+.15]],r=(o,a,c)=>[s[o][0],s[o][1]+c,a];i.quad(r(0,t/2,.05),r(0,-t/2,.05),r(1,-t/2,.05),r(1,t/2,.05),_i),i.quad(r(1,t/2,0),r(1,-t/2,0),r(0,-t/2,0),r(0,t/2,0),"#e3ded2"),i.quad(r(0,t/2,-.28),r(0,-t/2,-.28),r(0,-t/2,.05),r(0,t/2,.05),_i),i.tint=0},ea=(i,t=.75,e=2.2,n=1,s=Fi)=>{i.box(0,t,0,n,.1,e,s);for(let r of[n/2-.08,.08-n/2])for(let o of[e/2-.1,.1-e/2])i.box(r,0,o,.08,t,.08,zi)},Br=(i,t=Fi)=>{i.box(0,.62,0,1.15,.12,2.1,t),i.box(.56,.74,0,.05,.16,2.1,t),i.box(-.56,.74,0,.05,.16,2.1,t);for(let[e,n]of[[.62,.5],[-.62,.5]])i.cyl(e-.03,.36,n,.36,.36,.06,12,"#3a3a45",{axis:"x",capCol:"#d9d4c6"});i.cyl(-.03,.3,-.85,.3,.3,.06,12,"#3a3a45",{axis:"x",capCol:"#d9d4c6"})},qn=(i,t,e,n,s=.13,r=.8)=>{for(let[o,a,c]of[[0,0,0],[.22,.05,0],[-.05,.22,0],[.2,.27,0],[.1,.13,.17]])i.blob(t+o-.1,r+s*.6+c,e+a-.1,s*1.12,s*1.12,s*1.12,n,0,0)},fx=i=>{let t=new Xt,e=/fruit|shoe|jhal|juice|fuchka|watch|dab/.test(i);return t.box(0,0,0,1.1,.85,2.1,{cloth:"#e58fb0",fruit:"#f29a3a",tea:"#7fb3cf",juice:"#69b08d",fuchka:"#f6cb4f",veg:"#8fbf58",kebab:"#3a3a45",dab:"#8fbf58",cover:"#2f3b68"}[i]||Fi),i!=="toy"&&i!=="veg"&&i!=="cover"&&(t.tint=1,e?t.cyl(-.3,2.4,0,1.35,.05,.5,7,_i,{cap:!1}):t.box(0,2.3,0,2,.12,2.6,_i),t.tint=0),t.box(-.85,0,.3,.36,1.7,.4,"#5b6f9a"),t};function el(i,t){if(t)return fx(i);let e=new Xt,n=["#ef6a5a","#5b9bc4","#f6cb4f","#69b08d","#e58fb0","#f29a56","#8f7fc0"];if(i==="cloth"){ir(e),e.box(0,1.62,0,.05,.05,2.2,"#6b6876");for(let s=0;s<7;s++)e.box(0,.82,s*.32-.96,.42,.8,.13,n[s],{tx:.72});ea(e,.5,2.1,.7);for(let s=0;s<4;s++)e.box(0,.6,s*.5-.75,.5,.12+s%2*.07,.4,n[(s*2+1)%7]);De(e,-.75,.6,"#f4f0e6")}else if(i==="fruit")Br(e),qn(e,.25,-.75,"#f29a3a"),qn(e,.25,-.2,"#d8433a"),qn(e,.25,.35,"#a9cf5e"),qn(e,-.2,-.5,"#f6cb4f"),qn(e,-.2,.1,"#f29a3a"),qn(e,.1,.85,"#d8433a",.11),ps(e,-.35,0,2.6,1.45),De(e,-.95,.4,"#7fb3cf");else if(i==="shoe"){e.box(0,0,0,1.3,.3,2.3,_i),e.box(-.35,.3,0,.55,.3,2.3,_i);for(let s=0;s<6;s++)for(let[r,o]of[[.3,.3],[-.35,.6]])e.box(r,o,s*.37-.98,.3,.1,.1,n[(s+(o>.5?3:0))%7]),e.box(r,o,s*.37-.84,.3,.1,.1,n[(s+(o>.5?3:0))%7]);ps(e,-.5,.7,2.5,1.2),De(e,-1,-.3,"#ef6a5a",1)}else if(i==="tea"){ir(e,2.4,1.9),e.box(-.1,0,0,.9,.9,2,"#7fb3cf"),e.box(-.1,.9,0,1,.07,2.1,Fi),e.cyl(0,.97,-.55,.2,.16,.32,9,"#d9dcdc"),e.cyl(0,.97,-.05,.17,.13,.28,9,"#d9dcdc");for(let s=0;s<4;s++)e.cyl(.2,.97,.25+s*.17,.05,.06,.13,6,"#d98f4a");for(let s=0;s<5;s++)e.cyl(-.38,1,.1+s*.2,.08,.08,.28,7,n[s]);De(e,-.8,0,"#f4f0e6"),e.box(1.5,.4,0,.34,.07,2.1,Fi);for(let s of[.9,-.9])e.box(1.5,0,s,.28,.4,.08,zi);De(e,1.5,.55,"#69b08d",1),De(e,1.5,-.45,"#ef6a5a",1)}else if(i==="cover"){ea(e,.7,2,.8,_i),e.box(-.35,.8,0,.06,1.35,2,"#2f3b68");for(let s=0;s<3;s++)for(let r=0;r<6;r++)e.box(-.3,.92+s*.4,r*.31-.78,.04,.3,.17,n[(r+s*2)%7]);for(let s=0;s<5;s++)e.box(.15,.8,s*.38-.76,.4,.06,.24,n[(s+3)%7]);De(e,-.85,.5,"#f6cb4f")}else if(i==="jhal"){e.cyl(0,0,0,.3,.42,.8,9,Fi),e.cyl(0,.8,0,.62,.66,.12,14,"#f0e2c4"),e.cyl(0,.9,0,.36,.1,.35,10,"#fbeecb");for(let s=0;s<6;s++)e.cyl(Math.cos(s)*.47,.92,Math.sin(s)*.47,.08,.08,.2,7,n[s]);De(e,-.8,0,"#69b08d"),ps(e,-.45,-.5,2.45,1.1)}else if(i==="juice"){Br(e,"#69b08d"),e.box(0,.74,.3,.8,.55,.8,"#ef6a5a");for(let s of[1.3,1.52])e.cyl(-.25,s,.3,.11,.11,.55,10,"#d9dcdc",{axis:"x"});e.cyl(-.45,1.42,.3,.42,.42,.05,14,"#f6cb4f",{axis:"x"});for(let s=0;s<7;s++)e.box(-.3+s%3*.1,.8+(s/3|0)*.09,-.62,.07,.07,1.2,"#b9c96a");for(let s=0;s<3;s++)e.cyl(.4,.74,-.2-s*.22,.07,.09,.2,7,"#e2ecae");ps(e,-.4,-.3,2.6,1.3),De(e,-1,.3,"#f29a56")}else if(i==="bag"){ir(e);for(let s of[1.75,1.15])for(let r=0;r<5;r++)e.box(-.1,s-.42,r*.46-.92,.2,.42,.36,n[(r*2+(s>1.5?0:3))%7]),e.box(-.1,s,r*.46-.92,.04,.2,.18,zi);e.box(.2,0,0,.8,.35,2.2,_i);for(let s=0;s<4;s++)e.box(.2,.35,s*.5-.75,.5,.36,.36,n[(s+2)%7]);De(e,-.8,.2,"#8f7fc0")}else if(i==="fuchka"){Br(e,"#f6cb4f"),e.box(-.05,.74,.1,.9,.62,1.3,"#dcebee"),e.blob(-.05,.98,.1,.36,.3,.55,"#eebf6e",4,1),e.box(.35,.74,-.75,.4,.18,.4,"#ef6a5a"),e.cyl(-.15,.74,-.75,.26,.3,.3,10,"#d9dcdc"),ps(e,-.1,.1,2.65,1.5),De(e,-1,.1,"#ef6a5a");for(let s of[.6,-.6])e.cyl(1.4,0,s,.18,.2,.42,8,n[s>0?1:0]);De(e,1.4,.6,"#e58fb0",1)}else if(i==="watch"){ea(e,.8,1.7,.8,"#2f3b68"),e.quad([.4,.92,.8],[.4,.92,-.8],[-.4,1.35,-.8],[-.4,1.35,.8],"#fffdf4");for(let s=0;s<3;s++)for(let r=0;r<6;r++)e.box(.22-s*.22,.99+s*.12,r*.26-.65,.1,.06,.14,s===1?"#26202a":n[r]);De(e,-.8,0,"#fffdf4"),ps(e,-.5,.7,2.45,1.1)}else if(i==="veg"){Br(e),qn(e,.3,-.8,"#e04b3c",.12),qn(e,.3,-.3,"#7fb04f",.13),qn(e,-.15,-.75,"#8a5aa8",.13);for(let s=0;s<5;s++)e.cyl(-.35,.82,.05+s*.17,.08,.06,.7,7,"#a9cf5e",{axis:"x"});qn(e,.35,.8,"#f4efe2",.12),qn(e,-.2,.95,"#69b04f",.12),De(e,-1,0,"#c9a27a")}else if(i==="kebab"){ir(e,2.6,2),e.box(.1,.5,-.5,.8,.28,1.4,"#3a3a45"),e.box(.1,.78,-.5,.66,.05,1.25,"#ff8a4a");for(let s=0;s<6;s++)e.box(.1,.87,-1.05+s*.22,.85,.07,.07,"#9a4a2c");for(let s of[-1.1,.1])e.box(.1,0,s,.7,.5,.08,"#3a3a45");e.cyl(0,0,.75,.4,.45,.55,10,"#3a3a45"),e.cyl(0,.55,.75,.5,.5,.06,14,"#5a5a66"),e.cyl(0,.6,.75,.3,.3,.05,10,"#f6cb4f"),De(e,-.8,0,"#fffdf4"),e.box(1.7,.68,0,.7,.06,1.8,"#dcebee"),e.box(1.7,0,0,.1,.68,.1,zi),De(e,2.3,.4,"#5b9bc4",1),De(e,2.3,-.4,"#f6cb4f",1)}else if(i==="toy"){e.box(0,0,0,1.1,.12,2,"#7fb3cf");for(let s=0;s<5;s++)e.box(.2,.12,s*.4-.8,.34,.2,.22,n[s]),e.blob(-.25,.3,s*.4-.8,.15,.18,.15,n[(s+3)%7],0,1);De(e,-.8,0,"#f6cb4f");for(let s=0;s<7;s++){let r=s/7*6.28;e.box(-.8+Math.cos(r)*.13,1.5,.3+Math.sin(r)*.13,.02,.9,.02,"#6b6876"),e.blob(-.8+Math.cos(r)*.36,2.55+s%3*.24,.3+Math.sin(r)*.36,.22,.27,.22,n[s],0,1)}}else if(i==="dab"){Br(e);for(let s=0;s<14;s++)e.blob(s%3*.34-.34+(s>8?.15:0),.92+(s>8?.26:0),(s%9/3|0)*.42-.75+(s>8?.2:0),.2,.23,.2,s%4?"#8fbf58":"#a9cf5e",0,1);De(e,-.95,.5,"#69b08d"),ps(e,-.4,.75,2.5,1.2)}else if(i==="rice"){ir(e,3,2.2,2.5),ea(e,.75,2.4,.8);for(let s=0;s<4;s++)e.cyl(0,.85,s*.58-.87,.22,.26,.24,10,"#d9dcdc"),e.cyl(0,1.06,s*.58-.87,.22,.2,.05,10,["#fffdf4","#f6cb4f","#69b08d","#d9763a"][s]);De(e,-.8,.4,"#ef6a5a"),e.box(1.7,.7,0,.7,.06,2.2,"#f8dcc6");for(let s of[.9,-.9])e.box(1.7,0,s,.5,.7,.08,zi);e.box(2.35,.4,0,.3,.06,2.2,Fi);for(let s of[.9,-.9])e.box(2.35,0,s,.25,.4,.08,zi);De(e,2.35,.6,"#7fb3cf",1),De(e,2.35,-.4,"#fffdf4",1)}else if(i==="book"){ir(e,3.6,1.8,2.3),e.box(0,0,0,1.2,.65,3.4,Fi);for(let s=0;s<2;s++)for(let r=0;r<9;r++)e.box(.25-s*.5,.65,r*.37-1.48,.42,.14+(r*5+s*3)%4*.09,.3,n[(r+s*2)%7]);De(e,-.95,.8,"#fffdf4")}return e}var Nn=[{id:"circle",n:1,x:-4,z:-16,r:52,az:28,el:38,d:135,h:24,t:["\u0997\u09CB\u09B2\u099A\u09A4\u09CD\u09AC\u09B0","The Circle"]},{id:"metro",n:2,x:-37,z:-148,r:26,az:58,el:25,d:205,h:27,t:["\u09AE\u09C7\u099F\u09CD\u09B0\u09CB \u09B8\u09CD\u099F\u09C7\u09B6\u09A8","Metro Station"]},{id:"stadium",n:3,x:-513,z:3,r:60,az:40,el:34,d:340,h:34,t:["\u09B6\u09C7\u09B0-\u0987-\u09AC\u09BE\u0982\u09B2\u09BE \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE","Sher-e-Bangla Stadium"]},{id:"benarasi",n:4,x:152,z:-372,r:34,az:12,el:38,d:125,h:18,t:["\u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF \u09AA\u09B2\u09CD\u09B2\u09C0","Benarasi Palli"]},{id:"shah-ali",n:5,x:42,z:28,r:12,az:-52,el:30,d:140,h:38,t:["\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE","Shah Ali Plaza"]},{id:"fire-service",n:6,x:-184,z:-28,r:30,az:26,el:34,d:150,h:25,t:["\u09AB\u09BE\u09AF\u09BC\u09BE\u09B0 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8","Fire Service"]},{id:"furniture",n:7,x:104,z:250,r:24,fx:54,fz:262,az:62,el:30,d:105,h:16,t:["\u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0 \u09AA\u09BE\u09A1\u09BC\u09BE","Furniture Row"]},{id:"abu-taleb",n:8,x:62,z:-323,r:12,az:24,el:36,d:110,h:24,t:["\u09B6\u09B9\u09C0\u09A6 \u0986\u09AC\u09C1 \u09A4\u09BE\u09B2\u09C7\u09AC \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC","Shaheed Abu Taleb High School"]},{id:"bmis",n:9,x:-2,z:272,r:9,az:24,el:40,d:112,h:20,t:["\u09AC\u09CD\u09AF\u09BE\u09AA\u099F\u09BF\u09B8\u09CD\u099F \u09AE\u09BF\u09B6\u09A8 \u09B8\u09CD\u0995\u09C1\u09B2","Baptist Mission School"]},{id:"radda",n:10,x:113,z:-64,r:12,az:18,el:34,d:95,h:22,t:["\u09B0\u09BE\u09A1\u09CD\u09A1\u09BE","RADDA"]},{id:"swimming",n:11,x:-323,z:-3,r:26,az:48,el:44,d:150,h:16,t:["\u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u09B8\u09C1\u0987\u09AE\u09BF\u0982 \u0995\u09AE\u09AA\u09CD\u09B2\u09C7\u0995\u09CD\u09B8","National Swimming Complex"]},{id:"indoor",n:12,x:-228,z:-519,r:26,az:22,el:32,d:180,h:26,t:["\u09B8\u09CB\u09B9\u09B0\u09BE\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A6\u09C0 \u0987\u09A8\u09A1\u09CB\u09B0","Suhrawardi Indoor Stadium"]},{id:"adarsha",n:13,x:214,z:48,r:34,fx:215,fz:62,az:16,el:38,d:135,h:20,t:["\u0986\u09A6\u09B0\u09CD\u09B6 \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC","Adarsha High School"]}],na=(i,t,e,n=11)=>{i.cyl(t,0,e,.09,.06,n,6,"#8d877f");for(let s of[0,1]){let r=[t+.1,n-2.1,e],o=[t+3.4,n-2.1,e+.5],a=[t+3.4,n-.1,e+.5],c=[t+.1,n-.1,e];s?i.quad(r,o,a,c,"#11684a"):i.quad(o,r,c,a,"#11684a");for(let l of[.03,-.03]){let h=[];for(let u=0;u<10;u++){let f=u/10*6.283*(l>0?1:-1);h.push([t+1.6+Math.cos(f)*.66,n-1.1+Math.sin(f)*.66,e+.23+l+Math.cos(f)*.1])}for(let u=1;u<9;u++)i.tri(h[0],h[u],h[u+1],"#d6322f",{id:.5})}}},kr=(i,t,e,n,s,r,o)=>{let a=dn(t,e/2),c=dn(t,-e/2),l=Math.random(),h=Math.random(),u=Math.random();for(let f=0;f<t.length-1;f++){let x=a[f],v=c[f],m=a[f+1],p=c[f+1];i.quad([x[0],s,x[1]],[v[0],s,v[1]],[p[0],s,p[1]],[m[0],s,m[1]],r,{id:l}),i.quad([v[0],n,v[1]],[p[0],n,p[1]],[p[0],s,p[1]],[v[0],s,v[1]],o||r,{id:h}),i.quad([m[0],n,m[1]],[x[0],n,x[1]],[x[0],s,x[1]],[m[0],s,m[1]],o||r,{id:h}),i.quad([v[0],n,v[1]],[x[0],n,x[1]],[m[0],n,m[1]],[p[0],n,p[1]],o||r,{id:u})}},_u=(i,t,e,n)=>{let s=Math.cos(n),r=Math.sin(n),o=0;for(let a=0;a<i.length;a++){let[c,l]=i[a],[h,u]=i[(a+1)%i.length],f=h-c,x=u-l,v=s*x-r*f;if(Math.abs(v)<1e-9)continue;let m=((c-t)*x-(l-e)*f)/v,p=((c-t)*r-(l-e)*s)/v;m>0&&p>=0&&p<=1&&(o=Math.max(o,m))}return o},ms=12.1,_e=[4.6,16.2];function yu(i,t,e){i.at(9999,0);let n=t.metro;kr(i,n,9.6,10.4,11.9,"#f4f2ea","#e4e1d6");for(let _ of[4.7,-4.7])kr(i,dn(n,_),.3,11.9,13,"#fbfaf4","#efece2");for(let _ of[2.1+.72,2.1-.72,-2.1+.72,-2.1-.72])kr(i,dn(n,_),.16,11.9,12.1,"#77757f");let s=0;for(let _=0;_<n.length-1;_++){let[g,y]=n[_],[b,M]=n[_+1],T=Math.hypot(b-g,M-y),k=Math.atan2(-(M-y),b-g);for(;s<T;){let S=s/T,A=g+(b-g)*S,B=y+(M-y)*S;if(B>-565&&B<495&&!(B>-232&&B<-62)&&(i.cyl(A,0,B,1.15,1.05,8.2,12,"#ece8dc"),i.xf(A,0,B,k),i.box(0,8.2,0,2.6,2.2,3,"#ece8dc",{tz:2.7,r:0}),i.M=null),i.xf(A,0,B,k),!(B>-240&&B<-54)&&B>-565&&B<495){for(let it of[4.55,-4.55])i.box(0,11.9,it,.22,6.6,.22,"#8f9aa1");i.box(0,18.3,0,.2,.22,9.3,"#8f9aa1")}i.M=null,s+=29}s-=T}let r=[-58.7,-233],o=[-16,-62],a=Math.hypot(o[0]-r[0],o[1]-r[1]),c=Math.atan2(-(o[1]-r[1]),o[0]-r[0]),l=(r[0]+o[0])/2,h=(r[1]+o[1])/2;i.at(l,h).xf(l,0,h,c);let u=a/2-2,f="#f7f5ee";for(let _=-u+6;_<=u-5;_+=13.4){for(let g of[9.4,-9.4])i.cyl(_,0,g,.8,.8,6.6,10,"#e6e2d6");i.box(_,5.8,0,1.4,1,23,"#e6e2d6")}i.box(0,6.7,0,u*2-6,.7,25,f,{top:"#eef0ee"});let x=u-27.6;for(let _ of[1,-1]){for(let[g,y]of[[-u+4,-x-1.7],[-x+1.7,x-1.7],[x+1.7,u-4]])i.box((g+y)/2,7.4,_*12.1,y-g,1.05,.3,"#1f8a55"),i.box((g+y)/2,8.45,_*12.1,y-g,.1,.4,"#dfe6e2");for(let g=-u+4;g<=u-3.9;g+=(u*2-8)/26)i.box(g,7.4,_*12.1,.16,3.4,.2,"#dfe6e2");i.box(0,10.7,_*11.9,u*2-6,.8,1,f)}for(let _ of[1,-1])i.box(_*(u-4),7.4,0,.4,3.3,24,f);for(let _ of[1,-1]){let g="#ece8dc",y="#f3f1ea",b=.2+_*.03,M=(k,S,A,B)=>i.box((k+S)/2,11.5,_*(A+B)/2,S-k,1.4,B-A,g,{top:y,topId:b}),T=u-4;M(-T,T,4.4,7.2),M(-T,T,9.2,12),M(-T,-_e[1],7.2,9.2),M(-_e[0],_e[0],7.2,9.2),M(_e[1],T,7.2,9.2),i.box(0,12.905,_*5.5,u*2-10,.03,.45,"#f6cb4f"),i.box(0,12.9,_*11.9,u*2-8,1.3,.16,"#dcebee")}for(let _=-u+8;_<=u-7;_+=13.4)for(let g of[1,-1])i.box(_,12.9,g*10.6,.35,4.4,.35,"#7d8891");let v=9,m=_=>{let g=_/v*2-1;return[g*13.6,17.2+4.4*Math.cos(g*1.45)]},p=u-5;for(let _=0;_<v;_++){let[g,y]=m(_),[b,M]=m(_+1),T=_%2?"#f3f7f5":"#ffffff";_!==4&&(i.quad([-p,M,b],[-p,y,g],[p,y,g],[p,M,b],T,{id:.3+_*.01}),i.quad([-p,y,g],[-p,M,b],[p,M,b],[p,y,g],"#dfe6e2",{id:.7}))}for(let _=-p;_<=p+.1;_+=p/6)for(let g=0;g<v;g++){let[y,b]=m(g),[M,T]=m(g+1);i.quad([_-.15,T+.12,M],[_-.15,b+.12,y],[_+.15,b+.12,y],[_+.15,T+.12,M],"#1f8a55",{id:.55})}for(let[_,g,y]of[[u-26,15,1],[-u+26,15,-1],[u-26,-15,1],[-u+26,-15,-1]]){for(let b=0;b<12;b++)i.box(_+y*b*1.05,7.4-(b+1)*.617,g,1.1,.617,3,"#ece8dc",{top:"#efe9da"});for(let b of[1.6,-1.6]){let k=[_-y*.5,7.4,g+b],S=[_+y*12,.6,g+b],A=[_+y*12,.6+1,g+b],B=[_-y*.5,7.4+1,g+b];i.quad(k,S,A,B,"#c3d4dc",{id:.4}),i.quad(S,k,B,A,"#c3d4dc",{id:.4})}i.box(_+y*5.4,6.2,g,14,.16,3.8,"#1f8a55",{r:0});for(let b of[.6,11])for(let M of[1.6,-1.6])i.box(_+y*b,b>5?.2:6.7,g+M,.14,b>5?6:-.4,.14,"#7d8891")}i.M=null;let d=(_,g)=>[l+_*Math.cos(c)+g*Math.sin(c),h-_*Math.sin(c)+g*Math.cos(c)];for(let[_,g]of[[0,1],[0,-1],[48,1],[-48,-1]]){let y=d(_,g*12.35);e({t:"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6",e:"Mirpur 10",x:y[0],y:9,z:y[1],w:17,h:2.6,r:c+(g<0?Math.PI:0),bg:"#f7f5ec",fg:"#17614a",ctr:[l,h]})}return{cx:l,cz:h,r:c,L:a}}function vu(i,t,e,n){let s=t.sp,r=t.ar,o=h=>{let u=Nn.find(f=>f.id===h);return i.at(u.fx??u.x,u.fz??u.z),u};o("circle");let a=[];for(let h=0;h<28;h++){let u=h/28*6.2832;a.push([-4+Math.cos(u)*9.6,-16+Math.sin(u)*9.6])}i.prism(a,0,.45,"#e9e2cf",{top:"#a9c58c"}),i.disc(-4,.47,-16,6.4,24,"#c2d6a0"),i.disc(-4,.49,-16,3.4,20,"#dcb98e");for(let h=0;h<14;h++){let u=h/14*6.2832;i.blob(-4+Math.cos(u)*7.9,.9,-16+Math.sin(u)*7.9,.8,.7,.8,h%3?"#7fae6a":"#e07a8c",h,0)}i.box(8.5,0,-40,2.4,2.6,2.4,"#e9ecee",{r:.5}),i.box(8.5,2.6,-40,3,.3,3,"#3f6f9c",{r:.5});let c="#c7ccd0",l="#e6e2d6";for(let h of[[[-22,-25],[17,-4]],[[7,-37],[-15,3]]]){kr(i,h,3.4,5.6,6.1,l,c);for(let m of[1.7,-1.7])kr(i,dn(h,m),.12,6.1,7.3,"#b7473f","#cf5a4f");let[u,f]=h[0],[x,v]=h[1];for(let m of[.03,.24,.76,.97]){let p=u+(x-u)*m,d=f+(v-f)*m;i.cyl(p,0,d,.38,.38,5.6,8,c)}}for(let[h,u,f,x]of[[17,-4,20.5,12],[-15,3,-27,7],[-22,-25,-34,-22],[7,-37,18,-39.5],[7,-37,3,-52]]){let v=Math.hypot(f-h,x-u),m=Math.atan2(-(x-u),f-h),p=Math.round(v/.9);for(let d=0;d<p;d++){let _=(d+.5)/p;i.box(h+(f-h)*_,5.7*(1-_),u+(x-u)*_,.95,.4,2.4,l,{r:m})}}o("stadium");{let v=y=>y/72*6.2832,m=[],p=[];for(let y=0;y<=72;y++)m.push(_u(r.pitch,-513,2,v(y))*1.03+2),p.push(Math.max(m[y]+16,_u(r.stadium,-513,2,v(y))));let d=(y,b,M)=>[-513+Math.cos(v(y))*b,M,2+Math.sin(v(y))*b],_=[];for(let y=0;y<72;y++){let b=d(y,m[y]-.5,0);_.push([b[0],b[2]])}i.flat(_,.3,"#a5c97f");for(let y=9;y>0;y--){let b=[];for(let M=0;M<72;M++){let T=d(M,(m[M]-7)*y/9.5,0);b.push([T[0],T[2]])}i.flat(b,.3+(10-y)*.02,y%2?"#9cc275":"#b1d28c",null,.5+y%2*.004)}let g=[];for(let y=0;y<=72;y++){let b=d(y,m[y]-7,0);g.push([b[0],b[2]])}i.ribbon(g,.7,.56,"#fffdf4"),i.box(-511,.55,2,3.2,.06,22,"#e2cda0",{r:.42});for(let y of[1,-1])i.box(-511+y*9.2*Math.sin(.42),.6,2+y*9.2*Math.cos(.42),.5,.8,.12,"#7b5b45",{r:.42});for(let y=0;y<72;y++){let b=Math.floor(y/4),M=y%12===5,k=M?"#f8f4e8":["#c8504a","#2f7d5b","#e0a93f","#4b7ba6"][b%4];for(let B=0;B<7;B++){let it=B/7,V=(B+1)/7,N=1.6+it*it*13,Z=1.6+V*V*13,I=m[y]+(p[y]-m[y])*it,j=m[y]+(p[y]-m[y])*V,q=m[y+1]+(p[y+1]-m[y+1])*it,G=m[y+1]+(p[y+1]-m[y+1])*V,st=6,dt=[[y*st,0,1,6],[y*st+st,0,1,6],[y*st+st,4,1,6],[y*st,4,1,6]];i.quad(d(y,I,N),d(y+1,q,N),d(y+1,G,Z),d(y,j,Z),k,{w:dt,id:.12+b%7*.1+(M?.05:0)+(B>3?.03:0)})}let S=14.6;i.quad(d(y,p[y],0),d(y+1,p[y+1],0).map((B,it)=>B),d(y+1,p[y+1],S+1.4),d(y,p[y],S+1.4),"#f8f4e8",{n:[Math.cos(v(y)),0,Math.sin(v(y))],id:.33});let A=i.x.length;for(let B=A-6;B<A;B+=3){let it=i.x[B+1];i.x[B+1]=i.x[B+2],i.x[B+2]=it}if(i.quad(d(y,m[y],0),d(y+1,m[y+1],0),d(y+1,m[y+1],1.7),d(y,m[y],1.7),y%2?"#f4efe0":"#3f6f9c",{id:.44}),y%2===0){let B=d(y,p[y]+.2,0);i.box(B[0],0,B[2],1.2,15.4,.8,"#cfc9ba",{r:-v(y)})}if(y>24&&y<47||y<9||y>64){let B=m[y]+(p[y]-m[y])*.28,it=m[y+1]+(p[y+1]-m[y+1])*.28,V=20.5,N=18.2;if(i.quad(d(y+1,it,V),d(y,B,V),d(y,p[y]+1.5,N),d(y+1,p[y+1]+1.5,N),"#ffffff",{id:.81+y%2*.004}),i.quad(d(y,B,V-.2),d(y+1,it,V-.2),d(y+1,p[y+1]+1.5,N-.2),d(y,p[y]+1.5,N-.2),"#f3f1e8",{id:.81+y%2*.004}),y%3===0){let Z=d(y,p[y]-1.5,0);i.box(Z[0],13,Z[2],.4,6,.4,"#7d8891")}}}for(let y=0;y<6;y++){let b=.5+y/6*6.2832,M=Math.round(b/6.2832*72)%72,T=p[M]+4,k=-513+Math.cos(b)*T,S=2+Math.sin(b)*T,A=-b;i.xf(k,0,S,A);for(let[B,it]of[[.9,.9],[.9,-.9],[-.9,.9],[-.9,-.9]])i.box(B,0,it,.3,40,.3,"#7d8891",{tx:1,tz:1});for(let B=4;B<40;B+=4.5)i.box(0,B,0,2.1,.22,2.1,"#7d8891");i.box(-.8,39.5,0,.8,7,9.5,"#5b6470",{back:"#fff6cf"});for(let B=0;B<4;B++)for(let it=-2;it<=2;it++)i.box(-1.3,40.2+B*1.6,it*1.8,.3,1.1,1.3,"#fffbe6",{win:5});i.M=null,n.flood.push([k,43,S])}e({t:"\u09B6\u09C7\u09B0-\u0987-\u09AC\u09BE\u0982\u09B2\u09BE \u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u0995\u09CD\u09B0\u09BF\u0995\u09C7\u099F \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE",x:-409,y:11.5,z:66,w:34,h:4,r:1.02,bg:"#17614a",fg:"#fff8dc",ctr:[-513,3],single:1}),na(i,-404,86,13)}o("benarasi");{let h=Math.atan2(92,-22);i.xf(163.5,0,-318,h);for(let p of[5.4,-5.4])i.box(0,0,p,1.5,6.4,1.5,"#b5324a"),i.box(0,6.4,p,1.9,.5,1.9,"#e9b23c"),i.blob(0,7.6,p,.7,.9,.7,"#e9b23c",1,1);i.box(0,5.2,0,1.1,2,10.8,"#7d2742"),i.box(0,7.2,0,1.2,.3,11.2,"#e9b23c"),i.M=null;let u=Math.hypot(22,92),f=-22/u,x=-92/u;for(let p of[1,-1])e({t:"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF \u09AA\u09B2\u09CD\u09B2\u09C0",x:163.5-f*.62*p,y:6.2,z:-318-x*.62*p,w:9.6,h:1.7,r:h+(p>0?-Math.PI/2:Math.PI/2),bg:"#7d2742",fg:"#ffe08a",ctr:[152,-372]});let v=["#c5283d","#d9478a","#7b2d8b","#1f7a6b","#e08a1e","#2f5fa8","#b01e55","#0f8a5f","#e5b92f"],m=0;for(let p=12;p<96;p+=9){let d=161-22*p/95,_=-328-92*p/95,g=-x,y=f;for(let b=-2;b<=2;b++){let M=d+g*b*1.75,T=_+y*b*1.75,k=.72,S=6.4-Math.abs(b)*.12,A=S-2.3-m*7%5*.16,B=v[m++%9],it=[M-g*k,A,T-y*k],V=[M+g*k,A,T+y*k],N=[M+g*k,S,T+y*k],Z=[M-g*k,S,T-y*k];i.quad(it,V,N,Z,B),i.quad(V,it,Z,N,B);let I=j=>[j[0],j[1]===A?A+.35:j[1],j[2]];for(let j of[.03,-.03]){let q=G=>[G[0]+f*j,G[1],G[2]+x*j];j>0?i.quad(q(it),q(V),q(I(V)),q(I(it)),"#f2cf6a"):i.quad(q(V),q(it),q(I(it)),q(I(V)),"#f2cf6a")}}i.box(d,6.45,_,.06,.06,9.4,"#6b6876",{r:Math.atan2(-y,g)+Math.PI/2})}i.xf(176,0,-352,.25);for(let[p,d]of[[-3,2.2],[3,2.2],[-3,-2.2],[3,-2.2]])i.box(p,0,d,.2,3.4,.2,"#7b5b45");i.quad([-3.6,3.1,2.9],[3.6,3.1,2.9],[3.6,4.3,0],[-3.6,4.3,0],"#a9b6bd",{w:[[0,0,1,3],[7,0,1,3],[7,3,1,3],[0,3,1,3]]}),i.quad([3.6,3.1,-2.9],[-3.6,3.1,-2.9],[-3.6,4.3,0],[3.6,4.3,0],"#a9b6bd",{w:[[0,0,1,3],[7,0,1,3],[7,3,1,3],[0,3,1,3]]}),i.box(0,.5,0,4,.08,1.4,"#c5283d"),i.box(1.2,.58,0,1.4,.03,1.4,"#f2cf6a");for(let p of[-2,0,2])i.box(p,0,.8,.14,2,.14,"#7b5b45"),i.box(p,0,-.8,.14,2,.14,"#7b5b45"),i.box(p,2,0,.14,.14,1.8,"#7b5b45");i.box(-2.7,.3,0,.5,.7,.5,"#4a6d8c"),i.blob(-2.7,1.25,0,.16,.18,.15,"#8a5a3c",1,0),i.M=null}o("shah-ali"),i.prism(s.shahali,0,30,"#e8cfae",{win:2,seed:12,top:"#fbf8f0"});{let h=s.shahali,u=Oi(h),f=x=>h.map(([v,m])=>[u[0]+(v-u[0])*x,u[1]+(m-u[1])*x]);for(let x of[4.2,11,20])i.prism(f(1.015),x,x+.7,"#b5473f",{top:"#b5473f"});i.prism(f(1.01),30,31.2,"#b5473f",{top:null}),i.box(42,30,22,9,4,8,"#dcd3c0",{r:.23,win:1}),i.box(52,30,40,6,3,6,"#dcd3c0",{r:.23}),e({t:"\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE",e:"Shah Ali Plaza",x:27.7,y:27,z:16.1,w:19,h:4.4,r:Math.atan2(6.5,21)+Math.PI,bg:"#7d2027",fg:"#ffe9b8",ctr:[42,28]}),e({t:"\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE",x:22.6,y:24.5,z:40.4,w:26,h:4.6,r:Math.atan2(-40.5,10),bg:"#7d2027",fg:"#ffe9b8",ctr:[42,28]}),e({t:"\u09B6\u09AA\u09BF\u0982 \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0",x:22.4,y:13.6,z:40.5,w:30,h:2.6,r:Math.atan2(-40.5,10),bg:"#1f5f8a",fg:"#ffffff",ctr:[42,28]})}o("fire-service"),i.prism(s.fire,0,17,"#e9d9c3",{win:1,seed:40,top:"#fbf8f0"}),i.box(-186,0,14.5,26,6,7,"#e9e2d3",{r:.21});for(let h=-2;h<=2;h++){let u=-186+Math.cos(.21)*h*5+Math.sin(.21)*3.6,f=14.5-Math.sin(.21)*h*5+Math.cos(.21)*3.6;i.box(u,0,f,4,4.4,.2,h===0||h===1?"#4a4452":"#c4362f",{r:.21})}i.box(-207,0,-30,5,24,5,"#d9c9ae",{win:1,seed:9}),i.box(-207,24,-30,6.2,.8,6.2,"#c4362f");for(let h=3;h<24;h+=3.4)i.box(-203.9,h,-30,1.2,.2,4,"#c4362f");e({t:"\u09AB\u09BE\u09AF\u09BC\u09BE\u09B0 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8 \u0993 \u09B8\u09BF\u09AD\u09BF\u09B2 \u09A1\u09BF\u09AB\u09C7\u09A8\u09CD\u09B8",x:-185.2,y:5.35,z:18.1,w:22,h:1.7,r:.21,bg:"#c4362f",fg:"#fff8dc",ctr:[-184,-28]});for(let[h,u,f]of[[-229,0,1.4],[-196,-28,.2]]){i.xf(h,.15,u,f),i.box(2.7,.5,0,1.7,2,2.2,"#d8362e"),i.box(3.4,1.3,0,.5,.8,2,"#9fb6c4"),i.box(-.9,.5,0,5.2,2,2.2,"#d8362e"),i.box(-.9,1.1,0,5.24,.22,2.24,"#fff8dc"),i.box(-.3,2.6,.3,6,.22,.8,"#d9d9d2"),i.box(2.8,2.5,0,.5,.25,1.2,"#3f6fc0");for(let x of[2.6,-2])for(let v of[1,-1])i.cyl(x,.5,v*1-.14,.5,.5,.28,10,"#2b2a33",{axis:"z",capCol:"#8d8c94"});i.M=null}{let h=o("furniture"),u=[[84,201],[90,215],[142,329]],f=m=>{let p=u[0],d=u[1],_=Math.hypot(6,14);m>_&&(m-=_,p=u[1],d=u[2],_=Math.hypot(52,114));let g=m/_,y=(d[0]-p[0])/_,b=(d[1]-p[1])/_;return[p[0]+(d[0]-p[0])*g+b*7.7,p[1]+(d[1]-p[1])*g-y*7.7,Math.atan2(-b,y)]},x=["#9c6238","#7a4a2b","#b98350","#6d3f2c"],v=["#c44a4f","#3f7f8f","#d9a441","#6b5b95"];for(let m=0;m<17;m++){let[p,d,_]=f(8+m*7);i.xf(p,.15,d,_);let g=x[m%4],y=v[m*3%4];switch(m%5){case 0:i.box(0,.1,0,2.6,.5,1.1,y),i.box(0,.1,.5,2.6,1.15,.3,y),i.box(1.35,.1,0,.3,.8,1.2,y),i.box(-1.35,.1,0,.3,.8,1.2,y);break;case 1:i.box(0,0,0,2.2,.5,1.9,g,{top:"#f4ead0"}),i.box(-1.1,0,0,.14,1.6,2,g),i.box(1.1,0,0,.14,.8,2,g),i.box(-.75,.5,.45,.5,.18,.7,"#fffdf4"),i.box(-.75,.5,-.45,.5,.18,.7,"#fffdf4");break;case 2:i.box(0,0,.2,1.8,2.5,.7,g),i.box(-.44,.2,-.17,.8,2.1,.06,"#d9b68c"),i.box(.44,.2,-.17,.8,2.1,.06,"#d9b68c");break;case 3:for(let b=0;b<4;b++)i.box(b*.5-.8,0,b*.12,1,2.3,.09,x[b],{r:.15});break;default:i.box(0,.75,0,2,.1,1.1,g);for(let[b,M]of[[.8,.4],[.8,-.4],[-.8,.4],[-.8,-.4]])i.box(b,0,M,.1,.75,.1,g);for(let b of[1,-1])for(let M of[-.5,.5])i.box(M,.3,b*.95,.45,.1,.45,g),i.box(M,.3,b*1.17,.45,.8,.07,g)}i.M=null}}o("abu-taleb"),i.prism(s.abutaleb,0,15.6,"#f1d9a4",{win:1,seed:21,top:"#fbf8f0"}),i.prism(s.abutaleb2,0,12.4,"#e7c98f",{win:1,seed:22,top:"#fbf8f0"}),na(i,58,-298,11),e({t:"\u09B6\u09B9\u09C0\u09A6 \u0986\u09AC\u09C1 \u09A4\u09BE\u09B2\u09C7\u09AC \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC",x:68,y:11.6,z:-310.4,w:24,h:2.4,r:.252,bg:"#fff8dc",fg:"#7d2027",ctr:[62,-323]}),o("bmis"),i.court(s.bmis,.5,9.3,"#cfe0d2",{win:1,seed:25,top:"#fbf8f0"}),i.blob(-6,2.6,270,1.8,1.6,1.8,"#86b06c",2,1),i.box(-6,0,270,.3,1.6,.3,"#7b6152"),i.blob(3,2.4,273,1.5,1.4,1.5,"#9cc07a",4,1),i.box(3,0,273,.3,1.4,.3,"#7b6152"),na(i,26,262,10),e({t:"\u09AC\u09CD\u09AF\u09BE\u09AA\u099F\u09BF\u09B8\u09CD\u099F \u09AE\u09BF\u09B6\u09A8 \u0987\u09A8\u09CD\u099F\u09BF\u0997\u09CD\u09B0\u09C7\u099F\u09C7\u09A1 \u09B8\u09CD\u0995\u09C1\u09B2",x:2.6,y:7.6,z:284.9,w:24,h:2,r:.39,bg:"#2f5f8a",fg:"#ffffff",ctr:[-2,272]}),i.at(-149,190),i.prism(s.church,0,7.5,"#f3ece0",{win:1,seed:30,top:"#d9d2c2"}),i.xf(-151,7.5,181,.27),i.quad([-20,0,7],[20,0,7],[20,5,0],[-20,5,0],"#b5594a"),i.quad([20,0,-7],[-20,0,-7],[-20,5,0],[20,5,0],"#b5594a"),i.tri([20,0,7],[20,0,-7],[20,5,0],"#f3ece0"),i.tri([-20,0,-7],[-20,0,7],[-20,5,0],"#f3ece0"),i.M=null,i.box(-131,0,178,4.4,15,4.4,"#f3ece0",{r:.27}),i.box(-131,15,178,4.8,4,4.8,"#b5594a",{r:.27,tx:.02,tz:.02}),i.box(-131,18.6,178,.3,3,.3,"#6b6876"),i.box(-131,20.2,178,1.7,.3,.3,"#6b6876",{r:.27}),o("radda"),i.prism([[101,-74],[101,-52],[125,-48.5],[125.5,-58],[122.5,-78]],0,12.4,"#dbe8ea",{win:1,seed:50,top:"#fbf8f0"}),i.box(113,12.4,-64,7,3,6,"#dbe8ea"),i.box(113,0,-48.2,7,3.6,3,"#f7f5ee");for(let h of[0])i.box(120.2,9.2,-48.9,3.6,1.1,.3,"#1f8a55",{r:-.14}),i.box(120.2,7.95,-48.9,1.1,3.6,.3,"#1f8a55",{r:-.14});e({t:"\u09B0\u09BE\u09A1\u09CD\u09A1\u09BE \u098F\u09AE\u09B8\u09BF\u098F\u0987\u099A-\u098F\u09AB\u09AA\u09BF \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0",x:109.5,y:8.8,z:-50.4,w:14,h:2.2,r:-.144,bg:"#ffffff",fg:"#17614a",ctr:[113,-64]}),o("swimming");for(let h of["stand1","stand2"])if(s[h]){let u=s[h];i.prism(u,0,6.2,"#dfe6e6",{top:"#c9d6d8"});let f=[-323,-4];for(let x=1;x<4;x++)i.prism(u.map(([v,m])=>{let p=v-f[0],d=m-f[1],_=Math.hypot(p,d);return[v-p/_*-x*0,m]}).map(([v,m])=>[v,m]),6.2,6.21,"#c9d6d8",{top:null})}i.flat(r.swim,.22,"#e6ded0"),t.areas.filter(h=>h[0]==="pool").forEach(([,h],u)=>{let f=Oi(h);if(!(Math.hypot(f[0]+323,f[1])>70)&&(i.flat(h,.34,"#8fd0dc",[0,0,1,4]),i.ribbon([...h,h[0]],1.2,.4,"#f7f5ec"),f[2]>900)){let[x,v,m,p]=h;for(let d=1;d<8;d++){let _=d/8,g=(M,T)=>[M[0]+(T[0]-M[0])*_,M[1]+(T[1]-M[1])*_],y=g(x,v),b=g(p,m);i.ribbon([y,b],.28,.42,d%2?"#d8574e":"#f7f5ec")}}}),i.box(-303,0,8,2.4,10,2.4,"#f8f4e8",{r:.5});for(let h of[3,5,7.5,10])i.box(-306,h,9.6,6,.25,2,"#4b7ba6",{r:.5});e({t:"\u09B8\u09C8\u09AF\u09BC\u09A6 \u09A8\u099C\u09B0\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE \u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u09B8\u09C1\u0987\u09AE\u09BF\u0982 \u0995\u09AE\u09AA\u09CD\u09B2\u09C7\u0995\u09CD\u09B8",x:-305,y:4.2,z:37.6,w:26,h:2.4,r:-.05,bg:"#1f5f8a",fg:"#ffffff",ctr:[-323,-3]}),o("indoor");{let[h,u,f,x]=s.indoor;i.prism(s.indoor,0,11,"#f8f1e0",{win:0,top:"#fbf8f0"});let v=10,m=(d,_,g)=>[d[0]+(_[0]-d[0])*g,d[1]+(_[1]-d[1])*g],p=d=>11+9.5*Math.sin(Math.PI*d)**.8;for(let d=0;d<v;d++){let _=d/v,g=(d+1)/v,y=m(h,u,_),b=m(h,u,g),M=m(x,f,g),T=m(x,f,_);i.quad([T[0],p(_),T[1]],[M[0],p(g),M[1]],[b[0],p(g),b[1]],[y[0],p(_),y[1]],d%2?"#7fa7b5":"#92b7c2",{id:.2+d*.055,w:[[0,_*70,1,3],[0,g*70,1,3],[80,g*70,1,3],[80,_*70,1,3]]}),i.quad([T[0],11,T[1]],[M[0],11,M[1]],[M[0],p(g),M[1]],[T[0],p(_),T[1]],"#f3ece0",{id:.77}),i.quad([b[0],11,b[1]],[y[0],11,y[1]],[y[0],p(_),y[1]],[b[0],p(g),b[1]],"#f3ece0",{id:.78})}for(let[d,_]of[[x,f],[h,u]])for(let g=0;g<=8;g++){let y=m(d,_,g/8);i.box(y[0],0,y[1],1.3,11.6,1.3,"#b5594a",{r:.23})}i.box(-219,0,-474,22,5,9,"#efe8d8",{r:.23,win:2}),e({t:"\u09B6\u09B9\u09C0\u09A6 \u09B8\u09CB\u09B9\u09B0\u09BE\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A6\u09C0 \u0987\u09A8\u09A1\u09CB\u09B0 \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE",x:-217.6,y:9,z:-479.2,w:34,h:2.8,r:.228,bg:"#17614a",fg:"#fff8dc",ctr:[-228,-519]})}o("adarsha"),i.prism([[177,39],[176,18],[251.5,15],[252,29.5],[190,32],[190.5,38]],0,13.3,"#f8dcc6",{win:1,seed:33,top:"#fdfbf5"}),i.prism([[202.5,112],[232.5,113],[232,123],[202.5,122]],0,7.1,"#e9efd2",{win:1,seed:34,top:"#fdfbf5"});for(let h of[3.4,6.5,9.6])i.box(221,h,31.2,60,.22,1.5,"#fffdf4",{r:.024});for(let h=0;h<13;h++)i.box(191.6+h*4.9,0,32.7-h*.118,.3,9.8,.3,"#fffdf4");na(i,220,42,12),i.disc(221,.3,42,2.4,16,"#f8dcc6");for(let h=0;h<5;h++)for(let u=0;u<9;u++){let f=208+u*2.6,x=50+h*2.2;i.cyl(f,.2,x,.3,.26,.8,7,"#33405f",{cap:!1}),i.cyl(f,1,x,.3,.17,.75,7,"#ffffff"),i.blob(f,1.95,x,.22,.22,.22,h%2?"#8a5a3c":"#26202a",0,1)}for(let h of[70,102]){for(let u of[217.5,224.5])i.box(u,.2,h,.16,2.4,.16,"#ffffff");i.box(221,2.5,h,7.2,.16,.16,"#ffffff")}e({t:"\u0986\u09A6\u09B0\u09CD\u09B6 \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC",e:"Adarsha High School",x:222,y:11.9,z:31,w:22,h:2.5,r:.035,bg:"#1c7a5c",fg:"#fff8dc",ctr:[215,62]}),e({t:"\u0986\u09A6\u09B0\u09CD\u09B6 \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC",x:214,y:5.6,z:3,w:11,h:1.7,r:Math.PI,bg:"#1c7a5c",fg:"#fff8dc",ctr:[215,62]})}var dx=[-640,-570,500,500],ia='"Hind Siliguri",sans-serif';var px=(i,t,e,n)=>{let s=n[0]-e[0],r=n[1]-e[1],o=s*s+r*r,a=o?Math.max(0,Math.min(1,((i-e[0])*s+(t-e[1])*r)/o)):0;return[Math.hypot(i-e[0]-a*s,t-e[1]-a*r),a]};function On(i,t,e,n={}){let s=new Ni(i,An({defs:{INST:1,...n.defs||{}}}),t),r=new Float32Array(t*3).fill(1),o=new Float32Array(t),a=new Float32Array(t);for(let c=0;c<t;c++)o[c]=Math.random();if(i.setAttribute("iCol",new ei(r,3)),i.setAttribute("iPh",new ei(o,1)),n.defs&&n.defs.SWING){let c=new ei(a,1);c.setUsage(as),i.setAttribute("iMv",c)}return s.frustumCulled=!1,s.receiveShadow=!0,s.castShadow=!!n.cast,n.cast&&(s.customDepthMaterial=Gc({defs:{INST:1,...n.defs||{}}})),n.dyn&&s.instanceMatrix.setUsage(as),e.add(s),s}var nl=[];function sa(i,t,e,n){let s=t.build(1),r=new Ni(s,i.material,i.count);for(let o of["iCol","iPh","iMv"])i.geometry.attributes[o]&&s.setAttribute(o,i.geometry.attributes[o]);return r.instanceMatrix=i.instanceMatrix,r.frustumCulled=!1,r.receiveShadow=i.receiveShadow,r.castShadow=i.castShadow,r.customDepthMaterial=i.customDepthMaterial,r.visible=!1,i.parent.add(r),nl.push([i,r,e,n]),r}var bu=new Se,Mu=new En,mx=new z(0,1,0),gx=new z,xx=new z,sn=(i,t,e,n,s,r,o=1,a)=>{Mu.setFromAxisAngle(mx,r),bu.compose(gx.set(e,n,s),Mu,xx.set(o,a||o,o)),i.setMatrixAt(t,bu)};function Su(i,t,e){let n=Or(1010),s=us(t.nodes),r=t.names,o={nodes:s,names:r,anim:[]},a={flood:[],lamp:[]},c=o.edges=t.edges.map(w=>({a:w[0],b:w[1],ty:w[2],w:w[3],ow:w[4],n:w[5],jn:w[6],big:w[7],P:[w[0],...w.slice(8),w[1]].map(O=>s[O])})),l=new Xt,[h,u,f,x]=dx,v=27,m=(w,O,H)=>l.quad([w[0],-v,w[1]],[O[0],-v,O[1]],[O[0],0,O[1]],[w[0],0,w[1]],"#f0dfbd",{w:[[0,-v,1,7],[H,-v,1,7],[H,0,1,7],[0,0,1,7]]});m([h,x],[f,x],f-h),m([f,x],[f,u],x-u),m([f,u],[h,u],f-h),m([h,u],[h,x],x-u),l.quad([h,0,x],[f,0,x],[f,0,u],[h,0,u],"#fbf8ea",{id:.01});for(let[w,O,H]of[[h,t.l5[0],-1],[f,t.l5[1],1]])for(let X of[-8,8]){let $=(ut,F,ft)=>{let R=[];for(let W=0;W<24;W++){let ct=W/24*6.2832;R.push([w+H*F,-15+Math.cos(ct)*ut,O+X+Math.sin(ct)*ut])}for(let W=1;W<23;W++)H>0?l.tri(R[0],R[W],R[W+1],ft,{id:ut/10}):l.tri(R[0],R[W+1],R[W],ft,{id:ut/10})};$(4.4,.15,"#cfcabd"),$(3.6,.3,"#5a5563"),$(1.2,.4,"#8a8593")}let p=new oe(l.build(),An({defs:{WIN:1}}));p.receiveShadow=!0,p.renderOrder=-10,i.add(p);let d=new Xt,_=.15,g=o.areas=t.areas.map(w=>[w[0],us(w[1])]);t.areas=g,t.ar=Object.fromEntries(Object.entries(t.ar).map(([w,O])=>[w,us(O)])),t.sp=Object.fromEntries(Object.entries(t.sp).map(([w,O])=>[w,us(O)])),t.metro=us(t.metro);let y={park:"#d6e6b4",play:"#efe9c0",pitch:"#cbe0a4",grave:"#dbe6be",yard:"#f7ecd2",water:"#a9dbe6",tank:"#ebe7dc"};for(let[w,O]of g)y[w]&&d.flat(O,_,y[w]);d.flat(t.ar.stadium.map(([w,O])=>[-513+(w+513)*1.12,3+(O-3)*1.12]),_,"#f6eed9"),d.flat(t.ar.swim,_,"#f3ecda"),d.flat([[-238,24],[-150,6],[-168,-78],[-250,-62]],_,"#f6eed9");let b=w=>w[0]>h+.5&&w[0]<f-.5&&w[1]>u+.5&&w[1]<x-.5,M=w=>[Math.max(h,Math.min(f,w[0])),Math.max(u,Math.min(x,w[1]))],T=(w,O,H,X)=>{let $=dn(w,O/2).map(M),ut=dn(w,-O/2).map(M);for(let F=0;F<w.length-1;F++)d.quad([$[F][0],_,$[F][1]],[ut[F][0],_,ut[F][1]],[ut[F+1][0],_,ut[F+1][1]],[$[F+1][0],_,$[F+1][1]],H,{n:[0,1,0],id:X})},k=(w,O,H,X)=>{let $=[];for(let ut=0;ut<12;ut++)$.push(M([w[0]+Math.cos(ut/12*6.2832)*O,w[1]+Math.sin(ut/12*6.2832)*O]));d.flat($,_,H,null,X)},S=w=>w.ty===0||w.ty===2||w.ty===1,A=w=>w.ty===0?7:5;for(let w of c)if(S(w)){T(w.P,w.w+A(w),"#fbf2dc",.2);for(let O of w.P)k(O,(w.w+A(w))/2,"#fbf2dc",.2)}for(let w of c){let O=S(w)?"#eee3d8":"#f6ecdf",H=.42;if(T(w.P,w.w,O,H),!S(w))for(let X of w.P)k(X,w.w/2,O,H)}for(let w of c)if(S(w)){T(w.P,w.w,"#eee3d8",.42);for(let O of w.P)b(O)&&k(O,w.w/2,"#eee3d8",.42)}k([-4,-16],22,"#eee3d8",.42);let B=(w,O,H,X,$,ut="#ffffff")=>{let F=dn(w,O),ft=X;for(let R=0;R<F.length-1;R++){let[W,ct]=F[R],[K,ot]=F[R+1],_t=Math.hypot(K-W,ot-ct);if(_t<.1)continue;let yt=(K-W)/_t,pt=(ot-ct)/_t;for(;ft<_t;){let tt=Math.min(ft+H,_t),U=[W+yt*ft,ct+pt*ft],lt=[W+yt*tt,ct+pt*tt];b(U)&&b(lt)&&d.quad([U[0]+pt*$,_,U[1]-yt*$],[U[0]-pt*$,_,U[1]+yt*$],[lt[0]-pt*$,_,lt[1]+yt*$],[lt[0]+pt*$,_,lt[1]-yt*$],ut,{n:[0,1,0],id:.43}),ft+=H+X}ft-=_t}};for(let w of c)if(!w.jn&&w.ty<=2){if(w.P.reduce((X,$,ut)=>ut?X+Math.hypot($[0]-w.P[ut-1][0],$[1]-w.P[ut-1][1]):0,0)<14)continue;let H=w.ow?Math.max(1,Math.round(w.w/3.4)):2;for(let X=1;X<H;X++)B(w.P,w.w/2-w.w*X/H,3,5,.12)}for(let w of c)if(w.ty===0&&!w.jn)for(let O of[0,1]){let H=O?w.P.slice().reverse():w.P;if(Math.hypot(H[0][0]+4,H[0][1]+16)>24)continue;let X=17,$=0;for(;$<H.length-1;){let W=Math.hypot(H[$+1][0]-H[$][0],H[$+1][1]-H[$][1]);if(X<W)break;X-=W,$++}if($>=H.length-1)continue;let ut=Math.hypot(H[$+1][0]-H[$][0],H[$+1][1]-H[$][1]),F=(H[$+1][0]-H[$][0])/ut,ft=(H[$+1][1]-H[$][1])/ut,R=[H[$][0]+F*X,H[$][1]+ft*X];for(let W=-w.w/2+.6;W<w.w/2-.3;W+=1.15){let ct=[R[0]-ft*W,R[1]+F*W],K=.3,ot=1.7;d.quad([ct[0]-F*ot-ft*K,_,ct[1]-ft*ot+F*K],[ct[0]+F*ot-ft*K,_,ct[1]+ft*ot+F*K],[ct[0]+F*ot+ft*K,_,ct[1]+ft*ot-F*K],[ct[0]-F*ot+ft*K,_,ct[1]-ft*ot-F*K],"#ffffff",{n:[0,1,0],id:.43})}}let it=An({double:!0});it.depthWrite=!1;let V=new oe(d.build(),it);V.receiveShadow=!0,V.renderOrder=-9,i.add(V);let N=new Xt,Z=["#ffffff","#fbf5e2","#f8f0c8","#f8dcc6","#e9efd2","#dcebee","#fdfaf0","#f4c8ad","#fffdf6","#f3ead8","#fbeecb","#e6eef0"],I=["#ffffff","#fdfbf5","#fffefa","#f8f5ec","#ffffff"],j=["#dfe8ea","#f0c9b2","#d3e0e4","#f3e2c4"],q=t.shop||[],G=(w,O,H)=>q.some(X=>Math.abs(X[0]-w)<H&&Math.abs(X[1]-O)<H),st=[],dt=[],bt=[],Q=o.walls=[],gt=c.filter(S),Pt=c.filter(w=>S(w)||/বেনারসি|ফলপট্টি|এভিনিউ|মেইন/.test((r[w.n]||[""])[0])),Ot=(w,O,H,X)=>{let $=[1e9];for(let ut of H)for(let F=0;F<ut.P.length-1;F++){let ft=ut.P[F],R=ut.P[F+1];if(Math.min(ft[0],R[0])-X>w||Math.max(ft[0],R[0])+X<w||Math.min(ft[1],R[1])-X>O||Math.max(ft[1],R[1])+X<O)continue;let[W,ct]=px(w,O,ft,R);W-ut.w/2<$[0]&&($=[W-ut.w/2,ut,ft[0]+(R[0]-ft[0])*ct,ft[1]+(R[1]-ft[1])*ct])}return $};o.near=Ot,o.blds=[];let zt=[],qt=w=>zt.push([Math.min(...w.map(O=>O[0])),Math.max(...w.map(O=>O[0])),Math.min(...w.map(O=>O[1])),Math.max(...w.map(O=>O[1])),w]);for(let w in t.sp)/stand/.test(w)||qt(t.sp[w]);qt([[177,39],[176,18],[251.5,15],[252,29.5],[190,32],[190.5,38]]);let Jt=o.inB=(w,O)=>{for(let[H,X,$,ut,F]of zt){if(w<H||w>X||O<$||O>ut)continue;let ft=!1;for(let R=0,W=F.length-1;R<F.length;W=R++)F[R][1]>O!=F[W][1]>O&&w<(F[W][0]-F[R][0])*(O-F[R][1])/(F[W][1]-F[R][1])+F[R][0]&&(ft=!ft);if(ft)return!0}return!1};for(let w of t.b){let O=us(w.slice(2)),[H,X,$]=Oi(O),ut=w[0],F=ut*3.1+($<38?.1:.9),ft=n()*90;if(Math.hypot(H+4,X+16)<20||$<36||Math.abs(H-212)<9&&Math.abs(X-25)<7||Math.abs(H-217)<4&&Math.abs(X-117.5)<4||ut===1&&$<52)continue;N.at(H,X),qt(O),o.blds.push([H,X,Math.sqrt($)*.7,F]);let R=Ot(H,X,Pt,34),W=G(H,X,Math.sqrt($)*.75+7),ct=R[0]<24||W;if(ut===1&&$<60)N.prism(O,0,2.7,j[ft*7%4|0],{win:3,seed:ft,top:j[ft*3%4|0]});else{let K=w[1]?"#e6ecd9":Z[ft*13%12|0];if(N.bevel(O,0,F,K,{win:ct?2:1,seed:ft,top:I[ft*5%5|0],b:Math.min(.45,.2+F*.012),par:F>6?.9:0}),$>95&&n()<.5){let ot=2.8+n()*1.2,_t=O[0],yt=O[1],pt=Math.atan2(-(yt[1]-_t[1]),yt[0]-_t[0]);N.box(H,F,X,ot+1,2.3,ot,n()<.3?["#dcebee","#f8dcc6","#f8f0c8"][n()*3|0]:K,{r:pt}),n()<.55&&st.push([H+Math.cos(pt)*4,F,X-Math.sin(pt)*4,1])}if(w[1]){N.blob(H,F+1.2,X,2.6,2.6,2.6,"#8fb8a4",0,2),N.box(H,F+3.4,X,.16,1.5,.16,"#c9a23f");let ot=O[0];N.cyl(H+(ot[0]-H)*.8,F,X+(ot[1]-X)*.8,.8,.65,9,8,"#e6ecd9"),N.blob(H+(ot[0]-H)*.8,F+9.4,X+(ot[1]-X)*.8,.95,1.2,.95,"#8fb8a4",0,1)}}if(ct){let K=W&&R[0]>24?Ot(H,X,c,40):R,ot=null;if(K[1])for(let _t=0;_t<O.length;_t++){let yt=O[_t],pt=O[(_t+1)%O.length],tt=Math.hypot(pt[0]-yt[0],pt[1]-yt[1]);if(tt<4)continue;let U=(yt[0]+pt[0])/2,lt=(yt[1]+pt[1])/2,xt=Ot(U,lt,[K[1]],40),At=-(pt[1]-yt[1])/tt,Ct=(pt[0]-yt[0])/tt;(U-H)*At+(lt-X)*Ct<0&&(At=-At,Ct=-Ct),((xt[2]-U)*At+(xt[3]-lt)*Ct)/(Math.hypot(xt[2]-U,xt[3]-lt)||1)>.75&&(!ot||xt[0]<ot.d)&&(ot={d:xt[0],mx:U,mz:lt,nx:At,nz:Ct,l:tt,h:F,cx:H,cz:X,e:K[1],tx:(pt[0]-yt[0])/tt,tz:(pt[1]-yt[1])/tt})}ot&&ot.d<22&&(ot.main=R[0]<24,Q.push(ot))}}{let w=t.sp.shahali,[O,H]=Oi(w);for(let X=0;X<w.length;X++){let $=w[X],ut=w[(X+1)%w.length],F=Math.hypot(ut[0]-$[0],ut[1]-$[1]);if(F<7)continue;let ft=($[0]+ut[0])/2,R=($[1]+ut[1])/2,W=(ut[0]-$[0])/F,ct=(ut[1]-$[1])/F,K=-ct,ot=W;if(Jt(ft+K,R+ot)&&(K=-K,ot=-ot),Jt(ft+K*2,R+ot*2))continue;let _t=Ot(ft,R,gt,60);_t[1]&&Q.push({d:_t[0],mx:ft,mz:R,nx:K,nz:ot,l:F,h:8,cx:42,cz:28,e:_t[1],tx:W,tz:ct,main:1,y0:3.2})}}let kt={gen:["\u099A\u09BE","\u09AB\u09BE\u09B0\u09CD\u09AE\u09C7\u09B8\u09BF","\u09AE\u09BF\u09B7\u09CD\u099F\u09BF","\u09AE\u09CB\u09AC\u09BE\u0987\u09B2","\u09AC\u09BF\u09B0\u09BF\u09AF\u09BC\u09BE\u09A8\u09BF","\u099C\u09C1\u09A4\u09BE","\u09AC\u0987\u0998\u09B0","\u09B8\u09C7\u09B2\u09C1\u09A8","\u09AB\u09C1\u099A\u0995\u09BE","\u0995\u09A8\u09AB\u09C7\u0995\u09B6\u09A8\u09BE\u09B0\u09BF","\u099F\u09C7\u0987\u09B2\u09BE\u09B0\u09CD\u09B8","\u099A\u09B6\u09AE\u09BE","\u0995\u09BE\u09AC\u09BE\u09AC","\u09AB\u099F\u09CB\u0995\u09AA\u09BF","\u09B9\u09CB\u099F\u09C7\u09B2","\u0998\u09A1\u09BC\u09BF","\u09AC\u09CD\u09AF\u09BE\u0982\u0995","\u0995\u09CB\u099A\u09BF\u0982","\u09A1\u09C7\u09A8\u09CD\u099F\u09BE\u09B2","\u0995\u09AE\u09CD\u09AA\u09BF\u0989\u099F\u09BE\u09B0"],sari:["\u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF","\u099C\u09BE\u09AE\u09A6\u09BE\u09A8\u09BF","\u0995\u09BE\u09A4\u09BE\u09A8","\u09B6\u09BE\u09A1\u09BC\u09BF \u0998\u09B0","\u09AC\u09BF\u09AF\u09BC\u09C7\u09B0 \u09AC\u09BE\u099C\u09BE\u09B0","\u09B8\u09BF\u09B2\u09CD\u0995"],fur:["\u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0","\u09B8\u09CB\u09AB\u09BE","\u09A6\u09B0\u099C\u09BE","\u0996\u09BE\u099F","\u0986\u09B2\u09AE\u09BE\u09B0\u09BF","\u09A1\u09CB\u09B0"],fruit:["\u09AB\u09B2\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","\u0986\u09AE","\u0995\u09BE\u0981\u099A\u09BE\u09AC\u09BE\u099C\u09BE\u09B0"]};o.shops=[];let le=[["#d8433a","#ffffff"],["#1c7a5c","#fff3c4"],["#2a6f9e","#ffffff"],["#f6cb4f","#7d2027"],["#8c2f4c","#ffe9ad"],["#fffdf4","#c4362f"],["#ef8a45","#ffffff"],["#2f3b68","#ffe2b0"],["#fffdf4","#1c7a5c"]],J=["#e2574c","#f2c54b","#5aa7a0","#7fb3cf","#f29a72","#9cc27a"],Rt=w=>bt.push(w),It=w=>Math.atan2(w.nx,w.nz);for(let w of q){let O=null,H=27;for(let X of Q){let $=Math.max(-X.l/2,Math.min(X.l/2,(w[0]-X.mx)*X.tx+(w[1]-X.mz)*X.tz)),ut=Math.hypot(w[0]-X.mx-X.tx*$,w[1]-X.mz-X.tz*$)+(X.q?X.q.length*.7:0),F=Math.max(1,Math.floor(X.l/4.4))*Math.max(1,Math.min(4,Math.floor((X.h-1.5)/3.1)));ut<H&&(!X.q||X.q.length<F)&&(H=ut,O=X,O.u0=$)}O?(O.q=O.q||[]).push(w):o.lost=(o.lost||0)+1}Q.forEach((w,O)=>{let H=It(w);if(w.q){let X=Math.max(1,Math.floor(w.l/4.4)),$=Math.min(X,w.q.length),ut=Math.min(8.4,w.l/$*.9);w.q.sort((F,ft)=>(F[0]-ft[0])*w.tx+(F[1]-ft[1])*w.tz).forEach((F,ft)=>{let R=Math.floor(ft/X),W=Math.min(X,w.q.length-R*X),ct=(ft%X+.5)/W*w.l-w.l/2,K=w.mx+w.tx*ct,ot=w.mz+w.tz*ct,_t=(w.y0||3.62)+R*3.1,yt=Math.min(8.4,w.l/W*.9);Rt({t:F[3]||F[4],e:F[3]&&F[4]&&yt>5?F[4]:"",x:K,y:_t,z:ot,w:yt,h:yt>5?1.5:1.2,r:H,c:le[(F[0]*7+F[1]*13+9e4)%9],ctr:[w.cx,w.cz],k:1}),o.shops.push({kind:"s",x:K+w.nx*.4,z:ot+w.nz*.4,y:_t,q:F,h:Math.atan2(-w.nz,w.nx),r:yt*.5,nx:w.nx,nz:w.nz})})}else if(w.main&&w.l>4.5&&(n()<.62||w.y0)){let X=(r[w.e.n]||[""])[0],$=/বেনারসি/.test(X)||w.mz<-330&&w.mx>20&&w.mx<220?"sari":w.mz>150&&Math.abs(w.mx-95)<90&&w.e.ty===0?"fur":/ফলপট্টি/.test(X)?"fruit":"gen",ut=kt[$],F=(O*7+(n()*3|0))%ut.length;Rt({t:ut[F],x:w.mx,y:w.y0||3.62,z:w.mz,w:Math.min(w.l*.8,7),h:1.2,r:H,c:le[F*5%9],ctr:[w.cx,w.cz],k:1})}if(w.main&&w.l>5&&n()<.5){let X=Math.min(w.l*.9,9),$=J[n()*6|0];N.at(w.cx,w.cz);let ut=(W,ct,K)=>[w.mx+w.tx*W+w.nx*ct,K,w.mz+w.tz*W+w.nz*ct],F=w.tx*w.nz-w.tz*w.nx>0?1:-1,ft=-X/2*F,R=X/2*F;N.quad(ut(ft,1.5,2.42),ut(R,1.5,2.42),ut(R,.06,2.92),ut(ft,.06,2.92),$),N.quad(ut(ft,1.5,2.2),ut(R,1.5,2.2),ut(R,1.5,2.42),ut(ft,1.5,2.42),$)}}),vu(N,t,Rt,a),o.st=yu(N,t,Rt);{let w=N.build(),O=w.index.array,H=5,X=Array.from({length:H*H+1},()=>[]),$=N.p,ut=N.ct;o.bmat=An({defs:{WIN:1}}),o.bcut=An({defs:{WIN:1,CUT:1}});let F=Gc();o.blocks=[];for(let ft=0;ft<O.length;ft+=3){let R=O[ft],W=H*H,ct=ut[R*2]>9e3?$[R*3]:ut[R*2],K=ut[R*2]>9e3?$[R*3+2]:ut[R*2+1];ut[R*2]<9e3,W=Math.min(H-1,Math.max(0,Math.floor((ct+640)/1140*H)))+H*Math.min(H-1,Math.max(0,Math.floor((K+570)/1070*H))),X[W].push(O[ft],O[ft+1],O[ft+2])}for(let ft of X){if(!ft.length)continue;let R=new Tn;for(let ot in w.attributes)R.setAttribute(ot,w.attributes[ot]);R.setIndex(new Oe(new Uint32Array(ft),1));let W=new Gn,ct=new z;for(let ot of ft)W.expandByPoint(ct.set($[ot*3],$[ot*3+1],$[ot*3+2]));W.min.y=0,W.max.y*=1.12,R.boundingBox=W,R.boundingSphere=W.getBoundingSphere(new mi);let K=new oe(R,o.bmat);K.castShadow=K.receiveShadow=!0,K.customDepthMaterial=F,K.userData.c=W.getCenter(new z),i.add(K),o.blocks.push(K)}}o.tris=N.x.length/3;{let w=document.createElement("canvas"),O=4096,H=e?2048:3072,X=e?42:52;w.width=H,w.height=O;let $=w.getContext("2d");$.fillStyle="#fff",$.fillRect(0,0,H,O);let ut=0,F=0,ft=0,R={},W=new Xt,ct=[];$.textAlign="center",$.textBaseline="middle",bt.sort((pt,tt)=>(pt.k||0)-(tt.k||0));for(let pt of bt){let tt=pt.bg||pt.c[0],U=pt.fg||pt.c[1],lt=pt.k?Math.max(2,Math.min(6,Math.round(pt.w/pt.h/2)*2)):Math.round(pt.w/pt.h*2)/2,xt=pt.t+tt+lt+(pt.e||""),At=R[xt];if(!At){let ve=pt.k?X:e?90:118,Ue=Math.min(H-8,Math.round(ve*lt));if(ut+Ue>H-2&&(ut=0,F+=ft+2,ft=0),ft=Math.max(ft,ve),F+ve>O-2){o.missed=(o.missed||0)+1;continue}else{$.save(),$.translate(ut,F),$.fillStyle=tt,$.fillRect(0,0,Ue,ve),$.fillStyle=U;let Ye=!!pt.e,ye=ve*(Ye?.52:.66);$.font=`700 ${ye}px ${ia}`;let Ke=$.measureText(pt.t).width,bi=Ue-ve*.3;Ke>bi&&(ye*=bi/Ke,$.font=`700 ${ye}px ${ia}`),$.fillText(pt.t,Ue/2,ve*(Ye?.38:.53)),Ye&&($.font=`600 ${ve*.22}px ${ia}`,$.fillText(pt.e,Ue/2,ve*.78,Ue-ve*.3)),$.restore(),At=R[xt]=[ut/H,1-(F+ve)/O,(ut+Ue)/H,1-F/O],ut+=Ue+2}}W.at(...pt.ctr);let Ct=Math.sin(pt.r),Ft=Math.cos(pt.r),Wt=Ft,ue=-Ct,jt=pt.w/2,Yt=pt.h/2,me=pt.x+Ct*.22,ze=pt.z+Ft*.22,$n=[[0,0,1,5],[0,0,1,5],[0,0,1,5],[0,0,1,5]];W.quad([me-Wt*jt,pt.y-Yt,ze-ue*jt],[me+Wt*jt,pt.y-Yt,ze+ue*jt],[me+Wt*jt,pt.y+Yt,ze+ue*jt],[me-Wt*jt,pt.y+Yt,ze-ue*jt],"#ffffff",{w:$n}),ct.push(At[0],At[1],At[2],At[1],At[2],At[3],At[0],At[3])}let K=new gi(w);K.anisotropy=8,K.generateMipmaps=!0;let ot=An({defs:{WIN:1}});ot.map=K;let _t=W.build();_t.setAttribute("uv",new Oe(new Float32Array(ct),2));let yt=new oe(_t,ot);yt.frustumCulled=!1,yt.receiveShadow=!0,i.add(yt),o.signs=bt.length,o.atlasY=F}{let w=document.createElement("canvas");w.width=1024,w.height=2048;let O=w.getContext("2d");O.textAlign="center",O.textBaseline="middle";let H={},X=0,$=[],ut=[],F=[],ft={},R=c.filter(_t=>_t.n>=0&&!_t.jn).map(_t=>{let yt=0;for(let pt=1;pt<_t.P.length;pt++)yt+=Math.hypot(_t.P[pt][0]-_t.P[pt-1][0],_t.P[pt][1]-_t.P[pt-1][1]);return{e:_t,L:yt}}).sort((_t,yt)=>yt.L-_t.L);for(let{e:_t,L:yt}of R){let pt=r[_t.n];if(!pt[0])continue;let tt=_t.ty<=2,U=tt?6.4:3.6;if(X>40&&H[_t.n]===void 0)continue;let lt=H[_t.n];if(lt===void 0){lt=H[_t.n]={i:X++,w:0},O.font=`600 34px ${ia}`;let ye=Math.min(1e3,O.measureText(pt[0]).width+8);lt.w=ye,O.fillStyle="#4a4560",O.fillText(pt[0],ye/2,lt.i*48+25,1e3)}let xt=U*lt.w/48;if(yt<xt*1.05)continue;let At=_t.P.length>2?_t.P[_t.P.length/2|0]:[(_t.P[0][0]+_t.P[1][0])/2,(_t.P[0][1]+_t.P[1][1])/2],Ct=_t.P[0],Ft=_t.P[1];for(let ye=0;ye<_t.P.length-1;ye++)Math.hypot(_t.P[ye+1][0]-_t.P[ye][0],_t.P[ye+1][1]-_t.P[ye][1])>Math.hypot(Ft[0]-Ct[0],Ft[1]-Ct[1])&&(Ct=_t.P[ye],Ft=_t.P[ye+1]);let Wt=(Ct[0]+Ft[0])/2,ue=(Ct[1]+Ft[1])/2;if((ft[_t.n]||[]).some(ye=>Math.hypot(ye[0]-Wt,ye[1]-ue)<190))continue;(ft[_t.n]=ft[_t.n]||[]).push([Wt,ue]);let jt=Ft[0]-Ct[0],Yt=Ft[1]-Ct[1],me=Math.hypot(jt,Yt);jt/=me,Yt/=me,(jt<0||Math.abs(jt)<.12&&Yt>0)&&(jt=-jt,Yt=-Yt);let ze=-Yt,$n=jt,ve=$.length/3;for(let[ye,Ke]of[[-1,1],[1,1],[1,-1],[-1,-1]])$.push(Wt+jt*ye*xt/2+ze*Ke*U/2,.17,ue+Yt*ye*xt/2+$n*Ke*U/2);let Ue=1-(lt.i+1)*48/2048,Ye=1-lt.i*48/2048;ut.push(0,Ue,lt.w/1024,Ue,lt.w/1024,Ye,0,Ye),F.push(ve,ve+1,ve+2,ve,ve+2,ve+3)}let W=new Tn;W.setAttribute("position",new fn($,3)),W.setAttribute("uv",new fn(ut,2)),W.setIndex(F);let ct=new gi(w);ct.anisotropy=8;let K=o.roadText=new Di({map:ct,side:Mn,...Cr}),ot=new oe(W,K);ot.renderOrder=-8,ot.frustumCulled=!1,i.add(ot)}let Kt=[...Object.values(t.sp),t.ar.swim,...g.filter(w=>w[0]==="pool"||w[0]==="water"||w[0]==="pitch").map(w=>w[1]),[[-10,-240],[-80,-240],[-80,-55],[0,-55]],[[97,-82],[130,-44]]].map(w=>[Math.min(...w.map(O=>O[0])),Math.max(...w.map(O=>O[0])),Math.min(...w.map(O=>O[1])),Math.max(...w.map(O=>O[1]))]),Dt=(w,O,H)=>{if(Math.hypot(w+513,O-3)<118)return!1;for(let X of Kt)if(w>X[0]-H&&w<X[1]+H&&O>X[2]-H&&O<X[3]+H)return!1;for(let X of o.blds)if(Math.abs(X[0]-w)<X[2]+H&&Math.abs(X[1]-O)<X[2]+H)return!1;return!0},pe=[],te=[],L=[],E=[],rt=[],St=["#a9cf86","#94c077","#c3dc92","#8fbb7c","#b8d6a0"];for(let[w,O]of g)if(/park|grave|yard|play/.test(w)){let H=O.map(F=>F[0]),X=O.map(F=>F[1]),$=Oi(O)[2],ut=Math.min(26,$/(w==="park"?42:120)|0);for(let F=0;F<ut;F++){let ft=Math.min(...H)+n()*(Math.max(...H)-Math.min(...H)),R=Math.min(...X)+n()*(Math.max(...X)-Math.min(...X)),W=!1;for(let ct=0,K=O.length-1;ct<O.length;K=ct++)O[ct][1]>R!=O[K][1]>R&&ft<(O[K][0]-O[ct][0])*(R-O[ct][1])/(O[K][1]-O[ct][1])+O[ct][0]&&(W=!W);W&&!(ft>199&&ft<243&&R>43&&R<105)&&pe.push([ft,R,.7+n()*.6])}}for(let w of c){let O=8+n()*10,H=dn(w.P,w.w/2+(S(w)?2.4:.5)),X=null;for(let $=0;$<H.length-1;$++){let[ut,F]=H[$],[ft,R]=H[$+1],W=Math.hypot(ft-ut,R-F);for(;O<W;){let ct=O/W,K=ut+(ft-ut)*ct,ot=F+(R-F)*ct;b([K-2,ot-2])&&b([K+2,ot+2])&&!w.jn&&S(w)&&(Math.hypot(K+4,ot+16)<42||(n()<.5&&Dt(K,ot,.4)&&!(ot>195&&ot<335&&K>80&&K<160)&&pe.push([K,ot,.62+n()*.4]),E.push([K,ot,Math.atan2(-(R-F),ft-ut)-Math.PI/2]))),O+=S(w)?30:60}O-=W}}for(let w=0;w<230&&!e||w<110;w++){let O=h+n()*(f-h),H=u+n()*(x-u);Dt(O,H,1.4)&&Ot(O,H,c,8)[0]>1.6&&(n()<.22?te:pe).push([O,H,.7+n()*.55])}for(let w=0;w<26;w++){let O=w/26*6.283;pe.push([-513+Math.cos(O)*131,3+Math.sin(O)*137,.75+n()*.3])}let Mt=(w,O,H,X)=>{let $=On(w,O.length,i,{defs:{INST:1,FOLD:1},cast:!0,...X});return O.forEach((ut,F)=>{sn($,F,ut[0],.1,ut[1],ut[2]!==void 0&&X&&X.rot?ut[2]:n()*6.28,X&&X.rot?1:ut[2]||1);let ft=new ee(H?H[n()*H.length|0]:"#fff");$.geometry.attributes.iCol.setXYZ(F,ft.r,ft.g,ft.b)}),$};o.trees_=Mt(gn.tree().build(1),pe,St),sa(o.trees_,zr.tree(),260,1e9),Mt(gn.palm().build(1),te,["#9cc07a","#86b06c"]),o.polesM=null,o.lampsM=Mt(gn.lamp().build(1),E,null,{rot:1,cast:!1});{let w=On(gn.tank().build(1),st.length,i,{defs:{INST:1,TANK:1}});w.visible=!0,st.forEach((O,H)=>sn(w,H,O[0],O[1],O[2],0,O[3])),o.tanks=w}{let w=xu,O={},H=o.stalls=[];for(let yt in w)O[yt]=[];let X=Object.keys(w),$=["#ef6a5a","#f6cb4f","#5aa7a0","#7fb3cf","#f29a72","#9cc27a","#e58fb0"],ut=[...E,...pe],F=(yt,pt)=>ut.some(tt=>Math.abs(tt[0]-yt)<2&&Math.abs(tt[1]-pt)<2)||H.some(tt=>Math.hypot(tt.x-yt,tt.z-pt)<3.3)||[[0,0],[1.3,0],[-1.3,0],[0,1.3],[0,-1.3]].some(tt=>Jt(yt+tt[0],pt+tt[1])),ft=t.metro,R=(yt,pt)=>pt>-236&&pt<-58&&yt>-84&&yt<4,W=(yt,pt,tt,U)=>{let lt={kind:"h",ty:yt,x:pt,z:tt,h:U,i:O[yt].length,id:H.length,n:w[yt]};return O[yt].push(lt),H.push(lt),lt},ct=0,K=["cloth","fruit","shoe","tea","cover","jhal","cloth","juice","bag","fuchka","watch","cloth","veg","kebab","toy","shoe","dab","fruit","rice","cover"];for(let yt of c)if(!(yt.jn||!S(yt)||yt.ty===1))for(let pt of yt.ow?[1]:[1,-1]){let tt=dn(yt.P,pt*(yt.w/2+(yt.ty===0?2.55:1.9))),U=3+n()*4;for(let lt=0;lt<tt.length-1;lt++){let[xt,At]=tt[lt],[Ct,Ft]=tt[lt+1],Wt=Math.hypot(Ct-xt,Ft-At);for(;U<Wt;){let ue=U/Wt,jt=xt+(Ct-xt)*ue,Yt=At+(Ft-At)*ue,me=Math.hypot(jt+4,Yt+16),ze=jt>100&&jt<190&&Yt<-290,ve=jt>60&&Yt>185&&Yt<345||me<45?0:me<230?.8:ze?.5:.28;n()<ve&&b([jt-3,Yt-3])&&b([jt+3,Yt+3])&&!R(jt,Yt)&&!F(jt,Yt)&&W(K[ct++%20],jt,Yt,Math.atan2(-(Ft-At),Ct-xt)+(pt>0?-Math.PI/2:Math.PI/2)),U+=4.4+n()*2.4}U-=Wt}}for(let[yt,pt]of[[-428,141],[30,-300],[-94,-300],[330,-372],[-300,262],[258,118],[440,-120],[-560,262],[-240,-350],[120,420],[-360,-470]]){let tt=Ot(yt,pt,c,60);if(!tt[1])continue;let U=Math.hypot(yt-tt[2],pt-tt[3])||1,lt=tt[1].w/2+(S(tt[1])?2.2:1.2),xt=tt[2]+(yt-tt[2])/U*lt,At=tt[3]+(pt-tt[3])/U*lt;F(xt,At)||W(["tea","fuchka","rice"][ct++%3],xt,At,Math.atan2(-(tt[3]-At),tt[2]-xt))}let ot=dn([[-399,121],[-382,110],[-330,77],[-292,58]],8.3);for(let yt=0;yt<9;yt++){let pt=yt*6.2,tt=0;for(;tt<2&&pt>Math.hypot(ot[tt+1][0]-ot[tt][0],ot[tt+1][1]-ot[tt][1]);)pt-=Math.hypot(ot[tt+1][0]-ot[tt][0],ot[tt+1][1]-ot[tt][1]),tt++;let U=ot[tt+1][0]-ot[tt][0],lt=ot[tt+1][1]-ot[tt][1],xt=Math.hypot(U,lt);W("book",ot[tt][0]+U/xt*pt,ot[tt][1]+lt/xt*pt,Math.atan2(-lt,U)-Math.PI/2)}o.near_=[];for(let yt in O)if(O[yt].length){let pt=O[yt],tt=(xt,At)=>On(xt.build(1),pt.length,i,{defs:{INST:1,FOLD:1},cast:At}),U=tt(el(yt),!0),lt=tt(el(yt,1),!0);o.near_.push([pt,U,lt])}let _t=new ee;o.focus=(yt,pt,tt)=>{for(let[U,lt,xt]of o.near_){let At=0,Ct=0;for(let Ft of U){let Wt=Math.hypot(Ft.x-yt,Ft.z-pt)<tt,ue=Wt?lt:xt,jt=Wt?At++:Ct++;sn(ue,jt,Ft.x,.15,Ft.z,Ft.h),_t.set($[Ft.id*5%7]),ue.geometry.attributes.iCol.setXYZ(jt,_t.r,_t.g,_t.b)}for(let[Ft,Wt]of[[lt,At],[xt,Ct]])Ft.count=Wt,Ft.instanceMatrix.needsUpdate=!0,Ft.geometry.attributes.iCol.needsUpdate=!0}},o.focus(0,0,0),o.stallM=o.near_.flatMap(yt=>[yt[1],yt[2]])}return o.lamps=E,o.flood=a.flood,o.trees=pe,o.counts={b:t.b.length,trees:pe.length+te.length,stalls:o.stalls.length,shops:o.shops.length,lost:o.lost||0,lamps:E.length},o}var wu='"Hind Siliguri",sans-serif',Eu=(i,t)=>{let e=Math.sin(t.r),n=Math.cos(t.r),s=n,r=-e,o=t.w/2,a=t.h/2,c=[0,0,1,t.dim?0:5];i.quad([t.x-s*o,t.y-a,t.z-r*o],[t.x+s*o,t.y-a,t.z+r*o],[t.x+s*o,t.y+a,t.z+r*o],[t.x-s*o,t.y+a,t.z-r*o],"#ffffff",{w:[c,c,c,c]})},Tu=(i,t,e)=>{let n=new gi(e);n.anisotropy=8;let s=An({defs:{WIN:1,ROOM:1}});s.map=n;let r=i.build();r.setAttribute("uv",new Oe(new Float32Array(t),2));let o=new oe(r,s);return o.frustumCulled=!1,o};function pn(i,t,e,n,s,r,o=700){i.font=`${o} ${r}px ${wu}`;let a=i.measureText(t).width;a>s&&(i.font=`${o} ${r*s/a}px ${wu}`),i.fillText(t,e,n)}function sr(i,t=1024,e=1024,n=90){let s=document.createElement("canvas");s.width=t,s.height=e;let r=s.getContext("2d");r.textAlign="center",r.textBaseline="middle";let o=new Xt,a=[],c={},l=0,h=0;for(let u of i){let f=Math.min(t-4,Math.round(n*u.w/u.h)),x=[u.t,u.e,u.bg,f].join(),v=c[x];if(!v){if(l+f>t-2&&(l=0,h+=n+2),h+n>e){console.warn("sign sheet full",u.t);continue}r.save(),r.beginPath(),r.rect(l,h,f,n),r.clip(),r.fillStyle=u.bg,r.fillRect(l,h,f,n),r.fillStyle=u.fg,u.draw?u.draw(r,l,h,f,n):(pn(r,u.t,l+f/2,h+n*(u.e?.38:.54),f-n*.3,n*(u.e?.5:.62)),u.e&&pn(r,u.e,l+f/2,h+n*.78,f-n*.3,n*.24,600)),r.restore(),v=c[x]=[l/t,1-(h+n)/e,(l+f)/t,1-h/e],l+=f+2}for(let m of u.both?[u.r,u.r+Math.PI]:[u.r]){let p=u.both?.06:0;Eu(o,{...u,r:m,x:u.x+Math.sin(m)*p,z:u.z+Math.cos(m)*p}),a.push(v[0],v[1],v[2],v[1],v[2],v[3],v[0],v[3])}}return Tu(o,a,s)}var Bi=class{constructor(t,e,n){let s=this.c=document.createElement("canvas");s.width=t,s.height=e,this.g=s.getContext("2d"),this.g.textBaseline="middle";let r=new Xt,o=[];for(let a of n)Eu(r,a),o.push(0,0,1,0,1,1,0,1);this.mesh=Tu(r,o,s),this.k=""}set(t,e){t!==this.k&&(this.k=t,this.g.save(),e(this.g,this.c.width,this.c.height),this.g.restore(),this.mesh.material.map.needsUpdate=!0)}};var ra=[-640,-570,500,500],_x="\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF",Pn=i=>String(i).replace(/\d/g,t=>_x[t]),Yn=i=>i[Math.random()*i.length|0],re=Math.random,yx=[[[-155,-570],"\u09AA\u09B2\u09CD\u09B2\u09AC\u09C0","Pallabi"],[[205,500],"\u09AB\u09BE\u09B0\u09CD\u09AE\u0997\u09C7\u099F","Farmgate"],[[-640,290],"\u0997\u09BE\u09AC\u09A4\u09B2\u09C0","Gabtoli"],[[500,55],"\u0995\u099A\u09C1\u0995\u09CD\u09B7\u09C7\u09A4","Kachukhet"]],oa=class{constructor(t,e,n,s){this.T=e,this.lite=s;let r=e.edges,o=this.DE=[],a=this.out={};r.forEach((I,j)=>{let q=G=>{let st=G?I.P.slice().reverse():I.P,dt=[0];for(let Q=1;Q<st.length;Q++)dt.push(dt[Q-1]+Math.hypot(st[Q][0]-st[Q-1][0],st[Q][1]-st[Q-1][1]));let bt={i:o.length,e:I,u:j,a:G?I.b:I.a,b:G?I.a:I.b,P:st,L:dt,len:dt[dt.length-1],ty:I.ty,w:I.w,ow:I.ow,n:I.n,jn:I.jn,big:I.big,v:[]};o.push(bt),(a[bt.a]=a[bt.a]||[]).push(bt)};q(!1),I.ow||q(!0)});let c=I=>Math.min(I[0]-ra[0],ra[2]-I[0],I[1]-ra[1],ra[3]-I[1])<1;this.ent=o.filter(I=>c(I.P[0])&&I.big&&I.len>6),this.exi=o.filter(I=>c(I.P[I.P.length-1])&&I.big);let l=I=>j=>{let q=j?I.P[I.P.length-1]:I.P[0],G=null,st=90;for(let dt of yx){let bt=Math.hypot(dt[0][0]-q[0],dt[0][1]-q[1]);bt<st&&I.ty===0&&(st=bt,G=dt)}return G};this.arm=(I,j)=>l(I)(j),this.entMain=this.ent.filter(I=>I.ty===0),this.exiMain=this.exi.filter(I=>I.ty===0);let h=[-4,-16];for(let I of o)if(!I.jn&&(a[I.b]||[]).some(j=>j.jn)){let j=I.P[0],q=Math.atan2(j[1]-h[1],j[0]-h[0]);I.sig=I.ty===0?Math.round((q+Math.PI)/(Math.PI/2))%4:-1}let u=s?{bus:9,car:24,micro:5,cng:17,rick:34,auto:12,truck:3,moto:14,amb:1}:{bus:16,car:42,micro:8,cng:30,rick:46,auto:14,truck:4,moto:22,amb:2};this.V=[],this.meshes={},this.S=1.14;let f=document.createElement("canvas");f.width=2048,f.height=1824,this.pc=f;let x=f.getContext("2d"),v=0,m={car:["#f4f2ea","#d9dadb","#c3392f","#51606e","#f4f2ea","#8c97a1","#2e3b57","#e9e4d2"],micro:["#f4f2ea","#cfd4d6","#e9e4d2"],cng:["#3f9f5a","#4bab62","#379052"],rick:["#e25d8a","#3f7fae","#e5b92f","#3f9f7f","#d8574e","#8a5fb0","#e07a2e"],auto:["#3f7fae","#d8574e","#e5b92f","#3f9f7f"],bus:["#c4504a","#3f7fae","#4f9a6b","#e0a43f","#7f6fae","#d9d4c4"],truck:["#e0a43f","#c4504a","#3f7fae"],moto:["#2e3b57","#c4362f","#26202a","#3f7fae"],amb:["#fbfaf5"]};for(let I in u){let j=u[I],q=this.meshes[I]=On(gn[I]().build(1),j,t,{defs:{INST:1,CLIPR:1},dyn:1});sa(q,zr[I](),330,1e9);for(let G=0;G<j;G++){let st=Yn(m[I]),dt=new ee(st);q.geometry.attributes.iCol.setXYZ(G,dt.r,dt.g,dt.b);let bt={kind:"v",k:I,m:q,i:G,col:st,id:this.V.length,vmax:ii[I][3]/3.6*(.86+re()*.24),v:0,trip:0,x:0,z:0,h:0,L:ii[I][4]*1.12,scale:ii[I][6]*this.S};bt.pax=I==="bus"?14+(re()*34|0):I==="rick"?2:I==="amb"?3:I==="truck"?2:1+(re()*ii[I][5]|0),bt.pi=v++,this.plate(x,bt),this.spawn(bt,!0),this.V.push(bt)}}this.plates(t,f);let p=this.np=s?140:300;this.P=[];let d=["person","person","woman","student"],_={person:0,woman:0,student:0},g=[];for(let I=0;I<p;I++){let j=I%9===8?"student":I%2?"woman":"person";g.push(j),_[j]++}this.pm={};let y={person:["#6f8fb8","#c96f4a","#e8e2d2","#87a95f","#4d5f86","#b7604f","#d9b14a","#f4f0e6","#74747f"],woman:["#d8607e","#7b4c98","#2f8a7c","#e07a2e","#3a3646","#c5283d","#4f7fae","#d9a441","#95b36a"],student:["#c4362f","#3f7fae","#e5b92f","#8a5fb0"]};for(let I in _)this.pm[I]=On(gn[I]().build(1),_[I],t,{defs:{INST:1,SWING:1,CLIPR:1},dyn:1}),sa(this.pm[I],zr[I](),190,900);let b={person:0,woman:0,student:0},M=this.walk=o.filter(I=>I.big&&!I.jn&&I.len>14&&I.ty!==1),T=M.map(I=>I.len*(I.ty===0?5:I.ty===2?3:I.n>=0?1.2:.6)),k=0;this.wc=T.map(I=>k+=I),this.ws=k;let S=[["\u099A\u09BE \u0996\u09C7\u09A4\u09C7 \u09AF\u09BE\u099A\u09CD\u099B\u09C7\u09A8","off for a cup of tea"],["\u0985\u09AB\u09BF\u09B8\u09C7\u09B0 \u09AA\u09A5\u09C7","on the way to the office"],["\u09AC\u09BE\u099C\u09BE\u09B0 \u0995\u09B0\u09C7 \u09AB\u09BF\u09B0\u099B\u09C7\u09A8","coming home from the bazaar"],["\u09AE\u09C7\u099F\u09CD\u09B0\u09CB \u09A7\u09B0\u09AC\u09C7\u09A8","catching the metro"],["\u09AB\u09C1\u099A\u0995\u09BE\u09B0 \u0996\u09CB\u0981\u099C\u09C7","looking for fuchka"],["\u09AC\u09A8\u09CD\u09A7\u09C1\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE","waiting for a friend"],["\u0996\u09C7\u09B2\u09BE \u09A6\u09C7\u0996\u09A4\u09C7 \u09AF\u09BE\u099A\u09CD\u099B\u09C7\u09A8","going to the match"],["\u09B6\u09BE\u09A1\u09BC\u09BF \u09A6\u09C7\u0996\u09A4\u09C7 \u098F\u09B8\u09C7\u099B\u09C7\u09A8","here to look at saris"],["\u09AB\u09CB\u09A8\u09C7 \u0995\u09A5\u09BE \u09AC\u09B2\u099B\u09C7\u09A8","on the phone"],["\u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0\u09C7\u09B0 \u09A6\u09BE\u09AE \u0995\u09B0\u099B\u09C7\u09A8","bargaining over a sofa"]];g.forEach((I,j)=>{let q=this.pm[I],G=b[I]++,st=new ee(Yn(y[I]));q.geometry.attributes.iCol.setXYZ(G,st.r,st.g,st.b);let dt={kind:"p",k:I,m:q,i:G,sp:.85+re()*.55,scale:I==="student"?1.25:1.3,act:I==="student"?["\u09B8\u09CD\u0995\u09C1\u09B2 \u09A5\u09C7\u0995\u09C7 \u09AB\u09BF\u09B0\u099B\u09C7","walking home from school"]:Yn(S),id:j,trip:0};if(j%5===0){let bt=Yn(e.stalls),Q=1.35+re()*.5,gt=(re()-.5)*1.8;dt.still=1,dt.x=bt.x+Math.cos(bt.h)*Q+Math.sin(bt.h)*gt,dt.z=bt.z-Math.sin(bt.h)*Q+Math.cos(bt.h)*gt,dt.h=bt.h+Math.PI,dt.act=[bt.n[0]+", \u09A6\u09B0\u09A6\u09BE\u09AE \u099A\u09B2\u099B\u09C7","bargaining at the "+bt.n[1].toLowerCase()]}else if(j%11===0){let bt=e.st,Q=(re()-.5)*124,gt=(re()<.5?1:-1)*(5.6+re()*3.6);dt.still=2,dt.y=12.9,dt.scale=1.02;{let Pt=Math.abs(Q);Pt>3.5&&Pt<18&&(gt=Math.sign(gt)*(5.6+re()*.9))}dt.x=bt.cx+Q*Math.cos(bt.r)+gt*Math.sin(bt.r),dt.z=bt.cz-Q*Math.sin(bt.r)+gt*Math.cos(bt.r),dt.h=bt.r+(gt>0?1.57:-1.57),dt.act=["\u099F\u09CD\u09B0\u09C7\u09A8\u09C7\u09B0 \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE\u09AF\u09BC","waiting for the train"]}else this.stroll(dt);this.P.push(dt)});let A=[["\u09B2\u09BE\u09B2\u09C1","Lalu","#c98a52"],["\u0995\u09BE\u09B2\u09C1","Kalu","#4a4452"],["\u09AD\u09C1\u09B2\u09C1","Bhulu","#d9b98c"],["\u099F\u09BE\u0987\u0997\u09BE\u09B0","Tiger","#b8713a"],["\u09AC\u09BE\u0998\u09BE","Bagha","#a86a3c"],["\u09AE\u09BF\u09A0\u09C1","Mithu","#efe3cc"],["\u099F\u09AE\u09BF","Tommy","#8c6a4f"],["\u099D\u09A8\u09CD\u099F\u09C1","Jhontu","#6e5a52"],["\u09AA\u09C1\u099F\u09BF","Puti","#f4ecdc"]],B=[[-20,-58],[150,-372],[104,262],[-150,24],[-405,128],[30,-320],[-110,-300],[240,126],[12,262]],it=[["\u0998\u09C1\u09AE\u09BE\u099A\u09CD\u099B\u09C7","fast asleep"],["\u09B9\u09C7\u0981\u099F\u09C7 \u09AC\u09C7\u09A1\u09BC\u09BE\u099A\u09CD\u099B\u09C7","out for a stroll"],["\u0995\u09BF\u099B\u09C1 \u098F\u0995\u099F\u09BE \u09B6\u09C1\u0981\u0995\u099B\u09C7","sniffing at something"]];this.dm=On(gn.dog().build(1),9,t,{defs:{INST:1,SWING:1,CLIPR:1},dyn:1}),this.dogs=A.map((I,j)=>{let q=new ee(I[2]);this.dm.geometry.attributes.iCol.setXYZ(j,q.r,q.g,q.b);let G={kind:"d",m:this.dm,i:j,n:I,home:B[j],sp:1.1,scale:1.55,acts:it,st:0,tm:0,trip:0,id:j};return this.stroll(G,B[j]),G});let V=n.metro,N=[0];for(let I=1;I<V.length;I++)N.push(N[I-1]+Math.hypot(V[I][0]-V[I-1][0],V[I][1]-V[I-1][1]));this.ml=N[N.length-1],this.mP=V,this.mL=N;let Z=0;{let I=e.st,j=1e9;for(let q=0;q<this.ml;q+=1){let G=this.rail(q,0),st=Math.hypot(G[0]-I.cx,G[1]-I.cz);st<j&&(j=st,Z=q)}}this.stop=Z,this.cm=On(gn.coach().build(1),12,t,{defs:{INST:1,CLIPR:1},dyn:1,cast:!1}),this.nm=On(gn.nose().build(1),4,t,{defs:{INST:1,CLIPR:1},dyn:1}),this.trains=[0,1].map(I=>({kind:"t",i:I,dir:I?-1:1,s:0,v:0,trip:0,t:I?34:4,st:"wait",pax:600+(re()*900|0),id:I})),this.trains.forEach(I=>{I.s=I.dir>0?-70:this.ml+70}),this.sky(t),this.time=0,this.glow(t,e),this.fuel=this.V.length}plate(t,e){let n=e.pi%10*204,s=(e.pi/10|0)*96,r=ii[e.k],o=()=>10+(re()*89|0),a=()=>1e3+(re()*8999|0),c,l,h="#fdfcf6",u="#1c1a26";if(r[2]){let f=Yn(r[2]),x=e.k==="bus"||e.k==="cng"||e.k==="truck";c="\u09A2\u09BE\u0995\u09BE \u09AE\u09C7\u099F\u09CD\u09B0\u09CB-"+f,l=Pn(o())+"-"+Pn(a()),x&&(h="#17734c",u="#fffef4")}else c=e.k==="rick"?"\u09B0\u09BF\u0995\u09B6\u09BE \xB7 \u09A2\u09BE\u0995\u09BE":"\u0985\u099F\u09CB \xB7 \u09AE\u09BF\u09B0\u09AA\u09C1\u09B0",l=Pn(1e4+(re()*89999|0)),h="#f2c54b",u="#7d2027";e.plate=[c,l,h,u],t.fillStyle=h,t.fillRect(n,s,202,94),t.strokeStyle=u,t.lineWidth=3,t.strokeRect(n+5,s+5,192,84),t.fillStyle=u,t.textAlign="center",t.textBaseline="middle",t.font='700 29px "Hind Siliguri",sans-serif',t.fillText(c,n+101,s+30,184),t.font='700 42px "Hind Siliguri",sans-serif',t.fillText(l,n+101,s+66,184)}plates(t,e){let n=this.V.length*2,s=new ti(.96,.455),r=new Float32Array(n*4);this.V.forEach((l,h)=>{let u=l.pi%10*204/2048,f=1-((l.pi/10|0)*96+94)/1824;for(let x of[0,1])r.set([u,f,202/2048,94/1824],(h*2+x)*4)}),s.setAttribute("iU",new ei(r,4));let o=new gi(e);o.anisotropy=4;let a=new Ge({uniforms:{t:{value:o},uN:Ae.uN,uRect:Ae.uRect},vertexShader:"attribute vec4 iU;varying vec2 v;varying vec3 w;void main(){v=iU.xy+uv*iU.zw;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"uniform sampler2D t;uniform float uN;uniform vec4 uRect;varying vec2 v;varying vec3 w;void main(){if(w.x<uRect.x||w.x>uRect.z||w.z<uRect.y||w.z>uRect.w)discard;vec3 c=texture2D(t,v).rgb;gl_FragColor=vec4(c*mix(1.,.72,uN),.93);}"});this.plm=new Ni(s,a,n),this.plm.frustumCulled=!1,this.plm.instanceMatrix.setUsage(as),t.add(this.plm);let c={car:[2.12,.5],micro:[2.33,.5],cng:[1.35,.42],rick:[1.27,.62],auto:[1.33,.5],bus:[4.88,.62],truck:[3.42,.8],moto:[.95,.5],amb:[2.5,.55]};this.V.forEach(l=>{l.po=c[l.k]})}glow(t,e){let n=(s,r,o,a)=>{let c=new ti(1,1);c.rotateX(-Math.PI/2);let l=o?ru:Cr,h=new Ge({uniforms:{c:{value:new ee(r)},a:{value:1},uRect:Ae.uRect,uG:Ae.uGrow},vertexShader:"varying vec2 v;varying vec3 w;void main(){v=uv*2.-1.;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"uniform vec3 c;uniform float a;uniform vec4 uRect;varying vec2 v;varying vec3 w;void main(){if(w.x<uRect.x||w.x>uRect.z||w.z<uRect.y||w.z>uRect.w)discard;float d=1.-smoothstep("+(o?"0.,1.":".55,1.")+",length(v));gl_FragColor=vec4(c,d*a);}",...l,depthTest:!0}),u=new Ni(c,h,s);return u.frustumCulled=!1,u.renderOrder=a,t.add(u),u};this.nV=this.V.length,this.sh=n(this.nV+this.P.length+9+this.air.length,"#4b4668",0,5),this.sh.material.uniforms.a.value=.34,this.sh.instanceMatrix.setUsage(as),this.head=n(this.nV,"#ffdf9a",1,6),this.head.instanceMatrix.setUsage(as),this.pool=n(e.lamps.length,"#ffc76b",1,6),e.lamps.forEach((s,r)=>sn(this.pool,r,s[0]+Math.cos(s[2])*1.8,.22,s[1]-Math.sin(s[2])*1.8,0,17))}rail(t,e){let n=this.mP,s=this.mL,r=0;for(;r<s.length-2&&t>s[r+1];)r++;let o=(t-s[r])/(s[r+1]-s[r]),a=(n[r+1][0]-n[r][0])/(s[r+1]-s[r]),c=(n[r+1][1]-n[r][1])/(s[r+1]-s[r]);return[n[r][0]+(n[r+1][0]-n[r][0])*o+c*e,n[r][1]+(n[r+1][1]-n[r][1])*o-a*e,Math.atan2(-c,a)]}coach(t,e){let n=this.rail(t-7,e),s=this.rail(t+7,e);return[(n[0]+s[0])/2,(n[1]+s[1])/2,Math.atan2(-(s[1]-n[1]),s[0]-n[0])]}eta(t){let e=this.trains[t>0?0:1];if(e.st==="dwell")return 0;let n=Math.abs(this.stop-(e.dir>0?-70:this.ml+70))/14.5+6;return e.st==="wait"?e.t+n:e.done?(e.dir>0?this.ml-e.s:e.s)/17+28+n:Math.abs(this.stop-e.s)/14.5+4}stroll(t,e){let n;if(e){n=null;let r=1e9;for(let o of this.walk){let a=o.P[o.P.length>>1],c=Math.hypot(a[0]-e[0],a[1]-e[1]);c<r&&(r=c,n=o)}}else{let r=re()*this.ws,o=0;for(;this.wc[o]<r;)o++;n=this.walk[o]}t.d=n,t.s=re()*n.len,t.dir=re()<.5?1:-1,t.side=n.ow||re()<.5?1:-1,t.off=n.w/2+(n.ty===0?.35+re()*.85:n.ty===2?.8+re()*1.4:-.3-re()*.5);let s=this.at(n,t.s,t.off*t.side);t.x=s[0],t.z=s[1],t.h=s[2],t.tm=3+re()*20,t.go=1}at(t,e,n){let s=t.L,r=t.P,o=0;for(;o<s.length-2&&e>s[o+1];)o++;let a=s[o+1]-s[o]||1,c=(e-s[o])/a,l=(r[o+1][0]-r[o][0])/a,h=(r[o+1][1]-r[o][1])/a;return[r[o][0]+(r[o+1][0]-r[o][0])*c+h*n,r[o][1]+(r[o+1][1]-r[o][1])*c-l*n,Math.atan2(-h,l)]}route(t,e,n,s){let r=new Map,o=new Map,a=[[0,t]];r.set(t,0);let c=u=>u.len/[9,7,7,5,3.6,3,3][u.ty]*(1+u.i*37%10*.02);for(;a.length;){let u=0;for(let v=1;v<a.length;v++)a[v][0]<a[u][0]&&(u=v);let[f,x]=a.splice(u,1)[0];if(x===e)break;if(!(f>r.get(x)))for(let v of this.out[x.b]||[]){if(v.u===x.u&&this.out[x.b].length>1||v.ty>n)continue;let m=f+c(v);m<(r.get(v)??1e9)&&(r.set(v,m),o.set(v,x),a.push([m,v]))}}if(!r.has(e))return null;let l=[e],h=e;for(;h!==t;)h=o.get(h),l.push(h);return l.reverse()}spawn(t,e){let n=t.k==="bus"||t.k==="truck",s=n||t.k==="micro"||t.k==="amb"||t.k==="car"&&t.i%3||t.k==="moto"&&t.i%2||t.k==="cng"&&t.i%2,r=n?3:5,o=null;for(let c=0;c<14&&!o;c++)if(s){let l=Yn(this.entMain.length?this.entMain:this.ent),h=Yn(this.exiMain);if(Math.hypot(l.P[0][0]-h.P[h.P.length-1][0],l.P[0][1]-h.P[h.P.length-1][1])<60)continue;o=this.route(l,h,r),o&&(t.from=this.arm(l,0),t.to=this.arm(h,1),t.thru=1)}else{let l=this.pool0=this.pool0||this.DE.filter(f=>f.big&&!f.jn&&f.ty!==6&&f.ty!==1),h=t.d&&!e?t.d:Yn(l),u=Yn(l);if(h===u)continue;o=this.route(h,u,r),o&&o.length<3&&(o=null),o&&(t.from=t.to=null,t.thru=0,t.dst=u.n)}if(o||(o=[Yn(this.entMain)],t.thru=1),t.r=o,t.ri=0,t.d=o[0],t.lane=n||t.k==="rick"?0:re(),e){let c=0;for(let h of o)c+=h.len;let l=re()*c*.9;for(;t.ri<o.length-1&&l>t.d.len;)l-=t.d.len,t.d=o[++t.ri];t.s=Math.min(l,t.d.len-.1)}else t.thru&&(t.s=0);let a=this.at(t.d,t.s,this.lo(t,t.d));(e||t.thru)&&(t.x=a[0],t.z=a[1],t.h=a[2]),t.v=t.vmax*.5}lo(t,e){let n=e.w;if(e.ow){let s=Math.max(1,Math.floor(n/3)),r=Math.min(s-1,Math.floor(t.lane*s));return s===1?0:n/2-n*(r+.5)/s}return n>8?n/2-(t.lane<.55?1.7:Math.min(4.6,n/2-1.6)):n*.24}green(t){return t<0||Math.floor(this.time/17)%2===t%2}step(t){this.time+=t;let e=this.V;for(let s of this.DE)s.v.length&&(s.v.length=0);for(let s of e)s.d.v.push(s);for(let s of e){let r=s.d,o=60,a=this.lo(s,r);for(let g of r.v)if(g!==s&&g.s>s.s-.01&&(g.s>s.s||g.id<s.id)&&Math.abs(this.lo(g,r)-a)<1.7){let y=g.s-s.s-(g.L+s.L)/2;y<o&&(o=y)}let c=s.r[s.ri+1],l=r.len-s.s;if(c&&l<34){let g=this.lo(s,c);for(let y of c.v)if(y!==s&&y.s<30&&Math.abs(this.lo(y,c)-g)<1.9){let b=l+y.s-(y.L+s.L)/2;b<o&&b>-2&&(o=b)}}let h=!1;if(s.ghost>0&&(s.ghost-=t,o=14),c&&c.jn&&!r.jn&&r.sig!==void 0&&!this.green(r.sig)){h=l<90;let g=l-9-s.L/2;g>-3&&g<o&&(o=g)}let u=s.vmax*[1,.8,.8,.7,.52,.4,.4][r.ty];if(r.jn&&(u=Math.min(u,6)),c&&l<12){let g=r.P,y=c.P,b=Math.atan2(g[g.length-1][1]-g[g.length-2][1],g[g.length-1][0]-g[g.length-2][0]),M=Math.atan2(y[1][1]-y[0][1],y[1][0]-y[0][0]),T=Math.abs(b-M);T>Math.PI&&(T=2*Math.PI-T),T>.5&&(u=Math.min(u,3.4))}u=Math.min(u,Math.max(0,(o-1.1)*.85)),s.v+=Math.max(-7*t,Math.min(2.4*t,u-s.v)),s.v<.02&&(s.v=0),s.v===0?(s.wait=(s.wait||0)+t,s.wait>(r.big&&l<120&&r.sig!==void 0?40:14)&&!h&&(s.ghost=3.5,s.wait=0)):s.wait=0;let f=s.v*t;for(s.s+=f,s.trip+=f;s.s>=s.d.len;)if(s.ri<s.r.length-1)s.s-=s.d.len,s.d=s.r[++s.ri];else{s.thru&&(s.gone=1),s.s=Math.min(s.s,s.d.len);let g=s.d;this.spawn(s,!1),s.thru||(s.d=s.r[0],s.s=s.d===g?s.d.len:0,s.d===g&&s.r.length>1&&(s.ri=1,s.d=s.r[1],s.s=0));break}let x=this.at(s.d,s.s,this.lo(s,s.d));s.gone&&(s.x=x[0],s.z=x[1],s.h=x[2],s.gone=0,s.left=this.time);let v=1-Math.exp(-t*5.5),m=s.x,p=s.z;s.x+=(x[0]-s.x)*v,s.z+=(x[1]-s.z)*v;let d=s.x-m,_=s.z-p;if(Math.hypot(d,_)>.004){let y=(s.v>.6?Math.atan2(-_,d):x[2])-s.h;y=Math.atan2(Math.sin(y),Math.cos(y)),s.h+=y*(1-Math.exp(-t*6))}}for(let s of this.P)s.still||(s.tm-=t,s.tm<0&&(s.go=s.go&&re()<.3?0:1,s.tm=s.go?6+re()*24:2+re()*5),s.go&&this.stepWalk(s,t));for(let s of this.dogs)s.tm-=t,s.tm<0&&(s.st=re()<.3?0:re()<.75?1:2,s.tm=s.st===1?7+re()*9:5+re()*9),s.st===1&&this.stepWalk(s,t);this.fly(t);let n=this.trains;for(let s of n){if(s.t-=t,s.st==="wait")s.t<=0&&(s.st="run",s.s=s.dir>0?-118/2-12:this.ml+118/2+12,s.v=15,s.done=0,s.pax=600+(re()*1200|0),s.trip=0);else if(s.st==="run"){let a=(this.stop-s.s)*s.dir,c=17;!s.done&&a>-1&&(c=Math.min(17,Math.sqrt(Math.max(0,2*.95*a)))),s.v+=Math.max(-1.3*t,Math.min(1*t,c-s.v)),!s.done&&a<.35&&(s.v=0,s.st="dwell",s.t=13,s.done=1),s.s+=s.v*t*s.dir,s.trip+=s.v*t,(s.dir>0&&s.s>this.ml+118/2+8||s.dir<0&&s.s<-118/2-8)&&(s.st="wait",s.t=s.ride?.5:22+re()*8)}else s.t<=0&&(s.st="run");let o=this.rail(Math.max(0,Math.min(this.ml,s.s)),0);s.x=o[0],s.z=o[1],s.y=ms+1.6,s.h=o[2]+(s.dir<0?Math.PI:0)}}stepWalk(t,e){let n=t.d;if(t.s+=t.sp*e*t.dir,t.trip+=t.sp*e,t.s>n.len||t.s<0){let u=t.dir>0?n.b:n.a,f=this.DE.filter(v=>(v.a===u||v.b===u)&&v!==n&&v.u!==n.u&&v.big&&!v.jn&&v.ty!==1&&v.ty!==0==(n.ty!==0)),x=t.home&&Math.hypot(t.x-t.home[0],t.z-t.home[1])>90;if(f.length&&re()<.8&&!x){let v=Yn(f);t.d=v,t.dir=v.a===u?1:-1,t.s=t.dir>0?0:v.len,t.side=v.ow?1:t.side,t.off=v.w/2+(v.ty===0?.9+re()*2.2:v.ty===2?1+re():-.3-re()*.5)}else t.dir*=-1,t.s=Math.max(0,Math.min(n.len,t.s))}let s=this.at(t.d,Math.max(0,Math.min(t.d.len,t.s)),t.off*t.side),r=1-Math.exp(-e*3),o=s[0]-t.x,a=s[1]-t.z,c=Math.min(1,2.6*t.sp*e/(Math.hypot(o,a)*r+1e-6));t.x+=o*r*c,t.z+=a*r*c;let h=s[2]+(t.dir<0?Math.PI:0)-t.h;h=Math.atan2(Math.sin(h),Math.cos(h)),t.h+=h*(1-Math.exp(-e*5))}sync(t,e=0){let s=0;for(let c of this.V){sn(c.m,c.i,c.x,.16,c.z,c.h,c.scale);let l=Math.cos(c.h),h=Math.sin(c.h),u=c.po,f=c.scale;sn(this.plm,c.id*2,c.x+l*(u[0]+.03)*f,.16+u[1]*f,c.z-h*(u[0]+.03)*f,c.h+Math.PI/2,1),sn(this.plm,c.id*2+1,c.x-l*(u[0]+.03)*f,.16+u[1]*f,c.z+h*(u[0]+.03)*f,c.h-Math.PI/2,1);let x=c.k==="bus"||c.k==="truck"?3.3:c.k==="moto"?1:2.2;this.mat(this.sh,s++,c.x,c.z,c.h,c.L*1.14,x),t>.02&&this.mat(this.head,c.id,c.x+l*(c.L*.5+3.6),c.z-h*(c.L*.5+3.6),c.h,c.k==="rick"?.01:9,4.2,.2)}for(let c of this.P)sn(c.m,c.i,c.x,c.y||.16,c.z,c.h,c.scale),c.m.geometry.attributes.iMv.array[c.i]=c.still||!c.go?0:1,c.y?this.mat(this.sh,s++,0,0,0,.001,.001):this.mat(this.sh,s++,c.x,c.z,0,.95,.95);for(let c of this.dogs)sn(c.m,c.i,c.x,.16,c.z,c.h,c.scale,c.st===0?c.scale*.62:c.scale),c.m.geometry.attributes.iMv.array[c.i]=c.st===1?1:0,this.mat(this.sh,s++,c.x,c.z,c.h,1.5,.8);let r=0,o=0,a=this.hide||[-1,-1];for(let c of this.trains){let l=c.st!=="wait",h=c.dir>0?2.1:-2.1;for(let u=0;u<6;u++){let f=c.s+(u-2.5)*19.8,x=u===0||u===5,v=u===0?-1:1;if(l&&r!==a[0]){let m=this.coach(f,h);sn(this.cm,r,m[0],ms,m[1],m[2],1)}else sn(this.cm,r,0,-99,0,0,.001);if(x){if(l&&o!==a[1]){let m=this.coach(f,h);sn(this.nm,o,m[0]+Math.cos(m[2])*v*10.2,ms,m[1]-Math.sin(m[2])*v*10.2,m[2]+(v<0?Math.PI:0),1)}else sn(this.nm,o,0,-99,0,0,.001);o++}r++}}for(let c of this.air){let l=c.g;if(l.visible=c.st==="fly",l.visible){l.position.set(c.x,c.y,c.z),l.rotation.set(0,0,0),l.rotateY(c.h),l.rotateZ(c.pit),l.rotateX(c.bank),l.scale.setScalar(c.sc);for(let h of c.rot)h.rotateY(c.spin);for(let h of c.rot2)h.rotateZ(c.spin);this.mat(this.sh,s++,c.x+c.y*.2,c.z-c.y*.2,c.h,c.ty==="heli"?12:44,c.ty==="heli"?7:30)}else this.mat(this.sh,s++,0,0,0,.001,.001)}for(let c in this.meshes)this.meshes[c].instanceMatrix.needsUpdate=!0;for(let c in this.pm)this.pm[c].instanceMatrix.needsUpdate=!0,this.pm[c].geometry.attributes.iMv.needsUpdate=!0;this.dm.instanceMatrix.needsUpdate=!0,this.dm.geometry.attributes.iMv.needsUpdate=!0,this.cm.instanceMatrix.needsUpdate=this.nm.instanceMatrix.needsUpdate=this.plm.instanceMatrix.needsUpdate=this.sh.instanceMatrix.needsUpdate=!0,this.head.visible=this.pool.visible=t>.02,this.head.material.uniforms.a.value=t*.5,this.pool.material.uniforms.a.value=t*(.34+e*.4),t>.02&&(this.head.instanceMatrix.needsUpdate=!0),this.sh.material.uniforms.a.value=.34*(1-t*.5)}mat(t,e,n,s,r,o,a,c=.19){let l=t.instanceMatrix.array,h=e*16,u=Math.cos(r),f=Math.sin(r);l[h]=u*o,l[h+1]=0,l[h+2]=-f*o,l[h+3]=0,l[h+4]=0,l[h+5]=1,l[h+6]=0,l[h+7]=0,l[h+8]=f*a,l[h+9]=0,l[h+10]=u*a,l[h+11]=0,l[h+12]=n,l[h+13]=c,l[h+14]=s,l[h+15]=1}sky(t){let e=[{ty:"heli",reg:"S2-KAK",col:"#ef6a5a",op:["\u0995\u09BE\u0995 \u09B9\u09C7\u09B2\u09BF \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8","Kaak Heli Service"],job:["\u099F\u09CD\u09B0\u09BE\u09AB\u09BF\u0995 \u09A6\u09C7\u0996\u099B\u09C7","watching the traffic"],crew:[["\u09AA\u09BE\u0987\u09B2\u099F","Pilot","\u0995\u09CD\u09AF\u09BE\u09AA\u09CD\u099F\u09C7\u09A8 \u0986\u09B0\u09BF\u09AB \u09B9\u09BE\u09B8\u09A8\u09BE\u09A4","Capt. Arif Hasnat","KH-\u09E7\u09E6\u09E7"],["\u09B8\u09B9-\u09AA\u09BE\u0987\u09B2\u099F","Co-pilot","\u09A8\u09BE\u09AC\u09BF\u09B2\u09BE \u09B0\u09B9\u09BF\u09AE","Nabila Rahim","KH-\u09E7\u09E7\u09EA"]],t:9},{ty:"heli",reg:"S2-CIL",col:"#5b9bc4",op:["\u099A\u09BF\u09B2 \u098F\u09AD\u09BF\u09AF\u09BC\u09C7\u09B6\u09A8","Cheel Aviation"],job:["\u0986\u0995\u09BE\u09B6 \u09A5\u09C7\u0995\u09C7 \u099B\u09AC\u09BF \u09A4\u09C1\u09B2\u099B\u09C7","filming from the air"],crew:[["\u09AA\u09BE\u0987\u09B2\u099F","Pilot","\u0995\u09CD\u09AF\u09BE\u09AA\u09CD\u099F\u09C7\u09A8 \u09A4\u09BE\u09A8\u09BF\u09AF\u09BC\u09BE \u09B8\u09B0\u0995\u09BE\u09B0","Capt. Tania Sarkar","CA-\u09E6\u09ED"],["\u0995\u09CD\u09AF\u09BE\u09AE\u09C7\u09B0\u09BE","Camera","\u09B0\u09BE\u0995\u09BF\u09AC \u09AE\u09CB\u09B2\u09CD\u09B2\u09BE","Rakib Molla","CA-\u09E8\u09E9"]],t:58},{ty:"plane",reg:"S2-DOS",col:"#1c7a5c",op:["\u098F\u09AF\u09BC\u09BE\u09B0 \u09A6\u09B6 \u09A8\u09AE\u09CD\u09AC\u09B0","Air Dosh Number"],job:["\u09AB\u09CD\u09B2\u09BE\u0987\u099F \u09A1\u09BF\u098F\u09A8 \u09E7\u09E6, \u09A8\u09BE\u09AE\u09BE\u09B0 \u09AA\u09A5\u09C7","flight DN 10, on its way down"],crew:[["\u0995\u09CD\u09AF\u09BE\u09AA\u09CD\u099F\u09C7\u09A8","Captain","\u0987\u09AE\u09B0\u09BE\u09A8 \u09B6\u09BF\u0995\u09A6\u09BE\u09B0","Imran Shikder","DN-\u09E6\u09E6\u09E7"],["\u09AB\u09BE\u09B0\u09CD\u09B8\u09CD\u099F \u0985\u09AB\u09BF\u09B8\u09BE\u09B0","First officer","\u09B8\u09BE\u09A6\u09BF\u09AF\u09BC\u09BE \u099C\u09BE\u09B9\u09BE\u09A8","Sadia Jahan","DN-\u09E6\u09E7\u09EE"],["\u0995\u09C7\u09AC\u09BF\u09A8 \u0995\u09CD\u09B0\u09C1","Cabin crew","\u09B0\u09C1\u09AE\u09BF \u09B9\u0995","Rumi Haque","DN-\u09E7\u09E6\u09EB"],["\u0995\u09C7\u09AC\u09BF\u09A8 \u0995\u09CD\u09B0\u09C1","Cabin crew","\u09AA\u09B2\u09BE\u09B6 \u09A6\u09A4\u09CD\u09A4","Palash Datta","DN-\u09E7\u09E7\u09E6"]],t:26}];this.air=e.map((n,s)=>{let r=n.g=new Sn,o=An({defs:{WIN:1}}),a=(l,h)=>{let u=new oe(gu[l](n.col).build(),o);return u.frustumCulled=!1,h.add(u),u};if(a(n.ty,r),n.rot=[],n.rot2=[],n.ty==="heli"){let l=new Sn;l.position.set(.2,3.15,0),a("rotor",l),r.add(l),n.rot.push(l);let h=new Sn;h.position.set(-6.4,2.5,.3),a("tail",h),r.add(h),n.rot2.push(h)}let c=n.ty==="heli"?[-3.6,1.93,.27,2.6,.5]:[6.5,2.75,1.97,7.5,1.2];return r.add(sr([1,-1].map(l=>({t:n.ty==="heli"?n.reg:"\u098F\u09AF\u09BC\u09BE\u09B0 \u09A6\u09B6 \u09A8\u09AE\u09CD\u09AC\u09B0",x:c[0],y:c[1],z:c[2]*l,w:c[3],h:c[4],r:l>0?0:Math.PI,bg:n.ty==="heli"?n.col:"#ffffff",fg:n.ty==="heli"?"#ffffff":n.col})).concat(n.ty==="heli"?[]:[1,-1].map(l=>({t:n.reg,x:-12.5,y:2.75,z:1.75*l,w:4.2,h:.8,r:l>0?0:Math.PI,bg:"#ffffff",fg:"#26262e"}))),512,256,80)),r.visible=!1,t.add(r),Object.assign(n,{kind:"a",id:s,st:"wait",sc:n.ty==="heli"?1.7:1.35,spd:n.ty==="heli"?30:74,x:0,y:200,z:0,h:0,pit:0,bank:0,trip:0,spin:0,pax:n.ty==="plane"?132:2})})}launch(t){let e=re()*6.283,n=(c,l,h)=>new z(c,l,h),s=[-60,-30],r;if(t.ty==="plane"){let c=2.36+(re()-.5)*.5,l=(re()-.5)*420,h=[Math.cos(c),Math.sin(c)],u=[-h[1],h[0]],f=(x,v,m=0)=>n(s[0]+h[0]*x+u[0]*(l+m),v,s[1]+h[1]*x+u[1]*(l+m));r=[f(-2300,420),f(-900,330,30),f(300,270,30),f(1300,220),f(2400,170,-60)]}else{let c=[[-4,-16],[-513,3],[120,-330],[-20,210]][re()*4|0],l=84+re()*40,h=58+re()*40;r=[n(s[0]+Math.cos(e)*1250,l+60,s[1]+Math.sin(e)*1250),n(s[0]+Math.cos(e)*620,l+20,s[1]+Math.sin(e)*620)];let u=e+.7;for(let x=0;x<=7;x++){let v=u+x*.785;r.push(n(c[0]+Math.cos(v)*h,l,c[1]+Math.sin(v)*h))}let f=u+7*.785+.5;r.push(n(s[0]+Math.cos(f)*700,l+25,s[1]+Math.sin(f)*700),n(s[0]+Math.cos(f)*1350,l+80,s[1]+Math.sin(f)*1350))}t.path=new Oo(r,!1,"centripetal"),t.path.arcLengthDivisions=300,t.len=t.path.getLength(),t.s=0,t.trip=0,t.st="fly",t.v=t.spd,t.bank=t.pit=0;let o=t.path.getPointAt(0),a=t.path.getTangentAt(0);t.x=o.x,t.y=o.y,t.z=o.z,t.h=Math.atan2(-a.z,a.x)}fly(t){for(let e of this.air){if(e.st==="wait"){e.t-=t,e.t<=0&&this.launch(e);continue}if(e.s+=e.v*t,e.trip+=e.v*t,e.spin=t*24,e.s>=e.len){e.st="wait",e.t=e.ty==="heli"?40+re()*50:55+re()*60;continue}let n=e.s/e.len,s=e.path.getPointAt(n),r=e.path.getTangentAt(n);e.x=s.x,e.y=s.y,e.z=s.z;let a=Math.atan2(-r.z,r.x)-e.h;a=Math.atan2(Math.sin(a),Math.cos(a));let c=a/Math.max(t,.001);e.h+=a;let l=1-Math.exp(-t*1.6);e.bank+=(Math.max(-.42,Math.min(.42,-c*(e.ty==="heli"?.55:2.2)))-e.bank)*l,e.pit+=((e.ty==="heli"?-.1:r.y*.6+.03)-e.pit)*l,e.y+=e.ty==="heli"?Math.sin(this.time*1.1+e.id)*.8:0}}nextTrain(){let t=1e9,e=1;for(let n of this.trains){let s=n.st==="wait"?n.t+46:n.done?n.st==="dwell"?0:1e9:Math.max(1,Math.abs(this.stop-n.s)/14+6);s<t&&(t=s,e=n.dir)}return[t,e]}};var we=.84,aa=3.1,il=[-7.2,-2.4,2.4,7.2],vx="#a9e650",ca="#f8f7fb",yi="#c3c9d0",gs="#17614a",Au=z,Hr=["#ef6a5a","#5b9bc4","#f6cb4f","#69b08d","#e58fb0","#f29a56","#8f7fc0","#fffdf4","#3f6f9c","#7d2742"],rr=[["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0","Uttara North"],["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0","Uttara Center"],["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u09A6\u0995\u09CD\u09B7\u09BF\u09A3","Uttara South"],["\u09AA\u09B2\u09CD\u09B2\u09AC\u09C0","Pallabi"],["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E7","Mirpur 11"],["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6","Mirpur 10"],["\u0995\u09BE\u099C\u09C0\u09AA\u09BE\u09A1\u09BC\u09BE","Kazipara"],["\u09B6\u09C7\u0993\u09A1\u09BC\u09BE\u09AA\u09BE\u09A1\u09BC\u09BE","Shewrapara"],["\u0986\u0997\u09BE\u09B0\u0997\u09BE\u0981\u0993","Agargaon"],["\u09AC\u09BF\u099C\u09AF\u09BC \u09B8\u09B0\u09A3\u09BF","Bijoy Sarani"],["\u09AB\u09BE\u09B0\u09CD\u09AE\u0997\u09C7\u099F","Farmgate"],["\u0995\u09BE\u09B0\u0993\u09AF\u09BC\u09BE\u09A8 \u09AC\u09BE\u099C\u09BE\u09B0","Karwan Bazar"],["\u09B6\u09BE\u09B9\u09AC\u09BE\u0997","Shahbagh"],["\u09A2\u09BE\u0995\u09BE \u09AC\u09BF\u09B6\u09CD\u09AC\u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC","Dhaka University"],["\u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6 \u09B8\u099A\u09BF\u09AC\u09BE\u09B2\u09AF\u09BC","Bangladesh Secretariat"],["\u09AE\u09A4\u09BF\u099D\u09BF\u09B2","Motijheel"]],bx=["#8a5a3c","#a5714b","#74492f","#b98358"],la=(i,t,e,n,s,r={})=>{let o=r.skin||bx[Math.abs(Math.round(t*7+n*13))%4];if(r.sit){let h=r.sit;if(r.lady)i.cyl(t,e+.06,n+h*.36,.24,.2,.42,8,s),i.box(t,e+.42,n+h*.2,.36,.16,.46,s);else for(let u of[.1,-.1])i.box(t+u,e,n+h*.42,.13,.46,.14,"#4d5570"),i.box(t+u,e+.42,n+h*.2,.15,.15,.5,"#4d5570");i.cyl(t,e+.46,n,.22,.14,.58,8,s),i.blob(t,e+1.2,n,.145,.16,.145,o,0,1),r.lady?i.blob(t,e+1.23,n-h*.035,.165,.175,.165,r.scarf||s,0,1):i.blob(t,e+1.28,n-h*.02,.155,.11,.155,"#26202a",0,1);return}r.lady?i.cyl(t,e,n,.28,.14,1.3,9,s):(i.cyl(t,e,n,.17,.16,.78,8,"#4d5570"),i.cyl(t,e+.72,n,.23,.13,.62,8,s)),i.blob(t,e+1.47,n,.145,.16,.145,o,0,1);let a=r.h||0,c=-Math.cos(a)*.035,l=Math.sin(a)*.035;r.lady?i.blob(t+c,e+1.5,n+l,.168,.18,.168,r.scarf||"#f6f0e6",0,1):i.blob(t+c,e+1.55,n+l,.155,.115,.155,"#26202a",0,1)},Mx=(i,t,e,n)=>{let s=(o,a,c)=>[t+c,e+Math.cos(o)*a,n+Math.sin(o)*a];for(let o=0;o<9;o++){let a=o/9*6.2832,c=(o+1)/9*6.2832;i.quad(s(a,.055,.008),s(c,.055,.008),s(c,.082,.008),s(a,.082,.008),"#ffffff",{id:.37}),i.quad(s(c,.055,-.008),s(a,.055,-.008),s(a,.082,-.008),s(c,.082,-.008),"#ffffff",{id:.37})}},ua=i=>{let t=new oe(i.build(),An({defs:{WIN:1,ROOM:1}}));return t.frustumCulled=!1,t};function Sx(){let i=new Xt,t=[[-9.55,-7.9],[-6.5,-3.1],[-1.7,1.7],[3.1,6.5],[7.9,9.55]];i.box(0,we-.06,0,19.2,.06,2.7,"#d9d6e2"),i.box(0,aa,0,19.2,.06,2.8,"#fbfafd",{bot:1});for(let e of[1,-1]){for(let[n,s]of t){let r=(n+s)/2,o=s-n;i.box(r,we,e*1.38,o,.92,.08,ca),i.box(r,2.56,e*1.38,o,.56,.08,ca);for(let a of[n+.06,s-.06])i.box(a,1.74,e*1.38,.12,.84,.08,"#eceaf2");if(o>3){i.box(r,we,e*1.18,o-.1,.38,.32,"#e2dfea");for(let a=0;a<7;a++){let c=r-1.41+a*.47;i.box(c,we+.38,e*1.08,.45,.07,.5,vx),i.box(c,we+.45,e*1.31,.45,.46,.07,"#94da3e")}for(let a of[n,s])i.box(a,we+.32,e*1.08,.04,.78,.52,"#fdfcff"),i.cyl(a,we,e*.82,.022,.022,aa-we,7,yi)}}for(let n of il){for(let s of[-.35,.35]){i.box(n+s,we,e*1.39,.69,.92,.05,"#eceaf2");for(let r of[-.31,.31])i.box(n+s+r,we+.92,e*1.39,.07,.84,.05,"#eceaf2")}i.box(n,2.6,e*1.37,1.38,.52,.1,"#fdfcff"),i.box(n,we,e*1.13,1.36,.012,.1,"#f6cb4f")}i.cyl(-9.2,2.62,e*.62,.02,.02,18.4,6,yi,{axis:"x"});for(let n=-8.9;n<9;n+=.52)i.box(n,2.4,e*.62,.02,.22,.03,"#efeaf6"),Mx(i,n,2.33,e*.62);i.box(0,3.04,e*.5,18.8,.06,.13,"#fffef0",{win:5});for(let n of[1,-1])i.box(n*9.58,we,e*.96,.08,aa-we,.82,ca)}for(let e of[-4.8,0,4.8])i.cyl(e,we,0,.022,.022,aa-we,7,yi),i.box(e+1.2,3.05,0,1.5,.05,.4,"#e2dfea");for(let e of[1,-1])i.box(e*9.58,we,0,.06,1,1.1,"#eceaf2"),i.box(e*9.58,we+1,0,.05,.85,1.1,"#bcd9e4"),i.box(e*9.58,we+1.85,0,.08,.42,1.1,ca);return ua(i)}function wx(i){let t=new Xt,e=Or(700+i*31),n=()=>i===1||e()<.42,s=()=>Hr[e()*Hr.length|0],r=()=>["#f6f0e6","#e58fb0","#7fb3cf","#3a3646","#f6cb4f"][e()*5|0];for(let o of[-4.8,0,4.8])for(let a of[1,-1])for(let c=0;c<7;c++)e()<(o===0?.2:.62)&&la(t,o-1.41+c*.47,we,a*1.08,s(),{sit:-a,lady:n(),scarf:r()});for(let o=0;o<7;o++){let a=[-8.4,-6.9,-5.4,3.3,5.2,6.8,8.3][o]+e()*.5;e()<.75&&la(t,a,we,(e()<.5?1:-1)*(.42+e()*.2),s(),{lady:n(),scarf:r(),h:e()*6})}return ua(t)}function Ex(){let i=new Xt,t="#5a6377",e="#eef0f3";i.box(9.6,we-.06,0,3.1,.06,2.75,"#8d93a3"),i.box(9.6,2.98,0,3.1,.06,2.8,"#f3f4f7",{bot:1}),i.box(8.05,we,0,.08,2.2,2.75,e);for(let n of[1,-1]){i.box(9.6,we,n*1.38,3.1,1,.08,e),i.box(9.6,2.66,n*1.38,3.1,.34,.08,e);for(let s of[8.2,9.55])i.box(s,1.8,n*1.38,.16,.9,.08,e);i.box(11,1.55,n*1.3,.14,1.45,.16,"#dfe3e8")}i.box(11.05,we,0,.1,.78,2.75,e),i.box(11.02,2.74,0,.14,.26,2.75,"#dfe3e8"),i.box(10.55,we,0,.95,.66,2.55,t,{top:"#707a90"}),i.box(10.78,1.5,0,.42,.16,2.5,"#4b5263",{top:"#667087"});for(let n of[-.5,.28])i.box(10.5,1.5,n,.08,.38,.66,"#2f3543");i.box(10.25,1.5,.92,.3,.05,.26,"#3b4252"),i.box(10.27,1.55,.92,.05,.17,.05,yi),i.box(10.27,1.71,.92,.09,.09,.17,"#d8433a");for(let n=0;n<6;n++)i.cyl(10.22+n%2*.11,1.5,-1.12+(n/2|0)*.12,.032,.032,.03,8,["#69b08d","#f6cb4f","#ef6a5a"][n%3]);return i.box(10.2,1.5,-.1,.16,.03,.5,"#3b4252"),ua(i)}var ha=class{constructor(t,e,n,s,r,o){Object.assign(this,{scene:t,T:e,sim:n,D:s,cam:r,api:o,on:null,yaw:0,pitch:0,yv:0,pv:0,p:new Au,keys:{},mv:0,veil:0,blink:0,tm:0}),this.car=new Sn,this.car.visible=!1,t.add(this.car),this.m4=new Se,this.buildStation()}buildStation(){let t=this.T.st,e=t.L/2-2,n=new Xt,s=[],r=Math.cos(t.r),o=Math.sin(t.r);this.H=e,this.w=(_,g)=>[t.cx+_*r+g*o,t.cz-_*o+g*r],this.l=(_,g)=>(_-=t.cx,g-=t.cz,[_*r-g*o,_*o+g*r]);let a=_=>{let g=this.w(_.x,_.z);s.push({..._,x:g[0],z:g[1],r:t.r+_.r})},c={bg:gs,fg:"#ffffff"},l={bg:"#fffdf4",fg:"#2b2940"};n.xf(t.cx,0,t.cz,t.r);for(let _ of[1,-1]){for(let y=0;y<10;y++){let b=-7.6+y*1.7;if(n.box(_*24,7.4,b,1.7,1.02,.3,"#eef0f2",{top:"#cfd6da"}),n.box(_*24.6,7.4+1.02,b,.28,.06,.2,y%2?"#69d08d":"#ef6a5a",{win:5}),y<9)for(let M of[.32,-.32])n.box(_*24,7.4+.35,b+.85+M*1.25,.05,.55,.42,"#ef8a7a")}for(let y of[10,-10])n.box(_*24,7.4,y,.08,1.1,3.6,"#dcebee"),n.box(_*24,7.4+1.1,y,.12,.07,3.6,yi);for(let y=0;y<4;y++){let b=_*(34+y*2.5);n.box(b,7.4,-11.3,1.7,2.1,.7,"#c3c9ce"),n.box(b,7.4+1.05,-10.93,1.5,.1,.16,"#9aa3aa"),n.box(b-.25,7.4+1.22,-10.94,.62,.44,.04,"#d9f1fb",{win:5}),n.box(b+.42,7.4+1.2,-10.94,.3,.3,.04,"#2f3543"),n.box(b,7.4+.55,-10.94,1.3,.3,.04,gs),a({t:"\u099F\u09BF\u0995\u09C7\u099F \u09AC\u09BF\u0995\u09CD\u09B0\u09AF\u09BC \u09AE\u09C7\u09B6\u09BF\u09A8",e:"Ticket Vending Machine",x:b,y:7.4+1.9,z:-10.92,w:1.64,h:.34,r:0,...c})}n.box(_*38,7.4,10.6,9,1.05,2,"#f7f5ee",{top:"#e2dfea"}),n.box(_*38,7.4+2.3,10.4,9.4,.6,2.5,gs);for(let y=-2;y<=2;y++)n.box(_*38+y*2.2,7.4+1.05,9.7,.1,1.25,.1,yi);for(let y of[-1.5,.5])la(n,_*38+y*2.2,7.4,11,"#69b08d",{lady:y<0,scarf:"#fffdf4"});a({t:"\u099F\u09BF\u0995\u09C7\u099F \u0995\u09BE\u0989\u09A8\u09CD\u099F\u09BE\u09B0",e:"Ticket Office",x:_*38,y:7.4+2.6,z:9.13,w:6,h:.52,r:Math.PI,...c}),a({t:"\u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE\u09C7 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE\u09B0 \u09AA\u09A5",e:"To the platforms",x:_*25.2,y:10,z:0,w:5.4,h:.8,r:_*Math.PI/2,...c}),a({t:"\u09AC\u09C7\u09B0 \u09B9\u0993\u09AF\u09BC\u09BE\u09B0 \u09AA\u09A5",e:"Way out",x:_*22.8,y:10,z:0,w:4.2,h:.8,r:-_*Math.PI/2,bg:"#f6cb4f",fg:"#2b2940"});for(let y of[1,-1]){let M=_e[1]-_e[0];for(let k=0;k<22;k++){let S=_*(_e[1]-(k+.5)*M/22),A=(k+1)*5.5/22;n.box(S,7.4+A-.3,y*8.7,M/22+.02,.3,.95,"#f3f1ea",{bot:1}),n.box(S,7.4+A-.3,y*7.7,M/22+.02,.3,.95,k%2?"#8b93a5":"#7b8397",{bot:1})}for(let k of[7.22,8.2,9.18]){let S=(B,it)=>[_*B,it,y*k],A=[S(_e[1],7.5),S(_e[0],13),S(_e[0],13.9),S(_e[1],8.4)];n.quad(A[0],A[1],A[2],A[3],"#dcebee",{id:.4}),n.quad(A[1],A[0],A[3],A[2],"#dcebee",{id:.4})}n.box(_*(_e[0]+_e[1])/2,12.9,y*7.12,M,1.05,.07,"#dcebee"),n.box(_*(_e[0]+_e[1])/2,12.9,y*9.28,M,1.05,.07,"#dcebee"),n.box(_*(_e[1]+.05),12.9,y*8.2,.07,1.05,2.2,"#dcebee");let T=y<0?["\u09AE\u09A4\u09BF\u099D\u09BF\u09B2 \u0985\u09AD\u09BF\u09AE\u09C1\u0996\u09C0","Towards Motijheel"]:["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0 \u0985\u09AD\u09BF\u09AE\u09C1\u0996\u09C0","Towards Uttara North"];a({t:T[0],e:T[1],x:_*17.4,y:10.1,z:y*8.2,w:3.6,h:.7,r:_*Math.PI/2,...l})}n.box(_*58,7.4,-11.2,4,2.6,1.4,"#ef8a45",{top:"#fffdf4"}),n.box(_*58,7.4+.95,-10.45,3.6,1.1,.06,"#dcebee");for(let y=0;y<8;y++)n.box(_*58-1.5+y*.42,7.4+1.05,-10.7,.26,.3+y%3*.1,.2,Hr[y]);a({t:"\u099A\u09BE \u0993 \u09A8\u09BE\u09B8\u09CD\u09A4\u09BE",e:"Tea and snacks",x:_*58,y:7.4+2.3,z:-10.4,w:3.4,h:.5,r:0,bg:"#fffdf4",fg:"#c4362f"})}for(let _=-73.7;_<75;_+=13.4)for(let g of[5.9,-5.9])n.cyl(_,7.4,g,.42,.42,4.1,12,"#f7f5ee",{cap:!1});for(let _=-72;_<74;_+=8)for(let g of[3.2,-3.2,10.4,-10.4])n.box(_,Math.abs(g)<4?10.3:11.4,g,4.6,.07,.22,"#fffef0",{win:5,bot:1});a({t:"line",x:0,y:9.1,z:-11.75,w:26,h:2,r:0,bg:"#fffdf4",fg:gs,draw:(_,g,y,b,M)=>{_.fillStyle=gs,_.textAlign="left",pn(_,"\u098F\u09AE\u0986\u09B0\u099F\u09BF \u09B2\u09BE\u0987\u09A8 \u09EC",g+20,y+M*.16,400,M*.2),_.textAlign="center",_.fillRect(g+50,y+M*.52,b-100,M*.05),rr.forEach((T,k)=>{let S=g+50+k*(b-100)/15;_.fillStyle=k===5?"#d8433a":"#fff",_.strokeStyle=gs,_.lineWidth=4,_.beginPath(),_.arc(S,y+M*.545,k===5?11:7,0,7),_.fill(),_.stroke(),_.fillStyle=k===5?"#d8433a":"#2b2940",pn(_,T[0],S,y+M*(k%2?.82:.36),b/9,k===5?21:16)})}});let h=new Set;for(let _=0;_<6;_++)for(let g of il)h.add(+((_-2.5)*19.8+g).toFixed(2));let u=[...h].sort((_,g)=>_-g);for(let _ of[1,-1]){let g=-64,y=(b,M)=>{M-b<.3||(n.box((b+M)/2,12.9,_*4.62,M-b,.55,.14,"#eef0f2"),n.box((b+M)/2,13.45,_*4.62,M-b,.85,.06,"#d9ecf3"),n.box((b+M)/2,14.3,_*4.62,M-b,.08,.14,yi))};for(let b of u)y(g,b-.95),n.box(b,12.9,_*4.6,1.8,1.3,.06,"#f7fafb"),n.box(b,13.45,_*4.6,1.5,.55,.09,"#c9e4ee"),n.box(b,12.91,_*5.5,1.8,.03,.44,"#69b08d"),g=b+.95;y(g,64);for(let b of[-52,-38,-26,26,38,52]){n.box(b,13.3,_*9.9,2.6,.09,.5,"#5aa7a0"),n.box(b,13.4,_*10.12,2.6,.5,.07,"#5aa7a0");for(let M of[1,-1])n.box(b+M,12.9,_*9.9,.1,.4,.4,yi);la(n,b+.6,12.9,_*9.95,Hr[Math.abs(b)%9],{sit:-_,lady:b<0,scarf:"#f6f0e6"})}for(let b of[-60,-31,31,60])a({t:"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6",e:"Mirpur 10",x:b,y:15.6,z:_*7.4,w:4.6,h:.95,r:Math.PI/2,both:1,...c}),n.box(b,16.1,_*7.4,.08,2.6,.08,yi);for(let b of[-68,68])a({t:_<0?"\u09AE\u09A4\u09BF\u099D\u09BF\u09B2":"\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0",e:_<0?"Motijheel":"Uttara North",x:b,y:14.9,z:_*11.7,w:5,h:1.1,r:_>0?Math.PI:0,...l})}n.M=null;let f=this.station=new Sn;f.add(ua(n),sr(s,2048,1024,112)),this.scene.add(f);let x=(_,g)=>g.map(([y,b])=>{let M=this.w(y,_*7.4);return{x:M[0]+Math.sin(t.r+b)*.08,y:15.4,z:M[1]+Math.cos(t.r+b)*.08,w:3.4,h:.9,r:t.r+b}}),v=[[-18,Math.PI/2],[-18,-Math.PI/2],[18,Math.PI/2],[18,-Math.PI/2],[45,Math.PI/2],[45,-Math.PI/2],[-45,Math.PI/2],[-45,-Math.PI/2]];this.led=[-1,1].map(_=>{let g=new Bi(512,136,x(_,v));return f.add(g.mesh),g}),this.clock=new Bi(256,256,[-1,1].flatMap(_=>[[-10,1],[-10,-1]].map(([g,y])=>{let b=this.w(g,_*6.2),M=t.r+y*Math.PI/2;return{x:b[0]+Math.sin(M)*.07,y:15.7,z:b[1]+Math.cos(M)*.07,w:1.3,h:1.3,r:M}}))),f.add(this.clock.mesh);let m=this.api.lite?14:26;this.cr=[],this.cm={person:On(gn.person().build(1),m,this.scene,{defs:{INST:1,SWING:1,ROOM:1},dyn:1}),woman:On(gn.woman().build(1),m,this.scene,{defs:{INST:1,SWING:1,ROOM:1},dyn:1})};let p=Or(77),d={person:0,woman:0};for(let _=0;_<m;_++){let g=_%2?"woman":"person",y=p()<.5?1:-1,b=p()<.5?1:-1,M=-6.75+(p()*9|0)*1.7,T=b*(_%3?8.7:7.7),k=(p()-.5)*90,S=[[y*(56+p()*12),7.4,(p()-.5)*18],[y*(34+p()*8),7.4,p()<.5?-9.6:8.2],[y*28,7.4,M],[y*21,7.4,M],[y*_e[1],7.4,T],[y*_e[0],12.9,T],[y*2.6,12.9,b*6.3],[k,12.9,b*(5.9+p()*.8)]],A=new ee(Hr[p()*10|0]);this.cm[g].geometry.attributes.iCol.setXYZ(d[g],A.r,A.g,A.b),this.cr.push({m:this.cm[g],i:d[g]++,L:S,s:p()*7,d:p()<.5?1:-1,v:1.05+p()*.4,w:0,h:0})}for(let _ in this.cm)this.cm[_].count=d[_]}crowd(t){for(let e of this.cr){let n=Math.max(0,Math.min(e.L.length-2,Math.floor(e.s))),s=e.L[n],r=e.L[n+1],o=Math.hypot(r[0]-s[0],r[1]-s[1],r[2]-s[2])||1;e.w>0?e.w-=t:(e.s+=e.d*e.v*t/o,(e.s>=e.L.length-1||e.s<=0)&&(e.s=Math.max(0,Math.min(e.L.length-1.001,e.s)),e.d*=-1,e.w=3+Math.random()*14));let a=e.s-n,c=s[0]+(r[0]-s[0])*a,l=s[2]+(r[2]-s[2])*a,h=s[1]+(r[1]-s[1])*a,u=this.w(c,l),x=Math.atan2(-(r[2]-s[2])*e.d,(r[0]-s[0])*e.d)+this.T.st.r-e.h;x=Math.atan2(Math.sin(x),Math.cos(x)),e.h+=x*(1-Math.exp(-t*6));let v=this.cam.position,m=this.on==="station"&&Math.abs(v.x-u[0])<1.5&&Math.abs(v.z-u[1])<1.5&&Math.abs(v.y-1.6-h)<2;sn(e.m,e.i,u[0],h,u[1],e.h,m?.001:1),e.m.geometry.attributes.iMv.array[e.i]=e.w>0?0:1}for(let e in this.cm)this.cm[e].instanceMatrix.needsUpdate=!0,this.cm[e].geometry.attributes.iMv.needsUpdate=!0}boards(){let t=this.sim,e=s=>(s=Math.max(0,Math.round(s)),`${s/60|0}:${String(s%60).padStart(2,"0")}`);this.led.forEach((s,r)=>{let o=t.eta(r?-1:1),a=o<=0?"\u098F\u0996\u09A8":this.api.bn(e(o)),c=a;s.set(c,(l,h,u)=>{l.fillStyle="#15171c",l.fillRect(0,0,h,u),l.fillStyle="#ff9d3c",l.textAlign="left",pn(l,r?"\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0":"\u09AE\u09A4\u09BF\u099D\u09BF\u09B2",18,u*.33,h*.62,54),pn(l,r?"Uttara North":"Motijheel",18,u*.76,h*.6,32,600),l.textAlign="right",pn(l,a,h-18,u*.52,h*.34,62)})});let n=this.api.dhaka();this.clock.set(n.join(),(s,r)=>{s.fillStyle="#26262e",s.fillRect(0,0,r,r),s.fillStyle="#fffef8",s.beginPath(),s.arc(r/2,r/2,r*.47,0,7),s.fill(),s.fillStyle="#26262e",s.textAlign="center";for(let o=1;o<=12;o++){let a=o/6*Math.PI;pn(s,this.api.bn(o),r/2+Math.sin(a)*r*.37,r/2-Math.cos(a)*r*.37,60,32)}s.strokeStyle="#26262e",s.lineCap="round";for(let[o,a,c]of[[(n[0]%12+n[1]/60)/6*Math.PI,.22,11],[n[1]/30*Math.PI,.33,7]])s.lineWidth=c,s.beginPath(),s.moveTo(r/2,r/2),s.lineTo(r/2+Math.sin(o)*r*a,r/2-Math.cos(o)*r*a),s.stroke()})}buildCar(){if(this.shell)return;let t=[],e=(o,a,c)=>t.push({x:o,y:c.y||2.82,z:a*1.325,w:c.w||2.6,h:c.h||.36,r:a>0?Math.PI:0,...c}),n=[["\u09A6\u09B0\u099C\u09BE\u09AF\u09BC \u09B9\u09C7\u09B2\u09BE\u09A8 \u09A6\u09C7\u09AC\u09C7\u09A8 \u09A8\u09BE","Do not lean on the doors","#fffdf4","#c4362f"],["\u09AC\u09AF\u09BC\u09B8\u09CD\u0995 \u0993 \u0997\u09B0\u09CD\u09AD\u09AC\u09A4\u09C0\u09A6\u09C7\u09B0 \u09AC\u09B8\u09A4\u09C7 \u09A6\u09BF\u09A8","Please give up your seat","#dff3e6",gs],["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6, \u0995\u09BE\u0997\u099C\u09C7\u09B0 \u09B6\u09B9\u09B0","Mirpur 10 in miniature","#7d2742","#ffe9ad"]],s=0;for(let o of[1,-1])for(let a of[-4.8,0,4.8]){let c=n[s++%3];e(a,o,{t:c[0],e:c[1],bg:c[2],fg:c[3]})}this.shell=Sx(),this.shell.add(sr(t,1024,512,92));let r=[];for(let o of[1,-1])for(let a of il)r.push({x:a,y:2.82,z:o*1.31,w:1.36,h:.3,r:o>0?Math.PI:0});this.next=new Bi(512,112,r),this.shell.add(this.next.mesh),this.car.add(this.shell),this.pax={},this.lady=sr([1,-1].map(o=>({t:"\u09AE\u09B9\u09BF\u09B2\u09BE \u0995\u09CB\u099A",e:"Women's coach",x:o*9.5,y:2.9,z:0,w:1.7,h:.34,r:-o*Math.PI/2,bg:"#e25d8a",fg:"#ffffff"})),512,128,100),this.car.add(this.lady),this.cab=Ex(),this.dash=new Bi(512,256,[{x:10.45,y:1.7,z:-.5,w:.6,h:.3,r:-Math.PI/2}]),this.dash2=new Bi(512,256,[{x:10.45,y:1.7,z:.28,w:.6,h:.3,r:-Math.PI/2}]),this.cab.add(this.dash.mesh,this.dash2.mesh),this.car.add(this.cab)}setCoach(t){this.n=t;for(let n in this.pax)this.pax[n].visible=!1;this.pax[t]||this.car.add(this.pax[t]=wx(t));let e=this.on==="cab";this.pax[t].visible=!e,this.shell.visible=!e,this.lady.visible=!e&&t===1,this.cab.visible=e,this.k=this.tr.dir>0?6-t:t-1,this.sim.hide=[this.tr.i*6+this.k,e||t===1?this.tr.i*2+(this.tr.dir>0?1:0):-1]}enter(t,e={}){if((this.on==="coach"||this.on==="cab")&&(this.tr&&(this.tr.ride=0),this.sim.hide=null),this.on=t,this.keys={},this.mv=0,this.yv=this.pv=0,this.car.visible=!1,this.auto=null,this.fov=62,t==="coach"||t==="cab"){this.buildCar(),this.car.visible=!0;let n=this.tr=e.train||this.tr||this.sim.trains[0];n.ride=1,n.st==="wait"&&(n.t=0,this.sim.step(.02)),t==="cab"?(this.setCoach(1),this.p.set(8.95,we+1.42,0),this.yaw=0,this.pitch=-.07,this.fov=66):(this.setCoach(e.n||this.n||3),this.p.set(e.x??-2.6,we+1.5,e.z??-.12),this.yaw=e.yaw??.42,this.pitch=-.05)}else if(t==="station"){let n={hall:[47,7.4,1,Math.PI,0],ticket:[43.5,7.4,-5.4,Math.PI/2+.42,.02],gate:[31,7.4,-1,Math.PI,0],south:[-2,12.9,-6.6,.32,0],north:[2,12.9,6.6,Math.PI-.32,0]}[e.at||"hall"];this.at=e.at||"hall",this.p.set(n[0],n[1],n[2]),this.yaw=n[3],this.pitch=n[4],this.fov=64}else{let n=e.stall||this.sim.T.stalls.filter(a=>Math.hypot(a.x+4,a.z+16)<90).sort((a,c)=>Math.hypot(a.x-40,a.z+10)-Math.hypot(c.x-40,c.z+10))[0]||this.T.stalls[0],s=Math.cos(n.h),r=-Math.sin(n.h);this.p.set(n.x+s*2.6+r*7,.15,n.z+r*2.6-s*7);let o=Math.atan2(-(n.z-this.p.z),n.x-this.p.x);this.yaw=o,this.pitch=-.03,this.fov=58}this.vy=this.p.y,this.since=0}leave(){let t=this.focus();return this.tr&&(this.tr.ride=0),this.sim.hide=null,this.on=null,this.car.visible=!1,this.veil=0,t}focus(){return{x:this.cam.position.x,y:this.cam.position.y,z:this.cam.position.z}}look(t,e){let n=this.fov/62*.0034;this.yaw+=t*n,this.pitch=Math.max(-1.15,Math.min(1.15,this.pitch+e*n)),this.yv=t*n,this.pv=0}floor(t,e,n){let s=Math.abs(t),r=Math.abs(e),o=this.H;if(r>7.25&&r<9.15&&s>_e[0]-.2&&s<_e[1]+.2){let a=12.9-(Math.max(_e[0],Math.min(_e[1],s))-_e[0])/(_e[1]-_e[0])*5.5;return Math.abs(a-n)<.75||n<9&&s>13.5?a:null}return n>11.5?r>5&&r<11.5&&s<o-6&&!(r>6.9&&r<9.5&&s>_e[0]+.1&&s<_e[1]+.4)?12.9:null:s>o-6||r>11.4||r>6.95&&r<9.45&&s>_e[0]&&s<_e[1]-.3?null:7.4}update(t){this.tm+=t,this.since=(this.since||0)+t;let e=this.on;if((e==="station"||this.near)&&(this.crowd(t),this.bt=(this.bt||0)-t,this.bt<0&&(this.bt=.5,this.boards())),!e)return;let n=this.keys,s=(n.w||n.arrowup?1:0)-(n.s||n.arrowdown?1:0)+this.mv,r=(n.d?1:0)-(n.a?1:0),o=(n.q||n.arrowleft?1:0)-(n.e||n.arrowright?1:0);this.yaw+=o*t*1.5,this.drag||(this.yaw+=this.yv*t*22,this.yv*=Math.exp(-t*6)),this.wh=(this.wh||0)*Math.exp(-t*5);let a=(e==="street"?4.2:e==="coach"?1.7:3.1)*t,c=Math.max(-1.6,Math.min(1.6,s+this.wh)),l=Math.cos(this.yaw),h=Math.sin(this.yaw),u=(l*c+h*r)*a,f=(-h*c+l*r)*a,x=Math.hypot(u,f)>1e-4;this.step=x?(this.step||0)+Math.hypot(u,f):0;let v=this.cam;if(e==="coach"||e==="cab"){let m=this.tr;e==="coach"&&(this.p.x+=u,this.p.z=Math.max(-.6,Math.min(.6,this.p.z+f)),this.p.x>9.1&&(this.n>1?(this.setCoach(this.n-1),this.p.x=-9,this.api.hud()):this.p.x=9.1),this.p.x<-9.1&&(this.n<6?(this.setCoach(this.n+1),this.p.x=9,this.api.hud()):this.p.x=-9.1));let p=m.s+(this.k-2.5)*19.8,d=this.sim.coach(p,m.dir>0?2.1:-2.1),_=d[2]+(m.dir<0?Math.PI:0),g=Math.cos(_),y=Math.sin(_);this.car.position.set(d[0],ms,d[1]),this.car.rotation.set(0,_,0);let b=Math.min(1,m.v/14),M=(Math.sin(this.tm*11)*.004+Math.sin(this.tm*6.3)*.005)*b,T=Math.sin(this.tm*3.1)*.008*b,k=this.p.x,S=this.p.z+T;v.position.set(d[0]+k*g+S*y,ms+this.p.y+M,d[1]-k*y+S*g),this.aim(this.yaw+_);let A=m.dir>0?this.sim.ml-p:p,B=m.dir>0?p:this.sim.ml-p,it=m.st==="wait"?1:Math.max(1-Math.max(0,A-18)/42,1-Math.max(0,B-4)/34);this.veil=Math.max(0,Math.min(1,it));let V=m.done&&m.st!=="dwell",N=m.done&&m.st!=="dwell"?m.dir>0?rr[6]:rr[4]:rr[5],Z=N[0]+m.st;if(this.next.set(Z,(I,j,q)=>{I.fillStyle="#15171c",I.fillRect(0,0,j,q),I.textAlign="center",I.fillStyle="#ff9d3c",pn(I,m.st==="dwell"?"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6":"\u09AA\u09B0\u09C7\u09B0 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8 "+N[0],j/2,q*.36,j-24,48),I.fillStyle="#ffd9a0",pn(I,m.st==="dwell"?"This is Mirpur 10":"Next: "+N[1],j/2,q*.78,j-24,28,600)}),this.nx=N,e==="cab"){let I=Math.round(m.v*3.6),j=m.done?0:Math.max(0,Math.round((this.sim.stop-m.s)*m.dir));this.dash.set(""+I,(q,G,st)=>{q.fillStyle="#10141d",q.fillRect(0,0,G,st),q.textAlign="center",q.fillStyle="#e9fbff",pn(q,this.api.bn(I),G*.36,st*.45,G*.5,150),q.fillStyle="#7fd9b3",pn(q,"\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE",G*.36,st*.85,G*.5,40,600);for(let dt=0;dt<12;dt++)q.fillStyle=dt<I/6?dt>9?"#ef6a5a":"#7fd9b3":"#29303f",q.fillRect(G*.74,st*.9-dt*17,80,12)}),this.dash2.set(N[0]+j+m.st,(q,G,st)=>{q.fillStyle="#10141d",q.fillRect(0,0,G,st),q.textAlign="center",q.fillStyle="#ff9d3c",pn(q,N[0],G/2,st*.3,G-40,72),q.fillStyle="#e9fbff",pn(q,m.st==="dwell"?"\u09A6\u09B0\u099C\u09BE \u0996\u09CB\u09B2\u09BE":j?this.api.bn(j)+" \u09AE\u09BF":"\u099A\u09B2\u099B\u09C7",G/2,st*.72,G-40,62,600)})}}else if(e==="station"){let m=this.p,p=(_,g)=>{let y=this.floor(_,g,m.y);return y===null?!1:(m.x=_,m.z=g,m.y=y,!0)};x&&(p(m.x+u,m.z+f)||p(m.x+u,m.z)||p(m.x,m.z+f)),this.vy+=(m.y-this.vy)*(1-Math.exp(-t*12));let d=this.w(m.x,m.z);v.position.set(d[0],this.vy+1.6+Math.sin(this.step*5)*.018,d[1]),this.aim(this.yaw+this.T.st.r),this.veil=0}else{let m=this.p,p=(d,_)=>{let g=this.T.near(d,_,this.T.edges,16);return g[1]&&g[0]<(g[1].ty<=2?3.3:.5)&&!this.T.inB(d,_)&&!this.T.stalls.some(y=>Math.abs(y.x-d)<1.3&&Math.abs(y.z-_)<1.3&&Math.hypot(y.x-d,y.z-_)<1.15)};if(x){for(let[d,_]of[[m.x+u,m.z+f],[m.x+u,m.z],[m.x,m.z+f]])if(p(d,_)||!p(m.x,m.z)){m.x=d,m.z=_;break}}v.position.set(m.x,2.05+Math.sin(this.step*3.6)*.025,m.z),this.aim(this.yaw),this.veil=0}}aim(t){let e=Math.cos(this.pitch),n=this.cam.position;this.dir=this.dir||new Au,this.dir.set(Math.cos(t)*e,Math.sin(this.pitch),-Math.sin(t)*e),this.cam.up.set(0,1,0),this.cam.lookAt(n.x+this.dir.x,n.y+this.dir.y,n.z+this.dir.z)}};var fa=class{constructor(){this.on=!1,this.c=null,this.t=0,this.next={horn:1.5,bell:3,crow:6,talk:0}}start(){if(!this.c){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=this.out=e.createGain(),s=e.createDynamicsCompressor();n.gain.value=0,s.threshold.value=-20,s.ratio.value=5,n.connect(s),s.connect(e.destination);let r=e.sampleRate*4,o=this.brown=e.createBuffer(2,r,e.sampleRate);for(let m=0;m<2;m++){let p=o.getChannelData(m),d=0;for(let g=0;g<r;g++)d=(d+.02*(Math.random()*2-1))/1.02,p[g]=d*3.4;let _=4e3;for(let g=0;g<_;g++){let y=g/_;p[g]=p[g]*y+p[r-_+g]*(1-y)}}let a=this.white=e.createBuffer(1,e.sampleRate,e.sampleRate),c=a.getChannelData(0);for(let m=0;m<c.length;m++)c[m]=Math.random()*2-1;let l=e.createBuffer(2,e.sampleRate*1.6,e.sampleRate);for(let m=0;m<2;m++){let p=l.getChannelData(m);for(let d=0;d<p.length;d++)p[d]=(Math.random()*2-1)*Math.pow(1-d/p.length,3.2)*(d<900?d/900:1)}let h=this.rv=e.createConvolver();h.buffer=l;let u=e.createGain();u.gain.value=.55,h.connect(u),this.bus=e.createGain(),this.mute=e.createBiquadFilter(),this.mute.type="lowpass",this.mute.frequency.value=9e3,this.bus.connect(this.mute),this.mute.connect(n),u.connect(this.mute);let f=(m,p,d,_,g,y=this.bus)=>{let b=e.createBufferSource();b.buffer=m,b.loop=!0;let M=e.createBiquadFilter();M.type=p,M.frequency.value=d,M.Q.value=_;let T=e.createGain();return T.gain.value=g,b.connect(M),M.connect(T),T.connect(y),b.start(0,Math.random()*3),{a:M,v:T}};this.low=f(o,"lowpass",260,.4,.5),this.mid=f(o,"bandpass",720,.5,.24),this.people=f(o,"bandpass",1350,.9,.1),this.rail=f(o,"bandpass",420,.8,0,n),this.whine=e.createOscillator(),this.whine.type="triangle",this.whine.frequency.value=180,this.wg=e.createGain(),this.wg.gain.value=0,this.whine.connect(this.wg),this.wg.connect(n),this.whine.start(),this.rot=f(o,"lowpass",520,.7,0,n);let x=e.createOscillator();x.type="sawtooth",x.frequency.value=13;let v=this.rl=e.createGain();v.gain.value=0,x.connect(v),v.connect(this.rot.v.gain),x.start(),this.jet=f(o,"bandpass",640,.4,0,n)}this.c.resume(),this.on=!0,this.fade(.5,2.2)}stop(){this.on=!1,this.fade(0,.4),setTimeout(()=>{!this.on&&this.c&&this.c.suspend()},600)}fade(t,e){if(!this.c)return;let n=this.out.gain,s=this.c.currentTime;n.cancelScheduledValues(s),n.setValueAtTime(n.value,s),n.linearRampToValueAtTime(t,s+e)}tone(t,e){let n=this.c,s=n.currentTime+(e.at||0),r=n.createGain(),o=n.createStereoPanner?n.createStereoPanner():null,a=n.createBiquadFilter();a.type="lowpass",a.frequency.value=e.lp||2400,r.gain.setValueAtTime(0,s),r.gain.linearRampToValueAtTime(e.g,s+(e.a||.015)),r.gain.setValueAtTime(e.g,s+e.d-(e.r||.05)),r.gain.exponentialRampToValueAtTime(4e-4,s+e.d);for(let c of t){let l=n.createOscillator();l.type=e.type||"square",l.frequency.setValueAtTime(c,s),e.to&&l.frequency.linearRampToValueAtTime(c*e.to,s+e.d);let h=n.createGain();h.gain.value=1/t.length,l.connect(h),h.connect(a),l.start(s),l.stop(s+e.d+.05)}a.connect(r),o?(o.pan.value=e.pan??Math.random()*1.5-.75,r.connect(o),o.connect(e.dry?this.out:this.bus),o.connect(this.rv)):(r.connect(this.bus),r.connect(this.rv))}horn(t){let e=Math.random(),n=.012+t*.022,s=Math.random()*1.6-.8,r=1+(Math.random()-.5)*.08;if(e<.38)for(let o=0,a=1+(Math.random()*3|0);o<a;o++)this.tone([402*r,508*r],{g:n,d:.13+Math.random()*.12,at:o*.24,pan:s,lp:1900,type:"sawtooth"});else if(e<.7)for(let o=0,a=2+(Math.random()*2|0);o<a;o++)this.tone([620*r],{g:n*.8,d:.1,at:o*.17,pan:s,lp:1700});else if(e<.9)this.tone([233*r,294*r],{g:n*1.25,d:.55+Math.random()*.5,pan:s,lp:1100,type:"sawtooth",a:.04,r:.12});else for(let o=0;o<4;o++)this.tone([[470,590][o%2]*r],{g:n*.7,d:.2,at:o*.2,pan:s,lp:1500})}bell(t){let e=Math.random()*1.6-.8,n=.008+t*.02,s=2300+Math.random()*500;for(let r=0;r<4+(Math.random()*4|0);r++)this.tone([s,s*2.76],{type:"sine",g:n*(1-r*.08),d:.34,a:.002,r:.32,at:r*.085,pan:e,lp:9e3})}crow(){let t=Math.random()*1.8-.9,e=1+(Math.random()*3|0);for(let n=0;n<e;n++)this.tone([690,731,1385],{type:"sawtooth",g:.012,d:.26,a:.03,r:.12,to:.8,at:n*.42,pan:t,lp:2100})}cricket(){let t=Math.random()*1.8-.9;for(let e=0;e<5;e++)this.tone([4350+Math.random()*120],{type:"sine",g:.0045,d:.045,a:.008,r:.025,at:e*.062,pan:t,lp:9e3})}chime(){this.on&&[659,523,587,392].forEach((t,e)=>this.tone([t,t*2.01],{type:"sine",g:.05,d:.9,a:.006,r:.8,at:e*.32,pan:0,dry:1,lp:5e3}))}update(t,e){if(!this.on||!this.c)return;let n=this.c.currentTime,s=(c,l,h=.35)=>c.setTargetAtTime(l,n,h),r=e.near,o=e.night;s(this.mute.frequency,e.inside==="car"?520:e.inside==="hall"?1800:9e3);let a=e.inside==="car"?.55:1;s(this.low.v.gain,(.26+r*.34)*(1-o*.35)*a),s(this.mid.v.gain,(.05+r*.2)*(1-o*.45)*a),s(this.people.v.gain,(.015+r*.12+(e.inside==="hall"?.22:0))*(1-o*.5)),s(this.rail.v.gain,Math.min(.6,e.rail*.55)),s(this.wg.gain,e.inside==="car"?.006+e.v*.0012:e.rail*.006),s(this.whine.frequency,110+e.v*23,.15),s(this.rail.a.frequency,260+e.v*34),s(this.rot.v.gain,e.heli*.42),s(this.rl.gain,e.heli*.4),s(this.jet.v.gain,e.jet*.55);for(let c in this.next)this.next[c]-=t;this.next.horn<0&&(this.horn(r),this.next.horn=(1.2+Math.random()*6.5)*(1+o*1.6)*(1.5-r*.6)),this.next.bell<0&&(this.bell(r),this.next.bell=4+Math.random()*9+o*9),this.next.crow<0&&(o>.5?this.cricket():this.crow(),this.next.crow=o>.5?.7+Math.random()*1.6:7+Math.random()*15)}};xe.enabled=!1;var ce=i=>document.querySelector(i),vi=i=>[...document.querySelectorAll(i)],ke=document.documentElement,pa=matchMedia("(pointer:coarse)").matches,ma=Math.min(innerWidth,innerHeight)<620,ki=pa||ma,si=matchMedia("(prefers-reduced-motion:reduce)").matches,ga=(i,t)=>{try{return localStorage.getItem(i)||t}catch{return t}},da=(i,t)=>{try{localStorage.setItem(i,t)}catch{}},Gr=ga("town-lang",(navigator.languages||[]).some(i=>/^bn/i.test(i))?"bn":"en"),wt=(i,t)=>Gr==="bn"?i:t,qe=i=>Gr==="bn"?Pn(i):String(i),Hi=ce("#stage"),xn=ce("#c"),xa=ce("#load"),Tx=23.80695,Ax=90.36865,Vr=i=>{try{/fardinraafi\.com$/.test(location.hostname)&&navigator.sendBeacon&&navigator.sendBeacon("/api/track",new Blob([JSON.stringify({e:i})],{type:"application/json"}))}catch{}},Wr=null;try{Wr=xn.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"})}catch{}Wr?Rx().catch(i=>{console.error(i),ke.classList.add("no3d"),xa.remove()}):(ke.classList.add("no3d"),xa.remove());async function Rx(){let i=document.fonts?Promise.race([Promise.all(['700 40px "Hind Siliguri"','600 40px "Hind Siliguri"'].map(P=>document.fonts.load(P,"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6 Mirpur"))),new Promise(P=>setTimeout(P,4e3))]):0,t=await(await fetch(xn.dataset.src)).json();await i,await new Promise(P=>setTimeout(P,30));let e=new Sr({canvas:xn,context:Wr,antialias:!1});e.outputColorSpace=Vn,e.info.autoReset=!0,e.shadowMap.enabled=!0,e.shadowMap.type=Tr,e.shadowMap.autoUpdate=!1;let n=new Ui,s=new en(32,1,2,4e3),r=new ee("#f3ecdc"),o=new ee("#171c36");n.background=r.clone();let a=new Ho("#fff1dc",Math.PI*1.08);a.position.set(-420,620,380),a.target.position.set(-70,0,-35),a.castShadow=!0;let c=a.shadow.camera;c.left=-760,c.right=760,c.top=620,c.bottom=-620,c.near=50,c.far=1700,a.shadow.mapSize.set(ki?2048:4096,ki?2048:4096),a.shadow.bias=-6e-4,a.shadow.normalBias=.9,n.add(a,a.target);let l=Su(n,t,ki),h=new oa(n,l,t,ki),u=new Zo(e,0),f=ki;{let P=Wr.getExtension("WEBGL_debug_renderer_info"),D=P?String(Wr.getParameter(P.UNMASKED_RENDERER_WEBGL)):"";ki||(f=!/nvidia|geforce|rtx|radeon rx|apple m|apple gpu|arc\(tm\)|arc a/i.test(D))}u.aa(f?0:4);{let P=new Ys(e);n.environment=P.fromScene(new $o(e),.04).texture,P.dispose()}let x=ga("town-hq",f?"0":"1")==="1",v=P=>{x=P,da("town-hq",P?"1":"0"),u.bloom=P,e.shadowMap.type=P?Dc:Tr,a.shadow.radius=P?4:1,n.traverse(et=>{et.material&&!Array.isArray(et.material)&&(et.material.needsUpdate=!0)}),e.shadowMap.needsUpdate=!0;let D=ce("#b-hq");D&&(D.setAttribute("aria-pressed",P),D.dataset.q=P?"HD":"SD"),Z=1};{let P=new oe(new ti(1900,1850).rotateX(-Math.PI/2),new Ge({transparent:!0,depthWrite:!1,uniforms:{uN:Ae.uN},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float uN;void main(){vec2 q=max(abs(v)-vec2(.60,.58),0.);float d=1.-smoothstep(0.,.17,length(q));gl_FragColor=vec4(mix(vec3(.52,.46,.42),vec3(.03,.04,.10),uN),d*.36);}",blending:Ar,blendSrc:Qi,blendDst:ts,blendSrcAlpha:Rr,blendDstAlpha:Js}));P.position.set(-55,-27.5,-18),P.renderOrder=-20,n.add(P)}let m=new Yo(s,xn);Object.assign(m,{enableDamping:!0,dampingFactor:.08,minDistance:16,maxDistance:2300,maxPolarAngle:1.47,minPolarAngle:.05,zoomSpeed:1.1,rotateSpeed:.55,panSpeed:.9,screenSpacePanning:!1,zoomToCursor:!1}),m.mouseButtons={LEFT:Xn.ROTATE,MIDDLE:Xn.DOLLY,RIGHT:Xn.PAN},m.touches={ONE:ni.ROTATE,TWO:ni.DOLLY_PAN};let p=0,d=0,_=0;Hi.addEventListener("wheel",P=>{if(P.target!==xn)return;P.preventDefault(),P.stopPropagation();let D=Math.max(-160,Math.min(160,P.deltaY*(P.deltaMode?32:1)));if(V.on){V.wh=Math.max(-2.2,Math.min(2.2,(V.wh||0)-D*.012));return}G&&!G.b.live&&(G=null,m.enabled=!0);let et=Hi.getBoundingClientRect();d=P.clientX-et.left,_=P.clientY-et.top,p=Math.max(-1.4,Math.min(1.4,p+D*.0017)),ke.classList.add("used")},{capture:!0,passive:!1});let g=1,y=1,b=1,M=Math.min(devicePixelRatio||1,ki?1.75:2),T=(P,D,et,Et,vt,mt)=>{let Tt=Et*Math.PI/180,Gt=vt*Math.PI/180;return{t:new z(P,D,et),p:new z(P+Math.sin(Tt)*Math.cos(Gt)*mt,D+Math.sin(Gt)*mt,et+Math.cos(Tt)*Math.cos(Gt)*mt)}},k=()=>Math.max(1,1.28/(g/y)),S=()=>T(g/y<.8?-14:-34,0,g/y<.8?-30:-46,30,g/y<.8?44:35,430*(g/y<.8?1.35:Math.max(1,1.6/(g/y)))),A=()=>T(g/y>1.3?-118:-70,0,g/y<.8?-60:34,24,g/y<.8?46:39,1760*(g/y<.8?Math.min(1.16,k()):k())),B=()=>{let P=Hi.getBoundingClientRect();g=Math.max(1,P.width),y=Math.max(1,Hi.clientHeight),s.aspect=g/y,s.updateProjectionMatrix(),e.setPixelRatio(b),e.setSize(g,y,!1),u.size(Math.round(g*b),Math.round(y*b),b),Z=1},it=()=>{try{let P=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZone:"Asia/Dhaka"}).format(new Date).split(":");return[+P[0],+P[1]]}catch{return[10,10]}},V=new ha(n,l,h,t,s,{lite:ki,bn:Pn,dhaka:it,hud:()=>_t()}),N=new fa,Z=1;b=M,B(),v(x);{let P=ce("#b-hq");P&&(P.onclick=()=>v(!x))}addEventListener("resize",B);let I=A();s.position.copy(I.p),m.target.copy(I.t),m.update();let j=!0,q=0,G=null,st=(P,D=1500,et)=>{G={a:{t:m.target.clone(),p:s.position.clone()},b:P,k:0,ms:si?1:D,cb:et},m.enabled=!1},dt=P=>P<.5?4*P*P*P:1-Math.pow(-2*P+2,3)/2,bt=()=>{try{return+new Intl.DateTimeFormat("en-GB",{hour:"numeric",hourCycle:"h23",timeZone:"Asia/Dhaka"}).format(new Date)}catch{return 12}},Q=0,gt=0,Pt=(P,D)=>{gt=P?1:0,D&&(Q=gt),ke.classList.toggle("night",!!P),ce("#b-day").setAttribute("aria-pressed",!!P),Z=1};{let P=bt();Pt(P<6||P>=18,1)}let Ot=ce("#live"),zt="",qt=()=>{let P=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Dhaka"}).format(new Date),[D]=h.nextTrain(),et=D<=0?wt("\u099F\u09CD\u09B0\u09C7\u09A8 \u098F\u0996\u09A8 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7","train at the platform"):wt(`\u09AA\u09B0\u09C7\u09B0 \u09AE\u09C7\u099F\u09CD\u09B0\u09CB ${Pn(Math.round(D))} \u09B8\u09C7\u0995\u09C7\u09A8\u09CD\u09A1\u09C7`,`next metro in ${Math.round(D)} s`);Ot.textContent=wt(`\u09A2\u09BE\u0995\u09BE\u09AF\u09BC \u098F\u0996\u09A8 ${Pn(P)}, \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09AF\u09BC ${Pn(h.V.length)}\u099F\u09BF \u0997\u09BE\u09A1\u09BC\u09BF \u0993 ${Pn(h.P.length)} \u099C\u09A8 \u09AE\u09BE\u09A8\u09C1\u09B7, ${et}`,`${P} in Dhaka, ${h.V.length} vehicles and ${h.P.length} people out, ${et}`)};setInterval(()=>{ne&&qt()},1e3);let Jt=ce("#marks"),kt=Nn.map(P=>{let D=document.createElement("button");return D.className="mk",D.type="button",D.innerHTML=`<i>${Pn(P.n)}</i><span></span>`,D.onclick=()=>Y(P.id),Jt.append(D),{l:P,b:D,v:new z(P.x,P.h,P.z)}}),le=()=>kt.forEach(P=>{P.b.lastChild.textContent=wt(...P.l.t),P.b.setAttribute("aria-label",P.l.t.join(", "))}),J=new z,Rt=null,It=!1,Kt=ce("#card"),Dt=new Set(JSON.parse(ga("town-dogs","[]")||"[]")),pe=new z,te=(P,D)=>{let et=l.near(P,D,l.edges.filter(Et=>Et.n>=0),30);return et[1]&&et[0]<6?l.names[et[1].n]:null},L=(P,D)=>{let et=null,Et=1e9;for(let vt of Nn){let mt=Math.hypot(vt.x-P,vt.z-D);mt<Et&&(Et=mt,et=vt)}return[et,Et]},E=(P,D)=>`<div><dt>${P}</dt><dd>${D}</dd></div>`,rt=0,St="";function Mt(P){if(!Rt)return;let D=Rt,et,Et="",vt=[],mt="",Tt="",Gt="",Nt=te(D.x,D.z),[Ht,de]=L(D.x,D.z),Be=Nt?wt(Nt[0]||Nt[1],Nt[1]):wt(Ht.t[0]+"\u09B0 \u0995\u09BE\u099B\u09C7","near "+Ht.t[1]);if(D.kind==="v"){let Le=ii[D.k];et=wt(Le[0],Le[1]),mt=`<p class="plate" style="background:${D.plate[2]};color:${D.plate[3]}"><span>${D.plate[0]}</span><b>${D.plate[1]}</b></p>`;let an=Math.round(D.v*3.6);vt=[[wt("\u0997\u09A4\u09BF","Speed"),`<b id="spd">${qe(an)}</b> ${wt("\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE","km/h")}`],[wt("\u098F\u0996\u09A8 \u0986\u099B\u09C7","Now on"),Be],[wt("\u09AF\u09BE\u099A\u09CD\u099B\u09C7","Heading for"),D.to?wt(D.to[1],D.to[2]):D.dst>=0&&l.names[D.dst]?wt(l.names[D.dst][0]||l.names[D.dst][1],l.names[D.dst][1]):wt("\u09AA\u09BE\u09B6\u09C7\u09B0 \u0997\u09B2\u09BF","a side lane")],[wt("\u09AF\u09BE\u09A4\u09CD\u09B0\u09C0","On board"),qe(D.pax)],[wt("\u099A\u09B2\u09C7\u099B\u09C7","Travelled"),w(D.trip)]],Et=an<1?wt("\u099C\u09CD\u09AF\u09BE\u09AE\u09C7 \u09A6\u09BE\u0981\u09A1\u09BC\u09BF\u09AF\u09BC\u09C7","stuck in traffic"):wt("\u099A\u09B2\u099B\u09C7","moving")}else if(D.kind==="p")et=wt("\u09AA\u09A5\u099A\u09BE\u09B0\u09C0","Passer-by"),Et=wt(...D.act),vt=[[wt("\u098F\u0996\u09A8 \u0986\u099B\u09C7\u09A8","Now on"),Be],[wt("\u09B9\u09C7\u0981\u099F\u09C7\u099B\u09C7\u09A8","Walked"),w(D.trip)]];else if(D.kind==="d")et=wt(D.n[0],D.n[1]),Et=wt(...D.acts[D.st]),vt=[[wt("\u098F\u09B2\u09BE\u0995\u09BE","Patch"),wt(Ht.t[0],Ht.t[1])],[wt("\u0998\u09C1\u09B0\u09C7\u099B\u09C7","Wandered"),w(D.trip)],[wt("\u0995\u09C1\u0995\u09C1\u09B0 \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8","Dogs found"),`${qe(Dt.size)} / ${qe(9)}`]],Dt.size===9&&(Et=wt("\u09B8\u09AC\u09BE\u0987\u0995\u09C7 \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8! \u09AA\u09BE\u09A1\u09BC\u09BE\u09B0 \u0995\u09C1\u0995\u09C1\u09B0\u09C7\u09B0\u09BE \u0986\u09AA\u09A8\u09BE\u0995\u09C7 \u099A\u09BF\u09A8\u09C7 \u09AB\u09C7\u09B2\u09C7\u099B\u09C7\u0964","You found all nine. The whole para knows you now."));else if(D.kind==="s"){let Le=D.q,an=t.kinds[Le[2]];et=wt(Le[3]||Le[4],Le[4]||Le[3]),Et=Le[3]&&Le[4]?wt(Le[4],Le[3]):"",vt=[[wt("\u09A7\u09B0\u09A8","Type"),wt(an[0],an[1])],[wt("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Road"),Be]],Tt=wt("\u09A8\u09BE\u09AE\u099F\u09BE \u0993\u09AA\u09C7\u09A8\u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u099F\u09AE\u09CD\u09AF\u09BE\u09AA \u09A5\u09C7\u0995\u09C7 \u09A8\u09C7\u0993\u09AF\u09BC\u09BE\u0964 \u09A6\u09CB\u0995\u09BE\u09A8 \u09AC\u09A6\u09B2\u09C7 \u0997\u09BF\u09AF\u09BC\u09C7 \u09A5\u09BE\u0995\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964","The name comes from OpenStreetMap. The shop may have changed since.")}else if(D.kind==="h")et=wt(D.n[0],D.n[1]),Et=wt(D.n[2],D.n[3]),vt=[[wt("\u09AB\u09C1\u099F\u09AA\u09BE\u09A4","Footpath"),Be]],Tt=wt("\u09A6\u09CB\u0995\u09BE\u09A8\u0997\u09C1\u09B2\u09CB \u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6-\u098F\u09B0 \u09AB\u09C1\u099F\u09AA\u09BE\u09A4\u09C7\u09B0 \u09AE\u09A4\u09CB \u0995\u09B0\u09C7 \u09B8\u09BE\u099C\u09BE\u09A8\u09CB, \u0995\u09CB\u09A8\u09CB \u09A8\u09BF\u09B0\u09CD\u09A6\u09BF\u09B7\u09CD\u099F \u09A6\u09CB\u0995\u09BE\u09A8 \u09A8\u09AF\u09BC\u0964","Set out the way the Mirpur 10 footpath looks, not a particular stall.");else if(D.kind==="a"){et=wt(...D.op),Et=D.st==="fly"?wt(...D.job):wt("\u09A8\u09C7\u09AE\u09C7 \u0997\u09C7\u099B\u09C7","landed");let Le=[["\u09AA\u09C2\u09B0\u09CD\u09AC","east"],["\u0989\u09A4\u09CD\u09A4\u09B0-\u09AA\u09C2\u09B0\u09CD\u09AC","north-east"],["\u0989\u09A4\u09CD\u09A4\u09B0","north"],["\u0989\u09A4\u09CD\u09A4\u09B0-\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","north-west"],["\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","west"],["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3-\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","south-west"],["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3","south"],["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3-\u09AA\u09C2\u09B0\u09CD\u09AC","south-east"]][(Math.round(D.h/.7854)%8+8)%8];mt=`<p class="plate" style="background:${D.col};color:#fff"><span>${wt("\u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09C7\u09B6\u09A8","Registration")} *</span><b>${D.reg}</b></p>`,vt=[[wt("\u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),`${qe(Math.round(D.y))} ${wt("\u09AE\u09BF","m")}`],[wt("\u0997\u09A4\u09BF","Speed"),`${qe(Math.round(D.v*3.6))} ${wt("\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE","km/h")}`],[wt("\u09AF\u09BE\u099A\u09CD\u099B\u09C7","Heading"),wt(...Le)],...D.crew.map(an=>[wt(an[0],an[1]),`${wt(an[2],an[3])}<small>${wt("\u09AC\u09CD\u09AF\u09BE\u099C","Badge")} ${Gr==="bn"?an[4]:an[4].replace(/[০-৯]/g,Ru=>"\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF".indexOf(Ru))}</small>`])],Tt=wt("* \u0995\u09BE\u09B2\u09CD\u09AA\u09A8\u09BF\u0995\u0964 \u09A8\u09BE\u09AE, \u09AC\u09CD\u09AF\u09BE\u099C \u0986\u09B0 \u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09C7\u09B6\u09A8 \u09A8\u09AE\u09CD\u09AC\u09B0 \u09AC\u09BE\u09A8\u09BE\u09A8\u09CB, \u09AC\u09BE\u09B8\u09CD\u09A4\u09AC\u09C7\u09B0 \u0995\u09BE\u09B0\u0993 \u09A8\u09AF\u09BC\u0964","* Fictional (kalponik). Names, badges and registration are made up and belong to no real person or aircraft.")}else et=wt("\u09AE\u09C7\u099F\u09CD\u09B0\u09CB\u09B0\u09C7\u09B2, \u098F\u09AE\u0986\u09B0\u099F\u09BF \u09B2\u09BE\u0987\u09A8 \u09EC","Metro, MRT Line 6"),Et=D.st==="dwell"?wt("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7 \u09A6\u09BE\u0981\u09A1\u09BC\u09BF\u09AF\u09BC\u09C7","stopped at Mirpur 10"):wt("\u099A\u09B2\u099B\u09C7","moving"),vt=[[wt("\u0997\u09A4\u09BF","Speed"),`<b>${qe(Math.round(D.v*3.6))}</b> ${wt("\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE","km/h")}`],[wt("\u09AF\u09BE\u099A\u09CD\u099B\u09C7","Heading for"),D.dir>0?wt("\u0995\u09BE\u099C\u09C0\u09AA\u09BE\u09A1\u09BC\u09BE","Kazipara"):wt("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E7","Mirpur 11")],[wt("\u09AF\u09BE\u09A4\u09CD\u09B0\u09C0","On board"),qe(D.pax)]],Gt=`<div class="bogie"><p>${wt("\u0995\u09CB\u09A8 \u0995\u09CB\u099A\u09C7 \u0989\u09A0\u09AC\u09C7\u09A8?","Which coach?")}</p><button type="button" data-cab>${wt("\u099A\u09BE\u09B2\u0995","Driver")}</button>${[1,2,3,4,5,6].map(Le=>`<button type="button" data-n="${Le}"${Le===1?' class="w"':""}>${qe(Le)}</button>`).join("")}</div>`;let je=`${mt}<h2>${et}</h2><p class="st">${Et}</p><dl>${vt.map(Le=>E(...Le)).join("")}</dl>${Gt}${Tt?`<p class="note">${Tt}</p>`:""}`,Zn=D.kind==="t"?je.replace(/<b>.*?<\/b>/,""):je;if(D.kind!=="t"||St!==Zn)ce("#card-b").innerHTML=je,St=Zn;else{let Le=ce("#card-b dd b"),an=je.match(/<dd><b>(.*?)<\/b>/);Le&&an&&(Le.textContent=an[1])}ce("#c-follow").hidden=D.kind==="s"||D.kind==="h"||V.on,ce("#c-follow").textContent=It?wt("\u099B\u09C7\u09A1\u09BC\u09C7 \u09A6\u09BF\u09A8","Stop following"):wt("\u09AA\u09BF\u099B\u09C1 \u09A8\u09BF\u09A8","Follow"),ce("#c-next").textContent=wt("\u09AA\u09B0\u09C7\u09B0\u099F\u09BF","Next")}let w=P=>P<1e3?`${qe(Math.round(P))} ${wt("\u09AE\u09BF","m")}`:`${qe((P/1e3).toFixed(1))} ${wt("\u0995\u09BF\u09AE\u09BF","km")}`;ce("#card-b").addEventListener("click",P=>{let D=P.target.closest("button");if(!D||!Rt)return;let et=Rt;D.dataset.n?W("coach",{train:et,n:+D.dataset.n}):W("cab",{train:et})});function O(P,D=!0){if(rn&&nt(!0),lt(!1),St="",Rt=P,Kt.hidden=!P,ke.classList.toggle("carded",!!P),!P){It=!1;return}if(P.kind==="d"&&!Dt.has(P.id)&&(Dt.add(P.id),da("town-dogs",JSON.stringify([...Dt])),$()),P.kind==="s"||P.kind==="h"){if(It=!1,!V.on){let et=P.kind==="s"?[P.nx,P.nz]:[Math.cos(P.h),-Math.sin(P.h)],Et=P.kind==="s"?P.y:1.2,vt=P.kind==="s"?17:10,mt=P.kind==="s"?.32:.5;st({t:new z(P.x,Et,P.z),p:new z(P.x+(et[0]+et[1]*mt)*vt,Et+vt*.34,P.z+(et[1]-et[0]*mt)*vt)},1300)}}else H(D&&!V.on);Mt()}function H(P){if(It=P&&!!Rt,It){let D=Rt,et=(D.y||0)+1.4,Et=D.kind==="a"?D.ty==="heli"?52:120:D.kind==="t"?95:D.kind==="v"?D.k==="bus"||D.k==="truck"?42:26:D.kind==="d"?14:18;g/y<.8&&(D.kind==="a"||D.kind==="t")&&(Et*=1.55),j=!0;let vt=D.kind==="a"?D.h+2.3:D.kind==="t"?D.h+2.5:D.h+Math.PI+.42,mt=new z(Math.cos(vt),0,-Math.sin(vt)),Tt=D.kind==="a"?.36:D.kind==="t"?.42:.52,Gt={t:new z(D.x,et,D.z),p:new z(D.x+mt.x*Math.cos(Tt)*Et,et+Math.sin(Tt)*Et,D.z+mt.z*Math.cos(Tt)*Et)};Gt.live=D,st(Gt,1300)}Mt()}ce("#c-follow").onclick=()=>H(!It),ce("#c-close").onclick=()=>O(null),ce("#c-next").onclick=X;function X(){if(!Rt)return O(h.V.find(Et=>Et.k==="rick"&&Et.v>1)||h.V[0]);let P=Rt.kind==="v"?h.V:Rt.kind==="p"?h.P:Rt.kind==="d"?h.dogs:Rt.kind==="s"?l.shops:Rt.kind==="h"?l.stalls:Rt.kind==="a"?h.air.filter(Et=>Et.st==="fly"||Et===Rt):h.trains.filter(Et=>Et.st!=="wait");if(!P.length)return;let D=P.indexOf(Rt),et=Rt.kind==="v"?Rt.k:0;for(let Et=1;Et<=P.length;Et++){let vt=P[(D+Et)%P.length];if(!et||vt.k===et){O(vt);return}}}let $=()=>{ce("#b-dog b").textContent=`${qe(Dt.size)}/${qe(9)}`,ce("#b-dog").setAttribute("aria-label",wt(`\u09AA\u09A5\u09C7\u09B0 \u0995\u09C1\u0995\u09C1\u09B0 \u0996\u09C1\u0981\u099C\u09C1\u09A8, \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8 ${Dt.size} / \u09EF`,`Find the street dogs, ${Dt.size} of 9 found`))};ce("#b-dog").onclick=()=>{let P=h.dogs.filter(D=>!Dt.has(D.id));O((P.length?P:h.dogs)[Math.random()*(P.length||9)|0])};let ut=ce("#veil"),F=ce("#ride"),ft=0,R=P=>{lt(!1),ut.classList.add("on"),clearTimeout(ft),ft=setTimeout(()=>{P(),ft=setTimeout(()=>ut.classList.remove("on"),140)},si?30:280)};function W(P,D={}){R(()=>{O(null),rn&&nt(!0),G=null,It=!1,m.enabled=!1,V.enter(P,D),ke.classList.add("inside"),ke.dataset.in=P,Ke.hidden=!0,_t(),history.replaceState(null,"","#"+{coach:"coach",cab:"driver",station:"station",street:"footpath"}[P])}),Vr("tool:town-"+P)}function ct(){R(()=>{let P=V.on,D=V.tr,et=V.leave();ke.classList.remove("inside"),delete ke.dataset.in,O(null),s.up.set(0,1,0),m.enabled=!0;let Et=P==="coach"||P==="cab"?T(D.x,13,D.z,58,26,150):P==="station"?T(l.st.cx,6,l.st.cz,58,28,190):T(et.x,0,et.z,28,40,120);m.target.copy(Et.t),s.position.copy(Et.p),j=!0,history.replaceState(null,"",location.pathname),_t()})}let K=null,ot=(P,D,et,Et,vt="")=>`<button type="button" data-k="${P}"${Et!==void 0?` aria-pressed="${!!Et}"`:""}${vt?` class="${vt}"`:""}>${wt(D,et)}</button>`;function _t(){let P=V.on;if(!P){F.hidden=!0;return}F.hidden=!1;let D="";P==="coach"||P==="cab"?D=`<span class="g"><em>${wt("\u0995\u09CB\u099A","Coach")}</em>${ot("cab","\u099A\u09BE\u09B2\u0995","Driver",P==="cab")}${[1,2,3,4,5,6].map(et=>`<button type="button" data-n="${et}" aria-pressed="${P==="coach"&&V.n===et}" aria-label="${wt("\u0995\u09CB\u099A","Coach")} ${qe(et)}">${qe(et)}</button>`).join("")}</span><span class="g">${P==="coach"?ot("l","\u09AC\u09BE\u0981 \u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Left window")+ot("r","\u09A1\u09BE\u09A8 \u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Right window"):""}${ot("off","\u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7 \u09A8\u09BE\u09AE\u09C1\u09A8","Get off here",void 0,"dw")}</span>`:P==="station"?D=`<span class="g">${ot("hall","\u099F\u09BF\u0995\u09BF\u099F \u0998\u09B0","Ticket hall",V.at==="hall")}${ot("ticket","\u099F\u09BF\u0995\u09BF\u099F \u09AE\u09C7\u09B6\u09BF\u09A8","Ticket machines",V.at==="ticket")}${ot("south","\u09AE\u09A4\u09BF\u099D\u09BF\u09B2\u09C7\u09B0 \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE","Motijheel platform",V.at==="south")}${ot("north","\u0989\u09A4\u09CD\u09A4\u09B0\u09BE\u09B0 \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE","Uttara platform",V.at==="north")}</span><span class="g">${ot("board",K?"\u099F\u09CD\u09B0\u09C7\u09A8 \u098F\u09B2\u09C7\u0987 \u0989\u09A0\u09AC\u09C7\u09A8":"\u099F\u09CD\u09B0\u09C7\u09A8\u09C7 \u0989\u09A0\u09C1\u09A8",K?"Boarding when it stops":"Board the train",!!K)}</span>`:D=`<span class="g">${ot("stall","\u09AA\u09B0\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","Next stall")}${ot("st","\u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7 \u09A2\u09C1\u0995\u09C1\u09A8","Into the station")}</span>`,F.innerHTML=D+ot("x","\u09AE\u09BE\u09A8\u099A\u09BF\u09A4\u09CD\u09B0\u09C7 \u09AB\u09BF\u09B0\u09C1\u09A8","Back to the map",void 0,"out"),ce("#say").dataset.k=""}F.addEventListener("click",P=>{let D=P.target.closest("button");if(!D)return;let et=D.dataset.k;if(ue(),D.dataset.n)return R(()=>{V.enter("coach",{train:V.tr,n:+D.dataset.n}),_t()});if(et==="cab")return W("cab",{train:V.tr});if(et==="l"||et==="r"){let Et=Math.PI/2*(et==="l"?1:-1);return R(()=>{V.p.set(.3,V.p.y,et==="l"?.35:-.35),V.yaw=Et,V.pitch=-.06})}if(et==="off")return W("station",{at:V.tr.dir>0?"south":"north"});if(et==="x")return K=null,ct();if(et==="st")return W("station");if(et==="stall"){let Et=l.stalls.filter(mt=>Math.hypot(mt.x+4,mt.z+16)<230),vt=Et.indexOf(V.stall);return V.stall=Et[(vt+1+(Math.random()*6|0))%Et.length],R(()=>V.enter("street",{stall:V.stall}))}if(et==="board"){let Et=V.p.y>11.5?V.p.z<0?1:-1:h.eta(1)<h.eta(-1)?1:-1;if(K=K?null:{dir:Et},K){let vt=h.trains[Et>0?0:1];if(vt.st==="wait"&&(vt.t=Math.min(vt.t,.1)),V.p.y<11.5)return R(()=>{V.enter("station",{at:Et>0?"south":"north"}),_t()})}return _t()}R(()=>{V.enter("station",{at:et}),_t()})});let yt="";function pt(){let P=V.on,D=ce("#say"),et="";if(P==="coach"||P==="cab"){let Et=V.tr,vt=Et.st+Et.done;ke.classList.toggle("dwell",Et.st==="dwell"),vt!==yt&&(Et.st==="dwell"&&N.chime(),yt=vt);let mt=Et.dir>0?["\u09AE\u09A4\u09BF\u099D\u09BF\u09B2","Motijheel"]:["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0","Uttara North"],Tt=V.nx||rr[5];et=V.veil>.7?wt("\u09AE\u09CD\u09AF\u09BE\u09AA \u098F\u0996\u09BE\u09A8\u09C7\u0987 \u09B6\u09C7\u09B7\u0964 \u099F\u09CD\u09B0\u09C7\u09A8 \u0986\u09AC\u09BE\u09B0 \u0998\u09C1\u09B0\u09C7 \u0986\u09B8\u099B\u09C7\u0964","The map ends here. The train is coming round again."):Et.st==="dwell"?wt("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6\u0964 \u09A6\u09B0\u099C\u09BE \u09AC\u09BE\u0981 \u09A6\u09BF\u0995\u09C7 \u0996\u09C1\u09B2\u09C7\u099B\u09C7\u0964","Mirpur 10. Doors are open on the left."):wt(`\u09AA\u09B0\u09C7\u09B0 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8 ${Tt[0]}, ${Pn(Math.round(Et.v*3.6))} \u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE`,`Next station ${Tt[1]}, ${Math.round(Et.v*3.6)} km/h`),P==="coach"&&V.n===1&&(et+=wt(" \xB7 \u09AE\u09B9\u09BF\u09B2\u09BE \u0995\u09CB\u099A"," \xB7 women's coach"))}else if(P==="station"){let Et=h.eta(1),vt=h.eta(-1),mt=Tt=>Tt<=0?wt("\u098F\u0996\u09A8 \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE\u09C7","at the platform"):wt(`${Pn(Math.round(Tt))} \u09B8\u09C7\u0995\u09C7\u09A8\u09CD\u09A1\u09C7`,`in ${Math.round(Tt)} s`);if(et=wt(`\u09AE\u09A4\u09BF\u099D\u09BF\u09B2\u09C7\u09B0 \u099F\u09CD\u09B0\u09C7\u09A8 ${mt(Et)}, \u0989\u09A4\u09CD\u09A4\u09B0\u09BE\u09B0 \u099F\u09CD\u09B0\u09C7\u09A8 ${mt(vt)}`,`Motijheel train ${mt(Et)}, Uttara train ${mt(vt)}`),K&&h.trains[K.dir>0?0:1].st==="dwell"){let Tt=h.trains[K.dir>0?0:1];K=null,W("coach",{train:Tt,n:3})}}else et=wt("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6-\u098F\u09B0 \u09AB\u09C1\u099F\u09AA\u09BE\u09A4\u0964 \u09A6\u09CB\u0995\u09BE\u09A8\u09C7 \u0995\u09CD\u09B2\u09BF\u0995 \u0995\u09B0\u09B2\u09C7 \u09A8\u09BE\u09AE \u09A6\u09C7\u0996\u09BE \u09AF\u09BE\u09AC\u09C7\u0964","The Mirpur 10 footpath. Click a shop to see its name.");V.since<6&&P!=="cab"&&(et=pa?wt("\u0986\u0999\u09C1\u09B2 \u099F\u09C7\u09A8\u09C7 \u099A\u09BE\u09B0\u09A6\u09BF\u0995\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8, \u09A4\u09C0\u09B0\u09C7 \u099A\u09BE\u09AA \u09A6\u09BF\u09AF\u09BC\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Drag to look around, hold the arrows to walk"):wt("\u099F\u09C7\u09A8\u09C7 \u099A\u09BE\u09B0\u09A6\u09BF\u0995\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8, W A S D \u09AC\u09BE \u09B8\u09CD\u0995\u09CD\u09B0\u09B2 \u0995\u09B0\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Drag to look around, W A S D or scroll to walk")),D.textContent!==et&&(D.textContent=et)}{let P=ce("#walk");for(let D of P.querySelectorAll("button")){let et=+D.dataset.d;D.addEventListener("pointerdown",Et=>{Et.preventDefault(),V.mv=et;try{D.setPointerCapture(Et.pointerId)}catch{}});for(let Et of["pointerup","pointercancel","lostpointercapture"])D.addEventListener(Et,()=>{V.mv=0});D.addEventListener("contextmenu",Et=>Et.preventDefault())}}let tt=ce("#menu"),U=ce("#b-ex");function lt(P){tt.hidden!==!P&&(tt.hidden=!P,U.setAttribute("aria-expanded",P),ke.classList.toggle("menued",P))}U.onclick=()=>{ue(),rn&&nt(!0),Rt&&O(null),lt(tt.hidden)};let xt=P=>{lt(!1);let D=h.air.find(et=>et.ty===P&&et.st==="fly"&&et.s<et.len*.75);D||(D=h.air.find(et=>et.ty===P&&et.st==="wait")||h.air.find(et=>et.ty===P),h.launch(D),D.s=D.len*(P==="heli"?.16:.3),h.fly(.02)),O(D),Vr("tool:town-"+P)},At={coach:()=>{let P=h.trains.filter(D=>D.st!=="wait"&&!(D.done&&D.st==="run"));W("coach",{train:P[0]||h.trains[0],n:3})},cab:()=>{let P=h.trains.filter(D=>D.st!=="wait"&&!(D.done&&D.st==="run"));W("cab",{train:P[0]||h.trains[0]})},station:()=>W("station"),street:()=>W("street"),heli:()=>xt("heli"),plane:()=>xt("plane")};vi("[data-act]").forEach(P=>{P.onclick=()=>{ue(),At[P.dataset.act]()}});let Ct=!1,Ft=ce("#b-snd"),Wt=()=>{Ft.setAttribute("aria-pressed",N.on),ke.classList.toggle("snd",N.on)};function ue(){Ct||ga("town-sound","1")==="0"||(Ct=!0,N.start(),Wt())}Ft.onclick=()=>{Ct=!0,N.on?N.stop():N.start(),da("town-sound",N.on?"1":"0"),Wt()};function jt(P,D){let et=null,Et=1e9,vt=(mt,Tt,Gt)=>{if(J.set(mt.x,Tt,mt.z).project(s),J.z>1)return;let Nt=(J.x*.5+.5)*g,Ht=(-J.y*.5+.5)*y,de=Math.hypot(Nt-P,Ht-D),Be=s.position.distanceTo(J.set(mt.x,Tt,mt.z)),je=Gt*y/(2*Math.tan(s.fov*Math.PI/360)*Be),Zn=Math.max(pa?24:13,je);de<Zn&&de/Zn*40+Be*.02<Et&&(Et=de/Zn*40+Be*.02,et=mt)};for(let mt of h.V)vt(mt,1.2,mt.L*.55);if(s.position.distanceTo(m.target)<420)for(let mt of h.P)vt(mt,(mt.y||0)+1,1.1);for(let mt of h.dogs)vt(mt,.6,1.4);for(let mt of h.air)mt.st==="fly"&&vt(mt,mt.y+3,mt.ty==="heli"?9:24);if(V.on||s.position.distanceTo(m.target)<300){for(let mt of l.stalls)vt(mt,1.3,1.25);if(!et)for(let mt of l.shops)(s.position.x-mt.x)*mt.nx+(s.position.z-mt.z)*mt.nz>1&&vt(mt,mt.y,1.15)}for(let mt of h.trains)if(mt.st!=="wait")for(let Tt=-2;Tt<=2;Tt++){let Gt=h.rail(Math.max(0,Math.min(h.ml,mt.s+Tt*22)),0),Nt={x:Gt[0],z:Gt[1]},Ht=et;vt(Nt,15,11),et===Nt?et=mt:et=Ht===et?et:Ht}return et}let Yt=P=>{if(P.kind!=="s"&&P.kind!=="h")return!0;J.set(P.x,P.kind==="s"?P.y:1.4,P.z).sub(s.position);let D=J.length();me.set(s.position,J.normalize()),me.far=D-2.5;let et=me.intersectObjects(l.blocks,!1);return me.far=1/0,!et.length},me=new Vo,ze=new bn(new z(0,1,0),0),$n=new Vt,ve=(P,D)=>($n.set(P/g*2-1,-(D/y)*2+1),me.setFromCamera($n,s),me.ray.intersectPlane(ze,new z)),Ue=null,Ye=null;xn.addEventListener("pointerdown",P=>{if(ue(),lt(!1),V.on){Ye=[P.clientX,P.clientY,P.pointerId],V.drag=1,V.yv=0;try{xn.setPointerCapture(P.pointerId)}catch{}}Ue=[P.clientX,P.clientY,performance.now()],G&&!G.b.live&&(G=null,m.enabled=!0),ke.classList.add("used")}),xn.addEventListener("pointermove",P=>{!V.on||!Ye||Ye[2]!==P.pointerId||(V.look(P.clientX-Ye[0],P.clientY-Ye[1]),Ye[0]=P.clientX,Ye[1]=P.clientY)});let ye=()=>{Ye=null,V.drag=0};xn.addEventListener("pointercancel",ye),addEventListener("pointerup",ye),xn.addEventListener("pointerup",P=>{if(!Ue||Math.hypot(P.clientX-Ue[0],P.clientY-Ue[1])>7||performance.now()-Ue[2]>600)return;let D=Hi.getBoundingClientRect(),et=P.clientX-D.left,Et=P.clientY-D.top,vt=jt(et,Et);if(vt&&Yt(vt))return O(vt);if(V.on)return Rt?O(null):0;let mt=ve(et,Et);if(mt){let[Tt,Gt]=L(mt.x,mt.z);if(Gt<Math.max(24,Tt.id==="stadium"?95:32)&&s.position.distanceTo(m.target)<900)return Y(Tt.id)}Rt&&O(null)}),xn.addEventListener("dblclick",P=>{if(V.on)return;let D=Hi.getBoundingClientRect(),et=ve(P.clientX-D.left,P.clientY-D.top);if(et&&Math.abs(et.x+70)<600&&Math.abs(et.z+35)<560){let Et=Math.max(90,s.position.distanceTo(m.target)*.45),vt=s.position.clone().sub(m.target).normalize().multiplyScalar(Et);st({t:et,p:et.clone().add(vt)},900)}});let Ke=ce("#tip");if(!pa){let P=0;xn.addEventListener("pointermove",D=>{if(D.buttons||performance.now()-P<60){D.buttons&&(Ke.hidden=!0);return}P=performance.now();let et=Hi.getBoundingClientRect(),Et=D.clientX-et.left,vt=D.clientY-et.top,mt=jt(Et,vt);xn.style.cursor=mt?"pointer":"";let Tt="";if(mt)Tt=mt.kind==="v"?`${wt(ii[mt.k][0],ii[mt.k][1])}, ${mt.plate[0]} ${mt.plate[1]}`:mt.kind==="d"?wt(mt.n[0],mt.n[1]):mt.kind==="t"?wt("\u09AE\u09C7\u099F\u09CD\u09B0\u09CB\u09B0\u09C7\u09B2","Metro train"):mt.kind==="s"?wt(mt.q[3]||mt.q[4],mt.q[4]||mt.q[3]):mt.kind==="h"?wt(mt.n[0],mt.n[1]):mt.kind==="a"?`${wt(mt.op[0],mt.op[1])}, ${mt.reg}`:wt(...mt.act);else if(!V.on&&s.position.distanceTo(m.target)<900){let Gt=ve(Et,vt);if(Gt){let Nt=l.near(Gt.x,Gt.z,l.edges,12);if(Nt[1]&&Nt[0]<.5&&Nt[1].n>=0){let Ht=l.names[Nt[1].n];Tt=Ht[0]?`${Ht[0]}, ${Ht[1]}`:Ht[1]}}}Ke.hidden=!Tt,Tt&&(Ke.textContent=Tt,Ke.style.transform=`translate(${Math.min(g-230,Et+14)}px,${vt+16}px)`)}),xn.addEventListener("pointerleave",()=>{Ke.hidden=!0})}let bi=ce("#panel"),ri=ce("#panel-b"),rn=null,Mi=0,C=0;function Y(P,D=!0){let et=Nn.find(de=>de.id===P);if(!et)return;if(V.on){R(()=>{V.leave(),ke.classList.remove("inside"),m.enabled=!0,_t();let de=T(et.x,0,et.z,et.az,et.el+8,et.d*2);m.target.copy(de.t),s.position.copy(de.p),Y(P,D)});return}lt(!1),O(null);let Et=ce("#story-"+P);ri.innerHTML="";let vt=Et.cloneNode(!0);vt.removeAttribute("id"),vt.querySelectorAll("[id]").forEach(de=>de.removeAttribute("id")),vt.querySelectorAll(".tomap").forEach(de=>de.remove());{let de={metro:[["station","\u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u09AF\u09BE\u09A8","Go inside the station"],["coach","\u099F\u09CD\u09B0\u09C7\u09A8\u09C7 \u0989\u09A0\u09C1\u09A8","Ride the train"],["cab","\u099A\u09BE\u09B2\u0995\u09C7\u09B0 \u0986\u09B8\u09A8\u09C7 \u09AC\u09B8\u09C1\u09A8","Take the driver's seat"]],circle:[["street","\u09AB\u09C1\u099F\u09AA\u09BE\u09A4\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Walk the footpath"],["heli","\u09B9\u09C7\u09B2\u09BF\u0995\u09AA\u09CD\u099F\u09BE\u09B0 \u09A5\u09C7\u0995\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Follow a helicopter"]]}[P];if(de){let Be=document.createElement("div");Be.className="doit",Be.innerHTML=de.map(je=>`<button type="button" data-a="${je[0]}" data-bn="${je[1]}" data-en="${je[2]}">${wt(je[1],je[2])}</button>`).join(""),Be.onclick=je=>{let Zn=je.target.closest("button");Zn&&(ue(),Zn.dataset.a==="heli"&&nt(!0),At[Zn.dataset.a]())},vt.querySelector("header").after(Be)}}ri.append(vt),ri.append(ht(et)),bi.hidden=!1,rn=P,ke.classList.add("paneled"),ri.scrollTop=0,vi("#strip a").forEach(de=>{let Be=de.dataset.l===P;de.toggleAttribute("aria-current",Be)}),Ae.uFocus.value.set(et.fx??et.x,et.fz??et.z,et.r),Mi=1;let mt=g>900,Tt=et.d*(g/y<.8?1.75:1.08),Gt=T(et.x,Math.min(12,et.h*.3),et.z,et.az,et.el,Tt),Nt=Gt.t.clone().sub(Gt.p).setY(0).normalize(),Ht=new z(-Nt.z,0,Nt.x);if(mt){let de=Tt*.17;Gt.t.addScaledVector(Ht,de),Gt.p.addScaledVector(Ht,de)}else{let de=Tt*.24;Gt.t.addScaledVector(Nt,-de),Gt.p.addScaledVector(Nt,-de)}st(Gt,1700),D&&history.replaceState(null,"","#"+P),Vr("tool:town-"+P.slice(0,18))}function nt(P){rn&&(bi.hidden=!0,rn=null,ke.classList.remove("paneled"),Mi=0,vi("#strip a").forEach(D=>D.removeAttribute("aria-current")),P||st(A(),1500),history.replaceState(null,"",location.pathname))}function ht(P){let D=(Tx-P.z/110750).toFixed(5),et=(Ax+P.x/101800).toFixed(5),Et=document.createElement("section");Et.className="where";let vt=t.poi.map(Nt=>[Math.hypot(Nt[0]-P.x,Nt[1]-P.z),Nt]).filter(Nt=>Nt[0]>14&&Nt[0]<320&&/school|health|faith|bank|food|bus|hall/.test(Nt[1][2])).sort((Nt,Ht)=>Nt[0]-Ht[0]),mt=[],Tt={};for(let[Nt,Ht]of vt)if(Tt[Ht[2]]=(Tt[Ht[2]]||0)+1,!(Tt[Ht[2]]>2)&&(mt.push([Nt,Ht]),mt.length>6))break;let Gt=Nn.filter(Nt=>Nt!==P).map(Nt=>[Math.hypot(Nt.x-P.x,Nt.z-P.z),Nt]).sort((Nt,Ht)=>Nt[0]-Ht[0]).slice(0,3);return Et.innerHTML=`<h3>${wt("\u0995\u09CB\u09A5\u09BE\u09AF\u09BC","Where it is")}</h3><p>${qe(D)}, ${qe(et)}</p><button type="button" class="osm">${wt("\u0993\u09AA\u09C7\u09A8\u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u099F\u09AE\u09CD\u09AF\u09BE\u09AA\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Show on OpenStreetMap")}</button><h3>${wt("\u09B9\u09BE\u0981\u099F\u09BE \u09A6\u09C2\u09B0\u09A4\u09CD\u09AC\u09C7","Within a short walk")}</h3><ul class="near">${Gt.map(([Nt,Ht])=>`<li><button type="button" data-go="${Ht.id}">${wt(...Ht.t)}</button><span>${qe(Math.round(Nt/5)*5)} ${wt("\u09AE\u09BF","m")}</span></li>`).join("")}${mt.map(([Nt,Ht])=>`<li><span>${at(wt(Ht[4]||Ht[3],Ht[3]))}</span><span>${qe(Math.round(Nt/5)*5)} ${wt("\u09AE\u09BF","m")}</span></li>`).join("")}</ul>`,Et.querySelectorAll("[data-go]").forEach(Nt=>Nt.onclick=()=>Y(Nt.dataset.go)),Et.querySelector(".osm").onclick=Nt=>{let de=document.createElement("iframe");de.title="OpenStreetMap",de.loading="lazy",de.src=`https://www.openstreetmap.org/export/embed.html?bbox=${+et-.0016*1.4}%2C${+D-.0016}%2C${+et+.0016*1.4}%2C${+D+.0016}&layer=mapnik&marker=${D}%2C${et}`,Nt.target.replaceWith(de)},Et}let at=P=>P.replace(/[&<>"]/g,D=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[D]);ce("#b-more").onclick=P=>{P.preventDefault(),ce("#stories").scrollIntoView({behavior:si?"auto":"smooth"})},ce("#p-close").onclick=()=>nt();let Ut=P=>{let D=Nn.findIndex(et=>et.id===rn);Y(Nn[(D+P+Nn.length)%Nn.length].id)};ce("#p-next").onclick=()=>Ut(1),ce("#p-prev").onclick=()=>Ut(-1),vi("#strip a[data-l]").forEach(P=>P.onclick=D=>{D.preventDefault(),Y(P.dataset.l)}),vi(".tomap").forEach(P=>{P.hidden=!1,P.onclick=()=>{scrollTo({top:0,behavior:si?"auto":"smooth"}),Y(P.dataset.l)}});let Bt=P=>{let D=s.position.clone().sub(m.target),et=Math.max(m.minDistance,Math.min(m.maxDistance,D.length()*P));st({t:m.target.clone(),p:m.target.clone().add(D.setLength(et))},380)};ce("#b-in").onclick=()=>Bt(.6),ce("#b-out").onclick=()=>Bt(1.65);let $t=()=>{if(V.on)return ct();lt(!1),O(null),rn?nt():st(A(),1400)};ce("#b-home").onclick=$t,ce("#b-day").onclick=()=>{Pt(!gt),Vr("tool:town-night")};function Qt(P){if(Gr=P,ke.dataset.l=P,da("town-lang",P),vi("#b-lang button").forEach(D=>D.setAttribute("aria-pressed",D.dataset.v===P)),vi("[data-bn]").forEach(D=>{D.textContent=P==="bn"?D.dataset.bn:D.dataset.en}),vi("[data-abn]").forEach(D=>{let et=P==="bn"?D.dataset.abn:D.dataset.aen;D.setAttribute("aria-label",et),D.title=et}),le(),$(),qt(),St="",Mt(),_t(),rn){let D=ri.scrollTop,et=rn,Et=G,vt=Nn.find(mt=>mt.id===et);ri.lastChild.replaceWith(ht(vt)),ri.scrollTop=D}}vi("#b-lang button").forEach(P=>P.onclick=()=>Qt(P.dataset.v));let Zt={};addEventListener("keydown",P=>{if(P.metaKey||P.ctrlKey||P.altKey||/input|textarea|select/i.test(P.target.tagName)||scrollY>y*.6)return;let D=P.key.toLowerCase();if(V.on){if(D==="escape")return ct();/^(w|a|s|d|q|e|arrow.*)$/.test(D)&&(V.keys[D]=1,P.preventDefault());return}if(D==="escape"&&!tt.hidden)return lt(!1);if(["w","a","s","d","q","e"].includes(D))Zt[D]=1,It&&H(!1),G&&!G.b.live&&(G=null,m.enabled=!0);else if(D==="f"&&Rt)H(!It);else if(D==="n")Rt?X():Pt(!gt);else if(D==="escape")Rt?O(null):rn&&nt();else if(D==="+"||D==="=")Bt(.7);else if(D==="-")Bt(1.4);else return;ke.classList.add("used")}),addEventListener("keyup",P=>{Zt[P.key.toLowerCase()]=0,V.keys[P.key.toLowerCase()]=0}),addEventListener("blur",()=>{for(let P in Zt)Zt[P]=0;V.keys={}}),m.addEventListener("start",()=>{j=!1,It&&G&&G.b.live&&(G=null,m.enabled=!0)}),Qt(Gr),Vr("tool:mirpur-10");let ne=!0,se=!0,be=performance.now(),Ve=16,Ne=0,_n=0;new IntersectionObserver(P=>{se=P[0].isIntersecting,ne=se&&!document.hidden,be=performance.now()},{threshold:.02}).observe(Hi),document.addEventListener("visibilitychange",()=>{ne=se&&!document.hidden,be=performance.now()}),Ae.uGrow.value=si?1.2:0;let ie=si?1.2:0,Xr=0,Ee=()=>{e.shadowMap.needsUpdate=!0};for(let P=0;P<40;P++)h.step(.1);let Ln=[0,0,0],or=0,oi=!1,Vi=0,Pe=new z(-70,0,-35),ge=new z;function Gi(P){if(ie<1.2&&(ie=Math.min(1.2,ie+P/2.1),Ae.uGrow.value=ie,Ee()),C+=(Mi-C)*(1-Math.exp(-P*(si?60:4.2))),Math.abs(Mi-C)<.002&&(C=Mi),C!==Ae.uFold.value&&(Ae.uFold.value=C,Ee()),Q!==gt&&(Q+=(gt-Q)*(1-Math.exp(-P*3.2)),Math.abs(Q-gt)<.004&&(Q=gt)),Ae.uN.value=Q,n.background.copy(r).lerp(o,Q),l.roadText.color.setRGB(1+Q*.9,1+Q*1.1,1+Q*1.2),Ae.uT.value+=P,h.step(Math.min(P,.05)),h.sync(Q,Math.min(1,s.position.distanceTo(m.target)/1400)),V.near=!V.on&&s.position.distanceTo(m.target)<420&&Math.hypot(m.target.x-l.st.cx,m.target.z-l.st.cz)<260,V.update(P),ut.style.opacity=V.on&&V.veil>0?V.veil:"",!V.on){if(G){G.k=Math.min(1,G.k+P*1e3/G.ms);let vt=dt(G.k);if(G.b.live){let Tt=G.b.live,Gt=(Tt.y||0)+1.4;ge.set(Tt.x,Gt,Tt.z).sub(G.b.t),G.b.t.add(ge),G.b.p.add(ge)}m.target.lerpVectors(G.a.t,G.b.t,vt),s.position.lerpVectors(G.a.p,G.b.p,vt);let mt=Math.sin(Math.PI*vt)*Math.min(70,G.a.t.distanceTo(G.b.t)*.16);if(s.position.y+=mt,s.lookAt(m.target),G.k>=1){let Tt=G.cb;G=null,m.enabled=!0,Tt&&Tt()}}else if(It&&Rt){if(ge.set(Rt.x,(Rt.y||0)+1.4,Rt.z).sub(m.target),Rt.kind==="a"&&Rt.st!=="fly")O(null),st(S(),2200);else if(ge.length()>60)H(!0);else if(m.target.add(ge),s.position.add(ge),j&&Rt.kind==="v"&&Rt.v>1){ge.copy(s.position).sub(m.target);let vt=Rt.h+Math.PI+.42,mt=Math.atan2(-ge.z,ge.x),Tt=vt-mt;Tt=Math.atan2(Math.sin(Tt),Math.cos(Tt)),ge.applyAxisAngle(s.up,Tt*(1-Math.exp(-P*.9))),s.position.copy(m.target).add(ge)}}if(!G){let vt=(Zt.w?1:0)-(Zt.s?1:0),mt=(Zt.d?1:0)-(Zt.a?1:0),Tt=(Zt.q?1:0)-(Zt.e?1:0);if(vt||mt){let Gt=m.target.clone().sub(s.position).setY(0).normalize(),Nt=s.position.distanceTo(m.target)*P*.75;ge.set(Gt.x*vt-Gt.z*mt,0,Gt.z*vt+Gt.x*mt).multiplyScalar(Nt),m.target.add(ge),s.position.add(ge)}if(Tt&&(ge.copy(s.position).sub(m.target).applyAxisAngle(s.up,Tt*P*1.2),s.position.copy(m.target).add(ge)),p){let Gt=Math.abs(p)<.002?p:p*(1-Math.exp(-P*10));p-=Gt;let Nt=Math.exp(Gt),Ht=s.position.distanceTo(m.target),de=Math.max(m.minDistance,Math.min(m.maxDistance,Ht*Nt));Nt=de/Ht;let Be=It||Nt>1?null:ve(d,_);(!Be||Be.distanceTo(m.target)>Ht*1.1)&&(Be=m.target),ge.copy(m.target).sub(Be).multiplyScalar(Nt).add(Be),Nt>1&&de>700&&!It&&ge.lerp(A().t,Math.min(1,(Nt-1)*1.6));let je=s.position.clone().sub(m.target).multiplyScalar(Nt);m.target.copy(ge),s.position.copy(ge).add(je)}if(!(It&&Rt&&Rt.kind==="a")){let Gt=Math.max(-660,Math.min(520,m.target.x)),Nt=Math.max(-590,Math.min(520,m.target.z)),Ht=Math.max(0,Math.min(30,m.target.y));ge.set(Gt,Ht,Nt).sub(m.target),ge.lengthSq()>0&&(m.target.add(ge),s.position.add(ge))}m.update()}}let D;if(V.on)D=96,s.fov=Math.min(88,V.fov*(g/y<1?1.28:1)),s.near=.07,s.far=1900,s.clearViewOffset(),s.updateProjectionMatrix(),m.target.set(s.position.x+V.dir.x*34,0,s.position.z+V.dir.z*34);else{D=s.position.distanceTo(m.target),s.fov=32,s.near=Math.max(.5,Math.min(24,D*.04)),s.far=D+2600;let vt=ma&&Rt?y*.17:0;q+=(vt-q)*(1-Math.exp(-P*5)),Math.abs(q)>.5?s.setViewOffset(g,y,0,q,g,y):(s.clearViewOffset(),s.updateProjectionMatrix())}let et=Rt&&(Rt.kind==="s"||Rt.kind==="h");if(Rt&&!V.on&&(It||et)){s.updateMatrixWorld(),J.set(Rt.x+(Rt.kind==="s"?Rt.nx*1.4:0),Rt.kind==="s"?Rt.y:(Rt.y||0)+1.2,Rt.z+(Rt.kind==="s"?Rt.nz*1.4:0)).applyMatrix4(s.matrixWorldInverse);let vt=et?5.2:Rt.kind==="t"||Rt.kind==="a"?0:Rt.kind==="v"?Rt.L*.5+3.5:3.6;Ae.uCut.value.set(J.x,J.y,J.z,Ae.uCut.value.w+(vt-Ae.uCut.value.w)*(1-Math.exp(-P*4)))}else Ae.uCut.value.w*=Math.exp(-P*6);{let vt=D<330&&ie>=1.2,mt=m.target,Tt=vt?Math.max(75,Math.min(230,D*1.7)):0;(vt?!oi||Math.hypot(mt.x-Pe.x,mt.z-Pe.z)>Tt*.22||Tt>Vi*1.3||Tt<Vi*.6:oi)&&(Vi=Tt,oi=vt,Pe.set(vt?mt.x:-70,0,vt?mt.z:-35),c.left=vt?-Tt:-760,c.right=vt?Tt:760,c.top=vt?Tt:620,c.bottom=vt?-Tt:-620,c.updateProjectionMatrix(),a.target.position.copy(Pe),a.position.set(Pe.x-350,620,Pe.z+415),a.target.updateMatrixWorld(),a.updateMatrixWorld(),a.shadow.normalBias=vt?Tt*.0016:.9,Ee())}l.tanks.visible=D<1100,l.lampsM.visible=D<800;for(let vt of l.stallM)vt.visible=D<900;h.plm.visible=D<420;for(let[vt,mt,Tt,Gt]of nl)vt.visible=D<Tt,mt.visible=D>=Tt&&D<Gt;{let vt=m.target,mt=D<260?150:0;(mt!==Ln[2]||mt&&Math.hypot(vt.x-Ln[0],vt.z-Ln[1])>30)&&(Ln=[vt.x,vt.z,mt],l.focus(vt.x,vt.z,mt))}h.dm.visible=D<700,V.station.visible=V.on?Math.hypot(s.position.x-l.st.cx,s.position.z-l.st.cz)<420:D<360;for(let vt in V.cm)V.cm[vt].visible=V.station.visible&&D<260;u.m.uniforms.uIn.value=V.on==="coach"||V.on==="cab"||V.on==="station"?1:0;{let vt=Ae.uCut.value.w>.02,mt=vt?l.bcut:l.bmat;for(let Tt of l.blocks)Tt.userData.d=Tt.userData.c.distanceToSquared(s.position),Tt.material!==mt&&(Tt.material=mt);l.blocks.slice().sort((Tt,Gt)=>Tt.userData.d-Gt.userData.d).forEach((Tt,Gt)=>{Tt.renderOrder=-7+Gt*.01})}u.render(n,s),ke.classList.toggle("zoomed",D<700);let Et=D<760;for(let vt of kt){J.copy(vt.v).project(s);let mt=(J.x*.5+.5)*g,Tt=(-J.y*.5+.5)*y,Gt=J.z<1&&mt>-40&&mt<g+40&&Tt>0&&Tt<y&&!It&&!rn&&!V.on;vt.b.style.visibility=Gt?"":"hidden",Gt&&(vt.b.style.transform=`translate(${mt.toFixed(1)}px,${Tt.toFixed(1)}px)`,vt.b.classList.toggle("nm",Et&&!ma))}V.on&&(or-=P)<0&&(or=.3,pt());{let vt=V.on?3:s.position.distanceTo(m.target),mt=h.air,Tt=Ht=>Ht.st==="fly"?Math.hypot(Ht.x-s.position.x,Ht.y-s.position.y,Ht.z-s.position.z):1e9,Gt=h.trains.reduce((Ht,de)=>de.st==="wait"?Ht:Math.min(Ht,Math.hypot(de.x-s.position.x,13-s.position.y,de.z-s.position.z)),1e9),Nt=V.on==="coach"||V.on==="cab";N.update(P,{near:Math.max(0,Math.min(1,1-(vt-20)/620)),night:Q,inside:Nt?"car":V.on==="station"?"hall":"",rail:Nt?Math.min(1,V.tr.v/15):Math.max(0,1-Gt/110)*.7,v:Nt?V.tr.v:13,heli:Math.max(...mt.map(Ht=>Ht.ty==="heli"?Math.max(0,1-Tt(Ht)/420)**2:0))*(Nt?.3:1),jet:Math.max(...mt.map(Ht=>Ht.ty==="plane"?Math.max(0,1-Tt(Ht)/1100)**1.5:0))*(Nt?.3:1)})}Rt&&performance.now()-rt>400&&(rt=performance.now(),Mt())}function on(P){if(requestAnimationFrame(on),!ne||window.__hold)return;let D=Math.min(.1,(P-be)/1e3);if(be=P,Gi(D),Ve+=(D*1e3-Ve)*.05,Ne+=D,Ne>1.6&&(Ne=0,ie>=1.2&&!G)){let et=Math.min(1,M);Ve>25?(u.samples?u.aa(0):b>et+.01?(b=Math.max(et,b*.86),B()):Ve>40&&b>.72&&(b=Math.max(.72,b*.88),B()),_n=-4):Ve<13&&b<M&&_n++>3&&(_n=0,b=Math.min(M,b*1.12),B())}}window.__town={ins:V,inside:W,outside:ct,snd:N,menu:lt,air:xt,arrive:S,hud:_t,insTick:pt,T:l,sim:h,comp:u,scene:n,frame:Gi,cam:s,ctl:m,go:st,openL:Y,closeL:nt,select:O,setNight:Pt,setLang:Qt,pose:T,renderer:e,resize:B,U:Ae,setPR:P=>{b=M=P,B()},end:()=>{G&&(G.k=.9999),q=ma&&Rt?y*.17:0,Ae.uCut.value.w=Rt&&(It||Rt.kind==="s"||Rt.kind==="h")?5.2:0,C=Mi,Q=gt,ie=1.19}},Gi(.001),xa.classList.add("gone"),setTimeout(()=>xa.remove(),900),ke.classList.add("ready"),be=performance.now(),requestAnimationFrame(on);let Si=location.hash.slice(1),qr={coach:"coach",driver:"cab",station:"station",footpath:"street"};Nn.some(P=>P.id===Si)?setTimeout(()=>Y(Si,!1),si?0:2300):qr[Si]?setTimeout(()=>At[qr[Si]](),si?0:2e3):si||setTimeout(()=>{!ke.classList.contains("used")&&!rn&&!Rt&&!G&&!V.on&&tt.hidden&&scrollY<80&&st(S(),3600)},2500)}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
