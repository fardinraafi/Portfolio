(()=>{var _n={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Rn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ah=0,nc=1,Rh=2;var Zr=1,Ch=2,Bn=3,Sn=0,Xe=1,je=2;var $n=0,Ji=1,ic=2,sc=3,rc=4,Hs=5,kn=100,Ph=101,Lh=102,oc=103,ac=104,Vs=200,cs=201,Ih=202,Dh=203,mi=204,gi=205,Uh=206,Nh=207,Oh=208,Fh=209,zh=210,Bh=211,kh=212,Hh=213,Vh=214,Gh=0,Wh=1,Xh=2,Er=3,qh=4,Yh=5,Zh=6,$h=7,La=0,Jh=1,Kh=2,Jn=0,jh=1,Qh=2,tu=3,eu=4,nu=5,iu=6;var Ul=300,Qi=301,ts=302,Jo=303,Ko=304,$r=306,Cs=1e3,fn=1001,jo=1002,Le=1003,cc=1004;var vo=1005;var Oe=1006,su=1007;var Ps=1008;var Kn=1009,ru=1010,ou=1011,Ia=1012,Nl=1013,bn=1014,Zn=1015,Ls=1016,Ol=1017,Fl=1018,fi=1020,au=1021,dn=1023,cu=1024,lu=1025,di=1026,es=1027,hu=1028,zl=1029,uu=1030,Bl=1031,kl=1033,yo=33776,Mo=33777,bo=33778,So=33779,lc=35840,hc=35841,uc=35842,fc=35843,Hl=36196,dc=37492,pc=37496,mc=37808,gc=37809,xc=37810,_c=37811,vc=37812,yc=37813,Mc=37814,bc=37815,Sc=37816,Ec=37817,wc=37818,Tc=37819,Ac=37820,Rc=37821,Eo=36492,Cc=36494,Pc=36495,fu=36283,Lc=36284,Ic=36285,Dc=36286;var wr=2300,Tr=2301,wo=2302,Uc=2400,Nc=2401,Oc=2402;var Vl=3e3,pi=3001,du=3200,Da=3201,Gl=0,pu=1,an="",Ie="srgb",pn="srgb-linear",Ua="display-p3",Jr="display-p3-linear",Ar="linear",fe="srgb",Rr="rec709",Cr="p3";var Ri=7680;var Fc=519,mu=512,gu=513,xu=514,Wl=515,_u=516,vu=517,yu=518,Mu=519,zc=35044,bi=35048;var Bc="300 es",Qo=1035,Hn=2e3,Pr=2001,En=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kc=1234567,ws=Math.PI/180,Is=180/Math.PI;function ls(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]).toLowerCase()}function Fe(n,t,e){return Math.max(t,Math.min(e,n))}function Na(n,t){return(n%t+t)%t}function bu(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Su(n,t,e){return n!==t?(e-n)/(t-n):0}function Ts(n,t,e){return(1-e)*n+e*t}function Eu(n,t,e,i){return Ts(n,t,1-Math.exp(-e*i))}function wu(n,t=1){return t-Math.abs(Na(n,t*2)-t)}function Tu(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Au(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Ru(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Cu(n,t){return n+Math.random()*(t-n)}function Pu(n){return n*(.5-Math.random())}function Lu(n){n!==void 0&&(kc=n);let t=kc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Iu(n){return n*ws}function Du(n){return n*Is}function ta(n){return(n&n-1)===0&&n!==0}function Uu(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Lr(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Nu(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),f=r((t-i)/2),d=a((t-i)/2),m=r((i-t)/2),x=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*f,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*f,o*l);break;case"ZXZ":n.set(c*f,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*x,c*m,o*l);break;case"YXY":n.set(c*m,o*h,c*x,o*l);break;case"ZYZ":n.set(c*x,c*m,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Be(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Xl={DEG2RAD:ws,RAD2DEG:Is,generateUUID:ls,clamp:Fe,euclideanModulo:Na,mapLinear:bu,inverseLerp:Su,lerp:Ts,damp:Eu,pingpong:wu,smoothstep:Tu,smootherstep:Au,randInt:Ru,randFloat:Cu,randFloatSpread:Pu,seededRandom:Lu,degToRad:Iu,radToDeg:Du,isPowerOfTwo:ta,ceilPowerOfTwo:Uu,floorPowerOfTwo:Lr,setQuaternionFromProperEuler:Nu,normalize:Be,denormalize:Xi},kt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ee=class n{constructor(t,e,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],m=i[5],x=i[8],_=s[0],p=s[3],u=s[6],M=s[1],v=s[4],y=s[7],A=s[2],R=s[5],P=s[8];return r[0]=a*_+o*M+c*A,r[3]=a*p+o*v+c*R,r[6]=a*u+o*y+c*P,r[1]=l*_+h*M+f*A,r[4]=l*p+h*v+f*R,r[7]=l*u+h*y+f*P,r[2]=d*_+m*M+x*A,r[5]=d*p+m*v+x*R,r[8]=d*u+m*y+x*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,d=o*c-h*r,m=l*r-a*c,x=e*f+i*d+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=f*_,t[1]=(s*l-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=m*_,t[7]=(i*c-l*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(To.makeScale(t,e)),this}rotate(t){return this.premultiply(To.makeRotation(-t)),this}translate(t,e){return this.premultiply(To.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},To=new ee;function ql(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ir(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ou(){let n=Ir("canvas");return n.style.display="block",n}var Hc={};function As(n){n in Hc||(Hc[n]=!0,console.warn(n))}var Vc=new ee().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Gc=new ee().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Qs={[pn]:{transfer:Ar,primaries:Rr,toReference:n=>n,fromReference:n=>n},[Ie]:{transfer:fe,primaries:Rr,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Jr]:{transfer:Ar,primaries:Cr,toReference:n=>n.applyMatrix3(Gc),fromReference:n=>n.applyMatrix3(Vc)},[Ua]:{transfer:fe,primaries:Cr,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Gc),fromReference:n=>n.applyMatrix3(Vc).convertLinearToSRGB()}},Fu=new Set([pn,Jr]),ce={enabled:!0,_workingColorSpace:pn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Fu.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Qs[t].toReference,s=Qs[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Qs[n].primaries},getTransfer:function(n){return n===an?Ar:Qs[n].transfer}};function Ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ao(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ci,Dr=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ci===void 0&&(Ci=Ir("canvas")),Ci.width=t.width,Ci.height=t.height;let i=Ci.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ci}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ir("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ki(e[i]/255)*255):e[i]=Ki(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zu=0,Ur=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=ls(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ro(s[a].image)):r.push(Ro(s[a]))}else r=Ro(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ro(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bu=0,Qe=class n extends En{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=fn,s=fn,r=Oe,a=Ps,o=dn,c=Kn,l=n.DEFAULT_ANISOTROPY,h=an){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=ls(),this.name="",this.source=new Ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(As("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===pi?Ie:an),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ul)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cs:t.x=t.x-Math.floor(t.x);break;case fn:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cs:t.y=t.y-Math.floor(t.y);break;case fn:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return As("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ie?pi:Vl}set encoding(t){As("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===pi?Ie:an}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Ul;Qe.DEFAULT_ANISOTROPY=1;var Se=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],m=c[5],x=c[9],_=c[2],p=c[6],u=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(x+p)<.1&&Math.abs(l+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,y=(m+1)/2,A=(u+1)/2,R=(h+d)/4,P=(f+_)/4,Y=(x+p)/4;return v>y&&v>A?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=R/i,r=P/i):y>A?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=R/s,r=Y/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=P/r,s=Y/r),this.set(i,s,r,e),this}let M=Math.sqrt((p-x)*(p-x)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-x)/M,this.y=(f-_)/M,this.z=(d-h)/M,this.w=Math.acos((l+m+u-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ea=class extends En{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(As("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===pi?Ie:an),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Qe(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ur(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends ea{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Nr=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var na=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],d=r[a+0],m=r[a+1],x=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=m,t[e+2]=x,t[e+3]=_;return}if(f!==_||c!==d||l!==m||h!==x){let p=1-o,u=c*d+l*m+h*x+f*_,M=u>=0?1:-1,v=1-u*u;if(v>Number.EPSILON){let A=Math.sqrt(v),R=Math.atan2(A,u*M);p=Math.sin(p*R)/A,o=Math.sin(o*R)/A}let y=o*M;if(c=c*p+d*y,l=l*p+m*y,h=h*p+x*y,f=f*p+_*y,p===1-o){let A=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=A,l*=A,h*=A,f*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[a],d=r[a+1],m=r[a+2],x=r[a+3];return t[e]=o*x+h*f+c*m-l*d,t[e+1]=c*x+h*d+l*f-o*m,t[e+2]=l*x+h*m+o*d-c*f,t[e+3]=h*x-o*f-c*d-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),f=o(r/2),d=c(i/2),m=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=d*h*f+l*m*x,this._y=l*m*f-d*h*x,this._z=l*h*x+d*m*f,this._w=l*h*f-d*m*x;break;case"YXZ":this._x=d*h*f+l*m*x,this._y=l*m*f-d*h*x,this._z=l*h*x-d*m*f,this._w=l*h*f+d*m*x;break;case"ZXY":this._x=d*h*f-l*m*x,this._y=l*m*f+d*h*x,this._z=l*h*x+d*m*f,this._w=l*h*f-d*m*x;break;case"ZYX":this._x=d*h*f-l*m*x,this._y=l*m*f+d*h*x,this._z=l*h*x-d*m*f,this._w=l*h*f+d*m*x;break;case"YZX":this._x=d*h*f+l*m*x,this._y=l*m*f+d*h*x,this._z=l*h*x-d*m*f,this._w=l*h*f-d*m*x;break;case"XZY":this._x=d*h*f-l*m*x,this._y=l*m*f-d*h*x,this._z=l*h*x+d*m*f,this._w=l*h*f+d*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=i+o+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(i>o&&i>f){let m=2*Math.sqrt(1+i-o-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>f){let m=2*Math.sqrt(1+o-i-f);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-i-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+c*l+a*f-o*h,this.y=i+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Co.copy(this).projectOnVector(t),this.sub(Co)}reflect(t){return this.sub(Co.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Co=new z,Wc=new tn,gn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tr.copy(i.boundingBox)),tr.applyMatrix4(t.matrixWorld),this.union(tr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vs),er.subVectors(this.max,vs),Pi.subVectors(t.a,vs),Li.subVectors(t.b,vs),Ii.subVectors(t.c,vs),Gn.subVectors(Li,Pi),Wn.subVectors(Ii,Li),oi.subVectors(Pi,Ii);let e=[0,-Gn.z,Gn.y,0,-Wn.z,Wn.y,0,-oi.z,oi.y,Gn.z,0,-Gn.x,Wn.z,0,-Wn.x,oi.z,0,-oi.x,-Gn.y,Gn.x,0,-Wn.y,Wn.x,0,-oi.y,oi.x,0];return!Po(e,Pi,Li,Ii,er)||(e=[1,0,0,0,1,0,0,0,1],!Po(e,Pi,Li,Ii,er))?!1:(nr.crossVectors(Gn,Wn),e=[nr.x,nr.y,nr.z],Po(e,Pi,Li,Ii,er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Un=[new z,new z,new z,new z,new z,new z,new z,new z],ln=new z,tr=new gn,Pi=new z,Li=new z,Ii=new z,Gn=new z,Wn=new z,oi=new z,vs=new z,er=new z,nr=new z,ai=new z;function Po(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ai.fromArray(n,r);let o=s.x*Math.abs(ai.x)+s.y*Math.abs(ai.y)+s.z*Math.abs(ai.z),c=t.dot(ai),l=e.dot(ai),h=i.dot(ai);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var ku=new gn,ys=new z,Lo=new z,wn=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ku.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);let e=ys.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ys,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(Lo)),this.expandByPoint(ys.copy(t.center).sub(Lo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Nn=new z,Io=new z,ir=new z,Xn=new z,Do=new z,sr=new z,Uo=new z,xi=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Io.copy(t).add(e).multiplyScalar(.5),ir.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(Io);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ir),o=Xn.dot(this.direction),c=-Xn.dot(ir),l=Xn.lengthSq(),h=Math.abs(1-a*a),f,d,m,x;if(h>0)if(f=a*c-o,d=a*o-c,x=r*h,f>=0)if(d>=-x)if(d<=x){let _=1/h;f*=_,d*=_,m=f*(f+a*d+2*o)+d*(a*f+d+2*c)+l}else d=r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*c)+l;else d<=-x?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l):d<=x?(f=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Io).addScaledVector(ir,d),m}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);let i=Nn.dot(this.direction),s=Nn.dot(Nn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,i,s,r){Do.subVectors(e,t),sr.subVectors(i,t),Uo.crossVectors(Do,sr);let a=this.direction.dot(Uo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xn.subVectors(this.origin,t);let c=o*this.direction.dot(sr.crossVectors(Xn,sr));if(c<0)return null;let l=o*this.direction.dot(Do.cross(Xn));if(l<0||c+l>a)return null;let h=-o*Xn.dot(Uo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class n{constructor(t,e,i,s,r,a,o,c,l,h,f,d,m,x,_,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,f,d,m,x,_,p)}set(t,e,i,s,r,a,o,c,l,h,f,d,m,x,_,p){let u=this.elements;return u[0]=t,u[4]=e,u[8]=i,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=d,u[3]=m,u[7]=x,u[11]=_,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Di.setFromMatrixColumn(t,0).length(),r=1/Di.setFromMatrixColumn(t,1).length(),a=1/Di.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,m=a*f,x=o*h,_=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=m+x*l,e[5]=d-_*l,e[9]=-o*c,e[2]=_-d*l,e[6]=x+m*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,m=c*f,x=l*h,_=l*f;e[0]=d+_*o,e[4]=x*o-m,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-x,e[6]=_+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,m=c*f,x=l*h,_=l*f;e[0]=d-_*o,e[4]=-a*f,e[8]=x+m*o,e[1]=m+x*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,m=a*f,x=o*h,_=o*f;e[0]=c*h,e[4]=x*l-m,e[8]=d*l+_,e[1]=c*f,e[5]=_*l+d,e[9]=m*l-x,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,m=a*l,x=o*c,_=o*l;e[0]=c*h,e[4]=_-d*f,e[8]=x*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=m*f+x,e[10]=d-_*f}else if(t.order==="XZY"){let d=a*c,m=a*l,x=o*c,_=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+_,e[5]=a*h,e[9]=m*f-x,e[2]=x*f-m,e[6]=o*h,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hu,t,Vu)}lookAt(t,e,i){let s=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),qn.crossVectors(i,$e),qn.lengthSq()===0&&(Math.abs(i.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),qn.crossVectors(i,$e)),qn.normalize(),rr.crossVectors($e,qn),s[0]=qn.x,s[4]=rr.x,s[8]=$e.x,s[1]=qn.y,s[5]=rr.y,s[9]=$e.y,s[2]=qn.z,s[6]=rr.z,s[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],m=i[13],x=i[2],_=i[6],p=i[10],u=i[14],M=i[3],v=i[7],y=i[11],A=i[15],R=s[0],P=s[4],Y=s[8],S=s[12],E=s[1],k=s[5],it=s[9],ut=s[13],I=s[2],X=s[6],L=s[10],Q=s[14],j=s[3],nt=s[7],rt=s[11],at=s[15];return r[0]=a*R+o*E+c*I+l*j,r[4]=a*P+o*k+c*X+l*nt,r[8]=a*Y+o*it+c*L+l*rt,r[12]=a*S+o*ut+c*Q+l*at,r[1]=h*R+f*E+d*I+m*j,r[5]=h*P+f*k+d*X+m*nt,r[9]=h*Y+f*it+d*L+m*rt,r[13]=h*S+f*ut+d*Q+m*at,r[2]=x*R+_*E+p*I+u*j,r[6]=x*P+_*k+p*X+u*nt,r[10]=x*Y+_*it+p*L+u*rt,r[14]=x*S+_*ut+p*Q+u*at,r[3]=M*R+v*E+y*I+A*j,r[7]=M*P+v*k+y*X+A*nt,r[11]=M*Y+v*it+y*L+A*rt,r[15]=M*S+v*ut+y*Q+A*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],m=t[14],x=t[3],_=t[7],p=t[11],u=t[15];return x*(+r*c*f-s*l*f-r*o*d+i*l*d+s*o*m-i*c*m)+_*(+e*c*m-e*l*d+r*a*d-s*a*m+s*l*h-r*c*h)+p*(+e*l*f-e*o*m-r*a*f+i*a*m+r*o*h-i*l*h)+u*(-s*o*h-e*c*f+e*o*d+s*a*f-i*a*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],m=t[11],x=t[12],_=t[13],p=t[14],u=t[15],M=f*p*l-_*d*l+_*c*m-o*p*m-f*c*u+o*d*u,v=x*d*l-h*p*l-x*c*m+a*p*m+h*c*u-a*d*u,y=h*_*l-x*f*l+x*o*m-a*_*m-h*o*u+a*f*u,A=x*f*c-h*_*c-x*o*d+a*_*d+h*o*p-a*f*p,R=e*M+i*v+s*y+r*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/R;return t[0]=M*P,t[1]=(_*d*r-f*p*r-_*s*m+i*p*m+f*s*u-i*d*u)*P,t[2]=(o*p*r-_*c*r+_*s*l-i*p*l-o*s*u+i*c*u)*P,t[3]=(f*c*r-o*d*r-f*s*l+i*d*l+o*s*m-i*c*m)*P,t[4]=v*P,t[5]=(h*p*r-x*d*r+x*s*m-e*p*m-h*s*u+e*d*u)*P,t[6]=(x*c*r-a*p*r-x*s*l+e*p*l+a*s*u-e*c*u)*P,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*m+e*c*m)*P,t[8]=y*P,t[9]=(x*f*r-h*_*r-x*i*m+e*_*m+h*i*u-e*f*u)*P,t[10]=(a*_*r-x*o*r+x*i*l-e*_*l-a*i*u+e*o*u)*P,t[11]=(h*o*r-a*f*r-h*i*l+e*f*l+a*i*m-e*o*m)*P,t[12]=A*P,t[13]=(h*_*s-x*f*s+x*i*d-e*_*d-h*i*p+e*f*p)*P,t[14]=(x*o*s-a*_*s-x*i*c+e*_*c+a*i*p-e*o*p)*P,t[15]=(a*f*s-h*o*s+h*i*c-e*f*c-a*i*d+e*o*d)*P,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,d=r*l,m=r*h,x=r*f,_=a*h,p=a*f,u=o*f,M=c*l,v=c*h,y=c*f,A=i.x,R=i.y,P=i.z;return s[0]=(1-(_+u))*A,s[1]=(m+y)*A,s[2]=(x-v)*A,s[3]=0,s[4]=(m-y)*R,s[5]=(1-(d+u))*R,s[6]=(p+M)*R,s[7]=0,s[8]=(x+v)*P,s[9]=(p-M)*P,s[10]=(1-(d+_))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Di.set(s[0],s[1],s[2]).length(),a=Di.set(s[4],s[5],s[6]).length(),o=Di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hn.copy(this);let l=1/r,h=1/a,f=1/o;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=f,hn.elements[9]*=f,hn.elements[10]*=f,e.setFromRotationMatrix(hn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Hn){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),m,x;if(o===Hn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Pr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Hn){let c=this.elements,l=1/(e-t),h=1/(i-s),f=1/(a-r),d=(e+t)*l,m=(i+s)*h,x,_;if(o===Hn)x=(a+r)*f,_=-2*f;else if(o===Pr)x=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Di=new z,hn=new pe,Hu=new z(0,0,0),Vu=new z(1,1,1),qn=new z,rr=new z,$e=new z,Xc=new pe,qc=new tn,Or=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Fe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Xc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qc.setFromEuler(this),this.setFromQuaternion(qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Or.DEFAULT_ORDER="XYZ";var Ds=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gu=0,Yc=new z,Ui=new tn,On=new pe,or=new z,Ms=new z,Wu=new z,Xu=new tn,Zc=new z(1,0,0),$c=new z(0,1,0),Jc=new z(0,0,1),qu={type:"added"},Yu={type:"removed"},Ve=class n extends En{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new Or,i=new tn,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new ee}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.premultiply(Ui),this}rotateX(t){return this.rotateOnAxis(Zc,t)}rotateY(t){return this.rotateOnAxis($c,t)}rotateZ(t){return this.rotateOnAxis(Jc,t)}translateOnAxis(t,e){return Yc.copy(t).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zc,t)}translateY(t){return this.translateOnAxis($c,t)}translateZ(t){return this.translateOnAxis(Jc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?or.copy(t):or.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Ms,or,this.up):On.lookAt(or,Ms,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Ui.setFromRotationMatrix(On),this.quaternion.premultiply(Ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(qu)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yu)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,Wu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,Xu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),m=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ve.DEFAULT_UP=new z(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new z,Fn=new z,No=new z,zn=new z,Ni=new z,Oi=new z,Kc=new z,Oo=new z,Fo=new z,zo=new z,ar=!1,qi=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),un.subVectors(t,e),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){un.subVectors(s,e),Fn.subVectors(i,e),No.subVectors(t,e);let a=un.dot(un),o=un.dot(Fn),c=un.dot(No),l=Fn.dot(Fn),h=Fn.dot(No),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,m=(l*c-o*h)*d,x=(a*h-o*c)*d;return r.set(1-m-x,x,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getUV(t,e,i,s,r,a,o,c){return ar===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ar=!0),this.getInterpolation(t,e,i,s,r,a,o,c)}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zn.x),c.addScaledVector(a,zn.y),c.addScaledVector(o,zn.z),c)}static isFrontFacing(t,e,i,s){return un.subVectors(i,e),Fn.subVectors(t,e),un.cross(Fn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),un.cross(Fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return ar===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ar=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ni.subVectors(s,i),Oi.subVectors(r,i),Oo.subVectors(t,i);let c=Ni.dot(Oo),l=Oi.dot(Oo);if(c<=0&&l<=0)return e.copy(i);Fo.subVectors(t,s);let h=Ni.dot(Fo),f=Oi.dot(Fo);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(Ni,a);zo.subVectors(t,r);let m=Ni.dot(zo),x=Oi.dot(zo);if(x>=0&&m<=x)return e.copy(r);let _=m*l-c*x;if(_<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(i).addScaledVector(Oi,o);let p=h*x-m*f;if(p<=0&&f-h>=0&&m-x>=0)return Kc.subVectors(r,s),o=(f-h)/(f-h+(m-x)),e.copy(s).addScaledVector(Kc,o);let u=1/(p+_+d);return a=_*u,o=d*u,e.copy(i).addScaledVector(Ni,a).addScaledVector(Oi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},cr={h:0,s:0,l:0};function Bo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=Na(t,1),e=Fe(e,0,1),i=Fe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Bo(a,r,t+1/3),this.g=Bo(a,r,t),this.b=Bo(a,r,t-1/3)}return ce.toWorkingColorSpace(this,s),this}setStyle(t,e=Ie){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let i=Yl[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Ao(t.r),this.g=Ao(t.g),this.b=Ao(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return ce.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Fe(Ne.r*255,0,255))*65536+Math.round(Fe(Ne.g*255,0,255))*256+Math.round(Fe(Ne.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(Ne.copy(this),e);let i=Ne.r,s=Ne.g,r=Ne.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=Ie){ce.fromWorkingColorSpace(Ne.copy(this),t);let e=Ne.r,i=Ne.g,s=Ne.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(cr);let i=Ts(Yn.h,cr.h,e),s=Ts(Yn.s,cr.s,e),r=Ts(Yn.l,cr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ne=new Wt;Wt.NAMES=Yl;var Zu=0,jn=class extends En{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=Ji,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mi,this.blendDst=gi,this.blendEquation=kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(i.blending=this.blending),this.side!==Sn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==mi&&(i.blendSrc=this.blendSrc),this.blendDst!==gi&&(i.blendDst=this.blendDst),this.blendEquation!==kn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ns=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=La,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ee=new z,lr=new kt,we=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=zc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)lr.fromBufferAttribute(this,e),lr.applyMatrix3(t),this.setXY(e,lr.x,lr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Xi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Be(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),i=Be(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),i=Be(i,this.array),s=Be(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),i=Be(i,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zc&&(t.usage=this.usage),t}};var Fr=class extends we{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var zr=class extends we{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Pe=class extends we{constructor(t,e,i){super(new Float32Array(t),e,i)}};var $u=0,on=new pe,ko=new Ve,Fi=new z,Je=new gn,bs=new gn,Ce=new z,Ge=class n extends En{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ql(t)?zr:Fr)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,i){return on.makeTranslation(t,e,i),this.applyMatrix4(on),this}scale(t,e,i){return on.makeScale(t,e,i),this.applyMatrix4(on),this}lookAt(t){return ko.lookAt(t),ko.updateMatrix(),this.applyMatrix4(ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Pe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ce.addVectors(Je.min,bs.min),Je.expandByPoint(Ce),Ce.addVectors(Je.max,bs.max),Je.expandByPoint(Ce)):(Je.expandByPoint(bs.min),Je.expandByPoint(bs.max))}Je.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ce));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ce.fromBufferAttribute(o,l),c&&(Fi.fromBufferAttribute(t,l),Ce.add(Fi)),s=Math.max(s,i.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let E=0;E<o;E++)l[E]=new z,h[E]=new z;let f=new z,d=new z,m=new z,x=new kt,_=new kt,p=new kt,u=new z,M=new z;function v(E,k,it){f.fromArray(s,E*3),d.fromArray(s,k*3),m.fromArray(s,it*3),x.fromArray(a,E*2),_.fromArray(a,k*2),p.fromArray(a,it*2),d.sub(f),m.sub(f),_.sub(x),p.sub(x);let ut=1/(_.x*p.y-p.x*_.y);isFinite(ut)&&(u.copy(d).multiplyScalar(p.y).addScaledVector(m,-_.y).multiplyScalar(ut),M.copy(m).multiplyScalar(_.x).addScaledVector(d,-p.x).multiplyScalar(ut),l[E].add(u),l[k].add(u),l[it].add(u),h[E].add(M),h[k].add(M),h[it].add(M))}let y=this.groups;y.length===0&&(y=[{start:0,count:i.length}]);for(let E=0,k=y.length;E<k;++E){let it=y[E],ut=it.start,I=it.count;for(let X=ut,L=ut+I;X<L;X+=3)v(i[X+0],i[X+1],i[X+2])}let A=new z,R=new z,P=new z,Y=new z;function S(E){P.fromArray(r,E*3),Y.copy(P);let k=l[E];A.copy(k),A.sub(P.multiplyScalar(P.dot(k))).normalize(),R.crossVectors(Y,k);let ut=R.dot(h[E])<0?-1:1;c[E*4]=A.x,c[E*4+1]=A.y,c[E*4+2]=A.z,c[E*4+3]=ut}for(let E=0,k=y.length;E<k;++E){let it=y[E],ut=it.start,I=it.count;for(let X=ut,L=ut+I;X<L;X+=3)S(i[X+0]),S(i[X+1]),S(i[X+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let s=new z,r=new z,a=new z,o=new z,c=new z,l=new z,h=new z,f=new z;if(t)for(let d=0,m=t.count;d<m;d+=3){let x=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,p),o.add(h),c.add(h),l.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,d=new l.constructor(c.length*h),m=0,x=0;for(let _=0,p=c.length;_<p;_++){o.isInterleavedBufferAttribute?m=c[_]*o.data.stride+o.offset:m=c[_]*h;for(let u=0;u<h;u++)d[x++]=l[m++]}return new we(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let d=l[h],m=t(d,i);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let m=l[f];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,m=f.length;d<m;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jc=new pe,ci=new xi,hr=new wn,Qc=new z,zi=new z,Bi=new z,ki=new z,Ho=new z,ur=new z,fr=new kt,dr=new kt,pr=new kt,tl=new z,el=new z,nl=new z,mr=new z,gr=new z,_e=class extends Ve{constructor(t=new Ge,e=new ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ur.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(Ho.fromBufferAttribute(f,t),a?ur.addScaledVector(Ho,h):ur.addScaledVector(Ho.sub(e),h))}e.add(ur)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hr.copy(i.boundingSphere),hr.applyMatrix4(r),ci.copy(t.ray).recast(t.near),!(hr.containsPoint(ci.origin)===!1&&(ci.intersectSphere(hr,Qc)===null||ci.origin.distanceToSquared(Qc)>(t.far-t.near)**2))&&(jc.copy(r).invert(),ci.copy(t.ray).applyMatrix4(jc),!(i.boundingBox!==null&&ci.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ci)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=d.length;x<_;x++){let p=d[x],u=a[p.materialIndex],M=Math.max(p.start,m.start),v=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let y=M,A=v;y<A;y+=3){let R=o.getX(y),P=o.getX(y+1),Y=o.getX(y+2);s=xr(this,u,t,i,l,h,f,R,P,Y),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=x,u=_;p<u;p+=3){let M=o.getX(p),v=o.getX(p+1),y=o.getX(p+2);s=xr(this,a,t,i,l,h,f,M,v,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,_=d.length;x<_;x++){let p=d[x],u=a[p.materialIndex],M=Math.max(p.start,m.start),v=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let y=M,A=v;y<A;y+=3){let R=y,P=y+1,Y=y+2;s=xr(this,u,t,i,l,h,f,R,P,Y),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let p=x,u=_;p<u;p+=3){let M=p,v=p+1,y=p+2;s=xr(this,a,t,i,l,h,f,M,v,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Ju(n,t,e,i,s,r,a,o){let c;if(t.side===Xe?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Sn,o),c===null)return null;gr.copy(o),gr.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(gr);return l<e.near||l>e.far?null:{distance:l,point:gr.clone(),object:n}}function xr(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,zi),n.getVertexPosition(c,Bi),n.getVertexPosition(l,ki);let h=Ju(n,t,e,i,zi,Bi,ki,mr);if(h){s&&(fr.fromBufferAttribute(s,o),dr.fromBufferAttribute(s,c),pr.fromBufferAttribute(s,l),h.uv=qi.getInterpolation(mr,zi,Bi,ki,fr,dr,pr,new kt)),r&&(fr.fromBufferAttribute(r,o),dr.fromBufferAttribute(r,c),pr.fromBufferAttribute(r,l),h.uv1=qi.getInterpolation(mr,zi,Bi,ki,fr,dr,pr,new kt),h.uv2=h.uv1),a&&(tl.fromBufferAttribute(a,o),el.fromBufferAttribute(a,c),nl.fromBufferAttribute(a,l),h.normal=qi.getInterpolation(mr,zi,Bi,ki,tl,el,nl,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new z,materialIndex:0};qi.getNormal(zi,Bi,ki,f.normal),h.face=f}return h}var Us=class n extends Ge{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],d=0,m=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(f,2));function x(_,p,u,M,v,y,A,R,P,Y,S){let E=y/P,k=A/Y,it=y/2,ut=A/2,I=R/2,X=P+1,L=Y+1,Q=0,j=0,nt=new z;for(let rt=0;rt<L;rt++){let at=rt*k-ut;for(let pt=0;pt<X;pt++){let J=pt*E-it;nt[_]=J*M,nt[p]=at*v,nt[u]=I,l.push(nt.x,nt.y,nt.z),nt[_]=0,nt[p]=0,nt[u]=R>0?1:-1,h.push(nt.x,nt.y,nt.z),f.push(pt/P),f.push(1-rt/Y),Q+=1}}for(let rt=0;rt<Y;rt++)for(let at=0;at<P;at++){let pt=d+at+X*rt,J=d+at+X*(rt+1),et=d+(at+1)+X*(rt+1),xt=d+(at+1)+X*rt;c.push(pt,J,xt),c.push(J,et,xt),j+=6}o.addGroup(m,j,S),m+=j,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function is(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ke(n){let t={};for(let e=0;e<n.length;e++){let i=is(n[e]);for(let s in i)t[s]=i[s]}return t}function Ku(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Zl(n){return n.getRenderTarget()===null?n.outputColorSpace:ce.workingColorSpace}var ju={clone:is,merge:ke},Qu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qu,this.fragmentShader=tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=Ku(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ss=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},He=class extends ss{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ws*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ws*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Hi=-90,Vi=1,ia=class extends Ve{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new He(Hi,Vi,t,e);s.layers=this.layers,this.add(s);let r=new He(Hi,Vi,t,e);r.layers=this.layers,this.add(r);let a=new He(Hi,Vi,t,e);a.layers=this.layers,this.add(a);let o=new He(Hi,Vi,t,e);o.layers=this.layers,this.add(o);let c=new He(Hi,Vi,t,e);c.layers=this.layers,this.add(c);let l=new He(Hi,Vi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Hn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Pr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,d,m),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Br=class extends Qe{constructor(t,e,i,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Qi,super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},sa=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(As("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===pi?Ie:an),this.texture=new Br(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Oe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Us(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xe,blending:$n});r.uniforms.tEquirect.value=e;let a=new _e(s,r),o=e.minFilter;return e.minFilter===Ps&&(e.minFilter=Oe),new ia(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Vo=new z,ef=new z,nf=new ee,Ke=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Vo.subVectors(i,e).cross(ef.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Vo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||nf.getNormalMatrix(t),s=this.coplanarPoint(Vo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},li=new wn,_r=new z,Ns=class{constructor(t=new Ke,e=new Ke,i=new Ke,s=new Ke,r=new Ke,a=new Ke){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hn){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],f=s[6],d=s[7],m=s[8],x=s[9],_=s[10],p=s[11],u=s[12],M=s[13],v=s[14],y=s[15];if(i[0].setComponents(c-r,d-l,p-m,y-u).normalize(),i[1].setComponents(c+r,d+l,p+m,y+u).normalize(),i[2].setComponents(c+a,d+h,p+x,y+M).normalize(),i[3].setComponents(c-a,d-h,p-x,y-M).normalize(),i[4].setComponents(c-o,d-f,p-_,y-v).normalize(),e===Hn)i[5].setComponents(c+o,d+f,p+_,y+v).normalize();else if(e===Pr)i[5].setComponents(o,f,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(t){return li.center.set(0,0,0),li.radius=.7071067811865476,li.applyMatrix4(t.matrixWorld),this.intersectsSphere(li)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(_r.x=s.normal.x>0?t.max.x:t.min.x,_r.y=s.normal.y>0?t.max.y:t.min.y,_r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_r)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $l(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function sf(n,t){let e=t.isWebGL2,i=new WeakMap;function s(l,h){let f=l.array,d=l.usage,m=f.byteLength,x=n.createBuffer();n.bindBuffer(h,x),n.bufferData(h,f,d),l.onUploadCallback();let _;if(f instanceof Float32Array)_=n.FLOAT;else if(f instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)_=n.SHORT;else if(f instanceof Uint32Array)_=n.UNSIGNED_INT;else if(f instanceof Int32Array)_=n.INT;else if(f instanceof Int8Array)_=n.BYTE;else if(f instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:_,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:m}}function r(l,h,f){let d=h.array,m=h._updateRange,x=h.updateRanges;if(n.bindBuffer(f,l),m.count===-1&&x.length===0&&n.bufferSubData(f,0,d),x.length!==0){for(let _=0,p=x.length;_<p;_++){let u=x[_];e?n.bufferSubData(f,u.start*d.BYTES_PER_ELEMENT,d,u.start,u.count):n.bufferSubData(f,u.start*d.BYTES_PER_ELEMENT,d.subarray(u.start,u.start+u.count))}h.clearUpdateRanges()}m.count!==-1&&(e?n.bufferSubData(f,m.offset*d.BYTES_PER_ELEMENT,d,m.offset,m.count):n.bufferSubData(f,m.offset*d.BYTES_PER_ELEMENT,d.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(n.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=i.get(l);(!d||d.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let f=i.get(l);if(f===void 0)i.set(l,s(l,h));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,l,h),f.version=l.version}}return{get:a,remove:o,update:c}}var Tn=class n extends Ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,f=t/o,d=e/c,m=[],x=[],_=[],p=[];for(let u=0;u<h;u++){let M=u*d-a;for(let v=0;v<l;v++){let y=v*f-r;x.push(y,-M,0),_.push(0,0,1),p.push(v/o),p.push(1-u/c)}}for(let u=0;u<c;u++)for(let M=0;M<o;M++){let v=M+l*u,y=M+l*(u+1),A=M+1+l*(u+1),R=M+1+l*u;m.push(v,y,R),m.push(y,A,R)}this.setIndex(m),this.setAttribute("position",new Pe(x,3)),this.setAttribute("normal",new Pe(_,3)),this.setAttribute("uv",new Pe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},rf=`#ifdef USE_ALPHAHASH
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
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ed=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wd=`#ifndef FLAT_SHADED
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
}`,Ep=`#define NORMAL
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
}`,wp=`#define NORMAL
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
}`,jt={alphahash_fragment:rf,alphahash_pars_fragment:of,alphamap_fragment:af,alphamap_pars_fragment:cf,alphatest_fragment:lf,alphatest_pars_fragment:hf,aomap_fragment:uf,aomap_pars_fragment:ff,batching_pars_vertex:df,batching_vertex:pf,begin_vertex:mf,beginnormal_vertex:gf,bsdfs:xf,iridescence_fragment:_f,bumpmap_pars_fragment:vf,clipping_planes_fragment:yf,clipping_planes_pars_fragment:Mf,clipping_planes_pars_vertex:bf,clipping_planes_vertex:Sf,color_fragment:Ef,color_pars_fragment:wf,color_pars_vertex:Tf,color_vertex:Af,common:Rf,cube_uv_reflection_fragment:Cf,defaultnormal_vertex:Pf,displacementmap_pars_vertex:Lf,displacementmap_vertex:If,emissivemap_fragment:Df,emissivemap_pars_fragment:Uf,colorspace_fragment:Nf,colorspace_pars_fragment:Of,envmap_fragment:Ff,envmap_common_pars_fragment:zf,envmap_pars_fragment:Bf,envmap_pars_vertex:kf,envmap_physical_pars_fragment:jf,envmap_vertex:Hf,fog_vertex:Vf,fog_pars_vertex:Gf,fog_fragment:Wf,fog_pars_fragment:Xf,gradientmap_pars_fragment:qf,lightmap_fragment:Yf,lightmap_pars_fragment:Zf,lights_lambert_fragment:$f,lights_lambert_pars_fragment:Jf,lights_pars_begin:Kf,lights_toon_fragment:Qf,lights_toon_pars_fragment:td,lights_phong_fragment:ed,lights_phong_pars_fragment:nd,lights_physical_fragment:id,lights_physical_pars_fragment:sd,lights_fragment_begin:rd,lights_fragment_maps:od,lights_fragment_end:ad,logdepthbuf_fragment:cd,logdepthbuf_pars_fragment:ld,logdepthbuf_pars_vertex:hd,logdepthbuf_vertex:ud,map_fragment:fd,map_pars_fragment:dd,map_particle_fragment:pd,map_particle_pars_fragment:md,metalnessmap_fragment:gd,metalnessmap_pars_fragment:xd,morphcolor_vertex:_d,morphnormal_vertex:vd,morphtarget_pars_vertex:yd,morphtarget_vertex:Md,normal_fragment_begin:bd,normal_fragment_maps:Sd,normal_pars_fragment:Ed,normal_pars_vertex:wd,normal_vertex:Td,normalmap_pars_fragment:Ad,clearcoat_normal_fragment_begin:Rd,clearcoat_normal_fragment_maps:Cd,clearcoat_pars_fragment:Pd,iridescence_pars_fragment:Ld,opaque_fragment:Id,packing:Dd,premultiplied_alpha_fragment:Ud,project_vertex:Nd,dithering_fragment:Od,dithering_pars_fragment:Fd,roughnessmap_fragment:zd,roughnessmap_pars_fragment:Bd,shadowmap_pars_fragment:kd,shadowmap_pars_vertex:Hd,shadowmap_vertex:Vd,shadowmask_pars_fragment:Gd,skinbase_vertex:Wd,skinning_pars_vertex:Xd,skinning_vertex:qd,skinnormal_vertex:Yd,specularmap_fragment:Zd,specularmap_pars_fragment:$d,tonemapping_fragment:Jd,tonemapping_pars_fragment:Kd,transmission_fragment:jd,transmission_pars_fragment:Qd,uv_pars_fragment:tp,uv_pars_vertex:ep,uv_vertex:np,worldpos_vertex:ip,background_vert:sp,background_frag:rp,backgroundCube_vert:op,backgroundCube_frag:ap,cube_vert:cp,cube_frag:lp,depth_vert:hp,depth_frag:up,distanceRGBA_vert:fp,distanceRGBA_frag:dp,equirect_vert:pp,equirect_frag:mp,linedashed_vert:gp,linedashed_frag:xp,meshbasic_vert:_p,meshbasic_frag:vp,meshlambert_vert:yp,meshlambert_frag:Mp,meshmatcap_vert:bp,meshmatcap_frag:Sp,meshnormal_vert:Ep,meshnormal_frag:wp,meshphong_vert:Tp,meshphong_frag:Ap,meshphysical_vert:Rp,meshphysical_frag:Cp,meshtoon_vert:Pp,meshtoon_frag:Lp,points_vert:Ip,points_frag:Dp,shadow_vert:Up,shadow_frag:Np,sprite_vert:Op,sprite_frag:Fp},Mt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Mn={basic:{uniforms:ke([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:ke([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:ke([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:ke([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:ke([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:ke([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:ke([Mt.points,Mt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:ke([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:ke([Mt.common,Mt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:ke([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:ke([Mt.sprite,Mt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:ke([Mt.common,Mt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:ke([Mt.lights,Mt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Mn.physical={uniforms:ke([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var vr={r:0,b:0,g:0};function zp(n,t,e,i,s,r,a){let o=new Wt(0),c=r===!0?0:1,l,h,f=null,d=0,m=null;function x(p,u){let M=!1,v=u.isScene===!0?u.background:null;v&&v.isTexture&&(v=(u.backgroundBlurriness>0?e:t).get(v)),v===null?_(o,c):v&&v.isColor&&(_(v,1),M=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===$r)?(h===void 0&&(h=new _e(new Us(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:is(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=ce.getTransfer(v.colorSpace)!==fe,(f!==v||d!==v.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,f=v,d=v.version,m=n.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new _e(new Tn(2,2),new ze({name:"BackgroundMaterial",uniforms:is(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,l.material.toneMapped=ce.getTransfer(v.colorSpace)!==fe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,f=v,d=v.version,m=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function _(p,u){p.getRGB(vr,Zl(n)),i.buffers.color.setClear(vr.r,vr.g,vr.b,u,a)}return{getClearColor:function(){return o},setClearColor:function(p,u=1){o.set(p),c=u,_(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,_(o,c)},render:x}}function Bp(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},c=p(null),l=c,h=!1;function f(I,X,L,Q,j){let nt=!1;if(a){let rt=_(Q,L,X);l!==rt&&(l=rt,m(l.object)),nt=u(I,Q,L,j),nt&&M(I,Q,L,j)}else{let rt=X.wireframe===!0;(l.geometry!==Q.id||l.program!==L.id||l.wireframe!==rt)&&(l.geometry=Q.id,l.program=L.id,l.wireframe=rt,nt=!0)}j!==null&&e.update(j,n.ELEMENT_ARRAY_BUFFER),(nt||h)&&(h=!1,Y(I,X,L,Q),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function m(I){return i.isWebGL2?n.bindVertexArray(I):r.bindVertexArrayOES(I)}function x(I){return i.isWebGL2?n.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function _(I,X,L){let Q=L.wireframe===!0,j=o[I.id];j===void 0&&(j={},o[I.id]=j);let nt=j[X.id];nt===void 0&&(nt={},j[X.id]=nt);let rt=nt[Q];return rt===void 0&&(rt=p(d()),nt[Q]=rt),rt}function p(I){let X=[],L=[],Q=[];for(let j=0;j<s;j++)X[j]=0,L[j]=0,Q[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:L,attributeDivisors:Q,object:I,attributes:{},index:null}}function u(I,X,L,Q){let j=l.attributes,nt=X.attributes,rt=0,at=L.getAttributes();for(let pt in at)if(at[pt].location>=0){let et=j[pt],xt=nt[pt];if(xt===void 0&&(pt==="instanceMatrix"&&I.instanceMatrix&&(xt=I.instanceMatrix),pt==="instanceColor"&&I.instanceColor&&(xt=I.instanceColor)),et===void 0||et.attribute!==xt||xt&&et.data!==xt.data)return!0;rt++}return l.attributesNum!==rt||l.index!==Q}function M(I,X,L,Q){let j={},nt=X.attributes,rt=0,at=L.getAttributes();for(let pt in at)if(at[pt].location>=0){let et=nt[pt];et===void 0&&(pt==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),pt==="instanceColor"&&I.instanceColor&&(et=I.instanceColor));let xt={};xt.attribute=et,et&&et.data&&(xt.data=et.data),j[pt]=xt,rt++}l.attributes=j,l.attributesNum=rt,l.index=Q}function v(){let I=l.newAttributes;for(let X=0,L=I.length;X<L;X++)I[X]=0}function y(I){A(I,0)}function A(I,X){let L=l.newAttributes,Q=l.enabledAttributes,j=l.attributeDivisors;L[I]=1,Q[I]===0&&(n.enableVertexAttribArray(I),Q[I]=1),j[I]!==X&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,X),j[I]=X)}function R(){let I=l.newAttributes,X=l.enabledAttributes;for(let L=0,Q=X.length;L<Q;L++)X[L]!==I[L]&&(n.disableVertexAttribArray(L),X[L]=0)}function P(I,X,L,Q,j,nt,rt){rt===!0?n.vertexAttribIPointer(I,X,L,j,nt):n.vertexAttribPointer(I,X,L,Q,j,nt)}function Y(I,X,L,Q){if(i.isWebGL2===!1&&(I.isInstancedMesh||Q.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let j=Q.attributes,nt=L.getAttributes(),rt=X.defaultAttributeValues;for(let at in nt){let pt=nt[at];if(pt.location>=0){let J=j[at];if(J===void 0&&(at==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),at==="instanceColor"&&I.instanceColor&&(J=I.instanceColor)),J!==void 0){let et=J.normalized,xt=J.itemSize,Lt=e.get(J);if(Lt===void 0)continue;let Tt=Lt.buffer,Vt=Lt.type,Ht=Lt.bytesPerElement,It=i.isWebGL2===!0&&(Vt===n.INT||Vt===n.UNSIGNED_INT||J.gpuType===Nl);if(J.isInterleavedBufferAttribute){let $t=J.data,K=$t.stride,le=J.offset;if($t.isInstancedInterleavedBuffer){for(let Nt=0;Nt<pt.locationSize;Nt++)A(pt.location+Nt,$t.meshPerAttribute);I.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=$t.meshPerAttribute*$t.count)}else for(let Nt=0;Nt<pt.locationSize;Nt++)y(pt.location+Nt);n.bindBuffer(n.ARRAY_BUFFER,Tt);for(let Nt=0;Nt<pt.locationSize;Nt++)P(pt.location+Nt,xt/pt.locationSize,Vt,et,K*Ht,(le+xt/pt.locationSize*Nt)*Ht,It)}else{if(J.isInstancedBufferAttribute){for(let $t=0;$t<pt.locationSize;$t++)A(pt.location+$t,J.meshPerAttribute);I.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let $t=0;$t<pt.locationSize;$t++)y(pt.location+$t);n.bindBuffer(n.ARRAY_BUFFER,Tt);for(let $t=0;$t<pt.locationSize;$t++)P(pt.location+$t,xt/pt.locationSize,Vt,et,xt*Ht,xt/pt.locationSize*$t*Ht,It)}}else if(rt!==void 0){let et=rt[at];if(et!==void 0)switch(et.length){case 2:n.vertexAttrib2fv(pt.location,et);break;case 3:n.vertexAttrib3fv(pt.location,et);break;case 4:n.vertexAttrib4fv(pt.location,et);break;default:n.vertexAttrib1fv(pt.location,et)}}}}R()}function S(){it();for(let I in o){let X=o[I];for(let L in X){let Q=X[L];for(let j in Q)x(Q[j].object),delete Q[j];delete X[L]}delete o[I]}}function E(I){if(o[I.id]===void 0)return;let X=o[I.id];for(let L in X){let Q=X[L];for(let j in Q)x(Q[j].object),delete Q[j];delete X[L]}delete o[I.id]}function k(I){for(let X in o){let L=o[X];if(L[I.id]===void 0)continue;let Q=L[I.id];for(let j in Q)x(Q[j].object),delete Q[j];delete L[I.id]}}function it(){ut(),h=!0,l!==c&&(l=c,m(l.object))}function ut(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:f,reset:it,resetDefaultState:ut,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:k,initAttributes:v,enableAttribute:y,disableUnusedAttributes:R}}function kp(n,t,e,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,f){n.drawArrays(r,h,f),e.update(f,r,1)}function c(h,f,d){if(d===0)return;let m,x;if(s)m=n,x="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[x](r,h,f,d),e.update(f,r,d)}function l(h,f,d){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<d;x++)this.render(h[x],f[x]);else{m.multiDrawArraysWEBGL(r,h,0,f,0,d);let x=0;for(let _=0;_<d;_++)x+=f[_];e.update(x,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function Hp(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),u=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,y=a||t.has("OES_texture_float"),A=v&&y,R=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:p,maxVaryings:u,maxFragmentUniforms:M,vertexTextures:v,floatFragmentTextures:y,floatVertexTextures:A,maxSamples:R}}function Vp(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ke,o=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||i!==0||s;return s=d,i=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,m){let x=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,u=n.get(f);if(!s||x===null||x.length===0||r&&!p)r?h(null):l();else{let M=r?0:i,v=M*4,y=u.clippingState||null;c.value=y,y=h(x,d,v,m);for(let A=0;A!==v;++A)y[A]=e[A];u.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,m,x){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=c.value,x!==!0||p===null){let u=m+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<u)&&(p=new Float32Array(u));for(let v=0,y=m;v!==_;++v,y+=4)a.copy(f[v]).applyMatrix4(M,o),a.normal.toArray(p,y),p[y+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Gp(n){let t=new WeakMap;function e(a,o){return o===Jo?a.mapping=Qi:o===Ko&&(a.mapping=ts),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Jo||o===Ko)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new sa(c.height/2);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var kr=class extends ss{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yi=4,il=[.125,.215,.35,.446,.526,.582],ui=20,Go=new kr,sl=new Wt,Wo=null,Xo=0,qo=0,hi=(1+Math.sqrt(5))/2,Gi=1/hi,rl=[new z(1,1,1),new z(-1,1,1),new z(1,1,-1),new z(-1,1,-1),new z(0,hi,Gi),new z(0,hi,-Gi),new z(Gi,0,hi),new z(-Gi,0,hi),new z(hi,Gi,0),new z(-hi,Gi,0)],Hr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Wo=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=al(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wo,Xo,qo),t.scissorTest=!1,yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wo=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Oe,minFilter:Oe,generateMipmaps:!1,type:Ls,format:dn,colorSpace:pn,depthBuffer:!1},s=ol(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ol(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wp(r)),this._blurMaterial=Xp(r,t,e)}return s}_compileMaterial(t){let e=new _e(this._lodPlanes[0],t);this._renderer.compile(e,Go)}_sceneToCubeUV(t,e,i,s){let o=new He(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(sl),h.toneMapping=Jn,h.autoClear=!1;let m=new ns({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),x=new _e(new Us,m),_=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,_=!0):(m.color.copy(sl),_=!0);for(let u=0;u<6;u++){let M=u%3;M===0?(o.up.set(0,c[u],0),o.lookAt(l[u],0,0)):M===1?(o.up.set(0,0,c[u]),o.lookAt(0,l[u],0)):(o.up.set(0,c[u],0),o.lookAt(0,0,l[u]));let v=this._cubeSize;yr(s,M*v,u>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(x,o),h.render(t,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Qi||t.mapping===ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=al());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new _e(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;yr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Go)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=rl[(s-1)%rl.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new _e(this._lodPlanes[s],l),d=l.uniforms,m=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ui-1),_=r/x,p=isFinite(r)?1+Math.floor(h*_):ui;p>ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ui}`);let u=[],M=0;for(let P=0;P<ui;++P){let Y=P/_,S=Math.exp(-Y*Y/2);u.push(S),P===0?M+=S:P<p&&(M+=2*S)}for(let P=0;P<u.length;P++)u[P]=u[P]/M;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=u,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-i;let y=this._sizeLods[s],A=3*y*(s>v-Yi?s-v+Yi:0),R=4*(this._cubeSize-y);yr(e,A,R,3*y,2*y),c.setRenderTarget(e),c.render(f,Go)}};function Wp(n){let t=[],e=[],i=[],s=n,r=n-Yi+1+il.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>n-Yi?c=il[a-n+Yi-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,x=6,_=3,p=2,u=1,M=new Float32Array(_*x*m),v=new Float32Array(p*x*m),y=new Float32Array(u*x*m);for(let R=0;R<m;R++){let P=R%3*2/3-1,Y=R>2?0:-1,S=[P,Y,0,P+2/3,Y,0,P+2/3,Y+1,0,P,Y,0,P+2/3,Y+1,0,P,Y+1,0];M.set(S,_*x*R),v.set(d,p*x*R);let E=[R,R,R,R,R,R];y.set(E,u*x*R)}let A=new Ge;A.setAttribute("position",new we(M,_)),A.setAttribute("uv",new we(v,p)),A.setAttribute("faceIndex",new we(y,u)),t.push(A),s>Yi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ol(n,t,e){let i=new mn(n,t,e);return i.texture.mapping=$r,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Xp(n,t,e){let i=new Float32Array(ui),s=new z(0,1,0);return new ze({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Oa(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function al(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oa(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function cl(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Oa(){return`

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
	`}function qp(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===Jo||c===Ko,h=c===Qi||c===ts;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let f=t.get(o);return e===null&&(e=new Hr(n)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),t.set(o,f),f.texture}else{if(t.has(o))return t.get(o).texture;{let f=o.image;if(l&&f&&f.height>0||h&&f&&s(f)){e===null&&(e=new Hr(n));let d=l?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Yp(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Zp(n,t,e,i){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let _=d.morphAttributes[x];for(let p=0,u=_.length;p<u;p++)t.remove(_[p])}d.removeEventListener("dispose",a),delete s[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let x in d)t.update(d[x],n.ARRAY_BUFFER);let m=f.morphAttributes;for(let x in m){let _=m[x];for(let p=0,u=_.length;p<u;p++)t.update(_[p],n.ARRAY_BUFFER)}}function l(f){let d=[],m=f.index,x=f.attributes.position,_=0;if(m!==null){let M=m.array;_=m.version;for(let v=0,y=M.length;v<y;v+=3){let A=M[v+0],R=M[v+1],P=M[v+2];d.push(A,R,R,P,P,A)}}else if(x!==void 0){let M=x.array;_=x.version;for(let v=0,y=M.length/3-1;v<y;v+=3){let A=v+0,R=v+1,P=v+2;d.push(A,R,R,P,P,A)}}else return;let p=new(ql(d)?zr:Fr)(d,1);p.version=_;let u=r.get(f);u&&t.remove(u),r.set(f,p)}function h(f){let d=r.get(f);if(d){let m=f.index;m!==null&&d.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function $p(n,t,e,i){let s=i.isWebGL2,r;function a(m){r=m}let o,c;function l(m){o=m.type,c=m.bytesPerElement}function h(m,x){n.drawElements(r,x,o,m*c),e.update(x,r,1)}function f(m,x,_){if(_===0)return;let p,u;if(s)p=n,u="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[u](r,x,o,m*c,_),e.update(x,r,_)}function d(m,x,_){if(_===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<_;u++)this.render(m[u]/c,x[u]);else{p.multiDrawElementsWEBGL(r,x,0,o,m,0,_);let u=0;for(let M=0;M<_;M++)u+=x[M];e.update(u,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=f,this.renderMultiDraw=d}function Jp(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Kp(n,t){return n[0]-t[0]}function jp(n,t){return Math.abs(t[1])-Math.abs(n[1])}function Qp(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,a=new Se,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,f){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=m!==void 0?m.length:0,_=r.get(h);if(_===void 0||_.count!==x){let I=function(){it.dispose(),r.delete(h),h.removeEventListener("dispose",I)};_!==void 0&&_.texture.dispose();let M=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],P=h.morphAttributes.color||[],Y=0;M===!0&&(Y=1),v===!0&&(Y=2),y===!0&&(Y=3);let S=h.attributes.position.count*Y,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let k=new Float32Array(S*E*4*x),it=new Nr(k,S,E,x);it.type=Zn,it.needsUpdate=!0;let ut=Y*4;for(let X=0;X<x;X++){let L=A[X],Q=R[X],j=P[X],nt=S*E*4*X;for(let rt=0;rt<L.count;rt++){let at=rt*ut;M===!0&&(a.fromBufferAttribute(L,rt),k[nt+at+0]=a.x,k[nt+at+1]=a.y,k[nt+at+2]=a.z,k[nt+at+3]=0),v===!0&&(a.fromBufferAttribute(Q,rt),k[nt+at+4]=a.x,k[nt+at+5]=a.y,k[nt+at+6]=a.z,k[nt+at+7]=0),y===!0&&(a.fromBufferAttribute(j,rt),k[nt+at+8]=a.x,k[nt+at+9]=a.y,k[nt+at+10]=a.z,k[nt+at+11]=j.itemSize===4?a.w:1)}}_={count:x,texture:it,size:new kt(S,E)},r.set(h,_),h.addEventListener("dispose",I)}let p=0;for(let M=0;M<d.length;M++)p+=d[M];let u=h.morphTargetsRelative?1:1-p;f.getUniforms().setValue(n,"morphTargetBaseInfluence",u),f.getUniforms().setValue(n,"morphTargetInfluences",d),f.getUniforms().setValue(n,"morphTargetsTexture",_.texture,e),f.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}else{let m=d===void 0?0:d.length,x=i[h.id];if(x===void 0||x.length!==m){x=[];for(let v=0;v<m;v++)x[v]=[v,0];i[h.id]=x}for(let v=0;v<m;v++){let y=x[v];y[0]=v,y[1]=d[v]}x.sort(jp);for(let v=0;v<8;v++)v<m&&x[v][1]?(o[v][0]=x[v][0],o[v][1]=x[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Kp);let _=h.morphAttributes.position,p=h.morphAttributes.normal,u=0;for(let v=0;v<8;v++){let y=o[v],A=y[0],R=y[1];A!==Number.MAX_SAFE_INTEGER&&R?(_&&h.getAttribute("morphTarget"+v)!==_[A]&&h.setAttribute("morphTarget"+v,_[A]),p&&h.getAttribute("morphNormal"+v)!==p[A]&&h.setAttribute("morphNormal"+v,p[A]),s[v]=R,u+=R):(_&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),p&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let M=h.morphTargetsRelative?1:1-u;f.getUniforms().setValue(n,"morphTargetBaseInfluence",M),f.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function tm(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var rs=class extends Qe{constructor(t,e,i,s,r,a,o,c,l,h){if(h=h!==void 0?h:di,h!==di&&h!==es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===di&&(i=bn),i===void 0&&h===es&&(i=fi),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Le,this.minFilter=c!==void 0?c:Le,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Jl=new Qe,Kl=new rs(1,1);Kl.compareFunction=Wl;var jl=new Nr,Ql=new na,th=new Br,ll=[],hl=[],ul=new Float32Array(16),fl=new Float32Array(9),dl=new Float32Array(4);function hs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=ll[s];if(r===void 0&&(r=new Float32Array(s),ll[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Te(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ae(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Kr(n,t){let e=hl[t];e===void 0&&(e=new Int32Array(t),hl[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function em(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function nm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;n.uniform2fv(this.addr,t),Ae(e,t)}}function im(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;n.uniform3fv(this.addr,t),Ae(e,t)}}function sm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;n.uniform4fv(this.addr,t),Ae(e,t)}}function rm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,i))return;dl.set(i),n.uniformMatrix2fv(this.addr,!1,dl),Ae(e,i)}}function om(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,i))return;fl.set(i),n.uniformMatrix3fv(this.addr,!1,fl),Ae(e,i)}}function am(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,i))return;ul.set(i),n.uniformMatrix4fv(this.addr,!1,ul),Ae(e,i)}}function cm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function lm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;n.uniform2iv(this.addr,t),Ae(e,t)}}function hm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;n.uniform3iv(this.addr,t),Ae(e,t)}}function um(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;n.uniform4iv(this.addr,t),Ae(e,t)}}function fm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function dm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;n.uniform2uiv(this.addr,t),Ae(e,t)}}function pm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;n.uniform3uiv(this.addr,t),Ae(e,t)}}function mm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;n.uniform4uiv(this.addr,t),Ae(e,t)}}function gm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Kl:Jl;e.setTexture2D(t||r,s)}function xm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ql,s)}function _m(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||th,s)}function vm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||jl,s)}function ym(n){switch(n){case 5126:return em;case 35664:return nm;case 35665:return im;case 35666:return sm;case 35674:return rm;case 35675:return om;case 35676:return am;case 5124:case 35670:return cm;case 35667:case 35671:return lm;case 35668:case 35672:return hm;case 35669:case 35673:return um;case 5125:return fm;case 36294:return dm;case 36295:return pm;case 36296:return mm;case 35678:case 36198:case 36298:case 36306:case 35682:return gm;case 35679:case 36299:case 36307:return xm;case 35680:case 36300:case 36308:case 36293:return _m;case 36289:case 36303:case 36311:case 36292:return vm}}function Mm(n,t){n.uniform1fv(this.addr,t)}function bm(n,t){let e=hs(t,this.size,2);n.uniform2fv(this.addr,e)}function Sm(n,t){let e=hs(t,this.size,3);n.uniform3fv(this.addr,e)}function Em(n,t){let e=hs(t,this.size,4);n.uniform4fv(this.addr,e)}function wm(n,t){let e=hs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Tm(n,t){let e=hs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Am(n,t){let e=hs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Rm(n,t){n.uniform1iv(this.addr,t)}function Cm(n,t){n.uniform2iv(this.addr,t)}function Pm(n,t){n.uniform3iv(this.addr,t)}function Lm(n,t){n.uniform4iv(this.addr,t)}function Im(n,t){n.uniform1uiv(this.addr,t)}function Dm(n,t){n.uniform2uiv(this.addr,t)}function Um(n,t){n.uniform3uiv(this.addr,t)}function Nm(n,t){n.uniform4uiv(this.addr,t)}function Om(n,t,e){let i=this.cache,s=t.length,r=Kr(e,s);Te(i,r)||(n.uniform1iv(this.addr,r),Ae(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Jl,r[a])}function Fm(n,t,e){let i=this.cache,s=t.length,r=Kr(e,s);Te(i,r)||(n.uniform1iv(this.addr,r),Ae(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ql,r[a])}function zm(n,t,e){let i=this.cache,s=t.length,r=Kr(e,s);Te(i,r)||(n.uniform1iv(this.addr,r),Ae(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||th,r[a])}function Bm(n,t,e){let i=this.cache,s=t.length,r=Kr(e,s);Te(i,r)||(n.uniform1iv(this.addr,r),Ae(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||jl,r[a])}function km(n){switch(n){case 5126:return Mm;case 35664:return bm;case 35665:return Sm;case 35666:return Em;case 35674:return wm;case 35675:return Tm;case 35676:return Am;case 5124:case 35670:return Rm;case 35667:case 35671:return Cm;case 35668:case 35672:return Pm;case 35669:case 35673:return Lm;case 5125:return Im;case 36294:return Dm;case 36295:return Um;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Om;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return zm;case 36289:case 36303:case 36311:case 36292:return Bm}}var ra=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ym(e.type)}},oa=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=km(e.type)}},aa=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Yo=/(\w+)(\])?(\[|\.)?/g;function pl(n,t){n.seq.push(t),n.map[t.id]=t}function Hm(n,t,e){let i=n.name,s=i.length;for(Yo.lastIndex=0;;){let r=Yo.exec(i),a=Yo.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){pl(e,l===void 0?new ra(o,n,t):new oa(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new aa(o),pl(e,f)),e=f}}}var ji=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Hm(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function ml(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Vm=37297,Gm=0;function Wm(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function Xm(n){let t=ce.getPrimaries(ce.workingColorSpace),e=ce.getPrimaries(n),i;switch(t===e?i="":t===Cr&&e===Rr?i="LinearDisplayP3ToLinearSRGB":t===Rr&&e===Cr&&(i="LinearSRGBToLinearDisplayP3"),n){case pn:case Jr:return[i,"LinearTransferOETF"];case Ie:case Ua:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function gl(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Wm(n.getShaderSource(t),a)}else return s}function qm(n,t){let e=Xm(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Ym(n,t){let e;switch(t){case jh:e="Linear";break;case Qh:e="Reinhard";break;case tu:e="OptimizedCineon";break;case eu:e="ACESFilmic";break;case iu:e="AgX";break;case nu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Zm(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Zi).join(`
`)}function $m(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Zi).join(`
`)}function Jm(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Km(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Zi(n){return n!==""}function xl(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _l(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ca(n){return n.replace(jm,t0)}var Qm=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function t0(n,t){let e=jt[t];if(e===void 0){let i=Qm.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ca(e)}var e0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vl(n){return n.replace(e0,n0)}function n0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yl(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function i0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Zr?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ch?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Bn&&(t="SHADOWMAP_TYPE_VSM"),t}function s0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Qi:case ts:t="ENVMAP_TYPE_CUBE";break;case $r:t="ENVMAP_TYPE_CUBE_UV";break}return t}function r0(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ts&&(t="ENVMAP_MODE_REFRACTION"),t}function o0(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case La:t="ENVMAP_BLENDING_MULTIPLY";break;case Jh:t="ENVMAP_BLENDING_MIX";break;case Kh:t="ENVMAP_BLENDING_ADD";break}return t}function a0(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function c0(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=i0(e),l=s0(e),h=r0(e),f=o0(e),d=a0(e),m=e.isWebGL2?"":Zm(e),x=$m(e),_=Jm(r),p=s.createProgram(),u,M,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Zi).join(`
`),u.length>0&&(u+=`
`),M=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Zi).join(`
`),M.length>0&&(M+=`
`)):(u=[yl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zi).join(`
`),M=[m,yl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?jt.tonemapping_pars_fragment:"",e.toneMapping!==Jn?Ym("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,qm("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zi).join(`
`)),a=ca(a),a=xl(a,e),a=_l(a,e),o=ca(o),o=xl(o,e),o=_l(o,e),a=vl(a),o=vl(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,u=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,M=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let y=v+u+a,A=v+M+o,R=ml(s,s.VERTEX_SHADER,y),P=ml(s,s.FRAGMENT_SHADER,A);s.attachShader(p,R),s.attachShader(p,P),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function Y(it){if(n.debug.checkShaderErrors){let ut=s.getProgramInfoLog(p).trim(),I=s.getShaderInfoLog(R).trim(),X=s.getShaderInfoLog(P).trim(),L=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,R,P);else{let j=gl(s,R,"vertex"),nt=gl(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+ut+`
`+j+`
`+nt)}else ut!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ut):(I===""||X==="")&&(Q=!1);Q&&(it.diagnostics={runnable:L,programLog:ut,vertexShader:{log:I,prefix:u},fragmentShader:{log:X,prefix:M}})}s.deleteShader(R),s.deleteShader(P),S=new ji(s,p),E=Km(s,p)}let S;this.getUniforms=function(){return S===void 0&&Y(this),S};let E;this.getAttributes=function(){return E===void 0&&Y(this),E};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(p,Vm)),k},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gm++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=R,this.fragmentShader=P,this}var l0=0,la=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ha(t),e.set(t,i)),i}},ha=class{constructor(t){this.id=l0++,this.code=t,this.usedTimes=0}};function h0(n,t,e,i,s,r,a){let o=new Ds,c=new la,l=[],h=s.isWebGL2,f=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return S===0?"uv":`uv${S}`}function p(S,E,k,it,ut){let I=it.fog,X=ut.geometry,L=S.isMeshStandardMaterial?it.environment:null,Q=(S.isMeshStandardMaterial?e:t).get(S.envMap||L),j=Q&&Q.mapping===$r?Q.image.height:null,nt=x[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));let rt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,at=rt!==void 0?rt.length:0,pt=0;X.morphAttributes.position!==void 0&&(pt=1),X.morphAttributes.normal!==void 0&&(pt=2),X.morphAttributes.color!==void 0&&(pt=3);let J,et,xt,Lt;if(nt){let he=Mn[nt];J=he.vertexShader,et=he.fragmentShader}else J=S.vertexShader,et=S.fragmentShader,c.update(S),xt=c.getVertexShaderID(S),Lt=c.getFragmentShaderID(S);let Tt=n.getRenderTarget(),Vt=ut.isInstancedMesh===!0,Ht=ut.isBatchedMesh===!0,It=!!S.map,$t=!!S.matcap,K=!!Q,le=!!S.aoMap,Nt=!!S.lightMap,Dt=!!S.bumpMap,At=!!S.normalMap,oe=!!S.displacementMap,Gt=!!S.emissiveMap,C=!!S.metalnessMap,g=!!S.roughnessMap,T=S.anisotropy>0,U=S.clearcoat>0,O=S.iridescence>0,F=S.sheen>0,st=S.transmission>0,q=T&&!!S.anisotropyMap,tt=U&&!!S.clearcoatMap,ct=U&&!!S.clearcoatNormalMap,ht=U&&!!S.clearcoatRoughnessMap,Z=O&&!!S.iridescenceMap,dt=O&&!!S.iridescenceThicknessMap,w=F&&!!S.sheenColorMap,V=F&&!!S.sheenRoughnessMap,lt=!!S.specularMap,ot=!!S.specularColorMap,yt=!!S.specularIntensityMap,St=st&&!!S.transmissionMap,Rt=st&&!!S.thicknessMap,Ct=!!S.gradientMap,gt=!!S.alphaMap,D=S.alphaTest>0,ft=!!S.alphaHash,mt=!!S.extensions,Pt=!!X.attributes.uv1,wt=!!X.attributes.uv2,qt=!!X.attributes.uv3,Ot=Jn;return S.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(Ot=n.toneMapping),{isWebGL2:h,shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:J,fragmentShader:et,defines:S.defines,customVertexShaderID:xt,customFragmentShaderID:Lt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Ht,instancing:Vt,instancingColor:Vt&&ut.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Tt===null?n.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:pn,map:It,matcap:$t,envMap:K,envMapMode:K&&Q.mapping,envMapCubeUVHeight:j,aoMap:le,lightMap:Nt,bumpMap:Dt,normalMap:At,displacementMap:d&&oe,emissiveMap:Gt,normalMapObjectSpace:At&&S.normalMapType===pu,normalMapTangentSpace:At&&S.normalMapType===Gl,metalnessMap:C,roughnessMap:g,anisotropy:T,anisotropyMap:q,clearcoat:U,clearcoatMap:tt,clearcoatNormalMap:ct,clearcoatRoughnessMap:ht,iridescence:O,iridescenceMap:Z,iridescenceThicknessMap:dt,sheen:F,sheenColorMap:w,sheenRoughnessMap:V,specularMap:lt,specularColorMap:ot,specularIntensityMap:yt,transmission:st,transmissionMap:St,thicknessMap:Rt,gradientMap:Ct,opaque:S.transparent===!1&&S.blending===Ji,alphaMap:gt,alphaTest:D,alphaHash:ft,combine:S.combine,mapUv:It&&_(S.map.channel),aoMapUv:le&&_(S.aoMap.channel),lightMapUv:Nt&&_(S.lightMap.channel),bumpMapUv:Dt&&_(S.bumpMap.channel),normalMapUv:At&&_(S.normalMap.channel),displacementMapUv:oe&&_(S.displacementMap.channel),emissiveMapUv:Gt&&_(S.emissiveMap.channel),metalnessMapUv:C&&_(S.metalnessMap.channel),roughnessMapUv:g&&_(S.roughnessMap.channel),anisotropyMapUv:q&&_(S.anisotropyMap.channel),clearcoatMapUv:tt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ct&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:w&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:V&&_(S.sheenRoughnessMap.channel),specularMapUv:lt&&_(S.specularMap.channel),specularColorMapUv:ot&&_(S.specularColorMap.channel),specularIntensityMapUv:yt&&_(S.specularIntensityMap.channel),transmissionMapUv:St&&_(S.transmissionMap.channel),thicknessMapUv:Rt&&_(S.thicknessMap.channel),alphaMapUv:gt&&_(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(At||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,vertexUv1s:Pt,vertexUv2s:wt,vertexUv3s:qt,pointsUvs:ut.isPoints===!0&&!!X.attributes.uv&&(It||gt),fog:!!I,useFog:S.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:ut.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:pt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ot,useLegacyLights:n._useLegacyLights,decodeVideoTexture:It&&S.map.isVideoTexture===!0&&ce.getTransfer(S.map.colorSpace)===fe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===je,flipSided:S.side===Xe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:mt&&S.extensions.derivatives===!0,extensionFragDepth:mt&&S.extensions.fragDepth===!0,extensionDrawBuffers:mt&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:mt&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:mt&&S.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function u(S){let E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(let k in S.defines)E.push(k),E.push(S.defines[k]);return S.isRawShaderMaterial===!1&&(M(E,S),v(E,S),E.push(n.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function M(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function v(S,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),S.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),S.push(o.mask)}function y(S){let E=x[S.type],k;if(E){let it=Mn[E];k=ju.clone(it.uniforms)}else k=S.uniforms;return k}function A(S,E){let k;for(let it=0,ut=l.length;it<ut;it++){let I=l[it];if(I.cacheKey===E){k=I,++k.usedTimes;break}}return k===void 0&&(k=new c0(n,E,S,r),l.push(k)),k}function R(S){if(--S.usedTimes===0){let E=l.indexOf(S);l[E]=l[l.length-1],l.pop(),S.destroy()}}function P(S){c.remove(S)}function Y(){c.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:y,acquireProgram:A,releaseProgram:R,releaseShaderCache:P,programs:l,dispose:Y}}function u0(){let n=new WeakMap;function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function f0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ml(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function bl(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f,d,m,x,_,p){let u=n[t];return u===void 0?(u={id:f.id,object:f,geometry:d,material:m,groupOrder:x,renderOrder:f.renderOrder,z:_,group:p},n[t]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=m,u.groupOrder=x,u.renderOrder=f.renderOrder,u.z=_,u.group=p),t++,u}function o(f,d,m,x,_,p){let u=a(f,d,m,x,_,p);m.transmission>0?i.push(u):m.transparent===!0?s.push(u):e.push(u)}function c(f,d,m,x,_,p){let u=a(f,d,m,x,_,p);m.transmission>0?i.unshift(u):m.transparent===!0?s.unshift(u):e.unshift(u)}function l(f,d){e.length>1&&e.sort(f||f0),i.length>1&&i.sort(d||Ml),s.length>1&&s.sort(d||Ml)}function h(){for(let f=t,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function d0(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new bl,n.set(i,[a])):s>=r.length?(a=new bl,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function p0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Wt};break;case"SpotLight":e={position:new z,direction:new z,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function m0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var g0=0;function x0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _0(n,t){let e=new p0,i=m0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new z);let r=new z,a=new pe,o=new pe;function c(h,f){let d=0,m=0,x=0;for(let it=0;it<9;it++)s.probe[it].set(0,0,0);let _=0,p=0,u=0,M=0,v=0,y=0,A=0,R=0,P=0,Y=0,S=0;h.sort(x0);let E=f===!0?Math.PI:1;for(let it=0,ut=h.length;it<ut;it++){let I=h[it],X=I.color,L=I.intensity,Q=I.distance,j=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=X.r*L*E,m+=X.g*L*E,x+=X.b*L*E;else if(I.isLightProbe){for(let nt=0;nt<9;nt++)s.probe[nt].addScaledVector(I.sh.coefficients[nt],L);S++}else if(I.isDirectionalLight){let nt=e.get(I);if(nt.color.copy(I.color).multiplyScalar(I.intensity*E),I.castShadow){let rt=I.shadow,at=i.get(I);at.shadowBias=rt.bias,at.shadowNormalBias=rt.normalBias,at.shadowRadius=rt.radius,at.shadowMapSize=rt.mapSize,s.directionalShadow[_]=at,s.directionalShadowMap[_]=j,s.directionalShadowMatrix[_]=I.shadow.matrix,y++}s.directional[_]=nt,_++}else if(I.isSpotLight){let nt=e.get(I);nt.position.setFromMatrixPosition(I.matrixWorld),nt.color.copy(X).multiplyScalar(L*E),nt.distance=Q,nt.coneCos=Math.cos(I.angle),nt.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),nt.decay=I.decay,s.spot[u]=nt;let rt=I.shadow;if(I.map&&(s.spotLightMap[P]=I.map,P++,rt.updateMatrices(I),I.castShadow&&Y++),s.spotLightMatrix[u]=rt.matrix,I.castShadow){let at=i.get(I);at.shadowBias=rt.bias,at.shadowNormalBias=rt.normalBias,at.shadowRadius=rt.radius,at.shadowMapSize=rt.mapSize,s.spotShadow[u]=at,s.spotShadowMap[u]=j,R++}u++}else if(I.isRectAreaLight){let nt=e.get(I);nt.color.copy(X).multiplyScalar(L),nt.halfWidth.set(I.width*.5,0,0),nt.halfHeight.set(0,I.height*.5,0),s.rectArea[M]=nt,M++}else if(I.isPointLight){let nt=e.get(I);if(nt.color.copy(I.color).multiplyScalar(I.intensity*E),nt.distance=I.distance,nt.decay=I.decay,I.castShadow){let rt=I.shadow,at=i.get(I);at.shadowBias=rt.bias,at.shadowNormalBias=rt.normalBias,at.shadowRadius=rt.radius,at.shadowMapSize=rt.mapSize,at.shadowCameraNear=rt.camera.near,at.shadowCameraFar=rt.camera.far,s.pointShadow[p]=at,s.pointShadowMap[p]=j,s.pointShadowMatrix[p]=I.shadow.matrix,A++}s.point[p]=nt,p++}else if(I.isHemisphereLight){let nt=e.get(I);nt.skyColor.copy(I.color).multiplyScalar(L*E),nt.groundColor.copy(I.groundColor).multiplyScalar(L*E),s.hemi[v]=nt,v++}}M>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Mt.LTC_FLOAT_1,s.rectAreaLTC2=Mt.LTC_FLOAT_2):(s.rectAreaLTC1=Mt.LTC_HALF_1,s.rectAreaLTC2=Mt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Mt.LTC_FLOAT_1,s.rectAreaLTC2=Mt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Mt.LTC_HALF_1,s.rectAreaLTC2=Mt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=m,s.ambient[2]=x;let k=s.hash;(k.directionalLength!==_||k.pointLength!==p||k.spotLength!==u||k.rectAreaLength!==M||k.hemiLength!==v||k.numDirectionalShadows!==y||k.numPointShadows!==A||k.numSpotShadows!==R||k.numSpotMaps!==P||k.numLightProbes!==S)&&(s.directional.length=_,s.spot.length=u,s.rectArea.length=M,s.point.length=p,s.hemi.length=v,s.directionalShadow.length=y,s.directionalShadowMap.length=y,s.pointShadow.length=A,s.pointShadowMap.length=A,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=y,s.pointShadowMatrix.length=A,s.spotLightMatrix.length=R+P-Y,s.spotLightMap.length=P,s.numSpotLightShadowsWithMaps=Y,s.numLightProbes=S,k.directionalLength=_,k.pointLength=p,k.spotLength=u,k.rectAreaLength=M,k.hemiLength=v,k.numDirectionalShadows=y,k.numPointShadows=A,k.numSpotShadows=R,k.numSpotMaps=P,k.numLightProbes=S,s.version=g0++)}function l(h,f){let d=0,m=0,x=0,_=0,p=0,u=f.matrixWorldInverse;for(let M=0,v=h.length;M<v;M++){let y=h[M];if(y.isDirectionalLight){let A=s.directional[d];A.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(u),d++}else if(y.isSpotLight){let A=s.spot[x];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(u),A.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(u),x++}else if(y.isRectAreaLight){let A=s.rectArea[_];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(u),o.identity(),a.copy(y.matrixWorld),a.premultiply(u),o.extractRotation(a),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let A=s.point[m];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(u),m++}else if(y.isHemisphereLight){let A=s.hemi[p];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(u),p++}}}return{setup:c,setupView:l,state:s}}function Sl(n,t){let e=new _0(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function a(f){i.push(f)}function o(f){s.push(f)}function c(f){e.setup(i,f)}function l(f){e.setupView(i,f)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function v0(n,t){let e=new WeakMap;function i(r,a=0){let o=e.get(r),c;return o===void 0?(c=new Sl(n,t),e.set(r,[c])):a>=o.length?(c=new Sl(n,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:i,dispose:s}}var Os=class extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ua=class extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},y0=`void main() {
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
}`;function b0(n,t,e){let i=new Ns,s=new kt,r=new kt,a=new Se,o=new Os({depthPacking:Da}),c=new ua,l={},h=e.maxTextureSize,f={[Sn]:Xe,[Xe]:Sn,[je]:je},d=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:y0,fragmentShader:M0}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let x=new Ge;x.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new _e(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let u=this.type;this.render=function(R,P,Y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let S=n.getRenderTarget(),E=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),it=n.state;it.setBlending($n),it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);let ut=u!==Bn&&this.type===Bn,I=u===Bn&&this.type!==Bn;for(let X=0,L=R.length;X<L;X++){let Q=R[X],j=Q.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let nt=j.getFrameExtents();if(s.multiply(nt),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,j.mapSize.y=r.y)),j.map===null||ut===!0||I===!0){let at=this.type!==Bn?{minFilter:Le,magFilter:Le}:{};j.map!==null&&j.map.dispose(),j.map=new mn(s.x,s.y,at),j.map.texture.name=Q.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();let rt=j.getViewportCount();for(let at=0;at<rt;at++){let pt=j.getViewport(at);a.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),it.viewport(a),j.updateMatrices(Q,at),i=j.getFrustum(),y(P,Y,j.camera,Q,this.type)}j.isPointLightShadow!==!0&&this.type===Bn&&M(j,Y),j.needsUpdate=!1}u=this.type,p.needsUpdate=!1,n.setRenderTarget(S,E,k)};function M(R,P){let Y=t.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new mn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(P,null,Y,d,_,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(P,null,Y,m,_,null)}function v(R,P,Y,S){let E=null,k=Y.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(k!==void 0)E=k;else if(E=Y.isPointLight===!0?c:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let it=E.uuid,ut=P.uuid,I=l[it];I===void 0&&(I={},l[it]=I);let X=I[ut];X===void 0&&(X=E.clone(),I[ut]=X,P.addEventListener("dispose",A)),E=X}if(E.visible=P.visible,E.wireframe=P.wireframe,S===Bn?E.side=P.shadowSide!==null?P.shadowSide:P.side:E.side=P.shadowSide!==null?P.shadowSide:f[P.side],E.alphaMap=P.alphaMap,E.alphaTest=P.alphaTest,E.map=P.map,E.clipShadows=P.clipShadows,E.clippingPlanes=P.clippingPlanes,E.clipIntersection=P.clipIntersection,E.displacementMap=P.displacementMap,E.displacementScale=P.displacementScale,E.displacementBias=P.displacementBias,E.wireframeLinewidth=P.wireframeLinewidth,E.linewidth=P.linewidth,Y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let it=n.properties.get(E);it.light=Y}return E}function y(R,P,Y,S,E){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&E===Bn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld);let ut=t.update(R),I=R.material;if(Array.isArray(I)){let X=ut.groups;for(let L=0,Q=X.length;L<Q;L++){let j=X[L],nt=I[j.materialIndex];if(nt&&nt.visible){let rt=v(R,nt,S,E);R.onBeforeShadow(n,R,P,Y,ut,rt,j),n.renderBufferDirect(Y,null,ut,rt,R,j),R.onAfterShadow(n,R,P,Y,ut,rt,j)}}}else if(I.visible){let X=v(R,I,S,E);R.onBeforeShadow(n,R,P,Y,ut,X,null),n.renderBufferDirect(Y,null,ut,X,R,null),R.onAfterShadow(n,R,P,Y,ut,X,null)}}let it=R.children;for(let ut=0,I=it.length;ut<I;ut++)y(it[ut],P,Y,S,E)}function A(R){R.target.removeEventListener("dispose",A);for(let Y in l){let S=l[Y],E=R.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}function S0(n,t,e){let i=e.isWebGL2;function s(){let D=!1,ft=new Se,mt=null,Pt=new Se(0,0,0,0);return{setMask:function(wt){mt!==wt&&!D&&(n.colorMask(wt,wt,wt,wt),mt=wt)},setLocked:function(wt){D=wt},setClear:function(wt,qt,Ot,ae,he){he===!0&&(wt*=ae,qt*=ae,Ot*=ae),ft.set(wt,qt,Ot,ae),Pt.equals(ft)===!1&&(n.clearColor(wt,qt,Ot,ae),Pt.copy(ft))},reset:function(){D=!1,mt=null,Pt.set(-1,0,0,0)}}}function r(){let D=!1,ft=null,mt=null,Pt=null;return{setTest:function(wt){wt?Ht(n.DEPTH_TEST):It(n.DEPTH_TEST)},setMask:function(wt){ft!==wt&&!D&&(n.depthMask(wt),ft=wt)},setFunc:function(wt){if(mt!==wt){switch(wt){case Gh:n.depthFunc(n.NEVER);break;case Wh:n.depthFunc(n.ALWAYS);break;case Xh:n.depthFunc(n.LESS);break;case Er:n.depthFunc(n.LEQUAL);break;case qh:n.depthFunc(n.EQUAL);break;case Yh:n.depthFunc(n.GEQUAL);break;case Zh:n.depthFunc(n.GREATER);break;case $h:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}mt=wt}},setLocked:function(wt){D=wt},setClear:function(wt){Pt!==wt&&(n.clearDepth(wt),Pt=wt)},reset:function(){D=!1,ft=null,mt=null,Pt=null}}}function a(){let D=!1,ft=null,mt=null,Pt=null,wt=null,qt=null,Ot=null,ae=null,he=null;return{setTest:function(Jt){D||(Jt?Ht(n.STENCIL_TEST):It(n.STENCIL_TEST))},setMask:function(Jt){ft!==Jt&&!D&&(n.stencilMask(Jt),ft=Jt)},setFunc:function(Jt,ue,ge){(mt!==Jt||Pt!==ue||wt!==ge)&&(n.stencilFunc(Jt,ue,ge),mt=Jt,Pt=ue,wt=ge)},setOp:function(Jt,ue,ge){(qt!==Jt||Ot!==ue||ae!==ge)&&(n.stencilOp(Jt,ue,ge),qt=Jt,Ot=ue,ae=ge)},setLocked:function(Jt){D=Jt},setClear:function(Jt){he!==Jt&&(n.clearStencil(Jt),he=Jt)},reset:function(){D=!1,ft=null,mt=null,Pt=null,wt=null,qt=null,Ot=null,ae=null,he=null}}}let o=new s,c=new r,l=new a,h=new WeakMap,f=new WeakMap,d={},m={},x=new WeakMap,_=[],p=null,u=!1,M=null,v=null,y=null,A=null,R=null,P=null,Y=null,S=new Wt(0,0,0),E=0,k=!1,it=null,ut=null,I=null,X=null,L=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,nt=0,rt=n.getParameter(n.VERSION);rt.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(rt)[1]),j=nt>=1):rt.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),j=nt>=2);let at=null,pt={},J=n.getParameter(n.SCISSOR_BOX),et=n.getParameter(n.VIEWPORT),xt=new Se().fromArray(J),Lt=new Se().fromArray(et);function Tt(D,ft,mt,Pt){let wt=new Uint8Array(4),qt=n.createTexture();n.bindTexture(D,qt),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<mt;Ot++)i&&(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)?n.texImage3D(ft,0,n.RGBA,1,1,Pt,0,n.RGBA,n.UNSIGNED_BYTE,wt):n.texImage2D(ft+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,wt);return qt}let Vt={};Vt[n.TEXTURE_2D]=Tt(n.TEXTURE_2D,n.TEXTURE_2D,1),Vt[n.TEXTURE_CUBE_MAP]=Tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Vt[n.TEXTURE_2D_ARRAY]=Tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Vt[n.TEXTURE_3D]=Tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Ht(n.DEPTH_TEST),c.setFunc(Er),Gt(!1),C(nc),Ht(n.CULL_FACE),At($n);function Ht(D){d[D]!==!0&&(n.enable(D),d[D]=!0)}function It(D){d[D]!==!1&&(n.disable(D),d[D]=!1)}function $t(D,ft){return m[D]!==ft?(n.bindFramebuffer(D,ft),m[D]=ft,i&&(D===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=ft),D===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=ft)),!0):!1}function K(D,ft){let mt=_,Pt=!1;if(D)if(mt=x.get(ft),mt===void 0&&(mt=[],x.set(ft,mt)),D.isWebGLMultipleRenderTargets){let wt=D.texture;if(mt.length!==wt.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let qt=0,Ot=wt.length;qt<Ot;qt++)mt[qt]=n.COLOR_ATTACHMENT0+qt;mt.length=wt.length,Pt=!0}}else mt[0]!==n.COLOR_ATTACHMENT0&&(mt[0]=n.COLOR_ATTACHMENT0,Pt=!0);else mt[0]!==n.BACK&&(mt[0]=n.BACK,Pt=!0);Pt&&(e.isWebGL2?n.drawBuffers(mt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(mt))}function le(D){return p!==D?(n.useProgram(D),p=D,!0):!1}let Nt={[kn]:n.FUNC_ADD,[Ph]:n.FUNC_SUBTRACT,[Lh]:n.FUNC_REVERSE_SUBTRACT};if(i)Nt[oc]=n.MIN,Nt[ac]=n.MAX;else{let D=t.get("EXT_blend_minmax");D!==null&&(Nt[oc]=D.MIN_EXT,Nt[ac]=D.MAX_EXT)}let Dt={[Vs]:n.ZERO,[cs]:n.ONE,[Ih]:n.SRC_COLOR,[mi]:n.SRC_ALPHA,[zh]:n.SRC_ALPHA_SATURATE,[Oh]:n.DST_COLOR,[Uh]:n.DST_ALPHA,[Dh]:n.ONE_MINUS_SRC_COLOR,[gi]:n.ONE_MINUS_SRC_ALPHA,[Fh]:n.ONE_MINUS_DST_COLOR,[Nh]:n.ONE_MINUS_DST_ALPHA,[Bh]:n.CONSTANT_COLOR,[kh]:n.ONE_MINUS_CONSTANT_COLOR,[Hh]:n.CONSTANT_ALPHA,[Vh]:n.ONE_MINUS_CONSTANT_ALPHA};function At(D,ft,mt,Pt,wt,qt,Ot,ae,he,Jt){if(D===$n){u===!0&&(It(n.BLEND),u=!1);return}if(u===!1&&(Ht(n.BLEND),u=!0),D!==Hs){if(D!==M||Jt!==k){if((v!==kn||R!==kn)&&(n.blendEquation(n.FUNC_ADD),v=kn,R=kn),Jt)switch(D){case Ji:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ic:n.blendFunc(n.ONE,n.ONE);break;case sc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ji:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ic:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case sc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,A=null,P=null,Y=null,S.set(0,0,0),E=0,M=D,k=Jt}return}wt=wt||ft,qt=qt||mt,Ot=Ot||Pt,(ft!==v||wt!==R)&&(n.blendEquationSeparate(Nt[ft],Nt[wt]),v=ft,R=wt),(mt!==y||Pt!==A||qt!==P||Ot!==Y)&&(n.blendFuncSeparate(Dt[mt],Dt[Pt],Dt[qt],Dt[Ot]),y=mt,A=Pt,P=qt,Y=Ot),(ae.equals(S)===!1||he!==E)&&(n.blendColor(ae.r,ae.g,ae.b,he),S.copy(ae),E=he),M=D,k=!1}function oe(D,ft){D.side===je?It(n.CULL_FACE):Ht(n.CULL_FACE);let mt=D.side===Xe;ft&&(mt=!mt),Gt(mt),D.blending===Ji&&D.transparent===!1?At($n):At(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),c.setFunc(D.depthFunc),c.setTest(D.depthTest),c.setMask(D.depthWrite),o.setMask(D.colorWrite);let Pt=D.stencilWrite;l.setTest(Pt),Pt&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),T(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Ht(n.SAMPLE_ALPHA_TO_COVERAGE):It(n.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(D){it!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),it=D)}function C(D){D!==Ah?(Ht(n.CULL_FACE),D!==ut&&(D===nc?n.cullFace(n.BACK):D===Rh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):It(n.CULL_FACE),ut=D}function g(D){D!==I&&(j&&n.lineWidth(D),I=D)}function T(D,ft,mt){D?(Ht(n.POLYGON_OFFSET_FILL),(X!==ft||L!==mt)&&(n.polygonOffset(ft,mt),X=ft,L=mt)):It(n.POLYGON_OFFSET_FILL)}function U(D){D?Ht(n.SCISSOR_TEST):It(n.SCISSOR_TEST)}function O(D){D===void 0&&(D=n.TEXTURE0+Q-1),at!==D&&(n.activeTexture(D),at=D)}function F(D,ft,mt){mt===void 0&&(at===null?mt=n.TEXTURE0+Q-1:mt=at);let Pt=pt[mt];Pt===void 0&&(Pt={type:void 0,texture:void 0},pt[mt]=Pt),(Pt.type!==D||Pt.texture!==ft)&&(at!==mt&&(n.activeTexture(mt),at=mt),n.bindTexture(D,ft||Vt[D]),Pt.type=D,Pt.texture=ft)}function st(){let D=pt[at];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function w(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function V(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function lt(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ot(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function yt(D){xt.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),xt.copy(D))}function St(D){Lt.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Lt.copy(D))}function Rt(D,ft){let mt=f.get(ft);mt===void 0&&(mt=new WeakMap,f.set(ft,mt));let Pt=mt.get(D);Pt===void 0&&(Pt=n.getUniformBlockIndex(ft,D.name),mt.set(D,Pt))}function Ct(D,ft){let Pt=f.get(ft).get(D);h.get(ft)!==Pt&&(n.uniformBlockBinding(ft,Pt,D.__bindingPointIndex),h.set(ft,Pt))}function gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},at=null,pt={},m={},x=new WeakMap,_=[],p=null,u=!1,M=null,v=null,y=null,A=null,R=null,P=null,Y=null,S=new Wt(0,0,0),E=0,k=!1,it=null,ut=null,I=null,X=null,L=null,xt.set(0,0,n.canvas.width,n.canvas.height),Lt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:Ht,disable:It,bindFramebuffer:$t,drawBuffers:K,useProgram:le,setBlending:At,setMaterial:oe,setFlipSided:Gt,setCullFace:C,setLineWidth:g,setPolygonOffset:T,setScissorTest:U,activeTexture:O,bindTexture:F,unbindTexture:st,compressedTexImage2D:q,compressedTexImage3D:tt,texImage2D:lt,texImage3D:ot,updateUBOMapping:Rt,uniformBlockBinding:Ct,texStorage2D:w,texStorage3D:V,texSubImage2D:ct,texSubImage3D:ht,compressedTexSubImage2D:Z,compressedTexSubImage3D:dt,scissor:yt,viewport:St,reset:gt}}function E0(n,t,e,i,s,r,a){let o=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,g){return m?new OffscreenCanvas(C,g):Ir("canvas")}function _(C,g,T,U){let O=1;if((C.width>U||C.height>U)&&(O=U/Math.max(C.width,C.height)),O<1||g===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let F=g?Lr:Math.floor,st=F(O*C.width),q=F(O*C.height);f===void 0&&(f=x(st,q));let tt=T?x(st,q):f;return tt.width=st,tt.height=q,tt.getContext("2d").drawImage(C,0,0,st,q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+st+"x"+q+")."),tt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function p(C){return ta(C.width)&&ta(C.height)}function u(C){return o?!1:C.wrapS!==fn||C.wrapT!==fn||C.minFilter!==Le&&C.minFilter!==Oe}function M(C,g){return C.generateMipmaps&&g&&C.minFilter!==Le&&C.minFilter!==Oe}function v(C){n.generateMipmap(C)}function y(C,g,T,U,O=!1){if(o===!1)return g;if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let F=g;if(g===n.RED&&(T===n.FLOAT&&(F=n.R32F),T===n.HALF_FLOAT&&(F=n.R16F),T===n.UNSIGNED_BYTE&&(F=n.R8)),g===n.RED_INTEGER&&(T===n.UNSIGNED_BYTE&&(F=n.R8UI),T===n.UNSIGNED_SHORT&&(F=n.R16UI),T===n.UNSIGNED_INT&&(F=n.R32UI),T===n.BYTE&&(F=n.R8I),T===n.SHORT&&(F=n.R16I),T===n.INT&&(F=n.R32I)),g===n.RG&&(T===n.FLOAT&&(F=n.RG32F),T===n.HALF_FLOAT&&(F=n.RG16F),T===n.UNSIGNED_BYTE&&(F=n.RG8)),g===n.RGBA){let st=O?Ar:ce.getTransfer(U);T===n.FLOAT&&(F=n.RGBA32F),T===n.HALF_FLOAT&&(F=n.RGBA16F),T===n.UNSIGNED_BYTE&&(F=st===fe?n.SRGB8_ALPHA8:n.RGBA8),T===n.UNSIGNED_SHORT_4_4_4_4&&(F=n.RGBA4),T===n.UNSIGNED_SHORT_5_5_5_1&&(F=n.RGB5_A1)}return(F===n.R16F||F===n.R32F||F===n.RG16F||F===n.RG32F||F===n.RGBA16F||F===n.RGBA32F)&&t.get("EXT_color_buffer_float"),F}function A(C,g,T){return M(C,T)===!0||C.isFramebufferTexture&&C.minFilter!==Le&&C.minFilter!==Oe?Math.log2(Math.max(g.width,g.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?g.mipmaps.length:1}function R(C){return C===Le||C===cc||C===vo?n.NEAREST:n.LINEAR}function P(C){let g=C.target;g.removeEventListener("dispose",P),S(g),g.isVideoTexture&&h.delete(g)}function Y(C){let g=C.target;g.removeEventListener("dispose",Y),k(g)}function S(C){let g=i.get(C);if(g.__webglInit===void 0)return;let T=C.source,U=d.get(T);if(U){let O=U[g.__cacheKey];O.usedTimes--,O.usedTimes===0&&E(C),Object.keys(U).length===0&&d.delete(T)}i.remove(C)}function E(C){let g=i.get(C);n.deleteTexture(g.__webglTexture);let T=C.source,U=d.get(T);delete U[g.__cacheKey],a.memory.textures--}function k(C){let g=C.texture,T=i.get(C),U=i.get(g);if(U.__webglTexture!==void 0&&(n.deleteTexture(U.__webglTexture),a.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(T.__webglFramebuffer[O]))for(let F=0;F<T.__webglFramebuffer[O].length;F++)n.deleteFramebuffer(T.__webglFramebuffer[O][F]);else n.deleteFramebuffer(T.__webglFramebuffer[O]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[O])}else{if(Array.isArray(T.__webglFramebuffer))for(let O=0;O<T.__webglFramebuffer.length;O++)n.deleteFramebuffer(T.__webglFramebuffer[O]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let O=0;O<T.__webglColorRenderbuffer.length;O++)T.__webglColorRenderbuffer[O]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[O]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let O=0,F=g.length;O<F;O++){let st=i.get(g[O]);st.__webglTexture&&(n.deleteTexture(st.__webglTexture),a.memory.textures--),i.remove(g[O])}i.remove(g),i.remove(C)}let it=0;function ut(){it=0}function I(){let C=it;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),it+=1,C}function X(C){let g=[];return g.push(C.wrapS),g.push(C.wrapT),g.push(C.wrapR||0),g.push(C.magFilter),g.push(C.minFilter),g.push(C.anisotropy),g.push(C.internalFormat),g.push(C.format),g.push(C.type),g.push(C.generateMipmaps),g.push(C.premultiplyAlpha),g.push(C.flipY),g.push(C.unpackAlignment),g.push(C.colorSpace),g.join()}function L(C,g){let T=i.get(C);if(C.isVideoTexture&&oe(C),C.isRenderTargetTexture===!1&&C.version>0&&T.__version!==C.version){let U=C.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xt(T,C,g);return}}e.bindTexture(n.TEXTURE_2D,T.__webglTexture,n.TEXTURE0+g)}function Q(C,g){let T=i.get(C);if(C.version>0&&T.__version!==C.version){xt(T,C,g);return}e.bindTexture(n.TEXTURE_2D_ARRAY,T.__webglTexture,n.TEXTURE0+g)}function j(C,g){let T=i.get(C);if(C.version>0&&T.__version!==C.version){xt(T,C,g);return}e.bindTexture(n.TEXTURE_3D,T.__webglTexture,n.TEXTURE0+g)}function nt(C,g){let T=i.get(C);if(C.version>0&&T.__version!==C.version){Lt(T,C,g);return}e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+g)}let rt={[Cs]:n.REPEAT,[fn]:n.CLAMP_TO_EDGE,[jo]:n.MIRRORED_REPEAT},at={[Le]:n.NEAREST,[cc]:n.NEAREST_MIPMAP_NEAREST,[vo]:n.NEAREST_MIPMAP_LINEAR,[Oe]:n.LINEAR,[su]:n.LINEAR_MIPMAP_NEAREST,[Ps]:n.LINEAR_MIPMAP_LINEAR},pt={[mu]:n.NEVER,[Mu]:n.ALWAYS,[gu]:n.LESS,[Wl]:n.LEQUAL,[xu]:n.EQUAL,[yu]:n.GEQUAL,[_u]:n.GREATER,[vu]:n.NOTEQUAL};function J(C,g,T){if(T?(n.texParameteri(C,n.TEXTURE_WRAP_S,rt[g.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,rt[g.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,rt[g.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,at[g.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,at[g.minFilter])):(n.texParameteri(C,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(C,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(g.wrapS!==fn||g.wrapT!==fn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(C,n.TEXTURE_MAG_FILTER,R(g.magFilter)),n.texParameteri(C,n.TEXTURE_MIN_FILTER,R(g.minFilter)),g.minFilter!==Le&&g.minFilter!==Oe&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),g.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,pt[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let U=t.get("EXT_texture_filter_anisotropic");if(g.magFilter===Le||g.minFilter!==vo&&g.minFilter!==Ps||g.type===Zn&&t.has("OES_texture_float_linear")===!1||o===!1&&g.type===Ls&&t.has("OES_texture_half_float_linear")===!1)return;(g.anisotropy>1||i.get(g).__currentAnisotropy)&&(n.texParameterf(C,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy)}}function et(C,g){let T=!1;C.__webglInit===void 0&&(C.__webglInit=!0,g.addEventListener("dispose",P));let U=g.source,O=d.get(U);O===void 0&&(O={},d.set(U,O));let F=X(g);if(F!==C.__cacheKey){O[F]===void 0&&(O[F]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,T=!0),O[F].usedTimes++;let st=O[C.__cacheKey];st!==void 0&&(O[C.__cacheKey].usedTimes--,st.usedTimes===0&&E(g)),C.__cacheKey=F,C.__webglTexture=O[F].texture}return T}function xt(C,g,T){let U=n.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(U=n.TEXTURE_2D_ARRAY),g.isData3DTexture&&(U=n.TEXTURE_3D);let O=et(C,g),F=g.source;e.bindTexture(U,C.__webglTexture,n.TEXTURE0+T);let st=i.get(F);if(F.version!==st.__version||O===!0){e.activeTexture(n.TEXTURE0+T);let q=ce.getPrimaries(ce.workingColorSpace),tt=g.colorSpace===an?null:ce.getPrimaries(g.colorSpace),ct=g.colorSpace===an||q===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let ht=u(g)&&p(g.image)===!1,Z=_(g.image,ht,!1,s.maxTextureSize);Z=Gt(g,Z);let dt=p(Z)||o,w=r.convert(g.format,g.colorSpace),V=r.convert(g.type),lt=y(g.internalFormat,w,V,g.colorSpace,g.isVideoTexture);J(U,g,dt);let ot,yt=g.mipmaps,St=o&&g.isVideoTexture!==!0&&lt!==Hl,Rt=st.__version===void 0||O===!0,Ct=A(g,Z,dt);if(g.isDepthTexture)lt=n.DEPTH_COMPONENT,o?g.type===Zn?lt=n.DEPTH_COMPONENT32F:g.type===bn?lt=n.DEPTH_COMPONENT24:g.type===fi?lt=n.DEPTH24_STENCIL8:lt=n.DEPTH_COMPONENT16:g.type===Zn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),g.format===di&&lt===n.DEPTH_COMPONENT&&g.type!==Ia&&g.type!==bn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),g.type=bn,V=r.convert(g.type)),g.format===es&&lt===n.DEPTH_COMPONENT&&(lt=n.DEPTH_STENCIL,g.type!==fi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),g.type=fi,V=r.convert(g.type))),Rt&&(St?e.texStorage2D(n.TEXTURE_2D,1,lt,Z.width,Z.height):e.texImage2D(n.TEXTURE_2D,0,lt,Z.width,Z.height,0,w,V,null));else if(g.isDataTexture)if(yt.length>0&&dt){St&&Rt&&e.texStorage2D(n.TEXTURE_2D,Ct,lt,yt[0].width,yt[0].height);for(let gt=0,D=yt.length;gt<D;gt++)ot=yt[gt],St?e.texSubImage2D(n.TEXTURE_2D,gt,0,0,ot.width,ot.height,w,V,ot.data):e.texImage2D(n.TEXTURE_2D,gt,lt,ot.width,ot.height,0,w,V,ot.data);g.generateMipmaps=!1}else St?(Rt&&e.texStorage2D(n.TEXTURE_2D,Ct,lt,Z.width,Z.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,Z.width,Z.height,w,V,Z.data)):e.texImage2D(n.TEXTURE_2D,0,lt,Z.width,Z.height,0,w,V,Z.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){St&&Rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,lt,yt[0].width,yt[0].height,Z.depth);for(let gt=0,D=yt.length;gt<D;gt++)ot=yt[gt],g.format!==dn?w!==null?St?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,ot.width,ot.height,Z.depth,w,ot.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,gt,lt,ot.width,ot.height,Z.depth,0,ot.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?e.texSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,ot.width,ot.height,Z.depth,w,V,ot.data):e.texImage3D(n.TEXTURE_2D_ARRAY,gt,lt,ot.width,ot.height,Z.depth,0,w,V,ot.data)}else{St&&Rt&&e.texStorage2D(n.TEXTURE_2D,Ct,lt,yt[0].width,yt[0].height);for(let gt=0,D=yt.length;gt<D;gt++)ot=yt[gt],g.format!==dn?w!==null?St?e.compressedTexSubImage2D(n.TEXTURE_2D,gt,0,0,ot.width,ot.height,w,ot.data):e.compressedTexImage2D(n.TEXTURE_2D,gt,lt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?e.texSubImage2D(n.TEXTURE_2D,gt,0,0,ot.width,ot.height,w,V,ot.data):e.texImage2D(n.TEXTURE_2D,gt,lt,ot.width,ot.height,0,w,V,ot.data)}else if(g.isDataArrayTexture)St?(Rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,lt,Z.width,Z.height,Z.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,w,V,Z.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,lt,Z.width,Z.height,Z.depth,0,w,V,Z.data);else if(g.isData3DTexture)St?(Rt&&e.texStorage3D(n.TEXTURE_3D,Ct,lt,Z.width,Z.height,Z.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,w,V,Z.data)):e.texImage3D(n.TEXTURE_3D,0,lt,Z.width,Z.height,Z.depth,0,w,V,Z.data);else if(g.isFramebufferTexture){if(Rt)if(St)e.texStorage2D(n.TEXTURE_2D,Ct,lt,Z.width,Z.height);else{let gt=Z.width,D=Z.height;for(let ft=0;ft<Ct;ft++)e.texImage2D(n.TEXTURE_2D,ft,lt,gt,D,0,w,V,null),gt>>=1,D>>=1}}else if(yt.length>0&&dt){St&&Rt&&e.texStorage2D(n.TEXTURE_2D,Ct,lt,yt[0].width,yt[0].height);for(let gt=0,D=yt.length;gt<D;gt++)ot=yt[gt],St?e.texSubImage2D(n.TEXTURE_2D,gt,0,0,w,V,ot):e.texImage2D(n.TEXTURE_2D,gt,lt,w,V,ot);g.generateMipmaps=!1}else St?(Rt&&e.texStorage2D(n.TEXTURE_2D,Ct,lt,Z.width,Z.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,w,V,Z)):e.texImage2D(n.TEXTURE_2D,0,lt,w,V,Z);M(g,dt)&&v(U),st.__version=F.version,g.onUpdate&&g.onUpdate(g)}C.__version=g.version}function Lt(C,g,T){if(g.image.length!==6)return;let U=et(C,g),O=g.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+T);let F=i.get(O);if(O.version!==F.__version||U===!0){e.activeTexture(n.TEXTURE0+T);let st=ce.getPrimaries(ce.workingColorSpace),q=g.colorSpace===an?null:ce.getPrimaries(g.colorSpace),tt=g.colorSpace===an||st===q?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ct=g.isCompressedTexture||g.image[0].isCompressedTexture,ht=g.image[0]&&g.image[0].isDataTexture,Z=[];for(let gt=0;gt<6;gt++)!ct&&!ht?Z[gt]=_(g.image[gt],!1,!0,s.maxCubemapSize):Z[gt]=ht?g.image[gt].image:g.image[gt],Z[gt]=Gt(g,Z[gt]);let dt=Z[0],w=p(dt)||o,V=r.convert(g.format,g.colorSpace),lt=r.convert(g.type),ot=y(g.internalFormat,V,lt,g.colorSpace),yt=o&&g.isVideoTexture!==!0,St=F.__version===void 0||U===!0,Rt=A(g,dt,w);J(n.TEXTURE_CUBE_MAP,g,w);let Ct;if(ct){yt&&St&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,ot,dt.width,dt.height);for(let gt=0;gt<6;gt++){Ct=Z[gt].mipmaps;for(let D=0;D<Ct.length;D++){let ft=Ct[D];g.format!==dn?V!==null?yt?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,D,0,0,ft.width,ft.height,V,ft.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,D,ot,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,D,0,0,ft.width,ft.height,V,lt,ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,D,ot,ft.width,ft.height,0,V,lt,ft.data)}}}else{Ct=g.mipmaps,yt&&St&&(Ct.length>0&&Rt++,e.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,ot,Z[0].width,Z[0].height));for(let gt=0;gt<6;gt++)if(ht){yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Z[gt].width,Z[gt].height,V,lt,Z[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ot,Z[gt].width,Z[gt].height,0,V,lt,Z[gt].data);for(let D=0;D<Ct.length;D++){let mt=Ct[D].image[gt].image;yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,D+1,0,0,mt.width,mt.height,V,lt,mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,D+1,ot,mt.width,mt.height,0,V,lt,mt.data)}}else{yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,V,lt,Z[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ot,V,lt,Z[gt]);for(let D=0;D<Ct.length;D++){let ft=Ct[D];yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,D+1,0,0,V,lt,ft.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,D+1,ot,V,lt,ft.image[gt])}}}M(g,w)&&v(n.TEXTURE_CUBE_MAP),F.__version=O.version,g.onUpdate&&g.onUpdate(g)}C.__version=g.version}function Tt(C,g,T,U,O,F){let st=r.convert(T.format,T.colorSpace),q=r.convert(T.type),tt=y(T.internalFormat,st,q,T.colorSpace);if(!i.get(g).__hasExternalTextures){let ht=Math.max(1,g.width>>F),Z=Math.max(1,g.height>>F);O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?e.texImage3D(O,F,tt,ht,Z,g.depth,0,st,q,null):e.texImage2D(O,F,tt,ht,Z,0,st,q,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),At(g)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,U,O,i.get(T).__webglTexture,0,Dt(g)):(O===n.TEXTURE_2D||O>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,U,O,i.get(T).__webglTexture,F),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Vt(C,g,T){if(n.bindRenderbuffer(n.RENDERBUFFER,C),g.depthBuffer&&!g.stencilBuffer){let U=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(T||At(g)){let O=g.depthTexture;O&&O.isDepthTexture&&(O.type===Zn?U=n.DEPTH_COMPONENT32F:O.type===bn&&(U=n.DEPTH_COMPONENT24));let F=Dt(g);At(g)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,F,U,g.width,g.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,F,U,g.width,g.height)}else n.renderbufferStorage(n.RENDERBUFFER,U,g.width,g.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,C)}else if(g.depthBuffer&&g.stencilBuffer){let U=Dt(g);T&&At(g)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,U,n.DEPTH24_STENCIL8,g.width,g.height):At(g)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,U,n.DEPTH24_STENCIL8,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,g.width,g.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,C)}else{let U=g.isWebGLMultipleRenderTargets===!0?g.texture:[g.texture];for(let O=0;O<U.length;O++){let F=U[O],st=r.convert(F.format,F.colorSpace),q=r.convert(F.type),tt=y(F.internalFormat,st,q,F.colorSpace),ct=Dt(g);T&&At(g)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,tt,g.width,g.height):At(g)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,tt,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,tt,g.width,g.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ht(C,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(g.depthTexture).__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),L(g.depthTexture,0);let U=i.get(g.depthTexture).__webglTexture,O=Dt(g);if(g.depthTexture.format===di)At(g)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,U,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,U,0);else if(g.depthTexture.format===es)At(g)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,U,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,U,0);else throw new Error("Unknown depthTexture format")}function It(C){let g=i.get(C),T=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!g.__autoAllocateDepthBuffer){if(T)throw new Error("target.depthTexture not supported in Cube render targets");Ht(g.__webglFramebuffer,C)}else if(T){g.__webglDepthbuffer=[];for(let U=0;U<6;U++)e.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer[U]),g.__webglDepthbuffer[U]=n.createRenderbuffer(),Vt(g.__webglDepthbuffer[U],C,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer=n.createRenderbuffer(),Vt(g.__webglDepthbuffer,C,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(C,g,T){let U=i.get(C);g!==void 0&&Tt(U.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),T!==void 0&&It(C)}function K(C){let g=C.texture,T=i.get(C),U=i.get(g);C.addEventListener("dispose",Y),C.isWebGLMultipleRenderTargets!==!0&&(U.__webglTexture===void 0&&(U.__webglTexture=n.createTexture()),U.__version=g.version,a.memory.textures++);let O=C.isWebGLCubeRenderTarget===!0,F=C.isWebGLMultipleRenderTargets===!0,st=p(C)||o;if(O){T.__webglFramebuffer=[];for(let q=0;q<6;q++)if(o&&g.mipmaps&&g.mipmaps.length>0){T.__webglFramebuffer[q]=[];for(let tt=0;tt<g.mipmaps.length;tt++)T.__webglFramebuffer[q][tt]=n.createFramebuffer()}else T.__webglFramebuffer[q]=n.createFramebuffer()}else{if(o&&g.mipmaps&&g.mipmaps.length>0){T.__webglFramebuffer=[];for(let q=0;q<g.mipmaps.length;q++)T.__webglFramebuffer[q]=n.createFramebuffer()}else T.__webglFramebuffer=n.createFramebuffer();if(F)if(s.drawBuffers){let q=C.texture;for(let tt=0,ct=q.length;tt<ct;tt++){let ht=i.get(q[tt]);ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&C.samples>0&&At(C)===!1){let q=F?g:[g];T.__webglMultisampledFramebuffer=n.createFramebuffer(),T.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,T.__webglMultisampledFramebuffer);for(let tt=0;tt<q.length;tt++){let ct=q[tt];T.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,T.__webglColorRenderbuffer[tt]);let ht=r.convert(ct.format,ct.colorSpace),Z=r.convert(ct.type),dt=y(ct.internalFormat,ht,Z,ct.colorSpace,C.isXRRenderTarget===!0),w=Dt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,w,dt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,T.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(T.__webglDepthRenderbuffer=n.createRenderbuffer(),Vt(T.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(O){e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture),J(n.TEXTURE_CUBE_MAP,g,st);for(let q=0;q<6;q++)if(o&&g.mipmaps&&g.mipmaps.length>0)for(let tt=0;tt<g.mipmaps.length;tt++)Tt(T.__webglFramebuffer[q][tt],C,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,tt);else Tt(T.__webglFramebuffer[q],C,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);M(g,st)&&v(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(F){let q=C.texture;for(let tt=0,ct=q.length;tt<ct;tt++){let ht=q[tt],Z=i.get(ht);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture),J(n.TEXTURE_2D,ht,st),Tt(T.__webglFramebuffer,C,ht,n.COLOR_ATTACHMENT0+tt,n.TEXTURE_2D,0),M(ht,st)&&v(n.TEXTURE_2D)}e.unbindTexture()}else{let q=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(o?q=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(q,U.__webglTexture),J(q,g,st),o&&g.mipmaps&&g.mipmaps.length>0)for(let tt=0;tt<g.mipmaps.length;tt++)Tt(T.__webglFramebuffer[tt],C,g,n.COLOR_ATTACHMENT0,q,tt);else Tt(T.__webglFramebuffer,C,g,n.COLOR_ATTACHMENT0,q,0);M(g,st)&&v(q),e.unbindTexture()}C.depthBuffer&&It(C)}function le(C){let g=p(C)||o,T=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let U=0,O=T.length;U<O;U++){let F=T[U];if(M(F,g)){let st=C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,q=i.get(F).__webglTexture;e.bindTexture(st,q),v(st),e.unbindTexture()}}}function Nt(C){if(o&&C.samples>0&&At(C)===!1){let g=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],T=C.width,U=C.height,O=n.COLOR_BUFFER_BIT,F=[],st=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=i.get(C),tt=C.isWebGLMultipleRenderTargets===!0;if(tt)for(let ct=0;ct<g.length;ct++)e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,q.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,q.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let ct=0;ct<g.length;ct++){F.push(n.COLOR_ATTACHMENT0+ct),C.depthBuffer&&F.push(st);let ht=q.__ignoreDepthValues!==void 0?q.__ignoreDepthValues:!1;if(ht===!1&&(C.depthBuffer&&(O|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&(O|=n.STENCIL_BUFFER_BIT)),tt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,q.__webglColorRenderbuffer[ct]),ht===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[st]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[st])),tt){let Z=i.get(g[ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Z,0)}n.blitFramebuffer(0,0,T,U,0,0,T,U,O,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,F)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let ct=0;ct<g.length;ct++){e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,q.__webglColorRenderbuffer[ct]);let ht=i.get(g[ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,q.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,ht,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,q.__webglMultisampledFramebuffer)}}function Dt(C){return Math.min(s.maxSamples,C.samples)}function At(C){let g=i.get(C);return o&&C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function oe(C){let g=a.render.frame;h.get(C)!==g&&(h.set(C,g),C.update())}function Gt(C,g){let T=C.colorSpace,U=C.format,O=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===Qo||T!==pn&&T!==an&&(ce.getTransfer(T)===fe?o===!1?t.has("EXT_sRGB")===!0&&U===dn?(C.format=Qo,C.minFilter=Oe,C.generateMipmaps=!1):g=Dr.sRGBToLinear(g):(U!==dn||O!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",T)),g}this.allocateTextureUnit=I,this.resetTextureUnits=ut,this.setTexture2D=L,this.setTexture2DArray=Q,this.setTexture3D=j,this.setTextureCube=nt,this.rebindTextures=$t,this.setupRenderTarget=K,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=At}function w0(n,t,e){let i=e.isWebGL2;function s(r,a=an){let o,c=ce.getTransfer(a);if(r===Kn)return n.UNSIGNED_BYTE;if(r===Ol)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Fl)return n.UNSIGNED_SHORT_5_5_5_1;if(r===ru)return n.BYTE;if(r===ou)return n.SHORT;if(r===Ia)return n.UNSIGNED_SHORT;if(r===Nl)return n.INT;if(r===bn)return n.UNSIGNED_INT;if(r===Zn)return n.FLOAT;if(r===Ls)return i?n.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===au)return n.ALPHA;if(r===dn)return n.RGBA;if(r===cu)return n.LUMINANCE;if(r===lu)return n.LUMINANCE_ALPHA;if(r===di)return n.DEPTH_COMPONENT;if(r===es)return n.DEPTH_STENCIL;if(r===Qo)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===hu)return n.RED;if(r===zl)return n.RED_INTEGER;if(r===uu)return n.RG;if(r===Bl)return n.RG_INTEGER;if(r===kl)return n.RGBA_INTEGER;if(r===yo||r===Mo||r===bo||r===So)if(c===fe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===yo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Mo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===bo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===So)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===yo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Mo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===bo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===So)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===lc||r===hc||r===uc||r===fc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===lc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===hc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===uc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===fc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Hl)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===dc||r===pc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===dc)return c===fe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===pc)return c===fe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===mc||r===gc||r===xc||r===_c||r===vc||r===yc||r===Mc||r===bc||r===Sc||r===Ec||r===wc||r===Tc||r===Ac||r===Rc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===mc)return c===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===gc)return c===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===xc)return c===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===_c)return c===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===vc)return c===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===yc)return c===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Mc)return c===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===bc)return c===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Sc)return c===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ec)return c===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===wc)return c===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Tc)return c===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ac)return c===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Rc)return c===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Eo||r===Cc||r===Pc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Eo)return c===fe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Cc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Pc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===fu||r===Lc||r===Ic||r===Dc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Eo)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Lc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ic)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Dc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===fi?i?n.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var fa=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},$i=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},T0={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),u=this._getHandJoint(l,_);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),m=.02,x=.005;l.inputState.pinching&&d>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new $i;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},da=class extends En{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,d=null,m=null,x=null,_=e.getContextAttributes(),p=null,u=null,M=[],v=[],y=new kt,A=null,R=new He;R.layers.enable(1),R.viewport=new Se;let P=new He;P.layers.enable(2),P.viewport=new Se;let Y=[R,P],S=new fa;S.layers.enable(1),S.layers.enable(2);let E=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let et=M[J];return et===void 0&&(et=new Rs,M[J]=et),et.getTargetRaySpace()},this.getControllerGrip=function(J){let et=M[J];return et===void 0&&(et=new Rs,M[J]=et),et.getGripSpace()},this.getHand=function(J){let et=M[J];return et===void 0&&(et=new Rs,M[J]=et),et.getHandSpace()};function it(J){let et=v.indexOf(J.inputSource);if(et===-1)return;let xt=M[et];xt!==void 0&&(xt.update(J.inputSource,J.frame,l||a),xt.dispatchEvent({type:J.type,data:J.inputSource}))}function ut(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",ut),s.removeEventListener("inputsourceschange",I);for(let J=0;J<M.length;J++){let et=v[J];et!==null&&(v[J]=null,M[J].disconnect(et))}E=null,k=null,t.setRenderTarget(p),m=null,d=null,f=null,s=null,u=null,pt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(y.width,y.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",ut),s.addEventListener("inputsourceschange",I),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(y),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let et={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),u=new mn(m.framebufferWidth,m.framebufferHeight,{format:dn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let et=null,xt=null,Lt=null;_.depth&&(Lt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=_.stencil?es:di,xt=_.stencil?fi:bn);let Tt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(Tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),u=new mn(d.textureWidth,d.textureHeight,{format:dn,type:Kn,depthTexture:new rs(d.textureWidth,d.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let Vt=t.properties.get(u);Vt.__ignoreDepthValues=d.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),pt.setContext(s),pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I(J){for(let et=0;et<J.removed.length;et++){let xt=J.removed[et],Lt=v.indexOf(xt);Lt>=0&&(v[Lt]=null,M[Lt].disconnect(xt))}for(let et=0;et<J.added.length;et++){let xt=J.added[et],Lt=v.indexOf(xt);if(Lt===-1){for(let Vt=0;Vt<M.length;Vt++)if(Vt>=v.length){v.push(xt),Lt=Vt;break}else if(v[Vt]===null){v[Vt]=xt,Lt=Vt;break}if(Lt===-1)break}let Tt=M[Lt];Tt&&Tt.connect(xt)}}let X=new z,L=new z;function Q(J,et,xt){X.setFromMatrixPosition(et.matrixWorld),L.setFromMatrixPosition(xt.matrixWorld);let Lt=X.distanceTo(L),Tt=et.projectionMatrix.elements,Vt=xt.projectionMatrix.elements,Ht=Tt[14]/(Tt[10]-1),It=Tt[14]/(Tt[10]+1),$t=(Tt[9]+1)/Tt[5],K=(Tt[9]-1)/Tt[5],le=(Tt[8]-1)/Tt[0],Nt=(Vt[8]+1)/Vt[0],Dt=Ht*le,At=Ht*Nt,oe=Lt/(-le+Nt),Gt=oe*-le;et.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Gt),J.translateZ(oe),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();let C=Ht+oe,g=It+oe,T=Dt-Gt,U=At+(Lt-Gt),O=$t*It/g*C,F=K*It/g*C;J.projectionMatrix.makePerspective(T,U,O,F,C,g),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function j(J,et){et===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(et.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;S.near=P.near=R.near=J.near,S.far=P.far=R.far=J.far,(E!==S.near||k!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),E=S.near,k=S.far);let et=J.parent,xt=S.cameras;j(S,et);for(let Lt=0;Lt<xt.length;Lt++)j(xt[Lt],et);xt.length===2?Q(S,R,P):S.projectionMatrix.copy(R.projectionMatrix),nt(J,S,et)};function nt(J,et,xt){xt===null?J.matrix.copy(et.matrixWorld):(J.matrix.copy(xt.matrixWorld),J.matrix.invert(),J.matrix.multiply(et.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(et.projectionMatrix),J.projectionMatrixInverse.copy(et.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Is*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)};let rt=null;function at(J,et){if(h=et.getViewerPose(l||a),x=et,h!==null){let xt=h.views;m!==null&&(t.setRenderTargetFramebuffer(u,m.framebuffer),t.setRenderTarget(u));let Lt=!1;xt.length!==S.cameras.length&&(S.cameras.length=0,Lt=!0);for(let Tt=0;Tt<xt.length;Tt++){let Vt=xt[Tt],Ht=null;if(m!==null)Ht=m.getViewport(Vt);else{let $t=f.getViewSubImage(d,Vt);Ht=$t.viewport,Tt===0&&(t.setRenderTargetTextures(u,$t.colorTexture,d.ignoreDepthValues?void 0:$t.depthStencilTexture),t.setRenderTarget(u))}let It=Y[Tt];It===void 0&&(It=new He,It.layers.enable(Tt),It.viewport=new Se,Y[Tt]=It),It.matrix.fromArray(Vt.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(Vt.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),Tt===0&&(S.matrix.copy(It.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Lt===!0&&S.cameras.push(It)}}for(let xt=0;xt<M.length;xt++){let Lt=v[xt],Tt=M[xt];Lt!==null&&Tt!==void 0&&Tt.update(Lt,et,l||a)}rt&&rt(J,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),x=null}let pt=new $l;pt.setAnimationLoop(at),this.setAnimationLoop=function(J){rt=J},this.dispose=function(){}}};function A0(n,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function i(p,u){u.color.getRGB(p.fogColor.value,Zl(n)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,M,v,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),f(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),d(p,u),u.isMeshPhysicalMaterial&&m(p,u,y)):u.isMeshMatcapMaterial?(r(p,u),x(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),_(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(a(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?c(p,u,M,v):u.isSpriteMaterial?l(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Xe&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Xe&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let M=t.get(u).envMap;if(M&&(p.envMap.value=M,p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap){p.lightMap.value=u.lightMap;let v=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=u.lightMapIntensity*v,e(u.lightMap,p.lightMapTransform)}u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function a(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function c(p,u,M,v){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*M,p.scale.value=v*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function l(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function f(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function d(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),t.get(u).envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,M){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Xe&&p.clearcoatNormalScale.value.negate())),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,u){u.matcap&&(p.matcap.value=u.matcap)}function _(p,u){let M=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function R0(n,t,e,i){let s={},r={},a=[],o=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(M,v){let y=v.program;i.uniformBlockBinding(M,y)}function l(M,v){let y=s[M.id];y===void 0&&(x(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",p));let A=v.program;i.updateUBOMapping(M,A);let R=t.render.frame;r[M.id]!==R&&(d(M),r[M.id]=R)}function h(M){let v=f();M.__bindingPointIndex=v;let y=n.createBuffer(),A=M.__size,R=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,A,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function f(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let v=s[M.id],y=M.uniforms,A=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let R=0,P=y.length;R<P;R++){let Y=Array.isArray(y[R])?y[R]:[y[R]];for(let S=0,E=Y.length;S<E;S++){let k=Y[S];if(m(k,R,S,A)===!0){let it=k.__offset,ut=Array.isArray(k.value)?k.value:[k.value],I=0;for(let X=0;X<ut.length;X++){let L=ut[X],Q=_(L);typeof L=="number"||typeof L=="boolean"?(k.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,it+I,k.__data)):L.isMatrix3?(k.__data[0]=L.elements[0],k.__data[1]=L.elements[1],k.__data[2]=L.elements[2],k.__data[3]=0,k.__data[4]=L.elements[3],k.__data[5]=L.elements[4],k.__data[6]=L.elements[5],k.__data[7]=0,k.__data[8]=L.elements[6],k.__data[9]=L.elements[7],k.__data[10]=L.elements[8],k.__data[11]=0):(L.toArray(k.__data,I),I+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,it,k.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(M,v,y,A){let R=M.value,P=v+"_"+y;if(A[P]===void 0)return typeof R=="number"||typeof R=="boolean"?A[P]=R:A[P]=R.clone(),!0;{let Y=A[P];if(typeof R=="number"||typeof R=="boolean"){if(Y!==R)return A[P]=R,!0}else if(Y.equals(R)===!1)return Y.copy(R),!0}return!1}function x(M){let v=M.uniforms,y=0,A=16;for(let P=0,Y=v.length;P<Y;P++){let S=Array.isArray(v[P])?v[P]:[v[P]];for(let E=0,k=S.length;E<k;E++){let it=S[E],ut=Array.isArray(it.value)?it.value:[it.value];for(let I=0,X=ut.length;I<X;I++){let L=ut[I],Q=_(L),j=y%A;j!==0&&A-j<Q.boundary&&(y+=A-j),it.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),it.__offset=y,y+=Q.storage}}}let R=y%A;return R>0&&(y+=A-R),M.__size=y,M.__cache={},this}function _(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function p(M){let v=M.target;v.removeEventListener("dispose",p);let y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function u(){for(let M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:l,dispose:u}}var Fs=class{constructor(t={}){let{canvas:e=Ou(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=a;let m=new Uint32Array(4),x=new Int32Array(4),_=null,p=null,u=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this._useLegacyLights=!1,this.toneMapping=Jn,this.toneMappingExposure=1;let v=this,y=!1,A=0,R=0,P=null,Y=-1,S=null,E=new Se,k=new Se,it=null,ut=new Wt(0),I=0,X=e.width,L=e.height,Q=1,j=null,nt=null,rt=new Se(0,0,X,L),at=new Se(0,0,X,L),pt=!1,J=new Ns,et=!1,xt=!1,Lt=null,Tt=new pe,Vt=new kt,Ht=new z,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function $t(){return P===null?Q:1}let K=i;function le(b,N){for(let B=0;B<b.length;B++){let W=b[B],G=e.getContext(W,N);if(G!==null)return G}return null}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",D,!1),e.addEventListener("webglcontextcreationerror",ft,!1),K===null){let N=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&N.shift(),K=le(N,b),K===null)throw le(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&K instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),K.getShaderPrecisionFormat===void 0&&(K.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Nt,Dt,At,oe,Gt,C,g,T,U,O,F,st,q,tt,ct,ht,Z,dt,w,V,lt,ot,yt,St;function Rt(){Nt=new Yp(K),Dt=new Hp(K,Nt,t),Nt.init(Dt),ot=new w0(K,Nt,Dt),At=new S0(K,Nt,Dt),oe=new Jp(K),Gt=new u0,C=new E0(K,Nt,At,Gt,Dt,ot,oe),g=new Gp(v),T=new qp(v),U=new sf(K,Dt),yt=new Bp(K,Nt,U,Dt),O=new Zp(K,U,oe,yt),F=new tm(K,O,U,oe),w=new Qp(K,Dt,C),ht=new Vp(Gt),st=new h0(v,g,T,Nt,Dt,yt,ht),q=new A0(v,Gt),tt=new d0,ct=new v0(Nt,Dt),dt=new zp(v,g,T,At,F,d,c),Z=new b0(v,F,Dt),St=new R0(K,oe,Dt,At),V=new kp(K,Nt,oe,Dt),lt=new $p(K,Nt,oe,Dt),oe.programs=st.programs,v.capabilities=Dt,v.extensions=Nt,v.properties=Gt,v.renderLists=tt,v.shadowMap=Z,v.state=At,v.info=oe}Rt();let Ct=new da(v,K);this.xr=Ct,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let b=Nt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Nt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(b){b!==void 0&&(Q=b,this.setSize(X,L,!1))},this.getSize=function(b){return b.set(X,L)},this.setSize=function(b,N,B=!0){if(Ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,L=N,e.width=Math.floor(b*Q),e.height=Math.floor(N*Q),B===!0&&(e.style.width=b+"px",e.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(X*Q,L*Q).floor()},this.setDrawingBufferSize=function(b,N,B){X=b,L=N,Q=B,e.width=Math.floor(b*B),e.height=Math.floor(N*B),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(E)},this.getViewport=function(b){return b.copy(rt)},this.setViewport=function(b,N,B,W){b.isVector4?rt.set(b.x,b.y,b.z,b.w):rt.set(b,N,B,W),At.viewport(E.copy(rt).multiplyScalar(Q).floor())},this.getScissor=function(b){return b.copy(at)},this.setScissor=function(b,N,B,W){b.isVector4?at.set(b.x,b.y,b.z,b.w):at.set(b,N,B,W),At.scissor(k.copy(at).multiplyScalar(Q).floor())},this.getScissorTest=function(){return pt},this.setScissorTest=function(b){At.setScissorTest(pt=b)},this.setOpaqueSort=function(b){j=b},this.setTransparentSort=function(b){nt=b},this.getClearColor=function(b){return b.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor.apply(dt,arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha.apply(dt,arguments)},this.clear=function(b=!0,N=!0,B=!0){let W=0;if(b){let G=!1;if(P!==null){let vt=P.texture.format;G=vt===kl||vt===Bl||vt===zl}if(G){let vt=P.texture.type,Ut=vt===Kn||vt===bn||vt===Ia||vt===fi||vt===Ol||vt===Fl,Bt=dt.getClearColor(),Xt=dt.getClearAlpha(),Qt=Bt.r,Zt=Bt.g,Kt=Bt.b;Ut?(m[0]=Qt,m[1]=Zt,m[2]=Kt,m[3]=Xt,K.clearBufferuiv(K.COLOR,0,m)):(x[0]=Qt,x[1]=Zt,x[2]=Kt,x[3]=Xt,K.clearBufferiv(K.COLOR,0,x))}else W|=K.COLOR_BUFFER_BIT}N&&(W|=K.DEPTH_BUFFER_BIT),B&&(W|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",D,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),tt.dispose(),ct.dispose(),Gt.dispose(),g.dispose(),T.dispose(),F.dispose(),yt.dispose(),St.dispose(),st.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",he),Ct.removeEventListener("sessionend",Jt),Lt&&(Lt.dispose(),Lt=null),ue.stop()};function gt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let b=oe.autoReset,N=Z.enabled,B=Z.autoUpdate,W=Z.needsUpdate,G=Z.type;Rt(),oe.autoReset=b,Z.enabled=N,Z.autoUpdate=B,Z.needsUpdate=W,Z.type=G}function ft(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function mt(b){let N=b.target;N.removeEventListener("dispose",mt),Pt(N)}function Pt(b){wt(b),Gt.remove(b)}function wt(b){let N=Gt.get(b).programs;N!==void 0&&(N.forEach(function(B){st.releaseProgram(B)}),b.isShaderMaterial&&st.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,B,W,G,vt){N===null&&(N=It);let Ut=G.isMesh&&G.matrixWorld.determinant()<0,Bt=zt(b,N,B,W,G);At.setMaterial(W,Ut);let Xt=B.index,Qt=1;if(W.wireframe===!0){if(Xt=O.getWireframeAttribute(B),Xt===void 0)return;Qt=2}let Zt=B.drawRange,Kt=B.attributes.position,be=Zt.start*Qt,Ze=(Zt.start+Zt.count)*Qt;vt!==null&&(be=Math.max(be,vt.start*Qt),Ze=Math.min(Ze,(vt.start+vt.count)*Qt)),Xt!==null?(be=Math.max(be,0),Ze=Math.min(Ze,Xt.count)):Kt!=null&&(be=Math.max(be,0),Ze=Math.min(Ze,Kt.count));let Re=Ze-be;if(Re<0||Re===1/0)return;yt.setup(G,W,Bt,B,Xt);let Dn,xe=V;if(Xt!==null&&(Dn=U.get(Xt),xe=lt,xe.setIndex(Dn)),G.isMesh)W.wireframe===!0?(At.setLineWidth(W.wireframeLinewidth*$t()),xe.setMode(K.LINES)):xe.setMode(K.TRIANGLES);else if(G.isLine){let te=W.linewidth;te===void 0&&(te=1),At.setLineWidth(te*$t()),G.isLineSegments?xe.setMode(K.LINES):G.isLineLoop?xe.setMode(K.LINE_LOOP):xe.setMode(K.LINE_STRIP)}else G.isPoints?xe.setMode(K.POINTS):G.isSprite&&xe.setMode(K.TRIANGLES);if(G.isBatchedMesh)xe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)xe.renderInstances(be,Re,G.count);else if(B.isInstancedBufferGeometry){let te=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,mo=Math.min(B.instanceCount,te);xe.renderInstances(be,Re,mo)}else xe.render(be,Re)};function qt(b,N,B){b.transparent===!0&&b.side===je&&b.forceSinglePass===!1?(b.side=Xe,b.needsUpdate=!0,H(b,N,B),b.side=Sn,b.needsUpdate=!0,H(b,N,B),b.side=je):H(b,N,B)}this.compile=function(b,N,B=null){B===null&&(B=b),p=ct.get(B),p.init(),M.push(p),B.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),b!==B&&b.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights(v._useLegacyLights);let W=new Set;return b.traverse(function(G){let vt=G.material;if(vt)if(Array.isArray(vt))for(let Ut=0;Ut<vt.length;Ut++){let Bt=vt[Ut];qt(Bt,B,G),W.add(Bt)}else qt(vt,B,G),W.add(vt)}),M.pop(),p=null,W},this.compileAsync=function(b,N,B=null){let W=this.compile(b,N,B);return new Promise(G=>{function vt(){if(W.forEach(function(Ut){Gt.get(Ut).currentProgram.isReady()&&W.delete(Ut)}),W.size===0){G(b);return}setTimeout(vt,10)}Nt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Ot=null;function ae(b){Ot&&Ot(b)}function he(){ue.stop()}function Jt(){ue.start()}let ue=new $l;ue.setAnimationLoop(ae),typeof self<"u"&&ue.setContext(self),this.setAnimationLoop=function(b){Ot=b,Ct.setAnimationLoop(b),b===null?ue.stop():ue.start()},Ct.addEventListener("sessionstart",he),Ct.addEventListener("sessionend",Jt),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(N),N=Ct.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,N,P),p=ct.get(b,M.length),p.init(),M.push(p),Tt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),J.setFromProjectionMatrix(Tt),xt=this.localClippingEnabled,et=ht.init(this.clippingPlanes,xt),_=tt.get(b,u.length),_.init(),u.push(_),ge(b,N,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(j,nt),this.info.render.frame++,et===!0&&ht.beginShadows();let B=p.state.shadowsArray;if(Z.render(B,b,N),et===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset(),dt.render(_,b),p.setupLights(v._useLegacyLights),N.isArrayCamera){let W=N.cameras;for(let G=0,vt=W.length;G<vt;G++){let Ut=W[G];Yt(_,b,Ut,Ut.viewport)}}else Yt(_,b,N);P!==null&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(v,b,N),yt.resetDefaultState(),Y=-1,S=null,M.pop(),M.length>0?p=M[M.length-1]:p=null,u.pop(),u.length>0?_=u[u.length-1]:_=null};function ge(b,N,B,W){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)B=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||J.intersectsSprite(b)){W&&Ht.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Tt);let Ut=F.update(b),Bt=b.material;Bt.visible&&_.push(b,Ut,Bt,B,Ht.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||J.intersectsObject(b))){let Ut=F.update(b),Bt=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ht.copy(b.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Ht.copy(Ut.boundingSphere.center)),Ht.applyMatrix4(b.matrixWorld).applyMatrix4(Tt)),Array.isArray(Bt)){let Xt=Ut.groups;for(let Qt=0,Zt=Xt.length;Qt<Zt;Qt++){let Kt=Xt[Qt],be=Bt[Kt.materialIndex];be&&be.visible&&_.push(b,Ut,be,B,Ht.z,Kt)}}else Bt.visible&&_.push(b,Ut,Bt,B,Ht.z,null)}}let vt=b.children;for(let Ut=0,Bt=vt.length;Ut<Bt;Ut++)ge(vt[Ut],N,B,W)}function Yt(b,N,B,W){let G=b.opaque,vt=b.transmissive,Ut=b.transparent;p.setupLightsView(B),et===!0&&ht.setGlobalState(v.clippingPlanes,B),vt.length>0&&In(G,vt,N,B),W&&At.viewport(E.copy(W)),G.length>0&&ii(G,N,B),vt.length>0&&ii(vt,N,B),Ut.length>0&&ii(Ut,N,B),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function In(b,N,B,W){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;let vt=Dt.isWebGL2;Lt===null&&(Lt=new mn(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")?Ls:Kn,minFilter:Ps,samples:vt?4:0})),v.getDrawingBufferSize(Vt),vt?Lt.setSize(Vt.x,Vt.y):Lt.setSize(Lr(Vt.x),Lr(Vt.y));let Ut=v.getRenderTarget();v.setRenderTarget(Lt),v.getClearColor(ut),I=v.getClearAlpha(),I<1&&v.setClearColor(16777215,.5),v.clear();let Bt=v.toneMapping;v.toneMapping=Jn,ii(b,B,W),C.updateMultisampleRenderTarget(Lt),C.updateRenderTargetMipmap(Lt);let Xt=!1;for(let Qt=0,Zt=N.length;Qt<Zt;Qt++){let Kt=N[Qt],be=Kt.object,Ze=Kt.geometry,Re=Kt.material,Dn=Kt.group;if(Re.side===je&&be.layers.test(W.layers)){let xe=Re.side;Re.side=Xe,Re.needsUpdate=!0,xs(be,B,W,Ze,Re,Dn),Re.side=xe,Re.needsUpdate=!0,Xt=!0}}Xt===!0&&(C.updateMultisampleRenderTarget(Lt),C.updateRenderTargetMipmap(Lt)),v.setRenderTarget(Ut),v.setClearColor(ut,I),v.toneMapping=Bt}function ii(b,N,B){let W=N.isScene===!0?N.overrideMaterial:null;for(let G=0,vt=b.length;G<vt;G++){let Ut=b[G],Bt=Ut.object,Xt=Ut.geometry,Qt=W===null?Ut.material:W,Zt=Ut.group;Bt.layers.test(B.layers)&&xs(Bt,N,B,Xt,Qt,Zt)}}function xs(b,N,B,W,G,vt){b.onBeforeRender(v,N,B,W,G,vt),b.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(v,N,B,W,b,vt),G.transparent===!0&&G.side===je&&G.forceSinglePass===!1?(G.side=Xe,G.needsUpdate=!0,v.renderBufferDirect(B,N,W,G,b,vt),G.side=Sn,G.needsUpdate=!0,v.renderBufferDirect(B,N,W,G,b,vt),G.side=je):v.renderBufferDirect(B,N,W,G,b,vt),b.onAfterRender(v,N,B,W,G,vt)}function H(b,N,B){N.isScene!==!0&&(N=It);let W=Gt.get(b),G=p.state.lights,vt=p.state.shadowsArray,Ut=G.state.version,Bt=st.getParameters(b,G.state,vt,N,B),Xt=st.getProgramCacheKey(Bt),Qt=W.programs;W.environment=b.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(b.isMeshStandardMaterial?T:g).get(b.envMap||W.environment),Qt===void 0&&(b.addEventListener("dispose",mt),Qt=new Map,W.programs=Qt);let Zt=Qt.get(Xt);if(Zt!==void 0){if(W.currentProgram===Zt&&W.lightsStateVersion===Ut)return _t(b,Bt),Zt}else Bt.uniforms=st.getUniforms(b),b.onBuild(B,Bt,v),b.onBeforeCompile(Bt,v),Zt=st.acquireProgram(Bt,Xt),Qt.set(Xt,Zt),W.uniforms=Bt.uniforms;let Kt=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Kt.clippingPlanes=ht.uniform),_t(b,Bt),W.needsLights=bt(b),W.lightsStateVersion=Ut,W.needsLights&&(Kt.ambientLightColor.value=G.state.ambient,Kt.lightProbe.value=G.state.probe,Kt.directionalLights.value=G.state.directional,Kt.directionalLightShadows.value=G.state.directionalShadow,Kt.spotLights.value=G.state.spot,Kt.spotLightShadows.value=G.state.spotShadow,Kt.rectAreaLights.value=G.state.rectArea,Kt.ltc_1.value=G.state.rectAreaLTC1,Kt.ltc_2.value=G.state.rectAreaLTC2,Kt.pointLights.value=G.state.point,Kt.pointLightShadows.value=G.state.pointShadow,Kt.hemisphereLights.value=G.state.hemi,Kt.directionalShadowMap.value=G.state.directionalShadowMap,Kt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Kt.spotShadowMap.value=G.state.spotShadowMap,Kt.spotLightMatrix.value=G.state.spotLightMatrix,Kt.spotLightMap.value=G.state.spotLightMap,Kt.pointShadowMap.value=G.state.pointShadowMap,Kt.pointShadowMatrix.value=G.state.pointShadowMatrix),W.currentProgram=Zt,W.uniformsList=null,Zt}function $(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=ji.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function _t(b,N){let B=Gt.get(b);B.outputColorSpace=N.outputColorSpace,B.batching=N.batching,B.instancing=N.instancing,B.instancingColor=N.instancingColor,B.skinning=N.skinning,B.morphTargets=N.morphTargets,B.morphNormals=N.morphNormals,B.morphColors=N.morphColors,B.morphTargetsCount=N.morphTargetsCount,B.numClippingPlanes=N.numClippingPlanes,B.numIntersection=N.numClipIntersection,B.vertexAlphas=N.vertexAlphas,B.vertexTangents=N.vertexTangents,B.toneMapping=N.toneMapping}function zt(b,N,B,W,G){N.isScene!==!0&&(N=It),C.resetTextureUnits();let vt=N.fog,Ut=W.isMeshStandardMaterial?N.environment:null,Bt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:pn,Xt=(W.isMeshStandardMaterial?T:g).get(W.envMap||Ut),Qt=W.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Zt=!!B.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Kt=!!B.morphAttributes.position,be=!!B.morphAttributes.normal,Ze=!!B.morphAttributes.color,Re=Jn;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Re=v.toneMapping);let Dn=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,xe=Dn!==void 0?Dn.length:0,te=Gt.get(W),mo=p.state.lights;if(et===!0&&(xt===!0||b!==S)){let rn=b===S&&W.id===Y;ht.setState(W,b,rn)}let ye=!1;W.version===te.__version?(te.needsLights&&te.lightsStateVersion!==mo.state.version||te.outputColorSpace!==Bt||G.isBatchedMesh&&te.batching===!1||!G.isBatchedMesh&&te.batching===!0||G.isInstancedMesh&&te.instancing===!1||!G.isInstancedMesh&&te.instancing===!0||G.isSkinnedMesh&&te.skinning===!1||!G.isSkinnedMesh&&te.skinning===!0||G.isInstancedMesh&&te.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&te.instancingColor===!1&&G.instanceColor!==null||te.envMap!==Xt||W.fog===!0&&te.fog!==vt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==ht.numPlanes||te.numIntersection!==ht.numIntersection)||te.vertexAlphas!==Qt||te.vertexTangents!==Zt||te.morphTargets!==Kt||te.morphNormals!==be||te.morphColors!==Ze||te.toneMapping!==Re||Dt.isWebGL2===!0&&te.morphTargetsCount!==xe)&&(ye=!0):(ye=!0,te.__version=W.version);let si=te.currentProgram;ye===!0&&(si=H(W,N,G));let tc=!1,_s=!1,go=!1,De=si.getUniforms(),ri=te.uniforms;if(At.useProgram(si.program)&&(tc=!0,_s=!0,go=!0),W.id!==Y&&(Y=W.id,_s=!0),tc||S!==b){De.setValue(K,"projectionMatrix",b.projectionMatrix),De.setValue(K,"viewMatrix",b.matrixWorldInverse);let rn=De.map.cameraPosition;rn!==void 0&&rn.setValue(K,Ht.setFromMatrixPosition(b.matrixWorld)),Dt.logarithmicDepthBuffer&&De.setValue(K,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&De.setValue(K,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,_s=!0,go=!0)}if(G.isSkinnedMesh){De.setOptional(K,G,"bindMatrix"),De.setOptional(K,G,"bindMatrixInverse");let rn=G.skeleton;rn&&(Dt.floatVertexTextures?(rn.boneTexture===null&&rn.computeBoneTexture(),De.setValue(K,"boneTexture",rn.boneTexture,C)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}G.isBatchedMesh&&(De.setOptional(K,G,"batchingTexture"),De.setValue(K,"batchingTexture",G._matricesTexture,C));let xo=B.morphAttributes;if((xo.position!==void 0||xo.normal!==void 0||xo.color!==void 0&&Dt.isWebGL2===!0)&&w.update(G,B,si),(_s||te.receiveShadow!==G.receiveShadow)&&(te.receiveShadow=G.receiveShadow,De.setValue(K,"receiveShadow",G.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(ri.envMap.value=Xt,ri.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),_s&&(De.setValue(K,"toneMappingExposure",v.toneMappingExposure),te.needsLights&&Et(ri,go),vt&&W.fog===!0&&q.refreshFogUniforms(ri,vt),q.refreshMaterialUniforms(ri,W,Q,L,Lt),ji.upload(K,$(te),ri,C)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ji.upload(K,$(te),ri,C),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&De.setValue(K,"center",G.center),De.setValue(K,"modelViewMatrix",G.modelViewMatrix),De.setValue(K,"normalMatrix",G.normalMatrix),De.setValue(K,"modelMatrix",G.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let rn=W.uniformsGroups;for(let _o=0,Th=rn.length;_o<Th;_o++)if(Dt.isWebGL2){let ec=rn[_o];St.update(ec,si),St.bind(ec,si)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return si}function Et(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function bt(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,N,B){Gt.get(b.texture).__webglTexture=N,Gt.get(b.depthTexture).__webglTexture=B;let W=Gt.get(b);W.__hasExternalTextures=!0,W.__hasExternalTextures&&(W.__autoAllocateDepthBuffer=B===void 0,W.__autoAllocateDepthBuffer||Nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(b,N){let B=Gt.get(b);B.__webglFramebuffer=N,B.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,B=0){P=b,A=N,R=B;let W=!0,G=null,vt=!1,Ut=!1;if(b){let Xt=Gt.get(b);Xt.__useDefaultFramebuffer!==void 0?(At.bindFramebuffer(K.FRAMEBUFFER,null),W=!1):Xt.__webglFramebuffer===void 0?C.setupRenderTarget(b):Xt.__hasExternalTextures&&C.rebindTextures(b,Gt.get(b.texture).__webglTexture,Gt.get(b.depthTexture).__webglTexture);let Qt=b.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Ut=!0);let Zt=Gt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Zt[N])?G=Zt[N][B]:G=Zt[N],vt=!0):Dt.isWebGL2&&b.samples>0&&C.useMultisampledRTT(b)===!1?G=Gt.get(b).__webglMultisampledFramebuffer:Array.isArray(Zt)?G=Zt[B]:G=Zt,E.copy(b.viewport),k.copy(b.scissor),it=b.scissorTest}else E.copy(rt).multiplyScalar(Q).floor(),k.copy(at).multiplyScalar(Q).floor(),it=pt;if(At.bindFramebuffer(K.FRAMEBUFFER,G)&&Dt.drawBuffers&&W&&At.drawBuffers(b,G),At.viewport(E),At.scissor(k),At.setScissorTest(it),vt){let Xt=Gt.get(b.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+N,Xt.__webglTexture,B)}else if(Ut){let Xt=Gt.get(b.texture),Qt=N||0;K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,Xt.__webglTexture,B||0,Qt)}Y=-1},this.readRenderTargetPixels=function(b,N,B,W,G,vt,Ut){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Gt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ut!==void 0&&(Bt=Bt[Ut]),Bt){At.bindFramebuffer(K.FRAMEBUFFER,Bt);try{let Xt=b.texture,Qt=Xt.format,Zt=Xt.type;if(Qt!==dn&&ot.convert(Qt)!==K.getParameter(K.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Kt=Zt===Ls&&(Nt.has("EXT_color_buffer_half_float")||Dt.isWebGL2&&Nt.has("EXT_color_buffer_float"));if(Zt!==Kn&&ot.convert(Zt)!==K.getParameter(K.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Zt===Zn&&(Dt.isWebGL2||Nt.has("OES_texture_float")||Nt.has("WEBGL_color_buffer_float")))&&!Kt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-W&&B>=0&&B<=b.height-G&&K.readPixels(N,B,W,G,ot.convert(Qt),ot.convert(Zt),vt)}finally{let Xt=P!==null?Gt.get(P).__webglFramebuffer:null;At.bindFramebuffer(K.FRAMEBUFFER,Xt)}}},this.copyFramebufferToTexture=function(b,N,B=0){let W=Math.pow(2,-B),G=Math.floor(N.image.width*W),vt=Math.floor(N.image.height*W);C.setTexture2D(N,0),K.copyTexSubImage2D(K.TEXTURE_2D,B,0,0,b.x,b.y,G,vt),At.unbindTexture()},this.copyTextureToTexture=function(b,N,B,W=0){let G=N.image.width,vt=N.image.height,Ut=ot.convert(B.format),Bt=ot.convert(B.type);C.setTexture2D(B,0),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,B.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,B.unpackAlignment),N.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,W,b.x,b.y,G,vt,Ut,Bt,N.image.data):N.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,W,b.x,b.y,N.mipmaps[0].width,N.mipmaps[0].height,Ut,N.mipmaps[0].data):K.texSubImage2D(K.TEXTURE_2D,W,b.x,b.y,Ut,Bt,N.image),W===0&&B.generateMipmaps&&K.generateMipmap(K.TEXTURE_2D),At.unbindTexture()},this.copyTextureToTexture3D=function(b,N,B,W,G=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let vt=b.max.x-b.min.x+1,Ut=b.max.y-b.min.y+1,Bt=b.max.z-b.min.z+1,Xt=ot.convert(W.format),Qt=ot.convert(W.type),Zt;if(W.isData3DTexture)C.setTexture3D(W,0),Zt=K.TEXTURE_3D;else if(W.isDataArrayTexture||W.isCompressedArrayTexture)C.setTexture2DArray(W,0),Zt=K.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,W.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,W.unpackAlignment);let Kt=K.getParameter(K.UNPACK_ROW_LENGTH),be=K.getParameter(K.UNPACK_IMAGE_HEIGHT),Ze=K.getParameter(K.UNPACK_SKIP_PIXELS),Re=K.getParameter(K.UNPACK_SKIP_ROWS),Dn=K.getParameter(K.UNPACK_SKIP_IMAGES),xe=B.isCompressedTexture?B.mipmaps[G]:B.image;K.pixelStorei(K.UNPACK_ROW_LENGTH,xe.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,xe.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,b.min.x),K.pixelStorei(K.UNPACK_SKIP_ROWS,b.min.y),K.pixelStorei(K.UNPACK_SKIP_IMAGES,b.min.z),B.isDataTexture||B.isData3DTexture?K.texSubImage3D(Zt,G,N.x,N.y,N.z,vt,Ut,Bt,Xt,Qt,xe.data):B.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),K.compressedTexSubImage3D(Zt,G,N.x,N.y,N.z,vt,Ut,Bt,Xt,xe.data)):K.texSubImage3D(Zt,G,N.x,N.y,N.z,vt,Ut,Bt,Xt,Qt,xe),K.pixelStorei(K.UNPACK_ROW_LENGTH,Kt),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,be),K.pixelStorei(K.UNPACK_SKIP_PIXELS,Ze),K.pixelStorei(K.UNPACK_SKIP_ROWS,Re),K.pixelStorei(K.UNPACK_SKIP_IMAGES,Dn),G===0&&W.generateMipmaps&&K.generateMipmap(Zt),At.unbindTexture()},this.initTexture=function(b){b.isCubeTexture?C.setTextureCube(b,0):b.isData3DTexture?C.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?C.setTexture2DArray(b,0):C.setTexture2D(b,0),At.unbindTexture()},this.resetState=function(){A=0,R=0,P=null,At.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Ua?"display-p3":"srgb",e.unpackColorSpace=ce.workingColorSpace===Jr?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ie?pi:Vl}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===pi?Ie:pn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},pa=class extends Fs{};pa.prototype.isWebGL1Renderer=!0;var os=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Vr=class extends Qe{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Le,h=Le,f,d){super(null,a,o,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class extends we{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Wi=new pe,El=new pe,Mr=[],wl=new gn,C0=new pe,Ss=new _e,Es=new wn,_i=class extends _e{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new An(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,C0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Wi),wl.copy(t.boundingBox).applyMatrix4(Wi),this.boundingBox.union(wl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Wi),Es.copy(t.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(Es)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(i),t.ray.intersectsSphere(Es)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wi),El.multiplyMatrices(i,Wi),Ss.matrixWorld=El,Ss.raycast(t,Mr);for(let a=0,o=Mr.length;a<o;a++){let c=Mr[a];c.instanceId=r,c.object=this,e.push(c)}Mr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new An(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var zs=class extends jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Tl=new z,Al=new z,Rl=new pe,Zo=new xi,br=new wn,ma=class extends Ve{constructor(t=new Ge,e=new zs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Tl.fromBufferAttribute(e,s-1),Al.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Tl.distanceTo(Al);t.setAttribute("lineDistance",new Pe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),br.copy(i.boundingSphere),br.applyMatrix4(s),br.radius+=r,t.ray.intersectsSphere(br)===!1)return;Rl.copy(s).invert(),Zo.copy(t.ray).applyMatrix4(Rl);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new z,h=new z,f=new z,d=new z,m=this.isLineSegments?2:1,x=i.index,p=i.attributes.position;if(x!==null){let u=Math.max(0,a.start),M=Math.min(x.count,a.start+a.count);for(let v=u,y=M-1;v<y;v+=m){let A=x.getX(v),R=x.getX(v+1);if(l.fromBufferAttribute(p,A),h.fromBufferAttribute(p,R),Zo.distanceSqToSegment(l,h,d,f)>c)continue;d.applyMatrix4(this.matrixWorld);let Y=t.ray.origin.distanceTo(d);Y<t.near||Y>t.far||e.push({distance:Y,point:f.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let u=Math.max(0,a.start),M=Math.min(p.count,a.start+a.count);for(let v=u,y=M-1;v<y;v+=m){if(l.fromBufferAttribute(p,v),h.fromBufferAttribute(p,v+1),Zo.distanceSqToSegment(l,h,d,f)>c)continue;d.applyMatrix4(this.matrixWorld);let R=t.ray.origin.distanceTo(d);R<t.near||R>t.far||e.push({distance:R,point:f.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Cl=new z,Pl=new z,Gr=class extends ma{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Cl.fromBufferAttribute(e,s),Pl.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Cl.distanceTo(Pl);t.setAttribute("lineDistance",new Pe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var vi=class extends Qe{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ga=class n extends Ge{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(r.slice(),3)),this.setAttribute("uv",new Pe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let v=new z,y=new z,A=new z;for(let R=0;R<e.length;R+=3)m(e[R+0],v),m(e[R+1],y),m(e[R+2],A),c(v,y,A,M)}function c(M,v,y,A){let R=A+1,P=[];for(let Y=0;Y<=R;Y++){P[Y]=[];let S=M.clone().lerp(y,Y/R),E=v.clone().lerp(y,Y/R),k=R-Y;for(let it=0;it<=k;it++)it===0&&Y===R?P[Y][it]=S:P[Y][it]=S.clone().lerp(E,it/k)}for(let Y=0;Y<R;Y++)for(let S=0;S<2*(R-Y)-1;S++){let E=Math.floor(S/2);S%2===0?(d(P[Y][E+1]),d(P[Y+1][E]),d(P[Y][E])):(d(P[Y][E+1]),d(P[Y+1][E+1]),d(P[Y+1][E]))}}function l(M){let v=new z;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(M),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let M=new z;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let y=p(M)/2/Math.PI+.5,A=u(M)/Math.PI+.5;a.push(y,1-A)}x(),f()}function f(){for(let M=0;M<a.length;M+=6){let v=a[M+0],y=a[M+2],A=a[M+4],R=Math.max(v,y,A),P=Math.min(v,y,A);R>.9&&P<.1&&(v<.2&&(a[M+0]+=1),y<.2&&(a[M+2]+=1),A<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function m(M,v){let y=M*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function x(){let M=new z,v=new z,y=new z,A=new z,R=new kt,P=new kt,Y=new kt;for(let S=0,E=0;S<r.length;S+=9,E+=6){M.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),R.set(a[E+0],a[E+1]),P.set(a[E+2],a[E+3]),Y.set(a[E+4],a[E+5]),A.copy(M).add(v).add(y).divideScalar(3);let k=p(A);_(R,E+0,M,k),_(P,E+2,v,k),_(Y,E+4,y,k)}}function _(M,v,y,A){A<0&&M.x===1&&(a[v]=M.x-1),y.x===0&&y.z===0&&(a[v]=A/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function u(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Wr=class n extends ga{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Xr=class extends jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=La,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Sr(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function P0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var as=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xa=class extends as{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nc:r=t,o=2*e-i;break;case Oc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Nc:a=t,c=2*i-e;break;case Oc:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,x=(i-e)/(s-e),_=x*x,p=_*x,u=-d*p+2*d*_-d*x,M=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*x+1,v=(-1-m)*p+(1.5+m)*_+.5*x,y=m*p-m*_;for(let A=0;A!==o;++A)r[A]=u*a[h+A]+M*a[l+A]+v*a[c+A]+y*a[f+A];return r}},_a=class extends as{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*f+a[c+d]*h;return r}},va=class extends as{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sr(e,this.TimeBufferType),this.values=Sr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Sr(t.times,Array),values:Sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case wr:e=this.InterpolantFactoryMethodDiscrete;break;case Tr:e=this.InterpolantFactoryMethodLinear;break;case wo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return Tr;case this.InterpolantFactoryMethodSmooth:return wo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&P0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===wo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*i,d=f-i,m=f+i;for(let x=0;x!==i;++x){let _=e[f+x];if(_!==e[d+x]||_!==e[m+x]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*i,d=a*i;for(let m=0;m!==i;++m)e[d+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=Tr;var yi=class extends xn{};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=wr;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends xn{};ya.prototype.ValueTypeName="color";var Ma=class extends xn{};Ma.prototype.ValueTypeName="number";var ba=class extends as{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)tn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Bs=class extends xn{InterpolantFactoryMethodLinear(t){return new ba(this.times,this.values,this.getValueSize(),t)}};Bs.prototype.ValueTypeName="quaternion";Bs.prototype.DefaultInterpolation=Tr;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends xn{};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=wr;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends xn{};Sa.prototype.ValueTypeName="vector";var Ea=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let m=l[f],x=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null}}},L0=new Ea,wa=class{constructor(t){this.manager=t!==void 0?t:L0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};wa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ta=class extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}};var $o=new pe,Ll=new z,Il=new z,Aa=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Ll.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ll),Il.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Il),e.updateMatrixWorld(),$o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($o),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply($o)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ra=class extends Aa{constructor(){super(new kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qr=class extends Ta{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Ra}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Fa="\\[\\]\\.:\\/",I0=new RegExp("["+Fa+"]","g"),za="[^"+Fa+"]",D0="[^"+Fa.replace("\\.","")+"]",U0=/((?:WC+[\/:])*)/.source.replace("WC",za),N0=/(WCOD+)?/.source.replace("WCOD",D0),O0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",za),F0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",za),z0=new RegExp("^"+U0+N0+O0+F0+"$"),B0=["material","materials","bones","map"],Ca=class{constructor(t,e,i){let s=i||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},de=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(I0,"")}static parseTrackName(t){let e=z0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);B0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=Ca;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mg=new Float32Array(1);var Yr=class{constructor(t,e,i=0,s=1/0){this.ray=new xi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ds,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,i=[]){return Pa(t,this,i,e),i.sort(Dl),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Pa(t[s],this,i,e);return i.sort(Dl),i}};function Dl(n,t){return n.distance-t.distance}function Pa(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)Pa(s[r],t,e,!0)}}var ks=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Fe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var eh={type:"change"},Ba={type:"start"},nh={type:"end"},jr=new xi,ih=new Ke,k0=Math.cos(70*Xl.DEG2RAD),Qr=class extends En{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_n.ROTATE,MIDDLE:_n.DOLLY,RIGHT:_n.PAN},this.touches={ONE:Rn.ROTATE,TWO:Rn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(w){w.addEventListener("keydown",F),this._domElementKeyEvents=w},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",F),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(eh),i.update(),r=s.NONE},this.update=(function(){let w=new z,V=new tn().setFromUnitVectors(t.up,new z(0,1,0)),lt=V.clone().invert(),ot=new z,yt=new tn,St=new z,Rt=2*Math.PI;return function(gt=null){let D=i.object.position;w.copy(D).sub(i.target),w.applyQuaternion(V),o.setFromVector3(w),i.autoRotate&&r===s.NONE&&k(S(gt)),i.enableDamping?(o.theta+=c.theta*i.dampingFactor,o.phi+=c.phi*i.dampingFactor):(o.theta+=c.theta,o.phi+=c.phi);let ft=i.minAzimuthAngle,mt=i.maxAzimuthAngle;isFinite(ft)&&isFinite(mt)&&(ft<-Math.PI?ft+=Rt:ft>Math.PI&&(ft-=Rt),mt<-Math.PI?mt+=Rt:mt>Math.PI&&(mt-=Rt),ft<=mt?o.theta=Math.max(ft,Math.min(mt,o.theta)):o.theta=o.theta>(ft+mt)/2?Math.max(ft,o.theta):Math.min(mt,o.theta)),o.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,o.phi)),o.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(h,i.dampingFactor):i.target.add(h),i.target.sub(i.cursor),i.target.clampLength(i.minTargetRadius,i.maxTargetRadius),i.target.add(i.cursor),i.zoomToCursor&&R||i.object.isOrthographicCamera?o.radius=nt(o.radius):o.radius=nt(o.radius*l),w.setFromSpherical(o),w.applyQuaternion(lt),D.copy(i.target).add(w),i.object.lookAt(i.target),i.enableDamping===!0?(c.theta*=1-i.dampingFactor,c.phi*=1-i.dampingFactor,h.multiplyScalar(1-i.dampingFactor)):(c.set(0,0,0),h.set(0,0,0));let Pt=!1;if(i.zoomToCursor&&R){let wt=null;if(i.object.isPerspectiveCamera){let qt=w.length();wt=nt(qt*l);let Ot=qt-wt;i.object.position.addScaledVector(y,Ot),i.object.updateMatrixWorld()}else if(i.object.isOrthographicCamera){let qt=new z(A.x,A.y,0);qt.unproject(i.object),i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/l)),i.object.updateProjectionMatrix(),Pt=!0;let Ot=new z(A.x,A.y,0);Ot.unproject(i.object),i.object.position.sub(Ot).add(qt),i.object.updateMatrixWorld(),wt=w.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;wt!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(wt).add(i.object.position):(jr.origin.copy(i.object.position),jr.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(jr.direction))<k0?t.lookAt(i.target):(ih.setFromNormalAndCoplanarPoint(i.object.up,i.target),jr.intersectPlane(ih,i.target))))}else i.object.isOrthographicCamera&&(i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/l)),i.object.updateProjectionMatrix(),Pt=!0);return l=1,R=!1,Pt||ot.distanceToSquared(i.object.position)>a||8*(1-yt.dot(i.object.quaternion))>a||St.distanceToSquared(i.target)>0?(i.dispatchEvent(eh),ot.copy(i.object.position),yt.copy(i.object.quaternion),St.copy(i.target),!0):!1}})(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",tt),i.domElement.removeEventListener("pointerdown",Gt),i.domElement.removeEventListener("pointercancel",g),i.domElement.removeEventListener("wheel",O),i.domElement.removeEventListener("pointermove",C),i.domElement.removeEventListener("pointerup",g),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",F),i._domElementKeyEvents=null)};let i=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,a=1e-6,o=new ks,c=new ks,l=1,h=new z,f=new kt,d=new kt,m=new kt,x=new kt,_=new kt,p=new kt,u=new kt,M=new kt,v=new kt,y=new z,A=new kt,R=!1,P=[],Y={};function S(w){return w!==null?2*Math.PI/60*i.autoRotateSpeed*w:2*Math.PI/60/60*i.autoRotateSpeed}function E(w){let V=Math.abs(w)/(100*(window.devicePixelRatio|0));return Math.pow(.95,i.zoomSpeed*V)}function k(w){c.theta-=w}function it(w){c.phi-=w}let ut=(function(){let w=new z;return function(lt,ot){w.setFromMatrixColumn(ot,0),w.multiplyScalar(-lt),h.add(w)}})(),I=(function(){let w=new z;return function(lt,ot){i.screenSpacePanning===!0?w.setFromMatrixColumn(ot,1):(w.setFromMatrixColumn(ot,0),w.crossVectors(i.object.up,w)),w.multiplyScalar(lt),h.add(w)}})(),X=(function(){let w=new z;return function(lt,ot){let yt=i.domElement;if(i.object.isPerspectiveCamera){let St=i.object.position;w.copy(St).sub(i.target);let Rt=w.length();Rt*=Math.tan(i.object.fov/2*Math.PI/180),ut(2*lt*Rt/yt.clientHeight,i.object.matrix),I(2*ot*Rt/yt.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(ut(lt*(i.object.right-i.object.left)/i.object.zoom/yt.clientWidth,i.object.matrix),I(ot*(i.object.top-i.object.bottom)/i.object.zoom/yt.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}})();function L(w){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?l/=w:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function Q(w){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?l*=w:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function j(w,V){if(!i.zoomToCursor)return;R=!0;let lt=i.domElement.getBoundingClientRect(),ot=w-lt.left,yt=V-lt.top,St=lt.width,Rt=lt.height;A.x=ot/St*2-1,A.y=-(yt/Rt)*2+1,y.set(A.x,A.y,1).unproject(i.object).sub(i.object.position).normalize()}function nt(w){return Math.max(i.minDistance,Math.min(i.maxDistance,w))}function rt(w){f.set(w.clientX,w.clientY)}function at(w){j(w.clientX,w.clientX),u.set(w.clientX,w.clientY)}function pt(w){x.set(w.clientX,w.clientY)}function J(w){d.set(w.clientX,w.clientY),m.subVectors(d,f).multiplyScalar(i.rotateSpeed);let V=i.domElement;k(2*Math.PI*m.x/V.clientHeight),it(2*Math.PI*m.y/V.clientHeight),f.copy(d),i.update()}function et(w){M.set(w.clientX,w.clientY),v.subVectors(M,u),v.y>0?L(E(v.y)):v.y<0&&Q(E(v.y)),u.copy(M),i.update()}function xt(w){_.set(w.clientX,w.clientY),p.subVectors(_,x).multiplyScalar(i.panSpeed),X(p.x,p.y),x.copy(_),i.update()}function Lt(w){j(w.clientX,w.clientY),w.deltaY<0?Q(E(w.deltaY)):w.deltaY>0&&L(E(w.deltaY)),i.update()}function Tt(w){let V=!1;switch(w.code){case i.keys.UP:w.ctrlKey||w.metaKey||w.shiftKey?it(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):X(0,i.keyPanSpeed),V=!0;break;case i.keys.BOTTOM:w.ctrlKey||w.metaKey||w.shiftKey?it(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):X(0,-i.keyPanSpeed),V=!0;break;case i.keys.LEFT:w.ctrlKey||w.metaKey||w.shiftKey?k(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):X(i.keyPanSpeed,0),V=!0;break;case i.keys.RIGHT:w.ctrlKey||w.metaKey||w.shiftKey?k(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):X(-i.keyPanSpeed,0),V=!0;break}V&&(w.preventDefault(),i.update())}function Vt(w){if(P.length===1)f.set(w.pageX,w.pageY);else{let V=dt(w),lt=.5*(w.pageX+V.x),ot=.5*(w.pageY+V.y);f.set(lt,ot)}}function Ht(w){if(P.length===1)x.set(w.pageX,w.pageY);else{let V=dt(w),lt=.5*(w.pageX+V.x),ot=.5*(w.pageY+V.y);x.set(lt,ot)}}function It(w){let V=dt(w),lt=w.pageX-V.x,ot=w.pageY-V.y,yt=Math.sqrt(lt*lt+ot*ot);u.set(0,yt)}function $t(w){i.enableZoom&&It(w),i.enablePan&&Ht(w)}function K(w){i.enableZoom&&It(w),i.enableRotate&&Vt(w)}function le(w){if(P.length==1)d.set(w.pageX,w.pageY);else{let lt=dt(w),ot=.5*(w.pageX+lt.x),yt=.5*(w.pageY+lt.y);d.set(ot,yt)}m.subVectors(d,f).multiplyScalar(i.rotateSpeed);let V=i.domElement;k(2*Math.PI*m.x/V.clientHeight),it(2*Math.PI*m.y/V.clientHeight),f.copy(d)}function Nt(w){if(P.length===1)_.set(w.pageX,w.pageY);else{let V=dt(w),lt=.5*(w.pageX+V.x),ot=.5*(w.pageY+V.y);_.set(lt,ot)}p.subVectors(_,x).multiplyScalar(i.panSpeed),X(p.x,p.y),x.copy(_)}function Dt(w){let V=dt(w),lt=w.pageX-V.x,ot=w.pageY-V.y,yt=Math.sqrt(lt*lt+ot*ot);M.set(0,yt),v.set(0,Math.pow(M.y/u.y,i.zoomSpeed)),L(v.y),u.copy(M);let St=(w.pageX+V.x)*.5,Rt=(w.pageY+V.y)*.5;j(St,Rt)}function At(w){i.enableZoom&&Dt(w),i.enablePan&&Nt(w)}function oe(w){i.enableZoom&&Dt(w),i.enableRotate&&le(w)}function Gt(w){i.enabled!==!1&&(P.length===0&&(i.domElement.setPointerCapture(w.pointerId),i.domElement.addEventListener("pointermove",C),i.domElement.addEventListener("pointerup",g)),ct(w),w.pointerType==="touch"?st(w):T(w))}function C(w){i.enabled!==!1&&(w.pointerType==="touch"?q(w):U(w))}function g(w){ht(w),P.length===0&&(i.domElement.releasePointerCapture(w.pointerId),i.domElement.removeEventListener("pointermove",C),i.domElement.removeEventListener("pointerup",g)),i.dispatchEvent(nh),r=s.NONE}function T(w){let V;switch(w.button){case 0:V=i.mouseButtons.LEFT;break;case 1:V=i.mouseButtons.MIDDLE;break;case 2:V=i.mouseButtons.RIGHT;break;default:V=-1}switch(V){case _n.DOLLY:if(i.enableZoom===!1)return;at(w),r=s.DOLLY;break;case _n.ROTATE:if(w.ctrlKey||w.metaKey||w.shiftKey){if(i.enablePan===!1)return;pt(w),r=s.PAN}else{if(i.enableRotate===!1)return;rt(w),r=s.ROTATE}break;case _n.PAN:if(w.ctrlKey||w.metaKey||w.shiftKey){if(i.enableRotate===!1)return;rt(w),r=s.ROTATE}else{if(i.enablePan===!1)return;pt(w),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&i.dispatchEvent(Ba)}function U(w){switch(r){case s.ROTATE:if(i.enableRotate===!1)return;J(w);break;case s.DOLLY:if(i.enableZoom===!1)return;et(w);break;case s.PAN:if(i.enablePan===!1)return;xt(w);break}}function O(w){i.enabled===!1||i.enableZoom===!1||r!==s.NONE||(w.preventDefault(),i.dispatchEvent(Ba),Lt(w),i.dispatchEvent(nh))}function F(w){i.enabled===!1||i.enablePan===!1||Tt(w)}function st(w){switch(Z(w),P.length){case 1:switch(i.touches.ONE){case Rn.ROTATE:if(i.enableRotate===!1)return;Vt(w),r=s.TOUCH_ROTATE;break;case Rn.PAN:if(i.enablePan===!1)return;Ht(w),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(i.touches.TWO){case Rn.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;$t(w),r=s.TOUCH_DOLLY_PAN;break;case Rn.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;K(w),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&i.dispatchEvent(Ba)}function q(w){switch(Z(w),r){case s.TOUCH_ROTATE:if(i.enableRotate===!1)return;le(w),i.update();break;case s.TOUCH_PAN:if(i.enablePan===!1)return;Nt(w),i.update();break;case s.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;At(w),i.update();break;case s.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;oe(w),i.update();break;default:r=s.NONE}}function tt(w){i.enabled!==!1&&w.preventDefault()}function ct(w){P.push(w.pointerId)}function ht(w){delete Y[w.pointerId];for(let V=0;V<P.length;V++)if(P[V]==w.pointerId){P.splice(V,1);return}}function Z(w){let V=Y[w.pointerId];V===void 0&&(V=new kt,Y[w.pointerId]=V),V.set(w.pageX,w.pageY)}function dt(w){let V=w.pointerId===P[0]?P[1]:P[0];return Y[V]}i.domElement.addEventListener("contextmenu",tt),i.domElement.addEventListener("pointerdown",Gt),i.domElement.addEventListener("pointercancel",g),i.domElement.addEventListener("wheel",O,{passive:!1}),this.update()}};var me={uT:{value:0},uN:{value:0},uGrow:{value:0},uFold:{value:0},uFocus:{value:new z(0,0,60)},uRect:{value:new Se(-640,-570,500,500)},uCut:{value:new Se(0,0,-1,0)}},sh=`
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
`;function Qn(n={}){let t=new Xr({vertexColors:!0,side:n.double?je:Sn});return t.defines=Object.assign(t.defines||{},n.defs||{}),t.onBeforeCompile=e=>{Object.assign(e.uniforms,me),e.vertexShader=sh+e.vertexShader.replace("#include <begin_vertex>",rh).replace("#include <color_vertex>",`#include <color_vertex>
#ifdef INST
 vColor*=mix(vec3(1.),iCol,aTint);
#endif`).replace("#include <project_vertex>",`#include <project_vertex>
`+H0),e.fragmentShader=V0+e.fragmentShader.replace("#include <color_fragment>",G0).replace("#include <opaque_fragment>",W0)},t.customProgramCacheKey=()=>"ink"+JSON.stringify(n.defs||{}),t}function ka(n={}){let t=new Os({depthPacking:Da});return t.defines=Object.assign(t.defines||{},n.defs||{}),t.onBeforeCompile=e=>{Object.assign(e.uniforms,me),e.vertexShader=sh+e.vertexShader.replace("#include <begin_vertex>",rh)},t.customProgramCacheKey=()=>"dep"+JSON.stringify(n.defs||{}),t}var us={blending:Hs,blendEquation:kn,blendSrc:mi,blendDst:gi,blendSrcAlpha:Vs,blendDstAlpha:cs,transparent:!0,depthWrite:!1},oh={...us,blendDst:cs},to=class{constructor(t,e){this.r=t,this.samples=e,this.rt=new mn(4,4,{samples:this.samples,minFilter:Oe,magFilter:Oe,depthTexture:new rs(4,4,bn)});let i=128,s=new Uint8Array(i*i*4),r=7,a=()=>(r=r*16807%2147483647)/2147483647;for(let c=0;c<s.length;c++)s[c]=a()*256;let o=this.nt=new Vr(s,i,i);o.wrapS=o.wrapT=Cs,o.magFilter=o.minFilter=Oe,o.needsUpdate=!0,this.m=new ze({uniforms:{tC:{value:this.rt.texture},tD:{value:this.rt.depthTexture},tN:{value:o},uR:{value:new kt(1,1)},uNF:{value:new kt(1,100)},uP:{value:1},uN:me.uN,uZ:{value:100},uSm:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthTest:!1,depthWrite:!1}),this.s=new os,this.s.add(new _e(new Tn(2,2),this.m)),this.c=new ss}aa(t){this.samples=this.rt.samples=t,this.rt.dispose(),this.m.uniforms.uSm.value=t?0:1}size(t,e,i){this.rt.setSize(t,e),this.m.uniforms.uR.value.set(t,e),this.m.uniforms.uP.value=i}render(t,e,i){this.m.uniforms.uNF.value.set(e.near,e.far),this.m.uniforms.uZ.value=i,this.r.setRenderTarget(this.rt),this.r.render(t,e),this.r.setRenderTarget(null),this.r.render(this.s,this.c)}};var qs=new Set,Ha=[],Va=!1,uh=0,Za=0;function $a(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length;qs.size&&qs.clear(),uh=Za=0;let r=fh(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o=0,c=0,l=0;if(i&&(r=J0(n,t,r,e)),n.length>80*e){o=n[0],c=n[1];let h=o,f=c;for(let d=e;d<s;d+=e){let m=n[d],x=n[d+1];m<o&&(o=m),x<c&&(c=x),m>h&&(h=m),x>f&&(f=x)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}for(ah(r,a,o,c,l);Ha.length;)ah(Ha.pop(),a,o,c,l);return a}function fh(n,t,e,i,s){let r=null,a=lg(n,t,e,i);if(uh+=s?Math.abs(a):-Math.abs(a),s===a>0)for(let o=t;o<e;o+=i)r=hh(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=hh(o/i|0,n[o],n[o+1],r);return r&&Ys(r,r.next)&&($s(r),r=r.next),r}function Ei(n,t=n){let e=t===n,i=n,s;do s=!1,i!==i.next&&(qs.size===0||!qs.has(i))&&(Ys(i,i.next)||ve(i.prev,i,i.next)===0)?((e||i===t)&&(t=i.prev),Va=!0,$s(i),i=i.prev,s=!0):(e||i!==t)&&(i=i.next,s=!e);while(s||i!==t);return t}function ah(n,t,e,i,s){s&&ig(n,e,i,s);let r=n,a=!1,o=s?X0(n):!1,c=0;for(;n.prev!==n.next;){let l=n.prev,h=n.next,f=ve(l,n,h);if(f<0&&(o||(s?Y0(n,e,i,s):q0(n)))){t.push(l.i,n.i,h.i),c-=f,$s(n),n=h,r=h;continue}if(o=!1,n=h,n===r){if(Va=!1,n=Ei(n),Va){r=n;continue}if(!a){n=Z0(n,t),r=n,a=!0;continue}$0(n);break}}Za+=c}function X0(n){let t=n;do{if(ve(t.prev,t,t.next)>=0)return!1;t=t.next}while(t!==n);return!0}function q0(n){let t=n.prev,e=n,i=n.next,s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=Math.min(s,r,a),f=Math.min(o,c,l),d=Math.max(s,r,a),m=Math.max(o,c,l),x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=f&&x.y<=m&&!(s===x.x&&o===x.y)&&so(s,o,r,c,a,l,x.x,x.y)&&ve(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Y0(n,t,e,i){let s=n.prev,r=n,a=n.next,o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,d=a.y,m=Math.min(o,c,l),x=Math.min(h,f,d),_=Math.max(o,c,l),p=Math.max(h,f,d),u=qa(m,x,t,e,i),M=qa(_,p,t,e,i),v=n.prevZ;for(;v&&v.z>=u;){if(v.x>=m&&v.x<=_&&v.y>=x&&v.y<=p&&v!==a&&!(o===v.x&&h===v.y)&&so(o,h,c,f,l,d,v.x,v.y)&&ve(v.prev,v,v.next)>=0)return!1;v=v.prevZ}let y=n.nextZ;for(;y&&y.z<=M;){if(y.x>=m&&y.x<=_&&y.y>=x&&y.y<=p&&y!==a&&!(o===y.x&&h===y.y)&&so(o,h,c,f,l,d,y.x,y.y)&&ve(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Z0(n,t){let e=n,i=!1;do{let s=e.prev,r=e.next.next;mh(s,e,e.next,r,!1)&&Zs(s,r)&&Zs(r,s)&&(t.push(s.i,e.i,r.i),Za+=Math.abs(ve(s,e,r)),$s(e),$s(e.next),e=n=r,i=!0),e=e.next}while(e!==n);return i?Ei(e):e}function $0(n){let t=n;do{let e=t.next.next;for(;e!==t.prev;){if(t.i!==e.i&&og(t,e)){let i=gh(t,e);t=Ei(t,t.next),i=Ei(i,i.next),Ha.push(i,t);return}e=e.next}t=t.next}while(t!==n)}var Ga=!1;function J0(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,l=fh(n,o,c,i,!1);l===l.next&&qs.add(l),s.push(rg(l))}s.sort(K0),Q0(n.length/i,t.length),ph(e,e),Ga=!0;for(let r=0;r<s.length;r++)e=j0(s[r],e);return Ga=!1,Ei(e)}function K0(n,t){return n.x-t.x||n.y-t.y||(n.next.y-n.y)/(n.next.x-n.x)-(t.next.y-t.y)/(t.next.x-t.x)}function j0(n,t){let e=eg(n,t);if(!e)return t;let i=gh(e,n),s=i.next;ph(e,s.next),Ei(i.prev,i);let r=e.prev;return ve(r,e,n)===0&&(r.x-e.x)*(n.x-e.x)+(r.y-e.y)*(n.y-e.y)<0?e:Ei(e,e.next)}var dh=16,Me=new Float64Array(0),io=0,Wa=[],Xa=[];function Q0(n,t){let e=Math.ceil((n+2*t)/dh)+t+2;Me.length<e*4&&(Me=new Float64Array(e*4)),io=0}function ph(n,t){let e=n;do{let i=io++;Wa[i]=e;let s=e.x,r=e.y,a=e.x,o=e.y,c=0;do{let h=e.next;e.z=i,h.x<s&&(s=h.x),h.x>a&&(a=h.x),h.y<r&&(r=h.y),h.y>o&&(o=h.y),e=h}while(++c<dh&&e!==t);Xa[i]=e;let l=i*4;Me[l]=s,Me[l+1]=r,Me[l+2]=a,Me[l+3]=o}while(e!==t)}function tg(n,t){let e=n.z*4;t.x<Me[e]&&(Me[e]=t.x),t.y<Me[e+1]&&(Me[e+1]=t.y),t.x>Me[e+2]&&(Me[e+2]=t.x),t.y>Me[e+3]&&(Me[e+3]=t.y)}function ch(n){let t=Xa[n];for(;t.prev.next!==t;)t=t.next;return Xa[n]=t,t}function lh(n){let t=Wa[n];for(;t.prev.next!==t;)t=t.next;return Wa[n]=t,t}function eg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Ys(n,e))return e;for(let d=0,m=0;d<io;d++,m+=4){if(s<Me[m+1]||s>Me[m+3]||Me[m]>i||Me[m+2]<=r)continue;let x=ch(d);e=lh(d);do{if(Ys(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let _=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(_<=i&&_>r&&(r=_,a=e.x<e.next.x?e:e.next,_===i))return a}e=e.next}while(e!==x)}if(!a)return null;let o=a.x,c=a.y,l=Math.min(s,c),h=Math.max(s,c),f=1/0;for(let d=0,m=0;d<io;d++,m+=4){if(Me[m+2]<o||Me[m]>i||Me[m+3]<l||Me[m+1]>h)continue;let x=ch(d);e=lh(d);do{if(i>=e.x&&e.x>=o&&i!==e.x&&so(s<c?i:r,s,o,c,s<c?r:i,s,e.x,e.y)){let _=Math.abs(s-e.y)/(i-e.x);(Zs(e,n)||e.y===s&&e.next.y===s&&e.next.x>i)&&(_<f||_===f&&(e.x>a.x||e.x===a.x&&ng(a,e)))&&(a=e,f=_)}e=e.next}while(e!==x)}return a}function ng(n,t){return ve(n.prev,n,t.prev)<0&&ve(t.next,n,n.next)<0}var en=[],fs=[],Si=new Uint32Array(0),Ws=new Uint32Array(0),Xs=new Uint32Array(256);function ig(n,t,e,i){let s=n,r=0;do s.z=qa(s.x,s.y,t,e,i),en[r++]=s,s=s.next;while(s!==n);sg(r);let a=null;for(let o=0;o<r;o++){let c=en[o];c.prevZ=a,a&&(a.nextZ=c),a=c}a.nextZ=null,en.fill(null,0,r),fs.fill(null,0,r)}function sg(n){if(n<=32){for(let t=1;t<n;t++){let e=en[t],i=e.z,s=t-1;for(;s>=0&&en[s].z>i;)en[s+1]=en[s],s--;en[s+1]=e}return}Si.length<n&&(Si=new Uint32Array(n),Ws=new Uint32Array(n),fs=new Array(n));for(let t=0;t<n;t++)Si[t]=en[t].z;eo(n,en,Si,fs,Ws,0),eo(n,fs,Ws,en,Si,8),eo(n,en,Si,fs,Ws,16),eo(n,fs,Ws,en,Si,24)}function eo(n,t,e,i,s,r){Xs.fill(0);for(let o=0;o<n;o++)Xs[e[o]>>>r&255]++;let a=0;for(let o=0;o<256;o++){let c=Xs[o];Xs[o]=a,a+=c}for(let o=0;o<n;o++){let c=e[o],l=Xs[c>>>r&255]++;i[l]=t[o],s[l]=c}}function qa(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function rg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function so(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function og(n,t){let e=Ys(n,t)&&ve(n.prev,n,n.next)>0&&ve(t.prev,t,t.next)>0;return n.next.i!==t.i&&(e||Zs(n,t)&&Zs(t,n)&&(ve(n.prev,n,t.prev)!==0||ve(n,t.prev,t)!==0))&&!ag(n,t)&&(e||cg(n,t))}function ve(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ys(n,t){return n.x===t.x&&n.y===t.y}function mh(n,t,e,i,s=!0){let r=ve(n,t,e),a=ve(n,t,i),o=ve(e,i,n),c=ve(e,i,t);return(r>0&&a<0||r<0&&a>0)&&(o>0&&c<0||o<0&&c>0)?!0:s?!!(r===0&&no(n,e,t)||a===0&&no(n,i,t)||o===0&&no(e,n,i)||c===0&&no(e,t,i)):!1}function no(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ag(n,t){let e=Math.min(n.x,t.x),i=Math.max(n.x,t.x),s=Math.min(n.y,t.y),r=Math.max(n.y,t.y),a=n;do{let o=a.next;if(a.x>i&&o.x>i||a.x<e&&o.x<e||a.y>r&&o.y>r||a.y<s&&o.y<s){a=o;continue}if(a.i!==n.i&&o.i!==n.i&&a.i!==t.i&&o.i!==t.i&&mh(a,o,n,t))return!0;a=o}while(a!==n);return!1}function Zs(n,t){return ve(n.prev,n,n.next)<0?ve(n,t,n.next)>=0&&ve(n,n.prev,t)>=0:ve(n,t,n.prev)<0||ve(n,n.next,t)<0}function cg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do{let a=e.next;e.y>r!=a.y>r&&s<(a.x-e.x)*(r-e.y)/(a.y-e.y)+e.x&&(i=!i),e=a}while(e!==n);return i}function gh(n,t){let e=Ya(n.i,n.x,n.y),i=Ya(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function hh(n,t,e,i){let s=Ya(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function $s(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ),Ga&&tg(n.prev,n.next)}function Ya(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function lg(n,t,e,i){let s=n[t+1],r=0;for(let a=t,o=e-i;a<e;a+=i)r+=(n[o]-n[a])*(n[a+1]-s+(n[o+1]-s)),o=a;return r}var ro=new Wt,Ja={},ds=n=>Array.isArray(n)?n:Ja[n]?Ja[n]:(ro.set(n),Ja[n]=[ro.r,ro.g,ro.b]),Ka=1,Vn=()=>(Ka=(Ka*.61803398875+.137)%1,.04+Ka*.92),se=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[],this.w=[],this.ct=[],this.x=[],this.t=[],this.sw=[],this.ctr=[9999,0],this.tint=0,this.swing=0,this.M=null}at(t,e){return this.ctr=[t,e],this}xf(t=0,e=0,i=0,s=0){return this.M=[t,e,i,Math.cos(s),Math.sin(s)],this}v(t,e,i,s,r,a,o,c,l){let h=this.M;if(h){let f=t*h[3]+i*h[4],d=-t*h[4]+i*h[3];t=f+h[0],e+=h[1],i=d+h[2];let m=s*h[3]+a*h[4],x=-s*h[4]+a*h[3];s=m,a=x}return this.p.push(t,e,i),this.n.push(s,r,a),this.c.push(o[0],o[1],o[2]),this.i.push(c),this.ct.push(this.ctr[0],this.ctr[1]),this.t.push(this.tint),this.sw.push(this.swing),l?this.w.push(l[0],l[1],l[2],l[3]):this.w.push(0,0,0,0),this.p.length/3-1}quad(t,e,i,s,r,a={}){let o=e[0]-t[0],c=e[1]-t[1],l=e[2]-t[2],h=s[0]-t[0],f=s[1]-t[1],d=s[2]-t[2],m=c*d-l*f,x=l*h-o*d,_=o*f-c*h,p=Math.hypot(m,x,_)||1;m/=p,x/=p,_/=p,a.n&&([m,x,_]=a.n),r=ds(r);let u=a.id??Vn(),M=a.w||[],v=this.v(...t,m,x,_,r,u,M[0]),y=this.v(...e,m,x,_,r,u,M[1]),A=this.v(...i,m,x,_,r,u,M[2]),R=this.v(...s,m,x,_,r,u,M[3]);return this.x.push(v,y,A,v,A,R),this}tri(t,e,i,s,r={}){let a=e[0]-t[0],o=e[1]-t[1],c=e[2]-t[2],l=i[0]-t[0],h=i[1]-t[1],f=i[2]-t[2],d=o*f-c*h,m=c*l-a*f,x=a*h-o*l,_=Math.hypot(d,m,x)||1;s=ds(s);let p=r.id??Vn(),u=[d/_,m/_,x/_];return this.x.push(this.v(...t,...u,s,p),this.v(...e,...u,s,p),this.v(...i,...u,s,p)),this}box(t,e,i,s,r,a,o,c={}){let l=c.r||0,h=Math.cos(l),f=Math.sin(l),d=s/2,m=a/2,x=e,_=e+r,p=d*(c.tx??1),u=m*(c.tz??1),M=c.sh||0,v=(Y,S,E)=>[t+Y*h+E*f,S,i-Y*f+E*h],y=c.top||o,A=c.win||0,R=Math.round(c.seed??Math.random()*90),P=Y=>A?[[0,0,R,A],[Y,0,R,A],[Y,r,R,A],[0,r,R,A]]:null;return this.quad(v(-d,x,m),v(d,x,m),v(p+M,_,u),v(-p+M,_,u),o,{w:P(s)}),this.quad(v(d,x,-m),v(-d,x,-m),v(-p+M,_,-u),v(p+M,_,-u),o,{w:P(s)}),this.quad(v(d,x,m),v(d,x,-m),v(p+M,_,-u),v(p+M,_,u),c.front||o,{w:P(a)}),this.quad(v(-d,x,-m),v(-d,x,m),v(-p+M,_,u),v(-p+M,_,-u),c.back||o,{w:P(a)}),this.quad(v(-p+M,_,u),v(p+M,_,u),v(p+M,_,-u),v(-p+M,_,-u),y),c.bot&&this.quad(v(-d,x,-m),v(d,x,-m),v(d,x,m),v(-d,x,m),o),this}prism(t,e,i,s,r={}){let a=0,o=t.length;for(let f=0;f<o;f++){let[d,m]=t[(f+o-1)%o],[x,_]=t[f];a+=d*_-x*m}a>0&&(t=t.slice().reverse());let c=r.win||0,l=Math.round(r.seed??Math.random()*90),h=0;for(let f=0;f<o;f++){let[d,m]=t[f],[x,_]=t[(f+1)%o],p=Math.hypot(x-d,_-m);if(p<.05)continue;let u=typeof s=="function"?s(f):s;this.quad([d,e,m],[x,e,_],[x,i,_],[d,i,m],u,{w:c?[[h,e,l,c],[h+p,e,l,c],[h+p,i,l,c],[h,i,l,c]]:null}),h+=Math.ceil(p/3)*3}return r.top!==null&&this.flat(t,i,r.top||s,r.topW),this}court(t,e,i,s,r={}){let a=Ti(t),o=t.map(([d,m])=>[a[0]+(d-a[0])*e,a[1]+(m-a[1])*e]),c=t.length,l=0;for(let d=0;d<c;d++){let[m,x]=t[(d+c-1)%c],[_,p]=t[d];l+=m*p-_*x}this.prism(t,0,i,s,{...r,top:null});let h=Vn(),f=Vn();this.flat(o,.3,"#b9d29a");for(let d=0;d<c;d++){let m=(d+1)%c,x=t[d],_=t[m],p=o[d],u=o[m],M=Math.hypot(u[0]-p[0],u[1]-p[1]),v=[[x[0],i,x[1]],[_[0],i,_[1]],[u[0],i,u[1]],[p[0],i,p[1]]],y=[[u[0],0,u[1]],[p[0],0,p[1]],[p[0],i,p[1]],[u[0],i,u[1]]],A=[[0,0,44,1],[M,0,44,1],[M,i,44,1],[0,i,44,1]];l>0?(this.quad(v[1],v[0],v[3],v[2],r.top,{id:h}),this.quad(y[1],y[0],y[3],y[2],s,{w:A,id:f})):(this.quad(...v,r.top,{id:h}),this.quad(...y,s,{w:A,id:f}))}return this}flat(t,e,i,s,r){let a=t.flat(),o=$a(a);i=ds(i),r=r??Vn();let c=this.p.length/3;for(let[l,h]of t)this.v(l,typeof e=="function"?e(l,h):e,h,0,1,0,i,r,s);for(let l=0;l<o.length;l+=3){let[h,f,d]=[o[l],o[l+1],o[l+2]],[m,x]=t[h],[_,p]=t[f],[u,M]=t[d];(_-m)*(M-x)-(p-x)*(u-m)<0?this.x.push(c+h,c+f,c+d):this.x.push(c+h,c+d,c+f)}return this}cyl(t,e,i,s,r,a,o,c,l={}){c=ds(c);let h=Vn(),f=l.axis,d=(_,p,u)=>{let M=Math.cos(_)*p,v=Math.sin(_)*p;return f==="z"?[t+M,e+v,i+u]:f==="x"?[t+u,e+M,i+v]:[t+M,e+u,i+v]},m=_=>{let p=Math.cos(_),u=Math.sin(_);return f==="z"?[p,u,0]:f==="x"?[0,p,u]:[p,0,u]},x=this.p.length/3;for(let _=0;_<=o;_++){let p=_/o*Math.PI*2;this.v(...d(p,s,0),...m(p),c,h),this.v(...d(p,r,a),...m(p),c,h)}for(let _=0;_<o;_++){let p=x+_*2;f?this.x.push(p,p+2,p+1,p+1,p+2,p+3):this.x.push(p,p+1,p+2,p+1,p+3,p+2)}if(l.cap!==!1){let _=ds(l.capCol||c),p=Vn();for(let[u,M,v]of f?[[0,s,-1],[a,r,1]]:[[a,r,1]]){if(M<.01)continue;let y=f==="z"?[0,0,v]:f==="x"?[v,0,0]:[0,1,0],A=this.v(...d(0,0,u),...y,_,p);for(let R=0;R<=o;R++)this.v(...d(R/o*Math.PI*2,M,u),...y,_,p);for(let R=1;R<=o;R++)(f==="z"||f==="x"?v>0:!1)?this.x.push(A,A+R,A+R+1):this.x.push(A,A+R+1,A+R)}}return this}blob(t,e,i,s,r,a,o,c=1,l=1){o=ds(o);let h=new Wr(1,l),f=h.attributes.position,d=Vn(),m=this.p.length/3;for(let x=0;x<f.count;x++){let _=f.getX(x),p=f.getY(x),u=f.getZ(x),M=c===0?1:1+.13*Math.sin(_*5+c)*Math.cos(u*4+c*2)+.08*Math.sin(p*7+c);this.v(t+_*s*M,e+p*r*M,i+u*a*M,_,p,u,o,d),this.x.push(m+x)}return this}ribbon(t,e,i,s,r,a){let o=qe(t,e/2,a),c=qe(t,-e/2,a);r=r??Vn();for(let l=0;l<t.length-1;l++)this.quad([o[l][0],i,o[l][1]],[c[l][0],i,c[l][1]],[c[l+1][0],i,c[l+1][1]],[o[l+1][0],i,o[l+1][1]],s,{n:[0,1,0],id:r});return this}disc(t,e,i,s,r,a,o){let c=[];for(let l=0;l<r;l++)c.push([t+Math.cos(l/r*6.2832)*s,i+Math.sin(l/r*6.2832)*s]);return this.flat(c,e,a,null,o)}build(t){let e=new Ge,i=(s,r,a,o=Float32Array)=>e.setAttribute(s,new we(new o(r),a));return i("position",this.p,3),i("normal",this.n,3),i("color",this.c,3),i("aId",this.i,1),t?(i("aTint",this.t,1),i("aSw",this.sw,1)):(i("aW",this.w,4),i("aC",this.ct,2)),e.setIndex(this.p.length/3>65535?new we(new Uint32Array(this.x),1):new we(new Uint16Array(this.x),1)),e}};function qe(n,t,e){let i=n.length,s=[];for(let r=0;r<i;r++){let a=n[r?r-1:e?i-2:0],o=n[r],c=n[r<i-1?r+1:e?1:i-1],l=o[0]-a[0],h=o[1]-a[1],f=c[0]-o[0],d=c[1]-o[1],m=Math.hypot(l,h),x=Math.hypot(f,d);m<1e-6?(l=f/x,h=d/x):(l/=m,h/=m),x<1e-6?(f=l,d=h):(f/=x,d/=x);let _=l+f,p=h+d,u=Math.hypot(_,p)||1;_/=u,p/=u;let M=Math.min(1.8,1/Math.max(.3,_*l+p*h));s.push([o[0]+p*t*M,o[1]-_*t*M])}return s}var wi=n=>{let t=[],e=0,i=0;for(let s=0;s<n.length;s+=2)e+=n[s],i+=n[s+1],t.push([e/2,i/2]);return t},Ti=n=>{let t=0,e=0,i=0;for(let s=0;s<n.length;s++){let[r,a]=n[(s+n.length-1)%n.length],[o,c]=n[s],l=r*c-o*a;t+=l,e+=(r+o)*l,i+=(a+c)*l}return Math.abs(t)<1e-6?n[0]:[e/(3*t),i/(3*t),Math.abs(t/2)]},xh=n=>()=>(n=Math.imul(n^n>>>15,1|n),n^=n+Math.imul(n^n>>>7,61|n),((n^n>>>14)>>>0)/4294967296);var hg="#2b2a33",ps="#9fb6c4",ne="#ffffff",nn=(n,t,e,i,s=.22)=>{n.tint=0,n.cyl(t,i,e-s/2,i,i,s,9,hg,{axis:"z",capCol:"#8d8c94"})};function Js(n,t,e,i,s,r,a){n.tint=1,n.box(0,i,0,t,s,e,r||ne,a),n.tint=0}var ms=(n,t,e,i,s,r={})=>{let a=n.tint;n.tint=r.tint?1:0,n.box(t,e,i,.28,.55,.42,s),n.tint=0,n.blob(t+.02,e+.72,i,.15,.17,.14,"#8a5a3c",1,0),n.blob(t-.02,e+.8,i,.155,.12,.15,"#26202a",2,0),r.legs!==!1&&n.box(t+.25,e-.05,i,.5,.16,.36,r.pant||"#5b6377"),n.tint=a},Ye={car(){let n=new se;Js(n,4.2,1.72,.32,.62,ne,{tx:.98,tz:.95}),n.tint=0,n.box(-.25,.94,0,2.5,.56,1.6,ps,{tx:.68,tz:.84}),n.tint=1,n.box(-.27,1.49,0,1.66,.06,1.33,ne),n.tint=0,n.box(2.08,.62,0,.06,.14,1.4,"#fff2c4"),n.box(-2.08,.62,0,.06,.14,1.4,"#d2473f"),n.box(2.06,.36,0,.1,.16,1.6,"#55545e"),n.box(-2.06,.36,0,.1,.16,1.6,"#55545e");for(let t of[1.35,-1.3])for(let e of[.78,-.78])nn(n,t,e,.32);return n},micro(){let n=new se;Js(n,4.6,1.75,.36,.75,ne),n.tint=0,n.box(-.12,1.11,0,4.2,.62,1.66,ps,{tx:.9,tz:.9}),n.tint=1,n.box(-.15,1.72,0,3.75,.1,1.5,ne);for(let t of[-1.1,.3])n.box(t,1.11,0,.1,.62,1.68,ne,{tz:.92});n.tint=0,n.box(2.29,.62,0,.05,.16,1.4,"#fff2c4"),n.box(-2.29,.7,0,.05,.3,1.5,"#d2473f");for(let t of[1.45,-1.4])for(let e of[.8,-.8])nn(n,t,e,.33);return n},cng(){let n=new se;n.tint=1,n.box(-.35,.3,0,1.9,.62,1.32,ne),n.box(.95,.3,0,.75,.8,.95,ne,{tx:.55,tz:.7}),n.box(-.3,1.62,0,2.05,.1,1.3,ne,{tx:.94,tz:.9}),n.box(-1.24,.9,0,.1,.75,1.3,ne),n.tint=0,n.box(.68,1,0,.06,.62,1.15,ps);for(let t of[.63,-.63]){for(let e=0;e<5;e++)n.box(-1+e*.38,.92,t,.05,.72,.04,"#2f5e41");n.box(-.25,1.24,t,1.7,.05,.04,"#2f5e41")}return ms(n,.28,.75,0,"#7a8fb0"),n.box(1.3,.72,0,.06,.16,.3,"#fff2c4"),n.box(-1.32,.48,0,.05,.14,1.1,"#d2473f"),nn(n,1.12,0,.24,.16),nn(n,-.95,.6,.26),nn(n,-.95,-.6,.26),n},rick(){let n=new se,t="#4a4754";n.cyl(1.35,.42,-.03,.42,.42,.06,14,"#5c5966",{axis:"z",capCol:"#cfc9b8"});for(let i of[.56,-.62])n.cyl(-.6,.42,i,.42,.42,.06,14,"#5c5966",{axis:"z",capCol:"#cfc9b8"});n.box(.35,.55,0,2,.06,.06,t),n.box(1.3,.5,0,.08,.72,.06,t),n.box(1.22,1.18,0,.06,.05,.55,t),n.box(.62,.85,0,.3,.08,.2,"#26202a"),n.box(-.62,.5,0,.85,.2,1.02,"#c33b4c",{front:"#e9b23c"}),n.box(-.68,.7,0,.55,.22,.95,"#3f7fae"),n.box(-.98,.7,0,.1,.7,.95,"#e25d8a"),n.tint=1;let e=[[-1.12,.95],[-1.2,1.5],[-1.02,1.92],[-.6,2.08],[-.12,1.98]];for(let i=0;i<4;i++){let[s,r]=e[i],[a,o]=e[i+1];n.quad([s,r,-.54],[s,r,.54],[a,o,.54],[a,o,-.54],i%2?"#ffffff":"#ffd9a8"),n.quad([s,r,.54],[s,r,-.54],[a,o,-.54],[a,o,.54],"#f3e6d8");for(let c of[.54,-.54]){let l=[[s,r,c],[-.62,.95,c],[a,o,c]];c>0?n.tri(l[0],l[1],l[2],"#ffe7c9"):n.tri(l[0],l[2],l[1],"#ffe7c9"),c>0?n.tri(l[0],l[2],l[1],"#ffe7c9"):n.tri(l[0],l[1],l[2],"#ffe7c9")}}return n.tint=0,n.box(-1.06,.5,0,.04,.42,.9,"#f2c54b"),ms(n,-.62,.92,.22,"#d8607e",{pant:"#7d4a78"}),ms(n,-.62,.92,-.22,"#5f9a86"),n.box(.66,.95,0,.3,.6,.38,"#e8e2d2",{sh:.16}),n.blob(.9,1.72,0,.15,.17,.14,"#7a4c31",1,0),n.blob(.88,1.8,0,.155,.11,.15,"#26202a",2,0),n.box(1.02,1.32,0,.5,.08,.4,"#7a4c31"),n.box(.68,.4,.1,.14,.55,.12,"#3f6f9c"),n.box(.8,.32,-.1,.14,.62,.12,"#3f6f9c"),n},auto(){let n=new se;n.tint=1,n.box(-.3,.34,0,2,.3,1.1,ne),n.box(1,.34,0,.5,.95,.8,ne,{tx:.5}),n.box(-.3,1.72,0,2.3,.08,1.15,ne),n.tint=0;for(let[t,e]of[[.75,.5],[.75,-.5],[-1.3,.5],[-1.3,-.5]])n.box(t,.6,e,.05,1.14,.05,"#6b6876");return ms(n,.4,.72,0,"#8d9cc0"),ms(n,-.55,.72,.25,"#c96f4a"),ms(n,-.55,.72,-.25,"#87a95f"),n.box(-1,.64,0,.14,.7,1.05,"#b3364c"),nn(n,1.15,0,.26,.12),nn(n,-.95,.5,.28,.14),nn(n,-.95,-.5,.28,.14),n},bus(){let n=new se;Js(n,9.6,2.42,.5,.95,ne),n.tint=0,n.box(0,1.45,0,9.5,.92,2.36,ps),n.tint=1,n.box(0,2.37,0,9.6,.42,2.42,ne);for(let t=-4;t<=4;t++)n.box(t*1.05,1.45,0,.12,.92,2.42,ne);n.tint=0,n.box(0,1.02,0,9.62,.2,2.44,"#f4ead0"),n.box(4.72,1.3,0,.2,1.15,2.2,"#8fa9ba"),n.box(4.8,.72,0,.08,.22,2,"#fff2c4"),n.box(-4.8,.8,0,.06,.3,2.1,"#d2473f"),n.box(2.9,.5,-1.22,.95,1.86,.06,"#4c4a58"),n.box(-1,2.79,0,3,.22,1.6,"#d9d2c2"),n.box(4.7,.42,0,.3,.24,2.4,"#55545e");for(let t of[3.1,-2.9])for(let e of[1.08,-1.08])nn(n,t,e,.5,.3);return n.box(2.2,1,-1.32,.24,.9,.22,"#3f7fae"),n.blob(2.2,2.05,-1.34,.14,.16,.13,"#7a4c31",1,0),n},truck(){let n=new se;Js(n,1.7,2.1,.6,1.5,ne,{});let t=n.p;for(let e=0;e<t.length;e+=3)t[e]+=2.5;n.tint=0,n.box(3.2,1.35,0,.4,.6,1.8,ps),n.box(-.75,.75,0,4.7,.2,2.2,"#7b5b45"),n.tint=0;for(let e of[1.06,-1.06])n.box(-.75,.95,e,4.7,.85,.1,"#d9a441");n.box(-3.05,.95,0,.1,.85,2.2,"#c2573f"),n.box(1.55,.95,0,.1,1.1,2.2,"#4f8a6d"),n.box(-.8,.95,0,4.3,.62,1.9,"#b79a6d");for(let e of[2.5,-1.9])for(let i of[.95,-.95])nn(n,e,i,.46,.28);return n},moto(){let n=new se;return nn(n,.62,0,.3,.1),nn(n,-.6,0,.3,.12),n.tint=1,n.box(.12,.5,0,.62,.28,.26,ne,{tx:.8}),n.tint=0,n.box(-.42,.62,0,.72,.14,.26,"#26202a"),n.box(.55,.55,0,.08,.5,.08,"#6b6876"),n.box(.5,1,0,.06,.05,.62,"#6b6876"),n.box(-.18,.76,0,.26,.56,.4,"#4a6d8c",{sh:.1}),n.box(.14,.66,0,.44,.16,.34,"#5b6377"),n.box(.18,1.08,0,.46,.08,.5,"#4a6d8c"),n.tint=1,n.blob(-.04,1.5,0,.19,.2,.18,ne,1,1),n.tint=0,n.box(-.56,.78,0,.24,.5,.38,"#c96f4a"),n.blob(-.54,1.43,0,.15,.17,.14,"#3b2a2a",1,0),n},amb(){let n=new se;Js(n,4.9,1.8,.38,.85,ne),n.tint=1,n.box(-.2,1.23,0,4.4,.95,1.74,ne,{tx:.92,tz:.94}),n.tint=0,n.box(2,1.25,0,.3,.55,1.6,ps),n.box(0,.8,0,4.92,.16,1.82,"#d2473f"),n.box(1,2.18,0,.3,.16,1,"#d2473f");for(let t of[.89,-.89])n.box(-.8,1.35,t,.16,.56,.03,"#2f9e68"),n.box(-.8,1.55,t,.56,.16,.03,"#2f9e68");for(let t of[1.5,-1.5])for(let e of[.82,-.82])nn(n,t,e,.35);return n},person(){let n=new se;return n.swing=1,n.box(0,0,.1,.16,.82,.15,"#565d75"),n.swing=-1,n.box(0,0,-.1,.16,.82,.15,"#565d75"),n.swing=0,n.tint=1,n.box(0,.74,0,.26,.66,.44,ne,{tz:.88}),n.box(0,.8,.27,.13,.56,.1,"#e8e8e8"),n.box(0,.8,-.27,.13,.56,.1,"#e8e8e8"),n.tint=0,n.blob(.02,1.56,0,.14,.17,.135,"#8a5a3c",1,0),n.blob(-.02,1.64,0,.15,.12,.15,"#26202a",2,0),n},woman(){let n=new se;return n.swing=.5,n.tint=1,n.box(0,0,0,.34,.95,.46,ne,{tx:.72,tz:.8}),n.swing=0,n.box(0,.86,0,.26,.54,.42,ne,{tz:.85}),n.tint=0,n.blob(.03,1.5,0,.13,.16,.125,"#94623f",1,0),n.tint=1,n.blob(-.04,1.54,0,.17,.19,.17,"#f0f0f0",2,0),n.box(-.12,.95,.1,.1,.6,.22,"#f6f0e6"),n.tint=0,n.box(.02,.7,-.28,.24,.26,.1,"#7d4a3a"),n},student(){let n=new se;return n.swing=1,n.box(0,0,.08,.14,.66,.13,"#33405f"),n.swing=-1,n.box(0,0,-.08,.14,.66,.13,"#33405f"),n.swing=0,n.box(0,.6,0,.22,.52,.36,"#f7f5ee"),n.tint=1,n.box(-.2,.66,0,.18,.42,.32,ne),n.tint=0,n.blob(.02,1.27,0,.13,.155,.125,"#8a5a3c",1,0),n.blob(-.02,1.34,0,.138,.11,.135,"#26202a",2,0),n},dog(){let n=new se;return n.tint=1,n.box(0,.3,0,.62,.25,.22,ne),n.box(.36,.46,0,.22,.22,.18,ne),n.tint=0,n.box(.5,.47,0,.12,.1,.1,"#3a3036"),n.tint=1,n.box(.32,.66,.06,.06,.1,.05,"#c9c0b4"),n.box(.32,.66,-.06,.06,.1,.05,"#c9c0b4"),n.box(-.36,.5,0,.07,.28,.06,ne,{sh:-.08}),n.swing=.6,n.box(.24,0,.07,.07,.32,.06,ne),n.box(-.24,0,-.07,.07,.32,.06,ne),n.swing=-.6,n.box(.24,0,-.07,.07,.32,.06,ne),n.box(-.24,0,.07,.07,.32,.06,ne),n},coach(){let n=new se;n.box(0,.1,0,19.2,.7,2.5,"#6f7280"),n.box(0,.8,0,19.4,1,2.8,"#e9ebe8"),n.box(0,1.8,0,19.3,.95,2.74,"#5d7686"),n.box(0,2.75,0,19.4,.55,2.8,"#e9ebe8",{tz:.86}),n.box(0,1.55,0,19.44,.18,2.84,"#1f8a55"),n.box(0,.95,0,19.44,.1,2.84,"#d0453c");for(let t of[-7.2,-2.4,2.4,7.2])for(let e of[1.39,-1.39])n.box(t,.85,e,1.5,1.95,.05,"#d5d9d6"),n.box(t,1.7,e,1.1,.95,.07,"#5d7686");return n.box(-4,3.3,0,3,.3,1.7,"#c9ccc9"),n.box(4,3.3,0,3,.3,1.7,"#c9ccc9"),n},nose(){let n=new se;return n.box(0,.8,0,1.1,2.4,2.7,"#e9ebe8",{sh:-0,tx:.35,tz:.86}),n.box(.2,1.7,0,.9,1,2.3,"#33414d",{tx:.5}),n.box(.46,1,0,.2,.22,2.2,"#fff2c4"),n.box(.2,1.42,0,.85,.18,2.74,"#1f8a55",{tx:.9}),n},tree(){let n=new se;return n.box(0,0,0,.34,3,.34,"#7b6152",{tx:.7,tz:.7}),n.tint=1,n.blob(0,4.2,0,2.2,1.8,2.1,ne,1,1),n.blob(.9,5.3,.5,1.5,1.25,1.5,"#f4fff0",3,1),n.blob(-1,4.9,-.7,1.3,1.1,1.3,"#e9f6e2",5,1),n},palm(){let n=new se;n.cyl(0,0,0,.2,.13,7,6,"#94816b"),n.tint=1;for(let t=0;t<9;t++){let e=t/9*6.283,i=Math.cos(e),s=Math.sin(e),r=7,a=[i*1.5,r+.55,s*1.5],o=[i*2.9,r-.55,s*2.9],c=.34;for(let l of[1,-1]){let h=[0,r,0],f=[a[0]-s*c*l,a[1],a[2]+i*c*l],d=[a[0]+s*c*l,a[1],a[2]-i*c*l];n.quad(h,f,o,d,ne)}}return n},pole(){let n=new se;return n.box(0,0,0,.22,8.2,.22,"#a7a29a",{tx:.7,tz:.7}),n.box(0,7.2,0,.12,.12,1.7,"#8d877f"),n.box(0,6.4,0,.12,.12,1.2,"#8d877f"),n.box(.15,5,0,.3,.5,.34,"#c9c3b6"),n},lamp(){let n=new se;return n.cyl(0,0,0,.1,.07,7.4,6,"#77767f"),n.box(.8,7.3,0,1.7,.08,.1,"#77767f"),n.box(1.6,7.18,0,.6,.12,.26,"#ffedb0"),n},tank(){let n=new se;return n.cyl(0,0,0,.62,.62,1.3,10,"#4a4852",{cap:!1}),n.cyl(0,1.3,0,.62,.2,.3,10,"#5a5863"),n},stall(){let n=new se;n.box(0,0,0,2.2,.95,1.3,"#8a6a4e"),n.box(0,.95,0,2.3,.06,1.4,"#c39a6b");for(let[t,e]of[[1,.6],[1,-.6],[-1,.6],[-1,-.6]])n.box(t,.95,e,.07,1.35,.07,"#7b5b45");n.tint=1,n.box(0,2.3,0,2.9,.1,2.1,ne,{tx:.9}),n.tint=0,n.cyl(.5,1,.2,.17,.15,.3,8,"#c9ccc9");for(let t=0;t<5;t++)n.cyl(-.7+t*.22,1,.4,.05,.06,.14,6,"#e8c08a");return n.box(-.4,1.4,-.55,1.2,.6,.12,"#e2574c"),n.box(0,.42,1.5,2.2,.08,.34,"#a77b52"),n.box(-.9,0,1.5,.08,.42,.3,"#7b5b45"),n.box(.9,0,1.5,.08,.42,.3,"#7b5b45"),n.box(-.35,.5,1.5,.28,.6,.4,"#7a8fb0"),n.blob(-.35,1.28,1.5,.14,.17,.14,"#8a5a3c",1,0),n.box(.45,.5,1.5,.28,.6,.4,"#b7604f"),n.blob(.45,1.28,1.5,.14,.17,.14,"#6f4630",1,0),n},cart(){let n=new se;return n.box(0,.7,0,1.7,.5,.95,"#e3b23c",{front:"#c33b4c"}),n.box(0,1.2,0,1.6,.42,.85,"#cfe0e6"),n.cyl(-.5,.36,.5,.36,.36,.05,12,"#5c5966",{axis:"z",capCol:"#cfc9b8"}),n.cyl(-.5,.36,-.55,.36,.36,.05,12,"#5c5966",{axis:"z",capCol:"#cfc9b8"}),n.box(.7,0,0,.08,.7,.08,"#7b5b45"),n.box(0,1.2,0,.06,1.2,.06,"#7b5b45"),n.tint=1,n.cyl(0,2.3,0,1.35,.05,.5,8,ne),n.tint=0,n.blob(.2,1.7,.1,.35,.2,.3,"#e8c793",4,1),n}},Cn={car:["\u09AA\u09CD\u09B0\u09BE\u0987\u09AD\u09C7\u099F \u0995\u09BE\u09B0","Private car",["\u0997","\u0995","\u0996"],42,4.4,5,1],micro:["\u09AE\u09BE\u0987\u0995\u09CD\u09B0\u09CB\u09AC\u09BE\u09B8","Microbus",["\u099A"],38,4.8,10,1],cng:["\u09B8\u09BF\u098F\u09A8\u099C\u09BF \u0985\u099F\u09CB\u09B0\u09BF\u0995\u09B6\u09BE","CNG auto-rickshaw",["\u09A5"],32,3,3,1.05],rick:["\u09B0\u09BF\u0995\u09B6\u09BE","Rickshaw",null,12,3,2,1.12],auto:["\u09AC\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09BF \u09B0\u09BF\u0995\u09B6\u09BE","Battery rickshaw",null,19,3,5,1.08],bus:["\u09B2\u09CB\u0995\u09BE\u09B2 \u09AC\u09BE\u09B8","Local bus",["\u09AC"],32,10,42,1],truck:["\u099F\u09CD\u09B0\u09BE\u0995","Truck",["\u099F"],28,7,2,1],moto:["\u09AE\u09CB\u099F\u09B0\u09B8\u09BE\u0987\u0995\u09C7\u09B2","Motorcycle",["\u09B2","\u09B9"],46,2,2,1.1],amb:["\u0985\u09CD\u09AF\u09BE\u09AE\u09CD\u09AC\u09C1\u09B2\u09C7\u09A8\u09CD\u09B8","Ambulance",["\u099B"],44,5.2,5,1]};var cn=[{id:"circle",n:1,x:-4,z:-16,r:52,az:28,el:38,d:135,h:24,t:["\u0997\u09CB\u09B2\u099A\u09A4\u09CD\u09AC\u09B0","The Circle"]},{id:"metro",n:2,x:-37,z:-148,r:26,az:58,el:25,d:205,h:27,t:["\u09AE\u09C7\u099F\u09CD\u09B0\u09CB \u09B8\u09CD\u099F\u09C7\u09B6\u09A8","Metro Station"]},{id:"stadium",n:3,x:-513,z:3,r:60,az:40,el:34,d:340,h:34,t:["\u09B6\u09C7\u09B0-\u0987-\u09AC\u09BE\u0982\u09B2\u09BE \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE","Sher-e-Bangla Stadium"]},{id:"benarasi",n:4,x:152,z:-372,r:34,az:12,el:38,d:125,h:18,t:["\u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF \u09AA\u09B2\u09CD\u09B2\u09C0","Benarasi Palli"]},{id:"shah-ali",n:5,x:42,z:28,r:12,az:-52,el:30,d:140,h:38,t:["\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE","Shah Ali Plaza"]},{id:"fire-service",n:6,x:-184,z:-28,r:30,az:26,el:34,d:150,h:25,t:["\u09AB\u09BE\u09AF\u09BC\u09BE\u09B0 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8","Fire Service"]},{id:"furniture",n:7,x:104,z:250,r:24,fx:54,fz:262,az:62,el:30,d:105,h:16,t:["\u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0 \u09AA\u09BE\u09A1\u09BC\u09BE","Furniture Row"]},{id:"abu-taleb",n:8,x:62,z:-323,r:12,az:24,el:36,d:110,h:24,t:["\u09B6\u09B9\u09C0\u09A6 \u0986\u09AC\u09C1 \u09A4\u09BE\u09B2\u09C7\u09AC \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC","Shaheed Abu Taleb High School"]},{id:"bmis",n:9,x:-2,z:272,r:9,az:24,el:40,d:112,h:20,t:["\u09AC\u09CD\u09AF\u09BE\u09AA\u099F\u09BF\u09B8\u09CD\u099F \u09AE\u09BF\u09B6\u09A8 \u09B8\u09CD\u0995\u09C1\u09B2","Baptist Mission School"]},{id:"radda",n:10,x:113,z:-64,r:12,az:18,el:34,d:95,h:22,t:["\u09B0\u09BE\u09A1\u09CD\u09A1\u09BE","RADDA"]},{id:"swimming",n:11,x:-323,z:-3,r:26,az:48,el:44,d:150,h:16,t:["\u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u09B8\u09C1\u0987\u09AE\u09BF\u0982 \u0995\u09AE\u09AA\u09CD\u09B2\u09C7\u0995\u09CD\u09B8","National Swimming Complex"]},{id:"indoor",n:12,x:-228,z:-519,r:26,az:22,el:32,d:180,h:26,t:["\u09B8\u09CB\u09B9\u09B0\u09BE\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A6\u09C0 \u0987\u09A8\u09A1\u09CB\u09B0","Suhrawardi Indoor Stadium"]}],ja=(n,t,e,i=11)=>{n.cyl(t,0,e,.09,.06,i,6,"#8d877f");for(let s of[0,1]){let r=[t+.1,i-2.1,e],a=[t+3.4,i-2.1,e+.5],o=[t+3.4,i-.1,e+.5],c=[t+.1,i-.1,e];s?n.quad(r,a,o,c,"#11684a"):n.quad(a,r,c,o,"#11684a");for(let l of[.03,-.03]){let h=[];for(let f=0;f<10;f++){let d=f/10*6.283*(l>0?1:-1);h.push([t+1.6+Math.cos(d)*.66,i-1.1+Math.sin(d)*.66,e+.23+l+Math.cos(d)*.1])}for(let f=1;f<9;f++)n.tri(h[0],h[f],h[f+1],"#d6322f",{id:.5})}}},Ks=(n,t,e,i,s,r,a)=>{let o=qe(t,e/2),c=qe(t,-e/2),l=Math.random(),h=Math.random(),f=Math.random();for(let d=0;d<t.length-1;d++){let m=o[d],x=c[d],_=o[d+1],p=c[d+1];n.quad([m[0],s,m[1]],[x[0],s,x[1]],[p[0],s,p[1]],[_[0],s,_[1]],r,{id:l}),n.quad([x[0],i,x[1]],[p[0],i,p[1]],[p[0],s,p[1]],[x[0],s,x[1]],a||r,{id:h}),n.quad([_[0],i,_[1]],[m[0],i,m[1]],[m[0],s,m[1]],[_[0],s,_[1]],a||r,{id:h}),n.quad([x[0],i,x[1]],[m[0],i,m[1]],[_[0],i,_[1]],[p[0],i,p[1]],a||r,{id:f})}},_h=(n,t,e,i)=>{let s=Math.cos(i),r=Math.sin(i),a=0;for(let o=0;o<n.length;o++){let[c,l]=n[o],[h,f]=n[(o+1)%n.length],d=h-c,m=f-l,x=s*m-r*d;if(Math.abs(x)<1e-9)continue;let _=((c-t)*m-(l-e)*d)/x,p=((c-t)*r-(l-e)*s)/x;_>0&&p>=0&&p<=1&&(a=Math.max(a,_))}return a},oo=12.1;function vh(n,t,e){n.at(9999,0);let i=t.metro;Ks(n,i,9.6,10.4,11.9,"#dcd8cc","#c9c4b8");for(let u of[4.7,-4.7])Ks(n,qe(i,u),.3,11.9,13,"#e6e2d6","#d3cec1");for(let u of[2.1+.72,2.1-.72,-2.1+.72,-2.1-.72])Ks(n,qe(i,u),.16,11.9,12.1,"#77757f");let s=0;for(let u=0;u<i.length-1;u++){let[M,v]=i[u],[y,A]=i[u+1],R=Math.hypot(y-M,A-v),P=Math.atan2(-(A-v),y-M);for(;s<R;){let Y=s/R,S=M+(y-M)*Y,E=v+(A-v)*Y;E>-565&&E<495&&!(E>-232&&E<-62)&&(n.cyl(S,0,E,1.15,1.05,8.2,12,"#d3cec1"),n.xf(S,0,E,P),n.box(0,8.2,0,2.6,2.2,3,"#d3cec1",{tz:2.7,r:0}),n.M=null),s+=29}s-=R}let r=[-58.7,-233],a=[-16,-62],o=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.atan2(-(a[1]-r[1]),a[0]-r[0]),l=(r[0]+a[0])/2,h=(r[1]+a[1])/2;n.at(l,h).xf(l,0,h,c);let f=o/2-2,d="#e4e0d4";for(let u=-f+6;u<=f-5;u+=13.4){for(let M of[9.4,-9.4])n.cyl(u,0,M,.8,.8,6.6,10,"#cfcabd");n.box(u,5.8,0,1.4,1,23,"#cfcabd")}n.box(0,6.7,0,f*2-6,.7,25,d);for(let u of[1,-1])n.box(0,7.4,u*12.1,f*2-8,1.1,.4,"#1f8a55"),n.box(0,8.5,u*12.1,f*2-8,2.2,.3,"#9fb6c4",{win:5,seed:3}),n.box(0,10.7,u*11.9,f*2-6,.8,1,d);for(let u of[1,-1])n.box(u*(f-4),7.4,0,.4,3.3,24,d);for(let u of[1,-1])n.box(0,11.5,u*8.2,f*2-8,1.4,7.6,"#cfcabd",{top:"#e9e4d6"}),n.box(0,12.93,u*4.8,f*2-10,.05,.5,"#f2c54b"),n.box(0,12.9,u*11.9,f*2-8,1.3,.2,"#c3d4dc");for(let u=-f+8;u<=f-7;u+=13.4)for(let M of[1,-1])n.box(u,12.9,M*10.6,.35,4.4,.35,"#8d99a3");let m=9,x=u=>{let M=u/m*2-1;return[M*13.6,17.2+4.4*Math.cos(M*1.45)]},_=f-5;for(let u=0;u<m;u++){let[M,v]=x(u),[y,A]=x(u+1),R=u%2?"#dfe7e4":"#eef2ec";u!==4&&(n.quad([-_,A,y],[-_,v,M],[_,v,M],[_,A,y],R,{id:.3+u*.01}),n.quad([-_,v,M],[-_,A,y],[_,A,y],[_,v,M],"#cdd6d2",{id:.7}))}for(let u=-_;u<=_+.1;u+=_/6)for(let M=0;M<m;M++){let[v,y]=x(M),[A,R]=x(M+1);n.quad([u-.15,R+.12,A],[u-.15,y+.12,v],[u+.15,y+.12,v],[u+.15,R+.12,A],"#1f8a55",{id:.55})}for(let[u,M,v]of[[f-26,15,1],[-f+26,15,-1],[f-26,-15,1],[-f+26,-15,-1]]){for(let y=0;y<12;y++)n.box(u+v*y*1.05,6.7-(y+1)*.56,M,1.1,.56,3,"#d3cec1",{top:"#efe9da"});for(let y of[1.6,-1.6]){let P=[u-v*.5,8.2,M+y],Y=[u+v*12,1.4,M+y],S=[u+v*12,1.4+1,M+y],E=[u-v*.5,8.2+1,M+y];n.quad(P,Y,S,E,"#c3d4dc",{id:.4}),n.quad(Y,P,E,S,"#c3d4dc",{id:.4})}n.box(u+v*5.4,6.2,M,14,.16,3.8,"#1f8a55",{r:0});for(let y of[.6,11])for(let A of[1.6,-1.6])n.box(u+v*y,y>5?.2:6.7,M+A,.14,y>5?6:-.4,.14,"#8d99a3")}n.M=null;let p=(u,M)=>[l+u*Math.cos(c)+M*Math.sin(c),h-u*Math.sin(c)+M*Math.cos(c)];for(let[u,M]of[[0,1],[0,-1],[48,1],[-48,-1]]){let v=p(u,M*12.35);e({t:"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6",e:"Mirpur 10",x:v[0],y:9,z:v[1],w:17,h:2.6,r:c+(M<0?Math.PI:0),bg:"#f7f5ec",fg:"#17614a",ctr:[l,h]})}return{cx:l,cz:h,r:c,L:o}}function yh(n,t,e,i){let s=t.sp,r=t.ar,a=h=>{let f=cn.find(d=>d.id===h);return n.at(f.fx??f.x,f.fz??f.z),f};a("circle");let o=[];for(let h=0;h<28;h++){let f=h/28*6.2832;o.push([-4+Math.cos(f)*9.6,-16+Math.sin(f)*9.6])}n.prism(o,0,.45,"#e9e2cf",{top:"#a9c58c"}),n.disc(-4,.47,-16,6.4,24,"#c2d6a0"),n.disc(-4,.49,-16,3.4,20,"#dcb98e");for(let h=0;h<14;h++){let f=h/14*6.2832;n.blob(-4+Math.cos(f)*7.9,.9,-16+Math.sin(f)*7.9,.8,.7,.8,h%3?"#7fae6a":"#e07a8c",h,0)}n.box(8.5,0,-40,2.4,2.6,2.4,"#e9ecee",{r:.5}),n.box(8.5,2.6,-40,3,.3,3,"#3f6f9c",{r:.5});let c="#c7ccd0",l="#e6e2d6";for(let h of[[[-22,-25],[17,-4]],[[7,-37],[-15,3]]]){Ks(n,h,3.4,5.6,6.1,l,c);for(let _ of[1.7,-1.7])Ks(n,qe(h,_),.12,6.1,7.3,"#b7473f","#cf5a4f");let[f,d]=h[0],[m,x]=h[1];for(let _ of[.03,.24,.76,.97]){let p=f+(m-f)*_,u=d+(x-d)*_;n.cyl(p,0,u,.38,.38,5.6,8,c)}}for(let[h,f,d,m]of[[17,-4,20.5,12],[-15,3,-27,7],[-22,-25,-34,-22],[7,-37,18,-39.5],[7,-37,3,-52]]){let x=Math.hypot(d-h,m-f),_=Math.atan2(-(m-f),d-h),p=Math.round(x/.9);for(let u=0;u<p;u++){let M=(u+.5)/p;n.box(h+(d-h)*M,5.7*(1-M),f+(m-f)*M,.95,.4,2.4,l,{r:_})}}a("stadium");{let x=y=>y/72*6.2832,_=[],p=[];for(let y=0;y<=72;y++)_.push(_h(r.pitch,-513,2,x(y))*1.03+2),p.push(Math.max(_[y]+16,_h(r.stadium,-513,2,x(y))));let u=(y,A,R)=>[-513+Math.cos(x(y))*A,R,2+Math.sin(x(y))*A],M=[];for(let y=0;y<72;y++){let A=u(y,_[y]-.5,0);M.push([A[0],A[2]])}n.flat(M,.3,"#a5c97f");for(let y=9;y>0;y--){let A=[];for(let R=0;R<72;R++){let P=u(R,(_[R]-7)*y/9.5,0);A.push([P[0],P[2]])}n.flat(A,.3+(10-y)*.02,y%2?"#9cc275":"#b1d28c",null,.5+y%2*.004)}let v=[];for(let y=0;y<=72;y++){let A=u(y,_[y]-7,0);v.push([A[0],A[2]])}n.ribbon(v,.7,.56,"#fffdf4"),n.box(-511,.55,2,3.2,.06,22,"#e2cda0",{r:.42});for(let y of[1,-1])n.box(-511+y*9.2*Math.sin(.42),.6,2+y*9.2*Math.cos(.42),.5,.8,.12,"#7b5b45",{r:.42});for(let y=0;y<72;y++){let A=Math.floor(y/4),R=y%12===5,Y=R?"#e4dfd1":["#c8504a","#2f7d5b","#e0a93f","#4b7ba6"][A%4];for(let k=0;k<7;k++){let it=k/7,ut=(k+1)/7,I=1.6+it*it*13,X=1.6+ut*ut*13,L=_[y]+(p[y]-_[y])*it,Q=_[y]+(p[y]-_[y])*ut,j=_[y+1]+(p[y+1]-_[y+1])*it,nt=_[y+1]+(p[y+1]-_[y+1])*ut,rt=6,at=[[y*rt,0,1,6],[y*rt+rt,0,1,6],[y*rt+rt,4,1,6],[y*rt,4,1,6]];n.quad(u(y,L,I),u(y+1,j,I),u(y+1,nt,X),u(y,Q,X),Y,{w:at,id:.12+A%7*.1+(R?.05:0)+(k>3?.03:0)})}let S=14.6;n.quad(u(y,p[y],0),u(y+1,p[y+1],0).map((k,it)=>k),u(y+1,p[y+1],S+1.4),u(y,p[y],S+1.4),"#e4dfd1",{n:[Math.cos(x(y)),0,Math.sin(x(y))],id:.33});let E=n.x.length;for(let k=E-6;k<E;k+=3){let it=n.x[k+1];n.x[k+1]=n.x[k+2],n.x[k+2]=it}if(n.quad(u(y,_[y],0),u(y+1,_[y+1],0),u(y+1,_[y+1],1.7),u(y,_[y],1.7),y%2?"#f4efe0":"#3f6f9c",{id:.44}),y%2===0){let k=u(y,p[y]+.2,0);n.box(k[0],0,k[2],1.2,15.4,.8,"#cfc9ba",{r:-x(y)})}if(y>24&&y<47||y<9||y>64){let k=_[y]+(p[y]-_[y])*.28,it=_[y+1]+(p[y+1]-_[y+1])*.28,ut=20.5,I=18.2;if(n.quad(u(y+1,it,ut),u(y,k,ut),u(y,p[y]+1.5,I),u(y+1,p[y+1]+1.5,I),"#cfd6d6",{id:.81+y%2*.004}),n.quad(u(y,k,ut-.2),u(y+1,it,ut-.2),u(y+1,p[y+1]+1.5,I-.2),u(y,p[y]+1.5,I-.2),"#f3f1e8",{id:.81+y%2*.004}),y%3===0){let X=u(y,p[y]-1.5,0);n.box(X[0],13,X[2],.4,6,.4,"#8d99a3")}}}for(let y=0;y<6;y++){let A=.5+y/6*6.2832,R=Math.round(A/6.2832*72)%72,P=p[R]+4,Y=-513+Math.cos(A)*P,S=2+Math.sin(A)*P,E=-A;n.xf(Y,0,S,E);for(let[k,it]of[[.9,.9],[.9,-.9],[-.9,.9],[-.9,-.9]])n.box(k,0,it,.3,40,.3,"#8d99a3",{tx:1,tz:1});for(let k=4;k<40;k+=4.5)n.box(0,k,0,2.1,.22,2.1,"#8d99a3");n.box(-.8,39.5,0,.8,7,9.5,"#5b6470",{back:"#fff6cf"});for(let k=0;k<4;k++)for(let it=-2;it<=2;it++)n.box(-1.3,40.2+k*1.6,it*1.8,.3,1.1,1.3,"#fffbe6",{win:5});n.M=null,i.flood.push([Y,43,S])}e({t:"\u09B6\u09C7\u09B0-\u0987-\u09AC\u09BE\u0982\u09B2\u09BE \u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u0995\u09CD\u09B0\u09BF\u0995\u09C7\u099F \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE",x:-409,y:11.5,z:66,w:34,h:4,r:1.02,bg:"#17614a",fg:"#fff8dc",ctr:[-513,3],single:1}),ja(n,-404,86,13)}a("benarasi");{let h=Math.atan2(92,-22);n.xf(163.5,0,-318,h);for(let p of[5.4,-5.4])n.box(0,0,p,1.5,6.4,1.5,"#b5324a"),n.box(0,6.4,p,1.9,.5,1.9,"#e9b23c"),n.blob(0,7.6,p,.7,.9,.7,"#e9b23c",1,1);n.box(0,5.2,0,1.1,2,10.8,"#7d2742"),n.box(0,7.2,0,1.2,.3,11.2,"#e9b23c"),n.M=null;let f=Math.hypot(22,92),d=-22/f,m=-92/f;for(let p of[1,-1])e({t:"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF \u09AA\u09B2\u09CD\u09B2\u09C0",x:163.5-d*.62*p,y:6.2,z:-318-m*.62*p,w:9.6,h:1.7,r:h+(p>0?-Math.PI/2:Math.PI/2),bg:"#7d2742",fg:"#ffe08a",ctr:[152,-372]});let x=["#c5283d","#d9478a","#7b2d8b","#1f7a6b","#e08a1e","#2f5fa8","#b01e55","#0f8a5f","#e5b92f"],_=0;for(let p=12;p<96;p+=9){let u=161-22*p/95,M=-328-92*p/95,v=-m,y=d;for(let A=-2;A<=2;A++){let R=u+v*A*1.75,P=M+y*A*1.75,Y=.72,S=6.4-Math.abs(A)*.12,E=S-2.3-_*7%5*.16,k=x[_++%9],it=[R-v*Y,E,P-y*Y],ut=[R+v*Y,E,P+y*Y],I=[R+v*Y,S,P+y*Y],X=[R-v*Y,S,P-y*Y];n.quad(it,ut,I,X,k),n.quad(ut,it,X,I,k);let L=Q=>[Q[0],Q[1]===E?E+.35:Q[1],Q[2]];for(let Q of[.03,-.03]){let j=nt=>[nt[0]+d*Q,nt[1],nt[2]+m*Q];Q>0?n.quad(j(it),j(ut),j(L(ut)),j(L(it)),"#f2cf6a"):n.quad(j(ut),j(it),j(L(it)),j(L(ut)),"#f2cf6a")}}n.box(u,6.45,M,.06,.06,9.4,"#6b6876",{r:Math.atan2(-y,v)+Math.PI/2})}n.xf(176,0,-352,.25);for(let[p,u]of[[-3,2.2],[3,2.2],[-3,-2.2],[3,-2.2]])n.box(p,0,u,.2,3.4,.2,"#7b5b45");n.quad([-3.6,3.1,2.9],[3.6,3.1,2.9],[3.6,4.3,0],[-3.6,4.3,0],"#a9b6bd",{w:[[0,0,1,3],[7,0,1,3],[7,3,1,3],[0,3,1,3]]}),n.quad([3.6,3.1,-2.9],[-3.6,3.1,-2.9],[-3.6,4.3,0],[3.6,4.3,0],"#a9b6bd",{w:[[0,0,1,3],[7,0,1,3],[7,3,1,3],[0,3,1,3]]}),n.box(0,.5,0,4,.08,1.4,"#c5283d"),n.box(1.2,.58,0,1.4,.03,1.4,"#f2cf6a");for(let p of[-2,0,2])n.box(p,0,.8,.14,2,.14,"#7b5b45"),n.box(p,0,-.8,.14,2,.14,"#7b5b45"),n.box(p,2,0,.14,.14,1.8,"#7b5b45");n.box(-2.7,.3,0,.5,.7,.5,"#4a6d8c"),n.blob(-2.7,1.25,0,.16,.18,.15,"#8a5a3c",1,0),n.M=null}a("shah-ali"),n.prism(s.shahali,0,30,"#e8cfae",{win:2,seed:12,top:"#cfc7b6"});{let h=s.shahali,f=Ti(h),d=m=>h.map(([x,_])=>[f[0]+(x-f[0])*m,f[1]+(_-f[1])*m]);for(let m of[4.2,11,20])n.prism(d(1.015),m,m+.7,"#b5473f",{top:"#b5473f"});n.prism(d(1.01),30,31.2,"#b5473f",{top:null}),n.box(42,30,22,9,4,8,"#dcd3c0",{r:.23,win:1}),n.box(52,30,40,6,3,6,"#dcd3c0",{r:.23}),e({t:"\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE",e:"Shah Ali Plaza",x:27.7,y:27,z:16.1,w:19,h:4.4,r:Math.atan2(6.5,21)+Math.PI,bg:"#7d2027",fg:"#ffe9b8",ctr:[42,28]}),e({t:"\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE",x:22.6,y:24.5,z:40.4,w:26,h:4.6,r:Math.atan2(-40.5,10),bg:"#7d2027",fg:"#ffe9b8",ctr:[42,28]}),e({t:"\u09B6\u09AA\u09BF\u0982 \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0",x:22.4,y:13.6,z:40.5,w:30,h:2.6,r:Math.atan2(-40.5,10),bg:"#1f5f8a",fg:"#ffffff",ctr:[42,28]})}a("fire-service"),n.prism(s.fire,0,17,"#e9d9c3",{win:1,seed:40,top:"#cfc7b6"}),n.box(-186,0,14.5,26,6,7,"#e9e2d3",{r:.21});for(let h=-2;h<=2;h++){let f=-186+Math.cos(.21)*h*5+Math.sin(.21)*3.6,d=14.5-Math.sin(.21)*h*5+Math.cos(.21)*3.6;n.box(f,0,d,4,4.4,.2,h===0||h===1?"#4a4452":"#c4362f",{r:.21})}n.box(-207,0,-30,5,24,5,"#d9c9ae",{win:1,seed:9}),n.box(-207,24,-30,6.2,.8,6.2,"#c4362f");for(let h=3;h<24;h+=3.4)n.box(-203.9,h,-30,1.2,.2,4,"#c4362f");e({t:"\u09AB\u09BE\u09AF\u09BC\u09BE\u09B0 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8 \u0993 \u09B8\u09BF\u09AD\u09BF\u09B2 \u09A1\u09BF\u09AB\u09C7\u09A8\u09CD\u09B8",x:-185.2,y:5.35,z:18.1,w:22,h:1.7,r:.21,bg:"#c4362f",fg:"#fff8dc",ctr:[-184,-28]});for(let[h,f,d]of[[-229,0,1.4],[-196,-28,.2]]){n.xf(h,.15,f,d),n.box(2.7,.5,0,1.7,2,2.2,"#d8362e"),n.box(3.4,1.3,0,.5,.8,2,"#9fb6c4"),n.box(-.9,.5,0,5.2,2,2.2,"#d8362e"),n.box(-.9,1.1,0,5.24,.22,2.24,"#fff8dc"),n.box(-.3,2.6,.3,6,.22,.8,"#d9d9d2"),n.box(2.8,2.5,0,.5,.25,1.2,"#3f6fc0");for(let m of[2.6,-2])for(let x of[1,-1])n.cyl(m,.5,x*1-.14,.5,.5,.28,10,"#2b2a33",{axis:"z",capCol:"#8d8c94"});n.M=null}{let h=a("furniture"),f=[[84,201],[90,215],[142,329]],d=_=>{let p=f[0],u=f[1],M=Math.hypot(6,14);_>M&&(_-=M,p=f[1],u=f[2],M=Math.hypot(52,114));let v=_/M,y=(u[0]-p[0])/M,A=(u[1]-p[1])/M;return[p[0]+(u[0]-p[0])*v+A*7.7,p[1]+(u[1]-p[1])*v-y*7.7,Math.atan2(-A,y)]},m=["#9c6238","#7a4a2b","#b98350","#6d3f2c"],x=["#c44a4f","#3f7f8f","#d9a441","#6b5b95"];for(let _=0;_<17;_++){let[p,u,M]=d(8+_*7);n.xf(p,.15,u,M);let v=m[_%4],y=x[_*3%4];switch(_%5){case 0:n.box(0,.1,0,2.6,.5,1.1,y),n.box(0,.1,.5,2.6,1.15,.3,y),n.box(1.35,.1,0,.3,.8,1.2,y),n.box(-1.35,.1,0,.3,.8,1.2,y);break;case 1:n.box(0,0,0,2.2,.5,1.9,v,{top:"#f4ead0"}),n.box(-1.1,0,0,.14,1.6,2,v),n.box(1.1,0,0,.14,.8,2,v),n.box(-.75,.5,.45,.5,.18,.7,"#fffdf4"),n.box(-.75,.5,-.45,.5,.18,.7,"#fffdf4");break;case 2:n.box(0,0,.2,1.8,2.5,.7,v),n.box(-.44,.2,-.17,.8,2.1,.06,"#d9b68c"),n.box(.44,.2,-.17,.8,2.1,.06,"#d9b68c");break;case 3:for(let A=0;A<4;A++)n.box(A*.5-.8,0,A*.12,1,2.3,.09,m[A],{r:.15});break;default:n.box(0,.75,0,2,.1,1.1,v);for(let[A,R]of[[.8,.4],[.8,-.4],[-.8,.4],[-.8,-.4]])n.box(A,0,R,.1,.75,.1,v);for(let A of[1,-1])for(let R of[-.5,.5])n.box(R,.3,A*.95,.45,.1,.45,v),n.box(R,.3,A*1.17,.45,.8,.07,v)}n.M=null}}a("abu-taleb"),n.prism(s.abutaleb,0,15.6,"#f1d9a4",{win:1,seed:21,top:"#cfc7b6"}),n.prism(s.abutaleb2,0,12.4,"#e7c98f",{win:1,seed:22,top:"#cfc7b6"}),ja(n,58,-298,11),e({t:"\u09B6\u09B9\u09C0\u09A6 \u0986\u09AC\u09C1 \u09A4\u09BE\u09B2\u09C7\u09AC \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC",x:68,y:11.6,z:-310.4,w:24,h:2.4,r:.252,bg:"#fff8dc",fg:"#7d2027",ctr:[62,-323]}),a("bmis"),n.court(s.bmis,.5,9.3,"#cfe0d2",{win:1,seed:25,top:"#c9c3b2"}),n.blob(-6,2.6,270,1.8,1.6,1.8,"#86b06c",2,1),n.box(-6,0,270,.3,1.6,.3,"#7b6152"),n.blob(3,2.4,273,1.5,1.4,1.5,"#9cc07a",4,1),n.box(3,0,273,.3,1.4,.3,"#7b6152"),ja(n,26,262,10),e({t:"\u09AC\u09CD\u09AF\u09BE\u09AA\u099F\u09BF\u09B8\u09CD\u099F \u09AE\u09BF\u09B6\u09A8 \u0987\u09A8\u09CD\u099F\u09BF\u0997\u09CD\u09B0\u09C7\u099F\u09C7\u09A1 \u09B8\u09CD\u0995\u09C1\u09B2",x:2.6,y:7.6,z:284.9,w:24,h:2,r:.39,bg:"#2f5f8a",fg:"#ffffff",ctr:[-2,272]}),n.at(-149,190),n.prism(s.church,0,7.5,"#f3ece0",{win:1,seed:30,top:"#d9d2c2"}),n.xf(-151,7.5,181,.27),n.quad([-20,0,7],[20,0,7],[20,5,0],[-20,5,0],"#b5594a"),n.quad([20,0,-7],[-20,0,-7],[-20,5,0],[20,5,0],"#b5594a"),n.tri([20,0,7],[20,0,-7],[20,5,0],"#f3ece0"),n.tri([-20,0,-7],[-20,0,7],[-20,5,0],"#f3ece0"),n.M=null,n.box(-131,0,178,4.4,15,4.4,"#f3ece0",{r:.27}),n.box(-131,15,178,4.8,4,4.8,"#b5594a",{r:.27,tx:.02,tz:.02}),n.box(-131,18.6,178,.3,3,.3,"#6b6876"),n.box(-131,20.2,178,1.7,.3,.3,"#6b6876",{r:.27}),a("radda"),n.prism([[101,-74],[101,-52],[125,-48.5],[125.5,-58],[122.5,-78]],0,12.4,"#dbe8ea",{win:1,seed:50,top:"#c9c3b2"}),n.box(113,12.4,-64,7,3,6,"#dbe8ea"),n.box(113,0,-48.2,7,3.6,3,"#f7f5ee");for(let h of[0])n.box(120.2,9.2,-48.9,3.6,1.1,.3,"#1f8a55",{r:-.14}),n.box(120.2,7.95,-48.9,1.1,3.6,.3,"#1f8a55",{r:-.14});e({t:"\u09B0\u09BE\u09A1\u09CD\u09A1\u09BE \u098F\u09AE\u09B8\u09BF\u098F\u0987\u099A-\u098F\u09AB\u09AA\u09BF \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0",x:109.5,y:8.8,z:-50.4,w:14,h:2.2,r:-.144,bg:"#ffffff",fg:"#17614a",ctr:[113,-64]}),a("swimming");for(let h of["stand1","stand2"])if(s[h]){let f=s[h];n.prism(f,0,6.2,"#dfe6e6",{top:"#c9d6d8"});let d=[-323,-4];for(let m=1;m<4;m++)n.prism(f.map(([x,_])=>{let p=x-d[0],u=_-d[1],M=Math.hypot(p,u);return[x-p/M*-m*0,_]}).map(([x,_])=>[x,_]),6.2,6.21,"#c9d6d8",{top:null})}n.flat(r.swim,.22,"#e6ded0"),t.areas.filter(h=>h[0]==="pool").forEach(([,h],f)=>{let d=Ti(h);if(!(Math.hypot(d[0]+323,d[1])>70)&&(n.flat(h,.34,"#8fd0dc",[0,0,1,4]),n.ribbon([...h,h[0]],1.2,.4,"#f7f5ec"),d[2]>900)){let[m,x,_,p]=h;for(let u=1;u<8;u++){let M=u/8,v=(R,P)=>[R[0]+(P[0]-R[0])*M,R[1]+(P[1]-R[1])*M],y=v(m,x),A=v(p,_);n.ribbon([y,A],.28,.42,u%2?"#d8574e":"#f7f5ec")}}}),n.box(-303,0,8,2.4,10,2.4,"#e4dfd1",{r:.5});for(let h of[3,5,7.5,10])n.box(-306,h,9.6,6,.25,2,"#4b7ba6",{r:.5});e({t:"\u09B8\u09C8\u09AF\u09BC\u09A6 \u09A8\u099C\u09B0\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE \u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u09B8\u09C1\u0987\u09AE\u09BF\u0982 \u0995\u09AE\u09AA\u09CD\u09B2\u09C7\u0995\u09CD\u09B8",x:-305,y:4.2,z:37.6,w:26,h:2.4,r:-.05,bg:"#1f5f8a",fg:"#ffffff",ctr:[-323,-3]}),a("indoor");{let[h,f,d,m]=s.indoor;n.prism(s.indoor,0,11,"#e3dccb",{win:0,top:"#c9c3b2"});let x=10,_=(u,M,v)=>[u[0]+(M[0]-u[0])*v,u[1]+(M[1]-u[1])*v],p=u=>11+9.5*Math.sin(Math.PI*u)**.8;for(let u=0;u<x;u++){let M=u/x,v=(u+1)/x,y=_(h,f,M),A=_(h,f,v),R=_(m,d,v),P=_(m,d,M);n.quad([P[0],p(M),P[1]],[R[0],p(v),R[1]],[A[0],p(v),A[1]],[y[0],p(M),y[1]],u%2?"#7fa7b5":"#92b7c2",{id:.2+u*.055,w:[[0,M*70,1,3],[0,v*70,1,3],[80,v*70,1,3],[80,M*70,1,3]]}),n.quad([P[0],11,P[1]],[R[0],11,R[1]],[R[0],p(v),R[1]],[P[0],p(M),P[1]],"#f3ece0",{id:.77}),n.quad([A[0],11,A[1]],[y[0],11,y[1]],[y[0],p(M),y[1]],[A[0],p(v),A[1]],"#f3ece0",{id:.78})}for(let[u,M]of[[m,d],[h,f]])for(let v=0;v<=8;v++){let y=_(u,M,v/8);n.box(y[0],0,y[1],1.3,11.6,1.3,"#b5594a",{r:.23})}n.box(-219,0,-474,22,5,9,"#efe8d8",{r:.23,win:2}),e({t:"\u09B6\u09B9\u09C0\u09A6 \u09B8\u09CB\u09B9\u09B0\u09BE\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A6\u09C0 \u0987\u09A8\u09A1\u09CB\u09B0 \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE",x:-217.6,y:9,z:-479.2,w:34,h:2.8,r:.228,bg:"#17614a",fg:"#fff8dc",ctr:[-228,-519]})}}var ug=[-640,-570,500,500],ao='"Hind Siliguri",sans-serif';var fg=(n,t,e,i)=>{let s=i[0]-e[0],r=i[1]-e[1],a=s*s+r*r,o=a?Math.max(0,Math.min(1,((n-e[0])*s+(t-e[1])*r)/a)):0;return[Math.hypot(n-e[0]-o*s,t-e[1]-o*r),o]};function ti(n,t,e,i={}){let s=new _i(n,Qn({defs:{INST:1,...i.defs||{}}}),t),r=new Float32Array(t*3).fill(1),a=new Float32Array(t),o=new Float32Array(t);for(let c=0;c<t;c++)a[c]=Math.random();if(n.setAttribute("iCol",new An(r,3)),n.setAttribute("iPh",new An(a,1)),i.defs&&i.defs.SWING){let c=new An(o,1);c.setUsage(bi),n.setAttribute("iMv",c)}return s.frustumCulled=!1,s.receiveShadow=!0,s.castShadow=!!i.cast,i.cast&&(s.customDepthMaterial=ka({defs:{INST:1,...i.defs||{}}})),i.dyn&&s.instanceMatrix.setUsage(bi),e.add(s),s}var Mh=new pe,bh=new tn,dg=new z(0,1,0),pg=new z,mg=new z,sn=(n,t,e,i,s,r,a=1,o)=>{bh.setFromAxisAngle(dg,r),Mh.compose(pg.set(e,i,s),bh,mg.set(a,o||a,a)),n.setMatrixAt(t,Mh)};function Sh(n,t,e){let i=xh(1010),s=wi(t.nodes),r=t.names,a={nodes:s,names:r,anim:[]},o={flood:[],lamp:[]},c=a.edges=t.edges.map(g=>({a:g[0],b:g[1],ty:g[2],w:g[3],ow:g[4],n:g[5],jn:g[6],big:g[7],P:[g[0],...g.slice(8),g[1]].map(T=>s[T])})),l=new se,[h,f,d,m]=ug,x=27,_=(g,T,U)=>l.quad([g[0],-x,g[1]],[T[0],-x,T[1]],[T[0],0,T[1]],[g[0],0,g[1]],"#d8c49e",{w:[[0,-x,1,7],[U,-x,1,7],[U,0,1,7],[0,0,1,7]]});_([h,m],[d,m],d-h),_([d,m],[d,f],m-f),_([d,f],[h,f],d-h),_([h,f],[h,m],m-f),l.quad([h,0,m],[d,0,m],[d,0,f],[h,0,f],"#efe7d3",{id:.01});for(let[g,T,U]of[[h,t.l5[0],-1],[d,t.l5[1],1]])for(let O of[-8,8]){let F=(st,q,tt)=>{let ct=[];for(let ht=0;ht<24;ht++){let Z=ht/24*6.2832;ct.push([g+U*q,-15+Math.cos(Z)*st,T+O+Math.sin(Z)*st])}for(let ht=1;ht<23;ht++)U>0?l.tri(ct[0],ct[ht],ct[ht+1],tt,{id:st/10}):l.tri(ct[0],ct[ht+1],ct[ht],tt,{id:st/10})};F(4.4,.15,"#cfcabd"),F(3.6,.3,"#5a5563"),F(1.2,.4,"#8a8593")}let p=new _e(l.build(),Qn({defs:{WIN:1}}));p.receiveShadow=!0,p.renderOrder=-10,n.add(p);let u=new se,M=.15,v=a.areas=t.areas.map(g=>[g[0],wi(g[1])]);t.areas=v,t.ar=Object.fromEntries(Object.entries(t.ar).map(([g,T])=>[g,wi(T)])),t.sp=Object.fromEntries(Object.entries(t.sp).map(([g,T])=>[g,wi(T)])),t.metro=wi(t.metro);let y={park:"#c3d6a2",play:"#dcd3a8",pitch:"#bcd397",grave:"#c9d3a6",yard:"#e9d9b8",water:"#9cd0da",tank:"#d5d0c4"};for(let[g,T]of v)y[g]&&u.flat(T,M,y[g]);u.flat(t.ar.stadium.map(([g,T])=>[-513+(g+513)*1.12,3+(T-3)*1.12]),M,"#e3dac4"),u.flat(t.ar.swim,M,"#e3dac4"),u.flat([[-238,24],[-150,6],[-168,-78],[-250,-62]],M,"#e6dcc6");let A=g=>g[0]>h+.5&&g[0]<d-.5&&g[1]>f+.5&&g[1]<m-.5,R=g=>[Math.max(h,Math.min(d,g[0])),Math.max(f,Math.min(m,g[1]))],P=(g,T,U,O)=>{let F=qe(g,T/2).map(R),st=qe(g,-T/2).map(R);for(let q=0;q<g.length-1;q++)u.quad([F[q][0],M,F[q][1]],[st[q][0],M,st[q][1]],[st[q+1][0],M,st[q+1][1]],[F[q+1][0],M,F[q+1][1]],U,{n:[0,1,0],id:O})},Y=(g,T,U,O)=>{let F=[];for(let st=0;st<12;st++)F.push(R([g[0]+Math.cos(st/12*6.2832)*T,g[1]+Math.sin(st/12*6.2832)*T]));u.flat(F,M,U,null,O)},S=g=>g.ty===0||g.ty===2||g.ty===1,E=g=>g.ty===0?7:5;for(let g of c)if(S(g)){P(g.P,g.w+E(g),"#e2d8c0",.2);for(let T of g.P)Y(T,(g.w+E(g))/2,"#e2d8c0",.2)}for(let g of c){let T=S(g)?"#c4c1c0":"#d3cdc0",U=.42;if(P(g.P,g.w,T,U),!S(g))for(let O of g.P)Y(O,g.w/2,T,U)}for(let g of c)if(S(g)){P(g.P,g.w,"#c4c1c0",.42);for(let T of g.P)A(T)&&Y(T,g.w/2,"#c4c1c0",.42)}Y([-4,-16],22,"#c4c1c0",.42);let k=(g,T,U,O,F,st="#f4efe2")=>{let q=qe(g,T),tt=O;for(let ct=0;ct<q.length-1;ct++){let[ht,Z]=q[ct],[dt,w]=q[ct+1],V=Math.hypot(dt-ht,w-Z);if(V<.1)continue;let lt=(dt-ht)/V,ot=(w-Z)/V;for(;tt<V;){let yt=Math.min(tt+U,V),St=[ht+lt*tt,Z+ot*tt],Rt=[ht+lt*yt,Z+ot*yt];A(St)&&A(Rt)&&u.quad([St[0]+ot*F,M,St[1]-lt*F],[St[0]-ot*F,M,St[1]+lt*F],[Rt[0]-ot*F,M,Rt[1]+lt*F],[Rt[0]+ot*F,M,Rt[1]-lt*F],st,{n:[0,1,0],id:.43}),tt+=U+O}tt-=V}};for(let g of c)if(!g.jn&&g.ty<=2){if(g.P.reduce((O,F,st)=>st?O+Math.hypot(F[0]-g.P[st-1][0],F[1]-g.P[st-1][1]):0,0)<14)continue;let U=g.ow?Math.max(1,Math.round(g.w/3.4)):2;for(let O=1;O<U;O++)k(g.P,g.w/2-g.w*O/U,3,5,.12)}for(let g of c)if(g.ty===0&&!g.jn)for(let T of[0,1]){let U=T?g.P.slice().reverse():g.P;if(Math.hypot(U[0][0]+4,U[0][1]+16)>24)continue;let O=17,F=0;for(;F<U.length-1;){let ht=Math.hypot(U[F+1][0]-U[F][0],U[F+1][1]-U[F][1]);if(O<ht)break;O-=ht,F++}if(F>=U.length-1)continue;let st=Math.hypot(U[F+1][0]-U[F][0],U[F+1][1]-U[F][1]),q=(U[F+1][0]-U[F][0])/st,tt=(U[F+1][1]-U[F][1])/st,ct=[U[F][0]+q*O,U[F][1]+tt*O];for(let ht=-g.w/2+.6;ht<g.w/2-.3;ht+=1.15){let Z=[ct[0]-tt*ht,ct[1]+q*ht],dt=.3,w=1.7;u.quad([Z[0]-q*w-tt*dt,M,Z[1]-tt*w+q*dt],[Z[0]+q*w-tt*dt,M,Z[1]+tt*w+q*dt],[Z[0]+q*w+tt*dt,M,Z[1]+tt*w-q*dt],[Z[0]-q*w+tt*dt,M,Z[1]-tt*w-q*dt],"#fbf7ea",{n:[0,1,0],id:.43})}}let it=Qn({double:!0});it.depthWrite=!1;let ut=new _e(u.build(),it);ut.receiveShadow=!0,ut.renderOrder=-9,n.add(ut);let I=new se,X=["#f0e3c8","#eed6bd","#e7d3cf","#d9e2cf","#d2dee2","#f3ead9","#e9cdaf","#dcd3e0","#f1dfae","#cfdccb","#e8b9a2","#f5efe2"],L=["#d9d1c0","#cfc8ba","#ddd3c2","#c9c6bd","#d6c4b0"],Q=["#b9c3c6","#c79c84","#a9b8bd","#d0b094"],j=[],nt=[],rt=[],at=a.walls=[],pt=c.filter(S),J=c.filter(g=>S(g)||/বেনারসি|ফলপট্টি|এভিনিউ|মেইন/.test((r[g.n]||[""])[0])),et=(g,T,U,O)=>{let F=[1e9];for(let st of U)for(let q=0;q<st.P.length-1;q++){let tt=st.P[q],ct=st.P[q+1];if(Math.min(tt[0],ct[0])-O>g||Math.max(tt[0],ct[0])+O<g||Math.min(tt[1],ct[1])-O>T||Math.max(tt[1],ct[1])+O<T)continue;let[ht,Z]=fg(g,T,tt,ct);ht-st.w/2<F[0]&&(F=[ht-st.w/2,st,tt[0]+(ct[0]-tt[0])*Z,tt[1]+(ct[1]-tt[1])*Z])}return F};a.near=et,a.blds=[];for(let g of t.b){let T=wi(g.slice(2)),[U,O,F]=Ti(T),st=g[0],q=st*3.1+(F<38?.1:.9),tt=i()*90;if(Math.hypot(U+4,O+16)<20)continue;I.at(U,O),a.blds.push([U,O,Math.sqrt(F)*.7,q]);let ct=et(U,O,J,34),ht=ct[0]<24;if(st===1&&F<60)I.prism(T,0,2.7,Q[tt*7%4|0],{win:3,seed:tt,top:Q[tt*3%4|0]});else{let Z=g[1]?"#e6ecd9":X[tt*13%12|0];if(I.prism(T,0,q,Z,{win:ht?2:1,seed:tt,top:L[tt*5%5|0]}),F>70){let dt=2.6+i()*1.4,w=T[0],V=T[1],lt=Math.atan2(-(V[1]-w[1]),V[0]-w[0]);if(I.box(U+(i()-.5)*2,q,O+(i()-.5)*2,dt+1,2.4,dt,Z,{r:lt}),i()<.8&&j.push([U+(i()-.5)*5,q,O+(i()-.5)*5,i()<.25?1.35:1]),i()<.16)for(let ot=0;ot<4;ot++)I.blob(U+(i()-.5)*8,q+.5,O+(i()-.5)*8,.7,.7,.7,["#8fb573","#7fae6a","#e07a8c"][ot%3],ot,0);if(i()<.14){let ot=U+2,yt=O+2;for(let St=0;St<5;St++){let Rt=["#c5283d","#f7f5ee","#3f7fae","#e5b92f","#7b9e6b"][St];I.box(ot+St*.9-2,q+.9,yt,.7,.95,.05,Rt,{r:0})}}}if(g[1]){I.blob(U,q+1.2,O,2.6,2.6,2.6,"#8fb8a4",0,2),I.box(U,q+3.4,O,.16,1.5,.16,"#c9a23f");let dt=T[0];I.cyl(U+(dt[0]-U)*.8,q,O+(dt[1]-O)*.8,.8,.65,9,8,"#e6ecd9"),I.blob(U+(dt[0]-U)*.8,q+9.4,O+(dt[1]-O)*.8,.95,1.2,.95,"#8fb8a4",0,1)}}if(ht){let Z=null;for(let dt=0;dt<T.length;dt++){let w=T[dt],V=T[(dt+1)%T.length],lt=Math.hypot(V[0]-w[0],V[1]-w[1]);if(lt<4)continue;let ot=(w[0]+V[0])/2,yt=(w[1]+V[1])/2,St=et(ot,yt,[ct[1]],40),Rt=-(V[1]-w[1])/lt,Ct=(V[0]-w[0])/lt;(ot-U)*Rt+(yt-O)*Ct<0&&(Rt=-Rt,Ct=-Ct),((St[2]-ot)*Rt+(St[3]-yt)*Ct)/(Math.hypot(St[2]-ot,St[3]-yt)||1)>.75&&(!Z||St[0]<Z.d)&&(Z={d:St[0],mx:ot,mz:yt,nx:Rt,nz:Ct,l:lt,h:q,cx:U,cz:O,e:ct[1]})}Z&&Z.d<16&&at.push(Z)}}let xt={gen:["\u099A\u09BE","\u09AB\u09BE\u09B0\u09CD\u09AE\u09C7\u09B8\u09BF","\u09AE\u09BF\u09B7\u09CD\u099F\u09BF","\u09AE\u09CB\u09AC\u09BE\u0987\u09B2","\u09AC\u09BF\u09B0\u09BF\u09AF\u09BC\u09BE\u09A8\u09BF","\u099C\u09C1\u09A4\u09BE","\u09AC\u0987\u0998\u09B0","\u09B8\u09C7\u09B2\u09C1\u09A8","\u09AB\u09C1\u099A\u0995\u09BE","\u0995\u09A8\u09AB\u09C7\u0995\u09B6\u09A8\u09BE\u09B0\u09BF","\u099F\u09C7\u0987\u09B2\u09BE\u09B0\u09CD\u09B8","\u099A\u09B6\u09AE\u09BE","\u0995\u09BE\u09AC\u09BE\u09AC","\u09AB\u099F\u09CB\u0995\u09AA\u09BF","\u09B9\u09CB\u099F\u09C7\u09B2","\u0998\u09A1\u09BC\u09BF","\u09AC\u09CD\u09AF\u09BE\u0982\u0995","\u0995\u09CB\u099A\u09BF\u0982","\u09A1\u09C7\u09A8\u09CD\u099F\u09BE\u09B2","\u0995\u09AE\u09CD\u09AA\u09BF\u0989\u099F\u09BE\u09B0"],sari:["\u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF","\u099C\u09BE\u09AE\u09A6\u09BE\u09A8\u09BF","\u0995\u09BE\u09A4\u09BE\u09A8","\u09B6\u09BE\u09A1\u09BC\u09BF \u0998\u09B0","\u09AC\u09BF\u09AF\u09BC\u09C7\u09B0 \u09AC\u09BE\u099C\u09BE\u09B0","\u09B8\u09BF\u09B2\u09CD\u0995"],fur:["\u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0","\u09B8\u09CB\u09AB\u09BE","\u09A6\u09B0\u099C\u09BE","\u0996\u09BE\u099F","\u0986\u09B2\u09AE\u09BE\u09B0\u09BF","\u09A1\u09CB\u09B0"],fruit:["\u09AB\u09B2\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","\u0986\u09AE","\u0995\u09BE\u0981\u099A\u09BE\u09AC\u09BE\u099C\u09BE\u09B0"]},Lt=[["#c4362f","#fff8dc"],["#17614a","#ffe9a8"],["#1f5f8a","#ffffff"],["#f2c54b","#7d2027"],["#7d2742","#ffe08a"],["#fff8dc","#c4362f"],["#e07a2e","#fff8dc"],["#2b3a67","#ffd9a8"]],Tt=g=>rt.push(g);at.forEach((g,T)=>{let U=(r[g.e.n]||[""])[0],O=/বেনারসি/.test(U)||g.mz<-330&&g.mx>20&&g.mx<220?"sari":g.mz>150&&Math.abs(g.mx-95)<90&&g.e.ty===0?"fur":/ফলপট্টি/.test(U)?"fruit":"gen",F=xt[O],st=(T*7+(i()*3|0))%F.length;i()<.92&&Tt({t:F[st],x:g.mx,y:3.65,z:g.mz,w:Math.min(g.l*.86,8),h:1.15,r:Math.atan2(g.nx,g.nz),c:Lt[st*5%8],ctr:[g.cx,g.cz],k:1}),g.h>14&&i()<.3&&Tt({t:F[T*3%F.length],x:g.mx,y:8.2+i()*4,z:g.mz,w:Math.min(g.l*.8,9),h:2.2,r:Math.atan2(g.nx,g.nz),c:Lt[T*3%F.length*5%8],ctr:[g.cx,g.cz],k:1})}),yh(I,t,Tt,o),a.st=vh(I,t,Tt);{let g=I.build(),T=g.index.array,U=5,O=Array.from({length:U*U+1},()=>[]),F=I.p,st=I.ct;a.bmat=Qn({defs:{WIN:1}}),a.bcut=Qn({defs:{WIN:1,CUT:1}});let q=ka();a.blocks=[];for(let tt=0;tt<T.length;tt+=3){let ct=T[tt],ht=U*U,Z=st[ct*2]>9e3?F[ct*3]:st[ct*2],dt=st[ct*2]>9e3?F[ct*3+2]:st[ct*2+1];st[ct*2]<9e3,ht=Math.min(U-1,Math.max(0,Math.floor((Z+640)/1140*U)))+U*Math.min(U-1,Math.max(0,Math.floor((dt+570)/1070*U))),O[ht].push(T[tt],T[tt+1],T[tt+2])}for(let tt of O){if(!tt.length)continue;let ct=new Ge;for(let w in g.attributes)ct.setAttribute(w,g.attributes[w]);ct.setIndex(new we(new Uint32Array(tt),1));let ht=new gn,Z=new z;for(let w of tt)ht.expandByPoint(Z.set(F[w*3],F[w*3+1],F[w*3+2]));ht.min.y=0,ht.max.y*=1.12,ct.boundingBox=ht,ct.boundingSphere=ht.getBoundingSphere(new wn);let dt=new _e(ct,a.bmat);dt.castShadow=dt.receiveShadow=!0,dt.customDepthMaterial=q,dt.userData.c=ht.getCenter(new z),n.add(dt),a.blocks.push(dt)}}a.tris=I.x.length/3;{let g=document.createElement("canvas");g.width=2048,g.height=2048;let T=g.getContext("2d");T.fillStyle="#fff",T.fillRect(0,0,2048,2048);let U=0,O=0,F=0,st={},q=new se,tt=[];T.textAlign="center",T.textBaseline="middle",rt.sort((w,V)=>(w.k||0)-(V.k||0));for(let w of rt){let V=w.bg||w.c[0],lt=w.fg||w.c[1],ot=w.k?Math.max(2,Math.min(6,Math.round(w.w/w.h/2)*2)):Math.round(w.w/w.h*2)/2,yt=w.t+V+ot+(w.e||""),St=st[yt];if(!St){let Ot=w.k?62:118,ae=Math.min(2040,Math.round(Ot*ot));if(U+ae>2046&&(U=0,O+=F+2,F=0),F=Math.max(F,Ot),O+Ot>2046){a.missed=(a.missed||0)+1;continue}else{T.save(),T.translate(U,O),T.fillStyle=V,T.fillRect(0,0,ae,Ot),T.strokeStyle=lt,T.globalAlpha=.75,T.lineWidth=Ot*.035,T.strokeRect(Ot*.07,Ot*.07,ae-Ot*.14,Ot-Ot*.14),T.globalAlpha=1,T.fillStyle=lt;let he=!!w.e,Jt=Ot*(he?.5:.62);T.font=`700 ${Jt}px ${ao}`;let ue=T.measureText(w.t).width,ge=ae-Ot*.4;ue>ge&&(Jt*=ge/ue,T.font=`700 ${Jt}px ${ao}`),T.fillText(w.t,ae/2,Ot*(he?.38:.53)),he&&(T.font=`600 ${Ot*.22}px ${ao}`,T.fillText(w.e,ae/2,Ot*.76)),T.restore(),St=st[yt]=[U/2048,1-(O+Ot)/2048,(U+ae)/2048,1-O/2048],U+=ae+2}}q.at(...w.ctr);let Rt=Math.sin(w.r),Ct=Math.cos(w.r),gt=Ct,D=-Rt,ft=w.w/2,mt=w.h/2,Pt=w.x+Rt*.22,wt=w.z+Ct*.22,qt=[[0,0,1,5],[0,0,1,5],[0,0,1,5],[0,0,1,5]];q.quad([Pt-gt*ft,w.y-mt,wt-D*ft],[Pt+gt*ft,w.y-mt,wt+D*ft],[Pt+gt*ft,w.y+mt,wt+D*ft],[Pt-gt*ft,w.y+mt,wt-D*ft],"#ffffff",{w:qt}),tt.push(St[0],St[1],St[2],St[1],St[2],St[3],St[0],St[3])}let ct=new vi(g);ct.anisotropy=8,ct.generateMipmaps=!0;let ht=Qn({defs:{WIN:1}});ht.map=ct;let Z=q.build();Z.setAttribute("uv",new we(new Float32Array(tt),2));let dt=new _e(Z,ht);dt.frustumCulled=!1,dt.receiveShadow=!0,n.add(dt),a.signs=rt.length,a.atlasY=O}{let g=document.createElement("canvas");g.width=1024,g.height=2048;let T=g.getContext("2d");T.textAlign="center",T.textBaseline="middle";let U={},O=0,F=[],st=[],q=[],tt={},ct=c.filter(V=>V.n>=0&&!V.jn).map(V=>{let lt=0;for(let ot=1;ot<V.P.length;ot++)lt+=Math.hypot(V.P[ot][0]-V.P[ot-1][0],V.P[ot][1]-V.P[ot-1][1]);return{e:V,L:lt}}).sort((V,lt)=>lt.L-V.L);for(let{e:V,L:lt}of ct){let ot=r[V.n];if(!ot[0])continue;let yt=V.ty<=2,St=yt?6.4:3.6;if(O>40&&U[V.n]===void 0)continue;let Rt=U[V.n];if(Rt===void 0){Rt=U[V.n]={i:O++,w:0},T.font=`600 34px ${ao}`;let Yt=Math.min(1e3,T.measureText(ot[0]).width+8);Rt.w=Yt,T.fillStyle="#4a4560",T.fillText(ot[0],Yt/2,Rt.i*48+25,1e3)}let Ct=St*Rt.w/48;if(lt<Ct*1.05)continue;let gt=V.P.length>2?V.P[V.P.length/2|0]:[(V.P[0][0]+V.P[1][0])/2,(V.P[0][1]+V.P[1][1])/2],D=V.P[0],ft=V.P[1];for(let Yt=0;Yt<V.P.length-1;Yt++)Math.hypot(V.P[Yt+1][0]-V.P[Yt][0],V.P[Yt+1][1]-V.P[Yt][1])>Math.hypot(ft[0]-D[0],ft[1]-D[1])&&(D=V.P[Yt],ft=V.P[Yt+1]);let mt=(D[0]+ft[0])/2,Pt=(D[1]+ft[1])/2;if((tt[V.n]||[]).some(Yt=>Math.hypot(Yt[0]-mt,Yt[1]-Pt)<190))continue;(tt[V.n]=tt[V.n]||[]).push([mt,Pt]);let wt=ft[0]-D[0],qt=ft[1]-D[1],Ot=Math.hypot(wt,qt);wt/=Ot,qt/=Ot,(wt<0||Math.abs(wt)<.12&&qt>0)&&(wt=-wt,qt=-qt);let ae=-qt,he=wt,Jt=F.length/3;for(let[Yt,In]of[[-1,1],[1,1],[1,-1],[-1,-1]])F.push(mt+wt*Yt*Ct/2+ae*In*St/2,.17,Pt+qt*Yt*Ct/2+he*In*St/2);let ue=1-(Rt.i+1)*48/2048,ge=1-Rt.i*48/2048;st.push(0,ue,Rt.w/1024,ue,Rt.w/1024,ge,0,ge),q.push(Jt,Jt+1,Jt+2,Jt,Jt+2,Jt+3)}let ht=new Ge;ht.setAttribute("position",new Pe(F,3)),ht.setAttribute("uv",new Pe(st,2)),ht.setIndex(q);let Z=new vi(g);Z.anisotropy=8;let dt=a.roadText=new ns({map:Z,side:je,...us}),w=new _e(ht,dt);w.renderOrder=-8,w.frustumCulled=!1,n.add(w)}let Vt=[...Object.values(t.sp),t.ar.swim,...v.filter(g=>g[0]==="pool"||g[0]==="water"||g[0]==="pitch").map(g=>g[1]),[[-10,-240],[-80,-240],[-80,-55],[0,-55]],[[97,-82],[130,-44]]].map(g=>[Math.min(...g.map(T=>T[0])),Math.max(...g.map(T=>T[0])),Math.min(...g.map(T=>T[1])),Math.max(...g.map(T=>T[1]))]),Ht=(g,T,U)=>{if(Math.hypot(g+513,T-3)<118)return!1;for(let O of Vt)if(g>O[0]-U&&g<O[1]+U&&T>O[2]-U&&T<O[3]+U)return!1;for(let O of a.blds)if(Math.abs(O[0]-g)<O[2]+U&&Math.abs(O[1]-T)<O[2]+U)return!1;return!0},It=[],$t=[],K=[],le=[],Nt=[],Dt=["#9cc07a","#86b06c","#b3cc83","#7fa86f","#a8c795"];for(let[g,T]of v)if(/park|grave|yard|play/.test(g)){let U=T.map(q=>q[0]),O=T.map(q=>q[1]),F=Ti(T)[2],st=Math.min(26,F/(g==="park"?42:120)|0);for(let q=0;q<st;q++){let tt=Math.min(...U)+i()*(Math.max(...U)-Math.min(...U)),ct=Math.min(...O)+i()*(Math.max(...O)-Math.min(...O)),ht=!1;for(let Z=0,dt=T.length-1;Z<T.length;dt=Z++)T[Z][1]>ct!=T[dt][1]>ct&&tt<(T[dt][0]-T[Z][0])*(ct-T[Z][1])/(T[dt][1]-T[Z][1])+T[Z][0]&&(ht=!ht);ht&&It.push([tt,ct,.7+i()*.6])}}for(let g of c){let T=8+i()*10,U=qe(g.P,g.w/2+(S(g)?2.4:.5)),O=null;for(let F=0;F<U.length-1;F++){let[st,q]=U[F],[tt,ct]=U[F+1],ht=Math.hypot(tt-st,ct-q);for(;T<ht;){let Z=T/ht,dt=st+(tt-st)*Z,w=q+(ct-q)*Z;if(A([dt-2,w-2])&&A([dt+2,w+2])&&!g.jn){if(S(g))Math.hypot(dt+4,w+16)<42||((K.length%3===1||i()<.55)&&Ht(dt,w,.4)&&!(w>195&&w<335&&dt>80&&dt<160)&&It.push([dt,w,.62+i()*.4]),le.push([dt,w,Math.atan2(-(ct-q),tt-st)-Math.PI/2]));else if(g.ty>=3){let lt=[dt,w,Math.atan2(-(ct-q),tt-st)];K.push(lt),O&&Math.hypot(O[0]-dt,O[1]-w)<42&&Nt.push([O,lt]),O=lt}}T+=S(g)?24:27}T-=ht}}for(let g=0;g<260&&!e||g<120;g++){let T=h+i()*(d-h),U=f+i()*(m-f);Ht(T,U,1.4)&&et(T,U,c,8)[0]>1.6&&(i()<.22?$t:It).push([T,U,.7+i()*.55])}for(let g=0;g<26;g++){let T=g/26*6.283;It.push([-513+Math.cos(T)*131,3+Math.sin(T)*137,.75+i()*.3])}let At=(g,T,U,O)=>{let F=ti(g,T.length,n,{defs:{INST:1,FOLD:1},cast:!0,...O});return T.forEach((st,q)=>{sn(F,q,st[0],.1,st[1],st[2]!==void 0&&O&&O.rot?st[2]:i()*6.28,O&&O.rot?1:st[2]||1);let tt=new Wt(U?U[i()*U.length|0]:"#fff");F.geometry.attributes.iCol.setXYZ(q,tt.r,tt.g,tt.b)}),F};a.trees_=At(Ye.tree().build(1),It,Dt),At(Ye.palm().build(1),$t,["#9cc07a","#86b06c"]),a.polesM=At(Ye.pole().build(1),K,null,{rot:1,cast:!1}),a.lampsM=At(Ye.lamp().build(1),le,null,{rot:1,cast:!1});{let g=ti(Ye.tank().build(1),j.length,n,{defs:{INST:1,TANK:1}});g.visible=!0,j.forEach((T,U)=>sn(g,U,T[0],T[1],T[2],0,T[3])),a.tanks=g}a.wireMat=new zs({color:"#4a4560",opacity:.7,...us});{let g=[];for(let[O,F]of Nt)for(let[st,q]of[[.8,7.3],[-.8,7.3],[.1,6.5],[-.5,6.4]]){let tt=O[0]+Math.sin(O[2])*st,ct=O[1]+Math.cos(O[2])*st,ht=F[0]+Math.sin(F[2])*st,Z=F[1]+Math.cos(F[2])*st,dt,w,V;for(let lt=0;lt<=5;lt++){let ot=lt/5,yt=tt+(ht-tt)*ot,St=ct+(Z-ct)*ot,Rt=q-Math.sin(ot*Math.PI)*1.1;lt&&g.push(dt,w,V,yt,Rt,St),dt=yt,w=Rt,V=St}}let T=new Ge;T.setAttribute("position",new Pe(g,3));let U=a.wires=new Gr(T,a.wireMat);U.frustumCulled=!1,n.add(U)}let oe=[[-150,21,0],[-428,141,.4],[60,188,1.2],[196,6,.1],[30,-300,.3],[-94,-300,1.4],[330,-372,.3],[-300,262,-.5],[258,118,0],[440,-120,1.4],[-560,262,.5],[-240,-350,.05],[120,420,1.1],[-360,-470,.1]],Gt=[[-390,122,.6],[-376,114,.5],[28,-62,.4],[-46,14,.2],[116,-296,.3],[-90,-352,1.3],[66,176,1.1],[-262,70,.3]];a.stalls=oe.map(g=>{let T=et(g[0],g[1],c,60);if(T[1]){let U=Math.hypot(g[0]-T[2],g[1]-T[3])||1,O=T[1].w/2+(S(T[1])?2.2:1.2);return[T[2]+(g[0]-T[2])/U*O,T[3]+(g[1]-T[3])/U*O,Math.atan2(T[2]-g[0],T[3]-g[1])]}return g});let C=Gt.map(g=>{let T=et(g[0],g[1],c,60),U=Math.hypot(g[0]-T[2],g[1]-T[3])||1,O=T[1].w/2+1.6;return[T[2]+(g[0]-T[2])/U*O,T[3]+(g[1]-T[3])/U*O,Math.atan2(T[2]-g[0],T[3]-g[1])+1.57]});At(Ye.stall().build(1),a.stalls,["#c4362f","#3f7fae","#e5b92f","#17614a"],{rot:1}),At(Ye.cart().build(1),C,["#e25d8a","#e5b92f","#c4362f","#3f9f7f"],{rot:1});{let g=new se;g.at(-513,3);let T=["#c4362f","#3f7fae","#e5b92f","#17614a","#7d2742","#f4ead0","#e07a2e"];for(let O=0;O<9;O++){let F=qe([[-399,121],[-382,110],[-330,77],[-292,58]],8.3),st=O*6.2,q=0;for(;q<2&&st>Math.hypot(F[q+1][0]-F[q][0],F[q+1][1]-F[q][1]);)st-=Math.hypot(F[q+1][0]-F[q][0],F[q+1][1]-F[q][1]),q++;let tt=F[q+1][0]-F[q][0],ct=F[q+1][1]-F[q][1],ht=Math.hypot(tt,ct),Z=F[q][0]+tt/ht*st,dt=F[q][1]+ct/ht*st,w=Math.atan2(-ct,tt);g.xf(Z,.16,dt,w),g.box(0,0,0,3.6,.7,1.2,"#8a6a4e");for(let V=0;V<9;V++)g.box(-1.5+V*.37,.7,V%2*.3-.15,.32,.2+V*5%4*.12,.6,T[(O+V)%7]);g.quad([-2,2.1,-.9],[-2,2.1,.9],[2,2.1,.9],[2,2.1,-.9],["#3f7fae","#e07a2e","#17614a"][O%3]);for(let[V,lt]of[[1.9,.8],[1.9,-.8],[-1.9,.8],[-1.9,-.8]])g.box(V,0,lt,.06,2.1,.06,"#7b5b45")}g.M=null;let U=new _e(g.build(),Qn({defs:{WIN:1},double:!0}));U.receiveShadow=!0,n.add(U)}return a.lamps=le,a.flood=o.flood,a.trees=It,a.counts={b:t.b.length,trees:It.length+$t.length,poles:K.length,lamps:le.length},a}var co=[-640,-570,500,500],gg="\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF",Pn=n=>String(n).replace(/\d/g,t=>gg[t]),vn=n=>n[Math.random()*n.length|0],ie=Math.random,xg=[[[-155,-570],"\u09AA\u09B2\u09CD\u09B2\u09AC\u09C0","Pallabi"],[[205,500],"\u09AB\u09BE\u09B0\u09CD\u09AE\u0997\u09C7\u099F","Farmgate"],[[-640,290],"\u0997\u09BE\u09AC\u09A4\u09B2\u09C0","Gabtoli"],[[500,55],"\u0995\u099A\u09C1\u0995\u09CD\u09B7\u09C7\u09A4","Kachukhet"]],lo=class{constructor(t,e,i,s){this.T=e,this.lite=s;let r=e.edges,a=this.DE=[],o=this.out={};r.forEach((L,Q)=>{let j=nt=>{let rt=nt?L.P.slice().reverse():L.P,at=[0];for(let J=1;J<rt.length;J++)at.push(at[J-1]+Math.hypot(rt[J][0]-rt[J-1][0],rt[J][1]-rt[J-1][1]));let pt={i:a.length,e:L,u:Q,a:nt?L.b:L.a,b:nt?L.a:L.b,P:rt,L:at,len:at[at.length-1],ty:L.ty,w:L.w,ow:L.ow,n:L.n,jn:L.jn,big:L.big,v:[]};a.push(pt),(o[pt.a]=o[pt.a]||[]).push(pt)};j(!1),L.ow||j(!0)});let c=L=>Math.min(L[0]-co[0],co[2]-L[0],L[1]-co[1],co[3]-L[1])<1;this.ent=a.filter(L=>c(L.P[0])&&L.big&&L.len>6),this.exi=a.filter(L=>c(L.P[L.P.length-1])&&L.big);let l=L=>Q=>{let j=Q?L.P[L.P.length-1]:L.P[0],nt=null,rt=90;for(let at of xg){let pt=Math.hypot(at[0][0]-j[0],at[0][1]-j[1]);pt<rt&&L.ty===0&&(rt=pt,nt=at)}return nt};this.arm=(L,Q)=>l(L)(Q),this.entMain=this.ent.filter(L=>L.ty===0),this.exiMain=this.exi.filter(L=>L.ty===0);let h=[-4,-16];for(let L of a)if(!L.jn&&(o[L.b]||[]).some(Q=>Q.jn)){let Q=L.P[0],j=Math.atan2(Q[1]-h[1],Q[0]-h[0]);L.sig=L.ty===0?Math.round((j+Math.PI)/(Math.PI/2))%4:-1}let f=s?{bus:9,car:24,micro:5,cng:17,rick:34,auto:12,truck:3,moto:14,amb:1}:{bus:20,car:54,micro:10,cng:34,rick:58,auto:22,truck:5,moto:30,amb:2};this.V=[],this.meshes={},this.S=1.14;let d=document.createElement("canvas");d.width=2048,d.height=2400,this.pc=d;let m=d.getContext("2d"),x=0,_={car:["#f4f2ea","#d9dadb","#c3392f","#51606e","#f4f2ea","#8c97a1","#2e3b57","#e9e4d2"],micro:["#f4f2ea","#cfd4d6","#e9e4d2"],cng:["#3f9f5a","#4bab62","#379052"],rick:["#e25d8a","#3f7fae","#e5b92f","#3f9f7f","#d8574e","#8a5fb0","#e07a2e"],auto:["#3f7fae","#d8574e","#e5b92f","#3f9f7f"],bus:["#c4504a","#3f7fae","#4f9a6b","#e0a43f","#7f6fae","#d9d4c4"],truck:["#e0a43f","#c4504a","#3f7fae"],moto:["#2e3b57","#c4362f","#26202a","#3f7fae"],amb:["#fbfaf5"]};for(let L in f){let Q=f[L],j=this.meshes[L]=ti(Ye[L]().build(1),Q,t,{defs:{INST:1,CLIPR:1},dyn:1});for(let nt=0;nt<Q;nt++){let rt=vn(_[L]),at=new Wt(rt);j.geometry.attributes.iCol.setXYZ(nt,at.r,at.g,at.b);let pt={kind:"v",k:L,m:j,i:nt,col:rt,id:this.V.length,vmax:Cn[L][3]/3.6*(.86+ie()*.24),v:0,trip:0,x:0,z:0,h:0,L:Cn[L][4]*1.12,scale:Cn[L][6]*this.S};pt.pax=L==="bus"?14+(ie()*34|0):L==="rick"?2:L==="amb"?3:L==="truck"?2:1+(ie()*Cn[L][5]|0),pt.pi=x++,this.plate(m,pt),this.spawn(pt,!0),this.V.push(pt)}}this.plates(t,d);let p=this.np=s?150:340;this.P=[];let u=["person","person","woman","student"],M={person:0,woman:0,student:0},v=[];for(let L=0;L<p;L++){let Q=L%9===8?"student":L%2?"woman":"person";v.push(Q),M[Q]++}this.pm={};let y={person:["#6f8fb8","#c96f4a","#e8e2d2","#87a95f","#4d5f86","#b7604f","#d9b14a","#f4f0e6","#74747f"],woman:["#d8607e","#7b4c98","#2f8a7c","#e07a2e","#3a3646","#c5283d","#4f7fae","#d9a441","#95b36a"],student:["#c4362f","#3f7fae","#e5b92f","#8a5fb0"]};for(let L in M)this.pm[L]=ti(Ye[L]().build(1),M[L],t,{defs:{INST:1,SWING:1,CLIPR:1},dyn:1});let A={person:0,woman:0,student:0},R=this.walk=a.filter(L=>L.big&&!L.jn&&L.len>14&&L.ty!==1),P=R.map(L=>L.len*(L.ty===0?5:L.ty===2?3:L.n>=0?1.2:.6)),Y=0;this.wc=P.map(L=>Y+=L),this.ws=Y;let S=[["\u099A\u09BE \u0996\u09C7\u09A4\u09C7 \u09AF\u09BE\u099A\u09CD\u099B\u09C7\u09A8","off for a cup of tea"],["\u0985\u09AB\u09BF\u09B8\u09C7\u09B0 \u09AA\u09A5\u09C7","on the way to the office"],["\u09AC\u09BE\u099C\u09BE\u09B0 \u0995\u09B0\u09C7 \u09AB\u09BF\u09B0\u099B\u09C7\u09A8","coming home from the bazaar"],["\u09AE\u09C7\u099F\u09CD\u09B0\u09CB \u09A7\u09B0\u09AC\u09C7\u09A8","catching the metro"],["\u09AB\u09C1\u099A\u0995\u09BE\u09B0 \u0996\u09CB\u0981\u099C\u09C7","looking for fuchka"],["\u09AC\u09A8\u09CD\u09A7\u09C1\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE","waiting for a friend"],["\u0996\u09C7\u09B2\u09BE \u09A6\u09C7\u0996\u09A4\u09C7 \u09AF\u09BE\u099A\u09CD\u099B\u09C7\u09A8","going to the match"],["\u09B6\u09BE\u09A1\u09BC\u09BF \u09A6\u09C7\u0996\u09A4\u09C7 \u098F\u09B8\u09C7\u099B\u09C7\u09A8","here to look at saris"],["\u09AB\u09CB\u09A8\u09C7 \u0995\u09A5\u09BE \u09AC\u09B2\u099B\u09C7\u09A8","on the phone"],["\u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0\u09C7\u09B0 \u09A6\u09BE\u09AE \u0995\u09B0\u099B\u09C7\u09A8","bargaining over a sofa"]];v.forEach((L,Q)=>{let j=this.pm[L],nt=A[L]++,rt=new Wt(vn(y[L]));j.geometry.attributes.iCol.setXYZ(nt,rt.r,rt.g,rt.b);let at={kind:"p",k:L,m:j,i:nt,sp:.85+ie()*.55,scale:L==="student"?1.25:1.3,act:L==="student"?["\u09B8\u09CD\u0995\u09C1\u09B2 \u09A5\u09C7\u0995\u09C7 \u09AB\u09BF\u09B0\u099B\u09C7","walking home from school"]:vn(S),id:Q,trip:0};if(Q%7===0){let pt=vn(e.stalls),J=ie()*6.28,et=1.8+ie()*2;at.still=1,at.x=pt[0]+Math.cos(J)*et,at.z=pt[1]+Math.sin(J)*et,at.h=Math.atan2(-(pt[1]-at.z),pt[0]-at.x),at.act=["\u099A\u09BE\u09AF\u09BC\u09C7\u09B0 \u0986\u09A1\u09CD\u09A1\u09BE\u09AF\u09BC","deep in tea stall talk"]}else if(Q%11===0){let pt=e.st,J=(ie()-.5)*140,et=(ie()<.5?1:-1)*(5.6+ie()*4);at.still=2,at.y=12.9,at.x=pt.cx+J*Math.cos(pt.r)+et*Math.sin(pt.r),at.z=pt.cz-J*Math.sin(pt.r)+et*Math.cos(pt.r),at.h=pt.r+(et>0?1.57:-1.57),at.act=["\u099F\u09CD\u09B0\u09C7\u09A8\u09C7\u09B0 \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE\u09AF\u09BC","waiting for the train"]}else this.stroll(at);this.P.push(at)});let E=[["\u09B2\u09BE\u09B2\u09C1","Lalu","#c98a52"],["\u0995\u09BE\u09B2\u09C1","Kalu","#4a4452"],["\u09AD\u09C1\u09B2\u09C1","Bhulu","#d9b98c"],["\u099F\u09BE\u0987\u0997\u09BE\u09B0","Tiger","#b8713a"],["\u09AC\u09BE\u0998\u09BE","Bagha","#a86a3c"],["\u09AE\u09BF\u09A0\u09C1","Mithu","#efe3cc"],["\u099F\u09AE\u09BF","Tommy","#8c6a4f"],["\u099D\u09A8\u09CD\u099F\u09C1","Jhontu","#6e5a52"],["\u09AA\u09C1\u099F\u09BF","Puti","#f4ecdc"]],k=[[-20,-58],[150,-372],[104,262],[-150,24],[-405,128],[30,-320],[-110,-300],[240,126],[12,262]],it=[["\u0998\u09C1\u09AE\u09BE\u099A\u09CD\u099B\u09C7","fast asleep"],["\u09B9\u09C7\u0981\u099F\u09C7 \u09AC\u09C7\u09A1\u09BC\u09BE\u099A\u09CD\u099B\u09C7","out for a stroll"],["\u0995\u09BF\u099B\u09C1 \u098F\u0995\u099F\u09BE \u09B6\u09C1\u0981\u0995\u099B\u09C7","sniffing at something"]];this.dm=ti(Ye.dog().build(1),9,t,{defs:{INST:1,SWING:1,CLIPR:1},dyn:1}),this.dogs=E.map((L,Q)=>{let j=new Wt(L[2]);this.dm.geometry.attributes.iCol.setXYZ(Q,j.r,j.g,j.b);let nt={kind:"d",m:this.dm,i:Q,n:L,home:k[Q],sp:1.1,scale:1.55,acts:it,st:0,tm:0,trip:0,id:Q};return this.stroll(nt,k[Q]),nt});let ut=i.metro,I=[0];for(let L=1;L<ut.length;L++)I.push(I[L-1]+Math.hypot(ut[L][0]-ut[L-1][0],ut[L][1]-ut[L-1][1]));this.ml=I[I.length-1],this.mP=ut,this.mL=I;let X=0;{let L=e.st,Q=1e9;for(let j=0;j<this.ml;j+=1){let nt=this.rail(j,0),rt=Math.hypot(nt[0]-L.cx,nt[1]-L.cz);rt<Q&&(Q=rt,X=j)}}this.stop=X,this.cm=ti(Ye.coach().build(1),12,t,{defs:{INST:1,CLIPR:1},dyn:1,cast:!1}),this.nm=ti(Ye.nose().build(1),4,t,{defs:{INST:1,CLIPR:1},dyn:1}),this.trains=[0,1].map(L=>({kind:"t",i:L,dir:L?-1:1,s:0,v:0,trip:0,t:L?34:4,st:"wait",pax:600+(ie()*900|0),id:L})),this.trains.forEach(L=>{L.s=L.dir>0?-70:this.ml+70}),this.time=0,this.glow(t,e),this.fuel=this.V.length}plate(t,e){let i=e.pi%10*204,s=(e.pi/10|0)*96,r=Cn[e.k],a=()=>10+(ie()*89|0),o=()=>1e3+(ie()*8999|0),c,l,h="#fdfcf6",f="#1c1a26";if(r[2]){let d=vn(r[2]),m=e.k==="bus"||e.k==="cng"||e.k==="truck";c="\u09A2\u09BE\u0995\u09BE \u09AE\u09C7\u099F\u09CD\u09B0\u09CB-"+d,l=Pn(a())+"-"+Pn(o()),m&&(h="#17734c",f="#fffef4")}else c=e.k==="rick"?"\u09B0\u09BF\u0995\u09B6\u09BE \xB7 \u09A2\u09BE\u0995\u09BE":"\u0985\u099F\u09CB \xB7 \u09AE\u09BF\u09B0\u09AA\u09C1\u09B0",l=Pn(1e4+(ie()*89999|0)),h="#f2c54b",f="#7d2027";e.plate=[c,l,h,f],t.fillStyle=h,t.fillRect(i,s,202,94),t.strokeStyle=f,t.lineWidth=3,t.strokeRect(i+5,s+5,192,84),t.fillStyle=f,t.textAlign="center",t.textBaseline="middle",t.font='700 29px "Hind Siliguri",sans-serif',t.fillText(c,i+101,s+30,184),t.font='700 42px "Hind Siliguri",sans-serif',t.fillText(l,i+101,s+66,184)}plates(t,e){let i=this.V.length*2,s=new Tn(.96,.455),r=new Float32Array(i*4);this.V.forEach((l,h)=>{let f=l.pi%10*204/2048,d=1-((l.pi/10|0)*96+94)/2400;for(let m of[0,1])r.set([f,d,202/2048,94/2400],(h*2+m)*4)}),s.setAttribute("iU",new An(r,4));let a=new vi(e);a.anisotropy=4;let o=new ze({uniforms:{t:{value:a},uN:me.uN,uRect:me.uRect},vertexShader:"attribute vec4 iU;varying vec2 v;varying vec3 w;void main(){v=iU.xy+uv*iU.zw;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"uniform sampler2D t;uniform float uN;uniform vec4 uRect;varying vec2 v;varying vec3 w;void main(){if(w.x<uRect.x||w.x>uRect.z||w.z<uRect.y||w.z>uRect.w)discard;vec3 c=texture2D(t,v).rgb;gl_FragColor=vec4(c*mix(1.,.72,uN),.93);}"});this.plm=new _i(s,o,i),this.plm.frustumCulled=!1,this.plm.instanceMatrix.setUsage(bi),t.add(this.plm);let c={car:[2.12,.5],micro:[2.33,.5],cng:[1.35,.42],rick:[1.27,.62],auto:[1.33,.5],bus:[4.88,.62],truck:[3.42,.8],moto:[.95,.5],amb:[2.5,.55]};this.V.forEach(l=>{l.po=c[l.k]})}glow(t,e){let i=(s,r,a,o)=>{let c=new Tn(1,1);c.rotateX(-Math.PI/2);let l=a?oh:us,h=new ze({uniforms:{c:{value:new Wt(r)},a:{value:1},uRect:me.uRect,uG:me.uGrow},vertexShader:"varying vec2 v;varying vec3 w;void main(){v=uv*2.-1.;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"uniform vec3 c;uniform float a;uniform vec4 uRect;varying vec2 v;varying vec3 w;void main(){if(w.x<uRect.x||w.x>uRect.z||w.z<uRect.y||w.z>uRect.w)discard;float d=1.-smoothstep("+(a?"0.,1.":".55,1.")+",length(v));gl_FragColor=vec4(c,d*a);}",...l,depthTest:!0}),f=new _i(c,h,s);return f.frustumCulled=!1,f.renderOrder=o,t.add(f),f};this.nV=this.V.length,this.sh=i(this.nV+this.P.length+9,"#4b4668",0,5),this.sh.material.uniforms.a.value=.34,this.sh.instanceMatrix.setUsage(bi),this.head=i(this.nV,"#ffdf9a",1,6),this.head.instanceMatrix.setUsage(bi),this.pool=i(e.lamps.length,"#ffc76b",1,6),e.lamps.forEach((s,r)=>sn(this.pool,r,s[0]+Math.cos(s[2])*1.8,.22,s[1]-Math.sin(s[2])*1.8,0,17))}rail(t,e){let i=this.mP,s=this.mL,r=0;for(;r<s.length-2&&t>s[r+1];)r++;let a=(t-s[r])/(s[r+1]-s[r]),o=(i[r+1][0]-i[r][0])/(s[r+1]-s[r]),c=(i[r+1][1]-i[r][1])/(s[r+1]-s[r]);return[i[r][0]+(i[r+1][0]-i[r][0])*a+c*e,i[r][1]+(i[r+1][1]-i[r][1])*a-o*e,Math.atan2(-c,o)]}stroll(t,e){let i;if(e){i=null;let r=1e9;for(let a of this.walk){let o=a.P[a.P.length>>1],c=Math.hypot(o[0]-e[0],o[1]-e[1]);c<r&&(r=c,i=a)}}else{let r=ie()*this.ws,a=0;for(;this.wc[a]<r;)a++;i=this.walk[a]}t.d=i,t.s=ie()*i.len,t.dir=ie()<.5?1:-1,t.side=i.ow||ie()<.5?1:-1,t.off=i.w/2+(i.ty===0?.9+ie()*2.4:i.ty===2?.8+ie()*1.4:-.3-ie()*.5);let s=this.at(i,t.s,t.off*t.side);t.x=s[0],t.z=s[1],t.h=s[2],t.tm=3+ie()*20,t.go=1}at(t,e,i){let s=t.L,r=t.P,a=0;for(;a<s.length-2&&e>s[a+1];)a++;let o=s[a+1]-s[a]||1,c=(e-s[a])/o,l=(r[a+1][0]-r[a][0])/o,h=(r[a+1][1]-r[a][1])/o;return[r[a][0]+(r[a+1][0]-r[a][0])*c+h*i,r[a][1]+(r[a+1][1]-r[a][1])*c-l*i,Math.atan2(-h,l)]}route(t,e,i,s){let r=new Map,a=new Map,o=[[0,t]];r.set(t,0);let c=f=>f.len/[9,7,7,5,3.6,3,3][f.ty]*(1+f.i*37%10*.02);for(;o.length;){let f=0;for(let x=1;x<o.length;x++)o[x][0]<o[f][0]&&(f=x);let[d,m]=o.splice(f,1)[0];if(m===e)break;if(!(d>r.get(m)))for(let x of this.out[m.b]||[]){if(x.u===m.u&&this.out[m.b].length>1||x.ty>i)continue;let _=d+c(x);_<(r.get(x)??1e9)&&(r.set(x,_),a.set(x,m),o.push([_,x]))}}if(!r.has(e))return null;let l=[e],h=e;for(;h!==t;)h=a.get(h),l.push(h);return l.reverse()}spawn(t,e){let i=t.k==="bus"||t.k==="truck",s=i||t.k==="micro"||t.k==="amb"||t.k==="car"&&t.i%3||t.k==="moto"&&t.i%2||t.k==="cng"&&t.i%2,r=i?3:5,a=null;for(let c=0;c<14&&!a;c++)if(s){let l=vn(this.entMain.length?this.entMain:this.ent),h=vn(this.exiMain);if(Math.hypot(l.P[0][0]-h.P[h.P.length-1][0],l.P[0][1]-h.P[h.P.length-1][1])<60)continue;a=this.route(l,h,r),a&&(t.from=this.arm(l,0),t.to=this.arm(h,1),t.thru=1)}else{let l=this.pool0=this.pool0||this.DE.filter(d=>d.big&&!d.jn&&d.ty!==6&&d.ty!==1),h=t.d&&!e?t.d:vn(l),f=vn(l);if(h===f)continue;a=this.route(h,f,r),a&&a.length<3&&(a=null),a&&(t.from=t.to=null,t.thru=0,t.dst=f.n)}if(a||(a=[vn(this.entMain)],t.thru=1),t.r=a,t.ri=0,t.d=a[0],t.lane=i||t.k==="rick"?0:ie(),e){let c=0;for(let h of a)c+=h.len;let l=ie()*c*.9;for(;t.ri<a.length-1&&l>t.d.len;)l-=t.d.len,t.d=a[++t.ri];t.s=Math.min(l,t.d.len-.1)}else t.thru&&(t.s=0);let o=this.at(t.d,t.s,this.lo(t,t.d));(e||t.thru)&&(t.x=o[0],t.z=o[1],t.h=o[2]),t.v=t.vmax*.5}lo(t,e){let i=e.w;if(e.ow){let s=Math.max(1,Math.floor(i/3)),r=Math.min(s-1,Math.floor(t.lane*s));return s===1?0:i/2-i*(r+.5)/s}return i>8?i/2-(t.lane<.55?1.7:Math.min(4.6,i/2-1.6)):i*.24}green(t){return t<0||Math.floor(this.time/17)%2===t%2}step(t){this.time+=t;let e=this.V;for(let s of this.DE)s.v.length&&(s.v.length=0);for(let s of e)s.d.v.push(s);for(let s of e){let r=s.d,a=60,o=this.lo(s,r);for(let v of r.v)if(v!==s&&v.s>s.s-.01&&(v.s>s.s||v.id<s.id)&&Math.abs(this.lo(v,r)-o)<1.7){let y=v.s-s.s-(v.L+s.L)/2;y<a&&(a=y)}let c=s.r[s.ri+1],l=r.len-s.s;if(c&&l<34){let v=this.lo(s,c);for(let y of c.v)if(y!==s&&y.s<30&&Math.abs(this.lo(y,c)-v)<1.9){let A=l+y.s-(y.L+s.L)/2;A<a&&A>-2&&(a=A)}}let h=!1;if(s.ghost>0&&(s.ghost-=t,a=14),c&&c.jn&&!r.jn&&r.sig!==void 0&&!this.green(r.sig)){h=l<90;let v=l-9-s.L/2;v>-3&&v<a&&(a=v)}let f=s.vmax*[1,.8,.8,.7,.52,.4,.4][r.ty];if(r.jn&&(f=Math.min(f,6)),c&&l<12){let v=r.P,y=c.P,A=Math.atan2(v[v.length-1][1]-v[v.length-2][1],v[v.length-1][0]-v[v.length-2][0]),R=Math.atan2(y[1][1]-y[0][1],y[1][0]-y[0][0]),P=Math.abs(A-R);P>Math.PI&&(P=2*Math.PI-P),P>.5&&(f=Math.min(f,3.4))}f=Math.min(f,Math.max(0,(a-1.1)*.85)),s.v+=Math.max(-7*t,Math.min(2.4*t,f-s.v)),s.v<.02&&(s.v=0),s.v===0?(s.wait=(s.wait||0)+t,s.wait>(r.big&&l<120&&r.sig!==void 0?40:14)&&!h&&(s.ghost=3.5,s.wait=0)):s.wait=0;let d=s.v*t;for(s.s+=d,s.trip+=d;s.s>=s.d.len;)if(s.ri<s.r.length-1)s.s-=s.d.len,s.d=s.r[++s.ri];else{s.thru&&(s.gone=1),s.s=Math.min(s.s,s.d.len);let v=s.d;this.spawn(s,!1),s.thru||(s.d=s.r[0],s.s=s.d===v?s.d.len:0,s.d===v&&s.r.length>1&&(s.ri=1,s.d=s.r[1],s.s=0));break}let m=this.at(s.d,s.s,this.lo(s,s.d));s.gone&&(s.x=m[0],s.z=m[1],s.h=m[2],s.gone=0,s.left=this.time);let x=1-Math.exp(-t*5.5),_=s.x,p=s.z;s.x+=(m[0]-s.x)*x,s.z+=(m[1]-s.z)*x;let u=s.x-_,M=s.z-p;if(Math.hypot(u,M)>.004){let y=(s.v>.6?Math.atan2(-M,u):m[2])-s.h;y=Math.atan2(Math.sin(y),Math.cos(y)),s.h+=y*(1-Math.exp(-t*6))}}for(let s of this.P)s.still||(s.tm-=t,s.tm<0&&(s.go=s.go&&ie()<.3?0:1,s.tm=s.go?6+ie()*24:2+ie()*5),s.go&&this.stepWalk(s,t));for(let s of this.dogs)s.tm-=t,s.tm<0&&(s.st=ie()<.3?0:ie()<.75?1:2,s.tm=s.st===1?7+ie()*9:5+ie()*9),s.st===1&&this.stepWalk(s,t);let i=this.trains;for(let s of i){if(s.t-=t,s.st==="wait")s.t<=0&&(s.st="run",s.s=s.dir>0?-118/2-12:this.ml+118/2+12,s.v=15,s.done=0,s.pax=600+(ie()*1200|0),s.trip=0);else if(s.st==="run"){let o=(this.stop-s.s)*s.dir,c=17;!s.done&&o>-1&&(c=Math.min(17,Math.sqrt(Math.max(0,2*.95*o)))),s.v+=Math.max(-1.3*t,Math.min(1*t,c-s.v)),!s.done&&o<.35&&(s.v=0,s.st="dwell",s.t=13,s.done=1),s.s+=s.v*t*s.dir,s.trip+=s.v*t,(s.dir>0&&s.s>this.ml+118/2+8||s.dir<0&&s.s<-118/2-8)&&(s.st="wait",s.t=22+ie()*8)}else s.t<=0&&(s.st="run");let a=this.rail(Math.max(0,Math.min(this.ml,s.s)),0);s.x=a[0],s.z=a[1],s.y=oo+1.6,s.h=a[2]+(s.dir<0?Math.PI:0)}}stepWalk(t,e){let i=t.d;if(t.s+=t.sp*e*t.dir,t.trip+=t.sp*e,t.s>i.len||t.s<0){let f=t.dir>0?i.b:i.a,d=this.DE.filter(x=>(x.a===f||x.b===f)&&x!==i&&x.u!==i.u&&x.big&&!x.jn&&x.ty!==1&&x.ty!==0==(i.ty!==0)),m=t.home&&Math.hypot(t.x-t.home[0],t.z-t.home[1])>90;if(d.length&&ie()<.8&&!m){let x=vn(d);t.d=x,t.dir=x.a===f?1:-1,t.s=t.dir>0?0:x.len,t.side=x.ow?1:t.side,t.off=x.w/2+(x.ty===0?.9+ie()*2.2:x.ty===2?1+ie():-.3-ie()*.5)}else t.dir*=-1,t.s=Math.max(0,Math.min(i.len,t.s))}let s=this.at(t.d,Math.max(0,Math.min(t.d.len,t.s)),t.off*t.side),r=1-Math.exp(-e*3),a=s[0]-t.x,o=s[1]-t.z,c=Math.min(1,2.6*t.sp*e/(Math.hypot(a,o)*r+1e-6));t.x+=a*r*c,t.z+=o*r*c;let h=s[2]+(t.dir<0?Math.PI:0)-t.h;h=Math.atan2(Math.sin(h),Math.cos(h)),t.h+=h*(1-Math.exp(-e*5))}sync(t,e=0){let s=0;for(let o of this.V){sn(o.m,o.i,o.x,.16,o.z,o.h,o.scale);let c=Math.cos(o.h),l=Math.sin(o.h),h=o.po,f=o.scale;sn(this.plm,o.id*2,o.x+c*(h[0]+.03)*f,.16+h[1]*f,o.z-l*(h[0]+.03)*f,o.h+Math.PI/2,1),sn(this.plm,o.id*2+1,o.x-c*(h[0]+.03)*f,.16+h[1]*f,o.z+l*(h[0]+.03)*f,o.h-Math.PI/2,1);let d=o.k==="bus"||o.k==="truck"?3.3:o.k==="moto"?1:2.2;this.mat(this.sh,s++,o.x,o.z,o.h,o.L*1.14,d),t>.02&&this.mat(this.head,o.id,o.x+c*(o.L*.5+3.6),o.z-l*(o.L*.5+3.6),o.h,o.k==="rick"?.01:9,4.2,.2)}for(let o of this.P)sn(o.m,o.i,o.x,o.y||.16,o.z,o.h,o.scale),o.m.geometry.attributes.iMv.array[o.i]=o.still||!o.go?0:1,o.y?this.mat(this.sh,s++,0,0,0,.001,.001):this.mat(this.sh,s++,o.x,o.z,0,.95,.95);for(let o of this.dogs)sn(o.m,o.i,o.x,.16,o.z,o.h,o.scale,o.st===0?o.scale*.62:o.scale),o.m.geometry.attributes.iMv.array[o.i]=o.st===1?1:0,this.mat(this.sh,s++,o.x,o.z,o.h,1.5,.8);let r=0,a=0;for(let o of this.trains){let c=o.st!=="wait";for(let l=0;l<6;l++){let h=o.s+(l-2.5)*19.8;if(c){let f=Math.max(-140,Math.min(this.ml+140,h)),d=this.rail(f,o.dir>0?2.1:-2.1);if(sn(this.cm,r,d[0],oo,d[1],d[2],1),l===0||l===5){let m=l===0?-1:1,x=this.rail(f+m*10.2,o.dir>0?2.1:-2.1);sn(this.nm,a++,x[0],oo,x[1],x[2]+(m<0?Math.PI:0),1)}}else sn(this.cm,r,0,-99,0,0,.001),(l===0||l===5)&&sn(this.nm,a++,0,-99,0,0,.001);r++}}for(let o in this.meshes)this.meshes[o].instanceMatrix.needsUpdate=!0;for(let o in this.pm)this.pm[o].instanceMatrix.needsUpdate=!0,this.pm[o].geometry.attributes.iMv.needsUpdate=!0;this.dm.instanceMatrix.needsUpdate=!0,this.dm.geometry.attributes.iMv.needsUpdate=!0,this.cm.instanceMatrix.needsUpdate=this.nm.instanceMatrix.needsUpdate=this.plm.instanceMatrix.needsUpdate=this.sh.instanceMatrix.needsUpdate=!0,this.head.visible=this.pool.visible=t>.02,this.head.material.uniforms.a.value=t*.5,this.pool.material.uniforms.a.value=t*(.34+e*.4),t>.02&&(this.head.instanceMatrix.needsUpdate=!0),this.sh.material.uniforms.a.value=.34*(1-t*.5)}mat(t,e,i,s,r,a,o,c=.19){let l=t.instanceMatrix.array,h=e*16,f=Math.cos(r),d=Math.sin(r);l[h]=f*a,l[h+1]=0,l[h+2]=-d*a,l[h+3]=0,l[h+4]=0,l[h+5]=1,l[h+6]=0,l[h+7]=0,l[h+8]=d*o,l[h+9]=0,l[h+10]=f*o,l[h+11]=0,l[h+12]=i,l[h+13]=c,l[h+14]=s,l[h+15]=1}nextTrain(){let t=1e9,e=1;for(let i of this.trains){let s=i.st==="wait"?i.t+46:i.done?i.st==="dwell"?0:1e9:Math.max(1,Math.abs(this.stop-i.s)/14+6);s<t&&(t=s,e=i.dir)}return[t,e]}};ce.enabled=!1;var re=n=>document.querySelector(n),ei=n=>[...document.querySelectorAll(n)],yn=document.documentElement,ho=matchMedia("(pointer:coarse)").matches,uo=Math.min(innerWidth,innerHeight)<620,Ai=ho||uo,ni=matchMedia("(prefers-reduced-motion:reduce)").matches,wh=(n,t)=>{try{return localStorage.getItem(n)||t}catch{return t}},Eh=(n,t)=>{try{localStorage.setItem(n,t)}catch{}},fo=wh("town-lang",(navigator.languages||[]).some(n=>/^bn/i.test(n))?"bn":"en"),Ft=(n,t)=>fo==="bn"?n:t,We=n=>fo==="bn"?Pn(n):String(n),gs=re("#stage"),Ln=re("#c"),po=re("#load"),_g=23.80695,vg=90.36865,Qa=n=>{try{/fardinraafi\.com$/.test(location.hostname)&&navigator.sendBeacon&&navigator.sendBeacon("/api/track",new Blob([JSON.stringify({e:n})],{type:"application/json"}))}catch{}},js=null;try{js=Ln.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"})}catch{}js?yg().catch(n=>{console.error(n),yn.classList.add("no3d"),po.remove()}):(yn.classList.add("no3d"),po.remove());async function yg(){let n=document.fonts?Promise.race([Promise.all(['700 40px "Hind Siliguri"','600 40px "Hind Siliguri"'].map(H=>document.fonts.load(H,"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6 Mirpur"))),new Promise(H=>setTimeout(H,4e3))]):0,t=await(await fetch(Ln.dataset.src)).json();await n,await new Promise(H=>setTimeout(H,30));let e=new Fs({canvas:Ln,context:js,antialias:!1});e.outputColorSpace=pn,e.info.autoReset=!0,e.shadowMap.enabled=!0,e.shadowMap.type=Zr,e.shadowMap.autoUpdate=!1;let i=new os,s=new He(32,1,2,4e3),r=new Wt("#ece4d0"),a=new Wt("#171c36");i.background=r.clone();let o=new qr("#fff",Math.PI);o.position.set(-420,620,380),o.target.position.set(-70,0,-35),o.castShadow=!0;let c=o.shadow.camera;c.left=-760,c.right=760,c.top=620,c.bottom=-620,c.near=50,c.far=1700,o.shadow.mapSize.set(Ai?2048:4096,Ai?2048:4096),o.shadow.bias=-6e-4,o.shadow.normalBias=.9,i.add(o,o.target);let l=Sh(i,t,Ai),h=new lo(i,l,t,Ai),f=new to(e,0),d=Ai;{let H=js.getExtension("WEBGL_debug_renderer_info"),$=H?String(js.getParameter(H.UNMASKED_RENDERER_WEBGL)):"";Ai||(d=!/nvidia|geforce|rtx|radeon rx|apple m|apple gpu|arc\(tm\)|arc a/i.test($))}f.aa(d?0:4);{let H=new _e(new Tn(1900,1850).rotateX(-Math.PI/2),new ze({transparent:!0,depthWrite:!1,uniforms:{uN:me.uN},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float uN;void main(){vec2 q=max(abs(v)-vec2(.60,.58),0.);float d=1.-smoothstep(0.,.17,length(q));gl_FragColor=vec4(mix(vec3(.52,.46,.42),vec3(.03,.04,.10),uN),d*.36);}",blending:Hs,blendSrc:mi,blendDst:gi,blendSrcAlpha:Vs,blendDstAlpha:cs}));H.position.set(-55,-27.5,-18),H.renderOrder=-20,i.add(H)}let m=new Qr(s,Ln);Object.assign(m,{enableDamping:!0,dampingFactor:.08,minDistance:16,maxDistance:2300,maxPolarAngle:1.47,minPolarAngle:.05,zoomSpeed:1.1,rotateSpeed:.55,panSpeed:.9,screenSpacePanning:!1,zoomToCursor:!ho}),m.mouseButtons={LEFT:_n.ROTATE,MIDDLE:_n.DOLLY,RIGHT:_n.PAN},m.touches={ONE:Rn.ROTATE,TWO:Rn.DOLLY_PAN};let x=1,_=1,p=1,u=Math.min(devicePixelRatio||1,Ai?1.6:2),M=(H,$,_t,zt,Et,bt)=>{let b=zt*Math.PI/180,N=Et*Math.PI/180;return{t:new z(H,$,_t),p:new z(H+Math.sin(b)*Math.cos(N)*bt,$+Math.sin(N)*bt,_t+Math.cos(b)*Math.cos(N)*bt)}},v=()=>Math.max(1,1.28/(x/_)),y=()=>M(x/_>1.3?-118:-70,0,x/_<.8?-60:34,24,x/_<.8?46:39,1760*(x/_<.8?Math.min(1.16,v()):v())),A=()=>{let H=gs.getBoundingClientRect();x=Math.max(1,H.width),_=Math.max(1,gs.clientHeight),s.aspect=x/_,s.updateProjectionMatrix(),e.setPixelRatio(p),e.setSize(x,_,!1),f.size(Math.round(x*p),Math.round(_*p),p),R=1},R=1;p=u,A(),addEventListener("resize",A);let P=y();s.position.copy(P.p),m.target.copy(P.t),m.update();let Y=!0,S=0,E=null,k=(H,$=1500,_t)=>{E={a:{t:m.target.clone(),p:s.position.clone()},b:H,k:0,ms:ni?1:$,cb:_t},m.enabled=!1},it=H=>H<.5?4*H*H*H:1-Math.pow(-2*H+2,3)/2,ut=()=>{try{return+new Intl.DateTimeFormat("en-GB",{hour:"numeric",hourCycle:"h23",timeZone:"Asia/Dhaka"}).format(new Date)}catch{return 12}},I=0,X=0,L=(H,$)=>{X=H?1:0,$&&(I=X),yn.classList.toggle("night",!!H),re("#b-day").setAttribute("aria-pressed",!!H),R=1};{let H=ut();L(H<6||H>=18,1)}let Q=re("#live"),j="",nt=()=>{let H=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Dhaka"}).format(new Date),[$]=h.nextTrain(),_t=$<=0?Ft("\u099F\u09CD\u09B0\u09C7\u09A8 \u098F\u0996\u09A8 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7","train at the platform"):Ft(`\u09AA\u09B0\u09C7\u09B0 \u09AE\u09C7\u099F\u09CD\u09B0\u09CB ${Pn(Math.round($))} \u09B8\u09C7\u0995\u09C7\u09A8\u09CD\u09A1\u09C7`,`next metro in ${Math.round($)} s`);Q.textContent=Ft(`\u09A2\u09BE\u0995\u09BE\u09AF\u09BC \u098F\u0996\u09A8 ${Pn(H)}, \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09AF\u09BC ${Pn(h.V.length)}\u099F\u09BF \u0997\u09BE\u09A1\u09BC\u09BF \u0993 ${Pn(h.P.length)} \u099C\u09A8 \u09AE\u09BE\u09A8\u09C1\u09B7, ${_t}`,`${H} in Dhaka, ${h.V.length} vehicles and ${h.P.length} people out, ${_t}`)};setInterval(()=>{gt&&nt()},1e3);let rt=re("#marks"),at=cn.map(H=>{let $=document.createElement("button");return $.className="mk",$.type="button",$.innerHTML=`<i>${Pn(H.n)}</i><span></span>`,$.onclick=()=>dt(H.id),rt.append($),{l:H,b:$,v:new z(H.x,H.h,H.z)}}),pt=()=>at.forEach(H=>{H.b.lastChild.textContent=Ft(...H.l.t),H.b.setAttribute("aria-label",H.l.t.join(", "))}),J=new z,et=null,xt=!1,Lt=re("#card"),Tt=new Set(JSON.parse(wh("town-dogs","[]")||"[]")),Vt=new z,Ht=(H,$)=>{let _t=l.near(H,$,l.edges.filter(zt=>zt.n>=0),30);return _t[1]&&_t[0]<6?l.names[_t[1].n]:null},It=(H,$)=>{let _t=null,zt=1e9;for(let Et of cn){let bt=Math.hypot(Et.x-H,Et.z-$);bt<zt&&(zt=bt,_t=Et)}return[_t,zt]},$t=(H,$)=>`<div><dt>${H}</dt><dd>${$}</dd></div>`,K=0;function le(H){if(!et)return;let $=et,_t,zt="",Et=[],bt="",b=Ht($.x,$.z),[N,B]=It($.x,$.z),W=b?Ft(b[0]||b[1],b[1]):Ft(N.t[0]+"\u09B0 \u0995\u09BE\u099B\u09C7","near "+N.t[1]);if($.kind==="v"){let vt=Cn[$.k];_t=Ft(vt[0],vt[1]),bt=`<p class="plate" style="background:${$.plate[2]};color:${$.plate[3]}"><span>${$.plate[0]}</span><b>${$.plate[1]}</b></p>`;let Ut=Math.round($.v*3.6);Et=[[Ft("\u0997\u09A4\u09BF","Speed"),`<b id="spd">${We(Ut)}</b> ${Ft("\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE","km/h")}`],[Ft("\u098F\u0996\u09A8 \u0986\u099B\u09C7","Now on"),W],[Ft("\u09AF\u09BE\u099A\u09CD\u099B\u09C7","Heading for"),$.to?Ft($.to[1],$.to[2]):$.dst>=0&&l.names[$.dst]?Ft(l.names[$.dst][0]||l.names[$.dst][1],l.names[$.dst][1]):Ft("\u09AA\u09BE\u09B6\u09C7\u09B0 \u0997\u09B2\u09BF","a side lane")],[Ft("\u09AF\u09BE\u09A4\u09CD\u09B0\u09C0","On board"),We($.pax)],[Ft("\u099A\u09B2\u09C7\u099B\u09C7","Travelled"),Nt($.trip)]],zt=Ut<1?Ft("\u099C\u09CD\u09AF\u09BE\u09AE\u09C7 \u09A6\u09BE\u0981\u09A1\u09BC\u09BF\u09AF\u09BC\u09C7","stuck in traffic"):Ft("\u099A\u09B2\u099B\u09C7","moving")}else $.kind==="p"?(_t=Ft("\u09AA\u09A5\u099A\u09BE\u09B0\u09C0","Passer-by"),zt=Ft(...$.act),Et=[[Ft("\u098F\u0996\u09A8 \u0986\u099B\u09C7\u09A8","Now on"),W],[Ft("\u09B9\u09C7\u0981\u099F\u09C7\u099B\u09C7\u09A8","Walked"),Nt($.trip)]]):$.kind==="d"?(_t=Ft($.n[0],$.n[1]),zt=Ft(...$.acts[$.st]),Et=[[Ft("\u098F\u09B2\u09BE\u0995\u09BE","Patch"),Ft(N.t[0],N.t[1])],[Ft("\u0998\u09C1\u09B0\u09C7\u099B\u09C7","Wandered"),Nt($.trip)],[Ft("\u0995\u09C1\u0995\u09C1\u09B0 \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8","Dogs found"),`${We(Tt.size)} / ${We(9)}`]],Tt.size===9&&(zt=Ft("\u09B8\u09AC\u09BE\u0987\u0995\u09C7 \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8! \u09AA\u09BE\u09A1\u09BC\u09BE\u09B0 \u0995\u09C1\u0995\u09C1\u09B0\u09C7\u09B0\u09BE \u0986\u09AA\u09A8\u09BE\u0995\u09C7 \u099A\u09BF\u09A8\u09C7 \u09AB\u09C7\u09B2\u09C7\u099B\u09C7\u0964","You found all nine. The whole para knows you now."))):(_t=Ft("\u09AE\u09C7\u099F\u09CD\u09B0\u09CB\u09B0\u09C7\u09B2, \u098F\u09AE\u0986\u09B0\u099F\u09BF \u09B2\u09BE\u0987\u09A8 \u09EC","Metro, MRT Line 6"),zt=$.st==="dwell"?Ft("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7 \u09A6\u09BE\u0981\u09A1\u09BC\u09BF\u09AF\u09BC\u09C7","stopped at Mirpur 10"):Ft("\u099A\u09B2\u099B\u09C7","moving"),Et=[[Ft("\u0997\u09A4\u09BF","Speed"),`<b>${We(Math.round($.v*3.6))}</b> ${Ft("\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE","km/h")}`],[Ft("\u09AF\u09BE\u099A\u09CD\u099B\u09C7","Heading for"),$.dir>0?Ft("\u0995\u09BE\u099C\u09C0\u09AA\u09BE\u09A1\u09BC\u09BE","Kazipara"):Ft("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E7","Mirpur 11")],[Ft("\u0995\u09CB\u099A","Coaches"),We(6)],[Ft("\u09AF\u09BE\u09A4\u09CD\u09B0\u09C0","On board"),We($.pax)]]);let G=`${bt}<h2>${_t}</h2><p class="st">${zt}</p><dl>${Et.map(vt=>$t(...vt)).join("")}</dl>`;re("#card-b").innerHTML=G,re("#c-follow").textContent=xt?Ft("\u099B\u09C7\u09A1\u09BC\u09C7 \u09A6\u09BF\u09A8","Stop following"):Ft("\u09AA\u09BF\u099B\u09C1 \u09A8\u09BF\u09A8","Follow"),re("#c-next").textContent=Ft("\u09AA\u09B0\u09C7\u09B0\u099F\u09BF","Next")}let Nt=H=>H<1e3?`${We(Math.round(H))} ${Ft("\u09AE\u09BF","m")}`:`${We((H/1e3).toFixed(1))} ${Ft("\u0995\u09BF\u09AE\u09BF","km")}`;function Dt(H,$=!0){if(ct&&w(!0),et=H,Lt.hidden=!H,yn.classList.toggle("carded",!!H),!H){xt=!1;return}H.kind==="d"&&!Tt.has(H.id)&&(Tt.add(H.id),Eh("town-dogs",JSON.stringify([...Tt])),Gt()),At($),le()}function At(H){if(xt=H&&!!et,xt){let $=et,_t=($.y||0)+1.4,zt=$.kind==="t"?95:$.kind==="v"?$.k==="bus"||$.k==="truck"?42:26:$.kind==="d"?14:18;Y=!0;let Et=$.kind==="t"?$.h+2.5:$.h+Math.PI+.42,bt=new z(Math.cos(Et),0,-Math.sin(Et)),b=$.kind==="t"?.42:.52,N={t:new z($.x,_t,$.z),p:new z($.x+bt.x*Math.cos(b)*zt,_t+Math.sin(b)*zt,$.z+bt.z*Math.cos(b)*zt)};N.live=$,k(N,1300)}le()}re("#c-follow").onclick=()=>At(!xt),re("#c-close").onclick=()=>Dt(null),re("#c-next").onclick=oe;function oe(){if(!et)return Dt(h.V.find(zt=>zt.k==="rick"&&zt.v>1)||h.V[0]);let H=et.kind==="v"?h.V:et.kind==="p"?h.P:et.kind==="d"?h.dogs:h.trains.filter(zt=>zt.st!=="wait");if(!H.length)return;let $=H.indexOf(et),_t=et.kind==="v"?et.k:0;for(let zt=1;zt<=H.length;zt++){let Et=H[($+zt)%H.length];if(!_t||Et.k===_t){Dt(Et);return}}}let Gt=()=>{re("#b-dog b").textContent=`${We(Tt.size)}/${We(9)}`,re("#b-dog").setAttribute("aria-label",Ft(`\u09AA\u09A5\u09C7\u09B0 \u0995\u09C1\u0995\u09C1\u09B0 \u0996\u09C1\u0981\u099C\u09C1\u09A8, \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8 ${Tt.size} / \u09EF`,`Find the street dogs, ${Tt.size} of 9 found`))};re("#b-dog").onclick=()=>{let H=h.dogs.filter($=>!Tt.has($.id));Dt((H.length?H:h.dogs)[Math.random()*(H.length||9)|0])},re("#b-train").onclick=()=>{let H=h.trains.filter($=>$.st!=="wait");if(H.length)return Dt(H[0]);h.trains[0].t=0,h.step(.02),Dt(h.trains[0])};function C(H,$){let _t=null,zt=1e9,Et=(bt,b,N)=>{if(J.set(bt.x,b,bt.z).project(s),J.z>1)return;let B=(J.x*.5+.5)*x,W=(-J.y*.5+.5)*_,G=Math.hypot(B-H,W-$),vt=s.position.distanceTo(J.set(bt.x,b,bt.z)),Ut=N*_/(2*Math.tan(s.fov*Math.PI/360)*vt),Bt=Math.max(ho?24:13,Ut);G<Bt&&G/Bt*40+vt*.02<zt&&(zt=G/Bt*40+vt*.02,_t=bt)};for(let bt of h.V)Et(bt,1.2,bt.L*.55);if(s.position.distanceTo(m.target)<420)for(let bt of h.P)Et(bt,(bt.y||0)+1,1.1);for(let bt of h.dogs)Et(bt,.6,1.4);for(let bt of h.trains)if(bt.st!=="wait")for(let b=-2;b<=2;b++){let N=h.rail(Math.max(0,Math.min(h.ml,bt.s+b*22)),0),B={x:N[0],z:N[1]},W=_t;Et(B,15,11),_t===B?_t=bt:_t=W===_t?_t:W}return _t}let g=new Yr,T=new Ke(new z(0,1,0),0),U=new kt,O=(H,$)=>(U.set(H/x*2-1,-($/_)*2+1),g.setFromCamera(U,s),g.ray.intersectPlane(T,new z)),F=null;Ln.addEventListener("pointerdown",H=>{F=[H.clientX,H.clientY,performance.now()],E&&!E.b.live&&(E=null,m.enabled=!0),yn.classList.add("used")}),Ln.addEventListener("pointerup",H=>{if(!F||Math.hypot(H.clientX-F[0],H.clientY-F[1])>7||performance.now()-F[2]>600)return;let $=gs.getBoundingClientRect(),_t=H.clientX-$.left,zt=H.clientY-$.top,Et=C(_t,zt);if(Et)return Dt(Et);let bt=O(_t,zt);if(bt){let[b,N]=It(bt.x,bt.z);if(N<Math.max(24,b.id==="stadium"?95:32)&&s.position.distanceTo(m.target)<900)return dt(b.id)}et&&Dt(null)}),Ln.addEventListener("dblclick",H=>{let $=gs.getBoundingClientRect(),_t=O(H.clientX-$.left,H.clientY-$.top);if(_t&&Math.abs(_t.x+70)<600&&Math.abs(_t.z+35)<560){let zt=Math.max(90,s.position.distanceTo(m.target)*.45),Et=s.position.clone().sub(m.target).normalize().multiplyScalar(zt);k({t:_t,p:_t.clone().add(Et)},900)}});let st=re("#tip");if(!ho){let H=0;Ln.addEventListener("pointermove",$=>{if($.buttons||performance.now()-H<60){$.buttons&&(st.hidden=!0);return}H=performance.now();let _t=gs.getBoundingClientRect(),zt=$.clientX-_t.left,Et=$.clientY-_t.top,bt=C(zt,Et);Ln.style.cursor=bt?"pointer":"";let b="";if(bt)b=bt.kind==="v"?`${Ft(Cn[bt.k][0],Cn[bt.k][1])}, ${bt.plate[0]} ${bt.plate[1]}`:bt.kind==="d"?Ft(bt.n[0],bt.n[1]):bt.kind==="t"?Ft("\u09AE\u09C7\u099F\u09CD\u09B0\u09CB\u09B0\u09C7\u09B2","Metro train"):Ft(...bt.act);else if(s.position.distanceTo(m.target)<900){let N=O(zt,Et);if(N){let B=l.near(N.x,N.z,l.edges,12);if(B[1]&&B[0]<.5&&B[1].n>=0){let W=l.names[B[1].n];b=W[0]?`${W[0]}, ${W[1]}`:W[1]}}}st.hidden=!b,b&&(st.textContent=b,st.style.transform=`translate(${Math.min(x-230,zt+14)}px,${Et+16}px)`)}),Ln.addEventListener("pointerleave",()=>{st.hidden=!0})}let q=re("#panel"),tt=re("#panel-b"),ct=null,ht=0,Z=0;function dt(H,$=!0){let _t=cn.find(G=>G.id===H);if(!_t)return;Dt(null);let zt=re("#story-"+H);tt.innerHTML="";let Et=zt.cloneNode(!0);Et.removeAttribute("id"),Et.querySelectorAll("[id]").forEach(G=>G.removeAttribute("id")),Et.querySelectorAll(".tomap").forEach(G=>G.remove()),tt.append(Et),tt.append(V(_t)),q.hidden=!1,ct=H,yn.classList.add("paneled"),tt.scrollTop=0,ei("#strip a").forEach(G=>{let vt=G.dataset.l===H;G.toggleAttribute("aria-current",vt),vt&&re("#strip").scrollTo({left:G.offsetLeft-(x-G.offsetWidth)/2,behavior:ni?"auto":"smooth"})}),me.uFocus.value.set(_t.fx??_t.x,_t.fz??_t.z,_t.r),ht=1;let bt=x>900,b=_t.d*(x/_<.8?1.75:1.08),N=M(_t.x,Math.min(12,_t.h*.3),_t.z,_t.az,_t.el,b),B=N.t.clone().sub(N.p).setY(0).normalize(),W=new z(-B.z,0,B.x);if(bt){let G=b*.17;N.t.addScaledVector(W,G),N.p.addScaledVector(W,G)}else{let G=b*.24;N.t.addScaledVector(B,-G),N.p.addScaledVector(B,-G)}k(N,1700),$&&history.replaceState(null,"","#"+H),Qa("tool:town-"+H.slice(0,18))}function w(H){ct&&(q.hidden=!0,ct=null,yn.classList.remove("paneled"),ht=0,ei("#strip a").forEach($=>$.removeAttribute("aria-current")),H||k(y(),1500),history.replaceState(null,"",location.pathname))}function V(H){let $=(_g-H.z/110750).toFixed(5),_t=(vg+H.x/101800).toFixed(5),zt=document.createElement("section");zt.className="where";let Et=t.poi.map(B=>[Math.hypot(B[0]-H.x,B[1]-H.z),B]).filter(B=>B[0]>14&&B[0]<320&&/school|health|faith|bank|food|bus|hall/.test(B[1][2])).sort((B,W)=>B[0]-W[0]),bt=[],b={};for(let[B,W]of Et)if(b[W[2]]=(b[W[2]]||0)+1,!(b[W[2]]>2)&&(bt.push([B,W]),bt.length>6))break;let N=cn.filter(B=>B!==H).map(B=>[Math.hypot(B.x-H.x,B.z-H.z),B]).sort((B,W)=>B[0]-W[0]).slice(0,3);return zt.innerHTML=`<h3>${Ft("\u0995\u09CB\u09A5\u09BE\u09AF\u09BC","Where it is")}</h3><p>${We($)}, ${We(_t)}</p><button type="button" class="osm">${Ft("\u0993\u09AA\u09C7\u09A8\u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u099F\u09AE\u09CD\u09AF\u09BE\u09AA\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Show on OpenStreetMap")}</button><h3>${Ft("\u09B9\u09BE\u0981\u099F\u09BE \u09A6\u09C2\u09B0\u09A4\u09CD\u09AC\u09C7","Within a short walk")}</h3><ul class="near">${N.map(([B,W])=>`<li><button type="button" data-go="${W.id}">${Ft(...W.t)}</button><span>${We(Math.round(B/5)*5)} ${Ft("\u09AE\u09BF","m")}</span></li>`).join("")}${bt.map(([B,W])=>`<li><span>${lt(Ft(W[4]||W[3],W[3]))}</span><span>${We(Math.round(B/5)*5)} ${Ft("\u09AE\u09BF","m")}</span></li>`).join("")}</ul>`,zt.querySelectorAll("[data-go]").forEach(B=>B.onclick=()=>dt(B.dataset.go)),zt.querySelector(".osm").onclick=B=>{let G=document.createElement("iframe");G.title="OpenStreetMap",G.loading="lazy",G.src=`https://www.openstreetmap.org/export/embed.html?bbox=${+_t-.0016*1.4}%2C${+$-.0016}%2C${+_t+.0016*1.4}%2C${+$+.0016}&layer=mapnik&marker=${$}%2C${_t}`,B.target.replaceWith(G)},zt}let lt=H=>H.replace(/[&<>"]/g,$=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[$]);re("#b-more").onclick=H=>{H.preventDefault(),re("#stories").scrollIntoView({behavior:ni?"auto":"smooth"})},re("#p-close").onclick=()=>w();let ot=H=>{let $=cn.findIndex(_t=>_t.id===ct);dt(cn[($+H+cn.length)%cn.length].id)};re("#p-next").onclick=()=>ot(1),re("#p-prev").onclick=()=>ot(-1),ei("#strip a[data-l]").forEach(H=>H.onclick=$=>{$.preventDefault(),dt(H.dataset.l)}),ei(".tomap").forEach(H=>{H.hidden=!1,H.onclick=()=>{scrollTo({top:0,behavior:ni?"auto":"smooth"}),dt(H.dataset.l)}});let yt=H=>{let $=s.position.clone().sub(m.target),_t=Math.max(m.minDistance,Math.min(m.maxDistance,$.length()*H));k({t:m.target.clone(),p:m.target.clone().add($.setLength(_t))},380)};re("#b-in").onclick=()=>yt(.6),re("#b-out").onclick=()=>yt(1.65);let St=()=>{Dt(null),ct?w():k(y(),1400)};re("#b-home").onclick=St,re("#b-day").onclick=()=>{L(!X),Qa("tool:town-night")};function Rt(H){if(fo=H,yn.dataset.l=H,Eh("town-lang",H),ei("#b-lang button").forEach($=>$.setAttribute("aria-pressed",$.dataset.v===H)),ei("[data-bn]").forEach($=>{$.textContent=H==="bn"?$.dataset.bn:$.dataset.en}),ei("[data-abn]").forEach($=>{let _t=H==="bn"?$.dataset.abn:$.dataset.aen;$.setAttribute("aria-label",_t),$.title=_t}),pt(),Gt(),nt(),le(),ct){let $=tt.scrollTop,_t=ct,zt=E,Et=cn.find(bt=>bt.id===_t);tt.lastChild.replaceWith(V(Et)),tt.scrollTop=$}}ei("#b-lang button").forEach(H=>H.onclick=()=>Rt(H.dataset.v));let Ct={};addEventListener("keydown",H=>{if(H.metaKey||H.ctrlKey||H.altKey||/input|textarea|select/i.test(H.target.tagName)||scrollY>_*.6)return;let $=H.key.toLowerCase();if(["w","a","s","d","q","e"].includes($))Ct[$]=1,xt&&At(!1),E&&!E.b.live&&(E=null,m.enabled=!0);else if($==="f"&&et)At(!xt);else if($==="n")et?oe():L(!X);else if($==="escape")et?Dt(null):ct&&w();else if($==="+"||$==="=")yt(.7);else if($==="-")yt(1.4);else return;yn.classList.add("used")}),addEventListener("keyup",H=>{Ct[H.key.toLowerCase()]=0}),addEventListener("blur",()=>{for(let H in Ct)Ct[H]=0}),m.addEventListener("start",()=>{Y=!1,xt&&E&&E.b.live&&(E=null,m.enabled=!0)}),Rt(fo),Qa("tool:mirpur-10");let gt=!0,D=!0,ft=performance.now(),mt=16,Pt=0,wt=0;new IntersectionObserver(H=>{D=H[0].isIntersecting,gt=D&&!document.hidden,ft=performance.now()},{threshold:.02}).observe(gs),document.addEventListener("visibilitychange",()=>{gt=D&&!document.hidden,ft=performance.now()}),me.uGrow.value=ni?1.2:0;let Ot=ni?1.2:0,ae=0,he=()=>{e.shadowMap.needsUpdate=!0};for(let H=0;H<40;H++)h.step(.1);let Jt=!1,ue=0,ge=new z(-70,0,-35),Yt=new z;function In(H){if(Ot<1.2&&(Ot=Math.min(1.2,Ot+H/2.1),me.uGrow.value=Ot,he()),Z+=(ht-Z)*(1-Math.exp(-H*(ni?60:4.2))),Math.abs(ht-Z)<.002&&(Z=ht),Z!==me.uFold.value&&(me.uFold.value=Z,he(),l.wireMat.opacity=.7*(1-Z)),I!==X&&(I+=(X-I)*(1-Math.exp(-H*3.2)),Math.abs(I-X)<.004&&(I=X)),me.uN.value=I,i.background.copy(r).lerp(a,I),l.roadText.color.setRGB(1+I*.9,1+I*1.1,1+I*1.2),me.uT.value+=H,h.step(Math.min(H,.05)),h.sync(I,Math.min(1,s.position.distanceTo(m.target)/1400)),E){E.k=Math.min(1,E.k+H*1e3/E.ms);let Et=it(E.k);if(E.b.live){let b=E.b.live,N=(b.y||0)+1.4;Yt.set(b.x,N,b.z).sub(E.b.t),E.b.t.add(Yt),E.b.p.add(Yt)}m.target.lerpVectors(E.a.t,E.b.t,Et),s.position.lerpVectors(E.a.p,E.b.p,Et);let bt=Math.sin(Math.PI*Et)*Math.min(120,E.a.t.distanceTo(E.b.t)*.16);if(s.position.y+=bt,s.lookAt(m.target),E.k>=1){let b=E.cb;E=null,m.enabled=!0,b&&b()}}else if(xt&&et){if(Yt.set(et.x,(et.y||0)+1.4,et.z).sub(m.target),Yt.length()>60)At(!0);else if(m.target.add(Yt),s.position.add(Yt),Y&&et.kind==="v"&&et.v>1){Yt.copy(s.position).sub(m.target);let Et=et.h+Math.PI+.42,bt=Math.atan2(-Yt.z,Yt.x),b=Et-bt;b=Math.atan2(Math.sin(b),Math.cos(b)),Yt.applyAxisAngle(s.up,b*(1-Math.exp(-H*.9))),s.position.copy(m.target).add(Yt)}}if(!E){let Et=(Ct.w?1:0)-(Ct.s?1:0),bt=(Ct.d?1:0)-(Ct.a?1:0),b=(Ct.q?1:0)-(Ct.e?1:0);if(Et||bt){let G=m.target.clone().sub(s.position).setY(0).normalize(),vt=s.position.distanceTo(m.target)*H*.75;Yt.set(G.x*Et-G.z*bt,0,G.z*Et+G.x*bt).multiplyScalar(vt),m.target.add(Yt),s.position.add(Yt)}b&&(Yt.copy(s.position).sub(m.target).applyAxisAngle(s.up,b*H*1.2),s.position.copy(m.target).add(Yt));let N=Math.max(-660,Math.min(520,m.target.x)),B=Math.max(-590,Math.min(520,m.target.z)),W=Math.max(0,Math.min(30,m.target.y));Yt.set(N,W,B).sub(m.target),Yt.lengthSq()>0&&(m.target.add(Yt),s.position.add(Yt)),m.update()}let $=s.position.distanceTo(m.target);s.near=Math.max(.5,Math.min(24,$*.04)),s.far=$+2600;let _t=uo&&et?_*.17:0;if(S+=(_t-S)*(1-Math.exp(-H*5)),Math.abs(S)>.5?s.setViewOffset(x,_,0,S,x,_):(s.clearViewOffset(),s.updateProjectionMatrix()),et&&xt){s.updateMatrixWorld(),J.set(et.x,(et.y||0)+1.2,et.z).applyMatrix4(s.matrixWorldInverse);let Et=et.kind==="t"?0:et.kind==="v"?et.L*.5+3.5:3.6;me.uCut.value.set(J.x,J.y,J.z,me.uCut.value.w+(Et-me.uCut.value.w)*(1-Math.exp(-H*4)))}else me.uCut.value.w*=Math.exp(-H*6);{let Et=$<330&&Ot>=1.2,bt=m.target,b=Et?Math.max(75,Math.min(230,$*1.7)):0;(Et?!Jt||Math.hypot(bt.x-ge.x,bt.z-ge.z)>b*.22||b>ue*1.3||b<ue*.6:Jt)&&(ue=b,Jt=Et,ge.set(Et?bt.x:-70,0,Et?bt.z:-35),c.left=Et?-b:-760,c.right=Et?b:760,c.top=Et?b:620,c.bottom=Et?-b:-620,c.updateProjectionMatrix(),o.target.position.copy(ge),o.position.set(ge.x-350,620,ge.z+415),o.target.updateMatrixWorld(),o.updateMatrixWorld(),o.shadow.normalBias=Et?b*.0016:.9,he())}l.tanks.visible=$<1100,l.wires.visible=Z<.6&&$<460,l.polesM.visible=$<760,l.lampsM.visible=$<1e3,h.plm.visible=$<420;for(let Et in h.pm)h.pm[Et].visible=$<900;h.dm.visible=$<700;{let Et=me.uCut.value.w>.02,bt=Et?l.bcut:l.bmat;for(let b of l.blocks)b.userData.d=b.userData.c.distanceToSquared(s.position),b.material!==bt&&(b.material=bt);l.blocks.slice().sort((b,N)=>b.userData.d-N.userData.d).forEach((b,N)=>{b.renderOrder=-7+N*.01})}f.render(i,s,$),yn.classList.toggle("zoomed",$<700);let zt=$<760;for(let Et of at){J.copy(Et.v).project(s);let bt=(J.x*.5+.5)*x,b=(-J.y*.5+.5)*_,N=J.z<1&&bt>-40&&bt<x+40&&b>0&&b<_&&!xt&&!ct;Et.b.style.visibility=N?"":"hidden",N&&(Et.b.style.transform=`translate(${bt.toFixed(1)}px,${b.toFixed(1)}px)`,Et.b.classList.toggle("nm",zt&&!uo))}et&&performance.now()-K>400&&(K=performance.now(),le())}function ii(H){if(requestAnimationFrame(ii),!gt||window.__hold)return;let $=Math.min(.1,(H-ft)/1e3);if(ft=H,In($),mt+=($*1e3-mt)*.05,Pt+=$,Pt>1.6&&(Pt=0,Ot>=1.2&&!E)){let _t=Math.min(1,u);mt>25?(f.samples?f.aa(0):p>_t+.01?(p=Math.max(_t,p*.86),A()):mt>40&&p>.72&&(p=Math.max(.72,p*.88),A()),wt=-4):mt<13&&p<u&&wt++>3&&(wt=0,p=Math.min(u,p*1.12),A())}}window.__town={T:l,sim:h,comp:f,scene:i,frame:In,cam:s,ctl:m,go:k,openL:dt,closeL:w,select:Dt,setNight:L,setLang:Rt,pose:M,renderer:e,resize:A,U:me,setPR:H=>{p=u=H,A()},end:()=>{E&&(E.k=.9999),S=uo&&et?_*.17:0,me.uCut.value.w=et&&xt?6:0,Z=ht,I=X,Ot=1.19}},In(.001),po.classList.add("gone"),setTimeout(()=>po.remove(),900),yn.classList.add("ready"),ft=performance.now(),requestAnimationFrame(ii);let xs=location.hash.slice(1);cn.some(H=>H.id===xs)&&setTimeout(()=>dt(xs,!1),ni?0:2300)}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
