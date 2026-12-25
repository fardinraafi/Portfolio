(()=>{var yn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Cn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ah=0,nc=1,Rh=2;var Yr=1,Ch=2,Bn=3,En=0,Xe=1,Qe=2;var Jn=0,Ji=1,ic=2,sc=3,rc=4,Hs=5,kn=100,Ph=101,Lh=102,oc=103,ac=104,Vs=200,cs=201,Ih=202,Dh=203,mi=204,gi=205,Uh=206,Nh=207,Oh=208,Fh=209,zh=210,Bh=211,kh=212,Hh=213,Vh=214,Gh=0,Wh=1,Xh=2,Sr=3,qh=4,Yh=5,Zh=6,$h=7,Pa=0,Jh=1,Kh=2,Kn=0,jh=1,Qh=2,tu=3,eu=4,nu=5,iu=6;var Ul=300,Qi=301,ts=302,$o=303,Jo=304,Zr=306,Cs=1e3,mn=1001,Ko=1002,Ie=1003,cc=1004;var _o=1005;var Fe=1006,su=1007;var Ps=1008;var jn=1009,ru=1010,ou=1011,La=1012,Nl=1013,wn=1014,$n=1015,Ls=1016,Ol=1017,Fl=1018,fi=1020,au=1021,gn=1023,cu=1024,lu=1025,di=1026,es=1027,hu=1028,zl=1029,uu=1030,Bl=1031,kl=1033,vo=33776,yo=33777,Mo=33778,bo=33779,lc=35840,hc=35841,uc=35842,fc=35843,Hl=36196,dc=37492,pc=37496,mc=37808,gc=37809,xc=37810,_c=37811,vc=37812,yc=37813,Mc=37814,bc=37815,Sc=37816,wc=37817,Ec=37818,Tc=37819,Ac=37820,Rc=37821,So=36492,Cc=36494,Pc=36495,fu=36283,Lc=36284,Ic=36285,Dc=36286;var wr=2300,Er=2301,wo=2302,Uc=2400,Nc=2401,Oc=2402;var Vl=3e3,pi=3001,du=3200,Ia=3201,Gl=0,pu=1,ln="",De="srgb",xn="srgb-linear",Da="display-p3",$r="display-p3-linear",Tr="linear",de="srgb",Ar="rec709",Rr="p3";var Ri=7680;var Fc=519,mu=512,gu=513,xu=514,Wl=515,_u=516,vu=517,yu=518,Mu=519,zc=35044,bi=35048;var Bc="300 es",jo=1035,Hn=2e3,Cr=2001,Tn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kc=1234567,Es=Math.PI/180,Is=180/Math.PI;function ls(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]).toLowerCase()}function ze(n,t,e){return Math.max(t,Math.min(e,n))}function Ua(n,t){return(n%t+t)%t}function bu(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Su(n,t,e){return n!==t?(e-n)/(t-n):0}function Ts(n,t,e){return(1-e)*n+e*t}function wu(n,t,e,i){return Ts(n,t,1-Math.exp(-e*i))}function Eu(n,t=1){return t-Math.abs(Ua(n,t*2)-t)}function Tu(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Au(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Ru(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Cu(n,t){return n+Math.random()*(t-n)}function Pu(n){return n*(.5-Math.random())}function Lu(n){n!==void 0&&(kc=n);let t=kc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Iu(n){return n*Es}function Du(n){return n*Is}function Qo(n){return(n&n-1)===0&&n!==0}function Uu(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Pr(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Nu(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),f=a((t-i)/2),m=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*d,c*f,o*l);break;case"YZY":n.set(c*f,o*h,c*d,o*l);break;case"ZXZ":n.set(c*d,c*f,o*h,o*l);break;case"XZX":n.set(o*h,c*g,c*m,o*l);break;case"YXY":n.set(c*m,o*h,c*g,o*l);break;case"ZYZ":n.set(c*g,c*m,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ke(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Xl={DEG2RAD:Es,RAD2DEG:Is,generateUUID:ls,clamp:ze,euclideanModulo:Ua,mapLinear:bu,inverseLerp:Su,lerp:Ts,damp:wu,pingpong:Eu,smoothstep:Tu,smootherstep:Au,randInt:Ru,randFloat:Cu,randFloatSpread:Pu,seededRandom:Lu,degToRad:Iu,radToDeg:Du,isPowerOfTwo:Qo,ceilPowerOfTwo:Uu,floorPowerOfTwo:Pr,setQuaternionFromProperEuler:Nu,normalize:ke,denormalize:Xi},Ht=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class n{constructor(t,e,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],f=i[2],m=i[5],g=i[8],_=s[0],p=s[3],u=s[6],y=s[1],x=s[4],v=s[7],T=s[2],A=s[5],P=s[8];return r[0]=a*_+o*y+c*T,r[3]=a*p+o*x+c*A,r[6]=a*u+o*v+c*P,r[1]=l*_+h*y+d*T,r[4]=l*p+h*x+d*A,r[7]=l*u+h*v+d*P,r[2]=f*_+m*y+g*T,r[5]=f*p+m*x+g*A,r[8]=f*u+m*v+g*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,f=o*c-h*r,m=l*r-a*c,g=e*d+i*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(s*l-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=m*_,t[7]=(i*c-l*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Eo.makeScale(t,e)),this}rotate(t){return this.premultiply(Eo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Eo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Eo=new ne;function ql(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Lr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ou(){let n=Lr("canvas");return n.style.display="block",n}var Hc={};function As(n){n in Hc||(Hc[n]=!0,console.warn(n))}var Vc=new ne().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Gc=new ne().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),js={[xn]:{transfer:Tr,primaries:Ar,toReference:n=>n,fromReference:n=>n},[De]:{transfer:de,primaries:Ar,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[$r]:{transfer:Tr,primaries:Rr,toReference:n=>n.applyMatrix3(Gc),fromReference:n=>n.applyMatrix3(Vc)},[Da]:{transfer:de,primaries:Rr,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Gc),fromReference:n=>n.applyMatrix3(Vc).convertLinearToSRGB()}},Fu=new Set([xn,$r]),ue={enabled:!0,_workingColorSpace:xn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Fu.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=js[t].toReference,s=js[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return js[n].primaries},getTransfer:function(n){return n===ln?Tr:js[n].transfer}};function Ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function To(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ci,Ir=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ci===void 0&&(Ci=Lr("canvas")),Ci.width=t.width,Ci.height=t.height;let i=Ci.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ci}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ki(e[i]/255)*255):e[i]=Ki(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zu=0,Dr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=ls(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ao(s[a].image)):r.push(Ao(s[a]))}else r=Ao(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ao(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ir.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bu=0,tn=class n extends Tn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=mn,s=mn,r=Fe,a=Ps,o=gn,c=jn,l=n.DEFAULT_ANISOTROPY,h=ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=ls(),this.name="",this.source=new Dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(As("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===pi?De:ln),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ul)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cs:t.x=t.x-Math.floor(t.x);break;case mn:t.x=t.x<0?0:1;break;case Ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cs:t.y=t.y-Math.floor(t.y);break;case mn:t.y=t.y<0?0:1;break;case Ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return As("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===De?pi:Vl}set encoding(t){As("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===pi?De:ln}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Ul;tn.DEFAULT_ANISOTROPY=1;var we=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],m=c[5],g=c[9],_=c[2],p=c[6],u=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,v=(m+1)/2,T=(u+1)/2,A=(h+f)/4,P=(d+_)/4,X=(g+p)/4;return x>v&&x>T?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=A/i,r=P/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=A/s,r=X/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=P/r,s=X/r),this.set(i,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-_)/y,this.z=(f-h)/y,this.w=Math.acos((l+m+u-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ta=class extends Tn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(As("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===pi?De:ln),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new tn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Dr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends ta{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ur=class extends tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ea=class extends tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var en=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],f=r[a+0],m=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==f||l!==m||h!==g){let p=1-o,u=c*f+l*m+h*g+d*_,y=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){let T=Math.sqrt(x),A=Math.atan2(T,u*y);p=Math.sin(p*A)/T,o=Math.sin(o*A)/T}let v=o*y;if(c=c*p+f*v,l=l*p+m*v,h=h*p+g*v,d=d*p+_*v,p===1-o){let T=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=T,l*=T,h*=T,d*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*m-l*f,t[e+1]=c*g+h*f+l*d-o*m,t[e+2]=l*g+h*m+o*f-c*d,t[e+3]=h*g-o*d-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),d=o(r/2),f=c(i/2),m=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*d+l*m*g,this._y=l*m*d-f*h*g,this._z=l*h*g+f*m*d,this._w=l*h*d-f*m*g;break;case"YXZ":this._x=f*h*d+l*m*g,this._y=l*m*d-f*h*g,this._z=l*h*g-f*m*d,this._w=l*h*d+f*m*g;break;case"ZXY":this._x=f*h*d-l*m*g,this._y=l*m*d+f*h*g,this._z=l*h*g+f*m*d,this._w=l*h*d-f*m*g;break;case"ZYX":this._x=f*h*d-l*m*g,this._y=l*m*d+f*h*g,this._z=l*h*g-f*m*d,this._w=l*h*d+f*m*g;break;case"YZX":this._x=f*h*d+l*m*g,this._y=l*m*d+f*h*g,this._z=l*h*g-f*m*d,this._w=l*h*d-f*m*g;break;case"XZY":this._x=f*h*d-l*m*g,this._y=l*m*d-f*h*g,this._z=l*h*g+f*m*d,this._w=l*h*d+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=i+o+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(i>o&&i>d){let m=2*Math.sqrt(1+i-o-d);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>d){let m=2*Math.sqrt(1+o-i-d);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+d-i-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+c*l+a*d-o*h,this.y=i+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ro.copy(this).projectOnVector(t),this.sub(Ro)}reflect(t){return this.sub(Ro.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ro=new z,Wc=new en,Vn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fn):fn.fromBufferAttribute(r,a),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qs.copy(i.boundingBox)),Qs.applyMatrix4(t.matrixWorld),this.union(Qs)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vs),tr.subVectors(this.max,vs),Pi.subVectors(t.a,vs),Li.subVectors(t.b,vs),Ii.subVectors(t.c,vs),Wn.subVectors(Li,Pi),Xn.subVectors(Ii,Li),oi.subVectors(Pi,Ii);let e=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-oi.z,oi.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,oi.z,0,-oi.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-oi.y,oi.x,0];return!Co(e,Pi,Li,Ii,tr)||(e=[1,0,0,0,1,0,0,0,1],!Co(e,Pi,Li,Ii,tr))?!1:(er.crossVectors(Wn,Xn),e=[er.x,er.y,er.z],Co(e,Pi,Li,Ii,tr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Un=[new z,new z,new z,new z,new z,new z,new z,new z],fn=new z,Qs=new Vn,Pi=new z,Li=new z,Ii=new z,Wn=new z,Xn=new z,oi=new z,vs=new z,tr=new z,er=new z,ai=new z;function Co(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ai.fromArray(n,r);let o=s.x*Math.abs(ai.x)+s.y*Math.abs(ai.y)+s.z*Math.abs(ai.z),c=t.dot(ai),l=e.dot(ai),h=i.dot(ai);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var ku=new Vn,ys=new z,Po=new z,Qn=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ku.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);let e=ys.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ys,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Po.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(Po)),this.expandByPoint(ys.copy(t.center).sub(Po))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Nn=new z,Lo=new z,nr=new z,qn=new z,Io=new z,ir=new z,Do=new z,xi=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Lo.copy(t).add(e).multiplyScalar(.5),nr.copy(e).sub(t).normalize(),qn.copy(this.origin).sub(Lo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(nr),o=qn.dot(this.direction),c=-qn.dot(nr),l=qn.lengthSq(),h=Math.abs(1-a*a),d,f,m,g;if(h>0)if(d=a*c-o,f=a*o-c,g=r*h,d>=0)if(f>=-g)if(f<=g){let _=1/h;d*=_,f*=_,m=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Lo).addScaledVector(nr,f),m}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);let i=Nn.dot(this.direction),s=Nn.dot(Nn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,i,s,r){Io.subVectors(e,t),ir.subVectors(i,t),Do.crossVectors(Io,ir);let a=this.direction.dot(Do),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qn.subVectors(this.origin,t);let c=o*this.direction.dot(ir.crossVectors(qn,ir));if(c<0)return null;let l=o*this.direction.dot(Io.cross(qn));if(l<0||c+l>a)return null;let h=-o*qn.dot(Do);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class n{constructor(t,e,i,s,r,a,o,c,l,h,d,f,m,g,_,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,d,f,m,g,_,p)}set(t,e,i,s,r,a,o,c,l,h,d,f,m,g,_,p){let u=this.elements;return u[0]=t,u[4]=e,u[8]=i,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=f,u[3]=m,u[7]=g,u[11]=_,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Di.setFromMatrixColumn(t,0).length(),r=1/Di.setFromMatrixColumn(t,1).length(),a=1/Di.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,m=a*d,g=o*h,_=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=m+g*l,e[5]=f-_*l,e[9]=-o*c,e[2]=_-f*l,e[6]=g+m*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,m=c*d,g=l*h,_=l*d;e[0]=f+_*o,e[4]=g*o-m,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=_+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,m=c*d,g=l*h,_=l*d;e[0]=f-_*o,e[4]=-a*d,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,m=a*d,g=o*h,_=o*d;e[0]=c*h,e[4]=g*l-m,e[8]=f*l+_,e[1]=c*d,e[5]=_*l+f,e[9]=m*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,m=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=_-f*d,e[8]=g*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=m*d+g,e[10]=f-_*d}else if(t.order==="XZY"){let f=a*c,m=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+_,e[5]=a*h,e[9]=m*d-g,e[2]=g*d-m,e[6]=o*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hu,t,Vu)}lookAt(t,e,i){let s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Yn.crossVectors(i,Je),Yn.lengthSq()===0&&(Math.abs(i.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Yn.crossVectors(i,Je)),Yn.normalize(),sr.crossVectors(Je,Yn),s[0]=Yn.x,s[4]=sr.x,s[8]=Je.x,s[1]=Yn.y,s[5]=sr.y,s[9]=Je.y,s[2]=Yn.z,s[6]=sr.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],f=i[9],m=i[13],g=i[2],_=i[6],p=i[10],u=i[14],y=i[3],x=i[7],v=i[11],T=i[15],A=s[0],P=s[4],X=s[8],M=s[12],E=s[1],B=s[5],st=s[9],ht=s[13],D=s[2],Y=s[6],I=s[10],nt=s[14],tt=s[3],it=s[7],rt=s[11],at=s[15];return r[0]=a*A+o*E+c*D+l*tt,r[4]=a*P+o*B+c*Y+l*it,r[8]=a*X+o*st+c*I+l*rt,r[12]=a*M+o*ht+c*nt+l*at,r[1]=h*A+d*E+f*D+m*tt,r[5]=h*P+d*B+f*Y+m*it,r[9]=h*X+d*st+f*I+m*rt,r[13]=h*M+d*ht+f*nt+m*at,r[2]=g*A+_*E+p*D+u*tt,r[6]=g*P+_*B+p*Y+u*it,r[10]=g*X+_*st+p*I+u*rt,r[14]=g*M+_*ht+p*nt+u*at,r[3]=y*A+x*E+v*D+T*tt,r[7]=y*P+x*B+v*Y+T*it,r[11]=y*X+x*st+v*I+T*rt,r[15]=y*M+x*ht+v*nt+T*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],m=t[14],g=t[3],_=t[7],p=t[11],u=t[15];return g*(+r*c*d-s*l*d-r*o*f+i*l*f+s*o*m-i*c*m)+_*(+e*c*m-e*l*f+r*a*f-s*a*m+s*l*h-r*c*h)+p*(+e*l*d-e*o*m-r*a*d+i*a*m+r*o*h-i*l*h)+u*(-s*o*h-e*c*d+e*o*f+s*a*d-i*a*f+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],m=t[11],g=t[12],_=t[13],p=t[14],u=t[15],y=d*p*l-_*f*l+_*c*m-o*p*m-d*c*u+o*f*u,x=g*f*l-h*p*l-g*c*m+a*p*m+h*c*u-a*f*u,v=h*_*l-g*d*l+g*o*m-a*_*m-h*o*u+a*d*u,T=g*d*c-h*_*c-g*o*f+a*_*f+h*o*p-a*d*p,A=e*y+i*x+s*v+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return t[0]=y*P,t[1]=(_*f*r-d*p*r-_*s*m+i*p*m+d*s*u-i*f*u)*P,t[2]=(o*p*r-_*c*r+_*s*l-i*p*l-o*s*u+i*c*u)*P,t[3]=(d*c*r-o*f*r-d*s*l+i*f*l+o*s*m-i*c*m)*P,t[4]=x*P,t[5]=(h*p*r-g*f*r+g*s*m-e*p*m-h*s*u+e*f*u)*P,t[6]=(g*c*r-a*p*r-g*s*l+e*p*l+a*s*u-e*c*u)*P,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*m+e*c*m)*P,t[8]=v*P,t[9]=(g*d*r-h*_*r-g*i*m+e*_*m+h*i*u-e*d*u)*P,t[10]=(a*_*r-g*o*r+g*i*l-e*_*l-a*i*u+e*o*u)*P,t[11]=(h*o*r-a*d*r-h*i*l+e*d*l+a*i*m-e*o*m)*P,t[12]=T*P,t[13]=(h*_*s-g*d*s+g*i*f-e*_*f-h*i*p+e*d*p)*P,t[14]=(g*o*s-a*_*s-g*i*c+e*_*c+a*i*p-e*o*p)*P,t[15]=(a*d*s-h*o*s+h*i*c-e*d*c-a*i*f+e*o*f)*P,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,f=r*l,m=r*h,g=r*d,_=a*h,p=a*d,u=o*d,y=c*l,x=c*h,v=c*d,T=i.x,A=i.y,P=i.z;return s[0]=(1-(_+u))*T,s[1]=(m+v)*T,s[2]=(g-x)*T,s[3]=0,s[4]=(m-v)*A,s[5]=(1-(f+u))*A,s[6]=(p+y)*A,s[7]=0,s[8]=(g+x)*P,s[9]=(p-y)*P,s[10]=(1-(f+_))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Di.set(s[0],s[1],s[2]).length(),a=Di.set(s[4],s[5],s[6]).length(),o=Di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],dn.copy(this);let l=1/r,h=1/a,d=1/o;return dn.elements[0]*=l,dn.elements[1]*=l,dn.elements[2]*=l,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=d,dn.elements[9]*=d,dn.elements[10]*=d,e.setFromRotationMatrix(dn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Hn){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),m,g;if(o===Hn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Cr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Hn){let c=this.elements,l=1/(e-t),h=1/(i-s),d=1/(a-r),f=(e+t)*l,m=(i+s)*h,g,_;if(o===Hn)g=(a+r)*d,_=-2*d;else if(o===Cr)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Di=new z,dn=new me,Hu=new z(0,0,0),Vu=new z(1,1,1),Yn=new z,sr=new z,Je=new z,Xc=new me,qc=new en,Nr=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Xc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qc.setFromEuler(this),this.setFromQuaternion(qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nr.DEFAULT_ORDER="XYZ";var Ds=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gu=0,Yc=new z,Ui=new en,On=new me,rr=new z,Ms=new z,Wu=new z,Xu=new en,Zc=new z(1,0,0),$c=new z(0,1,0),Jc=new z(0,0,1),qu={type:"added"},Yu={type:"removed"},Ge=class n extends Tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new Nr,i=new en,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new ne}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.premultiply(Ui),this}rotateX(t){return this.rotateOnAxis(Zc,t)}rotateY(t){return this.rotateOnAxis($c,t)}rotateZ(t){return this.rotateOnAxis(Jc,t)}translateOnAxis(t,e){return Yc.copy(t).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zc,t)}translateY(t){return this.translateOnAxis($c,t)}translateZ(t){return this.translateOnAxis(Jc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?rr.copy(t):rr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Ms,rr,this.up):On.lookAt(rr,Ms,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Ui.setFromRotationMatrix(On),this.quaternion.premultiply(Ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(qu)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yu)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,Wu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,Xu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ge.DEFAULT_UP=new z(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new z,Fn=new z,Uo=new z,zn=new z,Ni=new z,Oi=new z,Kc=new z,No=new z,Oo=new z,Fo=new z,or=!1,qi=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),pn.subVectors(t,e),s.cross(pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){pn.subVectors(s,e),Fn.subVectors(i,e),Uo.subVectors(t,e);let a=pn.dot(pn),o=pn.dot(Fn),c=pn.dot(Uo),l=Fn.dot(Fn),h=Fn.dot(Uo),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getUV(t,e,i,s,r,a,o,c){return or===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),or=!0),this.getInterpolation(t,e,i,s,r,a,o,c)}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zn.x),c.addScaledVector(a,zn.y),c.addScaledVector(o,zn.z),c)}static isFrontFacing(t,e,i,s){return pn.subVectors(i,e),Fn.subVectors(t,e),pn.cross(Fn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),pn.cross(Fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return or===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),or=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ni.subVectors(s,i),Oi.subVectors(r,i),No.subVectors(t,i);let c=Ni.dot(No),l=Oi.dot(No);if(c<=0&&l<=0)return e.copy(i);Oo.subVectors(t,s);let h=Ni.dot(Oo),d=Oi.dot(Oo);if(h>=0&&d<=h)return e.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(Ni,a);Fo.subVectors(t,r);let m=Ni.dot(Fo),g=Oi.dot(Fo);if(g>=0&&m<=g)return e.copy(r);let _=m*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(Oi,o);let p=h*g-m*d;if(p<=0&&d-h>=0&&m-g>=0)return Kc.subVectors(r,s),o=(d-h)/(d-h+(m-g)),e.copy(s).addScaledVector(Kc,o);let u=1/(p+_+f);return a=_*u,o=f*u,e.copy(i).addScaledVector(Ni,a).addScaledVector(Oi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},ar={h:0,s:0,l:0};function zo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ue.workingColorSpace){if(t=Ua(t,1),e=ze(e,0,1),i=ze(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=zo(a,r,t+1/3),this.g=zo(a,r,t),this.b=zo(a,r,t-1/3)}return ue.toWorkingColorSpace(this,s),this}setStyle(t,e=De){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let i=Yl[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=To(t.r),this.g=To(t.g),this.b=To(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return ue.fromWorkingColorSpace(Oe.copy(this),t),Math.round(ze(Oe.r*255,0,255))*65536+Math.round(ze(Oe.g*255,0,255))*256+Math.round(ze(Oe.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(Oe.copy(this),e);let i=Oe.r,s=Oe.g,r=Oe.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=De){ue.fromWorkingColorSpace(Oe.copy(this),t);let e=Oe.r,i=Oe.g,s=Oe.b;return t!==De?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(ar);let i=Ts(Zn.h,ar.h,e),s=Ts(Zn.s,ar.s,e),r=Ts(Zn.l,ar.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oe=new qt;qt.NAMES=Yl;var Zu=0,ti=class extends Tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=Ji,this.side=En,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mi,this.blendDst=gi,this.blendEquation=kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(i.blending=this.blending),this.side!==En&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==mi&&(i.blendSrc=this.blendSrc),this.blendDst!==gi&&(i.blendDst=this.blendDst),this.blendEquation!==kn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Sr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ns=class extends ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ee=new z,cr=new Ht,Te=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=zc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Xi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ke(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),i=ke(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),i=ke(i,this.array),s=ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),i=ke(i,this.array),s=ke(s,this.array),r=ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zc&&(t.usage=this.usage),t}};var Or=class extends Te{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Fr=class extends Te{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Le=class extends Te{constructor(t,e,i){super(new Float32Array(t),e,i)}};var $u=0,cn=new me,Bo=new Ge,Fi=new z,Ke=new Vn,bs=new Vn,Pe=new z,qe=class n extends Tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ql(t)?Fr:Or)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,i){return cn.makeTranslation(t,e,i),this.applyMatrix4(cn),this}scale(t,e,i){return cn.makeScale(t,e,i),this.applyMatrix4(cn),this}lookAt(t){return Bo.lookAt(t),Bo.updateMatrix(),this.applyMatrix4(Bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Le(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Pe.addVectors(Ke.min,bs.min),Ke.expandByPoint(Pe),Pe.addVectors(Ke.max,bs.max),Ke.expandByPoint(Pe)):(Ke.expandByPoint(bs.min),Ke.expandByPoint(bs.max))}Ke.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Pe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Pe.fromBufferAttribute(o,l),c&&(Fi.fromBufferAttribute(t,l),Pe.add(Fi)),s=Math.max(s,i.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let E=0;E<o;E++)l[E]=new z,h[E]=new z;let d=new z,f=new z,m=new z,g=new Ht,_=new Ht,p=new Ht,u=new z,y=new z;function x(E,B,st){d.fromArray(s,E*3),f.fromArray(s,B*3),m.fromArray(s,st*3),g.fromArray(a,E*2),_.fromArray(a,B*2),p.fromArray(a,st*2),f.sub(d),m.sub(d),_.sub(g),p.sub(g);let ht=1/(_.x*p.y-p.x*_.y);isFinite(ht)&&(u.copy(f).multiplyScalar(p.y).addScaledVector(m,-_.y).multiplyScalar(ht),y.copy(m).multiplyScalar(_.x).addScaledVector(f,-p.x).multiplyScalar(ht),l[E].add(u),l[B].add(u),l[st].add(u),h[E].add(y),h[B].add(y),h[st].add(y))}let v=this.groups;v.length===0&&(v=[{start:0,count:i.length}]);for(let E=0,B=v.length;E<B;++E){let st=v[E],ht=st.start,D=st.count;for(let Y=ht,I=ht+D;Y<I;Y+=3)x(i[Y+0],i[Y+1],i[Y+2])}let T=new z,A=new z,P=new z,X=new z;function M(E){P.fromArray(r,E*3),X.copy(P);let B=l[E];T.copy(B),T.sub(P.multiplyScalar(P.dot(B))).normalize(),A.crossVectors(X,B);let ht=A.dot(h[E])<0?-1:1;c[E*4]=T.x,c[E*4+1]=T.y,c[E*4+2]=T.z,c[E*4+3]=ht}for(let E=0,B=v.length;E<B;++E){let st=v[E],ht=st.start,D=st.count;for(let Y=ht,I=ht+D;Y<I;Y+=3)M(i[Y+0]),M(i[Y+1]),M(i[Y+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new z,r=new z,a=new z,o=new z,c=new z,l=new z,h=new z,d=new z;if(t)for(let f=0,m=t.count;f<m;f+=3){let g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,p),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h),m=0,g=0;for(let _=0,p=c.length;_<p;_++){o.isInterleavedBufferAttribute?m=c[_]*o.data.stride+o.offset:m=c[_]*h;for(let u=0;u<h;u++)f[g++]=l[m++]}return new Te(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let f=l[h],m=t(f,i);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let m=l[d];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jc=new me,ci=new xi,lr=new Qn,Qc=new z,zi=new z,Bi=new z,ki=new z,ko=new z,hr=new z,ur=new Ht,fr=new Ht,dr=new Ht,tl=new z,el=new z,nl=new z,pr=new z,mr=new z,xe=class extends Ge{constructor(t=new qe,e=new ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){hr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(ko.fromBufferAttribute(d,t),a?hr.addScaledVector(ko,h):hr.addScaledVector(ko.sub(e),h))}e.add(hr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lr.copy(i.boundingSphere),lr.applyMatrix4(r),ci.copy(t.ray).recast(t.near),!(lr.containsPoint(ci.origin)===!1&&(ci.intersectSphere(lr,Qc)===null||ci.origin.distanceToSquared(Qc)>(t.far-t.near)**2))&&(jc.copy(r).invert(),ci.copy(t.ray).applyMatrix4(jc),!(i.boundingBox!==null&&ci.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ci)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let p=f[g],u=a[p.materialIndex],y=Math.max(p.start,m.start),x=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let v=y,T=x;v<T;v+=3){let A=o.getX(v),P=o.getX(v+1),X=o.getX(v+2);s=gr(this,u,t,i,l,h,d,A,P,X),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=g,u=_;p<u;p+=3){let y=o.getX(p),x=o.getX(p+1),v=o.getX(p+2);s=gr(this,a,t,i,l,h,d,y,x,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let p=f[g],u=a[p.materialIndex],y=Math.max(p.start,m.start),x=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let v=y,T=x;v<T;v+=3){let A=v,P=v+1,X=v+2;s=gr(this,u,t,i,l,h,d,A,P,X),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let p=g,u=_;p<u;p+=3){let y=p,x=p+1,v=p+2;s=gr(this,a,t,i,l,h,d,y,x,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Ju(n,t,e,i,s,r,a,o){let c;if(t.side===Xe?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===En,o),c===null)return null;mr.copy(o),mr.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(mr);return l<e.near||l>e.far?null:{distance:l,point:mr.clone(),object:n}}function gr(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,zi),n.getVertexPosition(c,Bi),n.getVertexPosition(l,ki);let h=Ju(n,t,e,i,zi,Bi,ki,pr);if(h){s&&(ur.fromBufferAttribute(s,o),fr.fromBufferAttribute(s,c),dr.fromBufferAttribute(s,l),h.uv=qi.getInterpolation(pr,zi,Bi,ki,ur,fr,dr,new Ht)),r&&(ur.fromBufferAttribute(r,o),fr.fromBufferAttribute(r,c),dr.fromBufferAttribute(r,l),h.uv1=qi.getInterpolation(pr,zi,Bi,ki,ur,fr,dr,new Ht),h.uv2=h.uv1),a&&(tl.fromBufferAttribute(a,o),el.fromBufferAttribute(a,c),nl.fromBufferAttribute(a,l),h.normal=qi.getInterpolation(pr,zi,Bi,ki,tl,el,nl,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new z,materialIndex:0};qi.getNormal(zi,Bi,ki,d.normal),h.face=d}return h}var Us=class n extends qe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],f=0,m=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(d,2));function g(_,p,u,y,x,v,T,A,P,X,M){let E=v/P,B=T/X,st=v/2,ht=T/2,D=A/2,Y=P+1,I=X+1,nt=0,tt=0,it=new z;for(let rt=0;rt<I;rt++){let at=rt*B-ht;for(let ut=0;ut<Y;ut++){let k=ut*E-st;it[_]=k*y,it[p]=at*x,it[u]=D,l.push(it.x,it.y,it.z),it[_]=0,it[p]=0,it[u]=A>0?1:-1,h.push(it.x,it.y,it.z),d.push(ut/P),d.push(1-rt/X),nt+=1}}for(let rt=0;rt<X;rt++)for(let at=0;at<P;at++){let ut=f+at+Y*rt,k=f+at+Y*(rt+1),ct=f+(at+1)+Y*(rt+1),Mt=f+(at+1)+Y*rt;c.push(ut,k,Mt),c.push(k,ct,Mt),tt+=6}o.addGroup(m,tt,M),m+=tt,f+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function is(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function He(n){let t={};for(let e=0;e<n.length;e++){let i=is(n[e]);for(let s in i)t[s]=i[s]}return t}function Ku(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Zl(n){return n.getRenderTarget()===null?n.outputColorSpace:ue.workingColorSpace}var ju={clone:is,merge:He},Qu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qu,this.fragmentShader=tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=Ku(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ss=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ve=class extends ss{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Es*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(Es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Es*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Hi=-90,Vi=1,na=class extends Ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ve(Hi,Vi,t,e);s.layers=this.layers,this.add(s);let r=new Ve(Hi,Vi,t,e);r.layers=this.layers,this.add(r);let a=new Ve(Hi,Vi,t,e);a.layers=this.layers,this.add(a);let o=new Ve(Hi,Vi,t,e);o.layers=this.layers,this.add(o);let c=new Ve(Hi,Vi,t,e);c.layers=this.layers,this.add(c);let l=new Ve(Hi,Vi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Hn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Cr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,f,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},zr=class extends tn{constructor(t,e,i,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Qi,super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ia=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(As("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===pi?De:ln),this.texture=new zr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Fe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Us(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xe,blending:Jn});r.uniforms.tEquirect.value=e;let a=new xe(s,r),o=e.minFilter;return e.minFilter===Ps&&(e.minFilter=Fe),new na(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ho=new z,ef=new z,nf=new ne,je=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ho.subVectors(i,e).cross(ef.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ho),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||nf.getNormalMatrix(t),s=this.coplanarPoint(Ho).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},li=new Qn,xr=new z,Ns=class{constructor(t=new je,e=new je,i=new je,s=new je,r=new je,a=new je){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hn){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],m=s[8],g=s[9],_=s[10],p=s[11],u=s[12],y=s[13],x=s[14],v=s[15];if(i[0].setComponents(c-r,f-l,p-m,v-u).normalize(),i[1].setComponents(c+r,f+l,p+m,v+u).normalize(),i[2].setComponents(c+a,f+h,p+g,v+y).normalize(),i[3].setComponents(c-a,f-h,p-g,v-y).normalize(),i[4].setComponents(c-o,f-d,p-_,v-x).normalize(),e===Hn)i[5].setComponents(c+o,f+d,p+_,v+x).normalize();else if(e===Cr)i[5].setComponents(o,d,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(t){return li.center.set(0,0,0),li.radius=.7071067811865476,li.applyMatrix4(t.matrixWorld),this.intersectsSphere(li)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(xr.x=s.normal.x>0?t.max.x:t.min.x,xr.y=s.normal.y>0?t.max.y:t.min.y,xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $l(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function sf(n,t){let e=t.isWebGL2,i=new WeakMap;function s(l,h){let d=l.array,f=l.usage,m=d.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,d,f),l.onUploadCallback();let _;if(d instanceof Float32Array)_=n.FLOAT;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=n.SHORT;else if(d instanceof Uint32Array)_=n.UNSIGNED_INT;else if(d instanceof Int32Array)_=n.INT;else if(d instanceof Int8Array)_=n.BYTE;else if(d instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:m}}function r(l,h,d){let f=h.array,m=h._updateRange,g=h.updateRanges;if(n.bindBuffer(d,l),m.count===-1&&g.length===0&&n.bufferSubData(d,0,f),g.length!==0){for(let _=0,p=g.length;_<p;_++){let u=g[_];e?n.bufferSubData(d,u.start*f.BYTES_PER_ELEMENT,f,u.start,u.count):n.bufferSubData(d,u.start*f.BYTES_PER_ELEMENT,f.subarray(u.start,u.start+u.count))}h.clearUpdateRanges()}m.count!==-1&&(e?n.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):n.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(n.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=i.get(l);(!f||f.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let d=i.get(l);if(d===void 0)i.set(l,s(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,l,h),d.version=l.version}}return{get:a,remove:o,update:c}}var An=class n extends qe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,d=t/o,f=e/c,m=[],g=[],_=[],p=[];for(let u=0;u<h;u++){let y=u*f-a;for(let x=0;x<l;x++){let v=x*d-r;g.push(v,-y,0),_.push(0,0,1),p.push(x/o),p.push(1-u/c)}}for(let u=0;u<c;u++)for(let y=0;y<o;y++){let x=y+l*u,v=y+l*(u+1),T=y+1+l*(u+1),A=y+1+l*u;m.push(x,v,A),m.push(v,T,A)}this.setIndex(m),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(_,3)),this.setAttribute("uv",new Le(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},rf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,of=`#ifdef USE_ALPHAHASH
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
#endif`,af=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uf=`#ifdef USE_AOMAP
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
#endif`,ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,df=`#ifdef USE_BATCHING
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
#endif`,pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,mf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_f=`#ifdef USE_IRIDESCENCE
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
#endif`,vf=`#ifdef USE_BUMPMAP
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
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Af=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Rf=`#define PI 3.141592653589793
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
} // validated`,Cf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pf=`vec3 transformedNormal = objectNormal;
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
#endif`,Lf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Of=`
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
}`,Ff=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bf=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Vf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qf=`#ifdef USE_GRADIENTMAP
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
}`,Yf=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Zf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kf=`uniform bool receiveShadow;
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
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ed=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,id=`PhysicalMaterial material;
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
#endif`,sd=`struct PhysicalMaterial {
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
}`,rd=`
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
#endif`,od=`#if defined( RE_IndirectDiffuse )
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
#endif`,ad=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ld=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,ud=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,fd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,md=`#if defined( USE_POINTS_UV )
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
#endif`,gd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_d=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vd=`#ifdef USE_MORPHNORMALS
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
#endif`,yd=`#ifdef USE_MORPHTARGETS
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
#endif`,Md=`#ifdef USE_MORPHTARGETS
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
#endif`,bd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ed=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Td=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ad=`#ifdef USE_NORMALMAP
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
#endif`,Rd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ld=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Id=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ud=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Od=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gd=`float getShadowMask() {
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
}`,Wd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xd=`#ifdef USE_SKINNING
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
#endif`,qd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yd=`#ifdef USE_SKINNING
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
#endif`,Zd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$d=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jd=`#ifdef USE_TRANSMISSION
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
#endif`,Qd=`#ifdef USE_TRANSMISSION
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rp=`uniform sampler2D t2D;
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
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ap=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hp=`#include <common>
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
}`,up=`#if DEPTH_PACKING == 3200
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
}`,fp=`#define DISTANCE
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
}`,dp=`#define DISTANCE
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gp=`uniform float scale;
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
}`,xp=`uniform vec3 diffuse;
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
}`,_p=`#include <common>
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
}`,vp=`uniform vec3 diffuse;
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
}`,yp=`#define LAMBERT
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
}`,Mp=`#define LAMBERT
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
}`,bp=`#define MATCAP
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
}`,Sp=`#define MATCAP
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
}`,wp=`#define NORMAL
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
}`,Ep=`#define NORMAL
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
}`,Tp=`#define PHONG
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
}`,Ap=`#define PHONG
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
}`,Rp=`#define STANDARD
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
}`,Cp=`#define STANDARD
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
}`,Pp=`#define TOON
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
}`,Lp=`#define TOON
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
}`,Ip=`uniform float size;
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
}`,Dp=`uniform vec3 diffuse;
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
}`,Up=`#include <common>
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
}`,Np=`uniform vec3 color;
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
}`,Op=`uniform float rotation;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:rf,alphahash_pars_fragment:of,alphamap_fragment:af,alphamap_pars_fragment:cf,alphatest_fragment:lf,alphatest_pars_fragment:hf,aomap_fragment:uf,aomap_pars_fragment:ff,batching_pars_vertex:df,batching_vertex:pf,begin_vertex:mf,beginnormal_vertex:gf,bsdfs:xf,iridescence_fragment:_f,bumpmap_pars_fragment:vf,clipping_planes_fragment:yf,clipping_planes_pars_fragment:Mf,clipping_planes_pars_vertex:bf,clipping_planes_vertex:Sf,color_fragment:wf,color_pars_fragment:Ef,color_pars_vertex:Tf,color_vertex:Af,common:Rf,cube_uv_reflection_fragment:Cf,defaultnormal_vertex:Pf,displacementmap_pars_vertex:Lf,displacementmap_vertex:If,emissivemap_fragment:Df,emissivemap_pars_fragment:Uf,colorspace_fragment:Nf,colorspace_pars_fragment:Of,envmap_fragment:Ff,envmap_common_pars_fragment:zf,envmap_pars_fragment:Bf,envmap_pars_vertex:kf,envmap_physical_pars_fragment:jf,envmap_vertex:Hf,fog_vertex:Vf,fog_pars_vertex:Gf,fog_fragment:Wf,fog_pars_fragment:Xf,gradientmap_pars_fragment:qf,lightmap_fragment:Yf,lightmap_pars_fragment:Zf,lights_lambert_fragment:$f,lights_lambert_pars_fragment:Jf,lights_pars_begin:Kf,lights_toon_fragment:Qf,lights_toon_pars_fragment:td,lights_phong_fragment:ed,lights_phong_pars_fragment:nd,lights_physical_fragment:id,lights_physical_pars_fragment:sd,lights_fragment_begin:rd,lights_fragment_maps:od,lights_fragment_end:ad,logdepthbuf_fragment:cd,logdepthbuf_pars_fragment:ld,logdepthbuf_pars_vertex:hd,logdepthbuf_vertex:ud,map_fragment:fd,map_pars_fragment:dd,map_particle_fragment:pd,map_particle_pars_fragment:md,metalnessmap_fragment:gd,metalnessmap_pars_fragment:xd,morphcolor_vertex:_d,morphnormal_vertex:vd,morphtarget_pars_vertex:yd,morphtarget_vertex:Md,normal_fragment_begin:bd,normal_fragment_maps:Sd,normal_pars_fragment:wd,normal_pars_vertex:Ed,normal_vertex:Td,normalmap_pars_fragment:Ad,clearcoat_normal_fragment_begin:Rd,clearcoat_normal_fragment_maps:Cd,clearcoat_pars_fragment:Pd,iridescence_pars_fragment:Ld,opaque_fragment:Id,packing:Dd,premultiplied_alpha_fragment:Ud,project_vertex:Nd,dithering_fragment:Od,dithering_pars_fragment:Fd,roughnessmap_fragment:zd,roughnessmap_pars_fragment:Bd,shadowmap_pars_fragment:kd,shadowmap_pars_vertex:Hd,shadowmap_vertex:Vd,shadowmask_pars_fragment:Gd,skinbase_vertex:Wd,skinning_pars_vertex:Xd,skinning_vertex:qd,skinnormal_vertex:Yd,specularmap_fragment:Zd,specularmap_pars_fragment:$d,tonemapping_fragment:Jd,tonemapping_pars_fragment:Kd,transmission_fragment:jd,transmission_pars_fragment:Qd,uv_pars_fragment:tp,uv_pars_vertex:ep,uv_vertex:np,worldpos_vertex:ip,background_vert:sp,background_frag:rp,backgroundCube_vert:op,backgroundCube_frag:ap,cube_vert:cp,cube_frag:lp,depth_vert:hp,depth_frag:up,distanceRGBA_vert:fp,distanceRGBA_frag:dp,equirect_vert:pp,equirect_frag:mp,linedashed_vert:gp,linedashed_frag:xp,meshbasic_vert:_p,meshbasic_frag:vp,meshlambert_vert:yp,meshlambert_frag:Mp,meshmatcap_vert:bp,meshmatcap_frag:Sp,meshnormal_vert:wp,meshnormal_frag:Ep,meshphong_vert:Tp,meshphong_frag:Ap,meshphysical_vert:Rp,meshphysical_frag:Cp,meshtoon_vert:Pp,meshtoon_frag:Lp,points_vert:Ip,points_frag:Dp,shadow_vert:Up,shadow_frag:Np,sprite_vert:Op,sprite_frag:Fp},yt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Sn={basic:{uniforms:He([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:He([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new qt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:He([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:He([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:He([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new qt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:He([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:He([yt.points,yt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:He([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:He([yt.common,yt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:He([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:He([yt.sprite,yt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:He([yt.common,yt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:He([yt.lights,yt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Sn.physical={uniforms:He([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var _r={r:0,b:0,g:0};function zp(n,t,e,i,s,r,a){let o=new qt(0),c=r===!0?0:1,l,h,d=null,f=0,m=null;function g(p,u){let y=!1,x=u.isScene===!0?u.background:null;x&&x.isTexture&&(x=(u.backgroundBlurriness>0?e:t).get(x)),x===null?_(o,c):x&&x.isColor&&(_(x,1),y=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Zr)?(h===void 0&&(h=new xe(new Us(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:is(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=ue.getTransfer(x.colorSpace)!==de,(d!==x||f!==x.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,d=x,f=x.version,m=n.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new xe(new An(2,2),new Be({name:"BackgroundMaterial",uniforms:is(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,l.material.toneMapped=ue.getTransfer(x.colorSpace)!==de,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,d=x,f=x.version,m=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function _(p,u){p.getRGB(_r,Zl(n)),i.buffers.color.setClear(_r.r,_r.g,_r.b,u,a)}return{getClearColor:function(){return o},setClearColor:function(p,u=1){o.set(p),c=u,_(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,_(o,c)},render:g}}function Bp(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},c=p(null),l=c,h=!1;function d(D,Y,I,nt,tt){let it=!1;if(a){let rt=_(nt,I,Y);l!==rt&&(l=rt,m(l.object)),it=u(D,nt,I,tt),it&&y(D,nt,I,tt)}else{let rt=Y.wireframe===!0;(l.geometry!==nt.id||l.program!==I.id||l.wireframe!==rt)&&(l.geometry=nt.id,l.program=I.id,l.wireframe=rt,it=!0)}tt!==null&&e.update(tt,n.ELEMENT_ARRAY_BUFFER),(it||h)&&(h=!1,X(D,Y,I,nt),tt!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(tt).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function m(D){return i.isWebGL2?n.bindVertexArray(D):r.bindVertexArrayOES(D)}function g(D){return i.isWebGL2?n.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function _(D,Y,I){let nt=I.wireframe===!0,tt=o[D.id];tt===void 0&&(tt={},o[D.id]=tt);let it=tt[Y.id];it===void 0&&(it={},tt[Y.id]=it);let rt=it[nt];return rt===void 0&&(rt=p(f()),it[nt]=rt),rt}function p(D){let Y=[],I=[],nt=[];for(let tt=0;tt<s;tt++)Y[tt]=0,I[tt]=0,nt[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:I,attributeDivisors:nt,object:D,attributes:{},index:null}}function u(D,Y,I,nt){let tt=l.attributes,it=Y.attributes,rt=0,at=I.getAttributes();for(let ut in at)if(at[ut].location>=0){let ct=tt[ut],Mt=it[ut];if(Mt===void 0&&(ut==="instanceMatrix"&&D.instanceMatrix&&(Mt=D.instanceMatrix),ut==="instanceColor"&&D.instanceColor&&(Mt=D.instanceColor)),ct===void 0||ct.attribute!==Mt||Mt&&ct.data!==Mt.data)return!0;rt++}return l.attributesNum!==rt||l.index!==nt}function y(D,Y,I,nt){let tt={},it=Y.attributes,rt=0,at=I.getAttributes();for(let ut in at)if(at[ut].location>=0){let ct=it[ut];ct===void 0&&(ut==="instanceMatrix"&&D.instanceMatrix&&(ct=D.instanceMatrix),ut==="instanceColor"&&D.instanceColor&&(ct=D.instanceColor));let Mt={};Mt.attribute=ct,ct&&ct.data&&(Mt.data=ct.data),tt[ut]=Mt,rt++}l.attributes=tt,l.attributesNum=rt,l.index=nt}function x(){let D=l.newAttributes;for(let Y=0,I=D.length;Y<I;Y++)D[Y]=0}function v(D){T(D,0)}function T(D,Y){let I=l.newAttributes,nt=l.enabledAttributes,tt=l.attributeDivisors;I[D]=1,nt[D]===0&&(n.enableVertexAttribArray(D),nt[D]=1),tt[D]!==Y&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,Y),tt[D]=Y)}function A(){let D=l.newAttributes,Y=l.enabledAttributes;for(let I=0,nt=Y.length;I<nt;I++)Y[I]!==D[I]&&(n.disableVertexAttribArray(I),Y[I]=0)}function P(D,Y,I,nt,tt,it,rt){rt===!0?n.vertexAttribIPointer(D,Y,I,tt,it):n.vertexAttribPointer(D,Y,I,nt,tt,it)}function X(D,Y,I,nt){if(i.isWebGL2===!1&&(D.isInstancedMesh||nt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let tt=nt.attributes,it=I.getAttributes(),rt=Y.defaultAttributeValues;for(let at in it){let ut=it[at];if(ut.location>=0){let k=tt[at];if(k===void 0&&(at==="instanceMatrix"&&D.instanceMatrix&&(k=D.instanceMatrix),at==="instanceColor"&&D.instanceColor&&(k=D.instanceColor)),k!==void 0){let ct=k.normalized,Mt=k.itemSize,At=e.get(k);if(At===void 0)continue;let Lt=At.buffer,kt=At.type,Vt=At.bytesPerElement,Ot=i.isWebGL2===!0&&(kt===n.INT||kt===n.UNSIGNED_INT||k.gpuType===Nl);if(k.isInterleavedBufferAttribute){let Xt=k.data,Q=Xt.stride,fe=k.offset;if(Xt.isInstancedInterleavedBuffer){for(let Et=0;Et<ut.locationSize;Et++)T(ut.location+Et,Xt.meshPerAttribute);D.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=Xt.meshPerAttribute*Xt.count)}else for(let Et=0;Et<ut.locationSize;Et++)v(ut.location+Et);n.bindBuffer(n.ARRAY_BUFFER,Lt);for(let Et=0;Et<ut.locationSize;Et++)P(ut.location+Et,Mt/ut.locationSize,kt,ct,Q*Vt,(fe+Mt/ut.locationSize*Et)*Vt,Ot)}else{if(k.isInstancedBufferAttribute){for(let Xt=0;Xt<ut.locationSize;Xt++)T(ut.location+Xt,k.meshPerAttribute);D.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Xt=0;Xt<ut.locationSize;Xt++)v(ut.location+Xt);n.bindBuffer(n.ARRAY_BUFFER,Lt);for(let Xt=0;Xt<ut.locationSize;Xt++)P(ut.location+Xt,Mt/ut.locationSize,kt,ct,Mt*Vt,Mt/ut.locationSize*Xt*Vt,Ot)}}else if(rt!==void 0){let ct=rt[at];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(ut.location,ct);break;case 3:n.vertexAttrib3fv(ut.location,ct);break;case 4:n.vertexAttrib4fv(ut.location,ct);break;default:n.vertexAttrib1fv(ut.location,ct)}}}}A()}function M(){st();for(let D in o){let Y=o[D];for(let I in Y){let nt=Y[I];for(let tt in nt)g(nt[tt].object),delete nt[tt];delete Y[I]}delete o[D]}}function E(D){if(o[D.id]===void 0)return;let Y=o[D.id];for(let I in Y){let nt=Y[I];for(let tt in nt)g(nt[tt].object),delete nt[tt];delete Y[I]}delete o[D.id]}function B(D){for(let Y in o){let I=o[Y];if(I[D.id]===void 0)continue;let nt=I[D.id];for(let tt in nt)g(nt[tt].object),delete nt[tt];delete I[D.id]}}function st(){ht(),h=!0,l!==c&&(l=c,m(l.object))}function ht(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:st,resetDefaultState:ht,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:B,initAttributes:x,enableAttribute:v,disableUnusedAttributes:A}}function kp(n,t,e,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,d){n.drawArrays(r,h,d),e.update(d,r,1)}function c(h,d,f){if(f===0)return;let m,g;if(s)m=n,g="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,h,d,f),e.update(d,r,f)}function l(h,d,f){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f;g++)this.render(h[g],d[g]);else{m.multiDrawArraysWEBGL(r,h,0,d,0,f);let g=0;for(let _=0;_<f;_++)g+=d[_];e.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function Hp(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),u=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,v=a||t.has("OES_texture_float"),T=x&&v,A=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:p,maxVaryings:u,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:v,floatVertexTextures:T,maxSamples:A}}function Vp(n){let t=this,e=null,i=0,s=!1,r=!1,a=new je,o=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||i!==0||s;return s=f,i=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,m){let g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,u=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let y=r?0:i,x=y*4,v=u.clippingState||null;c.value=v,v=h(g,f,x,m);for(let T=0;T!==x;++T)v[T]=e[T];u.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,m,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=c.value,g!==!0||p===null){let u=m+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<u)&&(p=new Float32Array(u));for(let x=0,v=m;x!==_;++x,v+=4)a.copy(d[x]).applyMatrix4(y,o),a.normal.toArray(p,v),p[v+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Gp(n){let t=new WeakMap;function e(a,o){return o===$o?a.mapping=Qi:o===Jo&&(a.mapping=ts),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===$o||o===Jo)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ia(c.height/2);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Br=class extends ss{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yi=4,il=[.125,.215,.35,.446,.526,.582],ui=20,Vo=new Br,sl=new qt,Go=null,Wo=0,Xo=0,hi=(1+Math.sqrt(5))/2,Gi=1/hi,rl=[new z(1,1,1),new z(-1,1,1),new z(1,1,-1),new z(-1,1,-1),new z(0,hi,Gi),new z(0,hi,-Gi),new z(Gi,0,hi),new z(-Gi,0,hi),new z(hi,Gi,0),new z(-hi,Gi,0)],kr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Go=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=al(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Go,Wo,Xo),t.scissorTest=!1,vr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Go=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Fe,minFilter:Fe,generateMipmaps:!1,type:Ls,format:gn,colorSpace:xn,depthBuffer:!1},s=ol(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ol(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wp(r)),this._blurMaterial=Xp(r,t,e)}return s}_compileMaterial(t){let e=new xe(this._lodPlanes[0],t);this._renderer.compile(e,Vo)}_sceneToCubeUV(t,e,i,s){let o=new Ve(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(sl),h.toneMapping=Kn,h.autoClear=!1;let m=new ns({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),g=new xe(new Us,m),_=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,_=!0):(m.color.copy(sl),_=!0);for(let u=0;u<6;u++){let y=u%3;y===0?(o.up.set(0,c[u],0),o.lookAt(l[u],0,0)):y===1?(o.up.set(0,0,c[u]),o.lookAt(0,l[u],0)):(o.up.set(0,c[u],0),o.lookAt(0,0,l[u]));let x=this._cubeSize;vr(s,y*x,u>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Qi||t.mapping===ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=al());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new xe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;vr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Vo)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=rl[(s-1)%rl.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new xe(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ui-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):ui;p>ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ui}`);let u=[],y=0;for(let P=0;P<ui;++P){let X=P/_,M=Math.exp(-X*X/2);u.push(M),P===0?y+=M:P<p&&(y+=2*M)}for(let P=0;P<u.length;P++)u[P]=u[P]/y;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-i;let v=this._sizeLods[s],T=3*v*(s>x-Yi?s-x+Yi:0),A=4*(this._cubeSize-v);vr(e,T,A,3*v,2*v),c.setRenderTarget(e),c.render(d,Vo)}};function Wp(n){let t=[],e=[],i=[],s=n,r=n-Yi+1+il.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>n-Yi?c=il[a-n+Yi-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,g=6,_=3,p=2,u=1,y=new Float32Array(_*g*m),x=new Float32Array(p*g*m),v=new Float32Array(u*g*m);for(let A=0;A<m;A++){let P=A%3*2/3-1,X=A>2?0:-1,M=[P,X,0,P+2/3,X,0,P+2/3,X+1,0,P,X,0,P+2/3,X+1,0,P,X+1,0];y.set(M,_*g*A),x.set(f,p*g*A);let E=[A,A,A,A,A,A];v.set(E,u*g*A)}let T=new qe;T.setAttribute("position",new Te(y,_)),T.setAttribute("uv",new Te(x,p)),T.setAttribute("faceIndex",new Te(v,u)),t.push(T),s>Yi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ol(n,t,e){let i=new _n(n,t,e);return i.texture.mapping=Zr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function vr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Xp(n,t,e){let i=new Float32Array(ui),s=new z(0,1,0);return new Be({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Na(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function al(){return new Be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Na(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function cl(){return new Be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Na(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Na(){return`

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
	`}function qp(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===$o||c===Jo,h=c===Qi||c===ts;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=t.get(o);return e===null&&(e=new kr(n)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),t.set(o,d),d.texture}else{if(t.has(o))return t.get(o).texture;{let d=o.image;if(l&&d&&d.height>0||h&&d&&s(d)){e===null&&(e=new kr(n));let f=l?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Yp(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Zp(n,t,e,i){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let p=0,u=_.length;p<u;p++)t.remove(_[p])}f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let g in f)t.update(f[g],n.ARRAY_BUFFER);let m=d.morphAttributes;for(let g in m){let _=m[g];for(let p=0,u=_.length;p<u;p++)t.update(_[p],n.ARRAY_BUFFER)}}function l(d){let f=[],m=d.index,g=d.attributes.position,_=0;if(m!==null){let y=m.array;_=m.version;for(let x=0,v=y.length;x<v;x+=3){let T=y[x+0],A=y[x+1],P=y[x+2];f.push(T,A,A,P,P,T)}}else if(g!==void 0){let y=g.array;_=g.version;for(let x=0,v=y.length/3-1;x<v;x+=3){let T=x+0,A=x+1,P=x+2;f.push(T,A,A,P,P,T)}}else return;let p=new(ql(f)?Fr:Or)(f,1);p.version=_;let u=r.get(d);u&&t.remove(u),r.set(d,p)}function h(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function $p(n,t,e,i){let s=i.isWebGL2,r;function a(m){r=m}let o,c;function l(m){o=m.type,c=m.bytesPerElement}function h(m,g){n.drawElements(r,g,o,m*c),e.update(g,r,1)}function d(m,g,_){if(_===0)return;let p,u;if(s)p=n,u="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[u](r,g,o,m*c,_),e.update(g,r,_)}function f(m,g,_){if(_===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<_;u++)this.render(m[u]/c,g[u]);else{p.multiDrawElementsWEBGL(r,g,0,o,m,0,_);let u=0;for(let y=0;y<_;y++)u+=g[y];e.update(u,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=d,this.renderMultiDraw=f}function Jp(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Kp(n,t){return n[0]-t[0]}function jp(n,t){return Math.abs(t[1])-Math.abs(n[1])}function Qp(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,a=new we,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,d){let f=l.morphTargetInfluences;if(t.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0,_=r.get(h);if(_===void 0||_.count!==g){let D=function(){st.dispose(),r.delete(h),h.removeEventListener("dispose",D)};_!==void 0&&_.texture.dispose();let y=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,T=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],P=h.morphAttributes.color||[],X=0;y===!0&&(X=1),x===!0&&(X=2),v===!0&&(X=3);let M=h.attributes.position.count*X,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let B=new Float32Array(M*E*4*g),st=new Ur(B,M,E,g);st.type=$n,st.needsUpdate=!0;let ht=X*4;for(let Y=0;Y<g;Y++){let I=T[Y],nt=A[Y],tt=P[Y],it=M*E*4*Y;for(let rt=0;rt<I.count;rt++){let at=rt*ht;y===!0&&(a.fromBufferAttribute(I,rt),B[it+at+0]=a.x,B[it+at+1]=a.y,B[it+at+2]=a.z,B[it+at+3]=0),x===!0&&(a.fromBufferAttribute(nt,rt),B[it+at+4]=a.x,B[it+at+5]=a.y,B[it+at+6]=a.z,B[it+at+7]=0),v===!0&&(a.fromBufferAttribute(tt,rt),B[it+at+8]=a.x,B[it+at+9]=a.y,B[it+at+10]=a.z,B[it+at+11]=tt.itemSize===4?a.w:1)}}_={count:g,texture:st,size:new Ht(M,E)},r.set(h,_),h.addEventListener("dispose",D)}let p=0;for(let y=0;y<f.length;y++)p+=f[y];let u=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(n,"morphTargetBaseInfluence",u),d.getUniforms().setValue(n,"morphTargetInfluences",f),d.getUniforms().setValue(n,"morphTargetsTexture",_.texture,e),d.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}else{let m=f===void 0?0:f.length,g=i[h.id];if(g===void 0||g.length!==m){g=[];for(let x=0;x<m;x++)g[x]=[x,0];i[h.id]=g}for(let x=0;x<m;x++){let v=g[x];v[0]=x,v[1]=f[x]}g.sort(jp);for(let x=0;x<8;x++)x<m&&g[x][1]?(o[x][0]=g[x][0],o[x][1]=g[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(Kp);let _=h.morphAttributes.position,p=h.morphAttributes.normal,u=0;for(let x=0;x<8;x++){let v=o[x],T=v[0],A=v[1];T!==Number.MAX_SAFE_INTEGER&&A?(_&&h.getAttribute("morphTarget"+x)!==_[T]&&h.setAttribute("morphTarget"+x,_[T]),p&&h.getAttribute("morphNormal"+x)!==p[T]&&h.setAttribute("morphNormal"+x,p[T]),s[x]=A,u+=A):(_&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),p&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let y=h.morphTargetsRelative?1:1-u;d.getUniforms().setValue(n,"morphTargetBaseInfluence",y),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function tm(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var rs=class extends tn{constructor(t,e,i,s,r,a,o,c,l,h){if(h=h!==void 0?h:di,h!==di&&h!==es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===di&&(i=wn),i===void 0&&h===es&&(i=fi),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ie,this.minFilter=c!==void 0?c:Ie,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Jl=new tn,Kl=new rs(1,1);Kl.compareFunction=Wl;var jl=new Ur,Ql=new ea,th=new zr,ll=[],hl=[],ul=new Float32Array(16),fl=new Float32Array(9),dl=new Float32Array(4);function hs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=ll[s];if(r===void 0&&(r=new Float32Array(s),ll[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ae(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Re(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Jr(n,t){let e=hl[t];e===void 0&&(e=new Int32Array(t),hl[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function em(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function nm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2fv(this.addr,t),Re(e,t)}}function im(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;n.uniform3fv(this.addr,t),Re(e,t)}}function sm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4fv(this.addr,t),Re(e,t)}}function rm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;dl.set(i),n.uniformMatrix2fv(this.addr,!1,dl),Re(e,i)}}function om(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;fl.set(i),n.uniformMatrix3fv(this.addr,!1,fl),Re(e,i)}}function am(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;ul.set(i),n.uniformMatrix4fv(this.addr,!1,ul),Re(e,i)}}function cm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function lm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2iv(this.addr,t),Re(e,t)}}function hm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;n.uniform3iv(this.addr,t),Re(e,t)}}function um(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4iv(this.addr,t),Re(e,t)}}function fm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function dm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2uiv(this.addr,t),Re(e,t)}}function pm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;n.uniform3uiv(this.addr,t),Re(e,t)}}function mm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4uiv(this.addr,t),Re(e,t)}}function gm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Kl:Jl;e.setTexture2D(t||r,s)}function xm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ql,s)}function _m(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||th,s)}function vm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||jl,s)}function ym(n){switch(n){case 5126:return em;case 35664:return nm;case 35665:return im;case 35666:return sm;case 35674:return rm;case 35675:return om;case 35676:return am;case 5124:case 35670:return cm;case 35667:case 35671:return lm;case 35668:case 35672:return hm;case 35669:case 35673:return um;case 5125:return fm;case 36294:return dm;case 36295:return pm;case 36296:return mm;case 35678:case 36198:case 36298:case 36306:case 35682:return gm;case 35679:case 36299:case 36307:return xm;case 35680:case 36300:case 36308:case 36293:return _m;case 36289:case 36303:case 36311:case 36292:return vm}}function Mm(n,t){n.uniform1fv(this.addr,t)}function bm(n,t){let e=hs(t,this.size,2);n.uniform2fv(this.addr,e)}function Sm(n,t){let e=hs(t,this.size,3);n.uniform3fv(this.addr,e)}function wm(n,t){let e=hs(t,this.size,4);n.uniform4fv(this.addr,e)}function Em(n,t){let e=hs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Tm(n,t){let e=hs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Am(n,t){let e=hs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Rm(n,t){n.uniform1iv(this.addr,t)}function Cm(n,t){n.uniform2iv(this.addr,t)}function Pm(n,t){n.uniform3iv(this.addr,t)}function Lm(n,t){n.uniform4iv(this.addr,t)}function Im(n,t){n.uniform1uiv(this.addr,t)}function Dm(n,t){n.uniform2uiv(this.addr,t)}function Um(n,t){n.uniform3uiv(this.addr,t)}function Nm(n,t){n.uniform4uiv(this.addr,t)}function Om(n,t,e){let i=this.cache,s=t.length,r=Jr(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Jl,r[a])}function Fm(n,t,e){let i=this.cache,s=t.length,r=Jr(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ql,r[a])}function zm(n,t,e){let i=this.cache,s=t.length,r=Jr(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||th,r[a])}function Bm(n,t,e){let i=this.cache,s=t.length,r=Jr(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||jl,r[a])}function km(n){switch(n){case 5126:return Mm;case 35664:return bm;case 35665:return Sm;case 35666:return wm;case 35674:return Em;case 35675:return Tm;case 35676:return Am;case 5124:case 35670:return Rm;case 35667:case 35671:return Cm;case 35668:case 35672:return Pm;case 35669:case 35673:return Lm;case 5125:return Im;case 36294:return Dm;case 36295:return Um;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Om;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return zm;case 36289:case 36303:case 36311:case 36292:return Bm}}var sa=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ym(e.type)}},ra=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=km(e.type)}},oa=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},qo=/(\w+)(\])?(\[|\.)?/g;function pl(n,t){n.seq.push(t),n.map[t.id]=t}function Hm(n,t,e){let i=n.name,s=i.length;for(qo.lastIndex=0;;){let r=qo.exec(i),a=qo.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){pl(e,l===void 0?new sa(o,n,t):new ra(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new oa(o),pl(e,d)),e=d}}}var ji=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Hm(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function ml(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Vm=37297,Gm=0;function Wm(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function Xm(n){let t=ue.getPrimaries(ue.workingColorSpace),e=ue.getPrimaries(n),i;switch(t===e?i="":t===Rr&&e===Ar?i="LinearDisplayP3ToLinearSRGB":t===Ar&&e===Rr&&(i="LinearSRGBToLinearDisplayP3"),n){case xn:case $r:return[i,"LinearTransferOETF"];case De:case Da:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function gl(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Wm(n.getShaderSource(t),a)}else return s}function qm(n,t){let e=Xm(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Ym(n,t){let e;switch(t){case jh:e="Linear";break;case Qh:e="Reinhard";break;case tu:e="OptimizedCineon";break;case eu:e="ACESFilmic";break;case iu:e="AgX";break;case nu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Zm(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Zi).join(`
`)}function $m(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Zi).join(`
`)}function Jm(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Km(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Zi(n){return n!==""}function xl(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _l(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jm=/^[ \t]*#include +<([\w\d./]+)>/gm;function aa(n){return n.replace(jm,t0)}var Qm=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function t0(n,t){let e=jt[t];if(e===void 0){let i=Qm.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return aa(e)}var e0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vl(n){return n.replace(e0,n0)}function n0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yl(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function i0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Yr?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ch?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Bn&&(t="SHADOWMAP_TYPE_VSM"),t}function s0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Qi:case ts:t="ENVMAP_TYPE_CUBE";break;case Zr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function r0(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ts&&(t="ENVMAP_MODE_REFRACTION"),t}function o0(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Pa:t="ENVMAP_BLENDING_MULTIPLY";break;case Jh:t="ENVMAP_BLENDING_MIX";break;case Kh:t="ENVMAP_BLENDING_ADD";break}return t}function a0(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function c0(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=i0(e),l=s0(e),h=r0(e),d=o0(e),f=a0(e),m=e.isWebGL2?"":Zm(e),g=$m(e),_=Jm(r),p=s.createProgram(),u,y,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Zi).join(`
`),u.length>0&&(u+=`
`),y=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Zi).join(`
`),y.length>0&&(y+=`
`)):(u=[yl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zi).join(`
`),y=[m,yl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?jt.tonemapping_pars_fragment:"",e.toneMapping!==Kn?Ym("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,qm("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zi).join(`
`)),a=aa(a),a=xl(a,e),a=_l(a,e),o=aa(o),o=xl(o,e),o=_l(o,e),a=vl(a),o=vl(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,u=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let v=x+u+a,T=x+y+o,A=ml(s,s.VERTEX_SHADER,v),P=ml(s,s.FRAGMENT_SHADER,T);s.attachShader(p,A),s.attachShader(p,P),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function X(st){if(n.debug.checkShaderErrors){let ht=s.getProgramInfoLog(p).trim(),D=s.getShaderInfoLog(A).trim(),Y=s.getShaderInfoLog(P).trim(),I=!0,nt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,A,P);else{let tt=gl(s,A,"vertex"),it=gl(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+ht+`
`+tt+`
`+it)}else ht!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ht):(D===""||Y==="")&&(nt=!1);nt&&(st.diagnostics={runnable:I,programLog:ht,vertexShader:{log:D,prefix:u},fragmentShader:{log:Y,prefix:y}})}s.deleteShader(A),s.deleteShader(P),M=new ji(s,p),E=Km(s,p)}let M;this.getUniforms=function(){return M===void 0&&X(this),M};let E;this.getAttributes=function(){return E===void 0&&X(this),E};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(p,Vm)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gm++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=P,this}var l0=0,ca=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new la(t),e.set(t,i)),i}},la=class{constructor(t){this.id=l0++,this.code=t,this.usedTimes=0}};function h0(n,t,e,i,s,r,a){let o=new Ds,c=new ca,l=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return M===0?"uv":`uv${M}`}function p(M,E,B,st,ht){let D=st.fog,Y=ht.geometry,I=M.isMeshStandardMaterial?st.environment:null,nt=(M.isMeshStandardMaterial?e:t).get(M.envMap||I),tt=nt&&nt.mapping===Zr?nt.image.height:null,it=g[M.type];M.precision!==null&&(m=s.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let rt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,at=rt!==void 0?rt.length:0,ut=0;Y.morphAttributes.position!==void 0&&(ut=1),Y.morphAttributes.normal!==void 0&&(ut=2),Y.morphAttributes.color!==void 0&&(ut=3);let k,ct,Mt,At;if(it){let he=Sn[it];k=he.vertexShader,ct=he.fragmentShader}else k=M.vertexShader,ct=M.fragmentShader,c.update(M),Mt=c.getVertexShaderID(M),At=c.getFragmentShaderID(M);let Lt=n.getRenderTarget(),kt=ht.isInstancedMesh===!0,Vt=ht.isBatchedMesh===!0,Ot=!!M.map,Xt=!!M.matcap,Q=!!nt,fe=!!M.aoMap,Et=!!M.lightMap,Ft=!!M.bumpMap,Pt=!!M.normalMap,oe=!!M.displacementMap,Wt=!!M.emissiveMap,C=!!M.metalnessMap,w=!!M.roughnessMap,b=M.anisotropy>0,L=M.clearcoat>0,N=M.iridescence>0,F=M.sheen>0,Z=M.transmission>0,et=b&&!!M.anisotropyMap,q=L&&!!M.clearcoatMap,lt=L&&!!M.clearcoatNormalMap,dt=L&&!!M.clearcoatRoughnessMap,$=N&&!!M.iridescenceMap,xt=N&&!!M.iridescenceThicknessMap,R=F&&!!M.sheenColorMap,V=F&&!!M.sheenRoughnessMap,K=!!M.specularMap,ot=!!M.specularColorMap,gt=!!M.specularIntensityMap,Dt=Z&&!!M.transmissionMap,_t=Z&&!!M.thicknessMap,bt=!!M.gradientMap,mt=!!M.alphaMap,U=M.alphaTest>0,pt=!!M.alphaHash,ft=!!M.extensions,It=!!Y.attributes.uv1,Ct=!!Y.attributes.uv2,zt=!!Y.attributes.uv3,Zt=Kn;return M.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(Zt=n.toneMapping),{isWebGL2:h,shaderID:it,shaderType:M.type,shaderName:M.name,vertexShader:k,fragmentShader:ct,defines:M.defines,customVertexShaderID:Mt,customFragmentShaderID:At,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:Vt,instancing:kt,instancingColor:kt&&ht.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Lt===null?n.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:xn,map:Ot,matcap:Xt,envMap:Q,envMapMode:Q&&nt.mapping,envMapCubeUVHeight:tt,aoMap:fe,lightMap:Et,bumpMap:Ft,normalMap:Pt,displacementMap:f&&oe,emissiveMap:Wt,normalMapObjectSpace:Pt&&M.normalMapType===pu,normalMapTangentSpace:Pt&&M.normalMapType===Gl,metalnessMap:C,roughnessMap:w,anisotropy:b,anisotropyMap:et,clearcoat:L,clearcoatMap:q,clearcoatNormalMap:lt,clearcoatRoughnessMap:dt,iridescence:N,iridescenceMap:$,iridescenceThicknessMap:xt,sheen:F,sheenColorMap:R,sheenRoughnessMap:V,specularMap:K,specularColorMap:ot,specularIntensityMap:gt,transmission:Z,transmissionMap:Dt,thicknessMap:_t,gradientMap:bt,opaque:M.transparent===!1&&M.blending===Ji,alphaMap:mt,alphaTest:U,alphaHash:pt,combine:M.combine,mapUv:Ot&&_(M.map.channel),aoMapUv:fe&&_(M.aoMap.channel),lightMapUv:Et&&_(M.lightMap.channel),bumpMapUv:Ft&&_(M.bumpMap.channel),normalMapUv:Pt&&_(M.normalMap.channel),displacementMapUv:oe&&_(M.displacementMap.channel),emissiveMapUv:Wt&&_(M.emissiveMap.channel),metalnessMapUv:C&&_(M.metalnessMap.channel),roughnessMapUv:w&&_(M.roughnessMap.channel),anisotropyMapUv:et&&_(M.anisotropyMap.channel),clearcoatMapUv:q&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:lt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:R&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:V&&_(M.sheenRoughnessMap.channel),specularMapUv:K&&_(M.specularMap.channel),specularColorMapUv:ot&&_(M.specularColorMap.channel),specularIntensityMapUv:gt&&_(M.specularIntensityMap.channel),transmissionMapUv:Dt&&_(M.transmissionMap.channel),thicknessMapUv:_t&&_(M.thicknessMap.channel),alphaMapUv:mt&&_(M.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Pt||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,vertexUv1s:It,vertexUv2s:Ct,vertexUv3s:zt,pointsUvs:ht.isPoints===!0&&!!Y.attributes.uv&&(Ot||mt),fog:!!D,useFog:M.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:ht.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:ut,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:Zt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Ot&&M.map.isVideoTexture===!0&&ue.getTransfer(M.map.colorSpace)===de,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Qe,flipSided:M.side===Xe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:ft&&M.extensions.derivatives===!0,extensionFragDepth:ft&&M.extensions.fragDepth===!0,extensionDrawBuffers:ft&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:ft&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ft&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function u(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let B in M.defines)E.push(B),E.push(M.defines[B]);return M.isRawShaderMaterial===!1&&(y(E,M),x(E,M),E.push(n.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function y(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function x(M,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),M.push(o.mask)}function v(M){let E=g[M.type],B;if(E){let st=Sn[E];B=ju.clone(st.uniforms)}else B=M.uniforms;return B}function T(M,E){let B;for(let st=0,ht=l.length;st<ht;st++){let D=l[st];if(D.cacheKey===E){B=D,++B.usedTimes;break}}return B===void 0&&(B=new c0(n,E,M,r),l.push(B)),B}function A(M){if(--M.usedTimes===0){let E=l.indexOf(M);l[E]=l[l.length-1],l.pop(),M.destroy()}}function P(M){c.remove(M)}function X(){c.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:v,acquireProgram:T,releaseProgram:A,releaseShaderCache:P,programs:l,dispose:X}}function u0(){let n=new WeakMap;function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function f0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ml(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function bl(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d,f,m,g,_,p){let u=n[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:m,groupOrder:g,renderOrder:d.renderOrder,z:_,group:p},n[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=m,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=_,u.group=p),t++,u}function o(d,f,m,g,_,p){let u=a(d,f,m,g,_,p);m.transmission>0?i.push(u):m.transparent===!0?s.push(u):e.push(u)}function c(d,f,m,g,_,p){let u=a(d,f,m,g,_,p);m.transmission>0?i.unshift(u):m.transparent===!0?s.unshift(u):e.unshift(u)}function l(d,f){e.length>1&&e.sort(d||f0),i.length>1&&i.sort(f||Ml),s.length>1&&s.sort(f||Ml)}function h(){for(let d=t,f=n.length;d<f;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function d0(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new bl,n.set(i,[a])):s>=r.length?(a=new bl,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function p0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new qt};break;case"SpotLight":e={position:new z,direction:new z,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function m0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var g0=0;function x0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _0(n,t){let e=new p0,i=m0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new z);let r=new z,a=new me,o=new me;function c(h,d){let f=0,m=0,g=0;for(let st=0;st<9;st++)s.probe[st].set(0,0,0);let _=0,p=0,u=0,y=0,x=0,v=0,T=0,A=0,P=0,X=0,M=0;h.sort(x0);let E=d===!0?Math.PI:1;for(let st=0,ht=h.length;st<ht;st++){let D=h[st],Y=D.color,I=D.intensity,nt=D.distance,tt=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)f+=Y.r*I*E,m+=Y.g*I*E,g+=Y.b*I*E;else if(D.isLightProbe){for(let it=0;it<9;it++)s.probe[it].addScaledVector(D.sh.coefficients[it],I);M++}else if(D.isDirectionalLight){let it=e.get(D);if(it.color.copy(D.color).multiplyScalar(D.intensity*E),D.castShadow){let rt=D.shadow,at=i.get(D);at.shadowBias=rt.bias,at.shadowNormalBias=rt.normalBias,at.shadowRadius=rt.radius,at.shadowMapSize=rt.mapSize,s.directionalShadow[_]=at,s.directionalShadowMap[_]=tt,s.directionalShadowMatrix[_]=D.shadow.matrix,v++}s.directional[_]=it,_++}else if(D.isSpotLight){let it=e.get(D);it.position.setFromMatrixPosition(D.matrixWorld),it.color.copy(Y).multiplyScalar(I*E),it.distance=nt,it.coneCos=Math.cos(D.angle),it.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),it.decay=D.decay,s.spot[u]=it;let rt=D.shadow;if(D.map&&(s.spotLightMap[P]=D.map,P++,rt.updateMatrices(D),D.castShadow&&X++),s.spotLightMatrix[u]=rt.matrix,D.castShadow){let at=i.get(D);at.shadowBias=rt.bias,at.shadowNormalBias=rt.normalBias,at.shadowRadius=rt.radius,at.shadowMapSize=rt.mapSize,s.spotShadow[u]=at,s.spotShadowMap[u]=tt,A++}u++}else if(D.isRectAreaLight){let it=e.get(D);it.color.copy(Y).multiplyScalar(I),it.halfWidth.set(D.width*.5,0,0),it.halfHeight.set(0,D.height*.5,0),s.rectArea[y]=it,y++}else if(D.isPointLight){let it=e.get(D);if(it.color.copy(D.color).multiplyScalar(D.intensity*E),it.distance=D.distance,it.decay=D.decay,D.castShadow){let rt=D.shadow,at=i.get(D);at.shadowBias=rt.bias,at.shadowNormalBias=rt.normalBias,at.shadowRadius=rt.radius,at.shadowMapSize=rt.mapSize,at.shadowCameraNear=rt.camera.near,at.shadowCameraFar=rt.camera.far,s.pointShadow[p]=at,s.pointShadowMap[p]=tt,s.pointShadowMatrix[p]=D.shadow.matrix,T++}s.point[p]=it,p++}else if(D.isHemisphereLight){let it=e.get(D);it.skyColor.copy(D.color).multiplyScalar(I*E),it.groundColor.copy(D.groundColor).multiplyScalar(I*E),s.hemi[x]=it,x++}}y>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=yt.LTC_FLOAT_1,s.rectAreaLTC2=yt.LTC_FLOAT_2):(s.rectAreaLTC1=yt.LTC_HALF_1,s.rectAreaLTC2=yt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=yt.LTC_FLOAT_1,s.rectAreaLTC2=yt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=yt.LTC_HALF_1,s.rectAreaLTC2=yt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=g;let B=s.hash;(B.directionalLength!==_||B.pointLength!==p||B.spotLength!==u||B.rectAreaLength!==y||B.hemiLength!==x||B.numDirectionalShadows!==v||B.numPointShadows!==T||B.numSpotShadows!==A||B.numSpotMaps!==P||B.numLightProbes!==M)&&(s.directional.length=_,s.spot.length=u,s.rectArea.length=y,s.point.length=p,s.hemi.length=x,s.directionalShadow.length=v,s.directionalShadowMap.length=v,s.pointShadow.length=T,s.pointShadowMap.length=T,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=v,s.pointShadowMatrix.length=T,s.spotLightMatrix.length=A+P-X,s.spotLightMap.length=P,s.numSpotLightShadowsWithMaps=X,s.numLightProbes=M,B.directionalLength=_,B.pointLength=p,B.spotLength=u,B.rectAreaLength=y,B.hemiLength=x,B.numDirectionalShadows=v,B.numPointShadows=T,B.numSpotShadows=A,B.numSpotMaps=P,B.numLightProbes=M,s.version=g0++)}function l(h,d){let f=0,m=0,g=0,_=0,p=0,u=d.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let v=h[y];if(v.isDirectionalLight){let T=s.directional[f];T.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(u),f++}else if(v.isSpotLight){let T=s.spot[g];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(u),T.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(u),g++}else if(v.isRectAreaLight){let T=s.rectArea[_];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(u),o.identity(),a.copy(v.matrixWorld),a.premultiply(u),o.extractRotation(a),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let T=s.point[m];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(u),m++}else if(v.isHemisphereLight){let T=s.hemi[p];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(u),p++}}}return{setup:c,setupView:l,state:s}}function Sl(n,t){let e=new _0(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function a(d){i.push(d)}function o(d){s.push(d)}function c(d){e.setup(i,d)}function l(d){e.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function v0(n,t){let e=new WeakMap;function i(r,a=0){let o=e.get(r),c;return o===void 0?(c=new Sl(n,t),e.set(r,[c])):a>=o.length?(c=new Sl(n,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:i,dispose:s}}var Os=class extends ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ha=class extends ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},y0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M0=`uniform sampler2D shadow_pass;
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
}`;function b0(n,t,e){let i=new Ns,s=new Ht,r=new Ht,a=new we,o=new Os({depthPacking:Ia}),c=new ha,l={},h=e.maxTextureSize,d={[En]:Xe,[Xe]:En,[Qe]:Qe},f=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:y0,fragmentShader:M0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new qe;g.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new xe(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yr;let u=this.type;this.render=function(A,P,X){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let M=n.getRenderTarget(),E=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),st=n.state;st.setBlending(Jn),st.buffers.color.setClear(1,1,1,1),st.buffers.depth.setTest(!0),st.setScissorTest(!1);let ht=u!==Bn&&this.type===Bn,D=u===Bn&&this.type!==Bn;for(let Y=0,I=A.length;Y<I;Y++){let nt=A[Y],tt=nt.shadow;if(tt===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let it=tt.getFrameExtents();if(s.multiply(it),r.copy(tt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,tt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,tt.mapSize.y=r.y)),tt.map===null||ht===!0||D===!0){let at=this.type!==Bn?{minFilter:Ie,magFilter:Ie}:{};tt.map!==null&&tt.map.dispose(),tt.map=new _n(s.x,s.y,at),tt.map.texture.name=nt.name+".shadowMap",tt.camera.updateProjectionMatrix()}n.setRenderTarget(tt.map),n.clear();let rt=tt.getViewportCount();for(let at=0;at<rt;at++){let ut=tt.getViewport(at);a.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),st.viewport(a),tt.updateMatrices(nt,at),i=tt.getFrustum(),v(P,X,tt.camera,nt,this.type)}tt.isPointLightShadow!==!0&&this.type===Bn&&y(tt,X),tt.needsUpdate=!1}u=this.type,p.needsUpdate=!1,n.setRenderTarget(M,E,B)};function y(A,P){let X=t.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new _n(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(P,null,X,f,_,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(P,null,X,m,_,null)}function x(A,P,X,M){let E=null,B=X.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(B!==void 0)E=B;else if(E=X.isPointLight===!0?c:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let st=E.uuid,ht=P.uuid,D=l[st];D===void 0&&(D={},l[st]=D);let Y=D[ht];Y===void 0&&(Y=E.clone(),D[ht]=Y,P.addEventListener("dispose",T)),E=Y}if(E.visible=P.visible,E.wireframe=P.wireframe,M===Bn?E.side=P.shadowSide!==null?P.shadowSide:P.side:E.side=P.shadowSide!==null?P.shadowSide:d[P.side],E.alphaMap=P.alphaMap,E.alphaTest=P.alphaTest,E.map=P.map,E.clipShadows=P.clipShadows,E.clippingPlanes=P.clippingPlanes,E.clipIntersection=P.clipIntersection,E.displacementMap=P.displacementMap,E.displacementScale=P.displacementScale,E.displacementBias=P.displacementBias,E.wireframeLinewidth=P.wireframeLinewidth,E.linewidth=P.linewidth,X.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let st=n.properties.get(E);st.light=X}return E}function v(A,P,X,M,E){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&E===Bn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld);let ht=t.update(A),D=A.material;if(Array.isArray(D)){let Y=ht.groups;for(let I=0,nt=Y.length;I<nt;I++){let tt=Y[I],it=D[tt.materialIndex];if(it&&it.visible){let rt=x(A,it,M,E);A.onBeforeShadow(n,A,P,X,ht,rt,tt),n.renderBufferDirect(X,null,ht,rt,A,tt),A.onAfterShadow(n,A,P,X,ht,rt,tt)}}}else if(D.visible){let Y=x(A,D,M,E);A.onBeforeShadow(n,A,P,X,ht,Y,null),n.renderBufferDirect(X,null,ht,Y,A,null),A.onAfterShadow(n,A,P,X,ht,Y,null)}}let st=A.children;for(let ht=0,D=st.length;ht<D;ht++)v(st[ht],P,X,M,E)}function T(A){A.target.removeEventListener("dispose",T);for(let X in l){let M=l[X],E=A.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}function S0(n,t,e){let i=e.isWebGL2;function s(){let U=!1,pt=new we,ft=null,It=new we(0,0,0,0);return{setMask:function(Ct){ft!==Ct&&!U&&(n.colorMask(Ct,Ct,Ct,Ct),ft=Ct)},setLocked:function(Ct){U=Ct},setClear:function(Ct,zt,Zt,$t,he){he===!0&&(Ct*=$t,zt*=$t,Zt*=$t),pt.set(Ct,zt,Zt,$t),It.equals(pt)===!1&&(n.clearColor(Ct,zt,Zt,$t),It.copy(pt))},reset:function(){U=!1,ft=null,It.set(-1,0,0,0)}}}function r(){let U=!1,pt=null,ft=null,It=null;return{setTest:function(Ct){Ct?Vt(n.DEPTH_TEST):Ot(n.DEPTH_TEST)},setMask:function(Ct){pt!==Ct&&!U&&(n.depthMask(Ct),pt=Ct)},setFunc:function(Ct){if(ft!==Ct){switch(Ct){case Gh:n.depthFunc(n.NEVER);break;case Wh:n.depthFunc(n.ALWAYS);break;case Xh:n.depthFunc(n.LESS);break;case Sr:n.depthFunc(n.LEQUAL);break;case qh:n.depthFunc(n.EQUAL);break;case Yh:n.depthFunc(n.GEQUAL);break;case Zh:n.depthFunc(n.GREATER);break;case $h:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=Ct}},setLocked:function(Ct){U=Ct},setClear:function(Ct){It!==Ct&&(n.clearDepth(Ct),It=Ct)},reset:function(){U=!1,pt=null,ft=null,It=null}}}function a(){let U=!1,pt=null,ft=null,It=null,Ct=null,zt=null,Zt=null,$t=null,he=null;return{setTest:function(ie){U||(ie?Vt(n.STENCIL_TEST):Ot(n.STENCIL_TEST))},setMask:function(ie){pt!==ie&&!U&&(n.stencilMask(ie),pt=ie)},setFunc:function(ie,ae,te){(ft!==ie||It!==ae||Ct!==te)&&(n.stencilFunc(ie,ae,te),ft=ie,It=ae,Ct=te)},setOp:function(ie,ae,te){(zt!==ie||Zt!==ae||$t!==te)&&(n.stencilOp(ie,ae,te),zt=ie,Zt=ae,$t=te)},setLocked:function(ie){U=ie},setClear:function(ie){he!==ie&&(n.clearStencil(ie),he=ie)},reset:function(){U=!1,pt=null,ft=null,It=null,Ct=null,zt=null,Zt=null,$t=null,he=null}}}let o=new s,c=new r,l=new a,h=new WeakMap,d=new WeakMap,f={},m={},g=new WeakMap,_=[],p=null,u=!1,y=null,x=null,v=null,T=null,A=null,P=null,X=null,M=new qt(0,0,0),E=0,B=!1,st=null,ht=null,D=null,Y=null,I=null,nt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,it=0,rt=n.getParameter(n.VERSION);rt.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(rt)[1]),tt=it>=1):rt.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),tt=it>=2);let at=null,ut={},k=n.getParameter(n.SCISSOR_BOX),ct=n.getParameter(n.VIEWPORT),Mt=new we().fromArray(k),At=new we().fromArray(ct);function Lt(U,pt,ft,It){let Ct=new Uint8Array(4),zt=n.createTexture();n.bindTexture(U,zt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Zt=0;Zt<ft;Zt++)i&&(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)?n.texImage3D(pt,0,n.RGBA,1,1,It,0,n.RGBA,n.UNSIGNED_BYTE,Ct):n.texImage2D(pt+Zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ct);return zt}let kt={};kt[n.TEXTURE_2D]=Lt(n.TEXTURE_2D,n.TEXTURE_2D,1),kt[n.TEXTURE_CUBE_MAP]=Lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(kt[n.TEXTURE_2D_ARRAY]=Lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),kt[n.TEXTURE_3D]=Lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Vt(n.DEPTH_TEST),c.setFunc(Sr),Wt(!1),C(nc),Vt(n.CULL_FACE),Pt(Jn);function Vt(U){f[U]!==!0&&(n.enable(U),f[U]=!0)}function Ot(U){f[U]!==!1&&(n.disable(U),f[U]=!1)}function Xt(U,pt){return m[U]!==pt?(n.bindFramebuffer(U,pt),m[U]=pt,i&&(U===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=pt),U===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=pt)),!0):!1}function Q(U,pt){let ft=_,It=!1;if(U)if(ft=g.get(pt),ft===void 0&&(ft=[],g.set(pt,ft)),U.isWebGLMultipleRenderTargets){let Ct=U.texture;if(ft.length!==Ct.length||ft[0]!==n.COLOR_ATTACHMENT0){for(let zt=0,Zt=Ct.length;zt<Zt;zt++)ft[zt]=n.COLOR_ATTACHMENT0+zt;ft.length=Ct.length,It=!0}}else ft[0]!==n.COLOR_ATTACHMENT0&&(ft[0]=n.COLOR_ATTACHMENT0,It=!0);else ft[0]!==n.BACK&&(ft[0]=n.BACK,It=!0);It&&(e.isWebGL2?n.drawBuffers(ft):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ft))}function fe(U){return p!==U?(n.useProgram(U),p=U,!0):!1}let Et={[kn]:n.FUNC_ADD,[Ph]:n.FUNC_SUBTRACT,[Lh]:n.FUNC_REVERSE_SUBTRACT};if(i)Et[oc]=n.MIN,Et[ac]=n.MAX;else{let U=t.get("EXT_blend_minmax");U!==null&&(Et[oc]=U.MIN_EXT,Et[ac]=U.MAX_EXT)}let Ft={[Vs]:n.ZERO,[cs]:n.ONE,[Ih]:n.SRC_COLOR,[mi]:n.SRC_ALPHA,[zh]:n.SRC_ALPHA_SATURATE,[Oh]:n.DST_COLOR,[Uh]:n.DST_ALPHA,[Dh]:n.ONE_MINUS_SRC_COLOR,[gi]:n.ONE_MINUS_SRC_ALPHA,[Fh]:n.ONE_MINUS_DST_COLOR,[Nh]:n.ONE_MINUS_DST_ALPHA,[Bh]:n.CONSTANT_COLOR,[kh]:n.ONE_MINUS_CONSTANT_COLOR,[Hh]:n.CONSTANT_ALPHA,[Vh]:n.ONE_MINUS_CONSTANT_ALPHA};function Pt(U,pt,ft,It,Ct,zt,Zt,$t,he,ie){if(U===Jn){u===!0&&(Ot(n.BLEND),u=!1);return}if(u===!1&&(Vt(n.BLEND),u=!0),U!==Hs){if(U!==y||ie!==B){if((x!==kn||A!==kn)&&(n.blendEquation(n.FUNC_ADD),x=kn,A=kn),ie)switch(U){case Ji:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ic:n.blendFunc(n.ONE,n.ONE);break;case sc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ji:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ic:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case sc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,T=null,P=null,X=null,M.set(0,0,0),E=0,y=U,B=ie}return}Ct=Ct||pt,zt=zt||ft,Zt=Zt||It,(pt!==x||Ct!==A)&&(n.blendEquationSeparate(Et[pt],Et[Ct]),x=pt,A=Ct),(ft!==v||It!==T||zt!==P||Zt!==X)&&(n.blendFuncSeparate(Ft[ft],Ft[It],Ft[zt],Ft[Zt]),v=ft,T=It,P=zt,X=Zt),($t.equals(M)===!1||he!==E)&&(n.blendColor($t.r,$t.g,$t.b,he),M.copy($t),E=he),y=U,B=!1}function oe(U,pt){U.side===Qe?Ot(n.CULL_FACE):Vt(n.CULL_FACE);let ft=U.side===Xe;pt&&(ft=!ft),Wt(ft),U.blending===Ji&&U.transparent===!1?Pt(Jn):Pt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),c.setFunc(U.depthFunc),c.setTest(U.depthTest),c.setMask(U.depthWrite),o.setMask(U.colorWrite);let It=U.stencilWrite;l.setTest(It),It&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),b(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Vt(n.SAMPLE_ALPHA_TO_COVERAGE):Ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(U){st!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),st=U)}function C(U){U!==Ah?(Vt(n.CULL_FACE),U!==ht&&(U===nc?n.cullFace(n.BACK):U===Rh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ot(n.CULL_FACE),ht=U}function w(U){U!==D&&(tt&&n.lineWidth(U),D=U)}function b(U,pt,ft){U?(Vt(n.POLYGON_OFFSET_FILL),(Y!==pt||I!==ft)&&(n.polygonOffset(pt,ft),Y=pt,I=ft)):Ot(n.POLYGON_OFFSET_FILL)}function L(U){U?Vt(n.SCISSOR_TEST):Ot(n.SCISSOR_TEST)}function N(U){U===void 0&&(U=n.TEXTURE0+nt-1),at!==U&&(n.activeTexture(U),at=U)}function F(U,pt,ft){ft===void 0&&(at===null?ft=n.TEXTURE0+nt-1:ft=at);let It=ut[ft];It===void 0&&(It={type:void 0,texture:void 0},ut[ft]=It),(It.type!==U||It.texture!==pt)&&(at!==ft&&(n.activeTexture(ft),at=ft),n.bindTexture(U,pt||kt[U]),It.type=U,It.texture=pt)}function Z(){let U=ut[at];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function et(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function R(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(U){Mt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Mt.copy(U))}function Dt(U){At.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),At.copy(U))}function _t(U,pt){let ft=d.get(pt);ft===void 0&&(ft=new WeakMap,d.set(pt,ft));let It=ft.get(U);It===void 0&&(It=n.getUniformBlockIndex(pt,U.name),ft.set(U,It))}function bt(U,pt){let It=d.get(pt).get(U);h.get(pt)!==It&&(n.uniformBlockBinding(pt,It,U.__bindingPointIndex),h.set(pt,It))}function mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},at=null,ut={},m={},g=new WeakMap,_=[],p=null,u=!1,y=null,x=null,v=null,T=null,A=null,P=null,X=null,M=new qt(0,0,0),E=0,B=!1,st=null,ht=null,D=null,Y=null,I=null,Mt.set(0,0,n.canvas.width,n.canvas.height),At.set(0,0,n.canvas.width,n.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:Vt,disable:Ot,bindFramebuffer:Xt,drawBuffers:Q,useProgram:fe,setBlending:Pt,setMaterial:oe,setFlipSided:Wt,setCullFace:C,setLineWidth:w,setPolygonOffset:b,setScissorTest:L,activeTexture:N,bindTexture:F,unbindTexture:Z,compressedTexImage2D:et,compressedTexImage3D:q,texImage2D:K,texImage3D:ot,updateUBOMapping:_t,uniformBlockBinding:bt,texStorage2D:R,texStorage3D:V,texSubImage2D:lt,texSubImage3D:dt,compressedTexSubImage2D:$,compressedTexSubImage3D:xt,scissor:gt,viewport:Dt,reset:mt}}function w0(n,t,e,i,s,r,a){let o=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return m?new OffscreenCanvas(C,w):Lr("canvas")}function _(C,w,b,L){let N=1;if((C.width>L||C.height>L)&&(N=L/Math.max(C.width,C.height)),N<1||w===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let F=w?Pr:Math.floor,Z=F(N*C.width),et=F(N*C.height);d===void 0&&(d=g(Z,et));let q=b?g(Z,et):d;return q.width=Z,q.height=et,q.getContext("2d").drawImage(C,0,0,Z,et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+Z+"x"+et+")."),q}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function p(C){return Qo(C.width)&&Qo(C.height)}function u(C){return o?!1:C.wrapS!==mn||C.wrapT!==mn||C.minFilter!==Ie&&C.minFilter!==Fe}function y(C,w){return C.generateMipmaps&&w&&C.minFilter!==Ie&&C.minFilter!==Fe}function x(C){n.generateMipmap(C)}function v(C,w,b,L,N=!1){if(o===!1)return w;if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let F=w;if(w===n.RED&&(b===n.FLOAT&&(F=n.R32F),b===n.HALF_FLOAT&&(F=n.R16F),b===n.UNSIGNED_BYTE&&(F=n.R8)),w===n.RED_INTEGER&&(b===n.UNSIGNED_BYTE&&(F=n.R8UI),b===n.UNSIGNED_SHORT&&(F=n.R16UI),b===n.UNSIGNED_INT&&(F=n.R32UI),b===n.BYTE&&(F=n.R8I),b===n.SHORT&&(F=n.R16I),b===n.INT&&(F=n.R32I)),w===n.RG&&(b===n.FLOAT&&(F=n.RG32F),b===n.HALF_FLOAT&&(F=n.RG16F),b===n.UNSIGNED_BYTE&&(F=n.RG8)),w===n.RGBA){let Z=N?Tr:ue.getTransfer(L);b===n.FLOAT&&(F=n.RGBA32F),b===n.HALF_FLOAT&&(F=n.RGBA16F),b===n.UNSIGNED_BYTE&&(F=Z===de?n.SRGB8_ALPHA8:n.RGBA8),b===n.UNSIGNED_SHORT_4_4_4_4&&(F=n.RGBA4),b===n.UNSIGNED_SHORT_5_5_5_1&&(F=n.RGB5_A1)}return(F===n.R16F||F===n.R32F||F===n.RG16F||F===n.RG32F||F===n.RGBA16F||F===n.RGBA32F)&&t.get("EXT_color_buffer_float"),F}function T(C,w,b){return y(C,b)===!0||C.isFramebufferTexture&&C.minFilter!==Ie&&C.minFilter!==Fe?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function A(C){return C===Ie||C===cc||C===_o?n.NEAREST:n.LINEAR}function P(C){let w=C.target;w.removeEventListener("dispose",P),M(w),w.isVideoTexture&&h.delete(w)}function X(C){let w=C.target;w.removeEventListener("dispose",X),B(w)}function M(C){let w=i.get(C);if(w.__webglInit===void 0)return;let b=C.source,L=f.get(b);if(L){let N=L[w.__cacheKey];N.usedTimes--,N.usedTimes===0&&E(C),Object.keys(L).length===0&&f.delete(b)}i.remove(C)}function E(C){let w=i.get(C);n.deleteTexture(w.__webglTexture);let b=C.source,L=f.get(b);delete L[w.__cacheKey],a.memory.textures--}function B(C){let w=C.texture,b=i.get(C),L=i.get(w);if(L.__webglTexture!==void 0&&(n.deleteTexture(L.__webglTexture),a.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(b.__webglFramebuffer[N]))for(let F=0;F<b.__webglFramebuffer[N].length;F++)n.deleteFramebuffer(b.__webglFramebuffer[N][F]);else n.deleteFramebuffer(b.__webglFramebuffer[N]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[N])}else{if(Array.isArray(b.__webglFramebuffer))for(let N=0;N<b.__webglFramebuffer.length;N++)n.deleteFramebuffer(b.__webglFramebuffer[N]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let N=0;N<b.__webglColorRenderbuffer.length;N++)b.__webglColorRenderbuffer[N]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[N]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let N=0,F=w.length;N<F;N++){let Z=i.get(w[N]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(w[N])}i.remove(w),i.remove(C)}let st=0;function ht(){st=0}function D(){let C=st;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),st+=1,C}function Y(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function I(C,w){let b=i.get(C);if(C.isVideoTexture&&oe(C),C.isRenderTargetTexture===!1&&C.version>0&&b.__version!==C.version){let L=C.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(L.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(b,C,w);return}}e.bindTexture(n.TEXTURE_2D,b.__webglTexture,n.TEXTURE0+w)}function nt(C,w){let b=i.get(C);if(C.version>0&&b.__version!==C.version){Mt(b,C,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,b.__webglTexture,n.TEXTURE0+w)}function tt(C,w){let b=i.get(C);if(C.version>0&&b.__version!==C.version){Mt(b,C,w);return}e.bindTexture(n.TEXTURE_3D,b.__webglTexture,n.TEXTURE0+w)}function it(C,w){let b=i.get(C);if(C.version>0&&b.__version!==C.version){At(b,C,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+w)}let rt={[Cs]:n.REPEAT,[mn]:n.CLAMP_TO_EDGE,[Ko]:n.MIRRORED_REPEAT},at={[Ie]:n.NEAREST,[cc]:n.NEAREST_MIPMAP_NEAREST,[_o]:n.NEAREST_MIPMAP_LINEAR,[Fe]:n.LINEAR,[su]:n.LINEAR_MIPMAP_NEAREST,[Ps]:n.LINEAR_MIPMAP_LINEAR},ut={[mu]:n.NEVER,[Mu]:n.ALWAYS,[gu]:n.LESS,[Wl]:n.LEQUAL,[xu]:n.EQUAL,[yu]:n.GEQUAL,[_u]:n.GREATER,[vu]:n.NOTEQUAL};function k(C,w,b){if(b?(n.texParameteri(C,n.TEXTURE_WRAP_S,rt[w.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,rt[w.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,rt[w.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,at[w.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,at[w.minFilter])):(n.texParameteri(C,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(C,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(w.wrapS!==mn||w.wrapT!==mn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(C,n.TEXTURE_MAG_FILTER,A(w.magFilter)),n.texParameteri(C,n.TEXTURE_MIN_FILTER,A(w.minFilter)),w.minFilter!==Ie&&w.minFilter!==Fe&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ut[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");if(w.magFilter===Ie||w.minFilter!==_o&&w.minFilter!==Ps||w.type===$n&&t.has("OES_texture_float_linear")===!1||o===!1&&w.type===Ls&&t.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||i.get(w).__currentAnisotropy)&&(n.texParameterf(C,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy)}}function ct(C,w){let b=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",P));let L=w.source,N=f.get(L);N===void 0&&(N={},f.set(L,N));let F=Y(w);if(F!==C.__cacheKey){N[F]===void 0&&(N[F]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,b=!0),N[F].usedTimes++;let Z=N[C.__cacheKey];Z!==void 0&&(N[C.__cacheKey].usedTimes--,Z.usedTimes===0&&E(w)),C.__cacheKey=F,C.__webglTexture=N[F].texture}return b}function Mt(C,w,b){let L=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(L=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(L=n.TEXTURE_3D);let N=ct(C,w),F=w.source;e.bindTexture(L,C.__webglTexture,n.TEXTURE0+b);let Z=i.get(F);if(F.version!==Z.__version||N===!0){e.activeTexture(n.TEXTURE0+b);let et=ue.getPrimaries(ue.workingColorSpace),q=w.colorSpace===ln?null:ue.getPrimaries(w.colorSpace),lt=w.colorSpace===ln||et===q?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let dt=u(w)&&p(w.image)===!1,$=_(w.image,dt,!1,s.maxTextureSize);$=Wt(w,$);let xt=p($)||o,R=r.convert(w.format,w.colorSpace),V=r.convert(w.type),K=v(w.internalFormat,R,V,w.colorSpace,w.isVideoTexture);k(L,w,xt);let ot,gt=w.mipmaps,Dt=o&&w.isVideoTexture!==!0&&K!==Hl,_t=Z.__version===void 0||N===!0,bt=T(w,$,xt);if(w.isDepthTexture)K=n.DEPTH_COMPONENT,o?w.type===$n?K=n.DEPTH_COMPONENT32F:w.type===wn?K=n.DEPTH_COMPONENT24:w.type===fi?K=n.DEPTH24_STENCIL8:K=n.DEPTH_COMPONENT16:w.type===$n&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===di&&K===n.DEPTH_COMPONENT&&w.type!==La&&w.type!==wn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=wn,V=r.convert(w.type)),w.format===es&&K===n.DEPTH_COMPONENT&&(K=n.DEPTH_STENCIL,w.type!==fi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=fi,V=r.convert(w.type))),_t&&(Dt?e.texStorage2D(n.TEXTURE_2D,1,K,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,K,$.width,$.height,0,R,V,null));else if(w.isDataTexture)if(gt.length>0&&xt){Dt&&_t&&e.texStorage2D(n.TEXTURE_2D,bt,K,gt[0].width,gt[0].height);for(let mt=0,U=gt.length;mt<U;mt++)ot=gt[mt],Dt?e.texSubImage2D(n.TEXTURE_2D,mt,0,0,ot.width,ot.height,R,V,ot.data):e.texImage2D(n.TEXTURE_2D,mt,K,ot.width,ot.height,0,R,V,ot.data);w.generateMipmaps=!1}else Dt?(_t&&e.texStorage2D(n.TEXTURE_2D,bt,K,$.width,$.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,$.width,$.height,R,V,$.data)):e.texImage2D(n.TEXTURE_2D,0,K,$.width,$.height,0,R,V,$.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Dt&&_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,K,gt[0].width,gt[0].height,$.depth);for(let mt=0,U=gt.length;mt<U;mt++)ot=gt[mt],w.format!==gn?R!==null?Dt?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,ot.width,ot.height,$.depth,R,ot.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,mt,K,ot.width,ot.height,$.depth,0,ot.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?e.texSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,ot.width,ot.height,$.depth,R,V,ot.data):e.texImage3D(n.TEXTURE_2D_ARRAY,mt,K,ot.width,ot.height,$.depth,0,R,V,ot.data)}else{Dt&&_t&&e.texStorage2D(n.TEXTURE_2D,bt,K,gt[0].width,gt[0].height);for(let mt=0,U=gt.length;mt<U;mt++)ot=gt[mt],w.format!==gn?R!==null?Dt?e.compressedTexSubImage2D(n.TEXTURE_2D,mt,0,0,ot.width,ot.height,R,ot.data):e.compressedTexImage2D(n.TEXTURE_2D,mt,K,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?e.texSubImage2D(n.TEXTURE_2D,mt,0,0,ot.width,ot.height,R,V,ot.data):e.texImage2D(n.TEXTURE_2D,mt,K,ot.width,ot.height,0,R,V,ot.data)}else if(w.isDataArrayTexture)Dt?(_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,K,$.width,$.height,$.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,R,V,$.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,K,$.width,$.height,$.depth,0,R,V,$.data);else if(w.isData3DTexture)Dt?(_t&&e.texStorage3D(n.TEXTURE_3D,bt,K,$.width,$.height,$.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,R,V,$.data)):e.texImage3D(n.TEXTURE_3D,0,K,$.width,$.height,$.depth,0,R,V,$.data);else if(w.isFramebufferTexture){if(_t)if(Dt)e.texStorage2D(n.TEXTURE_2D,bt,K,$.width,$.height);else{let mt=$.width,U=$.height;for(let pt=0;pt<bt;pt++)e.texImage2D(n.TEXTURE_2D,pt,K,mt,U,0,R,V,null),mt>>=1,U>>=1}}else if(gt.length>0&&xt){Dt&&_t&&e.texStorage2D(n.TEXTURE_2D,bt,K,gt[0].width,gt[0].height);for(let mt=0,U=gt.length;mt<U;mt++)ot=gt[mt],Dt?e.texSubImage2D(n.TEXTURE_2D,mt,0,0,R,V,ot):e.texImage2D(n.TEXTURE_2D,mt,K,R,V,ot);w.generateMipmaps=!1}else Dt?(_t&&e.texStorage2D(n.TEXTURE_2D,bt,K,$.width,$.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,R,V,$)):e.texImage2D(n.TEXTURE_2D,0,K,R,V,$);y(w,xt)&&x(L),Z.__version=F.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function At(C,w,b){if(w.image.length!==6)return;let L=ct(C,w),N=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+b);let F=i.get(N);if(N.version!==F.__version||L===!0){e.activeTexture(n.TEXTURE0+b);let Z=ue.getPrimaries(ue.workingColorSpace),et=w.colorSpace===ln?null:ue.getPrimaries(w.colorSpace),q=w.colorSpace===ln||Z===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let lt=w.isCompressedTexture||w.image[0].isCompressedTexture,dt=w.image[0]&&w.image[0].isDataTexture,$=[];for(let mt=0;mt<6;mt++)!lt&&!dt?$[mt]=_(w.image[mt],!1,!0,s.maxCubemapSize):$[mt]=dt?w.image[mt].image:w.image[mt],$[mt]=Wt(w,$[mt]);let xt=$[0],R=p(xt)||o,V=r.convert(w.format,w.colorSpace),K=r.convert(w.type),ot=v(w.internalFormat,V,K,w.colorSpace),gt=o&&w.isVideoTexture!==!0,Dt=F.__version===void 0||L===!0,_t=T(w,xt,R);k(n.TEXTURE_CUBE_MAP,w,R);let bt;if(lt){gt&&Dt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,ot,xt.width,xt.height);for(let mt=0;mt<6;mt++){bt=$[mt].mipmaps;for(let U=0;U<bt.length;U++){let pt=bt[U];w.format!==gn?V!==null?gt?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,U,0,0,pt.width,pt.height,V,pt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,U,ot,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,U,0,0,pt.width,pt.height,V,K,pt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,U,ot,pt.width,pt.height,0,V,K,pt.data)}}}else{bt=w.mipmaps,gt&&Dt&&(bt.length>0&&_t++,e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,ot,$[0].width,$[0].height));for(let mt=0;mt<6;mt++)if(dt){gt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,$[mt].width,$[mt].height,V,K,$[mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ot,$[mt].width,$[mt].height,0,V,K,$[mt].data);for(let U=0;U<bt.length;U++){let ft=bt[U].image[mt].image;gt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,U+1,0,0,ft.width,ft.height,V,K,ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,U+1,ot,ft.width,ft.height,0,V,K,ft.data)}}else{gt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,V,K,$[mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ot,V,K,$[mt]);for(let U=0;U<bt.length;U++){let pt=bt[U];gt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,U+1,0,0,V,K,pt.image[mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,U+1,ot,V,K,pt.image[mt])}}}y(w,R)&&x(n.TEXTURE_CUBE_MAP),F.__version=N.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Lt(C,w,b,L,N,F){let Z=r.convert(b.format,b.colorSpace),et=r.convert(b.type),q=v(b.internalFormat,Z,et,b.colorSpace);if(!i.get(w).__hasExternalTextures){let dt=Math.max(1,w.width>>F),$=Math.max(1,w.height>>F);N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?e.texImage3D(N,F,q,dt,$,w.depth,0,Z,et,null):e.texImage2D(N,F,q,dt,$,0,Z,et,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),Pt(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,L,N,i.get(b).__webglTexture,0,Ft(w)):(N===n.TEXTURE_2D||N>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&N<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,L,N,i.get(b).__webglTexture,F),e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(C,w,b){if(n.bindRenderbuffer(n.RENDERBUFFER,C),w.depthBuffer&&!w.stencilBuffer){let L=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(b||Pt(w)){let N=w.depthTexture;N&&N.isDepthTexture&&(N.type===$n?L=n.DEPTH_COMPONENT32F:N.type===wn&&(L=n.DEPTH_COMPONENT24));let F=Ft(w);Pt(w)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,F,L,w.width,w.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,F,L,w.width,w.height)}else n.renderbufferStorage(n.RENDERBUFFER,L,w.width,w.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,C)}else if(w.depthBuffer&&w.stencilBuffer){let L=Ft(w);b&&Pt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,L,n.DEPTH24_STENCIL8,w.width,w.height):Pt(w)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,L,n.DEPTH24_STENCIL8,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,C)}else{let L=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let N=0;N<L.length;N++){let F=L[N],Z=r.convert(F.format,F.colorSpace),et=r.convert(F.type),q=v(F.internalFormat,Z,et,F.colorSpace),lt=Ft(w);b&&Pt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,q,w.width,w.height):Pt(w)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,q,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,q,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Vt(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),I(w.depthTexture,0);let L=i.get(w.depthTexture).__webglTexture,N=Ft(w);if(w.depthTexture.format===di)Pt(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,L,0,N):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,L,0);else if(w.depthTexture.format===es)Pt(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,L,0,N):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,L,0);else throw new Error("Unknown depthTexture format")}function Ot(C){let w=i.get(C),b=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(b)throw new Error("target.depthTexture not supported in Cube render targets");Vt(w.__webglFramebuffer,C)}else if(b){w.__webglDepthbuffer=[];for(let L=0;L<6;L++)e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[L]),w.__webglDepthbuffer[L]=n.createRenderbuffer(),kt(w.__webglDepthbuffer[L],C,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=n.createRenderbuffer(),kt(w.__webglDepthbuffer,C,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function Xt(C,w,b){let L=i.get(C);w!==void 0&&Lt(L.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),b!==void 0&&Ot(C)}function Q(C){let w=C.texture,b=i.get(C),L=i.get(w);C.addEventListener("dispose",X),C.isWebGLMultipleRenderTargets!==!0&&(L.__webglTexture===void 0&&(L.__webglTexture=n.createTexture()),L.__version=w.version,a.memory.textures++);let N=C.isWebGLCubeRenderTarget===!0,F=C.isWebGLMultipleRenderTargets===!0,Z=p(C)||o;if(N){b.__webglFramebuffer=[];for(let et=0;et<6;et++)if(o&&w.mipmaps&&w.mipmaps.length>0){b.__webglFramebuffer[et]=[];for(let q=0;q<w.mipmaps.length;q++)b.__webglFramebuffer[et][q]=n.createFramebuffer()}else b.__webglFramebuffer[et]=n.createFramebuffer()}else{if(o&&w.mipmaps&&w.mipmaps.length>0){b.__webglFramebuffer=[];for(let et=0;et<w.mipmaps.length;et++)b.__webglFramebuffer[et]=n.createFramebuffer()}else b.__webglFramebuffer=n.createFramebuffer();if(F)if(s.drawBuffers){let et=C.texture;for(let q=0,lt=et.length;q<lt;q++){let dt=i.get(et[q]);dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&C.samples>0&&Pt(C)===!1){let et=F?w:[w];b.__webglMultisampledFramebuffer=n.createFramebuffer(),b.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,b.__webglMultisampledFramebuffer);for(let q=0;q<et.length;q++){let lt=et[q];b.__webglColorRenderbuffer[q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,b.__webglColorRenderbuffer[q]);let dt=r.convert(lt.format,lt.colorSpace),$=r.convert(lt.type),xt=v(lt.internalFormat,dt,$,lt.colorSpace,C.isXRRenderTarget===!0),R=Ft(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,R,xt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,b.__webglColorRenderbuffer[q])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(b.__webglDepthRenderbuffer=n.createRenderbuffer(),kt(b.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(N){e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture),k(n.TEXTURE_CUBE_MAP,w,Z);for(let et=0;et<6;et++)if(o&&w.mipmaps&&w.mipmaps.length>0)for(let q=0;q<w.mipmaps.length;q++)Lt(b.__webglFramebuffer[et][q],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,q);else Lt(b.__webglFramebuffer[et],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);y(w,Z)&&x(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(F){let et=C.texture;for(let q=0,lt=et.length;q<lt;q++){let dt=et[q],$=i.get(dt);e.bindTexture(n.TEXTURE_2D,$.__webglTexture),k(n.TEXTURE_2D,dt,Z),Lt(b.__webglFramebuffer,C,dt,n.COLOR_ATTACHMENT0+q,n.TEXTURE_2D,0),y(dt,Z)&&x(n.TEXTURE_2D)}e.unbindTexture()}else{let et=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(o?et=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(et,L.__webglTexture),k(et,w,Z),o&&w.mipmaps&&w.mipmaps.length>0)for(let q=0;q<w.mipmaps.length;q++)Lt(b.__webglFramebuffer[q],C,w,n.COLOR_ATTACHMENT0,et,q);else Lt(b.__webglFramebuffer,C,w,n.COLOR_ATTACHMENT0,et,0);y(w,Z)&&x(et),e.unbindTexture()}C.depthBuffer&&Ot(C)}function fe(C){let w=p(C)||o,b=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let L=0,N=b.length;L<N;L++){let F=b[L];if(y(F,w)){let Z=C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,et=i.get(F).__webglTexture;e.bindTexture(Z,et),x(Z),e.unbindTexture()}}}function Et(C){if(o&&C.samples>0&&Pt(C)===!1){let w=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],b=C.width,L=C.height,N=n.COLOR_BUFFER_BIT,F=[],Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=i.get(C),q=C.isWebGLMultipleRenderTargets===!0;if(q)for(let lt=0;lt<w.length;lt++)e.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,et.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let lt=0;lt<w.length;lt++){F.push(n.COLOR_ATTACHMENT0+lt),C.depthBuffer&&F.push(Z);let dt=et.__ignoreDepthValues!==void 0?et.__ignoreDepthValues:!1;if(dt===!1&&(C.depthBuffer&&(N|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&(N|=n.STENCIL_BUFFER_BIT)),q&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,et.__webglColorRenderbuffer[lt]),dt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Z]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Z])),q){let $=i.get(w[lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$,0)}n.blitFramebuffer(0,0,b,L,0,0,b,L,N,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,F)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),q)for(let lt=0;lt<w.length;lt++){e.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,et.__webglColorRenderbuffer[lt]);let dt=i.get(w[lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,dt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,et.__webglMultisampledFramebuffer)}}function Ft(C){return Math.min(s.maxSamples,C.samples)}function Pt(C){let w=i.get(C);return o&&C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function oe(C){let w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Wt(C,w){let b=C.colorSpace,L=C.format,N=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===jo||b!==xn&&b!==ln&&(ue.getTransfer(b)===de?o===!1?t.has("EXT_sRGB")===!0&&L===gn?(C.format=jo,C.minFilter=Fe,C.generateMipmaps=!1):w=Ir.sRGBToLinear(w):(L!==gn||N!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",b)),w}this.allocateTextureUnit=D,this.resetTextureUnits=ht,this.setTexture2D=I,this.setTexture2DArray=nt,this.setTexture3D=tt,this.setTextureCube=it,this.rebindTextures=Xt,this.setupRenderTarget=Q,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=Pt}function E0(n,t,e){let i=e.isWebGL2;function s(r,a=ln){let o,c=ue.getTransfer(a);if(r===jn)return n.UNSIGNED_BYTE;if(r===Ol)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Fl)return n.UNSIGNED_SHORT_5_5_5_1;if(r===ru)return n.BYTE;if(r===ou)return n.SHORT;if(r===La)return n.UNSIGNED_SHORT;if(r===Nl)return n.INT;if(r===wn)return n.UNSIGNED_INT;if(r===$n)return n.FLOAT;if(r===Ls)return i?n.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===au)return n.ALPHA;if(r===gn)return n.RGBA;if(r===cu)return n.LUMINANCE;if(r===lu)return n.LUMINANCE_ALPHA;if(r===di)return n.DEPTH_COMPONENT;if(r===es)return n.DEPTH_STENCIL;if(r===jo)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===hu)return n.RED;if(r===zl)return n.RED_INTEGER;if(r===uu)return n.RG;if(r===Bl)return n.RG_INTEGER;if(r===kl)return n.RGBA_INTEGER;if(r===vo||r===yo||r===Mo||r===bo)if(c===de)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===vo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===yo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Mo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===bo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===vo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===yo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Mo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===bo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===lc||r===hc||r===uc||r===fc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===lc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===hc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===uc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===fc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Hl)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===dc||r===pc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===dc)return c===de?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===pc)return c===de?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===mc||r===gc||r===xc||r===_c||r===vc||r===yc||r===Mc||r===bc||r===Sc||r===wc||r===Ec||r===Tc||r===Ac||r===Rc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===mc)return c===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===gc)return c===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===xc)return c===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===_c)return c===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===vc)return c===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===yc)return c===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Mc)return c===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===bc)return c===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Sc)return c===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===wc)return c===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ec)return c===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Tc)return c===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ac)return c===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Rc)return c===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===So||r===Cc||r===Pc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===So)return c===de?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Cc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Pc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===fu||r===Lc||r===Ic||r===Dc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===So)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Lc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ic)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Dc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===fi?i?n.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var ua=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},$i=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},T0={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),u=this._getHandJoint(l,_);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new $i;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},fa=class extends Tn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,m=null,g=null,_=e.getContextAttributes(),p=null,u=null,y=[],x=[],v=new Ht,T=null,A=new Ve;A.layers.enable(1),A.viewport=new we;let P=new Ve;P.layers.enable(2),P.viewport=new we;let X=[A,P],M=new ua;M.layers.enable(1),M.layers.enable(2);let E=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let ct=y[k];return ct===void 0&&(ct=new Rs,y[k]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(k){let ct=y[k];return ct===void 0&&(ct=new Rs,y[k]=ct),ct.getGripSpace()},this.getHand=function(k){let ct=y[k];return ct===void 0&&(ct=new Rs,y[k]=ct),ct.getHandSpace()};function st(k){let ct=x.indexOf(k.inputSource);if(ct===-1)return;let Mt=y[ct];Mt!==void 0&&(Mt.update(k.inputSource,k.frame,l||a),Mt.dispatchEvent({type:k.type,data:k.inputSource}))}function ht(){s.removeEventListener("select",st),s.removeEventListener("selectstart",st),s.removeEventListener("selectend",st),s.removeEventListener("squeeze",st),s.removeEventListener("squeezestart",st),s.removeEventListener("squeezeend",st),s.removeEventListener("end",ht),s.removeEventListener("inputsourceschange",D);for(let k=0;k<y.length;k++){let ct=x[k];ct!==null&&(x[k]=null,y[k].disconnect(ct))}E=null,B=null,t.setRenderTarget(p),m=null,f=null,d=null,s=null,u=null,ut.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(v.width,v.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",st),s.addEventListener("selectstart",st),s.addEventListener("selectend",st),s.addEventListener("squeeze",st),s.addEventListener("squeezestart",st),s.addEventListener("squeezeend",st),s.addEventListener("end",ht),s.addEventListener("inputsourceschange",D),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(v),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let ct={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),u=new _n(m.framebufferWidth,m.framebufferHeight,{format:gn,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let ct=null,Mt=null,At=null;_.depth&&(At=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=_.stencil?es:di,Mt=_.stencil?fi:wn);let Lt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Lt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),u=new _n(f.textureWidth,f.textureHeight,{format:gn,type:jn,depthTexture:new rs(f.textureWidth,f.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let kt=t.properties.get(u);kt.__ignoreDepthValues=f.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ut.setContext(s),ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function D(k){for(let ct=0;ct<k.removed.length;ct++){let Mt=k.removed[ct],At=x.indexOf(Mt);At>=0&&(x[At]=null,y[At].disconnect(Mt))}for(let ct=0;ct<k.added.length;ct++){let Mt=k.added[ct],At=x.indexOf(Mt);if(At===-1){for(let kt=0;kt<y.length;kt++)if(kt>=x.length){x.push(Mt),At=kt;break}else if(x[kt]===null){x[kt]=Mt,At=kt;break}if(At===-1)break}let Lt=y[At];Lt&&Lt.connect(Mt)}}let Y=new z,I=new z;function nt(k,ct,Mt){Y.setFromMatrixPosition(ct.matrixWorld),I.setFromMatrixPosition(Mt.matrixWorld);let At=Y.distanceTo(I),Lt=ct.projectionMatrix.elements,kt=Mt.projectionMatrix.elements,Vt=Lt[14]/(Lt[10]-1),Ot=Lt[14]/(Lt[10]+1),Xt=(Lt[9]+1)/Lt[5],Q=(Lt[9]-1)/Lt[5],fe=(Lt[8]-1)/Lt[0],Et=(kt[8]+1)/kt[0],Ft=Vt*fe,Pt=Vt*Et,oe=At/(-fe+Et),Wt=oe*-fe;ct.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Wt),k.translateZ(oe),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert();let C=Vt+oe,w=Ot+oe,b=Ft-Wt,L=Pt+(At-Wt),N=Xt*Ot/w*C,F=Q*Ot/w*C;k.projectionMatrix.makePerspective(b,L,N,F,C,w),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}function tt(k,ct){ct===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(ct.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;M.near=P.near=A.near=k.near,M.far=P.far=A.far=k.far,(E!==M.near||B!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),E=M.near,B=M.far);let ct=k.parent,Mt=M.cameras;tt(M,ct);for(let At=0;At<Mt.length;At++)tt(Mt[At],ct);Mt.length===2?nt(M,A,P):M.projectionMatrix.copy(A.projectionMatrix),it(k,M,ct)};function it(k,ct,Mt){Mt===null?k.matrix.copy(ct.matrixWorld):(k.matrix.copy(Mt.matrixWorld),k.matrix.invert(),k.matrix.multiply(ct.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(ct.projectionMatrix),k.projectionMatrixInverse.copy(ct.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Is*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(k){c=k,f!==null&&(f.fixedFoveation=k),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=k)};let rt=null;function at(k,ct){if(h=ct.getViewerPose(l||a),g=ct,h!==null){let Mt=h.views;m!==null&&(t.setRenderTargetFramebuffer(u,m.framebuffer),t.setRenderTarget(u));let At=!1;Mt.length!==M.cameras.length&&(M.cameras.length=0,At=!0);for(let Lt=0;Lt<Mt.length;Lt++){let kt=Mt[Lt],Vt=null;if(m!==null)Vt=m.getViewport(kt);else{let Xt=d.getViewSubImage(f,kt);Vt=Xt.viewport,Lt===0&&(t.setRenderTargetTextures(u,Xt.colorTexture,f.ignoreDepthValues?void 0:Xt.depthStencilTexture),t.setRenderTarget(u))}let Ot=X[Lt];Ot===void 0&&(Ot=new Ve,Ot.layers.enable(Lt),Ot.viewport=new we,X[Lt]=Ot),Ot.matrix.fromArray(kt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(kt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),Lt===0&&(M.matrix.copy(Ot.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),At===!0&&M.cameras.push(Ot)}}for(let Mt=0;Mt<y.length;Mt++){let At=x[Mt],Lt=y[Mt];At!==null&&Lt!==void 0&&Lt.update(At,ct,l||a)}rt&&rt(k,ct),ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ct}),g=null}let ut=new $l;ut.setAnimationLoop(at),this.setAnimationLoop=function(k){rt=k},this.dispose=function(){}}};function A0(n,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function i(p,u){u.color.getRGB(p.fogColor.value,Zl(n)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,y,x,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),d(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),f(p,u),u.isMeshPhysicalMaterial&&m(p,u,v)):u.isMeshMatcapMaterial?(r(p,u),g(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),_(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(a(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?c(p,u,y,x):u.isSpriteMaterial?l(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Xe&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Xe&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let y=t.get(u).envMap;if(y&&(p.envMap.value=y,p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap){p.lightMap.value=u.lightMap;let x=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=u.lightMapIntensity*x,e(u.lightMap,p.lightMapTransform)}u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function a(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function c(p,u,y,x){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*y,p.scale.value=x*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function l(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function d(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function f(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),t.get(u).envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,y){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Xe&&p.clearcoatNormalScale.value.negate())),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function _(p,u){let y=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function R0(n,t,e,i){let s={},r={},a=[],o=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,x){let v=x.program;i.uniformBlockBinding(y,v)}function l(y,x){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",p));let T=x.program;i.updateUBOMapping(y,T);let A=t.render.frame;r[y.id]!==A&&(f(y),r[y.id]=A)}function h(y){let x=d();y.__bindingPointIndex=x;let v=n.createBuffer(),T=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let x=s[y.id],v=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let A=0,P=v.length;A<P;A++){let X=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,E=X.length;M<E;M++){let B=X[M];if(m(B,A,M,T)===!0){let st=B.__offset,ht=Array.isArray(B.value)?B.value:[B.value],D=0;for(let Y=0;Y<ht.length;Y++){let I=ht[Y],nt=_(I);typeof I=="number"||typeof I=="boolean"?(B.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,st+D,B.__data)):I.isMatrix3?(B.__data[0]=I.elements[0],B.__data[1]=I.elements[1],B.__data[2]=I.elements[2],B.__data[3]=0,B.__data[4]=I.elements[3],B.__data[5]=I.elements[4],B.__data[6]=I.elements[5],B.__data[7]=0,B.__data[8]=I.elements[6],B.__data[9]=I.elements[7],B.__data[10]=I.elements[8],B.__data[11]=0):(I.toArray(B.__data,D),D+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,st,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(y,x,v,T){let A=y.value,P=x+"_"+v;if(T[P]===void 0)return typeof A=="number"||typeof A=="boolean"?T[P]=A:T[P]=A.clone(),!0;{let X=T[P];if(typeof A=="number"||typeof A=="boolean"){if(X!==A)return T[P]=A,!0}else if(X.equals(A)===!1)return X.copy(A),!0}return!1}function g(y){let x=y.uniforms,v=0,T=16;for(let P=0,X=x.length;P<X;P++){let M=Array.isArray(x[P])?x[P]:[x[P]];for(let E=0,B=M.length;E<B;E++){let st=M[E],ht=Array.isArray(st.value)?st.value:[st.value];for(let D=0,Y=ht.length;D<Y;D++){let I=ht[D],nt=_(I),tt=v%T;tt!==0&&T-tt<nt.boundary&&(v+=T-tt),st.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),st.__offset=v,v+=nt.storage}}}let A=v%T;return A>0&&(v+=T-A),y.__size=v,y.__cache={},this}function _(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function p(y){let x=y.target;x.removeEventListener("dispose",p);let v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function u(){for(let y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:u}}var Fs=class{constructor(t={}){let{canvas:e=Ou(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=a;let m=new Uint32Array(4),g=new Int32Array(4),_=null,p=null,u=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=De,this._useLegacyLights=!1,this.toneMapping=Kn,this.toneMappingExposure=1;let x=this,v=!1,T=0,A=0,P=null,X=-1,M=null,E=new we,B=new we,st=null,ht=new qt(0),D=0,Y=e.width,I=e.height,nt=1,tt=null,it=null,rt=new we(0,0,Y,I),at=new we(0,0,Y,I),ut=!1,k=new Ns,ct=!1,Mt=!1,At=null,Lt=new me,kt=new Ht,Vt=new z,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Xt(){return P===null?nt:1}let Q=i;function fe(S,O){for(let G=0;G<S.length;G++){let W=S[G],j=e.getContext(W,O);if(j!==null)return j}return null}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",pt,!1),Q===null){let O=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&O.shift(),Q=fe(O,S),Q===null)throw fe(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Q instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Q.getShaderPrecisionFormat===void 0&&(Q.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Et,Ft,Pt,oe,Wt,C,w,b,L,N,F,Z,et,q,lt,dt,$,xt,R,V,K,ot,gt,Dt;function _t(){Et=new Yp(Q),Ft=new Hp(Q,Et,t),Et.init(Ft),ot=new E0(Q,Et,Ft),Pt=new S0(Q,Et,Ft),oe=new Jp(Q),Wt=new u0,C=new w0(Q,Et,Pt,Wt,Ft,ot,oe),w=new Gp(x),b=new qp(x),L=new sf(Q,Ft),gt=new Bp(Q,Et,L,Ft),N=new Zp(Q,L,oe,gt),F=new tm(Q,N,L,oe),R=new Qp(Q,Ft,C),dt=new Vp(Wt),Z=new h0(x,w,b,Et,Ft,gt,dt),et=new A0(x,Wt),q=new d0,lt=new v0(Et,Ft),xt=new zp(x,w,b,Pt,F,f,c),$=new b0(x,F,Ft),Dt=new R0(Q,oe,Ft,Pt),V=new kp(Q,Et,oe,Ft),K=new $p(Q,Et,oe,Ft),oe.programs=Z.programs,x.capabilities=Ft,x.extensions=Et,x.properties=Wt,x.renderLists=q,x.shadowMap=$,x.state=Pt,x.info=oe}_t();let bt=new fa(x,Q);this.xr=bt,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let S=Et.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Et.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(S){S!==void 0&&(nt=S,this.setSize(Y,I,!1))},this.getSize=function(S){return S.set(Y,I)},this.setSize=function(S,O,G=!0){if(bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=S,I=O,e.width=Math.floor(S*nt),e.height=Math.floor(O*nt),G===!0&&(e.style.width=S+"px",e.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(Y*nt,I*nt).floor()},this.setDrawingBufferSize=function(S,O,G){Y=S,I=O,nt=G,e.width=Math.floor(S*G),e.height=Math.floor(O*G),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(E)},this.getViewport=function(S){return S.copy(rt)},this.setViewport=function(S,O,G,W){S.isVector4?rt.set(S.x,S.y,S.z,S.w):rt.set(S,O,G,W),Pt.viewport(E.copy(rt).multiplyScalar(nt).floor())},this.getScissor=function(S){return S.copy(at)},this.setScissor=function(S,O,G,W){S.isVector4?at.set(S.x,S.y,S.z,S.w):at.set(S,O,G,W),Pt.scissor(B.copy(at).multiplyScalar(nt).floor())},this.getScissorTest=function(){return ut},this.setScissorTest=function(S){Pt.setScissorTest(ut=S)},this.setOpaqueSort=function(S){tt=S},this.setTransparentSort=function(S){it=S},this.getClearColor=function(S){return S.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor.apply(xt,arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha.apply(xt,arguments)},this.clear=function(S=!0,O=!0,G=!0){let W=0;if(S){let j=!1;if(P!==null){let wt=P.texture.format;j=wt===kl||wt===Bl||wt===zl}if(j){let wt=P.texture.type,Ut=wt===jn||wt===wn||wt===La||wt===fi||wt===Ol||wt===Fl,Gt=xt.getClearColor(),Yt=xt.getClearAlpha(),Qt=Gt.r,Jt=Gt.g,Kt=Gt.b;Ut?(m[0]=Qt,m[1]=Jt,m[2]=Kt,m[3]=Yt,Q.clearBufferuiv(Q.COLOR,0,m)):(g[0]=Qt,g[1]=Jt,g[2]=Kt,g[3]=Yt,Q.clearBufferiv(Q.COLOR,0,g))}else W|=Q.COLOR_BUFFER_BIT}O&&(W|=Q.DEPTH_BUFFER_BIT),G&&(W|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),q.dispose(),lt.dispose(),Wt.dispose(),w.dispose(),b.dispose(),F.dispose(),gt.dispose(),Dt.dispose(),Z.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",he),bt.removeEventListener("sessionend",ie),At&&(At.dispose(),At=null),ae.stop()};function mt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let S=oe.autoReset,O=$.enabled,G=$.autoUpdate,W=$.needsUpdate,j=$.type;_t(),oe.autoReset=S,$.enabled=O,$.autoUpdate=G,$.needsUpdate=W,$.type=j}function pt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ft(S){let O=S.target;O.removeEventListener("dispose",ft),It(O)}function It(S){Ct(S),Wt.remove(S)}function Ct(S){let O=Wt.get(S).programs;O!==void 0&&(O.forEach(function(G){Z.releaseProgram(G)}),S.isShaderMaterial&&Z.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,G,W,j,wt){O===null&&(O=Ot);let Ut=j.isMesh&&j.matrixWorld.determinant()<0,Gt=Tt(S,O,G,W,j);Pt.setMaterial(W,Ut);let Yt=G.index,Qt=1;if(W.wireframe===!0){if(Yt=N.getWireframeAttribute(G),Yt===void 0)return;Qt=2}let Jt=G.drawRange,Kt=G.attributes.position,Se=Jt.start*Qt,$e=(Jt.start+Jt.count)*Qt;wt!==null&&(Se=Math.max(Se,wt.start*Qt),$e=Math.min($e,(wt.start+wt.count)*Qt)),Yt!==null?(Se=Math.max(Se,0),$e=Math.min($e,Yt.count)):Kt!=null&&(Se=Math.max(Se,0),$e=Math.min($e,Kt.count));let Ce=$e-Se;if(Ce<0||Ce===1/0)return;gt.setup(j,W,Gt,G,Yt);let Dn,ge=V;if(Yt!==null&&(Dn=L.get(Yt),ge=K,ge.setIndex(Dn)),j.isMesh)W.wireframe===!0?(Pt.setLineWidth(W.wireframeLinewidth*Xt()),ge.setMode(Q.LINES)):ge.setMode(Q.TRIANGLES);else if(j.isLine){let ee=W.linewidth;ee===void 0&&(ee=1),Pt.setLineWidth(ee*Xt()),j.isLineSegments?ge.setMode(Q.LINES):j.isLineLoop?ge.setMode(Q.LINE_LOOP):ge.setMode(Q.LINE_STRIP)}else j.isPoints?ge.setMode(Q.POINTS):j.isSprite&&ge.setMode(Q.TRIANGLES);if(j.isBatchedMesh)ge.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else if(j.isInstancedMesh)ge.renderInstances(Se,Ce,j.count);else if(G.isInstancedBufferGeometry){let ee=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,po=Math.min(G.instanceCount,ee);ge.renderInstances(Se,Ce,po)}else ge.render(Se,Ce)};function zt(S,O,G){S.transparent===!0&&S.side===Qe&&S.forceSinglePass===!1?(S.side=Xe,S.needsUpdate=!0,J(S,O,G),S.side=En,S.needsUpdate=!0,J(S,O,G),S.side=Qe):J(S,O,G)}this.compile=function(S,O,G=null){G===null&&(G=S),p=lt.get(G),p.init(),y.push(p),G.traverseVisible(function(j){j.isLight&&j.layers.test(O.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),S!==G&&S.traverseVisible(function(j){j.isLight&&j.layers.test(O.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights(x._useLegacyLights);let W=new Set;return S.traverse(function(j){let wt=j.material;if(wt)if(Array.isArray(wt))for(let Ut=0;Ut<wt.length;Ut++){let Gt=wt[Ut];zt(Gt,G,j),W.add(Gt)}else zt(wt,G,j),W.add(wt)}),y.pop(),p=null,W},this.compileAsync=function(S,O,G=null){let W=this.compile(S,O,G);return new Promise(j=>{function wt(){if(W.forEach(function(Ut){Wt.get(Ut).currentProgram.isReady()&&W.delete(Ut)}),W.size===0){j(S);return}setTimeout(wt,10)}Et.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Zt=null;function $t(S){Zt&&Zt(S)}function he(){ae.stop()}function ie(){ae.start()}let ae=new $l;ae.setAnimationLoop($t),typeof self<"u"&&ae.setContext(self),this.setAnimationLoop=function(S){Zt=S,bt.setAnimationLoop(S),S===null?ae.stop():ae.start()},bt.addEventListener("sessionstart",he),bt.addEventListener("sessionend",ie),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(O),O=bt.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,O,P),p=lt.get(S,y.length),p.init(),y.push(p),Lt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),k.setFromProjectionMatrix(Lt),Mt=this.localClippingEnabled,ct=dt.init(this.clippingPlanes,Mt),_=q.get(S,u.length),_.init(),u.push(_),te(S,O,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(tt,it),this.info.render.frame++,ct===!0&&dt.beginShadows();let G=p.state.shadowsArray;if($.render(G,S,O),ct===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset(),xt.render(_,S),p.setupLights(x._useLegacyLights),O.isArrayCamera){let W=O.cameras;for(let j=0,wt=W.length;j<wt;j++){let Ut=W[j];on(_,S,Ut,Ut.viewport)}}else on(_,S,O);P!==null&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(x,S,O),gt.resetDefaultState(),X=-1,M=null,y.pop(),y.length>0?p=y[y.length-1]:p=null,u.pop(),u.length>0?_=u[u.length-1]:_=null};function te(S,O,G,W){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||k.intersectsSprite(S)){W&&Vt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Lt);let Ut=F.update(S),Gt=S.material;Gt.visible&&_.push(S,Ut,Gt,G,Vt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||k.intersectsObject(S))){let Ut=F.update(S),Gt=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Vt.copy(S.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Vt.copy(Ut.boundingSphere.center)),Vt.applyMatrix4(S.matrixWorld).applyMatrix4(Lt)),Array.isArray(Gt)){let Yt=Ut.groups;for(let Qt=0,Jt=Yt.length;Qt<Jt;Qt++){let Kt=Yt[Qt],Se=Gt[Kt.materialIndex];Se&&Se.visible&&_.push(S,Ut,Se,G,Vt.z,Kt)}}else Gt.visible&&_.push(S,Ut,Gt,G,Vt.z,null)}}let wt=S.children;for(let Ut=0,Gt=wt.length;Ut<Gt;Ut++)te(wt[Ut],O,G,W)}function on(S,O,G,W){let j=S.opaque,wt=S.transmissive,Ut=S.transparent;p.setupLightsView(G),ct===!0&&dt.setGlobalState(x.clippingPlanes,G),wt.length>0&&ye(j,wt,O,G),W&&Pt.viewport(E.copy(W)),j.length>0&&un(j,O,G),wt.length>0&&un(wt,O,G),Ut.length>0&&un(Ut,O,G),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function ye(S,O,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;let wt=Ft.isWebGL2;At===null&&(At=new _n(1,1,{generateMipmaps:!0,type:Et.has("EXT_color_buffer_half_float")?Ls:jn,minFilter:Ps,samples:wt?4:0})),x.getDrawingBufferSize(kt),wt?At.setSize(kt.x,kt.y):At.setSize(Pr(kt.x),Pr(kt.y));let Ut=x.getRenderTarget();x.setRenderTarget(At),x.getClearColor(ht),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear();let Gt=x.toneMapping;x.toneMapping=Kn,un(S,G,W),C.updateMultisampleRenderTarget(At),C.updateRenderTargetMipmap(At);let Yt=!1;for(let Qt=0,Jt=O.length;Qt<Jt;Qt++){let Kt=O[Qt],Se=Kt.object,$e=Kt.geometry,Ce=Kt.material,Dn=Kt.group;if(Ce.side===Qe&&Se.layers.test(W.layers)){let ge=Ce.side;Ce.side=Xe,Ce.needsUpdate=!0,H(Se,G,W,$e,Ce,Dn),Ce.side=ge,Ce.needsUpdate=!0,Yt=!0}}Yt===!0&&(C.updateMultisampleRenderTarget(At),C.updateRenderTargetMipmap(At)),x.setRenderTarget(Ut),x.setClearColor(ht,D),x.toneMapping=Gt}function un(S,O,G){let W=O.isScene===!0?O.overrideMaterial:null;for(let j=0,wt=S.length;j<wt;j++){let Ut=S[j],Gt=Ut.object,Yt=Ut.geometry,Qt=W===null?Ut.material:W,Jt=Ut.group;Gt.layers.test(G.layers)&&H(Gt,O,G,Yt,Qt,Jt)}}function H(S,O,G,W,j,wt){S.onBeforeRender(x,O,G,W,j,wt),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),j.onBeforeRender(x,O,G,W,S,wt),j.transparent===!0&&j.side===Qe&&j.forceSinglePass===!1?(j.side=Xe,j.needsUpdate=!0,x.renderBufferDirect(G,O,W,j,S,wt),j.side=En,j.needsUpdate=!0,x.renderBufferDirect(G,O,W,j,S,wt),j.side=Qe):x.renderBufferDirect(G,O,W,j,S,wt),S.onAfterRender(x,O,G,W,j,wt)}function J(S,O,G){O.isScene!==!0&&(O=Ot);let W=Wt.get(S),j=p.state.lights,wt=p.state.shadowsArray,Ut=j.state.version,Gt=Z.getParameters(S,j.state,wt,O,G),Yt=Z.getProgramCacheKey(Gt),Qt=W.programs;W.environment=S.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(S.isMeshStandardMaterial?b:w).get(S.envMap||W.environment),Qt===void 0&&(S.addEventListener("dispose",ft),Qt=new Map,W.programs=Qt);let Jt=Qt.get(Yt);if(Jt!==void 0){if(W.currentProgram===Jt&&W.lightsStateVersion===Ut)return Bt(S,Gt),Jt}else Gt.uniforms=Z.getUniforms(S),S.onBuild(G,Gt,x),S.onBeforeCompile(Gt,x),Jt=Z.acquireProgram(Gt,Yt),Qt.set(Yt,Jt),W.uniforms=Gt.uniforms;let Kt=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Kt.clippingPlanes=dt.uniform),Bt(S,Gt),W.needsLights=Rt(S),W.lightsStateVersion=Ut,W.needsLights&&(Kt.ambientLightColor.value=j.state.ambient,Kt.lightProbe.value=j.state.probe,Kt.directionalLights.value=j.state.directional,Kt.directionalLightShadows.value=j.state.directionalShadow,Kt.spotLights.value=j.state.spot,Kt.spotLightShadows.value=j.state.spotShadow,Kt.rectAreaLights.value=j.state.rectArea,Kt.ltc_1.value=j.state.rectAreaLTC1,Kt.ltc_2.value=j.state.rectAreaLTC2,Kt.pointLights.value=j.state.point,Kt.pointLightShadows.value=j.state.pointShadow,Kt.hemisphereLights.value=j.state.hemi,Kt.directionalShadowMap.value=j.state.directionalShadowMap,Kt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Kt.spotShadowMap.value=j.state.spotShadowMap,Kt.spotLightMatrix.value=j.state.spotLightMatrix,Kt.spotLightMap.value=j.state.spotLightMap,Kt.pointShadowMap.value=j.state.pointShadowMap,Kt.pointShadowMatrix.value=j.state.pointShadowMatrix),W.currentProgram=Jt,W.uniformsList=null,Jt}function vt(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=ji.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Bt(S,O){let G=Wt.get(S);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function Tt(S,O,G,W,j){O.isScene!==!0&&(O=Ot),C.resetTextureUnits();let wt=O.fog,Ut=W.isMeshStandardMaterial?O.environment:null,Gt=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:xn,Yt=(W.isMeshStandardMaterial?b:w).get(W.envMap||Ut),Qt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Jt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Kt=!!G.morphAttributes.position,Se=!!G.morphAttributes.normal,$e=!!G.morphAttributes.color,Ce=Kn;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ce=x.toneMapping);let Dn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ge=Dn!==void 0?Dn.length:0,ee=Wt.get(W),po=p.state.lights;if(ct===!0&&(Mt===!0||S!==M)){let an=S===M&&W.id===X;dt.setState(W,S,an)}let Me=!1;W.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==po.state.version||ee.outputColorSpace!==Gt||j.isBatchedMesh&&ee.batching===!1||!j.isBatchedMesh&&ee.batching===!0||j.isInstancedMesh&&ee.instancing===!1||!j.isInstancedMesh&&ee.instancing===!0||j.isSkinnedMesh&&ee.skinning===!1||!j.isSkinnedMesh&&ee.skinning===!0||j.isInstancedMesh&&ee.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&ee.instancingColor===!1&&j.instanceColor!==null||ee.envMap!==Yt||W.fog===!0&&ee.fog!==wt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==dt.numPlanes||ee.numIntersection!==dt.numIntersection)||ee.vertexAlphas!==Qt||ee.vertexTangents!==Jt||ee.morphTargets!==Kt||ee.morphNormals!==Se||ee.morphColors!==$e||ee.toneMapping!==Ce||Ft.isWebGL2===!0&&ee.morphTargetsCount!==ge)&&(Me=!0):(Me=!0,ee.__version=W.version);let si=ee.currentProgram;Me===!0&&(si=J(W,O,j));let tc=!1,_s=!1,mo=!1,Ue=si.getUniforms(),ri=ee.uniforms;if(Pt.useProgram(si.program)&&(tc=!0,_s=!0,mo=!0),W.id!==X&&(X=W.id,_s=!0),tc||M!==S){Ue.setValue(Q,"projectionMatrix",S.projectionMatrix),Ue.setValue(Q,"viewMatrix",S.matrixWorldInverse);let an=Ue.map.cameraPosition;an!==void 0&&an.setValue(Q,Vt.setFromMatrixPosition(S.matrixWorld)),Ft.logarithmicDepthBuffer&&Ue.setValue(Q,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ue.setValue(Q,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,_s=!0,mo=!0)}if(j.isSkinnedMesh){Ue.setOptional(Q,j,"bindMatrix"),Ue.setOptional(Q,j,"bindMatrixInverse");let an=j.skeleton;an&&(Ft.floatVertexTextures?(an.boneTexture===null&&an.computeBoneTexture(),Ue.setValue(Q,"boneTexture",an.boneTexture,C)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}j.isBatchedMesh&&(Ue.setOptional(Q,j,"batchingTexture"),Ue.setValue(Q,"batchingTexture",j._matricesTexture,C));let go=G.morphAttributes;if((go.position!==void 0||go.normal!==void 0||go.color!==void 0&&Ft.isWebGL2===!0)&&R.update(j,G,si),(_s||ee.receiveShadow!==j.receiveShadow)&&(ee.receiveShadow=j.receiveShadow,Ue.setValue(Q,"receiveShadow",j.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(ri.envMap.value=Yt,ri.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),_s&&(Ue.setValue(Q,"toneMappingExposure",x.toneMappingExposure),ee.needsLights&&St(ri,mo),wt&&W.fog===!0&&et.refreshFogUniforms(ri,wt),et.refreshMaterialUniforms(ri,W,nt,I,At),ji.upload(Q,vt(ee),ri,C)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ji.upload(Q,vt(ee),ri,C),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ue.setValue(Q,"center",j.center),Ue.setValue(Q,"modelViewMatrix",j.modelViewMatrix),Ue.setValue(Q,"normalMatrix",j.normalMatrix),Ue.setValue(Q,"modelMatrix",j.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let an=W.uniformsGroups;for(let xo=0,Th=an.length;xo<Th;xo++)if(Ft.isWebGL2){let ec=an[xo];Dt.update(ec,si),Dt.bind(ec,si)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return si}function St(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function Rt(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,O,G){Wt.get(S.texture).__webglTexture=O,Wt.get(S.depthTexture).__webglTexture=G;let W=Wt.get(S);W.__hasExternalTextures=!0,W.__hasExternalTextures&&(W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||Et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,O){let G=Wt.get(S);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,G=0){P=S,T=O,A=G;let W=!0,j=null,wt=!1,Ut=!1;if(S){let Yt=Wt.get(S);Yt.__useDefaultFramebuffer!==void 0?(Pt.bindFramebuffer(Q.FRAMEBUFFER,null),W=!1):Yt.__webglFramebuffer===void 0?C.setupRenderTarget(S):Yt.__hasExternalTextures&&C.rebindTextures(S,Wt.get(S.texture).__webglTexture,Wt.get(S.depthTexture).__webglTexture);let Qt=S.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Ut=!0);let Jt=Wt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Jt[O])?j=Jt[O][G]:j=Jt[O],wt=!0):Ft.isWebGL2&&S.samples>0&&C.useMultisampledRTT(S)===!1?j=Wt.get(S).__webglMultisampledFramebuffer:Array.isArray(Jt)?j=Jt[G]:j=Jt,E.copy(S.viewport),B.copy(S.scissor),st=S.scissorTest}else E.copy(rt).multiplyScalar(nt).floor(),B.copy(at).multiplyScalar(nt).floor(),st=ut;if(Pt.bindFramebuffer(Q.FRAMEBUFFER,j)&&Ft.drawBuffers&&W&&Pt.drawBuffers(S,j),Pt.viewport(E),Pt.scissor(B),Pt.setScissorTest(st),wt){let Yt=Wt.get(S.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+O,Yt.__webglTexture,G)}else if(Ut){let Yt=Wt.get(S.texture),Qt=O||0;Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Yt.__webglTexture,G||0,Qt)}X=-1},this.readRenderTargetPixels=function(S,O,G,W,j,wt,Ut){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=Wt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ut!==void 0&&(Gt=Gt[Ut]),Gt){Pt.bindFramebuffer(Q.FRAMEBUFFER,Gt);try{let Yt=S.texture,Qt=Yt.format,Jt=Yt.type;if(Qt!==gn&&ot.convert(Qt)!==Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Kt=Jt===Ls&&(Et.has("EXT_color_buffer_half_float")||Ft.isWebGL2&&Et.has("EXT_color_buffer_float"));if(Jt!==jn&&ot.convert(Jt)!==Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Jt===$n&&(Ft.isWebGL2||Et.has("OES_texture_float")||Et.has("WEBGL_color_buffer_float")))&&!Kt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-W&&G>=0&&G<=S.height-j&&Q.readPixels(O,G,W,j,ot.convert(Qt),ot.convert(Jt),wt)}finally{let Yt=P!==null?Wt.get(P).__webglFramebuffer:null;Pt.bindFramebuffer(Q.FRAMEBUFFER,Yt)}}},this.copyFramebufferToTexture=function(S,O,G=0){let W=Math.pow(2,-G),j=Math.floor(O.image.width*W),wt=Math.floor(O.image.height*W);C.setTexture2D(O,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,G,0,0,S.x,S.y,j,wt),Pt.unbindTexture()},this.copyTextureToTexture=function(S,O,G,W=0){let j=O.image.width,wt=O.image.height,Ut=ot.convert(G.format),Gt=ot.convert(G.type);C.setTexture2D(G,0),Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,G.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,G.unpackAlignment),O.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,W,S.x,S.y,j,wt,Ut,Gt,O.image.data):O.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,W,S.x,S.y,O.mipmaps[0].width,O.mipmaps[0].height,Ut,O.mipmaps[0].data):Q.texSubImage2D(Q.TEXTURE_2D,W,S.x,S.y,Ut,Gt,O.image),W===0&&G.generateMipmaps&&Q.generateMipmap(Q.TEXTURE_2D),Pt.unbindTexture()},this.copyTextureToTexture3D=function(S,O,G,W,j=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let wt=S.max.x-S.min.x+1,Ut=S.max.y-S.min.y+1,Gt=S.max.z-S.min.z+1,Yt=ot.convert(W.format),Qt=ot.convert(W.type),Jt;if(W.isData3DTexture)C.setTexture3D(W,0),Jt=Q.TEXTURE_3D;else if(W.isDataArrayTexture||W.isCompressedArrayTexture)C.setTexture2DArray(W,0),Jt=Q.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,W.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,W.unpackAlignment);let Kt=Q.getParameter(Q.UNPACK_ROW_LENGTH),Se=Q.getParameter(Q.UNPACK_IMAGE_HEIGHT),$e=Q.getParameter(Q.UNPACK_SKIP_PIXELS),Ce=Q.getParameter(Q.UNPACK_SKIP_ROWS),Dn=Q.getParameter(Q.UNPACK_SKIP_IMAGES),ge=G.isCompressedTexture?G.mipmaps[j]:G.image;Q.pixelStorei(Q.UNPACK_ROW_LENGTH,ge.width),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,ge.height),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,S.min.x),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,S.min.y),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,S.min.z),G.isDataTexture||G.isData3DTexture?Q.texSubImage3D(Jt,j,O.x,O.y,O.z,wt,Ut,Gt,Yt,Qt,ge.data):G.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Q.compressedTexSubImage3D(Jt,j,O.x,O.y,O.z,wt,Ut,Gt,Yt,ge.data)):Q.texSubImage3D(Jt,j,O.x,O.y,O.z,wt,Ut,Gt,Yt,Qt,ge),Q.pixelStorei(Q.UNPACK_ROW_LENGTH,Kt),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Se),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,$e),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,Ce),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,Dn),j===0&&W.generateMipmaps&&Q.generateMipmap(Jt),Pt.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?C.setTextureCube(S,0):S.isData3DTexture?C.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?C.setTexture2DArray(S,0):C.setTexture2D(S,0),Pt.unbindTexture()},this.resetState=function(){T=0,A=0,P=null,Pt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Da?"display-p3":"srgb",e.unpackColorSpace=ue.workingColorSpace===$r?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===De?pi:Vl}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===pi?De:xn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},da=class extends Fs{};da.prototype.isWebGL1Renderer=!0;var os=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Hr=class extends tn{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Ie,h=Ie,d,f){super(null,a,o,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class extends Te{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Wi=new me,wl=new me,yr=[],El=new Vn,C0=new me,Ss=new xe,ws=new Qn,_i=class extends xe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rn(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,C0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Wi),El.copy(t.boundingBox).applyMatrix4(Wi),this.boundingBox.union(El)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Wi),ws.copy(t.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(i),t.ray.intersectsSphere(ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wi),wl.multiplyMatrices(i,Wi),Ss.matrixWorld=wl,Ss.raycast(t,yr);for(let a=0,o=yr.length;a<o;a++){let c=yr[a];c.instanceId=r,c.object=this,e.push(c)}yr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rn(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var zs=class extends ti{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Tl=new z,Al=new z,Rl=new me,Yo=new xi,Mr=new Qn,pa=class extends Ge{constructor(t=new qe,e=new zs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Tl.fromBufferAttribute(e,s-1),Al.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Tl.distanceTo(Al);t.setAttribute("lineDistance",new Le(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Mr.copy(i.boundingSphere),Mr.applyMatrix4(s),Mr.radius+=r,t.ray.intersectsSphere(Mr)===!1)return;Rl.copy(s).invert(),Yo.copy(t.ray).applyMatrix4(Rl);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new z,h=new z,d=new z,f=new z,m=this.isLineSegments?2:1,g=i.index,p=i.attributes.position;if(g!==null){let u=Math.max(0,a.start),y=Math.min(g.count,a.start+a.count);for(let x=u,v=y-1;x<v;x+=m){let T=g.getX(x),A=g.getX(x+1);if(l.fromBufferAttribute(p,T),h.fromBufferAttribute(p,A),Yo.distanceSqToSegment(l,h,f,d)>c)continue;f.applyMatrix4(this.matrixWorld);let X=t.ray.origin.distanceTo(f);X<t.near||X>t.far||e.push({distance:X,point:d.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let u=Math.max(0,a.start),y=Math.min(p.count,a.start+a.count);for(let x=u,v=y-1;x<v;x+=m){if(l.fromBufferAttribute(p,x),h.fromBufferAttribute(p,x+1),Yo.distanceSqToSegment(l,h,f,d)>c)continue;f.applyMatrix4(this.matrixWorld);let A=t.ray.origin.distanceTo(f);A<t.near||A>t.far||e.push({distance:A,point:d.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Cl=new z,Pl=new z,Vr=class extends pa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Cl.fromBufferAttribute(e,s),Pl.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Cl.distanceTo(Pl);t.setAttribute("lineDistance",new Le(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var vi=class extends tn{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ma=class n extends qe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new Le(r,3)),this.setAttribute("normal",new Le(r.slice(),3)),this.setAttribute("uv",new Le(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let x=new z,v=new z,T=new z;for(let A=0;A<e.length;A+=3)m(e[A+0],x),m(e[A+1],v),m(e[A+2],T),c(x,v,T,y)}function c(y,x,v,T){let A=T+1,P=[];for(let X=0;X<=A;X++){P[X]=[];let M=y.clone().lerp(v,X/A),E=x.clone().lerp(v,X/A),B=A-X;for(let st=0;st<=B;st++)st===0&&X===A?P[X][st]=M:P[X][st]=M.clone().lerp(E,st/B)}for(let X=0;X<A;X++)for(let M=0;M<2*(A-X)-1;M++){let E=Math.floor(M/2);M%2===0?(f(P[X][E+1]),f(P[X+1][E]),f(P[X][E])):(f(P[X][E+1]),f(P[X+1][E+1]),f(P[X+1][E]))}}function l(y){let x=new z;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(y),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){let y=new z;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let v=p(y)/2/Math.PI+.5,T=u(y)/Math.PI+.5;a.push(v,1-T)}g(),d()}function d(){for(let y=0;y<a.length;y+=6){let x=a[y+0],v=a[y+2],T=a[y+4],A=Math.max(x,v,T),P=Math.min(x,v,T);A>.9&&P<.1&&(x<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function m(y,x){let v=y*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function g(){let y=new z,x=new z,v=new z,T=new z,A=new Ht,P=new Ht,X=new Ht;for(let M=0,E=0;M<r.length;M+=9,E+=6){y.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),A.set(a[E+0],a[E+1]),P.set(a[E+2],a[E+3]),X.set(a[E+4],a[E+5]),T.copy(y).add(x).add(v).divideScalar(3);let B=p(T);_(A,E+0,y,B),_(P,E+2,x,B),_(X,E+4,v,B)}}function _(y,x,v,T){T<0&&y.x===1&&(a[x]=y.x-1),v.x===0&&v.z===0&&(a[x]=T/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function u(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Gr=class n extends ma{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Wr=class extends ti{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function br(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function P0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var as=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ga=class extends as{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nc:r=t,o=2*e-i;break;case Oc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Nc:a=t,c=2*i-e;break;case Oc:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(i-e)/(s-e),_=g*g,p=_*g,u=-f*p+2*f*_-f*g,y=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,x=(-1-m)*p+(1.5+m)*_+.5*g,v=m*p-m*_;for(let T=0;T!==o;++T)r[T]=u*a[h+T]+y*a[l+T]+x*a[c+T]+v*a[d+T];return r}},xa=class extends as{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*h;return r}},_a=class extends as{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=br(e,this.TimeBufferType),this.values=br(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:br(t.times,Array),values:br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new _a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ga(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case wr:e=this.InterpolantFactoryMethodDiscrete;break;case Er:e=this.InterpolantFactoryMethodLinear;break;case wo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return Er;case this.InterpolantFactoryMethodSmooth:return wo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&P0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===wo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*i,f=d-i,m=d+i;for(let g=0;g!==i;++g){let _=e[d+g];if(_!==e[f+g]||_!==e[m+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let m=0;m!==i;++m)e[f+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Er;var yi=class extends vn{};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=wr;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends vn{};va.prototype.ValueTypeName="color";var ya=class extends vn{};ya.prototype.ValueTypeName="number";var Ma=class extends as{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)en.slerpFlat(r,0,a,l-o,a,l,c);return r}},Bs=class extends vn{InterpolantFactoryMethodLinear(t){return new Ma(this.times,this.values,this.getValueSize(),t)}};Bs.prototype.ValueTypeName="quaternion";Bs.prototype.DefaultInterpolation=Er;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends vn{};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=wr;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends vn{};ba.prototype.ValueTypeName="vector";var Sa=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let m=l[d],g=l[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},L0=new Sa,wa=class{constructor(t){this.manager=t!==void 0?t:L0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};wa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ea=class extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}};var Zo=new me,Ll=new z,Il=new z,Ta=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Ll.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ll),Il.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Il),e.updateMatrixWorld(),Zo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Zo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Aa=class extends Ta{constructor(){super(new Br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xr=class extends Ea{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new Aa}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Oa="\\[\\]\\.:\\/",I0=new RegExp("["+Oa+"]","g"),Fa="[^"+Oa+"]",D0="[^"+Oa.replace("\\.","")+"]",U0=/((?:WC+[\/:])*)/.source.replace("WC",Fa),N0=/(WCOD+)?/.source.replace("WCOD",D0),O0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fa),F0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fa),z0=new RegExp("^"+U0+N0+O0+F0+"$"),B0=["material","materials","bones","map"],Ra=class{constructor(t,e,i){let s=i||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},pe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(I0,"")}static parseTrackName(t){let e=z0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);B0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Ra;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mg=new Float32Array(1);var qr=class{constructor(t,e,i=0,s=1/0){this.ray=new xi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ds,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,i=[]){return Ca(t,this,i,e),i.sort(Dl),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ca(t[s],this,i,e);return i.sort(Dl),i}};function Dl(n,t){return n.distance-t.distance}function Ca(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)Ca(s[r],t,e,!0)}}var ks=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ze(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var eh={type:"change"},za={type:"start"},nh={type:"end"},Kr=new xi,ih=new je,k0=Math.cos(70*Xl.DEG2RAD),jr=class extends Tn{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:yn.ROTATE,MIDDLE:yn.DOLLY,RIGHT:yn.PAN},this.touches={ONE:Cn.ROTATE,TWO:Cn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(R){R.addEventListener("keydown",F),this._domElementKeyEvents=R},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",F),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(eh),i.update(),r=s.NONE},this.update=(function(){let R=new z,V=new en().setFromUnitVectors(t.up,new z(0,1,0)),K=V.clone().invert(),ot=new z,gt=new en,Dt=new z,_t=2*Math.PI;return function(mt=null){let U=i.object.position;R.copy(U).sub(i.target),R.applyQuaternion(V),o.setFromVector3(R),i.autoRotate&&r===s.NONE&&B(M(mt)),i.enableDamping?(o.theta+=c.theta*i.dampingFactor,o.phi+=c.phi*i.dampingFactor):(o.theta+=c.theta,o.phi+=c.phi);let pt=i.minAzimuthAngle,ft=i.maxAzimuthAngle;isFinite(pt)&&isFinite(ft)&&(pt<-Math.PI?pt+=_t:pt>Math.PI&&(pt-=_t),ft<-Math.PI?ft+=_t:ft>Math.PI&&(ft-=_t),pt<=ft?o.theta=Math.max(pt,Math.min(ft,o.theta)):o.theta=o.theta>(pt+ft)/2?Math.max(pt,o.theta):Math.min(ft,o.theta)),o.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,o.phi)),o.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(h,i.dampingFactor):i.target.add(h),i.target.sub(i.cursor),i.target.clampLength(i.minTargetRadius,i.maxTargetRadius),i.target.add(i.cursor),i.zoomToCursor&&A||i.object.isOrthographicCamera?o.radius=it(o.radius):o.radius=it(o.radius*l),R.setFromSpherical(o),R.applyQuaternion(K),U.copy(i.target).add(R),i.object.lookAt(i.target),i.enableDamping===!0?(c.theta*=1-i.dampingFactor,c.phi*=1-i.dampingFactor,h.multiplyScalar(1-i.dampingFactor)):(c.set(0,0,0),h.set(0,0,0));let It=!1;if(i.zoomToCursor&&A){let Ct=null;if(i.object.isPerspectiveCamera){let zt=R.length();Ct=it(zt*l);let Zt=zt-Ct;i.object.position.addScaledVector(v,Zt),i.object.updateMatrixWorld()}else if(i.object.isOrthographicCamera){let zt=new z(T.x,T.y,0);zt.unproject(i.object),i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/l)),i.object.updateProjectionMatrix(),It=!0;let Zt=new z(T.x,T.y,0);Zt.unproject(i.object),i.object.position.sub(Zt).add(zt),i.object.updateMatrixWorld(),Ct=R.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;Ct!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(Ct).add(i.object.position):(Kr.origin.copy(i.object.position),Kr.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(Kr.direction))<k0?t.lookAt(i.target):(ih.setFromNormalAndCoplanarPoint(i.object.up,i.target),Kr.intersectPlane(ih,i.target))))}else i.object.isOrthographicCamera&&(i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/l)),i.object.updateProjectionMatrix(),It=!0);return l=1,A=!1,It||ot.distanceToSquared(i.object.position)>a||8*(1-gt.dot(i.object.quaternion))>a||Dt.distanceToSquared(i.target)>0?(i.dispatchEvent(eh),ot.copy(i.object.position),gt.copy(i.object.quaternion),Dt.copy(i.target),!0):!1}})(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",q),i.domElement.removeEventListener("pointerdown",Wt),i.domElement.removeEventListener("pointercancel",w),i.domElement.removeEventListener("wheel",N),i.domElement.removeEventListener("pointermove",C),i.domElement.removeEventListener("pointerup",w),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",F),i._domElementKeyEvents=null)};let i=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,a=1e-6,o=new ks,c=new ks,l=1,h=new z,d=new Ht,f=new Ht,m=new Ht,g=new Ht,_=new Ht,p=new Ht,u=new Ht,y=new Ht,x=new Ht,v=new z,T=new Ht,A=!1,P=[],X={};function M(R){return R!==null?2*Math.PI/60*i.autoRotateSpeed*R:2*Math.PI/60/60*i.autoRotateSpeed}function E(R){let V=Math.abs(R)/(100*(window.devicePixelRatio|0));return Math.pow(.95,i.zoomSpeed*V)}function B(R){c.theta-=R}function st(R){c.phi-=R}let ht=(function(){let R=new z;return function(K,ot){R.setFromMatrixColumn(ot,0),R.multiplyScalar(-K),h.add(R)}})(),D=(function(){let R=new z;return function(K,ot){i.screenSpacePanning===!0?R.setFromMatrixColumn(ot,1):(R.setFromMatrixColumn(ot,0),R.crossVectors(i.object.up,R)),R.multiplyScalar(K),h.add(R)}})(),Y=(function(){let R=new z;return function(K,ot){let gt=i.domElement;if(i.object.isPerspectiveCamera){let Dt=i.object.position;R.copy(Dt).sub(i.target);let _t=R.length();_t*=Math.tan(i.object.fov/2*Math.PI/180),ht(2*K*_t/gt.clientHeight,i.object.matrix),D(2*ot*_t/gt.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(ht(K*(i.object.right-i.object.left)/i.object.zoom/gt.clientWidth,i.object.matrix),D(ot*(i.object.top-i.object.bottom)/i.object.zoom/gt.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}})();function I(R){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?l/=R:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function nt(R){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?l*=R:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function tt(R,V){if(!i.zoomToCursor)return;A=!0;let K=i.domElement.getBoundingClientRect(),ot=R-K.left,gt=V-K.top,Dt=K.width,_t=K.height;T.x=ot/Dt*2-1,T.y=-(gt/_t)*2+1,v.set(T.x,T.y,1).unproject(i.object).sub(i.object.position).normalize()}function it(R){return Math.max(i.minDistance,Math.min(i.maxDistance,R))}function rt(R){d.set(R.clientX,R.clientY)}function at(R){tt(R.clientX,R.clientX),u.set(R.clientX,R.clientY)}function ut(R){g.set(R.clientX,R.clientY)}function k(R){f.set(R.clientX,R.clientY),m.subVectors(f,d).multiplyScalar(i.rotateSpeed);let V=i.domElement;B(2*Math.PI*m.x/V.clientHeight),st(2*Math.PI*m.y/V.clientHeight),d.copy(f),i.update()}function ct(R){y.set(R.clientX,R.clientY),x.subVectors(y,u),x.y>0?I(E(x.y)):x.y<0&&nt(E(x.y)),u.copy(y),i.update()}function Mt(R){_.set(R.clientX,R.clientY),p.subVectors(_,g).multiplyScalar(i.panSpeed),Y(p.x,p.y),g.copy(_),i.update()}function At(R){tt(R.clientX,R.clientY),R.deltaY<0?nt(E(R.deltaY)):R.deltaY>0&&I(E(R.deltaY)),i.update()}function Lt(R){let V=!1;switch(R.code){case i.keys.UP:R.ctrlKey||R.metaKey||R.shiftKey?st(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):Y(0,i.keyPanSpeed),V=!0;break;case i.keys.BOTTOM:R.ctrlKey||R.metaKey||R.shiftKey?st(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):Y(0,-i.keyPanSpeed),V=!0;break;case i.keys.LEFT:R.ctrlKey||R.metaKey||R.shiftKey?B(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):Y(i.keyPanSpeed,0),V=!0;break;case i.keys.RIGHT:R.ctrlKey||R.metaKey||R.shiftKey?B(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):Y(-i.keyPanSpeed,0),V=!0;break}V&&(R.preventDefault(),i.update())}function kt(R){if(P.length===1)d.set(R.pageX,R.pageY);else{let V=xt(R),K=.5*(R.pageX+V.x),ot=.5*(R.pageY+V.y);d.set(K,ot)}}function Vt(R){if(P.length===1)g.set(R.pageX,R.pageY);else{let V=xt(R),K=.5*(R.pageX+V.x),ot=.5*(R.pageY+V.y);g.set(K,ot)}}function Ot(R){let V=xt(R),K=R.pageX-V.x,ot=R.pageY-V.y,gt=Math.sqrt(K*K+ot*ot);u.set(0,gt)}function Xt(R){i.enableZoom&&Ot(R),i.enablePan&&Vt(R)}function Q(R){i.enableZoom&&Ot(R),i.enableRotate&&kt(R)}function fe(R){if(P.length==1)f.set(R.pageX,R.pageY);else{let K=xt(R),ot=.5*(R.pageX+K.x),gt=.5*(R.pageY+K.y);f.set(ot,gt)}m.subVectors(f,d).multiplyScalar(i.rotateSpeed);let V=i.domElement;B(2*Math.PI*m.x/V.clientHeight),st(2*Math.PI*m.y/V.clientHeight),d.copy(f)}function Et(R){if(P.length===1)_.set(R.pageX,R.pageY);else{let V=xt(R),K=.5*(R.pageX+V.x),ot=.5*(R.pageY+V.y);_.set(K,ot)}p.subVectors(_,g).multiplyScalar(i.panSpeed),Y(p.x,p.y),g.copy(_)}function Ft(R){let V=xt(R),K=R.pageX-V.x,ot=R.pageY-V.y,gt=Math.sqrt(K*K+ot*ot);y.set(0,gt),x.set(0,Math.pow(y.y/u.y,i.zoomSpeed)),I(x.y),u.copy(y);let Dt=(R.pageX+V.x)*.5,_t=(R.pageY+V.y)*.5;tt(Dt,_t)}function Pt(R){i.enableZoom&&Ft(R),i.enablePan&&Et(R)}function oe(R){i.enableZoom&&Ft(R),i.enableRotate&&fe(R)}function Wt(R){i.enabled!==!1&&(P.length===0&&(i.domElement.setPointerCapture(R.pointerId),i.domElement.addEventListener("pointermove",C),i.domElement.addEventListener("pointerup",w)),lt(R),R.pointerType==="touch"?Z(R):b(R))}function C(R){i.enabled!==!1&&(R.pointerType==="touch"?et(R):L(R))}function w(R){dt(R),P.length===0&&(i.domElement.releasePointerCapture(R.pointerId),i.domElement.removeEventListener("pointermove",C),i.domElement.removeEventListener("pointerup",w)),i.dispatchEvent(nh),r=s.NONE}function b(R){let V;switch(R.button){case 0:V=i.mouseButtons.LEFT;break;case 1:V=i.mouseButtons.MIDDLE;break;case 2:V=i.mouseButtons.RIGHT;break;default:V=-1}switch(V){case yn.DOLLY:if(i.enableZoom===!1)return;at(R),r=s.DOLLY;break;case yn.ROTATE:if(R.ctrlKey||R.metaKey||R.shiftKey){if(i.enablePan===!1)return;ut(R),r=s.PAN}else{if(i.enableRotate===!1)return;rt(R),r=s.ROTATE}break;case yn.PAN:if(R.ctrlKey||R.metaKey||R.shiftKey){if(i.enableRotate===!1)return;rt(R),r=s.ROTATE}else{if(i.enablePan===!1)return;ut(R),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&i.dispatchEvent(za)}function L(R){switch(r){case s.ROTATE:if(i.enableRotate===!1)return;k(R);break;case s.DOLLY:if(i.enableZoom===!1)return;ct(R);break;case s.PAN:if(i.enablePan===!1)return;Mt(R);break}}function N(R){i.enabled===!1||i.enableZoom===!1||r!==s.NONE||(R.preventDefault(),i.dispatchEvent(za),At(R),i.dispatchEvent(nh))}function F(R){i.enabled===!1||i.enablePan===!1||Lt(R)}function Z(R){switch($(R),P.length){case 1:switch(i.touches.ONE){case Cn.ROTATE:if(i.enableRotate===!1)return;kt(R),r=s.TOUCH_ROTATE;break;case Cn.PAN:if(i.enablePan===!1)return;Vt(R),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(i.touches.TWO){case Cn.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;Xt(R),r=s.TOUCH_DOLLY_PAN;break;case Cn.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;Q(R),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&i.dispatchEvent(za)}function et(R){switch($(R),r){case s.TOUCH_ROTATE:if(i.enableRotate===!1)return;fe(R),i.update();break;case s.TOUCH_PAN:if(i.enablePan===!1)return;Et(R),i.update();break;case s.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;Pt(R),i.update();break;case s.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;oe(R),i.update();break;default:r=s.NONE}}function q(R){i.enabled!==!1&&R.preventDefault()}function lt(R){P.push(R.pointerId)}function dt(R){delete X[R.pointerId];for(let V=0;V<P.length;V++)if(P[V]==R.pointerId){P.splice(V,1);return}}function $(R){let V=X[R.pointerId];V===void 0&&(V=new Ht,X[R.pointerId]=V),V.set(R.pageX,R.pageY)}function xt(R){let V=R.pointerId===P[0]?P[1]:P[0];return X[V]}i.domElement.addEventListener("contextmenu",q),i.domElement.addEventListener("pointerdown",Wt),i.domElement.addEventListener("pointercancel",w),i.domElement.addEventListener("wheel",N,{passive:!1}),this.update()}};var _e={uT:{value:0},uN:{value:0},uGrow:{value:0},uFold:{value:0},uFocus:{value:new z(0,0,60)},uRect:{value:new we(-640,-570,500,500)},uCut:{value:new we(0,0,-1,0)}},sh=`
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
`,rh=`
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
`,H0=`
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
 q=instanceMatrix*q; vId=fract(aId+iPh*.731);
#endif
 vW=(modelMatrix*q).xyz;}
`,V0=`
varying float vId; varying vec3 vW; uniform float uN,uT; uniform vec4 uRect,uCut;
#ifdef WIN
 varying vec4 vWn;
#endif
float h1(float n){return fract(sin(n*91.345)*47453.545);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.545);}
float hl(float x){float w=fwidth(x);float f=abs(fract(x)-.5);return (1.-smoothstep(.10,.10+w*1.4+.02,f))*(1.-smoothstep(.35,.7,w));}
float bx(vec2 p,vec2 a,vec2 b,vec2 w){vec2 q=smoothstep(a-w,a+w,p)*(1.-smoothstep(b-w,b+w,p));return q.x*q.y;}
vec3 glow=vec3(0.);
`,G0=`
#include <color_fragment>
#ifdef CLIPR
 if(vW.x<uRect.x||vW.x>uRect.z||vW.z<uRect.y||vW.z>uRect.w) discard;
#endif
#ifdef WIN
 if(uCut.w>.01){ vec3 vp=-vViewPosition; float tt=dot(vp,uCut.xyz)/dot(uCut.xyz,uCut.xyz); // open a hole in whatever hides the thing being followed
  if(tt<.94&&length(vp-uCut.xyz*tt)<uCut.w*(.35+.65*tt)&&vW.y>.4) discard; }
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
`,W0=`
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
`;function Si(n={}){let t=new Wr({vertexColors:!0,side:n.double?Qe:En});return t.defines=Object.assign(t.defines||{},n.defs||{}),t.onBeforeCompile=e=>{Object.assign(e.uniforms,_e),e.vertexShader=sh+e.vertexShader.replace("#include <begin_vertex>",rh).replace("#include <color_vertex>",`#include <color_vertex>
#ifdef INST
 vColor*=mix(vec3(1.),iCol,aTint);
#endif`).replace("#include <project_vertex>",`#include <project_vertex>
`+H0),e.fragmentShader=V0+e.fragmentShader.replace("#include <color_fragment>",G0).replace("#include <opaque_fragment>",W0)},t.customProgramCacheKey=()=>"ink"+JSON.stringify(n.defs||{}),t}function Ba(n={}){let t=new Os({depthPacking:Ia});return t.defines=Object.assign(t.defines||{},n.defs||{}),t.onBeforeCompile=e=>{Object.assign(e.uniforms,_e),e.vertexShader=sh+e.vertexShader.replace("#include <begin_vertex>",rh)},t.customProgramCacheKey=()=>"dep"+JSON.stringify(n.defs||{}),t}var us={blending:Hs,blendEquation:kn,blendSrc:mi,blendDst:gi,blendSrcAlpha:Vs,blendDstAlpha:cs,transparent:!0,depthWrite:!1},oh={...us,blendDst:cs},Qr=class{constructor(t,e){this.r=t,this.samples=e?2:4,this.rt=new _n(4,4,{samples:this.samples,minFilter:Fe,magFilter:Fe,depthTexture:new rs(4,4,wn)});let i=128,s=new Uint8Array(i*i*4),r=7,a=()=>(r=r*16807%2147483647)/2147483647;for(let c=0;c<s.length;c++)s[c]=a()*256;let o=this.nt=new Hr(s,i,i);o.wrapS=o.wrapT=Cs,o.magFilter=o.minFilter=Fe,o.needsUpdate=!0,this.m=new Be({uniforms:{tC:{value:this.rt.texture},tD:{value:this.rt.depthTexture},tN:{value:o},uR:{value:new Ht(1,1)},uNF:{value:new Ht(1,100)},uP:{value:1},uN:_e.uN,uZ:{value:100}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
varying vec2 v; uniform sampler2D tC,tD,tN; uniform vec2 uR,uNF; uniform float uP,uN,uZ;
float lz(vec2 u){float d=texture2D(tD,u).x*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-d*(uNF.y-uNF.x));}
void main(){
 vec2 px=1./uR; vec2 g=gl_FragCoord.xy/uP;
 vec2 wb=(texture2D(tN,g/900.).xy-.5)*2.6+(texture2D(tN,g/260.).zw-.5)*1.1;
 vec2 u=v+wb*px*uP*.75;
 vec4 c=texture2D(tC,u); float z=lz(u);
 float w=.62*uP; vec2 a=vec2(w,w)*px,b=vec2(w,-w)*px;
 vec4 c1=texture2D(tC,u+a),c2=texture2D(tC,u-a),c3=texture2D(tC,u+b),c4=texture2D(tC,u-b);
 float ide=max(abs(c1.a-c2.a),abs(c3.a-c4.a));
 float z1=lz(u+a),z2=lz(u-a),z3=lz(u+b),z4=lz(u-b);
 float dz=max(abs(z1+z2-2.*z),abs(z3+z4-2.*z))/z;
 float far=smoothstep(.75,2.6,z/uZ)*smoothstep(120.,520.,uZ);
 float e1=smoothstep(.012,.07,ide)*mix(.80,.34,smoothstep(120.,900.,z));
 float e2=smoothstep(.012,.05,dz)*mix(.95,.55,smoothstep(150.,1000.,z));
 float e=clamp(max(e1,e2),0.,1.);
 float pen=.72+.5*texture2D(tN,g/340.+.3).x; e=clamp(e*pen,0.,1.);
 vec3 col=c.rgb;
 vec3 ink=mix(vec3(.17,.16,.27),vec3(.66,.74,1.),uN);
 col=mix(col,ink,e*mix(.92,.42,uN));
 float gr=texture2D(tN,g/128.).x*.5+texture2D(tN,g/61.+.5).y*.3+texture2D(tN,g/300.).z*.2;
 col*=mix(.955+.09*gr,.93+.14*gr,uN);
 float vg=smoothstep(1.25,.35,length((v-.5)*vec2(1.25,1.1))); col*=mix(mix(.90,.72,uN),1.,vg);
 gl_FragColor=vec4(col,1.);
}`,depthTest:!1,depthWrite:!1}),this.s=new os,this.s.add(new xe(new An(2,2),this.m)),this.c=new ss}size(t,e,i){this.rt.setSize(t,e),this.m.uniforms.uR.value.set(t,e),this.m.uniforms.uP.value=i}render(t,e,i){this.m.uniforms.uNF.value.set(e.near,e.far),this.m.uniforms.uZ.value=i,this.r.setRenderTarget(this.rt),this.r.render(t,e),this.r.setRenderTarget(null),this.r.render(this.s,this.c)}};var qs=new Set,ka=[],Ha=!1,uh=0,Ya=0;function Za(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length;qs.size&&qs.clear(),uh=Ya=0;let r=fh(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o=0,c=0,l=0;if(i&&(r=J0(n,t,r,e)),n.length>80*e){o=n[0],c=n[1];let h=o,d=c;for(let f=e;f<s;f+=e){let m=n[f],g=n[f+1];m<o&&(o=m),g<c&&(c=g),m>h&&(h=m),g>d&&(d=g)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}for(ah(r,a,o,c,l);ka.length;)ah(ka.pop(),a,o,c,l);return a}function fh(n,t,e,i,s){let r=null,a=lg(n,t,e,i);if(uh+=s?Math.abs(a):-Math.abs(a),s===a>0)for(let o=t;o<e;o+=i)r=hh(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=hh(o/i|0,n[o],n[o+1],r);return r&&Ys(r,r.next)&&($s(r),r=r.next),r}function Ei(n,t=n){let e=t===n,i=n,s;do s=!1,i!==i.next&&(qs.size===0||!qs.has(i))&&(Ys(i,i.next)||ve(i.prev,i,i.next)===0)?((e||i===t)&&(t=i.prev),Ha=!0,$s(i),i=i.prev,s=!0):(e||i!==t)&&(i=i.next,s=!e);while(s||i!==t);return t}function ah(n,t,e,i,s){s&&ig(n,e,i,s);let r=n,a=!1,o=s?X0(n):!1,c=0;for(;n.prev!==n.next;){let l=n.prev,h=n.next,d=ve(l,n,h);if(d<0&&(o||(s?Y0(n,e,i,s):q0(n)))){t.push(l.i,n.i,h.i),c-=d,$s(n),n=h,r=h;continue}if(o=!1,n=h,n===r){if(Ha=!1,n=Ei(n),Ha){r=n;continue}if(!a){n=Z0(n,t),r=n,a=!0;continue}$0(n);break}}Ya+=c}function X0(n){let t=n;do{if(ve(t.prev,t,t.next)>=0)return!1;t=t.next}while(t!==n);return!0}function q0(n){let t=n.prev,e=n,i=n.next,s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=Math.min(s,r,a),d=Math.min(o,c,l),f=Math.max(s,r,a),m=Math.max(o,c,l),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=m&&!(s===g.x&&o===g.y)&&io(s,o,r,c,a,l,g.x,g.y)&&ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Y0(n,t,e,i){let s=n.prev,r=n,a=n.next,o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,f=a.y,m=Math.min(o,c,l),g=Math.min(h,d,f),_=Math.max(o,c,l),p=Math.max(h,d,f),u=Xa(m,g,t,e,i),y=Xa(_,p,t,e,i),x=n.prevZ;for(;x&&x.z>=u;){if(x.x>=m&&x.x<=_&&x.y>=g&&x.y<=p&&x!==a&&!(o===x.x&&h===x.y)&&io(o,h,c,d,l,f,x.x,x.y)&&ve(x.prev,x,x.next)>=0)return!1;x=x.prevZ}let v=n.nextZ;for(;v&&v.z<=y;){if(v.x>=m&&v.x<=_&&v.y>=g&&v.y<=p&&v!==a&&!(o===v.x&&h===v.y)&&io(o,h,c,d,l,f,v.x,v.y)&&ve(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Z0(n,t){let e=n,i=!1;do{let s=e.prev,r=e.next.next;mh(s,e,e.next,r,!1)&&Zs(s,r)&&Zs(r,s)&&(t.push(s.i,e.i,r.i),Ya+=Math.abs(ve(s,e,r)),$s(e),$s(e.next),e=n=r,i=!0),e=e.next}while(e!==n);return i?Ei(e):e}function $0(n){let t=n;do{let e=t.next.next;for(;e!==t.prev;){if(t.i!==e.i&&og(t,e)){let i=gh(t,e);t=Ei(t,t.next),i=Ei(i,i.next),ka.push(i,t);return}e=e.next}t=t.next}while(t!==n)}var Va=!1;function J0(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,l=fh(n,o,c,i,!1);l===l.next&&qs.add(l),s.push(rg(l))}s.sort(K0),Q0(n.length/i,t.length),ph(e,e),Va=!0;for(let r=0;r<s.length;r++)e=j0(s[r],e);return Va=!1,Ei(e)}function K0(n,t){return n.x-t.x||n.y-t.y||(n.next.y-n.y)/(n.next.x-n.x)-(t.next.y-t.y)/(t.next.x-t.x)}function j0(n,t){let e=eg(n,t);if(!e)return t;let i=gh(e,n),s=i.next;ph(e,s.next),Ei(i.prev,i);let r=e.prev;return ve(r,e,n)===0&&(r.x-e.x)*(n.x-e.x)+(r.y-e.y)*(n.y-e.y)<0?e:Ei(e,e.next)}var dh=16,be=new Float64Array(0),no=0,Ga=[],Wa=[];function Q0(n,t){let e=Math.ceil((n+2*t)/dh)+t+2;be.length<e*4&&(be=new Float64Array(e*4)),no=0}function ph(n,t){let e=n;do{let i=no++;Ga[i]=e;let s=e.x,r=e.y,a=e.x,o=e.y,c=0;do{let h=e.next;e.z=i,h.x<s&&(s=h.x),h.x>a&&(a=h.x),h.y<r&&(r=h.y),h.y>o&&(o=h.y),e=h}while(++c<dh&&e!==t);Wa[i]=e;let l=i*4;be[l]=s,be[l+1]=r,be[l+2]=a,be[l+3]=o}while(e!==t)}function tg(n,t){let e=n.z*4;t.x<be[e]&&(be[e]=t.x),t.y<be[e+1]&&(be[e+1]=t.y),t.x>be[e+2]&&(be[e+2]=t.x),t.y>be[e+3]&&(be[e+3]=t.y)}function ch(n){let t=Wa[n];for(;t.prev.next!==t;)t=t.next;return Wa[n]=t,t}function lh(n){let t=Ga[n];for(;t.prev.next!==t;)t=t.next;return Ga[n]=t,t}function eg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Ys(n,e))return e;for(let f=0,m=0;f<no;f++,m+=4){if(s<be[m+1]||s>be[m+3]||be[m]>i||be[m+2]<=r)continue;let g=ch(f);e=lh(f);do{if(Ys(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let _=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(_<=i&&_>r&&(r=_,a=e.x<e.next.x?e:e.next,_===i))return a}e=e.next}while(e!==g)}if(!a)return null;let o=a.x,c=a.y,l=Math.min(s,c),h=Math.max(s,c),d=1/0;for(let f=0,m=0;f<no;f++,m+=4){if(be[m+2]<o||be[m]>i||be[m+3]<l||be[m+1]>h)continue;let g=ch(f);e=lh(f);do{if(i>=e.x&&e.x>=o&&i!==e.x&&io(s<c?i:r,s,o,c,s<c?r:i,s,e.x,e.y)){let _=Math.abs(s-e.y)/(i-e.x);(Zs(e,n)||e.y===s&&e.next.y===s&&e.next.x>i)&&(_<d||_===d&&(e.x>a.x||e.x===a.x&&ng(a,e)))&&(a=e,d=_)}e=e.next}while(e!==g)}return a}function ng(n,t){return ve(n.prev,n,t.prev)<0&&ve(t.next,n,n.next)<0}var nn=[],fs=[],wi=new Uint32Array(0),Ws=new Uint32Array(0),Xs=new Uint32Array(256);function ig(n,t,e,i){let s=n,r=0;do s.z=Xa(s.x,s.y,t,e,i),nn[r++]=s,s=s.next;while(s!==n);sg(r);let a=null;for(let o=0;o<r;o++){let c=nn[o];c.prevZ=a,a&&(a.nextZ=c),a=c}a.nextZ=null,nn.fill(null,0,r),fs.fill(null,0,r)}function sg(n){if(n<=32){for(let t=1;t<n;t++){let e=nn[t],i=e.z,s=t-1;for(;s>=0&&nn[s].z>i;)nn[s+1]=nn[s],s--;nn[s+1]=e}return}wi.length<n&&(wi=new Uint32Array(n),Ws=new Uint32Array(n),fs=new Array(n));for(let t=0;t<n;t++)wi[t]=nn[t].z;to(n,nn,wi,fs,Ws,0),to(n,fs,Ws,nn,wi,8),to(n,nn,wi,fs,Ws,16),to(n,fs,Ws,nn,wi,24)}function to(n,t,e,i,s,r){Xs.fill(0);for(let o=0;o<n;o++)Xs[e[o]>>>r&255]++;let a=0;for(let o=0;o<256;o++){let c=Xs[o];Xs[o]=a,a+=c}for(let o=0;o<n;o++){let c=e[o],l=Xs[c>>>r&255]++;i[l]=t[o],s[l]=c}}function Xa(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function rg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function io(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function og(n,t){let e=Ys(n,t)&&ve(n.prev,n,n.next)>0&&ve(t.prev,t,t.next)>0;return n.next.i!==t.i&&(e||Zs(n,t)&&Zs(t,n)&&(ve(n.prev,n,t.prev)!==0||ve(n,t.prev,t)!==0))&&!ag(n,t)&&(e||cg(n,t))}function ve(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ys(n,t){return n.x===t.x&&n.y===t.y}function mh(n,t,e,i,s=!0){let r=ve(n,t,e),a=ve(n,t,i),o=ve(e,i,n),c=ve(e,i,t);return(r>0&&a<0||r<0&&a>0)&&(o>0&&c<0||o<0&&c>0)?!0:s?!!(r===0&&eo(n,e,t)||a===0&&eo(n,i,t)||o===0&&eo(e,n,i)||c===0&&eo(e,t,i)):!1}function eo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ag(n,t){let e=Math.min(n.x,t.x),i=Math.max(n.x,t.x),s=Math.min(n.y,t.y),r=Math.max(n.y,t.y),a=n;do{let o=a.next;if(a.x>i&&o.x>i||a.x<e&&o.x<e||a.y>r&&o.y>r||a.y<s&&o.y<s){a=o;continue}if(a.i!==n.i&&o.i!==n.i&&a.i!==t.i&&o.i!==t.i&&mh(a,o,n,t))return!0;a=o}while(a!==n);return!1}function Zs(n,t){return ve(n.prev,n,n.next)<0?ve(n,t,n.next)>=0&&ve(n,n.prev,t)>=0:ve(n,t,n.prev)<0||ve(n,n.next,t)<0}function cg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do{let a=e.next;e.y>r!=a.y>r&&s<(a.x-e.x)*(r-e.y)/(a.y-e.y)+e.x&&(i=!i),e=a}while(e!==n);return i}function gh(n,t){let e=qa(n.i,n.x,n.y),i=qa(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function hh(n,t,e,i){let s=qa(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function $s(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ),Va&&tg(n.prev,n.next)}function qa(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function lg(n,t,e,i){let s=n[t+1],r=0;for(let a=t,o=e-i;a<e;a+=i)r+=(n[o]-n[a])*(n[a+1]-s+(n[o+1]-s)),o=a;return r}var so=new qt,$a={},ds=n=>Array.isArray(n)?n:$a[n]?$a[n]:(so.set(n),$a[n]=[so.r,so.g,so.b]),Ja=1,Gn=()=>(Ja=(Ja*.61803398875+.137)%1,.04+Ja*.92),ce=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[],this.w=[],this.ct=[],this.x=[],this.t=[],this.sw=[],this.ctr=[9999,0],this.tint=0,this.swing=0,this.M=null}at(t,e){return this.ctr=[t,e],this}xf(t=0,e=0,i=0,s=0){return this.M=[t,e,i,Math.cos(s),Math.sin(s)],this}v(t,e,i,s,r,a,o,c,l){let h=this.M;if(h){let d=t*h[3]+i*h[4],f=-t*h[4]+i*h[3];t=d+h[0],e+=h[1],i=f+h[2];let m=s*h[3]+a*h[4],g=-s*h[4]+a*h[3];s=m,a=g}return this.p.push(t,e,i),this.n.push(s,r,a),this.c.push(o[0],o[1],o[2]),this.i.push(c),this.ct.push(this.ctr[0],this.ctr[1]),this.t.push(this.tint),this.sw.push(this.swing),l?this.w.push(l[0],l[1],l[2],l[3]):this.w.push(0,0,0,0),this.p.length/3-1}quad(t,e,i,s,r,a={}){let o=e[0]-t[0],c=e[1]-t[1],l=e[2]-t[2],h=s[0]-t[0],d=s[1]-t[1],f=s[2]-t[2],m=c*f-l*d,g=l*h-o*f,_=o*d-c*h,p=Math.hypot(m,g,_)||1;m/=p,g/=p,_/=p,a.n&&([m,g,_]=a.n),r=ds(r);let u=a.id??Gn(),y=a.w||[],x=this.v(...t,m,g,_,r,u,y[0]),v=this.v(...e,m,g,_,r,u,y[1]),T=this.v(...i,m,g,_,r,u,y[2]),A=this.v(...s,m,g,_,r,u,y[3]);return this.x.push(x,v,T,x,T,A),this}tri(t,e,i,s,r={}){let a=e[0]-t[0],o=e[1]-t[1],c=e[2]-t[2],l=i[0]-t[0],h=i[1]-t[1],d=i[2]-t[2],f=o*d-c*h,m=c*l-a*d,g=a*h-o*l,_=Math.hypot(f,m,g)||1;s=ds(s);let p=r.id??Gn(),u=[f/_,m/_,g/_];return this.x.push(this.v(...t,...u,s,p),this.v(...e,...u,s,p),this.v(...i,...u,s,p)),this}box(t,e,i,s,r,a,o,c={}){let l=c.r||0,h=Math.cos(l),d=Math.sin(l),f=s/2,m=a/2,g=e,_=e+r,p=f*(c.tx??1),u=m*(c.tz??1),y=c.sh||0,x=(X,M,E)=>[t+X*h+E*d,M,i-X*d+E*h],v=c.top||o,T=c.win||0,A=Math.round(c.seed??Math.random()*90),P=X=>T?[[0,0,A,T],[X,0,A,T],[X,r,A,T],[0,r,A,T]]:null;return this.quad(x(-f,g,m),x(f,g,m),x(p+y,_,u),x(-p+y,_,u),o,{w:P(s)}),this.quad(x(f,g,-m),x(-f,g,-m),x(-p+y,_,-u),x(p+y,_,-u),o,{w:P(s)}),this.quad(x(f,g,m),x(f,g,-m),x(p+y,_,-u),x(p+y,_,u),c.front||o,{w:P(a)}),this.quad(x(-f,g,-m),x(-f,g,m),x(-p+y,_,u),x(-p+y,_,-u),c.back||o,{w:P(a)}),this.quad(x(-p+y,_,u),x(p+y,_,u),x(p+y,_,-u),x(-p+y,_,-u),v),c.bot&&this.quad(x(-f,g,-m),x(f,g,-m),x(f,g,m),x(-f,g,m),o),this}prism(t,e,i,s,r={}){let a=0,o=t.length;for(let d=0;d<o;d++){let[f,m]=t[(d+o-1)%o],[g,_]=t[d];a+=f*_-g*m}a>0&&(t=t.slice().reverse());let c=r.win||0,l=Math.round(r.seed??Math.random()*90),h=0;for(let d=0;d<o;d++){let[f,m]=t[d],[g,_]=t[(d+1)%o],p=Math.hypot(g-f,_-m);if(p<.05)continue;let u=typeof s=="function"?s(d):s;this.quad([f,e,m],[g,e,_],[g,i,_],[f,i,m],u,{w:c?[[h,e,l,c],[h+p,e,l,c],[h+p,i,l,c],[h,i,l,c]]:null}),h+=Math.ceil(p/3)*3}return r.top!==null&&this.flat(t,i,r.top||s,r.topW),this}court(t,e,i,s,r={}){let a=Ai(t),o=t.map(([f,m])=>[a[0]+(f-a[0])*e,a[1]+(m-a[1])*e]),c=t.length,l=0;for(let f=0;f<c;f++){let[m,g]=t[(f+c-1)%c],[_,p]=t[f];l+=m*p-_*g}this.prism(t,0,i,s,{...r,top:null});let h=Gn(),d=Gn();this.flat(o,.3,"#b9d29a");for(let f=0;f<c;f++){let m=(f+1)%c,g=t[f],_=t[m],p=o[f],u=o[m],y=Math.hypot(u[0]-p[0],u[1]-p[1]),x=[[g[0],i,g[1]],[_[0],i,_[1]],[u[0],i,u[1]],[p[0],i,p[1]]],v=[[u[0],0,u[1]],[p[0],0,p[1]],[p[0],i,p[1]],[u[0],i,u[1]]],T=[[0,0,44,1],[y,0,44,1],[y,i,44,1],[0,i,44,1]];l>0?(this.quad(x[1],x[0],x[3],x[2],r.top,{id:h}),this.quad(v[1],v[0],v[3],v[2],s,{w:T,id:d})):(this.quad(...x,r.top,{id:h}),this.quad(...v,s,{w:T,id:d}))}return this}flat(t,e,i,s,r){let a=t.flat(),o=Za(a);i=ds(i),r=r??Gn();let c=this.p.length/3;for(let[l,h]of t)this.v(l,typeof e=="function"?e(l,h):e,h,0,1,0,i,r,s);for(let l=0;l<o.length;l+=3){let[h,d,f]=[o[l],o[l+1],o[l+2]],[m,g]=t[h],[_,p]=t[d],[u,y]=t[f];(_-m)*(y-g)-(p-g)*(u-m)<0?this.x.push(c+h,c+d,c+f):this.x.push(c+h,c+f,c+d)}return this}cyl(t,e,i,s,r,a,o,c,l={}){c=ds(c);let h=Gn(),d=l.axis,f=(_,p,u)=>{let y=Math.cos(_)*p,x=Math.sin(_)*p;return d==="z"?[t+y,e+x,i+u]:d==="x"?[t+u,e+y,i+x]:[t+y,e+u,i+x]},m=_=>{let p=Math.cos(_),u=Math.sin(_);return d==="z"?[p,u,0]:d==="x"?[0,p,u]:[p,0,u]},g=this.p.length/3;for(let _=0;_<=o;_++){let p=_/o*Math.PI*2;this.v(...f(p,s,0),...m(p),c,h),this.v(...f(p,r,a),...m(p),c,h)}for(let _=0;_<o;_++){let p=g+_*2;d?this.x.push(p,p+2,p+1,p+1,p+2,p+3):this.x.push(p,p+1,p+2,p+1,p+3,p+2)}if(l.cap!==!1){let _=ds(l.capCol||c),p=Gn();for(let[u,y,x]of d?[[0,s,-1],[a,r,1]]:[[a,r,1]]){if(y<.01)continue;let v=d==="z"?[0,0,x]:d==="x"?[x,0,0]:[0,1,0],T=this.v(...f(0,0,u),...v,_,p);for(let A=0;A<=o;A++)this.v(...f(A/o*Math.PI*2,y,u),...v,_,p);for(let A=1;A<=o;A++)(d==="z"||d==="x"?x>0:!1)?this.x.push(T,T+A,T+A+1):this.x.push(T,T+A+1,T+A)}}return this}blob(t,e,i,s,r,a,o,c=1,l=1){o=ds(o);let h=new Gr(1,l),d=h.attributes.position,f=Gn(),m=this.p.length/3;for(let g=0;g<d.count;g++){let _=d.getX(g),p=d.getY(g),u=d.getZ(g),y=c===0?1:1+.13*Math.sin(_*5+c)*Math.cos(u*4+c*2)+.08*Math.sin(p*7+c);this.v(t+_*s*y,e+p*r*y,i+u*a*y,_,p,u,o,f),this.x.push(m+g)}return this}ribbon(t,e,i,s,r,a){let o=Ye(t,e/2,a),c=Ye(t,-e/2,a);r=r??Gn();for(let l=0;l<t.length-1;l++)this.quad([o[l][0],i,o[l][1]],[c[l][0],i,c[l][1]],[c[l+1][0],i,c[l+1][1]],[o[l+1][0],i,o[l+1][1]],s,{n:[0,1,0],id:r});return this}disc(t,e,i,s,r,a,o){let c=[];for(let l=0;l<r;l++)c.push([t+Math.cos(l/r*6.2832)*s,i+Math.sin(l/r*6.2832)*s]);return this.flat(c,e,a,null,o)}build(t){let e=new qe,i=(s,r,a,o=Float32Array)=>e.setAttribute(s,new Te(new o(r),a));return i("position",this.p,3),i("normal",this.n,3),i("color",this.c,3),i("aId",this.i,1),t?(i("aTint",this.t,1),i("aSw",this.sw,1)):(i("aW",this.w,4),i("aC",this.ct,2)),e.setIndex(this.p.length/3>65535?new Te(new Uint32Array(this.x),1):new Te(new Uint16Array(this.x),1)),e}};function Ye(n,t,e){let i=n.length,s=[];for(let r=0;r<i;r++){let a=n[r?r-1:e?i-2:0],o=n[r],c=n[r<i-1?r+1:e?1:i-1],l=o[0]-a[0],h=o[1]-a[1],d=c[0]-o[0],f=c[1]-o[1],m=Math.hypot(l,h),g=Math.hypot(d,f);m<1e-6?(l=d/g,h=f/g):(l/=m,h/=m),g<1e-6?(d=l,f=h):(d/=g,f/=g);let _=l+d,p=h+f,u=Math.hypot(_,p)||1;_/=u,p/=u;let y=Math.min(1.8,1/Math.max(.3,_*l+p*h));s.push([o[0]+p*t*y,o[1]-_*t*y])}return s}var Ti=n=>{let t=[],e=0,i=0;for(let s=0;s<n.length;s+=2)e+=n[s],i+=n[s+1],t.push([e/2,i/2]);return t},Ai=n=>{let t=0,e=0,i=0;for(let s=0;s<n.length;s++){let[r,a]=n[(s+n.length-1)%n.length],[o,c]=n[s],l=r*c-o*a;t+=l,e+=(r+o)*l,i+=(a+c)*l}return Math.abs(t)<1e-6?n[0]:[e/(3*t),i/(3*t),Math.abs(t/2)]},xh=n=>()=>(n=Math.imul(n^n>>>15,1|n),n^=n+Math.imul(n^n>>>7,61|n),((n^n>>>14)>>>0)/4294967296);var hg="#2b2a33",ps="#9fb6c4",se="#ffffff",sn=(n,t,e,i,s=.22)=>{n.tint=0,n.cyl(t,i,e-s/2,i,i,s,9,hg,{axis:"z",capCol:"#8d8c94"})};function Js(n,t,e,i,s,r,a){n.tint=1,n.box(0,i,0,t,s,e,r||se,a),n.tint=0}var ms=(n,t,e,i,s,r={})=>{let a=n.tint;n.tint=r.tint?1:0,n.box(t,e,i,.28,.55,.42,s),n.tint=0,n.blob(t+.02,e+.72,i,.15,.17,.14,"#8a5a3c",1,0),n.blob(t-.02,e+.8,i,.155,.12,.15,"#26202a",2,0),r.legs!==!1&&n.box(t+.25,e-.05,i,.5,.16,.36,r.pant||"#5b6377"),n.tint=a},Ze={car(){let n=new ce;Js(n,4.2,1.72,.32,.62,se,{tx:.98,tz:.95}),n.tint=0,n.box(-.25,.94,0,2.5,.56,1.6,ps,{tx:.68,tz:.84}),n.tint=1,n.box(-.27,1.49,0,1.66,.06,1.33,se),n.tint=0,n.box(2.08,.62,0,.06,.14,1.4,"#fff2c4"),n.box(-2.08,.62,0,.06,.14,1.4,"#d2473f"),n.box(2.06,.36,0,.1,.16,1.6,"#55545e"),n.box(-2.06,.36,0,.1,.16,1.6,"#55545e");for(let t of[1.35,-1.3])for(let e of[.78,-.78])sn(n,t,e,.32);return n},micro(){let n=new ce;Js(n,4.6,1.75,.36,.75,se),n.tint=0,n.box(-.12,1.11,0,4.2,.62,1.66,ps,{tx:.9,tz:.9}),n.tint=1,n.box(-.15,1.72,0,3.75,.1,1.5,se);for(let t of[-1.1,.3])n.box(t,1.11,0,.1,.62,1.68,se,{tz:.92});n.tint=0,n.box(2.29,.62,0,.05,.16,1.4,"#fff2c4"),n.box(-2.29,.7,0,.05,.3,1.5,"#d2473f");for(let t of[1.45,-1.4])for(let e of[.8,-.8])sn(n,t,e,.33);return n},cng(){let n=new ce;n.tint=1,n.box(-.35,.3,0,1.9,.62,1.32,se),n.box(.95,.3,0,.75,.8,.95,se,{tx:.55,tz:.7}),n.box(-.3,1.62,0,2.05,.1,1.3,se,{tx:.94,tz:.9}),n.box(-1.24,.9,0,.1,.75,1.3,se),n.tint=0,n.box(.68,1,0,.06,.62,1.15,ps);for(let t of[.63,-.63]){for(let e=0;e<5;e++)n.box(-1+e*.38,.92,t,.05,.72,.04,"#2f5e41");n.box(-.25,1.24,t,1.7,.05,.04,"#2f5e41")}return ms(n,.28,.75,0,"#7a8fb0"),n.box(1.3,.72,0,.06,.16,.3,"#fff2c4"),n.box(-1.32,.48,0,.05,.14,1.1,"#d2473f"),sn(n,1.12,0,.24,.16),sn(n,-.95,.6,.26),sn(n,-.95,-.6,.26),n},rick(){let n=new ce,t="#4a4754";n.cyl(1.35,.42,-.03,.42,.42,.06,14,"#5c5966",{axis:"z",capCol:"#cfc9b8"});for(let i of[.56,-.62])n.cyl(-.6,.42,i,.42,.42,.06,14,"#5c5966",{axis:"z",capCol:"#cfc9b8"});n.box(.35,.55,0,2,.06,.06,t),n.box(1.3,.5,0,.08,.72,.06,t),n.box(1.22,1.18,0,.06,.05,.55,t),n.box(.62,.85,0,.3,.08,.2,"#26202a"),n.box(-.62,.5,0,.85,.2,1.02,"#c33b4c",{front:"#e9b23c"}),n.box(-.68,.7,0,.55,.22,.95,"#3f7fae"),n.box(-.98,.7,0,.1,.7,.95,"#e25d8a"),n.tint=1;let e=[[-1.12,.95],[-1.2,1.5],[-1.02,1.92],[-.6,2.08],[-.12,1.98]];for(let i=0;i<4;i++){let[s,r]=e[i],[a,o]=e[i+1];n.quad([s,r,-.54],[s,r,.54],[a,o,.54],[a,o,-.54],i%2?"#ffffff":"#ffd9a8"),n.quad([s,r,.54],[s,r,-.54],[a,o,-.54],[a,o,.54],"#f3e6d8");for(let c of[.54,-.54]){let l=[[s,r,c],[-.62,.95,c],[a,o,c]];c>0?n.tri(l[0],l[1],l[2],"#ffe7c9"):n.tri(l[0],l[2],l[1],"#ffe7c9"),c>0?n.tri(l[0],l[2],l[1],"#ffe7c9"):n.tri(l[0],l[1],l[2],"#ffe7c9")}}return n.tint=0,n.box(-1.06,.5,0,.04,.42,.9,"#f2c54b"),ms(n,-.62,.92,.22,"#d8607e",{pant:"#7d4a78"}),ms(n,-.62,.92,-.22,"#5f9a86"),n.box(.66,.95,0,.3,.6,.38,"#e8e2d2",{sh:.16}),n.blob(.9,1.72,0,.15,.17,.14,"#7a4c31",1,0),n.blob(.88,1.8,0,.155,.11,.15,"#26202a",2,0),n.box(1.02,1.32,0,.5,.08,.4,"#7a4c31"),n.box(.68,.4,.1,.14,.55,.12,"#3f6f9c"),n.box(.8,.32,-.1,.14,.62,.12,"#3f6f9c"),n},auto(){let n=new ce;n.tint=1,n.box(-.3,.34,0,2,.3,1.1,se),n.box(1,.34,0,.5,.95,.8,se,{tx:.5}),n.box(-.3,1.72,0,2.3,.08,1.15,se),n.tint=0;for(let[t,e]of[[.75,.5],[.75,-.5],[-1.3,.5],[-1.3,-.5]])n.box(t,.6,e,.05,1.14,.05,"#6b6876");return ms(n,.4,.72,0,"#8d9cc0"),ms(n,-.55,.72,.25,"#c96f4a"),ms(n,-.55,.72,-.25,"#87a95f"),n.box(-1,.64,0,.14,.7,1.05,"#b3364c"),sn(n,1.15,0,.26,.12),sn(n,-.95,.5,.28,.14),sn(n,-.95,-.5,.28,.14),n},bus(){let n=new ce;Js(n,9.6,2.42,.5,.95,se),n.tint=0,n.box(0,1.45,0,9.5,.92,2.36,ps),n.tint=1,n.box(0,2.37,0,9.6,.42,2.42,se);for(let t=-4;t<=4;t++)n.box(t*1.05,1.45,0,.12,.92,2.42,se);n.tint=0,n.box(0,1.02,0,9.62,.2,2.44,"#f4ead0"),n.box(4.72,1.3,0,.2,1.15,2.2,"#8fa9ba"),n.box(4.8,.72,0,.08,.22,2,"#fff2c4"),n.box(-4.8,.8,0,.06,.3,2.1,"#d2473f"),n.box(2.9,.5,-1.22,.95,1.86,.06,"#4c4a58"),n.box(-1,2.79,0,3,.22,1.6,"#d9d2c2"),n.box(4.7,.42,0,.3,.24,2.4,"#55545e");for(let t of[3.1,-2.9])for(let e of[1.08,-1.08])sn(n,t,e,.5,.3);return n.box(2.2,1,-1.32,.24,.9,.22,"#3f7fae"),n.blob(2.2,2.05,-1.34,.14,.16,.13,"#7a4c31",1,0),n},truck(){let n=new ce;Js(n,1.7,2.1,.6,1.5,se,{});let t=n.p;for(let e=0;e<t.length;e+=3)t[e]+=2.5;n.tint=0,n.box(3.2,1.35,0,.4,.6,1.8,ps),n.box(-.75,.75,0,4.7,.2,2.2,"#7b5b45"),n.tint=0;for(let e of[1.06,-1.06])n.box(-.75,.95,e,4.7,.85,.1,"#d9a441");n.box(-3.05,.95,0,.1,.85,2.2,"#c2573f"),n.box(1.55,.95,0,.1,1.1,2.2,"#4f8a6d"),n.box(-.8,.95,0,4.3,.62,1.9,"#b79a6d");for(let e of[2.5,-1.9])for(let i of[.95,-.95])sn(n,e,i,.46,.28);return n},moto(){let n=new ce;return sn(n,.62,0,.3,.1),sn(n,-.6,0,.3,.12),n.tint=1,n.box(.12,.5,0,.62,.28,.26,se,{tx:.8}),n.tint=0,n.box(-.42,.62,0,.72,.14,.26,"#26202a"),n.box(.55,.55,0,.08,.5,.08,"#6b6876"),n.box(.5,1,0,.06,.05,.62,"#6b6876"),n.box(-.18,.76,0,.26,.56,.4,"#4a6d8c",{sh:.1}),n.box(.14,.66,0,.44,.16,.34,"#5b6377"),n.box(.18,1.08,0,.46,.08,.5,"#4a6d8c"),n.tint=1,n.blob(-.04,1.5,0,.19,.2,.18,se,1,1),n.tint=0,n.box(-.56,.78,0,.24,.5,.38,"#c96f4a"),n.blob(-.54,1.43,0,.15,.17,.14,"#3b2a2a",1,0),n},amb(){let n=new ce;Js(n,4.9,1.8,.38,.85,se),n.tint=1,n.box(-.2,1.23,0,4.4,.95,1.74,se,{tx:.92,tz:.94}),n.tint=0,n.box(2,1.25,0,.3,.55,1.6,ps),n.box(0,.8,0,4.92,.16,1.82,"#d2473f"),n.box(1,2.18,0,.3,.16,1,"#d2473f");for(let t of[.89,-.89])n.box(-.8,1.35,t,.16,.56,.03,"#2f9e68"),n.box(-.8,1.55,t,.56,.16,.03,"#2f9e68");for(let t of[1.5,-1.5])for(let e of[.82,-.82])sn(n,t,e,.35);return n},person(){let n=new ce;return n.swing=1,n.box(0,0,.1,.16,.82,.15,"#565d75"),n.swing=-1,n.box(0,0,-.1,.16,.82,.15,"#565d75"),n.swing=0,n.tint=1,n.box(0,.74,0,.26,.66,.44,se,{tz:.88}),n.box(0,.8,.27,.13,.56,.1,"#e8e8e8"),n.box(0,.8,-.27,.13,.56,.1,"#e8e8e8"),n.tint=0,n.blob(.02,1.56,0,.14,.17,.135,"#8a5a3c",1,0),n.blob(-.02,1.64,0,.15,.12,.15,"#26202a",2,0),n},woman(){let n=new ce;return n.swing=.5,n.tint=1,n.box(0,0,0,.34,.95,.46,se,{tx:.72,tz:.8}),n.swing=0,n.box(0,.86,0,.26,.54,.42,se,{tz:.85}),n.tint=0,n.blob(.03,1.5,0,.13,.16,.125,"#94623f",1,0),n.tint=1,n.blob(-.04,1.54,0,.17,.19,.17,"#f0f0f0",2,0),n.box(-.12,.95,.1,.1,.6,.22,"#f6f0e6"),n.tint=0,n.box(.02,.7,-.28,.24,.26,.1,"#7d4a3a"),n},student(){let n=new ce;return n.swing=1,n.box(0,0,.08,.14,.66,.13,"#33405f"),n.swing=-1,n.box(0,0,-.08,.14,.66,.13,"#33405f"),n.swing=0,n.box(0,.6,0,.22,.52,.36,"#f7f5ee"),n.tint=1,n.box(-.2,.66,0,.18,.42,.32,se),n.tint=0,n.blob(.02,1.27,0,.13,.155,.125,"#8a5a3c",1,0),n.blob(-.02,1.34,0,.138,.11,.135,"#26202a",2,0),n},dog(){let n=new ce;return n.tint=1,n.box(0,.3,0,.62,.25,.22,se),n.box(.36,.46,0,.22,.22,.18,se),n.tint=0,n.box(.5,.47,0,.12,.1,.1,"#3a3036"),n.tint=1,n.box(.32,.66,.06,.06,.1,.05,"#c9c0b4"),n.box(.32,.66,-.06,.06,.1,.05,"#c9c0b4"),n.box(-.36,.5,0,.07,.28,.06,se,{sh:-.08}),n.swing=.6,n.box(.24,0,.07,.07,.32,.06,se),n.box(-.24,0,-.07,.07,.32,.06,se),n.swing=-.6,n.box(.24,0,-.07,.07,.32,.06,se),n.box(-.24,0,.07,.07,.32,.06,se),n},coach(){let n=new ce;n.box(0,.1,0,19.2,.7,2.5,"#6f7280"),n.box(0,.8,0,19.4,1,2.8,"#e9ebe8"),n.box(0,1.8,0,19.3,.95,2.74,"#5d7686"),n.box(0,2.75,0,19.4,.55,2.8,"#e9ebe8",{tz:.86}),n.box(0,1.55,0,19.44,.18,2.84,"#1f8a55"),n.box(0,.95,0,19.44,.1,2.84,"#d0453c");for(let t of[-7.2,-2.4,2.4,7.2])for(let e of[1.39,-1.39])n.box(t,.85,e,1.5,1.95,.05,"#d5d9d6"),n.box(t,1.7,e,1.1,.95,.07,"#5d7686");return n.box(-4,3.3,0,3,.3,1.7,"#c9ccc9"),n.box(4,3.3,0,3,.3,1.7,"#c9ccc9"),n},nose(){let n=new ce;return n.box(0,.8,0,1.1,2.4,2.7,"#e9ebe8",{sh:-0,tx:.35,tz:.86}),n.box(.2,1.7,0,.9,1,2.3,"#33414d",{tx:.5}),n.box(.46,1,0,.2,.22,2.2,"#fff2c4"),n.box(.2,1.42,0,.85,.18,2.74,"#1f8a55",{tx:.9}),n},tree(){let n=new ce;return n.box(0,0,0,.34,3,.34,"#7b6152",{tx:.7,tz:.7}),n.tint=1,n.blob(0,4.2,0,2.2,1.8,2.1,se,1,1),n.blob(.9,5.3,.5,1.5,1.25,1.5,"#f4fff0",3,1),n.blob(-1,4.9,-.7,1.3,1.1,1.3,"#e9f6e2",5,1),n},palm(){let n=new ce;n.cyl(0,0,0,.2,.13,7,6,"#94816b"),n.tint=1;for(let t=0;t<9;t++){let e=t/9*6.283,i=Math.cos(e),s=Math.sin(e),r=7,a=[i*1.5,r+.55,s*1.5],o=[i*2.9,r-.55,s*2.9],c=.34;for(let l of[1,-1]){let h=[0,r,0],d=[a[0]-s*c*l,a[1],a[2]+i*c*l],f=[a[0]+s*c*l,a[1],a[2]-i*c*l];n.quad(h,d,o,f,se)}}return n},pole(){let n=new ce;return n.box(0,0,0,.22,8.2,.22,"#a7a29a",{tx:.7,tz:.7}),n.box(0,7.2,0,.12,.12,1.7,"#8d877f"),n.box(0,6.4,0,.12,.12,1.2,"#8d877f"),n.box(.15,5,0,.3,.5,.34,"#c9c3b6"),n},lamp(){let n=new ce;return n.cyl(0,0,0,.1,.07,7.4,6,"#77767f"),n.box(.8,7.3,0,1.7,.08,.1,"#77767f"),n.box(1.6,7.18,0,.6,.12,.26,"#ffedb0"),n},tank(){let n=new ce;return n.cyl(0,0,0,.62,.62,1.3,10,"#4a4852",{cap:!1}),n.cyl(0,1.3,0,.62,.2,.3,10,"#5a5863"),n},stall(){let n=new ce;n.box(0,0,0,2.2,.95,1.3,"#8a6a4e"),n.box(0,.95,0,2.3,.06,1.4,"#c39a6b");for(let[t,e]of[[1,.6],[1,-.6],[-1,.6],[-1,-.6]])n.box(t,.95,e,.07,1.35,.07,"#7b5b45");n.tint=1,n.box(0,2.3,0,2.9,.1,2.1,se,{tx:.9}),n.tint=0,n.cyl(.5,1,.2,.17,.15,.3,8,"#c9ccc9");for(let t=0;t<5;t++)n.cyl(-.7+t*.22,1,.4,.05,.06,.14,6,"#e8c08a");return n.box(-.4,1.4,-.55,1.2,.6,.12,"#e2574c"),n.box(0,.42,1.5,2.2,.08,.34,"#a77b52"),n.box(-.9,0,1.5,.08,.42,.3,"#7b5b45"),n.box(.9,0,1.5,.08,.42,.3,"#7b5b45"),n.box(-.35,.5,1.5,.28,.6,.4,"#7a8fb0"),n.blob(-.35,1.28,1.5,.14,.17,.14,"#8a5a3c",1,0),n.box(.45,.5,1.5,.28,.6,.4,"#b7604f"),n.blob(.45,1.28,1.5,.14,.17,.14,"#6f4630",1,0),n},cart(){let n=new ce;return n.box(0,.7,0,1.7,.5,.95,"#e3b23c",{front:"#c33b4c"}),n.box(0,1.2,0,1.6,.42,.85,"#cfe0e6"),n.cyl(-.5,.36,.5,.36,.36,.05,12,"#5c5966",{axis:"z",capCol:"#cfc9b8"}),n.cyl(-.5,.36,-.55,.36,.36,.05,12,"#5c5966",{axis:"z",capCol:"#cfc9b8"}),n.box(.7,0,0,.08,.7,.08,"#7b5b45"),n.box(0,1.2,0,.06,1.2,.06,"#7b5b45"),n.tint=1,n.cyl(0,2.3,0,1.35,.05,.5,8,se),n.tint=0,n.blob(.2,1.7,.1,.35,.2,.3,"#e8c793",4,1),n}},Pn={car:["\u09AA\u09CD\u09B0\u09BE\u0987\u09AD\u09C7\u099F \u0995\u09BE\u09B0","Private car",["\u0997","\u0995","\u0996"],42,4.4,5,1],micro:["\u09AE\u09BE\u0987\u0995\u09CD\u09B0\u09CB\u09AC\u09BE\u09B8","Microbus",["\u099A"],38,4.8,10,1],cng:["\u09B8\u09BF\u098F\u09A8\u099C\u09BF \u0985\u099F\u09CB\u09B0\u09BF\u0995\u09B6\u09BE","CNG auto-rickshaw",["\u09A5"],32,3,3,1.05],rick:["\u09B0\u09BF\u0995\u09B6\u09BE","Rickshaw",null,12,3,2,1.12],auto:["\u09AC\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09BF \u09B0\u09BF\u0995\u09B6\u09BE","Battery rickshaw",null,19,3,5,1.08],bus:["\u09B2\u09CB\u0995\u09BE\u09B2 \u09AC\u09BE\u09B8","Local bus",["\u09AC"],32,10,42,1],truck:["\u099F\u09CD\u09B0\u09BE\u0995","Truck",["\u099F"],28,7,2,1],moto:["\u09AE\u09CB\u099F\u09B0\u09B8\u09BE\u0987\u0995\u09C7\u09B2","Motorcycle",["\u09B2","\u09B9"],46,2,2,1.1],amb:["\u0985\u09CD\u09AF\u09BE\u09AE\u09CD\u09AC\u09C1\u09B2\u09C7\u09A8\u09CD\u09B8","Ambulance",["\u099B"],44,5.2,5,1]};var hn=[{id:"circle",n:1,x:-4,z:-16,r:52,az:28,el:38,d:135,h:24,t:["\u0997\u09CB\u09B2\u099A\u09A4\u09CD\u09AC\u09B0","The Circle"]},{id:"metro",n:2,x:-37,z:-148,r:26,az:58,el:25,d:205,h:27,t:["\u09AE\u09C7\u099F\u09CD\u09B0\u09CB \u09B8\u09CD\u099F\u09C7\u09B6\u09A8","Metro Station"]},{id:"stadium",n:3,x:-513,z:3,r:60,az:40,el:34,d:340,h:34,t:["\u09B6\u09C7\u09B0-\u0987-\u09AC\u09BE\u0982\u09B2\u09BE \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE","Sher-e-Bangla Stadium"]},{id:"benarasi",n:4,x:152,z:-372,r:34,az:12,el:38,d:125,h:18,t:["\u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF \u09AA\u09B2\u09CD\u09B2\u09C0","Benarasi Palli"]},{id:"shah-ali",n:5,x:42,z:28,r:12,az:-52,el:30,d:140,h:38,t:["\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE","Shah Ali Plaza"]},{id:"fire-service",n:6,x:-184,z:-28,r:30,az:26,el:34,d:150,h:25,t:["\u09AB\u09BE\u09AF\u09BC\u09BE\u09B0 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8","Fire Service"]},{id:"furniture",n:7,x:104,z:250,r:24,fx:54,fz:262,az:62,el:30,d:105,h:16,t:["\u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0 \u09AA\u09BE\u09A1\u09BC\u09BE","Furniture Row"]},{id:"abu-taleb",n:8,x:62,z:-323,r:12,az:24,el:36,d:110,h:24,t:["\u09B6\u09B9\u09C0\u09A6 \u0986\u09AC\u09C1 \u09A4\u09BE\u09B2\u09C7\u09AC \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC","Shaheed Abu Taleb High School"]},{id:"bmis",n:9,x:-2,z:272,r:9,az:24,el:40,d:112,h:20,t:["\u09AC\u09CD\u09AF\u09BE\u09AA\u099F\u09BF\u09B8\u09CD\u099F \u09AE\u09BF\u09B6\u09A8 \u09B8\u09CD\u0995\u09C1\u09B2","Baptist Mission School"]},{id:"radda",n:10,x:113,z:-64,r:12,az:18,el:34,d:95,h:22,t:["\u09B0\u09BE\u09A1\u09CD\u09A1\u09BE","RADDA"]},{id:"swimming",n:11,x:-323,z:-3,r:26,az:48,el:44,d:150,h:16,t:["\u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u09B8\u09C1\u0987\u09AE\u09BF\u0982 \u0995\u09AE\u09AA\u09CD\u09B2\u09C7\u0995\u09CD\u09B8","National Swimming Complex"]},{id:"indoor",n:12,x:-228,z:-519,r:26,az:22,el:32,d:180,h:26,t:["\u09B8\u09CB\u09B9\u09B0\u09BE\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A6\u09C0 \u0987\u09A8\u09A1\u09CB\u09B0","Suhrawardi Indoor Stadium"]}],Ka=(n,t,e,i=11)=>{n.cyl(t,0,e,.09,.06,i,6,"#8d877f");for(let s of[0,1]){let r=[t+.1,i-2.1,e],a=[t+3.4,i-2.1,e+.5],o=[t+3.4,i-.1,e+.5],c=[t+.1,i-.1,e];s?n.quad(r,a,o,c,"#11684a"):n.quad(a,r,c,o,"#11684a");for(let l of[.03,-.03]){let h=[];for(let d=0;d<10;d++){let f=d/10*6.283*(l>0?1:-1);h.push([t+1.6+Math.cos(f)*.66,i-1.1+Math.sin(f)*.66,e+.23+l+Math.cos(f)*.1])}for(let d=1;d<9;d++)n.tri(h[0],h[d],h[d+1],"#d6322f",{id:.5})}}},Ks=(n,t,e,i,s,r,a)=>{let o=Ye(t,e/2),c=Ye(t,-e/2),l=Math.random(),h=Math.random(),d=Math.random();for(let f=0;f<t.length-1;f++){let m=o[f],g=c[f],_=o[f+1],p=c[f+1];n.quad([m[0],s,m[1]],[g[0],s,g[1]],[p[0],s,p[1]],[_[0],s,_[1]],r,{id:l}),n.quad([g[0],i,g[1]],[p[0],i,p[1]],[p[0],s,p[1]],[g[0],s,g[1]],a||r,{id:h}),n.quad([_[0],i,_[1]],[m[0],i,m[1]],[m[0],s,m[1]],[_[0],s,_[1]],a||r,{id:h}),n.quad([g[0],i,g[1]],[m[0],i,m[1]],[_[0],i,_[1]],[p[0],i,p[1]],a||r,{id:d})}},_h=(n,t,e,i)=>{let s=Math.cos(i),r=Math.sin(i),a=0;for(let o=0;o<n.length;o++){let[c,l]=n[o],[h,d]=n[(o+1)%n.length],f=h-c,m=d-l,g=s*m-r*f;if(Math.abs(g)<1e-9)continue;let _=((c-t)*m-(l-e)*f)/g,p=((c-t)*r-(l-e)*s)/g;_>0&&p>=0&&p<=1&&(a=Math.max(a,_))}return a},ro=12.1;function vh(n,t,e){n.at(9999,0);let i=t.metro;Ks(n,i,9.6,10.4,11.9,"#dcd8cc","#c9c4b8");for(let u of[4.7,-4.7])Ks(n,Ye(i,u),.3,11.9,13,"#e6e2d6","#d3cec1");for(let u of[2.1+.72,2.1-.72,-2.1+.72,-2.1-.72])Ks(n,Ye(i,u),.16,11.9,12.1,"#77757f");let s=0;for(let u=0;u<i.length-1;u++){let[y,x]=i[u],[v,T]=i[u+1],A=Math.hypot(v-y,T-x),P=Math.atan2(-(T-x),v-y);for(;s<A;){let X=s/A,M=y+(v-y)*X,E=x+(T-x)*X;E>-565&&E<495&&!(E>-232&&E<-62)&&(n.cyl(M,0,E,1.15,1.05,8.2,12,"#d3cec1"),n.xf(M,0,E,P),n.box(0,8.2,0,2.6,2.2,3,"#d3cec1",{tz:2.7,r:0}),n.M=null),s+=29}s-=A}let r=[-58.7,-233],a=[-16,-62],o=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.atan2(-(a[1]-r[1]),a[0]-r[0]),l=(r[0]+a[0])/2,h=(r[1]+a[1])/2;n.at(l,h).xf(l,0,h,c);let d=o/2-2,f="#e4e0d4";for(let u=-d+6;u<=d-5;u+=13.4){for(let y of[9.4,-9.4])n.cyl(u,0,y,.8,.8,6.6,10,"#cfcabd");n.box(u,5.8,0,1.4,1,23,"#cfcabd")}n.box(0,6.7,0,d*2-6,.7,25,f);for(let u of[1,-1])n.box(0,7.4,u*12.1,d*2-8,1.1,.4,"#1f8a55"),n.box(0,8.5,u*12.1,d*2-8,2.2,.3,"#9fb6c4",{win:5,seed:3}),n.box(0,10.7,u*11.9,d*2-6,.8,1,f);for(let u of[1,-1])n.box(u*(d-4),7.4,0,.4,3.3,24,f);for(let u of[1,-1])n.box(0,11.5,u*8.2,d*2-8,1.4,7.6,"#cfcabd",{top:"#e9e4d6"}),n.box(0,12.93,u*4.8,d*2-10,.05,.5,"#f2c54b"),n.box(0,12.9,u*11.9,d*2-8,1.3,.2,"#c3d4dc");for(let u=-d+8;u<=d-7;u+=13.4)for(let y of[1,-1])n.box(u,12.9,y*10.6,.35,4.4,.35,"#8d99a3");let m=9,g=u=>{let y=u/m*2-1;return[y*13.6,17.2+4.4*Math.cos(y*1.45)]},_=d-5;for(let u=0;u<m;u++){let[y,x]=g(u),[v,T]=g(u+1),A=u%2?"#dfe7e4":"#eef2ec";u!==4&&(n.quad([-_,T,v],[-_,x,y],[_,x,y],[_,T,v],A,{id:.3+u*.01}),n.quad([-_,x,y],[-_,T,v],[_,T,v],[_,x,y],"#cdd6d2",{id:.7}))}for(let u=-_;u<=_+.1;u+=_/6)for(let y=0;y<m;y++){let[x,v]=g(y),[T,A]=g(y+1);n.quad([u-.15,A+.12,T],[u-.15,v+.12,x],[u+.15,v+.12,x],[u+.15,A+.12,T],"#1f8a55",{id:.55})}for(let[u,y,x]of[[d-26,15,1],[-d+26,15,-1],[d-26,-15,1],[-d+26,-15,-1]]){for(let v=0;v<12;v++)n.box(u+x*v*1.05,6.7-(v+1)*.56,y,1.1,.56,3,"#d3cec1",{top:"#efe9da"});for(let v of[1.6,-1.6]){let P=[u-x*.5,8.2,y+v],X=[u+x*12,1.4,y+v],M=[u+x*12,1.4+1,y+v],E=[u-x*.5,8.2+1,y+v];n.quad(P,X,M,E,"#c3d4dc",{id:.4}),n.quad(X,P,E,M,"#c3d4dc",{id:.4})}n.box(u+x*5.4,6.2,y,14,.16,3.8,"#1f8a55",{r:0});for(let v of[.6,11])for(let T of[1.6,-1.6])n.box(u+x*v,v>5?.2:6.7,y+T,.14,v>5?6:-.4,.14,"#8d99a3")}n.M=null;let p=(u,y)=>[l+u*Math.cos(c)+y*Math.sin(c),h-u*Math.sin(c)+y*Math.cos(c)];for(let[u,y]of[[0,1],[0,-1],[48,1],[-48,-1]]){let x=p(u,y*12.35);e({t:"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6",e:"Mirpur 10",x:x[0],y:9,z:x[1],w:17,h:2.6,r:c+(y<0?Math.PI:0),bg:"#f7f5ec",fg:"#17614a",ctr:[l,h]})}return{cx:l,cz:h,r:c,L:o}}function yh(n,t,e,i){let s=t.sp,r=t.ar,a=h=>{let d=hn.find(f=>f.id===h);return n.at(d.fx??d.x,d.fz??d.z),d};a("circle");let o=[];for(let h=0;h<28;h++){let d=h/28*6.2832;o.push([-4+Math.cos(d)*9.6,-16+Math.sin(d)*9.6])}n.prism(o,0,.45,"#e9e2cf",{top:"#a9c58c"}),n.disc(-4,.47,-16,6.4,24,"#c2d6a0"),n.disc(-4,.49,-16,3.4,20,"#dcb98e");for(let h=0;h<14;h++){let d=h/14*6.2832;n.blob(-4+Math.cos(d)*7.9,.9,-16+Math.sin(d)*7.9,.8,.7,.8,h%3?"#7fae6a":"#e07a8c",h,0)}n.box(8.5,0,-40,2.4,2.6,2.4,"#e9ecee",{r:.5}),n.box(8.5,2.6,-40,3,.3,3,"#3f6f9c",{r:.5});let c="#c7ccd0",l="#e6e2d6";for(let h of[[[-22,-25],[17,-4]],[[7,-37],[-15,3]]]){Ks(n,h,3.4,5.6,6.1,l,c);for(let _ of[1.7,-1.7])Ks(n,Ye(h,_),.12,6.1,7.3,"#b7473f","#cf5a4f");let[d,f]=h[0],[m,g]=h[1];for(let _ of[.03,.24,.76,.97]){let p=d+(m-d)*_,u=f+(g-f)*_;n.cyl(p,0,u,.38,.38,5.6,8,c)}}for(let[h,d,f,m]of[[17,-4,20.5,12],[-15,3,-27,7],[-22,-25,-34,-22],[7,-37,18,-39.5],[7,-37,3,-52]]){let g=Math.hypot(f-h,m-d),_=Math.atan2(-(m-d),f-h),p=Math.round(g/.9);for(let u=0;u<p;u++){let y=(u+.5)/p;n.box(h+(f-h)*y,5.7*(1-y),d+(m-d)*y,.95,.4,2.4,l,{r:_})}}a("stadium");{let g=v=>v/72*6.2832,_=[],p=[];for(let v=0;v<=72;v++)_.push(_h(r.pitch,-513,2,g(v))*1.03+2),p.push(Math.max(_[v]+16,_h(r.stadium,-513,2,g(v))));let u=(v,T,A)=>[-513+Math.cos(g(v))*T,A,2+Math.sin(g(v))*T],y=[];for(let v=0;v<72;v++){let T=u(v,_[v]-.5,0);y.push([T[0],T[2]])}n.flat(y,.3,"#a5c97f");for(let v=9;v>0;v--){let T=[];for(let A=0;A<72;A++){let P=u(A,(_[A]-7)*v/9.5,0);T.push([P[0],P[2]])}n.flat(T,.3+(10-v)*.02,v%2?"#9cc275":"#b1d28c",null,.5+v%2*.004)}let x=[];for(let v=0;v<=72;v++){let T=u(v,_[v]-7,0);x.push([T[0],T[2]])}n.ribbon(x,.7,.56,"#fffdf4"),n.box(-511,.55,2,3.2,.06,22,"#e2cda0",{r:.42});for(let v of[1,-1])n.box(-511+v*9.2*Math.sin(.42),.6,2+v*9.2*Math.cos(.42),.5,.8,.12,"#7b5b45",{r:.42});for(let v=0;v<72;v++){let T=Math.floor(v/4),A=v%12===5,X=A?"#e4dfd1":["#c8504a","#2f7d5b","#e0a93f","#4b7ba6"][T%4];for(let B=0;B<7;B++){let st=B/7,ht=(B+1)/7,D=1.6+st*st*13,Y=1.6+ht*ht*13,I=_[v]+(p[v]-_[v])*st,nt=_[v]+(p[v]-_[v])*ht,tt=_[v+1]+(p[v+1]-_[v+1])*st,it=_[v+1]+(p[v+1]-_[v+1])*ht,rt=6,at=[[v*rt,0,1,6],[v*rt+rt,0,1,6],[v*rt+rt,4,1,6],[v*rt,4,1,6]];n.quad(u(v,I,D),u(v+1,tt,D),u(v+1,it,Y),u(v,nt,Y),X,{w:at,id:.12+T%7*.1+(A?.05:0)+(B>3?.03:0)})}let M=14.6;n.quad(u(v,p[v],0),u(v+1,p[v+1],0).map((B,st)=>B),u(v+1,p[v+1],M+1.4),u(v,p[v],M+1.4),"#e4dfd1",{n:[Math.cos(g(v)),0,Math.sin(g(v))],id:.33});let E=n.x.length;for(let B=E-6;B<E;B+=3){let st=n.x[B+1];n.x[B+1]=n.x[B+2],n.x[B+2]=st}if(n.quad(u(v,_[v],0),u(v+1,_[v+1],0),u(v+1,_[v+1],1.7),u(v,_[v],1.7),v%2?"#f4efe0":"#3f6f9c",{id:.44}),v%2===0){let B=u(v,p[v]+.2,0);n.box(B[0],0,B[2],1.2,15.4,.8,"#cfc9ba",{r:-g(v)})}if(v>24&&v<47||v<9||v>64){let B=_[v]+(p[v]-_[v])*.28,st=_[v+1]+(p[v+1]-_[v+1])*.28,ht=20.5,D=18.2;if(n.quad(u(v+1,st,ht),u(v,B,ht),u(v,p[v]+1.5,D),u(v+1,p[v+1]+1.5,D),"#cfd6d6",{id:.81+v%2*.004}),n.quad(u(v,B,ht-.2),u(v+1,st,ht-.2),u(v+1,p[v+1]+1.5,D-.2),u(v,p[v]+1.5,D-.2),"#f3f1e8",{id:.81+v%2*.004}),v%3===0){let Y=u(v,p[v]-1.5,0);n.box(Y[0],13,Y[2],.4,6,.4,"#8d99a3")}}}for(let v=0;v<6;v++){let T=.5+v/6*6.2832,A=Math.round(T/6.2832*72)%72,P=p[A]+4,X=-513+Math.cos(T)*P,M=2+Math.sin(T)*P,E=-T;n.xf(X,0,M,E);for(let[B,st]of[[.9,.9],[.9,-.9],[-.9,.9],[-.9,-.9]])n.box(B,0,st,.3,40,.3,"#8d99a3",{tx:1,tz:1});for(let B=4;B<40;B+=4.5)n.box(0,B,0,2.1,.22,2.1,"#8d99a3");n.box(-.8,39.5,0,.8,7,9.5,"#5b6470",{back:"#fff6cf"});for(let B=0;B<4;B++)for(let st=-2;st<=2;st++)n.box(-1.3,40.2+B*1.6,st*1.8,.3,1.1,1.3,"#fffbe6",{win:5});n.M=null,i.flood.push([X,43,M])}e({t:"\u09B6\u09C7\u09B0-\u0987-\u09AC\u09BE\u0982\u09B2\u09BE \u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u0995\u09CD\u09B0\u09BF\u0995\u09C7\u099F \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE",x:-409,y:11.5,z:66,w:34,h:4,r:1.02,bg:"#17614a",fg:"#fff8dc",ctr:[-513,3],single:1}),Ka(n,-404,86,13)}a("benarasi");{let h=Math.atan2(92,-22);n.xf(163.5,0,-318,h);for(let p of[5.4,-5.4])n.box(0,0,p,1.5,6.4,1.5,"#b5324a"),n.box(0,6.4,p,1.9,.5,1.9,"#e9b23c"),n.blob(0,7.6,p,.7,.9,.7,"#e9b23c",1,1);n.box(0,5.2,0,1.1,2,10.8,"#7d2742"),n.box(0,7.2,0,1.2,.3,11.2,"#e9b23c"),n.M=null;let d=Math.hypot(22,92),f=-22/d,m=-92/d;for(let p of[1,-1])e({t:"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF \u09AA\u09B2\u09CD\u09B2\u09C0",x:163.5-f*.62*p,y:6.2,z:-318-m*.62*p,w:9.6,h:1.7,r:h+(p>0?-Math.PI/2:Math.PI/2),bg:"#7d2742",fg:"#ffe08a",ctr:[152,-372]});let g=["#c5283d","#d9478a","#7b2d8b","#1f7a6b","#e08a1e","#2f5fa8","#b01e55","#0f8a5f","#e5b92f"],_=0;for(let p=12;p<96;p+=9){let u=161-22*p/95,y=-328-92*p/95,x=-m,v=f;for(let T=-2;T<=2;T++){let A=u+x*T*1.75,P=y+v*T*1.75,X=.72,M=6.4-Math.abs(T)*.12,E=M-2.3-_*7%5*.16,B=g[_++%9],st=[A-x*X,E,P-v*X],ht=[A+x*X,E,P+v*X],D=[A+x*X,M,P+v*X],Y=[A-x*X,M,P-v*X];n.quad(st,ht,D,Y,B),n.quad(ht,st,Y,D,B);let I=nt=>[nt[0],nt[1]===E?E+.35:nt[1],nt[2]];for(let nt of[.03,-.03]){let tt=it=>[it[0]+f*nt,it[1],it[2]+m*nt];nt>0?n.quad(tt(st),tt(ht),tt(I(ht)),tt(I(st)),"#f2cf6a"):n.quad(tt(ht),tt(st),tt(I(st)),tt(I(ht)),"#f2cf6a")}}n.box(u,6.45,y,.06,.06,9.4,"#6b6876",{r:Math.atan2(-v,x)+Math.PI/2})}n.xf(176,0,-352,.25);for(let[p,u]of[[-3,2.2],[3,2.2],[-3,-2.2],[3,-2.2]])n.box(p,0,u,.2,3.4,.2,"#7b5b45");n.quad([-3.6,3.1,2.9],[3.6,3.1,2.9],[3.6,4.3,0],[-3.6,4.3,0],"#a9b6bd",{w:[[0,0,1,3],[7,0,1,3],[7,3,1,3],[0,3,1,3]]}),n.quad([3.6,3.1,-2.9],[-3.6,3.1,-2.9],[-3.6,4.3,0],[3.6,4.3,0],"#a9b6bd",{w:[[0,0,1,3],[7,0,1,3],[7,3,1,3],[0,3,1,3]]}),n.box(0,.5,0,4,.08,1.4,"#c5283d"),n.box(1.2,.58,0,1.4,.03,1.4,"#f2cf6a");for(let p of[-2,0,2])n.box(p,0,.8,.14,2,.14,"#7b5b45"),n.box(p,0,-.8,.14,2,.14,"#7b5b45"),n.box(p,2,0,.14,.14,1.8,"#7b5b45");n.box(-2.7,.3,0,.5,.7,.5,"#4a6d8c"),n.blob(-2.7,1.25,0,.16,.18,.15,"#8a5a3c",1,0),n.M=null}a("shah-ali"),n.prism(s.shahali,0,30,"#e8cfae",{win:2,seed:12,top:"#cfc7b6"});{let h=s.shahali,d=Ai(h),f=m=>h.map(([g,_])=>[d[0]+(g-d[0])*m,d[1]+(_-d[1])*m]);for(let m of[4.2,11,20])n.prism(f(1.015),m,m+.7,"#b5473f",{top:"#b5473f"});n.prism(f(1.01),30,31.2,"#b5473f",{top:null}),n.box(42,30,22,9,4,8,"#dcd3c0",{r:.23,win:1}),n.box(52,30,40,6,3,6,"#dcd3c0",{r:.23}),e({t:"\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE",e:"Shah Ali Plaza",x:27.7,y:27,z:16.1,w:19,h:4.4,r:Math.atan2(6.5,21)+Math.PI,bg:"#7d2027",fg:"#ffe9b8",ctr:[42,28]}),e({t:"\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE",x:22.6,y:24.5,z:40.4,w:26,h:4.6,r:Math.atan2(-40.5,10),bg:"#7d2027",fg:"#ffe9b8",ctr:[42,28]}),e({t:"\u09B6\u09AA\u09BF\u0982 \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0",x:22.4,y:13.6,z:40.5,w:30,h:2.6,r:Math.atan2(-40.5,10),bg:"#1f5f8a",fg:"#ffffff",ctr:[42,28]})}a("fire-service"),n.prism(s.fire,0,17,"#e9d9c3",{win:1,seed:40,top:"#cfc7b6"}),n.box(-186,0,14.5,26,6,7,"#e9e2d3",{r:.21});for(let h=-2;h<=2;h++){let d=-186+Math.cos(.21)*h*5+Math.sin(.21)*3.6,f=14.5-Math.sin(.21)*h*5+Math.cos(.21)*3.6;n.box(d,0,f,4,4.4,.2,h===0||h===1?"#4a4452":"#c4362f",{r:.21})}n.box(-207,0,-30,5,24,5,"#d9c9ae",{win:1,seed:9}),n.box(-207,24,-30,6.2,.8,6.2,"#c4362f");for(let h=3;h<24;h+=3.4)n.box(-203.9,h,-30,1.2,.2,4,"#c4362f");e({t:"\u09AB\u09BE\u09AF\u09BC\u09BE\u09B0 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8 \u0993 \u09B8\u09BF\u09AD\u09BF\u09B2 \u09A1\u09BF\u09AB\u09C7\u09A8\u09CD\u09B8",x:-185.2,y:5.35,z:18.1,w:22,h:1.7,r:.21,bg:"#c4362f",fg:"#fff8dc",ctr:[-184,-28]});for(let[h,d,f]of[[-229,0,1.4],[-196,-28,.2]]){n.xf(h,.15,d,f),n.box(2.7,.5,0,1.7,2,2.2,"#d8362e"),n.box(3.4,1.3,0,.5,.8,2,"#9fb6c4"),n.box(-.9,.5,0,5.2,2,2.2,"#d8362e"),n.box(-.9,1.1,0,5.24,.22,2.24,"#fff8dc"),n.box(-.3,2.6,.3,6,.22,.8,"#d9d9d2"),n.box(2.8,2.5,0,.5,.25,1.2,"#3f6fc0");for(let m of[2.6,-2])for(let g of[1,-1])n.cyl(m,.5,g*1-.14,.5,.5,.28,10,"#2b2a33",{axis:"z",capCol:"#8d8c94"});n.M=null}{let h=a("furniture"),d=[[84,201],[90,215],[142,329]],f=_=>{let p=d[0],u=d[1],y=Math.hypot(6,14);_>y&&(_-=y,p=d[1],u=d[2],y=Math.hypot(52,114));let x=_/y,v=(u[0]-p[0])/y,T=(u[1]-p[1])/y;return[p[0]+(u[0]-p[0])*x+T*7.7,p[1]+(u[1]-p[1])*x-v*7.7,Math.atan2(-T,v)]},m=["#9c6238","#7a4a2b","#b98350","#6d3f2c"],g=["#c44a4f","#3f7f8f","#d9a441","#6b5b95"];for(let _=0;_<17;_++){let[p,u,y]=f(8+_*7);n.xf(p,.15,u,y);let x=m[_%4],v=g[_*3%4];switch(_%5){case 0:n.box(0,.1,0,2.6,.5,1.1,v),n.box(0,.1,.5,2.6,1.15,.3,v),n.box(1.35,.1,0,.3,.8,1.2,v),n.box(-1.35,.1,0,.3,.8,1.2,v);break;case 1:n.box(0,0,0,2.2,.5,1.9,x,{top:"#f4ead0"}),n.box(-1.1,0,0,.14,1.6,2,x),n.box(1.1,0,0,.14,.8,2,x),n.box(-.75,.5,.45,.5,.18,.7,"#fffdf4"),n.box(-.75,.5,-.45,.5,.18,.7,"#fffdf4");break;case 2:n.box(0,0,.2,1.8,2.5,.7,x),n.box(-.44,.2,-.17,.8,2.1,.06,"#d9b68c"),n.box(.44,.2,-.17,.8,2.1,.06,"#d9b68c");break;case 3:for(let T=0;T<4;T++)n.box(T*.5-.8,0,T*.12,1,2.3,.09,m[T],{r:.15});break;default:n.box(0,.75,0,2,.1,1.1,x);for(let[T,A]of[[.8,.4],[.8,-.4],[-.8,.4],[-.8,-.4]])n.box(T,0,A,.1,.75,.1,x);for(let T of[1,-1])for(let A of[-.5,.5])n.box(A,.3,T*.95,.45,.1,.45,x),n.box(A,.3,T*1.17,.45,.8,.07,x)}n.M=null}}a("abu-taleb"),n.prism(s.abutaleb,0,15.6,"#f1d9a4",{win:1,seed:21,top:"#cfc7b6"}),n.prism(s.abutaleb2,0,12.4,"#e7c98f",{win:1,seed:22,top:"#cfc7b6"}),Ka(n,58,-298,11),e({t:"\u09B6\u09B9\u09C0\u09A6 \u0986\u09AC\u09C1 \u09A4\u09BE\u09B2\u09C7\u09AC \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC",x:68,y:11.6,z:-310.4,w:24,h:2.4,r:.252,bg:"#fff8dc",fg:"#7d2027",ctr:[62,-323]}),a("bmis"),n.court(s.bmis,.5,9.3,"#cfe0d2",{win:1,seed:25,top:"#c9c3b2"}),n.blob(-6,2.6,270,1.8,1.6,1.8,"#86b06c",2,1),n.box(-6,0,270,.3,1.6,.3,"#7b6152"),n.blob(3,2.4,273,1.5,1.4,1.5,"#9cc07a",4,1),n.box(3,0,273,.3,1.4,.3,"#7b6152"),Ka(n,26,262,10),e({t:"\u09AC\u09CD\u09AF\u09BE\u09AA\u099F\u09BF\u09B8\u09CD\u099F \u09AE\u09BF\u09B6\u09A8 \u0987\u09A8\u09CD\u099F\u09BF\u0997\u09CD\u09B0\u09C7\u099F\u09C7\u09A1 \u09B8\u09CD\u0995\u09C1\u09B2",x:2.6,y:7.6,z:284.9,w:24,h:2,r:.39,bg:"#2f5f8a",fg:"#ffffff",ctr:[-2,272]}),n.at(-149,190),n.prism(s.church,0,7.5,"#f3ece0",{win:1,seed:30,top:"#d9d2c2"}),n.xf(-151,7.5,181,.27),n.quad([-20,0,7],[20,0,7],[20,5,0],[-20,5,0],"#b5594a"),n.quad([20,0,-7],[-20,0,-7],[-20,5,0],[20,5,0],"#b5594a"),n.tri([20,0,7],[20,0,-7],[20,5,0],"#f3ece0"),n.tri([-20,0,-7],[-20,0,7],[-20,5,0],"#f3ece0"),n.M=null,n.box(-131,0,178,4.4,15,4.4,"#f3ece0",{r:.27}),n.box(-131,15,178,4.8,4,4.8,"#b5594a",{r:.27,tx:.02,tz:.02}),n.box(-131,18.6,178,.3,3,.3,"#6b6876"),n.box(-131,20.2,178,1.7,.3,.3,"#6b6876",{r:.27}),a("radda"),n.prism([[101,-74],[101,-52],[125,-48.5],[125.5,-58],[122.5,-78]],0,12.4,"#dbe8ea",{win:1,seed:50,top:"#c9c3b2"}),n.box(113,12.4,-64,7,3,6,"#dbe8ea"),n.box(113,0,-48.2,7,3.6,3,"#f7f5ee");for(let h of[0])n.box(120.2,9.2,-48.9,3.6,1.1,.3,"#1f8a55",{r:-.14}),n.box(120.2,7.95,-48.9,1.1,3.6,.3,"#1f8a55",{r:-.14});e({t:"\u09B0\u09BE\u09A1\u09CD\u09A1\u09BE \u098F\u09AE\u09B8\u09BF\u098F\u0987\u099A-\u098F\u09AB\u09AA\u09BF \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0",x:109.5,y:8.8,z:-50.4,w:14,h:2.2,r:-.144,bg:"#ffffff",fg:"#17614a",ctr:[113,-64]}),a("swimming");for(let h of["stand1","stand2"])if(s[h]){let d=s[h];n.prism(d,0,6.2,"#dfe6e6",{top:"#c9d6d8"});let f=[-323,-4];for(let m=1;m<4;m++)n.prism(d.map(([g,_])=>{let p=g-f[0],u=_-f[1],y=Math.hypot(p,u);return[g-p/y*-m*0,_]}).map(([g,_])=>[g,_]),6.2,6.21,"#c9d6d8",{top:null})}n.flat(r.swim,.22,"#e6ded0"),t.areas.filter(h=>h[0]==="pool").forEach(([,h],d)=>{let f=Ai(h);if(!(Math.hypot(f[0]+323,f[1])>70)&&(n.flat(h,.34,"#8fd0dc",[0,0,1,4]),n.ribbon([...h,h[0]],1.2,.4,"#f7f5ec"),f[2]>900)){let[m,g,_,p]=h;for(let u=1;u<8;u++){let y=u/8,x=(A,P)=>[A[0]+(P[0]-A[0])*y,A[1]+(P[1]-A[1])*y],v=x(m,g),T=x(p,_);n.ribbon([v,T],.28,.42,u%2?"#d8574e":"#f7f5ec")}}}),n.box(-303,0,8,2.4,10,2.4,"#e4dfd1",{r:.5});for(let h of[3,5,7.5,10])n.box(-306,h,9.6,6,.25,2,"#4b7ba6",{r:.5});e({t:"\u09B8\u09C8\u09AF\u09BC\u09A6 \u09A8\u099C\u09B0\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE \u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u09B8\u09C1\u0987\u09AE\u09BF\u0982 \u0995\u09AE\u09AA\u09CD\u09B2\u09C7\u0995\u09CD\u09B8",x:-305,y:4.2,z:37.6,w:26,h:2.4,r:-.05,bg:"#1f5f8a",fg:"#ffffff",ctr:[-323,-3]}),a("indoor");{let[h,d,f,m]=s.indoor;n.prism(s.indoor,0,11,"#e3dccb",{win:0,top:"#c9c3b2"});let g=10,_=(u,y,x)=>[u[0]+(y[0]-u[0])*x,u[1]+(y[1]-u[1])*x],p=u=>11+9.5*Math.sin(Math.PI*u)**.8;for(let u=0;u<g;u++){let y=u/g,x=(u+1)/g,v=_(h,d,y),T=_(h,d,x),A=_(m,f,x),P=_(m,f,y);n.quad([P[0],p(y),P[1]],[A[0],p(x),A[1]],[T[0],p(x),T[1]],[v[0],p(y),v[1]],u%2?"#7fa7b5":"#92b7c2",{id:.2+u*.055,w:[[0,y*70,1,3],[0,x*70,1,3],[80,x*70,1,3],[80,y*70,1,3]]}),n.quad([P[0],11,P[1]],[A[0],11,A[1]],[A[0],p(x),A[1]],[P[0],p(y),P[1]],"#f3ece0",{id:.77}),n.quad([T[0],11,T[1]],[v[0],11,v[1]],[v[0],p(y),v[1]],[T[0],p(x),T[1]],"#f3ece0",{id:.78})}for(let[u,y]of[[m,f],[h,d]])for(let x=0;x<=8;x++){let v=_(u,y,x/8);n.box(v[0],0,v[1],1.3,11.6,1.3,"#b5594a",{r:.23})}n.box(-219,0,-474,22,5,9,"#efe8d8",{r:.23,win:2}),e({t:"\u09B6\u09B9\u09C0\u09A6 \u09B8\u09CB\u09B9\u09B0\u09BE\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A6\u09C0 \u0987\u09A8\u09A1\u09CB\u09B0 \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE",x:-217.6,y:9,z:-479.2,w:34,h:2.8,r:.228,bg:"#17614a",fg:"#fff8dc",ctr:[-228,-519]})}}var ug=[-640,-570,500,500],oo='"Hind Siliguri",sans-serif';var fg=(n,t,e,i)=>{let s=i[0]-e[0],r=i[1]-e[1],a=s*s+r*r,o=a?Math.max(0,Math.min(1,((n-e[0])*s+(t-e[1])*r)/a)):0;return[Math.hypot(n-e[0]-o*s,t-e[1]-o*r),o]};function ei(n,t,e,i={}){let s=new _i(n,Si({defs:{INST:1,...i.defs||{}}}),t),r=new Float32Array(t*3).fill(1),a=new Float32Array(t),o=new Float32Array(t);for(let c=0;c<t;c++)a[c]=Math.random();if(n.setAttribute("iCol",new Rn(r,3)),n.setAttribute("iPh",new Rn(a,1)),i.defs&&i.defs.SWING){let c=new Rn(o,1);c.setUsage(bi),n.setAttribute("iMv",c)}return s.frustumCulled=!1,s.receiveShadow=!0,s.castShadow=!!i.cast,i.cast&&(s.customDepthMaterial=Ba({defs:{INST:1,...i.defs||{}}})),i.dyn&&s.instanceMatrix.setUsage(bi),e.add(s),s}var Mh=new me,bh=new en,dg=new z(0,1,0),pg=new z,mg=new z,rn=(n,t,e,i,s,r,a=1,o)=>{bh.setFromAxisAngle(dg,r),Mh.compose(pg.set(e,i,s),bh,mg.set(a,o||a,a)),n.setMatrixAt(t,Mh)};function Sh(n,t,e){let i=xh(1010),s=Ti(t.nodes),r=t.names,a={nodes:s,names:r,anim:[]},o={flood:[],lamp:[]},c=a.edges=t.edges.map(b=>({a:b[0],b:b[1],ty:b[2],w:b[3],ow:b[4],n:b[5],jn:b[6],big:b[7],P:[b[0],...b.slice(8),b[1]].map(L=>s[L])})),l=new ce,[h,d,f,m]=ug,g=27,_=(b,L,N)=>l.quad([b[0],-g,b[1]],[L[0],-g,L[1]],[L[0],0,L[1]],[b[0],0,b[1]],"#d8c49e",{w:[[0,-g,1,7],[N,-g,1,7],[N,0,1,7],[0,0,1,7]]});_([h,m],[f,m],f-h),_([f,m],[f,d],m-d),_([f,d],[h,d],f-h),_([h,d],[h,m],m-d),l.quad([h,0,m],[f,0,m],[f,0,d],[h,0,d],"#efe7d3",{id:.01});for(let[b,L,N]of[[h,t.l5[0],-1],[f,t.l5[1],1]])for(let F of[-8,8]){let Z=(et,q,lt)=>{let dt=[];for(let $=0;$<24;$++){let xt=$/24*6.2832;dt.push([b+N*q,-15+Math.cos(xt)*et,L+F+Math.sin(xt)*et])}for(let $=1;$<23;$++)N>0?l.tri(dt[0],dt[$],dt[$+1],lt,{id:et/10}):l.tri(dt[0],dt[$+1],dt[$],lt,{id:et/10})};Z(4.4,.15,"#cfcabd"),Z(3.6,.3,"#5a5563"),Z(1.2,.4,"#8a8593")}let p=new xe(l.build(),Si({defs:{WIN:1}}));p.receiveShadow=!0,p.renderOrder=-10,n.add(p);let u=new ce,y=.15,x=a.areas=t.areas.map(b=>[b[0],Ti(b[1])]);t.areas=x,t.ar=Object.fromEntries(Object.entries(t.ar).map(([b,L])=>[b,Ti(L)])),t.sp=Object.fromEntries(Object.entries(t.sp).map(([b,L])=>[b,Ti(L)])),t.metro=Ti(t.metro);let v={park:"#c3d6a2",play:"#dcd3a8",pitch:"#bcd397",grave:"#c9d3a6",yard:"#e9d9b8",water:"#9cd0da",tank:"#d5d0c4"};for(let[b,L]of x)v[b]&&u.flat(L,y,v[b]);u.flat(t.ar.stadium.map(([b,L])=>[-513+(b+513)*1.12,3+(L-3)*1.12]),y,"#e3dac4"),u.flat(t.ar.swim,y,"#e3dac4"),u.flat([[-238,24],[-150,6],[-168,-78],[-250,-62]],y,"#e6dcc6");let T=b=>b[0]>h+.5&&b[0]<f-.5&&b[1]>d+.5&&b[1]<m-.5,A=b=>[Math.max(h,Math.min(f,b[0])),Math.max(d,Math.min(m,b[1]))],P=(b,L,N,F)=>{let Z=Ye(b,L/2).map(A),et=Ye(b,-L/2).map(A);for(let q=0;q<b.length-1;q++)u.quad([Z[q][0],y,Z[q][1]],[et[q][0],y,et[q][1]],[et[q+1][0],y,et[q+1][1]],[Z[q+1][0],y,Z[q+1][1]],N,{n:[0,1,0],id:F})},X=(b,L,N,F)=>{let Z=[];for(let et=0;et<12;et++)Z.push(A([b[0]+Math.cos(et/12*6.2832)*L,b[1]+Math.sin(et/12*6.2832)*L]));u.flat(Z,y,N,null,F)},M=b=>b.ty===0||b.ty===2||b.ty===1,E=b=>b.ty===0?7:5;for(let b of c)if(M(b)){P(b.P,b.w+E(b),"#e2d8c0",.2);for(let L of b.P)X(L,(b.w+E(b))/2,"#e2d8c0",.2)}for(let b of c){let L=M(b)?"#c4c1c0":"#d3cdc0",N=.42;if(P(b.P,b.w,L,N),!M(b))for(let F of b.P)X(F,b.w/2,L,N)}for(let b of c)if(M(b)){P(b.P,b.w,"#c4c1c0",.42);for(let L of b.P)T(L)&&X(L,b.w/2,"#c4c1c0",.42)}X([-4,-16],22,"#c4c1c0",.42);let B=(b,L,N,F,Z,et="#f4efe2")=>{let q=Ye(b,L),lt=F;for(let dt=0;dt<q.length-1;dt++){let[$,xt]=q[dt],[R,V]=q[dt+1],K=Math.hypot(R-$,V-xt);if(K<.1)continue;let ot=(R-$)/K,gt=(V-xt)/K;for(;lt<K;){let Dt=Math.min(lt+N,K),_t=[$+ot*lt,xt+gt*lt],bt=[$+ot*Dt,xt+gt*Dt];T(_t)&&T(bt)&&u.quad([_t[0]+gt*Z,y,_t[1]-ot*Z],[_t[0]-gt*Z,y,_t[1]+ot*Z],[bt[0]-gt*Z,y,bt[1]+ot*Z],[bt[0]+gt*Z,y,bt[1]-ot*Z],et,{n:[0,1,0],id:.43}),lt+=N+F}lt-=K}};for(let b of c)if(!b.jn&&b.ty<=2){if(b.P.reduce((F,Z,et)=>et?F+Math.hypot(Z[0]-b.P[et-1][0],Z[1]-b.P[et-1][1]):0,0)<14)continue;let N=b.ow?Math.max(1,Math.round(b.w/3.4)):2;for(let F=1;F<N;F++)B(b.P,b.w/2-b.w*F/N,3,5,.12)}for(let b of c)if(b.ty===0&&!b.jn)for(let L of[0,1]){let N=L?b.P.slice().reverse():b.P;if(Math.hypot(N[0][0]+4,N[0][1]+16)>24)continue;let F=17,Z=0;for(;Z<N.length-1;){let $=Math.hypot(N[Z+1][0]-N[Z][0],N[Z+1][1]-N[Z][1]);if(F<$)break;F-=$,Z++}if(Z>=N.length-1)continue;let et=Math.hypot(N[Z+1][0]-N[Z][0],N[Z+1][1]-N[Z][1]),q=(N[Z+1][0]-N[Z][0])/et,lt=(N[Z+1][1]-N[Z][1])/et,dt=[N[Z][0]+q*F,N[Z][1]+lt*F];for(let $=-b.w/2+.6;$<b.w/2-.3;$+=1.15){let xt=[dt[0]-lt*$,dt[1]+q*$],R=.3,V=1.7;u.quad([xt[0]-q*V-lt*R,y,xt[1]-lt*V+q*R],[xt[0]+q*V-lt*R,y,xt[1]+lt*V+q*R],[xt[0]+q*V+lt*R,y,xt[1]+lt*V-q*R],[xt[0]-q*V+lt*R,y,xt[1]-lt*V-q*R],"#fbf7ea",{n:[0,1,0],id:.43})}}let st=Si({double:!0});st.depthWrite=!1;let ht=new xe(u.build(),st);ht.receiveShadow=!0,ht.renderOrder=-9,n.add(ht);let D=new ce,Y=["#f0e3c8","#eed6bd","#e7d3cf","#d9e2cf","#d2dee2","#f3ead9","#e9cdaf","#dcd3e0","#f1dfae","#cfdccb","#e8b9a2","#f5efe2"],I=["#d9d1c0","#cfc8ba","#ddd3c2","#c9c6bd","#d6c4b0"],nt=["#b9c3c6","#c79c84","#a9b8bd","#d0b094"],tt=[],it=[],rt=[],at=a.walls=[],ut=c.filter(M),k=c.filter(b=>M(b)||/বেনারসি|ফলপট্টি|এভিনিউ|মেইন/.test((r[b.n]||[""])[0])),ct=(b,L,N,F)=>{let Z=[1e9];for(let et of N)for(let q=0;q<et.P.length-1;q++){let lt=et.P[q],dt=et.P[q+1];if(Math.min(lt[0],dt[0])-F>b||Math.max(lt[0],dt[0])+F<b||Math.min(lt[1],dt[1])-F>L||Math.max(lt[1],dt[1])+F<L)continue;let[$,xt]=fg(b,L,lt,dt);$-et.w/2<Z[0]&&(Z=[$-et.w/2,et,lt[0]+(dt[0]-lt[0])*xt,lt[1]+(dt[1]-lt[1])*xt])}return Z};a.near=ct,a.blds=[];for(let b of t.b){let L=Ti(b.slice(2)),[N,F,Z]=Ai(L),et=b[0],q=et*3.1+(Z<38?.1:.9),lt=i()*90;if(Math.hypot(N+4,F+16)<20)continue;D.at(N,F),a.blds.push([N,F,Math.sqrt(Z)*.7,q]);let dt=ct(N,F,k,34),$=dt[0]<24;if(et===1&&Z<60)D.prism(L,0,2.7,nt[lt*7%4|0],{win:3,seed:lt,top:nt[lt*3%4|0]});else{let xt=b[1]?"#e6ecd9":Y[lt*13%12|0];if(D.prism(L,0,q,xt,{win:$?2:1,seed:lt,top:I[lt*5%5|0]}),Z>70){let R=2.6+i()*1.4,V=L[0],K=L[1],ot=Math.atan2(-(K[1]-V[1]),K[0]-V[0]);if(D.box(N+(i()-.5)*2,q,F+(i()-.5)*2,R+1,2.4,R,xt,{r:ot}),i()<.8&&tt.push([N+(i()-.5)*5,q,F+(i()-.5)*5,i()<.25?1.35:1]),i()<.16)for(let gt=0;gt<4;gt++)D.blob(N+(i()-.5)*8,q+.5,F+(i()-.5)*8,.7,.7,.7,["#8fb573","#7fae6a","#e07a8c"][gt%3],gt,0);if(i()<.14){let gt=N+2,Dt=F+2;for(let _t=0;_t<5;_t++){let bt=["#c5283d","#f7f5ee","#3f7fae","#e5b92f","#7b9e6b"][_t];D.box(gt+_t*.9-2,q+.9,Dt,.7,.95,.05,bt,{r:0})}}}if(b[1]){D.blob(N,q+1.2,F,2.6,2.6,2.6,"#8fb8a4",0,2),D.box(N,q+3.4,F,.16,1.5,.16,"#c9a23f");let R=L[0];D.cyl(N+(R[0]-N)*.8,q,F+(R[1]-F)*.8,.8,.65,9,8,"#e6ecd9"),D.blob(N+(R[0]-N)*.8,q+9.4,F+(R[1]-F)*.8,.95,1.2,.95,"#8fb8a4",0,1)}}if($){let xt=null;for(let R=0;R<L.length;R++){let V=L[R],K=L[(R+1)%L.length],ot=Math.hypot(K[0]-V[0],K[1]-V[1]);if(ot<4)continue;let gt=(V[0]+K[0])/2,Dt=(V[1]+K[1])/2,_t=ct(gt,Dt,[dt[1]],40),bt=-(K[1]-V[1])/ot,mt=(K[0]-V[0])/ot;(gt-N)*bt+(Dt-F)*mt<0&&(bt=-bt,mt=-mt),((_t[2]-gt)*bt+(_t[3]-Dt)*mt)/(Math.hypot(_t[2]-gt,_t[3]-Dt)||1)>.75&&(!xt||_t[0]<xt.d)&&(xt={d:_t[0],mx:gt,mz:Dt,nx:bt,nz:mt,l:ot,h:q,cx:N,cz:F,e:dt[1]})}xt&&xt.d<16&&at.push(xt)}}let Mt={gen:["\u099A\u09BE","\u09AB\u09BE\u09B0\u09CD\u09AE\u09C7\u09B8\u09BF","\u09AE\u09BF\u09B7\u09CD\u099F\u09BF","\u09AE\u09CB\u09AC\u09BE\u0987\u09B2","\u09AC\u09BF\u09B0\u09BF\u09AF\u09BC\u09BE\u09A8\u09BF","\u099C\u09C1\u09A4\u09BE","\u09AC\u0987\u0998\u09B0","\u09B8\u09C7\u09B2\u09C1\u09A8","\u09AB\u09C1\u099A\u0995\u09BE","\u0995\u09A8\u09AB\u09C7\u0995\u09B6\u09A8\u09BE\u09B0\u09BF","\u099F\u09C7\u0987\u09B2\u09BE\u09B0\u09CD\u09B8","\u099A\u09B6\u09AE\u09BE","\u0995\u09BE\u09AC\u09BE\u09AC","\u09AB\u099F\u09CB\u0995\u09AA\u09BF","\u09B9\u09CB\u099F\u09C7\u09B2","\u0998\u09A1\u09BC\u09BF","\u09AC\u09CD\u09AF\u09BE\u0982\u0995","\u0995\u09CB\u099A\u09BF\u0982","\u09A1\u09C7\u09A8\u09CD\u099F\u09BE\u09B2","\u0995\u09AE\u09CD\u09AA\u09BF\u0989\u099F\u09BE\u09B0"],sari:["\u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF","\u099C\u09BE\u09AE\u09A6\u09BE\u09A8\u09BF","\u0995\u09BE\u09A4\u09BE\u09A8","\u09B6\u09BE\u09A1\u09BC\u09BF \u0998\u09B0","\u09AC\u09BF\u09AF\u09BC\u09C7\u09B0 \u09AC\u09BE\u099C\u09BE\u09B0","\u09B8\u09BF\u09B2\u09CD\u0995"],fur:["\u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0","\u09B8\u09CB\u09AB\u09BE","\u09A6\u09B0\u099C\u09BE","\u0996\u09BE\u099F","\u0986\u09B2\u09AE\u09BE\u09B0\u09BF","\u09A1\u09CB\u09B0"],fruit:["\u09AB\u09B2\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","\u0986\u09AE","\u0995\u09BE\u0981\u099A\u09BE\u09AC\u09BE\u099C\u09BE\u09B0"]},At=[["#c4362f","#fff8dc"],["#17614a","#ffe9a8"],["#1f5f8a","#ffffff"],["#f2c54b","#7d2027"],["#7d2742","#ffe08a"],["#fff8dc","#c4362f"],["#e07a2e","#fff8dc"],["#2b3a67","#ffd9a8"]],Lt=b=>rt.push(b);at.forEach((b,L)=>{let N=(r[b.e.n]||[""])[0],F=/বেনারসি/.test(N)||b.mz<-330&&b.mx>20&&b.mx<220?"sari":b.mz>150&&Math.abs(b.mx-95)<90&&b.e.ty===0?"fur":/ফলপট্টি/.test(N)?"fruit":"gen",Z=Mt[F],et=(L*7+(i()*3|0))%Z.length;i()<.92&&Lt({t:Z[et],x:b.mx,y:3.65,z:b.mz,w:Math.min(b.l*.86,8),h:1.15,r:Math.atan2(b.nx,b.nz),c:At[(et*5+L%2*3)%8],ctr:[b.cx,b.cz],k:1}),b.h>14&&i()<.3&&Lt({t:Z[L*3%Z.length],x:b.mx,y:8.2+i()*4,z:b.mz,w:Math.min(b.l*.8,9),h:2.2,r:Math.atan2(b.nx,b.nz),c:At[L*3%Z.length*5%8],ctr:[b.cx,b.cz],k:1})}),yh(D,t,Lt,o),a.st=vh(D,t,Lt);let kt=new xe(D.build(),Si({defs:{WIN:1}}));kt.castShadow=kt.receiveShadow=!0,kt.frustumCulled=!1,kt.customDepthMaterial=Ba(),n.add(kt),a.tris=D.x.length/3;{let b=document.createElement("canvas");b.width=2048,b.height=2048;let L=b.getContext("2d");L.fillStyle="#fff",L.fillRect(0,0,2048,2048);let N=0,F=0,Z=0,et={},q=new ce,lt=[];L.textAlign="center",L.textBaseline="middle",rt.sort((V,K)=>(V.k||0)-(K.k||0));for(let V of rt){let K=V.bg||V.c[0],ot=V.fg||V.c[1],gt=V.k?Math.max(2,Math.min(6,Math.round(V.w/V.h/2)*2)):Math.round(V.w/V.h*2)/2,Dt=V.t+K+gt+(V.e||""),_t=et[Dt];if(!_t){let $t=V.k?62:118,he=Math.min(2040,Math.round($t*gt));if(N+he>2046&&(N=0,F+=Z+2,Z=0),Z=Math.max(Z,$t),F+$t>2046)_t=Object.values(et)[0];else{L.save(),L.translate(N,F),L.fillStyle=K,L.fillRect(0,0,he,$t),L.strokeStyle=ot,L.globalAlpha=.75,L.lineWidth=$t*.035,L.strokeRect($t*.07,$t*.07,he-$t*.14,$t-$t*.14),L.globalAlpha=1,L.fillStyle=ot;let ie=!!V.e,ae=$t*(ie?.5:.62);L.font=`700 ${ae}px ${oo}`;let te=L.measureText(V.t).width,on=he-$t*.4;te>on&&(ae*=on/te,L.font=`700 ${ae}px ${oo}`),L.fillText(V.t,he/2,$t*(ie?.38:.53)),ie&&(L.font=`600 ${$t*.22}px ${oo}`,L.fillText(V.e,he/2,$t*.76)),L.restore(),_t=et[Dt]=[N/2048,1-(F+$t)/2048,(N+he)/2048,1-F/2048],N+=he+2}}q.at(...V.ctr);let bt=Math.sin(V.r),mt=Math.cos(V.r),U=mt,pt=-bt,ft=V.w/2,It=V.h/2,Ct=V.x+bt*.22,zt=V.z+mt*.22,Zt=[[0,0,1,5],[0,0,1,5],[0,0,1,5],[0,0,1,5]];q.quad([Ct-U*ft,V.y-It,zt-pt*ft],[Ct+U*ft,V.y-It,zt+pt*ft],[Ct+U*ft,V.y+It,zt+pt*ft],[Ct-U*ft,V.y+It,zt-pt*ft],"#ffffff",{w:Zt}),lt.push(_t[0],_t[1],_t[2],_t[1],_t[2],_t[3],_t[0],_t[3])}let dt=new vi(b);dt.anisotropy=8,dt.generateMipmaps=!0;let $=Si({defs:{WIN:1}});$.map=dt;let xt=q.build();xt.setAttribute("uv",new Te(new Float32Array(lt),2));let R=new xe(xt,$);R.frustumCulled=!1,R.receiveShadow=!0,n.add(R),a.signs=rt.length,a.atlasY=F}{let b=document.createElement("canvas");b.width=1024,b.height=2048;let L=b.getContext("2d");L.textAlign="center",L.textBaseline="middle";let N={},F=0,Z=[],et=[],q=[],lt={},dt=c.filter(K=>K.n>=0&&!K.jn).map(K=>{let ot=0;for(let gt=1;gt<K.P.length;gt++)ot+=Math.hypot(K.P[gt][0]-K.P[gt-1][0],K.P[gt][1]-K.P[gt-1][1]);return{e:K,L:ot}}).sort((K,ot)=>ot.L-K.L);for(let{e:K,L:ot}of dt){let gt=r[K.n];if(!gt[0])continue;let Dt=K.ty<=2,_t=Dt?6.4:3.6;if(F>40&&N[K.n]===void 0)continue;let bt=N[K.n];if(bt===void 0){bt=N[K.n]={i:F++,w:0},L.font=`600 34px ${oo}`;let ye=Math.min(1e3,L.measureText(gt[0]).width+8);bt.w=ye,L.fillStyle="#4a4560",L.fillText(gt[0],ye/2,bt.i*48+25,1e3)}let mt=_t*bt.w/48;if(ot<mt*1.05)continue;let U=K.P.length>2?K.P[K.P.length/2|0]:[(K.P[0][0]+K.P[1][0])/2,(K.P[0][1]+K.P[1][1])/2],pt=K.P[0],ft=K.P[1];for(let ye=0;ye<K.P.length-1;ye++)Math.hypot(K.P[ye+1][0]-K.P[ye][0],K.P[ye+1][1]-K.P[ye][1])>Math.hypot(ft[0]-pt[0],ft[1]-pt[1])&&(pt=K.P[ye],ft=K.P[ye+1]);let It=(pt[0]+ft[0])/2,Ct=(pt[1]+ft[1])/2;if((lt[K.n]||[]).some(ye=>Math.hypot(ye[0]-It,ye[1]-Ct)<190))continue;(lt[K.n]=lt[K.n]||[]).push([It,Ct]);let zt=ft[0]-pt[0],Zt=ft[1]-pt[1],$t=Math.hypot(zt,Zt);zt/=$t,Zt/=$t,(zt<0||Math.abs(zt)<.12&&Zt>0)&&(zt=-zt,Zt=-Zt);let he=-Zt,ie=zt,ae=Z.length/3;for(let[ye,un]of[[-1,1],[1,1],[1,-1],[-1,-1]])Z.push(It+zt*ye*mt/2+he*un*_t/2,.17,Ct+Zt*ye*mt/2+ie*un*_t/2);let te=1-(bt.i+1)*48/2048,on=1-bt.i*48/2048;et.push(0,te,bt.w/1024,te,bt.w/1024,on,0,on),q.push(ae,ae+1,ae+2,ae,ae+2,ae+3)}let $=new qe;$.setAttribute("position",new Le(Z,3)),$.setAttribute("uv",new Le(et,2)),$.setIndex(q);let xt=new vi(b);xt.anisotropy=8;let R=a.roadText=new ns({map:xt,side:Qe,...us}),V=new xe($,R);V.renderOrder=-8,V.frustumCulled=!1,n.add(V)}let Vt=[...Object.values(t.sp),t.ar.swim,...x.filter(b=>b[0]==="pool"||b[0]==="water"||b[0]==="pitch").map(b=>b[1]),[[-10,-240],[-80,-240],[-80,-55],[0,-55]],[[97,-82],[130,-44]]].map(b=>[Math.min(...b.map(L=>L[0])),Math.max(...b.map(L=>L[0])),Math.min(...b.map(L=>L[1])),Math.max(...b.map(L=>L[1]))]),Ot=(b,L,N)=>{if(Math.hypot(b+513,L-3)<118)return!1;for(let F of Vt)if(b>F[0]-N&&b<F[1]+N&&L>F[2]-N&&L<F[3]+N)return!1;for(let F of a.blds)if(Math.abs(F[0]-b)<F[2]+N&&Math.abs(F[1]-L)<F[2]+N)return!1;return!0},Xt=[],Q=[],fe=[],Et=[],Ft=[],Pt=["#9cc07a","#86b06c","#b3cc83","#7fa86f","#a8c795"];for(let[b,L]of x)if(/park|grave|yard|play/.test(b)){let N=L.map(q=>q[0]),F=L.map(q=>q[1]),Z=Ai(L)[2],et=Math.min(26,Z/(b==="park"?42:120)|0);for(let q=0;q<et;q++){let lt=Math.min(...N)+i()*(Math.max(...N)-Math.min(...N)),dt=Math.min(...F)+i()*(Math.max(...F)-Math.min(...F)),$=!1;for(let xt=0,R=L.length-1;xt<L.length;R=xt++)L[xt][1]>dt!=L[R][1]>dt&&lt<(L[R][0]-L[xt][0])*(dt-L[xt][1])/(L[R][1]-L[xt][1])+L[xt][0]&&($=!$);$&&Xt.push([lt,dt,.7+i()*.6])}}for(let b of c){let L=8+i()*10,N=Ye(b.P,b.w/2+(M(b)?2.4:.5)),F=null;for(let Z=0;Z<N.length-1;Z++){let[et,q]=N[Z],[lt,dt]=N[Z+1],$=Math.hypot(lt-et,dt-q);for(;L<$;){let xt=L/$,R=et+(lt-et)*xt,V=q+(dt-q)*xt;if(T([R-2,V-2])&&T([R+2,V+2])&&!b.jn){if(M(b))Math.hypot(R+4,V+16)<42||((fe.length%3===1||i()<.55)&&Ot(R,V,.4)&&!(V>195&&V<335&&R>80&&R<160)&&Xt.push([R,V,.62+i()*.4]),Et.push([R,V,Math.atan2(-(dt-q),lt-et)-Math.PI/2]));else if(b.ty>=3){let ot=[R,V,Math.atan2(-(dt-q),lt-et)];fe.push(ot),F&&Math.hypot(F[0]-R,F[1]-V)<42&&Ft.push([F,ot]),F=ot}}L+=M(b)?24:27}L-=$}}for(let b=0;b<260&&!e||b<120;b++){let L=h+i()*(f-h),N=d+i()*(m-d);Ot(L,N,1.4)&&ct(L,N,c,8)[0]>1.6&&(i()<.22?Q:Xt).push([L,N,.7+i()*.55])}for(let b=0;b<26;b++){let L=b/26*6.283;Xt.push([-513+Math.cos(L)*131,3+Math.sin(L)*137,.75+i()*.3])}let oe=(b,L,N,F)=>{let Z=ei(b,L.length,n,{defs:{INST:1,FOLD:1},cast:!0,...F});return L.forEach((et,q)=>{rn(Z,q,et[0],.1,et[1],et[2]!==void 0&&F&&F.rot?et[2]:i()*6.28,F&&F.rot?1:et[2]||1);let lt=new qt(N?N[i()*N.length|0]:"#fff");Z.geometry.attributes.iCol.setXYZ(q,lt.r,lt.g,lt.b)}),Z};oe(Ze.tree().build(1),Xt,Pt),oe(Ze.palm().build(1),Q,["#9cc07a","#86b06c"]),oe(Ze.pole().build(1),fe,null,{rot:1,cast:!1}),oe(Ze.lamp().build(1),Et,null,{rot:1,cast:!1});{let b=ei(Ze.tank().build(1),tt.length,n,{defs:{INST:1,TANK:1}});b.visible=!0,tt.forEach((L,N)=>rn(b,N,L[0],L[1],L[2],0,L[3])),a.tanks=b}a.wireMat=new zs({color:"#4a4560",opacity:.7,...us});{let b=[];for(let[F,Z]of Ft)for(let[et,q]of[[.8,7.3],[-.8,7.3],[.1,6.5],[-.5,6.4]]){let lt=F[0]+Math.sin(F[2])*et,dt=F[1]+Math.cos(F[2])*et,$=Z[0]+Math.sin(Z[2])*et,xt=Z[1]+Math.cos(Z[2])*et,R,V,K;for(let ot=0;ot<=5;ot++){let gt=ot/5,Dt=lt+($-lt)*gt,_t=dt+(xt-dt)*gt,bt=q-Math.sin(gt*Math.PI)*1.1;ot&&b.push(R,V,K,Dt,bt,_t),R=Dt,V=bt,K=_t}}let L=new qe;L.setAttribute("position",new Le(b,3));let N=a.wires=new Vr(L,a.wireMat);N.frustumCulled=!1,n.add(N)}let Wt=[[-150,21,0],[-428,141,.4],[60,188,1.2],[196,6,.1],[30,-300,.3],[-94,-300,1.4],[330,-372,.3],[-300,262,-.5],[258,118,0],[440,-120,1.4],[-560,262,.5],[-240,-350,.05],[120,420,1.1],[-360,-470,.1]],C=[[-390,122,.6],[-376,114,.5],[28,-62,.4],[-46,14,.2],[116,-296,.3],[-90,-352,1.3],[66,176,1.1],[-262,70,.3]];a.stalls=Wt.map(b=>{let L=ct(b[0],b[1],c,60);if(L[1]){let N=Math.hypot(b[0]-L[2],b[1]-L[3])||1,F=L[1].w/2+(M(L[1])?2.2:1.2);return[L[2]+(b[0]-L[2])/N*F,L[3]+(b[1]-L[3])/N*F,Math.atan2(L[2]-b[0],L[3]-b[1])]}return b});let w=C.map(b=>{let L=ct(b[0],b[1],c,60),N=Math.hypot(b[0]-L[2],b[1]-L[3])||1,F=L[1].w/2+1.6;return[L[2]+(b[0]-L[2])/N*F,L[3]+(b[1]-L[3])/N*F,Math.atan2(L[2]-b[0],L[3]-b[1])+1.57]});oe(Ze.stall().build(1),a.stalls,["#c4362f","#3f7fae","#e5b92f","#17614a"],{rot:1}),oe(Ze.cart().build(1),w,["#e25d8a","#e5b92f","#c4362f","#3f9f7f"],{rot:1});{let b=new ce;b.at(-513,3);let L=["#c4362f","#3f7fae","#e5b92f","#17614a","#7d2742","#f4ead0","#e07a2e"];for(let F=0;F<9;F++){let Z=Ye([[-399,121],[-382,110],[-330,77],[-292,58]],8.3),et=F*6.2,q=0;for(;q<2&&et>Math.hypot(Z[q+1][0]-Z[q][0],Z[q+1][1]-Z[q][1]);)et-=Math.hypot(Z[q+1][0]-Z[q][0],Z[q+1][1]-Z[q][1]),q++;let lt=Z[q+1][0]-Z[q][0],dt=Z[q+1][1]-Z[q][1],$=Math.hypot(lt,dt),xt=Z[q][0]+lt/$*et,R=Z[q][1]+dt/$*et,V=Math.atan2(-dt,lt);b.xf(xt,.16,R,V),b.box(0,0,0,3.6,.7,1.2,"#8a6a4e");for(let K=0;K<9;K++)b.box(-1.5+K*.37,.7,K%2*.3-.15,.32,.2+K*5%4*.12,.6,L[(F+K)%7]);b.quad([-2,2.1,-.9],[-2,2.1,.9],[2,2.1,.9],[2,2.1,-.9],["#3f7fae","#e07a2e","#17614a"][F%3]);for(let[K,ot]of[[1.9,.8],[1.9,-.8],[-1.9,.8],[-1.9,-.8]])b.box(K,0,ot,.06,2.1,.06,"#7b5b45")}b.M=null;let N=new xe(b.build(),Si({defs:{WIN:1},double:!0}));N.receiveShadow=!0,n.add(N)}return a.lamps=Et,a.flood=o.flood,a.trees=Xt,a.counts={b:t.b.length,trees:Xt.length+Q.length,poles:fe.length,lamps:Et.length},a}var ao=[-640,-570,500,500],gg="\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF",Ln=n=>String(n).replace(/\d/g,t=>gg[t]),Mn=n=>n[Math.random()*n.length|0],re=Math.random,xg=[[[-155,-570],"\u09AA\u09B2\u09CD\u09B2\u09AC\u09C0","Pallabi"],[[205,500],"\u09AB\u09BE\u09B0\u09CD\u09AE\u0997\u09C7\u099F","Farmgate"],[[-640,290],"\u0997\u09BE\u09AC\u09A4\u09B2\u09C0","Gabtoli"],[[500,55],"\u0995\u099A\u09C1\u0995\u09CD\u09B7\u09C7\u09A4","Kachukhet"]],co=class{constructor(t,e,i,s){this.T=e,this.lite=s;let r=e.edges,a=this.DE=[],o=this.out={};r.forEach((I,nt)=>{let tt=it=>{let rt=it?I.P.slice().reverse():I.P,at=[0];for(let k=1;k<rt.length;k++)at.push(at[k-1]+Math.hypot(rt[k][0]-rt[k-1][0],rt[k][1]-rt[k-1][1]));let ut={i:a.length,e:I,u:nt,a:it?I.b:I.a,b:it?I.a:I.b,P:rt,L:at,len:at[at.length-1],ty:I.ty,w:I.w,ow:I.ow,n:I.n,jn:I.jn,big:I.big,v:[]};a.push(ut),(o[ut.a]=o[ut.a]||[]).push(ut)};tt(!1),I.ow||tt(!0)});let c=I=>Math.min(I[0]-ao[0],ao[2]-I[0],I[1]-ao[1],ao[3]-I[1])<1;this.ent=a.filter(I=>c(I.P[0])&&I.big&&I.len>6),this.exi=a.filter(I=>c(I.P[I.P.length-1])&&I.big);let l=I=>nt=>{let tt=nt?I.P[I.P.length-1]:I.P[0],it=null,rt=90;for(let at of xg){let ut=Math.hypot(at[0][0]-tt[0],at[0][1]-tt[1]);ut<rt&&I.ty===0&&(rt=ut,it=at)}return it};this.arm=(I,nt)=>l(I)(nt),this.entMain=this.ent.filter(I=>I.ty===0),this.exiMain=this.exi.filter(I=>I.ty===0);let h=[-4,-16];for(let I of a)if(!I.jn&&(o[I.b]||[]).some(nt=>nt.jn)){let nt=I.P[0],tt=Math.atan2(nt[1]-h[1],nt[0]-h[0]);I.sig=I.ty===0?Math.round((tt+Math.PI)/(Math.PI/2))%4:-1}let d=s?{bus:9,car:24,micro:5,cng:17,rick:34,auto:12,truck:3,moto:14,amb:1}:{bus:20,car:54,micro:10,cng:34,rick:58,auto:22,truck:5,moto:30,amb:2};this.V=[],this.meshes={},this.S=1.14;let f=document.createElement("canvas");f.width=2048,f.height=2400,this.pc=f;let m=f.getContext("2d"),g=0,_={car:["#f4f2ea","#d9dadb","#c3392f","#51606e","#f4f2ea","#8c97a1","#2e3b57","#e9e4d2"],micro:["#f4f2ea","#cfd4d6","#e9e4d2"],cng:["#3f9f5a","#4bab62","#379052"],rick:["#e25d8a","#3f7fae","#e5b92f","#3f9f7f","#d8574e","#8a5fb0","#e07a2e"],auto:["#3f7fae","#d8574e","#e5b92f","#3f9f7f"],bus:["#c4504a","#3f7fae","#4f9a6b","#e0a43f","#7f6fae","#d9d4c4"],truck:["#e0a43f","#c4504a","#3f7fae"],moto:["#2e3b57","#c4362f","#26202a","#3f7fae"],amb:["#fbfaf5"]};for(let I in d){let nt=d[I],tt=this.meshes[I]=ei(Ze[I]().build(1),nt,t,{defs:{INST:1,CLIPR:1},dyn:1});for(let it=0;it<nt;it++){let rt=Mn(_[I]),at=new qt(rt);tt.geometry.attributes.iCol.setXYZ(it,at.r,at.g,at.b);let ut={kind:"v",k:I,m:tt,i:it,col:rt,id:this.V.length,vmax:Pn[I][3]/3.6*(.86+re()*.24),v:0,trip:0,x:0,z:0,h:0,L:Pn[I][4]*1.12,scale:Pn[I][6]*this.S};ut.pax=I==="bus"?14+(re()*34|0):I==="rick"?2:I==="amb"?3:I==="truck"?2:1+(re()*Pn[I][5]|0),ut.pi=g++,this.plate(m,ut),this.spawn(ut,!0),this.V.push(ut)}}this.plates(t,f);let p=this.np=s?150:340;this.P=[];let u=["person","person","woman","student"],y={person:0,woman:0,student:0},x=[];for(let I=0;I<p;I++){let nt=I%9===8?"student":I%2?"woman":"person";x.push(nt),y[nt]++}this.pm={};let v={person:["#6f8fb8","#c96f4a","#e8e2d2","#87a95f","#4d5f86","#b7604f","#d9b14a","#f4f0e6","#74747f"],woman:["#d8607e","#7b4c98","#2f8a7c","#e07a2e","#3a3646","#c5283d","#4f7fae","#d9a441","#95b36a"],student:["#c4362f","#3f7fae","#e5b92f","#8a5fb0"]};for(let I in y)this.pm[I]=ei(Ze[I]().build(1),y[I],t,{defs:{INST:1,SWING:1,CLIPR:1},dyn:1});let T={person:0,woman:0,student:0},A=this.walk=a.filter(I=>I.big&&!I.jn&&I.len>14&&I.ty!==1),P=A.map(I=>I.len*(I.ty===0?5:I.ty===2?3:I.n>=0?1.2:.6)),X=0;this.wc=P.map(I=>X+=I),this.ws=X;let M=[["\u099A\u09BE \u0996\u09C7\u09A4\u09C7 \u09AF\u09BE\u099A\u09CD\u099B\u09C7\u09A8","off for a cup of tea"],["\u0985\u09AB\u09BF\u09B8\u09C7\u09B0 \u09AA\u09A5\u09C7","on the way to the office"],["\u09AC\u09BE\u099C\u09BE\u09B0 \u0995\u09B0\u09C7 \u09AB\u09BF\u09B0\u099B\u09C7\u09A8","coming home from the bazaar"],["\u09AE\u09C7\u099F\u09CD\u09B0\u09CB \u09A7\u09B0\u09AC\u09C7\u09A8","catching the metro"],["\u09AB\u09C1\u099A\u0995\u09BE\u09B0 \u0996\u09CB\u0981\u099C\u09C7","looking for fuchka"],["\u09AC\u09A8\u09CD\u09A7\u09C1\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE","waiting for a friend"],["\u0996\u09C7\u09B2\u09BE \u09A6\u09C7\u0996\u09A4\u09C7 \u09AF\u09BE\u099A\u09CD\u099B\u09C7\u09A8","going to the match"],["\u09B6\u09BE\u09A1\u09BC\u09BF \u09A6\u09C7\u0996\u09A4\u09C7 \u098F\u09B8\u09C7\u099B\u09C7\u09A8","here to look at saris"],["\u09AB\u09CB\u09A8\u09C7 \u0995\u09A5\u09BE \u09AC\u09B2\u099B\u09C7\u09A8","on the phone"],["\u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0\u09C7\u09B0 \u09A6\u09BE\u09AE \u0995\u09B0\u099B\u09C7\u09A8","bargaining over a sofa"]];x.forEach((I,nt)=>{let tt=this.pm[I],it=T[I]++,rt=new qt(Mn(v[I]));tt.geometry.attributes.iCol.setXYZ(it,rt.r,rt.g,rt.b);let at={kind:"p",k:I,m:tt,i:it,sp:.85+re()*.55,scale:I==="student"?1.25:1.3,act:I==="student"?["\u09B8\u09CD\u0995\u09C1\u09B2 \u09A5\u09C7\u0995\u09C7 \u09AB\u09BF\u09B0\u099B\u09C7","walking home from school"]:Mn(M),id:nt,trip:0};if(nt%7===0){let ut=Mn(e.stalls),k=re()*6.28,ct=1.8+re()*2;at.still=1,at.x=ut[0]+Math.cos(k)*ct,at.z=ut[1]+Math.sin(k)*ct,at.h=Math.atan2(-(ut[1]-at.z),ut[0]-at.x),at.act=["\u099A\u09BE\u09AF\u09BC\u09C7\u09B0 \u0986\u09A1\u09CD\u09A1\u09BE\u09AF\u09BC","deep in tea stall talk"]}else if(nt%11===0){let ut=e.st,k=(re()-.5)*140,ct=(re()<.5?1:-1)*(5.6+re()*4);at.still=2,at.y=12.9,at.x=ut.cx+k*Math.cos(ut.r)+ct*Math.sin(ut.r),at.z=ut.cz-k*Math.sin(ut.r)+ct*Math.cos(ut.r),at.h=ut.r+(ct>0?1.57:-1.57),at.act=["\u099F\u09CD\u09B0\u09C7\u09A8\u09C7\u09B0 \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE\u09AF\u09BC","waiting for the train"]}else this.stroll(at);this.P.push(at)});let E=[["\u09B2\u09BE\u09B2\u09C1","Lalu","#c98a52"],["\u0995\u09BE\u09B2\u09C1","Kalu","#4a4452"],["\u09AD\u09C1\u09B2\u09C1","Bhulu","#d9b98c"],["\u099F\u09BE\u0987\u0997\u09BE\u09B0","Tiger","#b8713a"],["\u09AC\u09BE\u0998\u09BE","Bagha","#a86a3c"],["\u09AE\u09BF\u09A0\u09C1","Mithu","#efe3cc"],["\u099F\u09AE\u09BF","Tommy","#8c6a4f"],["\u099D\u09A8\u09CD\u099F\u09C1","Jhontu","#6e5a52"],["\u09AA\u09C1\u099F\u09BF","Puti","#f4ecdc"]],B=[[-20,-58],[150,-372],[104,262],[-150,24],[-405,128],[30,-320],[-110,-300],[240,126],[12,262]],st=[["\u0998\u09C1\u09AE\u09BE\u099A\u09CD\u099B\u09C7","fast asleep"],["\u09B9\u09C7\u0981\u099F\u09C7 \u09AC\u09C7\u09A1\u09BC\u09BE\u099A\u09CD\u099B\u09C7","out for a stroll"],["\u0995\u09BF\u099B\u09C1 \u098F\u0995\u099F\u09BE \u09B6\u09C1\u0981\u0995\u099B\u09C7","sniffing at something"]];this.dm=ei(Ze.dog().build(1),9,t,{defs:{INST:1,SWING:1,CLIPR:1},dyn:1}),this.dogs=E.map((I,nt)=>{let tt=new qt(I[2]);this.dm.geometry.attributes.iCol.setXYZ(nt,tt.r,tt.g,tt.b);let it={kind:"d",m:this.dm,i:nt,n:I,home:B[nt],sp:1.1,scale:1.55,acts:st,st:0,tm:0,trip:0,id:nt};return this.stroll(it,B[nt]),it});let ht=i.metro,D=[0];for(let I=1;I<ht.length;I++)D.push(D[I-1]+Math.hypot(ht[I][0]-ht[I-1][0],ht[I][1]-ht[I-1][1]));this.ml=D[D.length-1],this.mP=ht,this.mL=D;let Y=0;{let I=e.st,nt=1e9;for(let tt=0;tt<this.ml;tt+=1){let it=this.rail(tt,0),rt=Math.hypot(it[0]-I.cx,it[1]-I.cz);rt<nt&&(nt=rt,Y=tt)}}this.stop=Y,this.cm=ei(Ze.coach().build(1),12,t,{defs:{INST:1,CLIPR:1},dyn:1,cast:!1}),this.nm=ei(Ze.nose().build(1),4,t,{defs:{INST:1,CLIPR:1},dyn:1}),this.trains=[0,1].map(I=>({kind:"t",i:I,dir:I?-1:1,s:0,v:0,trip:0,t:I?34:4,st:"wait",pax:600+(re()*900|0),id:I})),this.trains.forEach(I=>{I.s=I.dir>0?-70:this.ml+70}),this.time=0,this.glow(t,e),this.fuel=this.V.length}plate(t,e){let i=e.pi%10*204,s=(e.pi/10|0)*96,r=Pn[e.k],a=()=>10+(re()*89|0),o=()=>1e3+(re()*8999|0),c,l,h="#fdfcf6",d="#1c1a26";if(r[2]){let f=Mn(r[2]),m=e.k==="bus"||e.k==="cng"||e.k==="truck";c="\u09A2\u09BE\u0995\u09BE \u09AE\u09C7\u099F\u09CD\u09B0\u09CB-"+f,l=Ln(a())+"-"+Ln(o()),m&&(h="#17734c",d="#fffef4")}else c=e.k==="rick"?"\u09B0\u09BF\u0995\u09B6\u09BE \xB7 \u09A2\u09BE\u0995\u09BE":"\u0985\u099F\u09CB \xB7 \u09AE\u09BF\u09B0\u09AA\u09C1\u09B0",l=Ln(1e4+(re()*89999|0)),h="#f2c54b",d="#7d2027";e.plate=[c,l,h,d],t.fillStyle=h,t.fillRect(i,s,202,94),t.strokeStyle=d,t.lineWidth=3,t.strokeRect(i+5,s+5,192,84),t.fillStyle=d,t.textAlign="center",t.textBaseline="middle",t.font='700 29px "Hind Siliguri",sans-serif',t.fillText(c,i+101,s+30,184),t.font='700 42px "Hind Siliguri",sans-serif',t.fillText(l,i+101,s+66,184)}plates(t,e){let i=this.V.length*2,s=new An(.96,.455),r=new Float32Array(i*4);this.V.forEach((l,h)=>{let d=l.pi%10*204/2048,f=1-((l.pi/10|0)*96+94)/2400;for(let m of[0,1])r.set([d,f,202/2048,94/2400],(h*2+m)*4)}),s.setAttribute("iU",new Rn(r,4));let a=new vi(e);a.anisotropy=4;let o=new Be({uniforms:{t:{value:a},uN:_e.uN,uRect:_e.uRect},vertexShader:"attribute vec4 iU;varying vec2 v;varying vec3 w;void main(){v=iU.xy+uv*iU.zw;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"uniform sampler2D t;uniform float uN;uniform vec4 uRect;varying vec2 v;varying vec3 w;void main(){if(w.x<uRect.x||w.x>uRect.z||w.z<uRect.y||w.z>uRect.w)discard;vec3 c=texture2D(t,v).rgb;gl_FragColor=vec4(c*mix(1.,.72,uN),.93);}"});this.plm=new _i(s,o,i),this.plm.frustumCulled=!1,this.plm.instanceMatrix.setUsage(bi),t.add(this.plm);let c={car:[2.12,.5],micro:[2.33,.5],cng:[1.35,.42],rick:[1.27,.62],auto:[1.33,.5],bus:[4.88,.62],truck:[3.42,.8],moto:[.95,.5],amb:[2.5,.55]};this.V.forEach(l=>{l.po=c[l.k]})}glow(t,e){let i=(s,r,a,o)=>{let c=new An(1,1);c.rotateX(-Math.PI/2);let l=a?oh:us,h=new Be({uniforms:{c:{value:new qt(r)},a:{value:1},uRect:_e.uRect,uG:_e.uGrow},vertexShader:"varying vec2 v;varying vec3 w;void main(){v=uv*2.-1.;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"uniform vec3 c;uniform float a;uniform vec4 uRect;varying vec2 v;varying vec3 w;void main(){if(w.x<uRect.x||w.x>uRect.z||w.z<uRect.y||w.z>uRect.w)discard;float d=1.-smoothstep("+(a?"0.,1.":".55,1.")+",length(v));gl_FragColor=vec4(c,d*a);}",...l,depthTest:!0}),d=new _i(c,h,s);return d.frustumCulled=!1,d.renderOrder=o,t.add(d),d};this.nV=this.V.length,this.sh=i(this.nV+this.P.length+9,"#4b4668",0,5),this.sh.material.uniforms.a.value=.34,this.sh.instanceMatrix.setUsage(bi),this.head=i(this.nV,"#ffdf9a",1,6),this.head.instanceMatrix.setUsage(bi),this.pool=i(e.lamps.length,"#ffc76b",1,6),e.lamps.forEach((s,r)=>rn(this.pool,r,s[0]+Math.cos(s[2])*1.8,.22,s[1]-Math.sin(s[2])*1.8,0,17))}rail(t,e){let i=this.mP,s=this.mL,r=0;for(;r<s.length-2&&t>s[r+1];)r++;let a=(t-s[r])/(s[r+1]-s[r]),o=(i[r+1][0]-i[r][0])/(s[r+1]-s[r]),c=(i[r+1][1]-i[r][1])/(s[r+1]-s[r]);return[i[r][0]+(i[r+1][0]-i[r][0])*a+c*e,i[r][1]+(i[r+1][1]-i[r][1])*a-o*e,Math.atan2(-c,o)]}stroll(t,e){let i;if(e){i=null;let r=1e9;for(let a of this.walk){let o=a.P[a.P.length>>1],c=Math.hypot(o[0]-e[0],o[1]-e[1]);c<r&&(r=c,i=a)}}else{let r=re()*this.ws,a=0;for(;this.wc[a]<r;)a++;i=this.walk[a]}t.d=i,t.s=re()*i.len,t.dir=re()<.5?1:-1,t.side=i.ow||re()<.5?1:-1,t.off=i.w/2+(i.ty===0?.9+re()*2.4:i.ty===2?.8+re()*1.4:-.3-re()*.5);let s=this.at(i,t.s,t.off*t.side);t.x=s[0],t.z=s[1],t.h=s[2],t.tm=3+re()*20,t.go=1}at(t,e,i){let s=t.L,r=t.P,a=0;for(;a<s.length-2&&e>s[a+1];)a++;let o=s[a+1]-s[a]||1,c=(e-s[a])/o,l=(r[a+1][0]-r[a][0])/o,h=(r[a+1][1]-r[a][1])/o;return[r[a][0]+(r[a+1][0]-r[a][0])*c+h*i,r[a][1]+(r[a+1][1]-r[a][1])*c-l*i,Math.atan2(-h,l)]}route(t,e,i,s){let r=new Map,a=new Map,o=[[0,t]];r.set(t,0);let c=d=>d.len/[9,7,7,5,3.6,3,3][d.ty]*(1+d.i*37%10*.02);for(;o.length;){let d=0;for(let g=1;g<o.length;g++)o[g][0]<o[d][0]&&(d=g);let[f,m]=o.splice(d,1)[0];if(m===e)break;if(!(f>r.get(m)))for(let g of this.out[m.b]||[]){if(g.u===m.u&&this.out[m.b].length>1||g.ty>i)continue;let _=f+c(g);_<(r.get(g)??1e9)&&(r.set(g,_),a.set(g,m),o.push([_,g]))}}if(!r.has(e))return null;let l=[e],h=e;for(;h!==t;)h=a.get(h),l.push(h);return l.reverse()}spawn(t,e){let i=t.k==="bus"||t.k==="truck",s=i||t.k==="micro"||t.k==="amb"||t.k==="car"&&t.i%3||t.k==="moto"&&t.i%2||t.k==="cng"&&t.i%2,r=i?3:5,a=null;for(let c=0;c<14&&!a;c++)if(s){let l=Mn(this.entMain.length?this.entMain:this.ent),h=Mn(this.exiMain);if(Math.hypot(l.P[0][0]-h.P[h.P.length-1][0],l.P[0][1]-h.P[h.P.length-1][1])<60)continue;a=this.route(l,h,r),a&&(t.from=this.arm(l,0),t.to=this.arm(h,1),t.thru=1)}else{let l=this.pool0=this.pool0||this.DE.filter(f=>f.big&&!f.jn&&f.ty!==6&&f.ty!==1),h=t.d&&!e?t.d:Mn(l),d=Mn(l);if(h===d)continue;a=this.route(h,d,r),a&&a.length<3&&(a=null),a&&(t.from=t.to=null,t.thru=0,t.dst=d.n)}if(a||(a=[Mn(this.entMain)],t.thru=1),t.r=a,t.ri=0,t.d=a[0],t.lane=i||t.k==="rick"?0:re(),e){let c=0;for(let h of a)c+=h.len;let l=re()*c*.9;for(;t.ri<a.length-1&&l>t.d.len;)l-=t.d.len,t.d=a[++t.ri];t.s=Math.min(l,t.d.len-.1)}else t.thru&&(t.s=0);let o=this.at(t.d,t.s,this.lo(t,t.d));(e||t.thru)&&(t.x=o[0],t.z=o[1],t.h=o[2]),t.v=t.vmax*.5}lo(t,e){let i=e.w;if(e.ow){let s=Math.max(1,Math.floor(i/3)),r=Math.min(s-1,Math.floor(t.lane*s));return s===1?0:i/2-i*(r+.5)/s}return i>8?i/2-(t.lane<.55?1.7:Math.min(4.6,i/2-1.6)):i*.24}green(t){return t<0||Math.floor(this.time/17)%2===t%2}step(t){this.time+=t;let e=this.V;for(let s of this.DE)s.v.length&&(s.v.length=0);for(let s of e)s.d.v.push(s);for(let s of e){let r=s.d,a=60,o=this.lo(s,r);for(let x of r.v)if(x!==s&&x.s>s.s-.01&&(x.s>s.s||x.id<s.id)&&Math.abs(this.lo(x,r)-o)<1.7){let v=x.s-s.s-(x.L+s.L)/2;v<a&&(a=v)}let c=s.r[s.ri+1],l=r.len-s.s;if(c&&l<34){let x=this.lo(s,c);for(let v of c.v)if(v!==s&&v.s<30&&Math.abs(this.lo(v,c)-x)<1.9){let T=l+v.s-(v.L+s.L)/2;T<a&&T>-2&&(a=T)}}let h=!1;if(s.ghost>0&&(s.ghost-=t,a=14),c&&c.jn&&!r.jn&&r.sig!==void 0&&!this.green(r.sig)){h=l<90;let x=l-9-s.L/2;x>-3&&x<a&&(a=x)}let d=s.vmax*[1,.8,.8,.7,.52,.4,.4][r.ty];if(r.jn&&(d=Math.min(d,6)),c&&l<12){let x=r.P,v=c.P,T=Math.atan2(x[x.length-1][1]-x[x.length-2][1],x[x.length-1][0]-x[x.length-2][0]),A=Math.atan2(v[1][1]-v[0][1],v[1][0]-v[0][0]),P=Math.abs(T-A);P>Math.PI&&(P=2*Math.PI-P),P>.5&&(d=Math.min(d,3.4))}d=Math.min(d,Math.max(0,(a-1.1)*.85)),s.v+=Math.max(-7*t,Math.min(2.4*t,d-s.v)),s.v<.02&&(s.v=0),s.v===0?(s.wait=(s.wait||0)+t,s.wait>(r.big&&l<120&&r.sig!==void 0?40:14)&&!h&&(s.ghost=3.5,s.wait=0)):s.wait=0;let f=s.v*t;for(s.s+=f,s.trip+=f;s.s>=s.d.len;)if(s.ri<s.r.length-1)s.s-=s.d.len,s.d=s.r[++s.ri];else{s.thru&&(s.gone=1),s.s=Math.min(s.s,s.d.len);let x=s.d;this.spawn(s,!1),s.thru||(s.d=s.r[0],s.s=s.d===x?s.d.len:0,s.d===x&&s.r.length>1&&(s.ri=1,s.d=s.r[1],s.s=0));break}let m=this.at(s.d,s.s,this.lo(s,s.d));s.gone&&(s.x=m[0],s.z=m[1],s.h=m[2],s.gone=0,s.left=this.time);let g=1-Math.exp(-t*5.5),_=s.x,p=s.z;s.x+=(m[0]-s.x)*g,s.z+=(m[1]-s.z)*g;let u=s.x-_,y=s.z-p;if(Math.hypot(u,y)>.004){let v=(s.v>.6?Math.atan2(-y,u):m[2])-s.h;v=Math.atan2(Math.sin(v),Math.cos(v)),s.h+=v*(1-Math.exp(-t*6))}}for(let s of this.P)s.still||(s.tm-=t,s.tm<0&&(s.go=s.go&&re()<.3?0:1,s.tm=s.go?6+re()*24:2+re()*5),s.go&&this.stepWalk(s,t));for(let s of this.dogs)s.tm-=t,s.tm<0&&(s.st=re()<.3?0:re()<.75?1:2,s.tm=s.st===1?7+re()*9:5+re()*9),s.st===1&&this.stepWalk(s,t);let i=this.trains;for(let s of i){if(s.t-=t,s.st==="wait")s.t<=0&&(s.st="run",s.s=s.dir>0?-118/2-12:this.ml+118/2+12,s.v=15,s.done=0,s.pax=600+(re()*1200|0),s.trip=0);else if(s.st==="run"){let o=(this.stop-s.s)*s.dir,c=17;!s.done&&o>-1&&(c=Math.min(17,Math.sqrt(Math.max(0,2*.95*o)))),s.v+=Math.max(-1.3*t,Math.min(1*t,c-s.v)),!s.done&&o<.35&&(s.v=0,s.st="dwell",s.t=13,s.done=1),s.s+=s.v*t*s.dir,s.trip+=s.v*t,(s.dir>0&&s.s>this.ml+118/2+8||s.dir<0&&s.s<-118/2-8)&&(s.st="wait",s.t=22+re()*8)}else s.t<=0&&(s.st="run");let a=this.rail(Math.max(0,Math.min(this.ml,s.s)),0);s.x=a[0],s.z=a[1],s.y=ro+1.6,s.h=a[2]+(s.dir<0?Math.PI:0)}}stepWalk(t,e){let i=t.d;if(t.s+=t.sp*e*t.dir,t.trip+=t.sp*e,t.s>i.len||t.s<0){let d=t.dir>0?i.b:i.a,f=this.DE.filter(g=>(g.a===d||g.b===d)&&g!==i&&g.u!==i.u&&g.big&&!g.jn&&g.ty!==1&&g.ty!==0==(i.ty!==0)),m=t.home&&Math.hypot(t.x-t.home[0],t.z-t.home[1])>90;if(f.length&&re()<.8&&!m){let g=Mn(f);t.d=g,t.dir=g.a===d?1:-1,t.s=t.dir>0?0:g.len,t.side=g.ow?1:t.side,t.off=g.w/2+(g.ty===0?.9+re()*2.2:g.ty===2?1+re():-.3-re()*.5)}else t.dir*=-1,t.s=Math.max(0,Math.min(i.len,t.s))}let s=this.at(t.d,Math.max(0,Math.min(t.d.len,t.s)),t.off*t.side),r=1-Math.exp(-e*3),a=s[0]-t.x,o=s[1]-t.z,c=Math.min(1,2.6*t.sp*e/(Math.hypot(a,o)*r+1e-6));t.x+=a*r*c,t.z+=o*r*c;let h=s[2]+(t.dir<0?Math.PI:0)-t.h;h=Math.atan2(Math.sin(h),Math.cos(h)),t.h+=h*(1-Math.exp(-e*5))}sync(t,e=0){let s=0;for(let o of this.V){rn(o.m,o.i,o.x,.16,o.z,o.h,o.scale);let c=Math.cos(o.h),l=Math.sin(o.h),h=o.po,d=o.scale;rn(this.plm,o.id*2,o.x+c*(h[0]+.03)*d,.16+h[1]*d,o.z-l*(h[0]+.03)*d,o.h+Math.PI/2,1),rn(this.plm,o.id*2+1,o.x-c*(h[0]+.03)*d,.16+h[1]*d,o.z+l*(h[0]+.03)*d,o.h-Math.PI/2,1);let f=o.k==="bus"||o.k==="truck"?3.3:o.k==="moto"?1:2.2;this.mat(this.sh,s++,o.x,o.z,o.h,o.L*1.14,f),t>.02&&this.mat(this.head,o.id,o.x+c*(o.L*.5+3.6),o.z-l*(o.L*.5+3.6),o.h,o.k==="rick"?.01:9,4.2,.2)}for(let o of this.P)rn(o.m,o.i,o.x,o.y||.16,o.z,o.h,o.scale),o.m.geometry.attributes.iMv.array[o.i]=o.still||!o.go?0:1,o.y?this.mat(this.sh,s++,0,0,0,.001,.001):this.mat(this.sh,s++,o.x,o.z,0,.95,.95);for(let o of this.dogs)rn(o.m,o.i,o.x,.16,o.z,o.h,o.scale,o.st===0?o.scale*.62:o.scale),o.m.geometry.attributes.iMv.array[o.i]=o.st===1?1:0,this.mat(this.sh,s++,o.x,o.z,o.h,1.5,.8);let r=0,a=0;for(let o of this.trains){let c=o.st!=="wait";for(let l=0;l<6;l++){let h=o.s+(l-2.5)*19.8;if(c){let d=Math.max(-140,Math.min(this.ml+140,h)),f=this.rail(d,o.dir>0?2.1:-2.1);if(rn(this.cm,r,f[0],ro,f[1],f[2],1),l===0||l===5){let m=l===0?-1:1,g=this.rail(d+m*10.2,o.dir>0?2.1:-2.1);rn(this.nm,a++,g[0],ro,g[1],g[2]+(m<0?Math.PI:0),1)}}else rn(this.cm,r,0,-99,0,0,.001),(l===0||l===5)&&rn(this.nm,a++,0,-99,0,0,.001);r++}}for(let o in this.meshes)this.meshes[o].instanceMatrix.needsUpdate=!0;for(let o in this.pm)this.pm[o].instanceMatrix.needsUpdate=!0,this.pm[o].geometry.attributes.iMv.needsUpdate=!0;this.dm.instanceMatrix.needsUpdate=!0,this.dm.geometry.attributes.iMv.needsUpdate=!0,this.cm.instanceMatrix.needsUpdate=this.nm.instanceMatrix.needsUpdate=this.plm.instanceMatrix.needsUpdate=this.sh.instanceMatrix.needsUpdate=!0,this.head.visible=this.pool.visible=t>.02,this.head.material.uniforms.a.value=t*.5,this.pool.material.uniforms.a.value=t*(.34+e*.4),t>.02&&(this.head.instanceMatrix.needsUpdate=!0),this.sh.material.uniforms.a.value=.34*(1-t*.5)}mat(t,e,i,s,r,a,o,c=.19){let l=t.instanceMatrix.array,h=e*16,d=Math.cos(r),f=Math.sin(r);l[h]=d*a,l[h+1]=0,l[h+2]=-f*a,l[h+3]=0,l[h+4]=0,l[h+5]=1,l[h+6]=0,l[h+7]=0,l[h+8]=f*o,l[h+9]=0,l[h+10]=d*o,l[h+11]=0,l[h+12]=i,l[h+13]=c,l[h+14]=s,l[h+15]=1}nextTrain(){let t=1e9,e=1;for(let i of this.trains){let s=i.st==="wait"?i.t+46:i.done?i.st==="dwell"?0:1e9:Math.max(1,Math.abs(this.stop-i.s)/14+6);s<t&&(t=s,e=i.dir)}return[t,e]}};ue.enabled=!1;var le=n=>document.querySelector(n),ni=n=>[...document.querySelectorAll(n)],bn=document.documentElement,lo=matchMedia("(pointer:coarse)").matches,ho=Math.min(innerWidth,innerHeight)<620,gs=lo||ho,ii=matchMedia("(prefers-reduced-motion:reduce)").matches,Eh=(n,t)=>{try{return localStorage.getItem(n)||t}catch{return t}},wh=(n,t)=>{try{localStorage.setItem(n,t)}catch{}},uo=Eh("town-lang",(navigator.languages||[]).some(n=>/^bn/i.test(n))?"bn":"en"),Nt=(n,t)=>uo==="bn"?n:t,We=n=>uo==="bn"?Ln(n):String(n),xs=le("#stage"),In=le("#c"),fo=le("#load"),_g=23.80695,vg=90.36865,ja=n=>{try{/fardinraafi\.com$/.test(location.hostname)&&navigator.sendBeacon&&navigator.sendBeacon("/api/track",new Blob([JSON.stringify({e:n})],{type:"application/json"}))}catch{}},Qa=null;try{Qa=In.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"})}catch{}Qa?yg().catch(n=>{console.error(n),bn.classList.add("no3d"),fo.remove()}):(bn.classList.add("no3d"),fo.remove());async function yg(){let n=document.fonts?Promise.race([Promise.all(['700 40px "Hind Siliguri"','600 40px "Hind Siliguri"'].map(H=>document.fonts.load(H,"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6 Mirpur"))),new Promise(H=>setTimeout(H,4e3))]):0,t=await(await fetch(In.dataset.src)).json();await n,await new Promise(H=>setTimeout(H,30));let e=new Fs({canvas:In,context:Qa,antialias:!1});e.outputColorSpace=xn,e.info.autoReset=!0,e.shadowMap.enabled=!0,e.shadowMap.type=Yr,e.shadowMap.autoUpdate=!1;let i=new os,s=new Ve(32,1,2,4e3),r=new qt("#ece4d0"),a=new qt("#171c36");i.background=r.clone();let o=new Xr("#fff",Math.PI);o.position.set(-420,620,380),o.target.position.set(-70,0,-35),o.castShadow=!0;let c=o.shadow.camera;c.left=-760,c.right=760,c.top=620,c.bottom=-620,c.near=50,c.far=1700,o.shadow.mapSize.set(gs?2048:4096,gs?2048:4096),o.shadow.bias=-6e-4,o.shadow.normalBias=.9,i.add(o,o.target);let l=Sh(i,t,gs),h=new co(i,l,t,gs),d=new Qr(e,gs);{let H=new xe(new An(1900,1850).rotateX(-Math.PI/2),new Be({transparent:!0,depthWrite:!1,uniforms:{uN:_e.uN},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float uN;void main(){vec2 q=max(abs(v)-vec2(.60,.58),0.);float d=1.-smoothstep(0.,.17,length(q));gl_FragColor=vec4(mix(vec3(.52,.46,.42),vec3(.03,.04,.10),uN),d*.36);}",blending:Hs,blendSrc:mi,blendDst:gi,blendSrcAlpha:Vs,blendDstAlpha:cs}));H.position.set(-55,-27.5,-18),H.renderOrder=-20,i.add(H)}let f=new jr(s,In);Object.assign(f,{enableDamping:!0,dampingFactor:.08,minDistance:16,maxDistance:2300,maxPolarAngle:1.47,minPolarAngle:.05,zoomSpeed:1.1,rotateSpeed:.55,panSpeed:.9,screenSpacePanning:!1,zoomToCursor:!lo}),f.mouseButtons={LEFT:yn.ROTATE,MIDDLE:yn.DOLLY,RIGHT:yn.PAN},f.touches={ONE:Cn.ROTATE,TWO:Cn.DOLLY_PAN};let m=1,g=1,_=1,p=Math.min(devicePixelRatio||1,gs?1.6:2),u=(H,J,vt,Bt,Tt,St)=>{let Rt=Bt*Math.PI/180,S=Tt*Math.PI/180;return{t:new z(H,J,vt),p:new z(H+Math.sin(Rt)*Math.cos(S)*St,J+Math.sin(S)*St,vt+Math.cos(Rt)*Math.cos(S)*St)}},y=()=>Math.max(1,1.28/(m/g)),x=()=>u(m/g>1.3?-118:-70,0,m/g<.8?-60:34,24,m/g<.8?46:39,1760*(m/g<.8?Math.min(1.16,y()):y())),v=()=>{let H=xs.getBoundingClientRect();m=Math.max(1,H.width),g=Math.max(1,xs.clientHeight),s.aspect=m/g,s.updateProjectionMatrix(),e.setPixelRatio(_),e.setSize(m,g,!1),d.size(Math.round(m*_),Math.round(g*_),_),T=1},T=1;_=p,v(),addEventListener("resize",v);let A=x();s.position.copy(A.p),f.target.copy(A.t),f.update();let P=!0,X=0,M=null,E=(H,J=1500,vt)=>{M={a:{t:f.target.clone(),p:s.position.clone()},b:H,k:0,ms:ii?1:J,cb:vt},f.enabled=!1},B=H=>H<.5?4*H*H*H:1-Math.pow(-2*H+2,3)/2,st=()=>{try{return+new Intl.DateTimeFormat("en-GB",{hour:"numeric",hourCycle:"h23",timeZone:"Asia/Dhaka"}).format(new Date)}catch{return 12}},ht=0,D=0,Y=(H,J)=>{D=H?1:0,J&&(ht=D),bn.classList.toggle("night",!!H),le("#b-day").setAttribute("aria-pressed",!!H),T=1};{let H=st();Y(H<6||H>=18,1)}let I=le("#live"),nt="",tt=()=>{let H=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Dhaka"}).format(new Date),[J]=h.nextTrain(),vt=J<=0?Nt("\u099F\u09CD\u09B0\u09C7\u09A8 \u098F\u0996\u09A8 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7","train at the platform"):Nt(`\u09AA\u09B0\u09C7\u09B0 \u09AE\u09C7\u099F\u09CD\u09B0\u09CB ${Ln(Math.round(J))} \u09B8\u09C7\u0995\u09C7\u09A8\u09CD\u09A1\u09C7`,`next metro in ${Math.round(J)} s`);I.textContent=Nt(`\u09A2\u09BE\u0995\u09BE\u09AF\u09BC \u098F\u0996\u09A8 ${Ln(H)}, \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09AF\u09BC ${Ln(h.V.length)}\u099F\u09BF \u0997\u09BE\u09A1\u09BC\u09BF \u0993 ${Ln(h.P.length)} \u099C\u09A8 \u09AE\u09BE\u09A8\u09C1\u09B7, ${vt}`,`${H} in Dhaka, ${h.V.length} vehicles and ${h.P.length} people out, ${vt}`)};setInterval(()=>{bt&&tt()},1e3);let it=le("#marks"),rt=hn.map(H=>{let J=document.createElement("button");return J.className="mk",J.type="button",J.innerHTML=`<i>${Ln(H.n)}</i><span></span>`,J.onclick=()=>$(H.id),it.append(J),{l:H,b:J,v:new z(H.x,H.h,H.z)}}),at=()=>rt.forEach(H=>{H.b.lastChild.textContent=Nt(...H.l.t),H.b.setAttribute("aria-label",H.l.t.join(", "))}),ut=new z,k=null,ct=!1,Mt=le("#card"),At=new Set(JSON.parse(Eh("town-dogs","[]")||"[]")),Lt=new z,kt=(H,J)=>{let vt=l.near(H,J,l.edges.filter(Bt=>Bt.n>=0),30);return vt[1]&&vt[0]<6?l.names[vt[1].n]:null},Vt=(H,J)=>{let vt=null,Bt=1e9;for(let Tt of hn){let St=Math.hypot(Tt.x-H,Tt.z-J);St<Bt&&(Bt=St,vt=Tt)}return[vt,Bt]},Ot=(H,J)=>`<div><dt>${H}</dt><dd>${J}</dd></div>`,Xt=0;function Q(H){if(!k)return;let J=k,vt,Bt="",Tt=[],St="",Rt=kt(J.x,J.z),[S,O]=Vt(J.x,J.z),G=Rt?Nt(Rt[0]||Rt[1],Rt[1]):Nt(S.t[0]+"\u09B0 \u0995\u09BE\u099B\u09C7","near "+S.t[1]);if(J.kind==="v"){let j=Pn[J.k];vt=Nt(j[0],j[1]),St=`<p class="plate" style="background:${J.plate[2]};color:${J.plate[3]}"><span>${J.plate[0]}</span><b>${J.plate[1]}</b></p>`;let wt=Math.round(J.v*3.6);Tt=[[Nt("\u0997\u09A4\u09BF","Speed"),`<b id="spd">${We(wt)}</b> ${Nt("\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE","km/h")}`],[Nt("\u098F\u0996\u09A8 \u0986\u099B\u09C7","Now on"),G],[Nt("\u09AF\u09BE\u099A\u09CD\u099B\u09C7","Heading for"),J.to?Nt(J.to[1],J.to[2]):J.dst>=0&&l.names[J.dst]?Nt(l.names[J.dst][0]||l.names[J.dst][1],l.names[J.dst][1]):Nt("\u09AA\u09BE\u09B6\u09C7\u09B0 \u0997\u09B2\u09BF","a side lane")],[Nt("\u09AF\u09BE\u09A4\u09CD\u09B0\u09C0","On board"),We(J.pax)],[Nt("\u099A\u09B2\u09C7\u099B\u09C7","Travelled"),fe(J.trip)]],Bt=wt<1?Nt("\u099C\u09CD\u09AF\u09BE\u09AE\u09C7 \u09A6\u09BE\u0981\u09A1\u09BC\u09BF\u09AF\u09BC\u09C7","stuck in traffic"):Nt("\u099A\u09B2\u099B\u09C7","moving")}else J.kind==="p"?(vt=Nt("\u09AA\u09A5\u099A\u09BE\u09B0\u09C0","Passer-by"),Bt=Nt(...J.act),Tt=[[Nt("\u098F\u0996\u09A8 \u0986\u099B\u09C7\u09A8","Now on"),G],[Nt("\u09B9\u09C7\u0981\u099F\u09C7\u099B\u09C7\u09A8","Walked"),fe(J.trip)]]):J.kind==="d"?(vt=Nt(J.n[0],J.n[1]),Bt=Nt(...J.acts[J.st]),Tt=[[Nt("\u098F\u09B2\u09BE\u0995\u09BE","Patch"),Nt(S.t[0],S.t[1])],[Nt("\u0998\u09C1\u09B0\u09C7\u099B\u09C7","Wandered"),fe(J.trip)],[Nt("\u0995\u09C1\u0995\u09C1\u09B0 \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8","Dogs found"),`${We(At.size)} / ${We(9)}`]],At.size===9&&(Bt=Nt("\u09B8\u09AC\u09BE\u0987\u0995\u09C7 \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8! \u09AA\u09BE\u09A1\u09BC\u09BE\u09B0 \u0995\u09C1\u0995\u09C1\u09B0\u09C7\u09B0\u09BE \u0986\u09AA\u09A8\u09BE\u0995\u09C7 \u099A\u09BF\u09A8\u09C7 \u09AB\u09C7\u09B2\u09C7\u099B\u09C7\u0964","You found all nine. The whole para knows you now."))):(vt=Nt("\u09AE\u09C7\u099F\u09CD\u09B0\u09CB\u09B0\u09C7\u09B2, \u098F\u09AE\u0986\u09B0\u099F\u09BF \u09B2\u09BE\u0987\u09A8 \u09EC","Metro, MRT Line 6"),Bt=J.st==="dwell"?Nt("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7 \u09A6\u09BE\u0981\u09A1\u09BC\u09BF\u09AF\u09BC\u09C7","stopped at Mirpur 10"):Nt("\u099A\u09B2\u099B\u09C7","moving"),Tt=[[Nt("\u0997\u09A4\u09BF","Speed"),`<b>${We(Math.round(J.v*3.6))}</b> ${Nt("\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE","km/h")}`],[Nt("\u09AF\u09BE\u099A\u09CD\u099B\u09C7","Heading for"),J.dir>0?Nt("\u0995\u09BE\u099C\u09C0\u09AA\u09BE\u09A1\u09BC\u09BE","Kazipara"):Nt("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E7","Mirpur 11")],[Nt("\u0995\u09CB\u099A","Coaches"),We(6)],[Nt("\u09AF\u09BE\u09A4\u09CD\u09B0\u09C0","On board"),We(J.pax)]]);let W=`${St}<h2>${vt}</h2><p class="st">${Bt}</p><dl>${Tt.map(j=>Ot(...j)).join("")}</dl>`;le("#card-b").innerHTML=W,le("#c-follow").textContent=ct?Nt("\u099B\u09C7\u09A1\u09BC\u09C7 \u09A6\u09BF\u09A8","Stop following"):Nt("\u09AA\u09BF\u099B\u09C1 \u09A8\u09BF\u09A8","Follow"),le("#c-next").textContent=Nt("\u09AA\u09B0\u09C7\u09B0\u099F\u09BF","Next")}let fe=H=>H<1e3?`${We(Math.round(H))} ${Nt("\u09AE\u09BF","m")}`:`${We((H/1e3).toFixed(1))} ${Nt("\u0995\u09BF\u09AE\u09BF","km")}`;function Et(H,J=!0){if(q&&xt(!0),k=H,Mt.hidden=!H,bn.classList.toggle("carded",!!H),!H){ct=!1;return}H.kind==="d"&&!At.has(H.id)&&(At.add(H.id),wh("town-dogs",JSON.stringify([...At])),oe()),Ft(J),Q()}function Ft(H){if(ct=H&&!!k,ct){let J=k,vt=(J.y||0)+1.4,Bt=J.kind==="t"?95:J.kind==="v"?J.k==="bus"||J.k==="truck"?42:26:J.kind==="d"?14:18;P=!0;let Tt=J.kind==="t"?J.h+2.5:J.h+Math.PI+.42,St=new z(Math.cos(Tt),0,-Math.sin(Tt)),Rt=J.kind==="t"?.42:.52,S={t:new z(J.x,vt,J.z),p:new z(J.x+St.x*Math.cos(Rt)*Bt,vt+Math.sin(Rt)*Bt,J.z+St.z*Math.cos(Rt)*Bt)};S.live=J,E(S,1300)}Q()}le("#c-follow").onclick=()=>Ft(!ct),le("#c-close").onclick=()=>Et(null),le("#c-next").onclick=Pt;function Pt(){if(!k)return Et(h.V.find(Bt=>Bt.k==="rick"&&Bt.v>1)||h.V[0]);let H=k.kind==="v"?h.V:k.kind==="p"?h.P:k.kind==="d"?h.dogs:h.trains.filter(Bt=>Bt.st!=="wait");if(!H.length)return;let J=H.indexOf(k),vt=k.kind==="v"?k.k:0;for(let Bt=1;Bt<=H.length;Bt++){let Tt=H[(J+Bt)%H.length];if(!vt||Tt.k===vt){Et(Tt);return}}}let oe=()=>{le("#b-dog b").textContent=`${We(At.size)}/${We(9)}`,le("#b-dog").setAttribute("aria-label",Nt(`\u09AA\u09A5\u09C7\u09B0 \u0995\u09C1\u0995\u09C1\u09B0 \u0996\u09C1\u0981\u099C\u09C1\u09A8, \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8 ${At.size} / \u09EF`,`Find the street dogs, ${At.size} of 9 found`))};le("#b-dog").onclick=()=>{let H=h.dogs.filter(J=>!At.has(J.id));Et((H.length?H:h.dogs)[Math.random()*(H.length||9)|0])},le("#b-train").onclick=()=>{let H=h.trains.filter(J=>J.st!=="wait");if(H.length)return Et(H[0]);h.trains[0].t=0,h.step(.02),Et(h.trains[0])};function Wt(H,J){let vt=null,Bt=1e9,Tt=(St,Rt,S)=>{if(ut.set(St.x,Rt,St.z).project(s),ut.z>1)return;let O=(ut.x*.5+.5)*m,G=(-ut.y*.5+.5)*g,W=Math.hypot(O-H,G-J),j=s.position.distanceTo(ut.set(St.x,Rt,St.z)),wt=S*g/(2*Math.tan(s.fov*Math.PI/360)*j),Ut=Math.max(lo?24:13,wt);W<Ut&&W/Ut*40+j*.02<Bt&&(Bt=W/Ut*40+j*.02,vt=St)};for(let St of h.V)Tt(St,1.2,St.L*.55);if(s.position.distanceTo(f.target)<420)for(let St of h.P)Tt(St,(St.y||0)+1,1.1);for(let St of h.dogs)Tt(St,.6,1.4);for(let St of h.trains)if(St.st!=="wait")for(let Rt=-2;Rt<=2;Rt++){let S=h.rail(Math.max(0,Math.min(h.ml,St.s+Rt*22)),0),O={x:S[0],z:S[1]},G=vt;Tt(O,15,11),vt===O?vt=St:vt=G===vt?vt:G}return vt}let C=new qr,w=new je(new z(0,1,0),0),b=new Ht,L=(H,J)=>(b.set(H/m*2-1,-(J/g)*2+1),C.setFromCamera(b,s),C.ray.intersectPlane(w,new z)),N=null;In.addEventListener("pointerdown",H=>{N=[H.clientX,H.clientY,performance.now()],M&&!M.b.live&&(M=null,f.enabled=!0),bn.classList.add("used")}),In.addEventListener("pointerup",H=>{if(!N||Math.hypot(H.clientX-N[0],H.clientY-N[1])>7||performance.now()-N[2]>600)return;let J=xs.getBoundingClientRect(),vt=H.clientX-J.left,Bt=H.clientY-J.top,Tt=Wt(vt,Bt);if(Tt)return Et(Tt);let St=L(vt,Bt);if(St){let[Rt,S]=Vt(St.x,St.z);if(S<Math.max(24,Rt.id==="stadium"?95:32)&&s.position.distanceTo(f.target)<900)return $(Rt.id)}k&&Et(null)}),In.addEventListener("dblclick",H=>{let J=xs.getBoundingClientRect(),vt=L(H.clientX-J.left,H.clientY-J.top);if(vt&&Math.abs(vt.x+70)<600&&Math.abs(vt.z+35)<560){let Bt=Math.max(90,s.position.distanceTo(f.target)*.45),Tt=s.position.clone().sub(f.target).normalize().multiplyScalar(Bt);E({t:vt,p:vt.clone().add(Tt)},900)}});let F=le("#tip");if(!lo){let H=0;In.addEventListener("pointermove",J=>{if(J.buttons||performance.now()-H<60){J.buttons&&(F.hidden=!0);return}H=performance.now();let vt=xs.getBoundingClientRect(),Bt=J.clientX-vt.left,Tt=J.clientY-vt.top,St=Wt(Bt,Tt);In.style.cursor=St?"pointer":"";let Rt="";if(St)Rt=St.kind==="v"?`${Nt(Pn[St.k][0],Pn[St.k][1])}, ${St.plate[0]} ${St.plate[1]}`:St.kind==="d"?Nt(St.n[0],St.n[1]):St.kind==="t"?Nt("\u09AE\u09C7\u099F\u09CD\u09B0\u09CB\u09B0\u09C7\u09B2","Metro train"):Nt(...St.act);else if(s.position.distanceTo(f.target)<900){let S=L(Bt,Tt);if(S){let O=l.near(S.x,S.z,l.edges,12);if(O[1]&&O[0]<.5&&O[1].n>=0){let G=l.names[O[1].n];Rt=G[0]?`${G[0]}, ${G[1]}`:G[1]}}}F.hidden=!Rt,Rt&&(F.textContent=Rt,F.style.transform=`translate(${Math.min(m-230,Bt+14)}px,${Tt+16}px)`)}),In.addEventListener("pointerleave",()=>{F.hidden=!0})}let Z=le("#panel"),et=le("#panel-b"),q=null,lt=0,dt=0;function $(H,J=!0){let vt=hn.find(W=>W.id===H);if(!vt)return;Et(null);let Bt=le("#story-"+H);et.innerHTML="";let Tt=Bt.cloneNode(!0);Tt.removeAttribute("id"),Tt.querySelectorAll("[id]").forEach(W=>W.removeAttribute("id")),Tt.querySelectorAll(".tomap").forEach(W=>W.remove()),et.append(Tt),et.append(R(vt)),Z.hidden=!1,q=H,bn.classList.add("paneled"),et.scrollTop=0,ni("#strip a").forEach(W=>{let j=W.dataset.l===H;W.toggleAttribute("aria-current",j),j&&le("#strip").scrollTo({left:W.offsetLeft-(m-W.offsetWidth)/2,behavior:ii?"auto":"smooth"})}),_e.uFocus.value.set(vt.fx??vt.x,vt.fz??vt.z,vt.r),lt=1;let St=m>900,Rt=vt.d*(m/g<.8?1.75:1.08),S=u(vt.x,Math.min(12,vt.h*.3),vt.z,vt.az,vt.el,Rt),O=S.t.clone().sub(S.p).setY(0).normalize(),G=new z(-O.z,0,O.x);if(St){let W=Rt*.17;S.t.addScaledVector(G,W),S.p.addScaledVector(G,W)}else{let W=Rt*.24;S.t.addScaledVector(O,-W),S.p.addScaledVector(O,-W)}E(S,1700),J&&history.replaceState(null,"","#"+H),ja("tool:town-"+H.slice(0,18))}function xt(H){q&&(Z.hidden=!0,q=null,bn.classList.remove("paneled"),lt=0,ni("#strip a").forEach(J=>J.removeAttribute("aria-current")),H||E(x(),1500),history.replaceState(null,"",location.pathname))}function R(H){let J=(_g-H.z/110750).toFixed(5),vt=(vg+H.x/101800).toFixed(5),Bt=document.createElement("section");Bt.className="where";let Tt=t.poi.map(O=>[Math.hypot(O[0]-H.x,O[1]-H.z),O]).filter(O=>O[0]>14&&O[0]<320&&/school|health|faith|bank|food|bus|hall/.test(O[1][2])).sort((O,G)=>O[0]-G[0]),St=[],Rt={};for(let[O,G]of Tt)if(Rt[G[2]]=(Rt[G[2]]||0)+1,!(Rt[G[2]]>2)&&(St.push([O,G]),St.length>6))break;let S=hn.filter(O=>O!==H).map(O=>[Math.hypot(O.x-H.x,O.z-H.z),O]).sort((O,G)=>O[0]-G[0]).slice(0,3);return Bt.innerHTML=`<h3>${Nt("\u0995\u09CB\u09A5\u09BE\u09AF\u09BC","Where it is")}</h3><p>${We(J)}, ${We(vt)}</p><button type="button" class="osm">${Nt("\u0993\u09AA\u09C7\u09A8\u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u099F\u09AE\u09CD\u09AF\u09BE\u09AA\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Show on OpenStreetMap")}</button><h3>${Nt("\u09B9\u09BE\u0981\u099F\u09BE \u09A6\u09C2\u09B0\u09A4\u09CD\u09AC\u09C7","Within a short walk")}</h3><ul class="near">${S.map(([O,G])=>`<li><button type="button" data-go="${G.id}">${Nt(...G.t)}</button><span>${We(Math.round(O/5)*5)} ${Nt("\u09AE\u09BF","m")}</span></li>`).join("")}${St.map(([O,G])=>`<li><span>${V(Nt(G[4]||G[3],G[3]))}</span><span>${We(Math.round(O/5)*5)} ${Nt("\u09AE\u09BF","m")}</span></li>`).join("")}</ul>`,Bt.querySelectorAll("[data-go]").forEach(O=>O.onclick=()=>$(O.dataset.go)),Bt.querySelector(".osm").onclick=O=>{let W=document.createElement("iframe");W.title="OpenStreetMap",W.loading="lazy",W.src=`https://www.openstreetmap.org/export/embed.html?bbox=${+vt-.0016*1.4}%2C${+J-.0016}%2C${+vt+.0016*1.4}%2C${+J+.0016}&layer=mapnik&marker=${J}%2C${vt}`,O.target.replaceWith(W)},Bt}let V=H=>H.replace(/[&<>"]/g,J=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[J]);le("#b-more").onclick=H=>{H.preventDefault(),le("#stories").scrollIntoView({behavior:ii?"auto":"smooth"})},le("#p-close").onclick=()=>xt();let K=H=>{let J=hn.findIndex(vt=>vt.id===q);$(hn[(J+H+hn.length)%hn.length].id)};le("#p-next").onclick=()=>K(1),le("#p-prev").onclick=()=>K(-1),ni("#strip a[data-l]").forEach(H=>H.onclick=J=>{J.preventDefault(),$(H.dataset.l)}),ni(".tomap").forEach(H=>{H.hidden=!1,H.onclick=()=>{scrollTo({top:0,behavior:ii?"auto":"smooth"}),$(H.dataset.l)}});let ot=H=>{let J=s.position.clone().sub(f.target),vt=Math.max(f.minDistance,Math.min(f.maxDistance,J.length()*H));E({t:f.target.clone(),p:f.target.clone().add(J.setLength(vt))},380)};le("#b-in").onclick=()=>ot(.6),le("#b-out").onclick=()=>ot(1.65);let gt=()=>{Et(null),q?xt():E(x(),1400)};le("#b-home").onclick=gt,le("#b-day").onclick=()=>{Y(!D),ja("tool:town-night")};function Dt(H){if(uo=H,bn.dataset.l=H,wh("town-lang",H),ni("#b-lang button").forEach(J=>J.setAttribute("aria-pressed",J.dataset.v===H)),ni("[data-bn]").forEach(J=>{J.textContent=H==="bn"?J.dataset.bn:J.dataset.en}),ni("[data-abn]").forEach(J=>{let vt=H==="bn"?J.dataset.abn:J.dataset.aen;J.setAttribute("aria-label",vt),J.title=vt}),at(),oe(),tt(),Q(),q){let J=et.scrollTop,vt=q,Bt=M,Tt=hn.find(St=>St.id===vt);et.lastChild.replaceWith(R(Tt)),et.scrollTop=J}}ni("#b-lang button").forEach(H=>H.onclick=()=>Dt(H.dataset.v));let _t={};addEventListener("keydown",H=>{if(H.metaKey||H.ctrlKey||H.altKey||/input|textarea|select/i.test(H.target.tagName)||scrollY>g*.6)return;let J=H.key.toLowerCase();if(["w","a","s","d","q","e"].includes(J))_t[J]=1,ct&&Ft(!1),M&&!M.b.live&&(M=null,f.enabled=!0);else if(J==="f"&&k)Ft(!ct);else if(J==="n")k?Pt():Y(!D);else if(J==="escape")k?Et(null):q&&xt();else if(J==="+"||J==="=")ot(.7);else if(J==="-")ot(1.4);else return;bn.classList.add("used")}),addEventListener("keyup",H=>{_t[H.key.toLowerCase()]=0}),addEventListener("blur",()=>{for(let H in _t)_t[H]=0}),f.addEventListener("start",()=>{P=!1,ct&&M&&M.b.live&&(M=null,f.enabled=!0)}),Dt(uo),ja("tool:mirpur-10");let bt=!0,mt=!0,U=performance.now(),pt=16,ft=0,It=0;new IntersectionObserver(H=>{mt=H[0].isIntersecting,bt=mt&&!document.hidden,U=performance.now()},{threshold:.02}).observe(xs),document.addEventListener("visibilitychange",()=>{bt=mt&&!document.hidden,U=performance.now()}),_e.uGrow.value=ii?1.2:0;let zt=ii?1.2:0,Zt=0,$t=()=>{e.shadowMap.needsUpdate=!0};for(let H=0;H<40;H++)h.step(.1);let he=!1,ie=0,ae=new z(-70,0,-35),te=new z;function on(H){if(zt<1.2&&(zt=Math.min(1.2,zt+H/2.1),_e.uGrow.value=zt,$t()),dt+=(lt-dt)*(1-Math.exp(-H*(ii?60:4.2))),Math.abs(lt-dt)<.002&&(dt=lt),dt!==_e.uFold.value&&(_e.uFold.value=dt,$t(),l.wireMat.opacity=.7*(1-dt),l.wires.visible=dt<.6),ht!==D&&(ht+=(D-ht)*(1-Math.exp(-H*3.2)),Math.abs(ht-D)<.004&&(ht=D)),_e.uN.value=ht,i.background.copy(r).lerp(a,ht),l.roadText.color.setRGB(1+ht*.9,1+ht*1.1,1+ht*1.2),_e.uT.value+=H,h.step(Math.min(H,.05)),h.sync(ht,Math.min(1,s.position.distanceTo(f.target)/1400)),M){M.k=Math.min(1,M.k+H*1e3/M.ms);let Tt=B(M.k);if(M.b.live){let Rt=M.b.live,S=(Rt.y||0)+1.4;te.set(Rt.x,S,Rt.z).sub(M.b.t),M.b.t.add(te),M.b.p.add(te)}f.target.lerpVectors(M.a.t,M.b.t,Tt),s.position.lerpVectors(M.a.p,M.b.p,Tt);let St=Math.sin(Math.PI*Tt)*Math.min(120,M.a.t.distanceTo(M.b.t)*.16);if(s.position.y+=St,s.lookAt(f.target),M.k>=1){let Rt=M.cb;M=null,f.enabled=!0,Rt&&Rt()}}else if(ct&&k){if(te.set(k.x,(k.y||0)+1.4,k.z).sub(f.target),te.length()>60)Ft(!0);else if(f.target.add(te),s.position.add(te),P&&k.kind==="v"&&k.v>1){te.copy(s.position).sub(f.target);let Tt=k.h+Math.PI+.42,St=Math.atan2(-te.z,te.x),Rt=Tt-St;Rt=Math.atan2(Math.sin(Rt),Math.cos(Rt)),te.applyAxisAngle(s.up,Rt*(1-Math.exp(-H*.9))),s.position.copy(f.target).add(te)}}if(!M){let Tt=(_t.w?1:0)-(_t.s?1:0),St=(_t.d?1:0)-(_t.a?1:0),Rt=(_t.q?1:0)-(_t.e?1:0);if(Tt||St){let W=f.target.clone().sub(s.position).setY(0).normalize(),j=s.position.distanceTo(f.target)*H*.75;te.set(W.x*Tt-W.z*St,0,W.z*Tt+W.x*St).multiplyScalar(j),f.target.add(te),s.position.add(te)}Rt&&(te.copy(s.position).sub(f.target).applyAxisAngle(s.up,Rt*H*1.2),s.position.copy(f.target).add(te));let S=Math.max(-660,Math.min(520,f.target.x)),O=Math.max(-590,Math.min(520,f.target.z)),G=Math.max(0,Math.min(30,f.target.y));te.set(S,G,O).sub(f.target),te.lengthSq()>0&&(f.target.add(te),s.position.add(te)),f.update()}let J=s.position.distanceTo(f.target);s.near=Math.max(.5,Math.min(24,J*.04)),s.far=J+2600;let vt=ho&&k?g*.17:0;if(X+=(vt-X)*(1-Math.exp(-H*5)),Math.abs(X)>.5?s.setViewOffset(m,g,0,X,m,g):(s.clearViewOffset(),s.updateProjectionMatrix()),k&&ct){s.updateMatrixWorld(),ut.set(k.x,(k.y||0)+1.2,k.z).applyMatrix4(s.matrixWorldInverse);let Tt=k.kind==="t"?0:k.kind==="v"?k.L*.5+3.5:3.6;_e.uCut.value.set(ut.x,ut.y,ut.z,_e.uCut.value.w+(Tt-_e.uCut.value.w)*(1-Math.exp(-H*4)))}else _e.uCut.value.w*=Math.exp(-H*6);{let Tt=J<330&&zt>=1.2,St=f.target,Rt=Tt?Math.max(75,Math.min(230,J*1.7)):0;(Tt?!he||Math.hypot(St.x-ae.x,St.z-ae.z)>Rt*.22||Rt>ie*1.3||Rt<ie*.6:he)&&(ie=Rt,he=Tt,ae.set(Tt?St.x:-70,0,Tt?St.z:-35),c.left=Tt?-Rt:-760,c.right=Tt?Rt:760,c.top=Tt?Rt:620,c.bottom=Tt?-Rt:-620,c.updateProjectionMatrix(),o.target.position.copy(ae),o.position.set(ae.x-350,620,ae.z+415),o.target.updateMatrixWorld(),o.updateMatrixWorld(),o.shadow.normalBias=Tt?Rt*.0016:.9,$t())}l.tanks.visible=J<1100,d.render(i,s,J),bn.classList.toggle("zoomed",J<700);let Bt=J<760;for(let Tt of rt){ut.copy(Tt.v).project(s);let St=(ut.x*.5+.5)*m,Rt=(-ut.y*.5+.5)*g,S=ut.z<1&&St>-40&&St<m+40&&Rt>0&&Rt<g&&!ct&&!q;Tt.b.style.visibility=S?"":"hidden",S&&(Tt.b.style.transform=`translate(${St.toFixed(1)}px,${Rt.toFixed(1)}px)`,Tt.b.classList.toggle("nm",Bt&&!ho))}k&&performance.now()-Xt>400&&(Xt=performance.now(),Q())}function ye(H){if(requestAnimationFrame(ye),!bt||window.__hold)return;let J=Math.min(.1,(H-U)/1e3);U=H,on(J),pt+=(J*1e3-pt)*.05,ft+=J,ft>1.6&&(ft=0,zt>=1.2&&!M&&(pt>30&&_>.75?(_=Math.max(.75,_*.84),v()):pt<14&&_<p&&It++>3&&(It=0,_=Math.min(p,_*1.12),v())))}window.__town={T:l,sim:h,frame:on,cam:s,ctl:f,go:E,openL:$,closeL:xt,select:Et,setNight:Y,setLang:Dt,pose:u,renderer:e,resize:v,U:_e,setPR:H=>{_=p=H,v()},end:()=>{M&&(M.k=.9999),X=ho&&k?g*.17:0,_e.uCut.value.w=k&&ct?6:0,dt=lt,ht=D,zt=1.19}},on(.001),fo.classList.add("gone"),setTimeout(()=>fo.remove(),900),bn.classList.add("ready"),U=performance.now(),requestAnimationFrame(ye);let un=location.hash.slice(1);hn.some(H=>H.id===un)&&setTimeout(()=>$(un,!1),ii?0:2300)}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
