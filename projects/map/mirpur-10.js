(()=>{var ri={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},yi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qu=0,ah=1,Yu=2;var va=1,$u=2,Pi=3,mi=0,mn=1,zn=2;var $i=0,or=1,ch=2,lh=3,hh=4,yr=5,Li=100,Zu=101,ju=102,fh=103,uh=104,br=200,Ts=201,Ku=202,Ju=203,Ki=204,Ji=205,Qu=206,td=207,ed=208,nd=209,id=210,sd=211,rd=212,od=213,ad=214,cd=0,ld=1,hd=2,Jo=3,fd=4,ud=5,dd=6,pd=7,Bf=0,md=1,gd=2,Zi=0,xd=1,yd=2,bd=3,vd=4,_d=5,Md=6;var Hf=300,lr=301,hr=302,Fc=303,Bc=304,_a=306,Hc=1e3,ti=1001,Vc=1002,vn=1003,dh=1004;var rc=1005;var _n=1006,wd=1007;var Yr=1008;var ji=1009,Sd=1010,Ed=1011,Ml=1012,Vf=1013,pi=1014,Yi=1015,_s=1016,Gf=1017,Wf=1018,ys=1020,Td=1021,ei=1023,Ad=1024,Rd=1025,bs=1026,fr=1027,Cd=1028,Xf=1029,Pd=1030,qf=1031,Yf=1033,oc=33776,ac=33777,cc=33778,lc=33779,ph=35840,mh=35841,gh=35842,xh=35843,$f=36196,yh=37492,bh=37496,vh=37808,_h=37809,Mh=37810,wh=37811,Sh=37812,Eh=37813,Th=37814,Ah=37815,Rh=37816,Ch=37817,Ph=37818,Lh=37819,Ih=37820,Dh=37821,hc=36492,Nh=36494,Uh=36495,Ld=36283,zh=36284,Oh=36285,kh=36286;var Qo=2300,ta=2301,fc=2302,Fh=2400,Bh=2401,Hh=2402;var Zf=3e3,vs=3001,Id=3200,wl=3201,jf=0,Dd=1,Gn="",on="srgb",ni="srgb-linear",Sl="display-p3",Ma="display-p3-linear",ea="linear",ze="srgb",na="rec709",ia="p3";var Fs=7680;var Vh=519,Nd=512,Ud=513,zd=514,Kf=515,Od=516,kd=517,Fd=518,Bd=519,Gh=35044,Yn=35048;var Wh="300 es",Gc=1035,Ii=2e3,sa=2001,gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xh=1234567,Gr=Math.PI/180,$r=180/Math.PI;function vr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function sn(i,t,e){return Math.max(t,Math.min(e,i))}function El(i,t){return(i%t+t)%t}function Hd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Vd(i,t,e){return i!==t?(e-i)/(t-i):0}function Wr(i,t,e){return(1-e)*i+e*t}function Gd(i,t,e,n){return Wr(i,t,1-Math.exp(-e*n))}function Wd(i,t=1){return t-Math.abs(El(i,t*2)-t)}function Xd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function qd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Yd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function $d(i,t){return i+Math.random()*(t-i)}function Zd(i){return i*(.5-Math.random())}function jd(i){i!==void 0&&(Xh=i);let t=Xh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Kd(i){return i*Gr}function Jd(i){return i*$r}function Wc(i){return(i&i-1)===0&&i!==0}function Qd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ra(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function tp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),p=r((n-t)/2),b=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*b,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*b,a*c);break;case"ZYZ":i.set(l*b,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function nr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Jf={DEG2RAD:Gr,RAD2DEG:$r,generateUUID:vr,clamp:sn,euclideanModulo:El,mapLinear:Hd,inverseLerp:Vd,lerp:Wr,damp:Gd,pingpong:Wd,smoothstep:Xd,smootherstep:qd,randInt:Yd,randFloat:$d,randFloatSpread:Zd,seededRandom:jd,degToRad:Kd,radToDeg:Jd,isPowerOfTwo:Wc,ceilPowerOfTwo:Qd,floorPowerOfTwo:ra,setQuaternionFromProperEuler:tp,normalize:yn,denormalize:nr},Kt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pe=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],b=n[8],m=s[0],g=s[3],d=s[6],v=s[1],x=s[4],y=s[7],_=s[2],M=s[5],T=s[8];return r[0]=o*m+a*v+l*_,r[3]=o*g+a*x+l*M,r[6]=o*d+a*y+l*T,r[1]=c*m+h*v+f*_,r[4]=c*g+h*x+f*M,r[7]=c*d+h*y+f*T,r[2]=u*m+p*v+b*_,r[5]=u*g+p*x+b*M,r[8]=u*d+p*y+b*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,b=e*f+n*u+s*p;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/b;return t[0]=f*m,t[1]=(s*c-h*n)*m,t[2]=(a*n-s*o)*m,t[3]=u*m,t[4]=(h*e-s*l)*m,t[5]=(s*r-a*e)*m,t[6]=p*m,t[7]=(n*l-c*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(uc.makeScale(t,e)),this}rotate(t){return this.premultiply(uc.makeRotation(-t)),this}translate(t,e){return this.premultiply(uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uc=new pe;function Qf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ep(){let i=oa("canvas");return i.style.display="block",i}var qh={};function Xr(i){i in qh||(qh[i]=!0,console.warn(i))}var Yh=new pe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),$h=new pe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),To={[ni]:{transfer:ea,primaries:na,toReference:i=>i,fromReference:i=>i},[on]:{transfer:ze,primaries:na,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Ma]:{transfer:ea,primaries:ia,toReference:i=>i.applyMatrix3($h),fromReference:i=>i.applyMatrix3(Yh)},[Sl]:{transfer:ze,primaries:ia,toReference:i=>i.convertSRGBToLinear().applyMatrix3($h),fromReference:i=>i.applyMatrix3(Yh).convertLinearToSRGB()}},np=new Set([ni,Ma]),we={enabled:!0,_workingColorSpace:ni,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!np.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=To[t].toReference,s=To[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return To[i].primaries},getTransfer:function(i){return i===Gn?ea:To[i].transfer}};function ar(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bs,aa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Bs===void 0&&(Bs=oa("canvas")),Bs.width=t.width,Bs.height=t.height;let n=Bs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Bs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ar(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ar(e[n]/255)*255):e[n]=ar(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ip=0,ca=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=vr(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pc(s[o].image)):r.push(pc(s[o]))}else r=pc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?aa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sp=0,Wn=class i extends gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ti,s=ti,r=_n,o=Yr,a=ei,l=ji,c=i.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=vr(),this.name="",this.source=new ca(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Xr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===vs?on:Gn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hc:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case Vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hc:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case Vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Xr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===on?vs:Zf}set encoding(t){Xr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===vs?on:Gn}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Hf;Wn.DEFAULT_ANISOTROPY=1;var Ze=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],b=l[9],m=l[2],g=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-m)<.01&&Math.abs(b-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+m)<.1&&Math.abs(b+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,y=(p+1)/2,_=(d+1)/2,M=(h+u)/4,T=(f+m)/4,F=(b+g)/4;return x>y&&x>_?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=M/n,r=T/n):y>_?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=F/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=T/r,s=F/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-b)*(g-b)+(f-m)*(f-m)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-b)/v,this.y=(f-m)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xc=class extends gi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Xr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===vs?on:Gn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Wn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ca(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Xc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},la=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qc=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],b=r[o+2],m=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=b,t[e+3]=m;return}if(f!==m||l!==u||c!==p||h!==b){let g=1-a,d=l*u+c*p+h*b+f*m,v=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){let _=Math.sqrt(x),M=Math.atan2(_,d*v);g=Math.sin(g*M)/_,a=Math.sin(a*M)/_}let y=a*v;if(l=l*g+u*y,c=c*g+p*y,h=h*g+b*y,f=f*g+m*y,g===1-a){let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],b=r[o+3];return t[e]=a*b+h*f+l*p-c*u,t[e+1]=l*b+h*u+c*f-a*p,t[e+2]=c*b+h*p+a*u-l*f,t[e+3]=h*b-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),p=l(s/2),b=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*b,this._y=c*p*f-u*h*b,this._z=c*h*b+u*p*f,this._w=c*h*f-u*p*b;break;case"YXZ":this._x=u*h*f+c*p*b,this._y=c*p*f-u*h*b,this._z=c*h*b-u*p*f,this._w=c*h*f+u*p*b;break;case"ZXY":this._x=u*h*f-c*p*b,this._y=c*p*f+u*h*b,this._z=c*h*b+u*p*f,this._w=c*h*f-u*p*b;break;case"ZYX":this._x=u*h*f-c*p*b,this._y=c*p*f+u*h*b,this._z=c*h*b-u*p*f,this._w=c*h*f+u*p*b;break;case"YZX":this._x=u*h*f+c*p*b,this._y=c*p*f+u*h*b,this._z=c*h*b-u*p*f,this._w=c*h*f-u*p*b;break;case"XZY":this._x=u*h*f-c*p*b,this._y=c*p*f-u*h*b,this._z=c*h*b+u*p*f,this._w=c*h*f+u*p*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(sn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mc.copy(this).projectOnVector(t),this.sub(mc)}reflect(t){return this.sub(mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mc=new W,Zh=new an,Xn=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(t.matrixWorld),this.union(Ao)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Or),Ro.subVectors(this.max,Or),Hs.subVectors(t.a,Or),Vs.subVectors(t.b,Or),Gs.subVectors(t.c,Or),Vi.subVectors(Vs,Hs),Gi.subVectors(Gs,Vs),us.subVectors(Hs,Gs);let e=[0,-Vi.z,Vi.y,0,-Gi.z,Gi.y,0,-us.z,us.y,Vi.z,0,-Vi.x,Gi.z,0,-Gi.x,us.z,0,-us.x,-Vi.y,Vi.x,0,-Gi.y,Gi.x,0,-us.y,us.x,0];return!gc(e,Hs,Vs,Gs,Ro)||(e=[1,0,0,0,1,0,0,0,1],!gc(e,Hs,Vs,Gs,Ro))?!1:(Co.crossVectors(Vi,Gi),e=[Co.x,Co.y,Co.z],gc(e,Hs,Vs,Gs,Ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ei=[new W,new W,new W,new W,new W,new W,new W,new W],Kn=new W,Ao=new Xn,Hs=new W,Vs=new W,Gs=new W,Vi=new W,Gi=new W,us=new W,Or=new W,Ro=new W,Co=new W,ds=new W;function gc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ds.fromArray(i,r);let a=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=t.dot(ds),c=e.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var rp=new Xn,kr=new W,xc=new W,ii=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):rp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(xc)),this.expandByPoint(kr.copy(t.center).sub(xc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ti=new W,yc=new W,Po=new W,Wi=new W,bc=new W,Lo=new W,vc=new W,Ms=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yc.copy(t).add(e).multiplyScalar(.5),Po.copy(e).sub(t).normalize(),Wi.copy(this.origin).sub(yc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Po),a=Wi.dot(this.direction),l=-Wi.dot(Po),c=Wi.lengthSq(),h=Math.abs(1-o*o),f,u,p,b;if(h>0)if(f=o*l-a,u=o*a-l,b=r*h,f>=0)if(u>=-b)if(u<=b){let m=1/h;f*=m,u*=m,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-b?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=b?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(yc).addScaledVector(Po,u),p}intersectSphere(t,e){Ti.subVectors(t.center,this.origin);let n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,n,s,r){bc.subVectors(e,t),Lo.subVectors(n,t),vc.crossVectors(bc,Lo);let o=this.direction.dot(vc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,t);let l=a*this.direction.dot(Lo.crossVectors(Wi,Lo));if(l<0)return null;let c=a*this.direction.dot(bc.cross(Wi));if(c<0||l+c>o)return null;let h=-a*Wi.dot(vc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,u,p,b,m,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,p,b,m,g)}set(t,e,n,s,r,o,a,l,c,h,f,u,p,b,m,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=b,d[11]=m,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ws.setFromMatrixColumn(t,0).length(),r=1/Ws.setFromMatrixColumn(t,1).length(),o=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,b=a*h,m=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+b*c,e[5]=u-m*c,e[9]=-a*l,e[2]=m-u*c,e[6]=b+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,b=c*h,m=c*f;e[0]=u+m*a,e[4]=b*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-b,e[6]=m+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,b=c*h,m=c*f;e[0]=u-m*a,e[4]=-o*f,e[8]=b+p*a,e[1]=p+b*a,e[5]=o*h,e[9]=m-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,b=a*h,m=a*f;e[0]=l*h,e[4]=b*c-p,e[8]=u*c+m,e[1]=l*f,e[5]=m*c+u,e[9]=p*c-b,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,b=a*l,m=a*c;e[0]=l*h,e[4]=m-u*f,e[8]=b*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+b,e[10]=u-m*f}else if(t.order==="XZY"){let u=o*l,p=o*c,b=a*l,m=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+m,e[5]=o*h,e[9]=p*f-b,e[2]=b*f-p,e[6]=a*h,e[10]=m*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(op,t,ap)}lookAt(t,e,n){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Xi.crossVectors(n,Dn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Xi.crossVectors(n,Dn)),Xi.normalize(),Io.crossVectors(Dn,Xi),s[0]=Xi.x,s[4]=Io.x,s[8]=Dn.x,s[1]=Xi.y,s[5]=Io.y,s[9]=Dn.y,s[2]=Xi.z,s[6]=Io.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],b=n[2],m=n[6],g=n[10],d=n[14],v=n[3],x=n[7],y=n[11],_=n[15],M=s[0],T=s[4],F=s[8],w=s[12],A=s[1],U=s[5],H=s[9],R=s[13],k=s[2],B=s[6],z=s[10],Y=s[14],q=s[3],J=s[7],ht=s[11],bt=s[15];return r[0]=o*M+a*A+l*k+c*q,r[4]=o*T+a*U+l*B+c*J,r[8]=o*F+a*H+l*z+c*ht,r[12]=o*w+a*R+l*Y+c*bt,r[1]=h*M+f*A+u*k+p*q,r[5]=h*T+f*U+u*B+p*J,r[9]=h*F+f*H+u*z+p*ht,r[13]=h*w+f*R+u*Y+p*bt,r[2]=b*M+m*A+g*k+d*q,r[6]=b*T+m*U+g*B+d*J,r[10]=b*F+m*H+g*z+d*ht,r[14]=b*w+m*R+g*Y+d*bt,r[3]=v*M+x*A+y*k+_*q,r[7]=v*T+x*U+y*B+_*J,r[11]=v*F+x*H+y*z+_*ht,r[15]=v*w+x*R+y*Y+_*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],b=t[3],m=t[7],g=t[11],d=t[15];return b*(+r*l*f-s*c*f-r*a*u+n*c*u+s*a*p-n*l*p)+m*(+e*l*p-e*c*u+r*o*u-s*o*p+s*c*h-r*l*h)+g*(+e*c*f-e*a*p-r*o*f+n*o*p+r*a*h-n*c*h)+d*(-s*a*h-e*l*f+e*a*u+s*o*f-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],b=t[12],m=t[13],g=t[14],d=t[15],v=f*g*c-m*u*c+m*l*p-a*g*p-f*l*d+a*u*d,x=b*u*c-h*g*c-b*l*p+o*g*p+h*l*d-o*u*d,y=h*m*c-b*f*c+b*a*p-o*m*p-h*a*d+o*f*d,_=b*f*l-h*m*l-b*a*u+o*m*u+h*a*g-o*f*g,M=e*v+n*x+s*y+r*_;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return t[0]=v*T,t[1]=(m*u*r-f*g*r-m*s*p+n*g*p+f*s*d-n*u*d)*T,t[2]=(a*g*r-m*l*r+m*s*c-n*g*c-a*s*d+n*l*d)*T,t[3]=(f*l*r-a*u*r-f*s*c+n*u*c+a*s*p-n*l*p)*T,t[4]=x*T,t[5]=(h*g*r-b*u*r+b*s*p-e*g*p-h*s*d+e*u*d)*T,t[6]=(b*l*r-o*g*r-b*s*c+e*g*c+o*s*d-e*l*d)*T,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*p+e*l*p)*T,t[8]=y*T,t[9]=(b*f*r-h*m*r-b*n*p+e*m*p+h*n*d-e*f*d)*T,t[10]=(o*m*r-b*a*r+b*n*c-e*m*c-o*n*d+e*a*d)*T,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*p-e*a*p)*T,t[12]=_*T,t[13]=(h*m*s-b*f*s+b*n*u-e*m*u-h*n*g+e*f*g)*T,t[14]=(b*a*s-o*m*s-b*n*l+e*m*l+o*n*g-e*a*g)*T,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*u+e*a*u)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,b=r*f,m=o*h,g=o*f,d=a*f,v=l*c,x=l*h,y=l*f,_=n.x,M=n.y,T=n.z;return s[0]=(1-(m+d))*_,s[1]=(p+y)*_,s[2]=(b-x)*_,s[3]=0,s[4]=(p-y)*M,s[5]=(1-(u+d))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(b+x)*T,s[9]=(g-v)*T,s[10]=(1-(u+m))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ws.set(s[0],s[1],s[2]).length(),o=Ws.set(s[4],s[5],s[6]).length(),a=Ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Jn.copy(this);let c=1/r,h=1/o,f=1/a;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=f,Jn.elements[9]*=f,Jn.elements[10]*=f,e.setFromRotationMatrix(Jn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ii){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),p,b;if(a===Ii)p=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===sa)p=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ii){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*c,p=(n+s)*h,b,m;if(a===Ii)b=(o+r)*f,m=-2*f;else if(a===sa)b=r*f,m=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=m,l[14]=-b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ws=new W,Jn=new be,op=new W(0,0,0),ap=new W(1,1,1),Xi=new W,Io=new W,Dn=new W,jh=new be,Kh=new an,Qi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(sn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-sn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kh.setFromEuler(this),this.setFromQuaternion(Kh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qi.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cp=0,Jh=new W,Xs=new an,Ai=new be,Do=new W,Fr=new W,lp=new W,hp=new an,Qh=new W(1,0,0),tf=new W(0,1,0),ef=new W(0,0,1),fp={type:"added"},up={type:"removed"},Sn=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Qi,n=new an,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new pe}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis(Qh,t)}rotateY(t){return this.rotateOnAxis(tf,t)}rotateZ(t){return this.rotateOnAxis(ef,t)}translateOnAxis(t,e){return Jh.copy(t).applyQuaternion(this.quaternion),this.position.add(Jh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qh,t)}translateY(t){return this.translateOnAxis(tf,t)}translateZ(t){return this.translateOnAxis(ef,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Do.copy(t):Do.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Fr,Do,this.up):Ai.lookAt(Do,Fr,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(Ai),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(fp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(up)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,hp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),b=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),b.length>0&&(n.nodes=b)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Sn.DEFAULT_UP=new W(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new W,Ri=new W,_c=new W,Ci=new W,qs=new W,Ys=new W,nf=new W,Mc=new W,wc=new W,Sc=new W,No=!1,ir=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Qn.subVectors(s,e),Ri.subVectors(n,e),_c.subVectors(t,e);let o=Qn.dot(Qn),a=Qn.dot(Ri),l=Qn.dot(_c),c=Ri.dot(Ri),h=Ri.dot(_c),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,b=(o*h-a*l)*u;return r.set(1-p-b,b,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getUV(t,e,n,s,r,o,a,l){return No===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),No=!0),this.getInterpolation(t,e,n,s,r,o,a,l)}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(o,Ci.y),l.addScaledVector(a,Ci.z),l)}static isFrontFacing(t,e,n,s){return Qn.subVectors(n,e),Ri.subVectors(t,e),Qn.cross(Ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),Qn.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return No===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),No=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,n),Ys.subVectors(r,n),Mc.subVectors(t,n);let l=qs.dot(Mc),c=Ys.dot(Mc);if(l<=0&&c<=0)return e.copy(n);wc.subVectors(t,s);let h=qs.dot(wc),f=Ys.dot(wc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(qs,o);Sc.subVectors(t,r);let p=qs.dot(Sc),b=Ys.dot(Sc);if(b>=0&&p<=b)return e.copy(r);let m=p*c-l*b;if(m<=0&&c>=0&&b<=0)return a=c/(c-b),e.copy(n).addScaledVector(Ys,a);let g=h*b-p*f;if(g<=0&&f-h>=0&&p-b>=0)return nf.subVectors(r,s),a=(f-h)/(f-h+(p-b)),e.copy(s).addScaledVector(nf,a);let d=1/(g+m+u);return o=m*d,a=u*d,e.copy(n).addScaledVector(qs,o).addScaledVector(Ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function Ec(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=El(t,1),e=sn(e,0,1),n=sn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ec(o,r,t+1/3),this.g=Ec(o,r,t),this.b=Ec(o,r,t-1/3)}return we.toWorkingColorSpace(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=tu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}copyLinearToSRGB(t){return this.r=dc(t.r),this.g=dc(t.g),this.b=dc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return we.fromWorkingColorSpace(pn.copy(this),t),Math.round(sn(pn.r*255,0,255))*65536+Math.round(sn(pn.g*255,0,255))*256+Math.round(sn(pn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.fromWorkingColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.fromWorkingColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=on){we.fromWorkingColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(Uo);let n=Wr(qi.h,Uo.h,e),s=Wr(qi.s,Uo.s,e),r=Wr(qi.l,Uo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new jt;jt.NAMES=tu;var dp=0,ts=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=or,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ki,this.blendDst=Ji,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==or&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ki&&(n.blendSrc=this.blendSrc),this.blendDst!==Ji&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Jo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},es=class extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Bf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Je=new W,zo=new Kt,Oe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zo.fromBufferAttribute(this,e),zo.applyMatrix3(t),this.setXY(e,zo.x,zo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=nr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=yn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=nr(e,this.array)),e}setX(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=nr(e,this.array)),e}setY(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=nr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=nr(e,this.array)),e}setW(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),s=yn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),s=yn(s,this.array),r=yn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Gh&&(t.usage=this.usage),t}};var ha=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fa=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ve=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}};var pp=0,Vn=new be,Tc=new Sn,$s=new W,Nn=new Xn,Br=new Xn,nn=new W,rn=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qf(t)?fa:ha)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return Tc.lookAt(t),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ve(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Nn.min,Br.min),Nn.expandByPoint(nn),nn.addVectors(Nn.max,Br.max),Nn.expandByPoint(nn)):(Nn.expandByPoint(Br.min),Nn.expandByPoint(Br.max))}Nn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(nn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)nn.fromBufferAttribute(a,c),l&&($s.fromBufferAttribute(t,c),nn.add($s)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oe(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let A=0;A<a;A++)c[A]=new W,h[A]=new W;let f=new W,u=new W,p=new W,b=new Kt,m=new Kt,g=new Kt,d=new W,v=new W;function x(A,U,H){f.fromArray(s,A*3),u.fromArray(s,U*3),p.fromArray(s,H*3),b.fromArray(o,A*2),m.fromArray(o,U*2),g.fromArray(o,H*2),u.sub(f),p.sub(f),m.sub(b),g.sub(b);let R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(d.copy(u).multiplyScalar(g.y).addScaledVector(p,-m.y).multiplyScalar(R),v.copy(p).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(R),c[A].add(d),c[U].add(d),c[H].add(d),h[A].add(v),h[U].add(v),h[H].add(v))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let A=0,U=y.length;A<U;++A){let H=y[A],R=H.start,k=H.count;for(let B=R,z=R+k;B<z;B+=3)x(n[B+0],n[B+1],n[B+2])}let _=new W,M=new W,T=new W,F=new W;function w(A){T.fromArray(r,A*3),F.copy(T);let U=c[A];_.copy(U),_.sub(T.multiplyScalar(T.dot(U))).normalize(),M.crossVectors(F,U);let R=M.dot(h[A])<0?-1:1;l[A*4]=_.x,l[A*4+1]=_.y,l[A*4+2]=_.z,l[A*4+3]=R}for(let A=0,U=y.length;A<U;++A){let H=y[A],R=H.start,k=H.count;for(let B=R,z=R+k;B<z;B+=3)w(n[B+0]),w(n[B+1]),w(n[B+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,f=new W;if(t)for(let u=0,p=t.count;u<p;u+=3){let b=t.getX(u+0),m=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,b),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(b,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,b=0;for(let m=0,g=l.length;m<g;m++){a.isInterleavedBufferAttribute?p=l[m]*a.data.stride+a.offset:p=l[m]*h;for(let d=0;d<h;d++)u[b++]=c[p++]}return new Oe(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sf=new be,ps=new Ms,Oo=new ii,rf=new W,Zs=new W,js=new W,Ks=new W,Ac=new W,ko=new W,Fo=new Kt,Bo=new Kt,Ho=new Kt,of=new W,af=new W,cf=new W,Vo=new W,Go=new W,xe=class extends Sn{constructor(t=new rn,e=new es){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Ac.fromBufferAttribute(f,t),o?ko.addScaledVector(Ac,h):ko.addScaledVector(Ac.sub(e),h))}e.add(ko)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(Oo.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Oo,rf)===null||ps.origin.distanceToSquared(rf)>(t.far-t.near)**2))&&(sf.copy(r).invert(),ps.copy(t.ray).applyMatrix4(sf),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let b=0,m=u.length;b<m;b++){let g=u[b],d=o[g.materialIndex],v=Math.max(g.start,p.start),x=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let y=v,_=x;y<_;y+=3){let M=a.getX(y),T=a.getX(y+1),F=a.getX(y+2);s=Wo(this,d,t,n,c,h,f,M,T,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let b=Math.max(0,p.start),m=Math.min(a.count,p.start+p.count);for(let g=b,d=m;g<d;g+=3){let v=a.getX(g),x=a.getX(g+1),y=a.getX(g+2);s=Wo(this,o,t,n,c,h,f,v,x,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let b=0,m=u.length;b<m;b++){let g=u[b],d=o[g.materialIndex],v=Math.max(g.start,p.start),x=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=v,_=x;y<_;y+=3){let M=y,T=y+1,F=y+2;s=Wo(this,d,t,n,c,h,f,M,T,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let b=Math.max(0,p.start),m=Math.min(l.count,p.start+p.count);for(let g=b,d=m;g<d;g+=3){let v=g,x=g+1,y=g+2;s=Wo(this,o,t,n,c,h,f,v,x,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function mp(i,t,e,n,s,r,o,a){let l;if(t.side===mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===mi,a),l===null)return null;Go.copy(a),Go.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Go);return c<e.near||c>e.far?null:{distance:c,point:Go.clone(),object:i}}function Wo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Zs),i.getVertexPosition(l,js),i.getVertexPosition(c,Ks);let h=mp(i,t,e,n,Zs,js,Ks,Vo);if(h){s&&(Fo.fromBufferAttribute(s,a),Bo.fromBufferAttribute(s,l),Ho.fromBufferAttribute(s,c),h.uv=ir.getInterpolation(Vo,Zs,js,Ks,Fo,Bo,Ho,new Kt)),r&&(Fo.fromBufferAttribute(r,a),Bo.fromBufferAttribute(r,l),Ho.fromBufferAttribute(r,c),h.uv1=ir.getInterpolation(Vo,Zs,js,Ks,Fo,Bo,Ho,new Kt),h.uv2=h.uv1),o&&(of.fromBufferAttribute(o,a),af.fromBufferAttribute(o,l),cf.fromBufferAttribute(o,c),h.normal=ir.getInterpolation(Vo,Zs,js,Ks,of,af,cf,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new W,materialIndex:0};ir.getNormal(Zs,js,Ks,f.normal),h.face=f}return h}var jr=class i extends rn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;b("z","y","x",-1,-1,n,e,t,o,r,0),b("z","y","x",1,-1,n,e,-t,o,r,1),b("x","z","y",1,1,t,n,e,s,o,2),b("x","z","y",1,-1,t,n,-e,s,o,3),b("x","y","z",1,-1,t,e,n,s,r,4),b("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(f,2));function b(m,g,d,v,x,y,_,M,T,F,w){let A=y/T,U=_/F,H=y/2,R=_/2,k=M/2,B=T+1,z=F+1,Y=0,q=0,J=new W;for(let ht=0;ht<z;ht++){let bt=ht*U-R;for(let ut=0;ut<B;ut++){let nt=ut*A-H;J[m]=nt*v,J[g]=bt*x,J[d]=k,c.push(J.x,J.y,J.z),J[m]=0,J[g]=0,J[d]=M>0?1:-1,h.push(J.x,J.y,J.z),f.push(ut/T),f.push(1-ht/F),Y+=1}}for(let ht=0;ht<F;ht++)for(let bt=0;bt<T;bt++){let ut=u+bt+B*ht,nt=u+bt+B*(ht+1),_t=u+(bt+1)+B*(ht+1),kt=u+(bt+1)+B*ht;l.push(ut,nt,kt),l.push(nt,_t,kt),q+=6}a.addGroup(p,q,w),p+=q,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ur(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function bn(i){let t={};for(let e=0;e<i.length;e++){let n=ur(i[e]);for(let s in n)t[s]=n[s]}return t}function gp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function eu(i){return i.getRenderTarget()===null?i.outputColorSpace:we.workingColorSpace}var xp={clone:ur,merge:bn},yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yp,this.fragmentShader=bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ur(t.uniforms),this.uniformsGroups=gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},dr=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mn=class extends dr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(Gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Js=-90,Qs=1,Yc=class extends Sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Js,Qs,t,e);s.layers=this.layers,this.add(s);let r=new Mn(Js,Qs,t,e);r.layers=this.layers,this.add(r);let o=new Mn(Js,Qs,t,e);o.layers=this.layers,this.add(o);let a=new Mn(Js,Qs,t,e);a.layers=this.layers,this.add(a);let l=new Mn(Js,Qs,t,e);l.layers=this.layers,this.add(l);let c=new Mn(Js,Qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},ua=class extends Wn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:lr,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$c=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Xr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===vs?on:Gn),this.texture=new ua(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:_n}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jr(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:$i});r.uniforms.tEquirect.value=e;let o=new xe(s,r),a=e.minFilter;return e.minFilter===Yr&&(e.minFilter=_n),new Yc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Rc=new W,vp=new W,_p=new pe,Un=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Rc.subVectors(n,e).cross(vp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Rc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_p.getNormalMatrix(t),s=this.coplanarPoint(Rc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new ii,Xo=new W,Kr=class{constructor(t=new Un,e=new Un,n=new Un,s=new Un,r=new Un,o=new Un){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ii){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],p=s[8],b=s[9],m=s[10],g=s[11],d=s[12],v=s[13],x=s[14],y=s[15];if(n[0].setComponents(l-r,u-c,g-p,y-d).normalize(),n[1].setComponents(l+r,u+c,g+p,y+d).normalize(),n[2].setComponents(l+o,u+h,g+b,y+v).normalize(),n[3].setComponents(l-o,u-h,g-b,y-v).normalize(),n[4].setComponents(l-a,u-f,g-m,y-x).normalize(),e===Ii)n[5].setComponents(l+a,u+f,g+m,y+x).normalize();else if(e===sa)n[5].setComponents(a,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){return ms.center.set(0,0,0),ms.radius=.7071067811865476,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xo.x=s.normal.x>0?t.max.x:t.min.x,Xo.y=s.normal.y>0?t.max.y:t.min.y,Xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function nu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Mp(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let f=c.array,u=c.usage,p=f.byteLength,b=i.createBuffer();i.bindBuffer(h,b),i.bufferData(h,f,u),c.onUploadCallback();let m;if(f instanceof Float32Array)m=i.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)m=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else m=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=i.SHORT;else if(f instanceof Uint32Array)m=i.UNSIGNED_INT;else if(f instanceof Int32Array)m=i.INT;else if(f instanceof Int8Array)m=i.BYTE;else if(f instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:b,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,f){let u=h.array,p=h._updateRange,b=h.updateRanges;if(i.bindBuffer(f,c),p.count===-1&&b.length===0&&i.bufferSubData(f,0,u),b.length!==0){for(let m=0,g=b.length;m<g;m++){let d=b[m];e?i.bufferSubData(f,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count):i.bufferSubData(f,d.start*u.BYTES_PER_ELEMENT,u.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}p.count!==-1&&(e?i.bufferSubData(f,p.offset*u.BYTES_PER_ELEMENT,u,p.offset,p.count):i.bufferSubData(f,p.offset*u.BYTES_PER_ELEMENT,u.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let u=n.get(c);(!u||u.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let f=n.get(c);if(f===void 0)n.set(c,s(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,c,h),f.version=c.version}}return{get:o,remove:a,update:l}}var qn=class i extends rn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,p=[],b=[],m=[],g=[];for(let d=0;d<h;d++){let v=d*u-o;for(let x=0;x<c;x++){let y=x*f-r;b.push(y,-v,0),m.push(0,0,1),g.push(x/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){let x=v+c*d,y=v+c*(d+1),_=v+1+c*(d+1),M=v+1+c*d;p.push(x,y,M),p.push(y,_,M)}this.setIndex(p),this.setAttribute("position",new Ve(b,3)),this.setAttribute("normal",new Ve(m,3)),this.setAttribute("uv",new Ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sp=`#ifdef USE_ALPHAHASH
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
#endif`,Ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ap=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cp=`#ifdef USE_AOMAP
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
#endif`,Pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lp=`#ifdef USE_BATCHING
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
#endif`,Ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zp=`#ifdef USE_IRIDESCENCE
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
#endif`,Op=`#ifdef USE_BUMPMAP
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,qp=`#define PI 3.141592653589793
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
} // validated`,Yp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$p=`vec3 transformedNormal = objectNormal;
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
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",tm=`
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
}`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hm=`#ifdef USE_GRADIENTMAP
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
}`,fm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mm=`uniform bool receiveShadow;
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
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_m=`PhysicalMaterial material;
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
#endif`,Mm=`struct PhysicalMaterial {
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
}`,wm=`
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Am=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Cm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dm=`#if defined( USE_POINTS_UV )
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
#endif`,Nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Om=`#ifdef USE_MORPHNORMALS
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
#endif`,km=`#ifdef USE_MORPHTARGETS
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
#endif`,Fm=`#ifdef USE_MORPHTARGETS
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
#endif`,Bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xm=`#ifdef USE_NORMALMAP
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
#endif`,qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Km=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a0=`float getShadowMask() {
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
}`,c0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l0=`#ifdef USE_SKINNING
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
#endif`,h0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,u0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w0=`uniform sampler2D t2D;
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`#include <common>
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
}`,C0=`#if DEPTH_PACKING == 3200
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
}`,P0=`#define DISTANCE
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
}`,L0=`#define DISTANCE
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`uniform float scale;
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
}`,U0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,O0=`uniform vec3 diffuse;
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
}`,k0=`#define LAMBERT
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
}`,F0=`#define LAMBERT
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
}`,B0=`#define MATCAP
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
}`,H0=`#define MATCAP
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
}`,V0=`#define NORMAL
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
}`,G0=`#define NORMAL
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
}`,W0=`#define PHONG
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
}`,X0=`#define PHONG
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
}`,q0=`#define STANDARD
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
}`,Y0=`#define STANDARD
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
}`,$0=`#define TOON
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
}`,Z0=`#define TOON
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
}`,j0=`uniform float size;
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
}`,K0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,Q0=`uniform vec3 color;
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
}`,tg=`uniform float rotation;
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
}`,eg=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:wp,alphahash_pars_fragment:Sp,alphamap_fragment:Ep,alphamap_pars_fragment:Tp,alphatest_fragment:Ap,alphatest_pars_fragment:Rp,aomap_fragment:Cp,aomap_pars_fragment:Pp,batching_pars_vertex:Lp,batching_vertex:Ip,begin_vertex:Dp,beginnormal_vertex:Np,bsdfs:Up,iridescence_fragment:zp,bumpmap_pars_fragment:Op,clipping_planes_fragment:kp,clipping_planes_pars_fragment:Fp,clipping_planes_pars_vertex:Bp,clipping_planes_vertex:Hp,color_fragment:Vp,color_pars_fragment:Gp,color_pars_vertex:Wp,color_vertex:Xp,common:qp,cube_uv_reflection_fragment:Yp,defaultnormal_vertex:$p,displacementmap_pars_vertex:Zp,displacementmap_vertex:jp,emissivemap_fragment:Kp,emissivemap_pars_fragment:Jp,colorspace_fragment:Qp,colorspace_pars_fragment:tm,envmap_fragment:em,envmap_common_pars_fragment:nm,envmap_pars_fragment:im,envmap_pars_vertex:sm,envmap_physical_pars_fragment:gm,envmap_vertex:rm,fog_vertex:om,fog_pars_vertex:am,fog_fragment:cm,fog_pars_fragment:lm,gradientmap_pars_fragment:hm,lightmap_fragment:fm,lightmap_pars_fragment:um,lights_lambert_fragment:dm,lights_lambert_pars_fragment:pm,lights_pars_begin:mm,lights_toon_fragment:xm,lights_toon_pars_fragment:ym,lights_phong_fragment:bm,lights_phong_pars_fragment:vm,lights_physical_fragment:_m,lights_physical_pars_fragment:Mm,lights_fragment_begin:wm,lights_fragment_maps:Sm,lights_fragment_end:Em,logdepthbuf_fragment:Tm,logdepthbuf_pars_fragment:Am,logdepthbuf_pars_vertex:Rm,logdepthbuf_vertex:Cm,map_fragment:Pm,map_pars_fragment:Lm,map_particle_fragment:Im,map_particle_pars_fragment:Dm,metalnessmap_fragment:Nm,metalnessmap_pars_fragment:Um,morphcolor_vertex:zm,morphnormal_vertex:Om,morphtarget_pars_vertex:km,morphtarget_vertex:Fm,normal_fragment_begin:Bm,normal_fragment_maps:Hm,normal_pars_fragment:Vm,normal_pars_vertex:Gm,normal_vertex:Wm,normalmap_pars_fragment:Xm,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:Ym,clearcoat_pars_fragment:$m,iridescence_pars_fragment:Zm,opaque_fragment:jm,packing:Km,premultiplied_alpha_fragment:Jm,project_vertex:Qm,dithering_fragment:t0,dithering_pars_fragment:e0,roughnessmap_fragment:n0,roughnessmap_pars_fragment:i0,shadowmap_pars_fragment:s0,shadowmap_pars_vertex:r0,shadowmap_vertex:o0,shadowmask_pars_fragment:a0,skinbase_vertex:c0,skinning_pars_vertex:l0,skinning_vertex:h0,skinnormal_vertex:f0,specularmap_fragment:u0,specularmap_pars_fragment:d0,tonemapping_fragment:p0,tonemapping_pars_fragment:m0,transmission_fragment:g0,transmission_pars_fragment:x0,uv_pars_fragment:y0,uv_pars_vertex:b0,uv_vertex:v0,worldpos_vertex:_0,background_vert:M0,background_frag:w0,backgroundCube_vert:S0,backgroundCube_frag:E0,cube_vert:T0,cube_frag:A0,depth_vert:R0,depth_frag:C0,distanceRGBA_vert:P0,distanceRGBA_frag:L0,equirect_vert:I0,equirect_frag:D0,linedashed_vert:N0,linedashed_frag:U0,meshbasic_vert:z0,meshbasic_frag:O0,meshlambert_vert:k0,meshlambert_frag:F0,meshmatcap_vert:B0,meshmatcap_frag:H0,meshnormal_vert:V0,meshnormal_frag:G0,meshphong_vert:W0,meshphong_frag:X0,meshphysical_vert:q0,meshphysical_frag:Y0,meshtoon_vert:$0,meshtoon_frag:Z0,points_vert:j0,points_frag:K0,shadow_vert:J0,shadow_frag:Q0,sprite_vert:tg,sprite_frag:eg},zt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},di={basic:{uniforms:bn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:bn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new jt(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:bn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:bn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:bn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new jt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:bn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:bn([zt.points,zt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:bn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:bn([zt.common,zt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:bn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:bn([zt.sprite,zt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:bn([zt.common,zt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:bn([zt.lights,zt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};di.physical={uniforms:bn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var qo={r:0,b:0,g:0};function ng(i,t,e,n,s,r,o){let a=new jt(0),l=r===!0?0:1,c,h,f=null,u=0,p=null;function b(g,d){let v=!1,x=d.isScene===!0?d.background:null;x&&x.isTexture&&(x=(d.backgroundBlurriness>0?e:t).get(x)),x===null?m(a,l):x&&x.isColor&&(m(x,1),v=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===_a)?(h===void 0&&(h=new xe(new jr(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:ur(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,M,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=we.getTransfer(x.colorSpace)!==ze,(f!==x||u!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=x,u=x.version,p=i.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new xe(new qn(2,2),new ke({name:"BackgroundMaterial",uniforms:ur(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=we.getTransfer(x.colorSpace)!==ze,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,u=x.version,p=i.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function m(g,d){g.getRGB(qo,eu(i)),n.buffers.color.setClear(qo.r,qo.g,qo.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(g,d=1){a.set(g),l=d,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,m(a,l)},render:b}}function ig(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=g(null),c=l,h=!1;function f(k,B,z,Y,q){let J=!1;if(o){let ht=m(Y,z,B);c!==ht&&(c=ht,p(c.object)),J=d(k,Y,z,q),J&&v(k,Y,z,q)}else{let ht=B.wireframe===!0;(c.geometry!==Y.id||c.program!==z.id||c.wireframe!==ht)&&(c.geometry=Y.id,c.program=z.id,c.wireframe=ht,J=!0)}q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(J||h)&&(h=!1,F(k,B,z,Y),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function u(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(k){return n.isWebGL2?i.bindVertexArray(k):r.bindVertexArrayOES(k)}function b(k){return n.isWebGL2?i.deleteVertexArray(k):r.deleteVertexArrayOES(k)}function m(k,B,z){let Y=z.wireframe===!0,q=a[k.id];q===void 0&&(q={},a[k.id]=q);let J=q[B.id];J===void 0&&(J={},q[B.id]=J);let ht=J[Y];return ht===void 0&&(ht=g(u()),J[Y]=ht),ht}function g(k){let B=[],z=[],Y=[];for(let q=0;q<s;q++)B[q]=0,z[q]=0,Y[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:z,attributeDivisors:Y,object:k,attributes:{},index:null}}function d(k,B,z,Y){let q=c.attributes,J=B.attributes,ht=0,bt=z.getAttributes();for(let ut in bt)if(bt[ut].location>=0){let _t=q[ut],kt=J[ut];if(kt===void 0&&(ut==="instanceMatrix"&&k.instanceMatrix&&(kt=k.instanceMatrix),ut==="instanceColor"&&k.instanceColor&&(kt=k.instanceColor)),_t===void 0||_t.attribute!==kt||kt&&_t.data!==kt.data)return!0;ht++}return c.attributesNum!==ht||c.index!==Y}function v(k,B,z,Y){let q={},J=B.attributes,ht=0,bt=z.getAttributes();for(let ut in bt)if(bt[ut].location>=0){let _t=J[ut];_t===void 0&&(ut==="instanceMatrix"&&k.instanceMatrix&&(_t=k.instanceMatrix),ut==="instanceColor"&&k.instanceColor&&(_t=k.instanceColor));let kt={};kt.attribute=_t,_t&&_t.data&&(kt.data=_t.data),q[ut]=kt,ht++}c.attributes=q,c.attributesNum=ht,c.index=Y}function x(){let k=c.newAttributes;for(let B=0,z=k.length;B<z;B++)k[B]=0}function y(k){_(k,0)}function _(k,B){let z=c.newAttributes,Y=c.enabledAttributes,q=c.attributeDivisors;z[k]=1,Y[k]===0&&(i.enableVertexAttribArray(k),Y[k]=1),q[k]!==B&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](k,B),q[k]=B)}function M(){let k=c.newAttributes,B=c.enabledAttributes;for(let z=0,Y=B.length;z<Y;z++)B[z]!==k[z]&&(i.disableVertexAttribArray(z),B[z]=0)}function T(k,B,z,Y,q,J,ht){ht===!0?i.vertexAttribIPointer(k,B,z,q,J):i.vertexAttribPointer(k,B,z,Y,q,J)}function F(k,B,z,Y){if(n.isWebGL2===!1&&(k.isInstancedMesh||Y.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let q=Y.attributes,J=z.getAttributes(),ht=B.defaultAttributeValues;for(let bt in J){let ut=J[bt];if(ut.location>=0){let nt=q[bt];if(nt===void 0&&(bt==="instanceMatrix"&&k.instanceMatrix&&(nt=k.instanceMatrix),bt==="instanceColor"&&k.instanceColor&&(nt=k.instanceColor)),nt!==void 0){let _t=nt.normalized,kt=nt.itemSize,Dt=e.get(nt);if(Dt===void 0)continue;let Rt=Dt.buffer,Gt=Dt.type,te=Dt.bytesPerElement,Yt=n.isWebGL2===!0&&(Gt===i.INT||Gt===i.UNSIGNED_INT||nt.gpuType===Vf);if(nt.isInterleavedBufferAttribute){let ie=nt.data,ot=ie.stride,Ce=nt.offset;if(ie.isInstancedInterleavedBuffer){for(let $t=0;$t<ut.locationSize;$t++)_(ut.location+$t,ie.meshPerAttribute);k.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let $t=0;$t<ut.locationSize;$t++)y(ut.location+$t);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let $t=0;$t<ut.locationSize;$t++)T(ut.location+$t,kt/ut.locationSize,Gt,_t,ot*te,(Ce+kt/ut.locationSize*$t)*te,Yt)}else{if(nt.isInstancedBufferAttribute){for(let ie=0;ie<ut.locationSize;ie++)_(ut.location+ie,nt.meshPerAttribute);k.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ie=0;ie<ut.locationSize;ie++)y(ut.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let ie=0;ie<ut.locationSize;ie++)T(ut.location+ie,kt/ut.locationSize,Gt,_t,kt*te,kt/ut.locationSize*ie*te,Yt)}}else if(ht!==void 0){let _t=ht[bt];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(ut.location,_t);break;case 3:i.vertexAttrib3fv(ut.location,_t);break;case 4:i.vertexAttrib4fv(ut.location,_t);break;default:i.vertexAttrib1fv(ut.location,_t)}}}}M()}function w(){H();for(let k in a){let B=a[k];for(let z in B){let Y=B[z];for(let q in Y)b(Y[q].object),delete Y[q];delete B[z]}delete a[k]}}function A(k){if(a[k.id]===void 0)return;let B=a[k.id];for(let z in B){let Y=B[z];for(let q in Y)b(Y[q].object),delete Y[q];delete B[z]}delete a[k.id]}function U(k){for(let B in a){let z=a[B];if(z[k.id]===void 0)continue;let Y=z[k.id];for(let q in Y)b(Y[q].object),delete Y[q];delete z[k.id]}}function H(){R(),h=!0,c!==l&&(c=l,p(c.object))}function R(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:H,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:U,initAttributes:x,enableAttribute:y,disableUnusedAttributes:M}}function sg(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,f){i.drawArrays(r,h,f),e.update(f,r,1)}function l(h,f,u){if(u===0)return;let p,b;if(s)p=i,b="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),b="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[b](r,h,f,u),e.update(f,r,u)}function c(h,f,u){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let b=0;b<u;b++)this.render(h[b],f[b]);else{p.multiDrawArraysWEBGL(r,h,0,f,0,u);let b=0;for(let m=0;m<u;m++)b+=f[m];e.update(b,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function rg(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),b=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=u>0,y=o||t.has("OES_texture_float"),_=x&&y,M=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:u,maxTextureSize:p,maxCubemapSize:b,maxAttributes:m,maxVertexUniforms:g,maxVaryings:d,maxFragmentUniforms:v,vertexTextures:x,floatFragmentTextures:y,floatVertexTextures:_,maxSamples:M}}function og(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Un,a=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let b=f.clippingPlanes,m=f.clipIntersection,g=f.clipShadows,d=i.get(f);if(!s||b===null||b.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,x=v*4,y=d.clippingState||null;l.value=y,y=h(b,u,x,p);for(let _=0;_!==x;++_)y[_]=e[_];d.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,b){let m=f!==null?f.length:0,g=null;if(m!==0){if(g=l.value,b!==!0||g===null){let d=p+m*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<d)&&(g=new Float32Array(d));for(let x=0,y=p;x!==m;++x,y+=4)o.copy(f[x]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}function ag(i){let t=new WeakMap;function e(o,a){return a===Fc?o.mapping=lr:a===Bc&&(o.mapping=hr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fc||a===Bc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new $c(l.height/2);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var da=class extends dr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},sr=4,lf=[.125,.215,.35,.446,.526,.582],xs=20,Cc=new da,hf=new jt,Pc=null,Lc=0,Ic=0,gs=(1+Math.sqrt(5))/2,tr=1/gs,ff=[new W(1,1,1),new W(-1,1,1),new W(1,1,-1),new W(-1,1,-1),new W(0,gs,tr),new W(0,gs,-tr),new W(tr,0,gs),new W(-tr,0,gs),new W(gs,tr,0),new W(-gs,tr,0)],pr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Pc=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pc,Lc,Ic),t.scissorTest=!1,Yo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===lr||t.mapping===hr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pc=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:_s,format:ei,colorSpace:ni,depthBuffer:!1},s=uf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cg(r)),this._blurMaterial=lg(r,t,e)}return s}_compileMaterial(t){let e=new xe(this._lodPlanes[0],t);this._renderer.compile(e,Cc)}_sceneToCubeUV(t,e,n,s){let a=new Mn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(hf),h.toneMapping=Zi,h.autoClear=!1;let p=new es({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),b=new xe(new jr,p),m=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,m=!0):(p.color.copy(hf),m=!0);for(let d=0;d<6;d++){let v=d%3;v===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):v===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let x=this._cubeSize;Yo(s,v*x,d>2?x:0,x,x),h.setRenderTarget(s),m&&h.render(b,a),h.render(t,a)}b.geometry.dispose(),b.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===lr||t.mapping===hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=df());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Yo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Cc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ff[(s-1)%ff.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new xe(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[n]-1,b=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*xs-1),m=r/b,g=isFinite(r)?1+Math.floor(h*m):xs;g>xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${xs}`);let d=[],v=0;for(let T=0;T<xs;++T){let F=T/m,w=Math.exp(-F*F/2);d.push(w),T===0?v+=w:T<g&&(v+=2*w)}for(let T=0;T<d.length;T++)d[T]=d[T]/v;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:x}=this;u.dTheta.value=b,u.mipInt.value=x-n;let y=this._sizeLods[s],_=3*y*(s>x-sr?s-x+sr:0),M=4*(this._cubeSize-y);Yo(e,_,M,3*y,2*y),l.setRenderTarget(e),l.render(f,Cc)}};function cg(i){let t=[],e=[],n=[],s=i,r=i-sr+1+lf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-sr?l=lf[o-i+sr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,b=6,m=3,g=2,d=1,v=new Float32Array(m*b*p),x=new Float32Array(g*b*p),y=new Float32Array(d*b*p);for(let M=0;M<p;M++){let T=M%3*2/3-1,F=M>2?0:-1,w=[T,F,0,T+2/3,F,0,T+2/3,F+1,0,T,F,0,T+2/3,F+1,0,T,F+1,0];v.set(w,m*b*M),x.set(u,g*b*M);let A=[M,M,M,M,M,M];y.set(A,d*b*M)}let _=new rn;_.setAttribute("position",new Oe(v,m)),_.setAttribute("uv",new Oe(x,g)),_.setAttribute("faceIndex",new Oe(y,d)),t.push(_),s>sr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function uf(i,t,e){let n=new Rn(i,t,e);return n.texture.mapping=_a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function lg(i,t,e){let n=new Float32Array(xs),s=new W(0,1,0);return new ke({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tl(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function df(){return new ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tl(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function pf(){return new ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Tl(){return`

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
	`}function hg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Fc||l===Bc,h=l===lr||l===hr;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=t.get(a);return e===null&&(e=new pr(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),t.set(a,f),f.texture}else{if(t.has(a))return t.get(a).texture;{let f=a.image;if(c&&f&&f.height>0||h&&f&&s(f)){e===null&&(e=new pr(i));let u=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function fg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ug(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let b in u.attributes)t.remove(u.attributes[b]);for(let b in u.morphAttributes){let m=u.morphAttributes[b];for(let g=0,d=m.length;g<d;g++)t.remove(m[g])}u.removeEventListener("dispose",o),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let b in u)t.update(u[b],i.ARRAY_BUFFER);let p=f.morphAttributes;for(let b in p){let m=p[b];for(let g=0,d=m.length;g<d;g++)t.update(m[g],i.ARRAY_BUFFER)}}function c(f){let u=[],p=f.index,b=f.attributes.position,m=0;if(p!==null){let v=p.array;m=p.version;for(let x=0,y=v.length;x<y;x+=3){let _=v[x+0],M=v[x+1],T=v[x+2];u.push(_,M,M,T,T,_)}}else if(b!==void 0){let v=b.array;m=b.version;for(let x=0,y=v.length/3-1;x<y;x+=3){let _=x+0,M=x+1,T=x+2;u.push(_,M,M,T,T,_)}}else return;let g=new(Qf(u)?fa:ha)(u,1);g.version=m;let d=r.get(f);d&&t.remove(d),r.set(f,g)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function dg(i,t,e,n){let s=n.isWebGL2,r;function o(p){r=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function h(p,b){i.drawElements(r,b,a,p*l),e.update(b,r,1)}function f(p,b,m){if(m===0)return;let g,d;if(s)g=i,d="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[d](r,b,a,p*l,m),e.update(b,r,m)}function u(p,b,m){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<m;d++)this.render(p[d]/l,b[d]);else{g.multiDrawElementsWEBGL(r,b,0,a,p,0,m);let d=0;for(let v=0;v<m;v++)d+=b[v];e.update(d,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=f,this.renderMultiDraw=u}function pg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mg(i,t){return i[0]-t[0]}function gg(i,t){return Math.abs(t[1])-Math.abs(i[1])}function xg(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new Ze,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,f){let u=c.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,b=p!==void 0?p.length:0,m=r.get(h);if(m===void 0||m.count!==b){let k=function(){H.dispose(),r.delete(h),h.removeEventListener("dispose",k)};m!==void 0&&m.texture.dispose();let v=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],F=0;v===!0&&(F=1),x===!0&&(F=2),y===!0&&(F=3);let w=h.attributes.position.count*F,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let U=new Float32Array(w*A*4*b),H=new la(U,w,A,b);H.type=Yi,H.needsUpdate=!0;let R=F*4;for(let B=0;B<b;B++){let z=_[B],Y=M[B],q=T[B],J=w*A*4*B;for(let ht=0;ht<z.count;ht++){let bt=ht*R;v===!0&&(o.fromBufferAttribute(z,ht),U[J+bt+0]=o.x,U[J+bt+1]=o.y,U[J+bt+2]=o.z,U[J+bt+3]=0),x===!0&&(o.fromBufferAttribute(Y,ht),U[J+bt+4]=o.x,U[J+bt+5]=o.y,U[J+bt+6]=o.z,U[J+bt+7]=0),y===!0&&(o.fromBufferAttribute(q,ht),U[J+bt+8]=o.x,U[J+bt+9]=o.y,U[J+bt+10]=o.z,U[J+bt+11]=q.itemSize===4?o.w:1)}}m={count:b,texture:H,size:new Kt(w,A)},r.set(h,m),h.addEventListener("dispose",k)}let g=0;for(let v=0;v<u.length;v++)g+=u[v];let d=h.morphTargetsRelative?1:1-g;f.getUniforms().setValue(i,"morphTargetBaseInfluence",d),f.getUniforms().setValue(i,"morphTargetInfluences",u),f.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),f.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}else{let p=u===void 0?0:u.length,b=n[h.id];if(b===void 0||b.length!==p){b=[];for(let x=0;x<p;x++)b[x]=[x,0];n[h.id]=b}for(let x=0;x<p;x++){let y=b[x];y[0]=x,y[1]=u[x]}b.sort(gg);for(let x=0;x<8;x++)x<p&&b[x][1]?(a[x][0]=b[x][0],a[x][1]=b[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(mg);let m=h.morphAttributes.position,g=h.morphAttributes.normal,d=0;for(let x=0;x<8;x++){let y=a[x],_=y[0],M=y[1];_!==Number.MAX_SAFE_INTEGER&&M?(m&&h.getAttribute("morphTarget"+x)!==m[_]&&h.setAttribute("morphTarget"+x,m[_]),g&&h.getAttribute("morphNormal"+x)!==g[_]&&h.setAttribute("morphNormal"+x,g[_]),s[x]=M,d+=M):(m&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),g&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let v=h.morphTargetsRelative?1:1-d;f.getUniforms().setValue(i,"morphTargetBaseInfluence",v),f.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function yg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var mr=class extends Wn{constructor(t,e,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:bs,h!==bs&&h!==fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===bs&&(n=pi),n===void 0&&h===fr&&(n=ys),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:vn,this.minFilter=l!==void 0?l:vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},iu=new Wn,su=new mr(1,1);su.compareFunction=Kf;var ru=new la,ou=new qc,au=new ua,mf=[],gf=[],xf=new Float32Array(16),yf=new Float32Array(9),bf=new Float32Array(4);function _r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=mf[s];if(r===void 0&&(r=new Float32Array(s),mf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wa(i,t){let e=gf[t];e===void 0&&(e=new Int32Array(t),gf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function bg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;bf.set(n),i.uniformMatrix2fv(this.addr,!1,bf),tn(e,n)}}function Sg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;yf.set(n),i.uniformMatrix3fv(this.addr,!1,yf),tn(e,n)}}function Eg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;xf.set(n),i.uniformMatrix4fv(this.addr,!1,xf),tn(e,n)}}function Tg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function Pg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function Ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?su:iu;e.setTexture2D(t||r,s)}function Ug(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ou,s)}function zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||au,s)}function Og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ru,s)}function kg(i){switch(i){case 5126:return bg;case 35664:return vg;case 35665:return _g;case 35666:return Mg;case 35674:return wg;case 35675:return Sg;case 35676:return Eg;case 5124:case 35670:return Tg;case 35667:case 35671:return Ag;case 35668:case 35672:return Rg;case 35669:case 35673:return Cg;case 5125:return Pg;case 36294:return Lg;case 36295:return Ig;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return Og}}function Fg(i,t){i.uniform1fv(this.addr,t)}function Bg(i,t){let e=_r(t,this.size,2);i.uniform2fv(this.addr,e)}function Hg(i,t){let e=_r(t,this.size,3);i.uniform3fv(this.addr,e)}function Vg(i,t){let e=_r(t,this.size,4);i.uniform4fv(this.addr,e)}function Gg(i,t){let e=_r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wg(i,t){let e=_r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xg(i,t){let e=_r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qg(i,t){i.uniform1iv(this.addr,t)}function Yg(i,t){i.uniform2iv(this.addr,t)}function $g(i,t){i.uniform3iv(this.addr,t)}function Zg(i,t){i.uniform4iv(this.addr,t)}function jg(i,t){i.uniform1uiv(this.addr,t)}function Kg(i,t){i.uniform2uiv(this.addr,t)}function Jg(i,t){i.uniform3uiv(this.addr,t)}function Qg(i,t){i.uniform4uiv(this.addr,t)}function t1(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||iu,r[o])}function e1(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ou,r[o])}function n1(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||au,r[o])}function i1(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ru,r[o])}function s1(i){switch(i){case 5126:return Fg;case 35664:return Bg;case 35665:return Hg;case 35666:return Vg;case 35674:return Gg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return Yg;case 35668:case 35672:return $g;case 35669:case 35673:return Zg;case 5125:return jg;case 36294:return Kg;case 36295:return Jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}}var Zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=kg(e.type)}},jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=s1(e.type)}},Kc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Dc=/(\w+)(\])?(\[|\.)?/g;function vf(i,t){i.seq.push(t),i.map[t.id]=t}function r1(i,t,e){let n=i.name,s=n.length;for(Dc.lastIndex=0;;){let r=Dc.exec(n),o=Dc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){vf(e,c===void 0?new Zc(a,i,t):new jc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Kc(a),vf(e,f)),e=f}}}var cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);r1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function _f(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var o1=37297,a1=0;function c1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function l1(i){let t=we.getPrimaries(we.workingColorSpace),e=we.getPrimaries(i),n;switch(t===e?n="":t===ia&&e===na?n="LinearDisplayP3ToLinearSRGB":t===na&&e===ia&&(n="LinearSRGBToLinearDisplayP3"),i){case ni:case Ma:return[n,"LinearTransferOETF"];case on:case Sl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Mf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+c1(i.getShaderSource(t),o)}else return s}function h1(i,t){let e=l1(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function f1(i,t){let e;switch(t){case xd:e="Linear";break;case yd:e="Reinhard";break;case bd:e="OptimizedCineon";break;case vd:e="ACESFilmic";break;case Md:e="AgX";break;case _d:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function u1(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(rr).join(`
`)}function d1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(rr).join(`
`)}function p1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function m1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function rr(i){return i!==""}function wf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jc(i){return i.replace(g1,y1)}var x1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function y1(i,t){let e=ue[t];if(e===void 0){let n=x1.get(t);if(n!==void 0)e=ue[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Jc(e)}var b1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ef(i){return i.replace(b1,v1)}function v1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tf(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function _1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===va?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===$u?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pi&&(t="SHADOWMAP_TYPE_VSM"),t}function M1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case lr:case hr:t="ENVMAP_TYPE_CUBE";break;case _a:t="ENVMAP_TYPE_CUBE_UV";break}return t}function w1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===hr&&(t="ENVMAP_MODE_REFRACTION"),t}function S1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bf:t="ENVMAP_BLENDING_MULTIPLY";break;case md:t="ENVMAP_BLENDING_MIX";break;case gd:t="ENVMAP_BLENDING_ADD";break}return t}function E1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function T1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=_1(e),c=M1(e),h=w1(e),f=S1(e),u=E1(e),p=e.isWebGL2?"":u1(e),b=d1(e),m=p1(r),g=s.createProgram(),d,v,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(rr).join(`
`),d.length>0&&(d+=`
`),v=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(rr).join(`
`),v.length>0&&(v+=`
`)):(d=[Tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),v=[p,Tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?ue.tonemapping_pars_fragment:"",e.toneMapping!==Zi?f1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,h1("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rr).join(`
`)),o=Jc(o),o=wf(o,e),o=Sf(o,e),a=Jc(a),a=wf(a,e),a=Sf(a,e),o=Ef(o),a=Ef(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,d=[b,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=x+d+o,_=x+v+a,M=_f(s,s.VERTEX_SHADER,y),T=_f(s,s.FRAGMENT_SHADER,_);s.attachShader(g,M),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function F(H){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(g).trim(),k=s.getShaderInfoLog(M).trim(),B=s.getShaderInfoLog(T).trim(),z=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,T);else{let q=Mf(s,M,"vertex"),J=Mf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+R+`
`+q+`
`+J)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(k===""||B==="")&&(Y=!1);Y&&(H.diagnostics={runnable:z,programLog:R,vertexShader:{log:k,prefix:d},fragmentShader:{log:B,prefix:v}})}s.deleteShader(M),s.deleteShader(T),w=new cr(s,g),A=m1(s,g)}let w;this.getUniforms=function(){return w===void 0&&F(this),w};let A;this.getAttributes=function(){return A===void 0&&F(this),A};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,o1)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}var A1=0,Qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new tl(t),e.set(t,n)),n}},tl=class{constructor(t){this.id=A1++,this.code=t,this.usedTimes=0}};function R1(i,t,e,n,s,r,o){let a=new Zr,l=new Qc,c=[],h=s.isWebGL2,f=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(w){return w===0?"uv":`uv${w}`}function g(w,A,U,H,R){let k=H.fog,B=R.geometry,z=w.isMeshStandardMaterial?H.environment:null,Y=(w.isMeshStandardMaterial?e:t).get(w.envMap||z),q=Y&&Y.mapping===_a?Y.image.height:null,J=b[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let ht=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,bt=ht!==void 0?ht.length:0,ut=0;B.morphAttributes.position!==void 0&&(ut=1),B.morphAttributes.normal!==void 0&&(ut=2),B.morphAttributes.color!==void 0&&(ut=3);let nt,_t,kt,Dt;if(J){let Jt=di[J];nt=Jt.vertexShader,_t=Jt.fragmentShader}else nt=w.vertexShader,_t=w.fragmentShader,l.update(w),kt=l.getVertexShaderID(w),Dt=l.getFragmentShaderID(w);let Rt=i.getRenderTarget(),Gt=R.isInstancedMesh===!0,te=R.isBatchedMesh===!0,Yt=!!w.map,ie=!!w.matcap,ot=!!Y,Ce=!!w.aoMap,$t=!!w.lightMap,Nt=!!w.bumpMap,vt=!!w.normalMap,ee=!!w.displacementMap,ae=!!w.emissiveMap,N=!!w.metalnessMap,L=!!w.roughnessMap,at=w.anisotropy>0,wt=w.clearcoat>0,St=w.iridescence>0,Tt=w.sheen>0,Ht=w.transmission>0,Ut=at&&!!w.anisotropyMap,Bt=wt&&!!w.clearcoatMap,Xt=wt&&!!w.clearcoatNormalMap,P=wt&&!!w.clearcoatRoughnessMap,I=St&&!!w.iridescenceMap,Z=St&&!!w.iridescenceThicknessMap,E=Tt&&!!w.sheenColorMap,V=Tt&&!!w.sheenRoughnessMap,$=!!w.specularMap,G=!!w.specularColorMap,j=!!w.specularIntensityMap,et=Ht&&!!w.transmissionMap,mt=Ht&&!!w.thicknessMap,rt=!!w.gradientMap,Q=!!w.alphaMap,O=w.alphaTest>0,it=!!w.alphaHash,tt=!!w.extensions,ft=!!B.attributes.uv1,ct=!!B.attributes.uv2,Pt=!!B.attributes.uv3,Lt=Zi;return w.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(Lt=i.toneMapping),{isWebGL2:h,shaderID:J,shaderType:w.type,shaderName:w.name,vertexShader:nt,fragmentShader:_t,defines:w.defines,customVertexShaderID:kt,customFragmentShaderID:Dt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:te,instancing:Gt,instancingColor:Gt&&R.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:Rt===null?i.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:ni,map:Yt,matcap:ie,envMap:ot,envMapMode:ot&&Y.mapping,envMapCubeUVHeight:q,aoMap:Ce,lightMap:$t,bumpMap:Nt,normalMap:vt,displacementMap:u&&ee,emissiveMap:ae,normalMapObjectSpace:vt&&w.normalMapType===Dd,normalMapTangentSpace:vt&&w.normalMapType===jf,metalnessMap:N,roughnessMap:L,anisotropy:at,anisotropyMap:Ut,clearcoat:wt,clearcoatMap:Bt,clearcoatNormalMap:Xt,clearcoatRoughnessMap:P,iridescence:St,iridescenceMap:I,iridescenceThicknessMap:Z,sheen:Tt,sheenColorMap:E,sheenRoughnessMap:V,specularMap:$,specularColorMap:G,specularIntensityMap:j,transmission:Ht,transmissionMap:et,thicknessMap:mt,gradientMap:rt,opaque:w.transparent===!1&&w.blending===or,alphaMap:Q,alphaTest:O,alphaHash:it,combine:w.combine,mapUv:Yt&&m(w.map.channel),aoMapUv:Ce&&m(w.aoMap.channel),lightMapUv:$t&&m(w.lightMap.channel),bumpMapUv:Nt&&m(w.bumpMap.channel),normalMapUv:vt&&m(w.normalMap.channel),displacementMapUv:ee&&m(w.displacementMap.channel),emissiveMapUv:ae&&m(w.emissiveMap.channel),metalnessMapUv:N&&m(w.metalnessMap.channel),roughnessMapUv:L&&m(w.roughnessMap.channel),anisotropyMapUv:Ut&&m(w.anisotropyMap.channel),clearcoatMapUv:Bt&&m(w.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&m(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&m(w.clearcoatRoughnessMap.channel),iridescenceMapUv:I&&m(w.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&m(w.iridescenceThicknessMap.channel),sheenColorMapUv:E&&m(w.sheenColorMap.channel),sheenRoughnessMapUv:V&&m(w.sheenRoughnessMap.channel),specularMapUv:$&&m(w.specularMap.channel),specularColorMapUv:G&&m(w.specularColorMap.channel),specularIntensityMapUv:j&&m(w.specularIntensityMap.channel),transmissionMapUv:et&&m(w.transmissionMap.channel),thicknessMapUv:mt&&m(w.thicknessMap.channel),alphaMapUv:Q&&m(w.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(vt||at),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,vertexUv1s:ft,vertexUv2s:ct,vertexUv3s:Pt,pointsUvs:R.isPoints===!0&&!!B.attributes.uv&&(Yt||Q),fog:!!k,useFog:w.fog===!0,fogExp2:k&&k.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:R.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:ut,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Lt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Yt&&w.map.isVideoTexture===!0&&we.getTransfer(w.map.colorSpace)===ze,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===zn,flipSided:w.side===mn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:tt&&w.extensions.derivatives===!0,extensionFragDepth:tt&&w.extensions.fragDepth===!0,extensionDrawBuffers:tt&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:tt&&w.extensions.shaderTextureLOD===!0,extensionClipCullDistance:tt&&w.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()}}function d(w){let A=[];if(w.shaderID?A.push(w.shaderID):(A.push(w.customVertexShaderID),A.push(w.customFragmentShaderID)),w.defines!==void 0)for(let U in w.defines)A.push(U),A.push(w.defines[U]);return w.isRawShaderMaterial===!1&&(v(A,w),x(A,w),A.push(i.outputColorSpace)),A.push(w.customProgramCacheKey),A.join()}function v(w,A){w.push(A.precision),w.push(A.outputColorSpace),w.push(A.envMapMode),w.push(A.envMapCubeUVHeight),w.push(A.mapUv),w.push(A.alphaMapUv),w.push(A.lightMapUv),w.push(A.aoMapUv),w.push(A.bumpMapUv),w.push(A.normalMapUv),w.push(A.displacementMapUv),w.push(A.emissiveMapUv),w.push(A.metalnessMapUv),w.push(A.roughnessMapUv),w.push(A.anisotropyMapUv),w.push(A.clearcoatMapUv),w.push(A.clearcoatNormalMapUv),w.push(A.clearcoatRoughnessMapUv),w.push(A.iridescenceMapUv),w.push(A.iridescenceThicknessMapUv),w.push(A.sheenColorMapUv),w.push(A.sheenRoughnessMapUv),w.push(A.specularMapUv),w.push(A.specularColorMapUv),w.push(A.specularIntensityMapUv),w.push(A.transmissionMapUv),w.push(A.thicknessMapUv),w.push(A.combine),w.push(A.fogExp2),w.push(A.sizeAttenuation),w.push(A.morphTargetsCount),w.push(A.morphAttributeCount),w.push(A.numDirLights),w.push(A.numPointLights),w.push(A.numSpotLights),w.push(A.numSpotLightMaps),w.push(A.numHemiLights),w.push(A.numRectAreaLights),w.push(A.numDirLightShadows),w.push(A.numPointLightShadows),w.push(A.numSpotLightShadows),w.push(A.numSpotLightShadowsWithMaps),w.push(A.numLightProbes),w.push(A.shadowMapType),w.push(A.toneMapping),w.push(A.numClippingPlanes),w.push(A.numClipIntersection),w.push(A.depthPacking)}function x(w,A){a.disableAll(),A.isWebGL2&&a.enable(0),A.supportsVertexTextures&&a.enable(1),A.instancing&&a.enable(2),A.instancingColor&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),w.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.skinning&&a.enable(4),A.morphTargets&&a.enable(5),A.morphNormals&&a.enable(6),A.morphColors&&a.enable(7),A.premultipliedAlpha&&a.enable(8),A.shadowMapEnabled&&a.enable(9),A.useLegacyLights&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),w.push(a.mask)}function y(w){let A=b[w.type],U;if(A){let H=di[A];U=xp.clone(H.uniforms)}else U=w.uniforms;return U}function _(w,A){let U;for(let H=0,R=c.length;H<R;H++){let k=c[H];if(k.cacheKey===A){U=k,++U.usedTimes;break}}return U===void 0&&(U=new T1(i,A,w,r),c.push(U)),U}function M(w){if(--w.usedTimes===0){let A=c.indexOf(w);c[A]=c[c.length-1],c.pop(),w.destroy()}}function T(w){l.remove(w)}function F(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:y,acquireProgram:_,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:F}}function C1(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function P1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Af(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,p,b,m,g){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:b,renderOrder:f.renderOrder,z:m,group:g},i[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=b,d.renderOrder=f.renderOrder,d.z=m,d.group=g),t++,d}function a(f,u,p,b,m,g){let d=o(f,u,p,b,m,g);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(f,u,p,b,m,g){let d=o(f,u,p,b,m,g);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(f,u){e.length>1&&e.sort(f||P1),n.length>1&&n.sort(u||Af),s.length>1&&s.sort(u||Af)}function h(){for(let f=t,u=i.length;f<u;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function L1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Rf,i.set(n,[o])):s>=r.length?(o=new Rf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function I1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new jt};break;case"SpotLight":e={position:new W,direction:new W,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function D1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var N1=0;function U1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function z1(i,t){let e=new I1,n=D1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new W);let r=new W,o=new be,a=new be;function l(h,f){let u=0,p=0,b=0;for(let H=0;H<9;H++)s.probe[H].set(0,0,0);let m=0,g=0,d=0,v=0,x=0,y=0,_=0,M=0,T=0,F=0,w=0;h.sort(U1);let A=f===!0?Math.PI:1;for(let H=0,R=h.length;H<R;H++){let k=h[H],B=k.color,z=k.intensity,Y=k.distance,q=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)u+=B.r*z*A,p+=B.g*z*A,b+=B.b*z*A;else if(k.isLightProbe){for(let J=0;J<9;J++)s.probe[J].addScaledVector(k.sh.coefficients[J],z);w++}else if(k.isDirectionalLight){let J=e.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity*A),k.castShadow){let ht=k.shadow,bt=n.get(k);bt.shadowBias=ht.bias,bt.shadowNormalBias=ht.normalBias,bt.shadowRadius=ht.radius,bt.shadowMapSize=ht.mapSize,s.directionalShadow[m]=bt,s.directionalShadowMap[m]=q,s.directionalShadowMatrix[m]=k.shadow.matrix,y++}s.directional[m]=J,m++}else if(k.isSpotLight){let J=e.get(k);J.position.setFromMatrixPosition(k.matrixWorld),J.color.copy(B).multiplyScalar(z*A),J.distance=Y,J.coneCos=Math.cos(k.angle),J.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),J.decay=k.decay,s.spot[d]=J;let ht=k.shadow;if(k.map&&(s.spotLightMap[T]=k.map,T++,ht.updateMatrices(k),k.castShadow&&F++),s.spotLightMatrix[d]=ht.matrix,k.castShadow){let bt=n.get(k);bt.shadowBias=ht.bias,bt.shadowNormalBias=ht.normalBias,bt.shadowRadius=ht.radius,bt.shadowMapSize=ht.mapSize,s.spotShadow[d]=bt,s.spotShadowMap[d]=q,M++}d++}else if(k.isRectAreaLight){let J=e.get(k);J.color.copy(B).multiplyScalar(z),J.halfWidth.set(k.width*.5,0,0),J.halfHeight.set(0,k.height*.5,0),s.rectArea[v]=J,v++}else if(k.isPointLight){let J=e.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity*A),J.distance=k.distance,J.decay=k.decay,k.castShadow){let ht=k.shadow,bt=n.get(k);bt.shadowBias=ht.bias,bt.shadowNormalBias=ht.normalBias,bt.shadowRadius=ht.radius,bt.shadowMapSize=ht.mapSize,bt.shadowCameraNear=ht.camera.near,bt.shadowCameraFar=ht.camera.far,s.pointShadow[g]=bt,s.pointShadowMap[g]=q,s.pointShadowMatrix[g]=k.shadow.matrix,_++}s.point[g]=J,g++}else if(k.isHemisphereLight){let J=e.get(k);J.skyColor.copy(k.color).multiplyScalar(z*A),J.groundColor.copy(k.groundColor).multiplyScalar(z*A),s.hemi[x]=J,x++}}v>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=zt.LTC_FLOAT_1,s.rectAreaLTC2=zt.LTC_FLOAT_2):(s.rectAreaLTC1=zt.LTC_HALF_1,s.rectAreaLTC2=zt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=zt.LTC_FLOAT_1,s.rectAreaLTC2=zt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=zt.LTC_HALF_1,s.rectAreaLTC2=zt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=p,s.ambient[2]=b;let U=s.hash;(U.directionalLength!==m||U.pointLength!==g||U.spotLength!==d||U.rectAreaLength!==v||U.hemiLength!==x||U.numDirectionalShadows!==y||U.numPointShadows!==_||U.numSpotShadows!==M||U.numSpotMaps!==T||U.numLightProbes!==w)&&(s.directional.length=m,s.spot.length=d,s.rectArea.length=v,s.point.length=g,s.hemi.length=x,s.directionalShadow.length=y,s.directionalShadowMap.length=y,s.pointShadow.length=_,s.pointShadowMap.length=_,s.spotShadow.length=M,s.spotShadowMap.length=M,s.directionalShadowMatrix.length=y,s.pointShadowMatrix.length=_,s.spotLightMatrix.length=M+T-F,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=w,U.directionalLength=m,U.pointLength=g,U.spotLength=d,U.rectAreaLength=v,U.hemiLength=x,U.numDirectionalShadows=y,U.numPointShadows=_,U.numSpotShadows=M,U.numSpotMaps=T,U.numLightProbes=w,s.version=N1++)}function c(h,f){let u=0,p=0,b=0,m=0,g=0,d=f.matrixWorldInverse;for(let v=0,x=h.length;v<x;v++){let y=h[v];if(y.isDirectionalLight){let _=s.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(d),u++}else if(y.isSpotLight){let _=s.spot[b];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(d),_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(d),b++}else if(y.isRectAreaLight){let _=s.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(d),a.identity(),o.copy(y.matrixWorld),o.premultiply(d),a.extractRotation(o),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let _=s.point[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(d),p++}else if(y.isHemisphereLight){let _=s.hemi[g];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(d),g++}}}return{setup:l,setupView:c,state:s}}function Cf(i,t){let e=new z1(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(f){n.push(f)}function a(f){s.push(f)}function l(f){e.setup(n,f)}function c(f){e.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function O1(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),l;return a===void 0?(l=new Cf(i,t),e.set(r,[l])):o>=a.length?(l=new Cf(i,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var Jr=class extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},el=class extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},k1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F1=`uniform sampler2D shadow_pass;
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
}`;function B1(i,t,e){let n=new Kr,s=new Kt,r=new Kt,o=new Ze,a=new Jr({depthPacking:wl}),l=new el,c={},h=e.maxTextureSize,f={[mi]:mn,[mn]:mi,[zn]:zn},u=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:k1,fragmentShader:F1}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let b=new rn;b.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new xe(b,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=va;let d=this.type;this.render=function(M,T,F){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let w=i.getRenderTarget(),A=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),H=i.state;H.setBlending($i),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let R=d!==Pi&&this.type===Pi,k=d===Pi&&this.type!==Pi;for(let B=0,z=M.length;B<z;B++){let Y=M[B],q=Y.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let J=q.getFrameExtents();if(s.multiply(J),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,q.mapSize.y=r.y)),q.map===null||R===!0||k===!0){let bt=this.type!==Pi?{minFilter:vn,magFilter:vn}:{};q.map!==null&&q.map.dispose(),q.map=new Rn(s.x,s.y,bt),q.map.texture.name=Y.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let ht=q.getViewportCount();for(let bt=0;bt<ht;bt++){let ut=q.getViewport(bt);o.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),H.viewport(o),q.updateMatrices(Y,bt),n=q.getFrustum(),y(T,F,q.camera,Y,this.type)}q.isPointLightShadow!==!0&&this.type===Pi&&v(q,F),q.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(w,A,U)};function v(M,T){let F=t.update(m);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Rn(s.x,s.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(T,null,F,u,m,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(T,null,F,p,m,null)}function x(M,T,F,w){let A=null,U=F.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)A=U;else if(A=F.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let H=A.uuid,R=T.uuid,k=c[H];k===void 0&&(k={},c[H]=k);let B=k[R];B===void 0&&(B=A.clone(),k[R]=B,T.addEventListener("dispose",_)),A=B}if(A.visible=T.visible,A.wireframe=T.wireframe,w===Pi?A.side=T.shadowSide!==null?T.shadowSide:T.side:A.side=T.shadowSide!==null?T.shadowSide:f[T.side],A.alphaMap=T.alphaMap,A.alphaTest=T.alphaTest,A.map=T.map,A.clipShadows=T.clipShadows,A.clippingPlanes=T.clippingPlanes,A.clipIntersection=T.clipIntersection,A.displacementMap=T.displacementMap,A.displacementScale=T.displacementScale,A.displacementBias=T.displacementBias,A.wireframeLinewidth=T.wireframeLinewidth,A.linewidth=T.linewidth,F.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let H=i.properties.get(A);H.light=F}return A}function y(M,T,F,w,A){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&A===Pi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,M.matrixWorld);let R=t.update(M),k=M.material;if(Array.isArray(k)){let B=R.groups;for(let z=0,Y=B.length;z<Y;z++){let q=B[z],J=k[q.materialIndex];if(J&&J.visible){let ht=x(M,J,w,A);M.onBeforeShadow(i,M,T,F,R,ht,q),i.renderBufferDirect(F,null,R,ht,M,q),M.onAfterShadow(i,M,T,F,R,ht,q)}}}else if(k.visible){let B=x(M,k,w,A);M.onBeforeShadow(i,M,T,F,R,B,null),i.renderBufferDirect(F,null,R,B,M,null),M.onAfterShadow(i,M,T,F,R,B,null)}}let H=M.children;for(let R=0,k=H.length;R<k;R++)y(H[R],T,F,w,A)}function _(M){M.target.removeEventListener("dispose",_);for(let F in c){let w=c[F],A=M.target.uuid;A in w&&(w[A].dispose(),delete w[A])}}}function H1(i,t,e){let n=e.isWebGL2;function s(){let O=!1,it=new Ze,tt=null,ft=new Ze(0,0,0,0);return{setMask:function(ct){tt!==ct&&!O&&(i.colorMask(ct,ct,ct,ct),tt=ct)},setLocked:function(ct){O=ct},setClear:function(ct,Pt,Lt,qt,Jt){Jt===!0&&(ct*=qt,Pt*=qt,Lt*=qt),it.set(ct,Pt,Lt,qt),ft.equals(it)===!1&&(i.clearColor(ct,Pt,Lt,qt),ft.copy(it))},reset:function(){O=!1,tt=null,ft.set(-1,0,0,0)}}}function r(){let O=!1,it=null,tt=null,ft=null;return{setTest:function(ct){ct?te(i.DEPTH_TEST):Yt(i.DEPTH_TEST)},setMask:function(ct){it!==ct&&!O&&(i.depthMask(ct),it=ct)},setFunc:function(ct){if(tt!==ct){switch(ct){case cd:i.depthFunc(i.NEVER);break;case ld:i.depthFunc(i.ALWAYS);break;case hd:i.depthFunc(i.LESS);break;case Jo:i.depthFunc(i.LEQUAL);break;case fd:i.depthFunc(i.EQUAL);break;case ud:i.depthFunc(i.GEQUAL);break;case dd:i.depthFunc(i.GREATER);break;case pd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=ct}},setLocked:function(ct){O=ct},setClear:function(ct){ft!==ct&&(i.clearDepth(ct),ft=ct)},reset:function(){O=!1,it=null,tt=null,ft=null}}}function o(){let O=!1,it=null,tt=null,ft=null,ct=null,Pt=null,Lt=null,qt=null,Jt=null;return{setTest:function(Qt){O||(Qt?te(i.STENCIL_TEST):Yt(i.STENCIL_TEST))},setMask:function(Qt){it!==Qt&&!O&&(i.stencilMask(Qt),it=Qt)},setFunc:function(Qt,se,_e){(tt!==Qt||ft!==se||ct!==_e)&&(i.stencilFunc(Qt,se,_e),tt=Qt,ft=se,ct=_e)},setOp:function(Qt,se,_e){(Pt!==Qt||Lt!==se||qt!==_e)&&(i.stencilOp(Qt,se,_e),Pt=Qt,Lt=se,qt=_e)},setLocked:function(Qt){O=Qt},setClear:function(Qt){Jt!==Qt&&(i.clearStencil(Qt),Jt=Qt)},reset:function(){O=!1,it=null,tt=null,ft=null,ct=null,Pt=null,Lt=null,qt=null,Jt=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,f=new WeakMap,u={},p={},b=new WeakMap,m=[],g=null,d=!1,v=null,x=null,y=null,_=null,M=null,T=null,F=null,w=new jt(0,0,0),A=0,U=!1,H=null,R=null,k=null,B=null,z=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,J=0,ht=i.getParameter(i.VERSION);ht.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(ht)[1]),q=J>=1):ht.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(ht)[1]),q=J>=2);let bt=null,ut={},nt=i.getParameter(i.SCISSOR_BOX),_t=i.getParameter(i.VIEWPORT),kt=new Ze().fromArray(nt),Dt=new Ze().fromArray(_t);function Rt(O,it,tt,ft){let ct=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(O,Pt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<tt;Lt++)n&&(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)?i.texImage3D(it,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(it+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return Pt}let Gt={};Gt[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Gt[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),te(i.DEPTH_TEST),l.setFunc(Jo),ae(!1),N(ah),te(i.CULL_FACE),vt($i);function te(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Yt(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function ie(O,it){return p[O]!==it?(i.bindFramebuffer(O,it),p[O]=it,n&&(O===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=it),O===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=it)),!0):!1}function ot(O,it){let tt=m,ft=!1;if(O)if(tt=b.get(it),tt===void 0&&(tt=[],b.set(it,tt)),O.isWebGLMultipleRenderTargets){let ct=O.texture;if(tt.length!==ct.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,Lt=ct.length;Pt<Lt;Pt++)tt[Pt]=i.COLOR_ATTACHMENT0+Pt;tt.length=ct.length,ft=!0}}else tt[0]!==i.COLOR_ATTACHMENT0&&(tt[0]=i.COLOR_ATTACHMENT0,ft=!0);else tt[0]!==i.BACK&&(tt[0]=i.BACK,ft=!0);ft&&(e.isWebGL2?i.drawBuffers(tt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(tt))}function Ce(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let $t={[Li]:i.FUNC_ADD,[Zu]:i.FUNC_SUBTRACT,[ju]:i.FUNC_REVERSE_SUBTRACT};if(n)$t[fh]=i.MIN,$t[uh]=i.MAX;else{let O=t.get("EXT_blend_minmax");O!==null&&($t[fh]=O.MIN_EXT,$t[uh]=O.MAX_EXT)}let Nt={[br]:i.ZERO,[Ts]:i.ONE,[Ku]:i.SRC_COLOR,[Ki]:i.SRC_ALPHA,[id]:i.SRC_ALPHA_SATURATE,[ed]:i.DST_COLOR,[Qu]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[Ji]:i.ONE_MINUS_SRC_ALPHA,[nd]:i.ONE_MINUS_DST_COLOR,[td]:i.ONE_MINUS_DST_ALPHA,[sd]:i.CONSTANT_COLOR,[rd]:i.ONE_MINUS_CONSTANT_COLOR,[od]:i.CONSTANT_ALPHA,[ad]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(O,it,tt,ft,ct,Pt,Lt,qt,Jt,Qt){if(O===$i){d===!0&&(Yt(i.BLEND),d=!1);return}if(d===!1&&(te(i.BLEND),d=!0),O!==yr){if(O!==v||Qt!==U){if((x!==Li||M!==Li)&&(i.blendEquation(i.FUNC_ADD),x=Li,M=Li),Qt)switch(O){case or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ch:i.blendFunc(i.ONE,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ch:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,_=null,T=null,F=null,w.set(0,0,0),A=0,v=O,U=Qt}return}ct=ct||it,Pt=Pt||tt,Lt=Lt||ft,(it!==x||ct!==M)&&(i.blendEquationSeparate($t[it],$t[ct]),x=it,M=ct),(tt!==y||ft!==_||Pt!==T||Lt!==F)&&(i.blendFuncSeparate(Nt[tt],Nt[ft],Nt[Pt],Nt[Lt]),y=tt,_=ft,T=Pt,F=Lt),(qt.equals(w)===!1||Jt!==A)&&(i.blendColor(qt.r,qt.g,qt.b,Jt),w.copy(qt),A=Jt),v=O,U=!1}function ee(O,it){O.side===zn?Yt(i.CULL_FACE):te(i.CULL_FACE);let tt=O.side===mn;it&&(tt=!tt),ae(tt),O.blending===or&&O.transparent===!1?vt($i):vt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),l.setFunc(O.depthFunc),l.setTest(O.depthTest),l.setMask(O.depthWrite),a.setMask(O.colorWrite);let ft=O.stencilWrite;c.setTest(ft),ft&&(c.setMask(O.stencilWriteMask),c.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),c.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),at(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):Yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(O){H!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),H=O)}function N(O){O!==qu?(te(i.CULL_FACE),O!==R&&(O===ah?i.cullFace(i.BACK):O===Yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Yt(i.CULL_FACE),R=O}function L(O){O!==k&&(q&&i.lineWidth(O),k=O)}function at(O,it,tt){O?(te(i.POLYGON_OFFSET_FILL),(B!==it||z!==tt)&&(i.polygonOffset(it,tt),B=it,z=tt)):Yt(i.POLYGON_OFFSET_FILL)}function wt(O){O?te(i.SCISSOR_TEST):Yt(i.SCISSOR_TEST)}function St(O){O===void 0&&(O=i.TEXTURE0+Y-1),bt!==O&&(i.activeTexture(O),bt=O)}function Tt(O,it,tt){tt===void 0&&(bt===null?tt=i.TEXTURE0+Y-1:tt=bt);let ft=ut[tt];ft===void 0&&(ft={type:void 0,texture:void 0},ut[tt]=ft),(ft.type!==O||ft.texture!==it)&&(bt!==tt&&(i.activeTexture(tt),bt=tt),i.bindTexture(O,it||Gt[O]),ft.type=O,ft.texture=it)}function Ht(){let O=ut[bt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ut(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Bt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Xt(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function P(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function I(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Z(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function E(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function V(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function G(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(O){kt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),kt.copy(O))}function et(O){Dt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Dt.copy(O))}function mt(O,it){let tt=f.get(it);tt===void 0&&(tt=new WeakMap,f.set(it,tt));let ft=tt.get(O);ft===void 0&&(ft=i.getUniformBlockIndex(it,O.name),tt.set(O,ft))}function rt(O,it){let ft=f.get(it).get(O);h.get(it)!==ft&&(i.uniformBlockBinding(it,ft,O.__bindingPointIndex),h.set(it,ft))}function Q(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},bt=null,ut={},p={},b=new WeakMap,m=[],g=null,d=!1,v=null,x=null,y=null,_=null,M=null,T=null,F=null,w=new jt(0,0,0),A=0,U=!1,H=null,R=null,k=null,B=null,z=null,kt.set(0,0,i.canvas.width,i.canvas.height),Dt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:te,disable:Yt,bindFramebuffer:ie,drawBuffers:ot,useProgram:Ce,setBlending:vt,setMaterial:ee,setFlipSided:ae,setCullFace:N,setLineWidth:L,setPolygonOffset:at,setScissorTest:wt,activeTexture:St,bindTexture:Tt,unbindTexture:Ht,compressedTexImage2D:Ut,compressedTexImage3D:Bt,texImage2D:$,texImage3D:G,updateUBOMapping:mt,uniformBlockBinding:rt,texStorage2D:E,texStorage3D:V,texSubImage2D:Xt,texSubImage3D:P,compressedTexSubImage2D:I,compressedTexSubImage3D:Z,scissor:j,viewport:et,reset:Q}}function V1(i,t,e,n,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(N,L){return p?new OffscreenCanvas(N,L):oa("canvas")}function m(N,L,at,wt){let St=1;if((N.width>wt||N.height>wt)&&(St=wt/Math.max(N.width,N.height)),St<1||L===!0)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap){let Tt=L?ra:Math.floor,Ht=Tt(St*N.width),Ut=Tt(St*N.height);f===void 0&&(f=b(Ht,Ut));let Bt=at?b(Ht,Ut):f;return Bt.width=Ht,Bt.height=Ut,Bt.getContext("2d").drawImage(N,0,0,Ht,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+Ht+"x"+Ut+")."),Bt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),N;return N}function g(N){return Wc(N.width)&&Wc(N.height)}function d(N){return a?!1:N.wrapS!==ti||N.wrapT!==ti||N.minFilter!==vn&&N.minFilter!==_n}function v(N,L){return N.generateMipmaps&&L&&N.minFilter!==vn&&N.minFilter!==_n}function x(N){i.generateMipmap(N)}function y(N,L,at,wt,St=!1){if(a===!1)return L;if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Tt=L;if(L===i.RED&&(at===i.FLOAT&&(Tt=i.R32F),at===i.HALF_FLOAT&&(Tt=i.R16F),at===i.UNSIGNED_BYTE&&(Tt=i.R8)),L===i.RED_INTEGER&&(at===i.UNSIGNED_BYTE&&(Tt=i.R8UI),at===i.UNSIGNED_SHORT&&(Tt=i.R16UI),at===i.UNSIGNED_INT&&(Tt=i.R32UI),at===i.BYTE&&(Tt=i.R8I),at===i.SHORT&&(Tt=i.R16I),at===i.INT&&(Tt=i.R32I)),L===i.RG&&(at===i.FLOAT&&(Tt=i.RG32F),at===i.HALF_FLOAT&&(Tt=i.RG16F),at===i.UNSIGNED_BYTE&&(Tt=i.RG8)),L===i.RGBA){let Ht=St?ea:we.getTransfer(wt);at===i.FLOAT&&(Tt=i.RGBA32F),at===i.HALF_FLOAT&&(Tt=i.RGBA16F),at===i.UNSIGNED_BYTE&&(Tt=Ht===ze?i.SRGB8_ALPHA8:i.RGBA8),at===i.UNSIGNED_SHORT_4_4_4_4&&(Tt=i.RGBA4),at===i.UNSIGNED_SHORT_5_5_5_1&&(Tt=i.RGB5_A1)}return(Tt===i.R16F||Tt===i.R32F||Tt===i.RG16F||Tt===i.RG32F||Tt===i.RGBA16F||Tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Tt}function _(N,L,at){return v(N,at)===!0||N.isFramebufferTexture&&N.minFilter!==vn&&N.minFilter!==_n?Math.log2(Math.max(L.width,L.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?L.mipmaps.length:1}function M(N){return N===vn||N===dh||N===rc?i.NEAREST:i.LINEAR}function T(N){let L=N.target;L.removeEventListener("dispose",T),w(L),L.isVideoTexture&&h.delete(L)}function F(N){let L=N.target;L.removeEventListener("dispose",F),U(L)}function w(N){let L=n.get(N);if(L.__webglInit===void 0)return;let at=N.source,wt=u.get(at);if(wt){let St=wt[L.__cacheKey];St.usedTimes--,St.usedTimes===0&&A(N),Object.keys(wt).length===0&&u.delete(at)}n.remove(N)}function A(N){let L=n.get(N);i.deleteTexture(L.__webglTexture);let at=N.source,wt=u.get(at);delete wt[L.__cacheKey],o.memory.textures--}function U(N){let L=N.texture,at=n.get(N),wt=n.get(L);if(wt.__webglTexture!==void 0&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),N.depthTexture&&N.depthTexture.dispose(),N.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(at.__webglFramebuffer[St]))for(let Tt=0;Tt<at.__webglFramebuffer[St].length;Tt++)i.deleteFramebuffer(at.__webglFramebuffer[St][Tt]);else i.deleteFramebuffer(at.__webglFramebuffer[St]);at.__webglDepthbuffer&&i.deleteRenderbuffer(at.__webglDepthbuffer[St])}else{if(Array.isArray(at.__webglFramebuffer))for(let St=0;St<at.__webglFramebuffer.length;St++)i.deleteFramebuffer(at.__webglFramebuffer[St]);else i.deleteFramebuffer(at.__webglFramebuffer);if(at.__webglDepthbuffer&&i.deleteRenderbuffer(at.__webglDepthbuffer),at.__webglMultisampledFramebuffer&&i.deleteFramebuffer(at.__webglMultisampledFramebuffer),at.__webglColorRenderbuffer)for(let St=0;St<at.__webglColorRenderbuffer.length;St++)at.__webglColorRenderbuffer[St]&&i.deleteRenderbuffer(at.__webglColorRenderbuffer[St]);at.__webglDepthRenderbuffer&&i.deleteRenderbuffer(at.__webglDepthRenderbuffer)}if(N.isWebGLMultipleRenderTargets)for(let St=0,Tt=L.length;St<Tt;St++){let Ht=n.get(L[St]);Ht.__webglTexture&&(i.deleteTexture(Ht.__webglTexture),o.memory.textures--),n.remove(L[St])}n.remove(L),n.remove(N)}let H=0;function R(){H=0}function k(){let N=H;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),H+=1,N}function B(N){let L=[];return L.push(N.wrapS),L.push(N.wrapT),L.push(N.wrapR||0),L.push(N.magFilter),L.push(N.minFilter),L.push(N.anisotropy),L.push(N.internalFormat),L.push(N.format),L.push(N.type),L.push(N.generateMipmaps),L.push(N.premultiplyAlpha),L.push(N.flipY),L.push(N.unpackAlignment),L.push(N.colorSpace),L.join()}function z(N,L){let at=n.get(N);if(N.isVideoTexture&&ee(N),N.isRenderTargetTexture===!1&&N.version>0&&at.__version!==N.version){let wt=N.image;if(wt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{kt(at,N,L);return}}e.bindTexture(i.TEXTURE_2D,at.__webglTexture,i.TEXTURE0+L)}function Y(N,L){let at=n.get(N);if(N.version>0&&at.__version!==N.version){kt(at,N,L);return}e.bindTexture(i.TEXTURE_2D_ARRAY,at.__webglTexture,i.TEXTURE0+L)}function q(N,L){let at=n.get(N);if(N.version>0&&at.__version!==N.version){kt(at,N,L);return}e.bindTexture(i.TEXTURE_3D,at.__webglTexture,i.TEXTURE0+L)}function J(N,L){let at=n.get(N);if(N.version>0&&at.__version!==N.version){Dt(at,N,L);return}e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture,i.TEXTURE0+L)}let ht={[Hc]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Vc]:i.MIRRORED_REPEAT},bt={[vn]:i.NEAREST,[dh]:i.NEAREST_MIPMAP_NEAREST,[rc]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[wd]:i.LINEAR_MIPMAP_NEAREST,[Yr]:i.LINEAR_MIPMAP_LINEAR},ut={[Nd]:i.NEVER,[Bd]:i.ALWAYS,[Ud]:i.LESS,[Kf]:i.LEQUAL,[zd]:i.EQUAL,[Fd]:i.GEQUAL,[Od]:i.GREATER,[kd]:i.NOTEQUAL};function nt(N,L,at){if(at?(i.texParameteri(N,i.TEXTURE_WRAP_S,ht[L.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,ht[L.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,ht[L.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,bt[L.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,bt[L.minFilter])):(i.texParameteri(N,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(N,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(L.wrapS!==ti||L.wrapT!==ti)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(N,i.TEXTURE_MAG_FILTER,M(L.magFilter)),i.texParameteri(N,i.TEXTURE_MIN_FILTER,M(L.minFilter)),L.minFilter!==vn&&L.minFilter!==_n&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),L.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,ut[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let wt=t.get("EXT_texture_filter_anisotropic");if(L.magFilter===vn||L.minFilter!==rc&&L.minFilter!==Yr||L.type===Yi&&t.has("OES_texture_float_linear")===!1||a===!1&&L.type===_s&&t.has("OES_texture_half_float_linear")===!1)return;(L.anisotropy>1||n.get(L).__currentAnisotropy)&&(i.texParameterf(N,wt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy)}}function _t(N,L){let at=!1;N.__webglInit===void 0&&(N.__webglInit=!0,L.addEventListener("dispose",T));let wt=L.source,St=u.get(wt);St===void 0&&(St={},u.set(wt,St));let Tt=B(L);if(Tt!==N.__cacheKey){St[Tt]===void 0&&(St[Tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,at=!0),St[Tt].usedTimes++;let Ht=St[N.__cacheKey];Ht!==void 0&&(St[N.__cacheKey].usedTimes--,Ht.usedTimes===0&&A(L)),N.__cacheKey=Tt,N.__webglTexture=St[Tt].texture}return at}function kt(N,L,at){let wt=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(wt=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(wt=i.TEXTURE_3D);let St=_t(N,L),Tt=L.source;e.bindTexture(wt,N.__webglTexture,i.TEXTURE0+at);let Ht=n.get(Tt);if(Tt.version!==Ht.__version||St===!0){e.activeTexture(i.TEXTURE0+at);let Ut=we.getPrimaries(we.workingColorSpace),Bt=L.colorSpace===Gn?null:we.getPrimaries(L.colorSpace),Xt=L.colorSpace===Gn||Ut===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let P=d(L)&&g(L.image)===!1,I=m(L.image,P,!1,s.maxTextureSize);I=ae(L,I);let Z=g(I)||a,E=r.convert(L.format,L.colorSpace),V=r.convert(L.type),$=y(L.internalFormat,E,V,L.colorSpace,L.isVideoTexture);nt(wt,L,Z);let G,j=L.mipmaps,et=a&&L.isVideoTexture!==!0&&$!==$f,mt=Ht.__version===void 0||St===!0,rt=_(L,I,Z);if(L.isDepthTexture)$=i.DEPTH_COMPONENT,a?L.type===Yi?$=i.DEPTH_COMPONENT32F:L.type===pi?$=i.DEPTH_COMPONENT24:L.type===ys?$=i.DEPTH24_STENCIL8:$=i.DEPTH_COMPONENT16:L.type===Yi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),L.format===bs&&$===i.DEPTH_COMPONENT&&L.type!==Ml&&L.type!==pi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),L.type=pi,V=r.convert(L.type)),L.format===fr&&$===i.DEPTH_COMPONENT&&($=i.DEPTH_STENCIL,L.type!==ys&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),L.type=ys,V=r.convert(L.type))),mt&&(et?e.texStorage2D(i.TEXTURE_2D,1,$,I.width,I.height):e.texImage2D(i.TEXTURE_2D,0,$,I.width,I.height,0,E,V,null));else if(L.isDataTexture)if(j.length>0&&Z){et&&mt&&e.texStorage2D(i.TEXTURE_2D,rt,$,j[0].width,j[0].height);for(let Q=0,O=j.length;Q<O;Q++)G=j[Q],et?e.texSubImage2D(i.TEXTURE_2D,Q,0,0,G.width,G.height,E,V,G.data):e.texImage2D(i.TEXTURE_2D,Q,$,G.width,G.height,0,E,V,G.data);L.generateMipmaps=!1}else et?(mt&&e.texStorage2D(i.TEXTURE_2D,rt,$,I.width,I.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,I.width,I.height,E,V,I.data)):e.texImage2D(i.TEXTURE_2D,0,$,I.width,I.height,0,E,V,I.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){et&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rt,$,j[0].width,j[0].height,I.depth);for(let Q=0,O=j.length;Q<O;Q++)G=j[Q],L.format!==ei?E!==null?et?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,G.width,G.height,I.depth,E,G.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,$,G.width,G.height,I.depth,0,G.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,G.width,G.height,I.depth,E,V,G.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,$,G.width,G.height,I.depth,0,E,V,G.data)}else{et&&mt&&e.texStorage2D(i.TEXTURE_2D,rt,$,j[0].width,j[0].height);for(let Q=0,O=j.length;Q<O;Q++)G=j[Q],L.format!==ei?E!==null?et?e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,G.width,G.height,E,G.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,$,G.width,G.height,0,G.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?e.texSubImage2D(i.TEXTURE_2D,Q,0,0,G.width,G.height,E,V,G.data):e.texImage2D(i.TEXTURE_2D,Q,$,G.width,G.height,0,E,V,G.data)}else if(L.isDataArrayTexture)et?(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rt,$,I.width,I.height,I.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,I.width,I.height,I.depth,E,V,I.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,$,I.width,I.height,I.depth,0,E,V,I.data);else if(L.isData3DTexture)et?(mt&&e.texStorage3D(i.TEXTURE_3D,rt,$,I.width,I.height,I.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,I.width,I.height,I.depth,E,V,I.data)):e.texImage3D(i.TEXTURE_3D,0,$,I.width,I.height,I.depth,0,E,V,I.data);else if(L.isFramebufferTexture){if(mt)if(et)e.texStorage2D(i.TEXTURE_2D,rt,$,I.width,I.height);else{let Q=I.width,O=I.height;for(let it=0;it<rt;it++)e.texImage2D(i.TEXTURE_2D,it,$,Q,O,0,E,V,null),Q>>=1,O>>=1}}else if(j.length>0&&Z){et&&mt&&e.texStorage2D(i.TEXTURE_2D,rt,$,j[0].width,j[0].height);for(let Q=0,O=j.length;Q<O;Q++)G=j[Q],et?e.texSubImage2D(i.TEXTURE_2D,Q,0,0,E,V,G):e.texImage2D(i.TEXTURE_2D,Q,$,E,V,G);L.generateMipmaps=!1}else et?(mt&&e.texStorage2D(i.TEXTURE_2D,rt,$,I.width,I.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,E,V,I)):e.texImage2D(i.TEXTURE_2D,0,$,E,V,I);v(L,Z)&&x(wt),Ht.__version=Tt.version,L.onUpdate&&L.onUpdate(L)}N.__version=L.version}function Dt(N,L,at){if(L.image.length!==6)return;let wt=_t(N,L),St=L.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+at);let Tt=n.get(St);if(St.version!==Tt.__version||wt===!0){e.activeTexture(i.TEXTURE0+at);let Ht=we.getPrimaries(we.workingColorSpace),Ut=L.colorSpace===Gn?null:we.getPrimaries(L.colorSpace),Bt=L.colorSpace===Gn||Ht===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let Xt=L.isCompressedTexture||L.image[0].isCompressedTexture,P=L.image[0]&&L.image[0].isDataTexture,I=[];for(let Q=0;Q<6;Q++)!Xt&&!P?I[Q]=m(L.image[Q],!1,!0,s.maxCubemapSize):I[Q]=P?L.image[Q].image:L.image[Q],I[Q]=ae(L,I[Q]);let Z=I[0],E=g(Z)||a,V=r.convert(L.format,L.colorSpace),$=r.convert(L.type),G=y(L.internalFormat,V,$,L.colorSpace),j=a&&L.isVideoTexture!==!0,et=Tt.__version===void 0||wt===!0,mt=_(L,Z,E);nt(i.TEXTURE_CUBE_MAP,L,E);let rt;if(Xt){j&&et&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,G,Z.width,Z.height);for(let Q=0;Q<6;Q++){rt=I[Q].mipmaps;for(let O=0;O<rt.length;O++){let it=rt[O];L.format!==ei?V!==null?j?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,O,0,0,it.width,it.height,V,it.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,O,G,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,O,0,0,it.width,it.height,V,$,it.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,O,G,it.width,it.height,0,V,$,it.data)}}}else{rt=L.mipmaps,j&&et&&(rt.length>0&&mt++,e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,G,I[0].width,I[0].height));for(let Q=0;Q<6;Q++)if(P){j?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,I[Q].width,I[Q].height,V,$,I[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,G,I[Q].width,I[Q].height,0,V,$,I[Q].data);for(let O=0;O<rt.length;O++){let tt=rt[O].image[Q].image;j?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,O+1,0,0,tt.width,tt.height,V,$,tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,O+1,G,tt.width,tt.height,0,V,$,tt.data)}}else{j?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,V,$,I[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,G,V,$,I[Q]);for(let O=0;O<rt.length;O++){let it=rt[O];j?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,O+1,0,0,V,$,it.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,O+1,G,V,$,it.image[Q])}}}v(L,E)&&x(i.TEXTURE_CUBE_MAP),Tt.__version=St.version,L.onUpdate&&L.onUpdate(L)}N.__version=L.version}function Rt(N,L,at,wt,St,Tt){let Ht=r.convert(at.format,at.colorSpace),Ut=r.convert(at.type),Bt=y(at.internalFormat,Ht,Ut,at.colorSpace);if(!n.get(L).__hasExternalTextures){let P=Math.max(1,L.width>>Tt),I=Math.max(1,L.height>>Tt);St===i.TEXTURE_3D||St===i.TEXTURE_2D_ARRAY?e.texImage3D(St,Tt,Bt,P,I,L.depth,0,Ht,Ut,null):e.texImage2D(St,Tt,Bt,P,I,0,Ht,Ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),vt(L)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,St,n.get(at).__webglTexture,0,Nt(L)):(St===i.TEXTURE_2D||St>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,wt,St,n.get(at).__webglTexture,Tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(N,L,at){if(i.bindRenderbuffer(i.RENDERBUFFER,N),L.depthBuffer&&!L.stencilBuffer){let wt=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(at||vt(L)){let St=L.depthTexture;St&&St.isDepthTexture&&(St.type===Yi?wt=i.DEPTH_COMPONENT32F:St.type===pi&&(wt=i.DEPTH_COMPONENT24));let Tt=Nt(L);vt(L)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,wt,L.width,L.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,wt,L.width,L.height)}else i.renderbufferStorage(i.RENDERBUFFER,wt,L.width,L.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,N)}else if(L.depthBuffer&&L.stencilBuffer){let wt=Nt(L);at&&vt(L)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,i.DEPTH24_STENCIL8,L.width,L.height):vt(L)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,i.DEPTH24_STENCIL8,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,N)}else{let wt=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let St=0;St<wt.length;St++){let Tt=wt[St],Ht=r.convert(Tt.format,Tt.colorSpace),Ut=r.convert(Tt.type),Bt=y(Tt.internalFormat,Ht,Ut,Tt.colorSpace),Xt=Nt(L);at&&vt(L)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Bt,L.width,L.height):vt(L)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt,Bt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(N,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(L.depthTexture).__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),z(L.depthTexture,0);let wt=n.get(L.depthTexture).__webglTexture,St=Nt(L);if(L.depthTexture.format===bs)vt(L)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,wt,0,St):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,wt,0);else if(L.depthTexture.format===fr)vt(L)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,wt,0,St):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,wt,0);else throw new Error("Unknown depthTexture format")}function Yt(N){let L=n.get(N),at=N.isWebGLCubeRenderTarget===!0;if(N.depthTexture&&!L.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");te(L.__webglFramebuffer,N)}else if(at){L.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[wt]),L.__webglDepthbuffer[wt]=i.createRenderbuffer(),Gt(L.__webglDepthbuffer[wt],N,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer=i.createRenderbuffer(),Gt(L.__webglDepthbuffer,N,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(N,L,at){let wt=n.get(N);L!==void 0&&Rt(wt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),at!==void 0&&Yt(N)}function ot(N){let L=N.texture,at=n.get(N),wt=n.get(L);N.addEventListener("dispose",F),N.isWebGLMultipleRenderTargets!==!0&&(wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture()),wt.__version=L.version,o.memory.textures++);let St=N.isWebGLCubeRenderTarget===!0,Tt=N.isWebGLMultipleRenderTargets===!0,Ht=g(N)||a;if(St){at.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(a&&L.mipmaps&&L.mipmaps.length>0){at.__webglFramebuffer[Ut]=[];for(let Bt=0;Bt<L.mipmaps.length;Bt++)at.__webglFramebuffer[Ut][Bt]=i.createFramebuffer()}else at.__webglFramebuffer[Ut]=i.createFramebuffer()}else{if(a&&L.mipmaps&&L.mipmaps.length>0){at.__webglFramebuffer=[];for(let Ut=0;Ut<L.mipmaps.length;Ut++)at.__webglFramebuffer[Ut]=i.createFramebuffer()}else at.__webglFramebuffer=i.createFramebuffer();if(Tt)if(s.drawBuffers){let Ut=N.texture;for(let Bt=0,Xt=Ut.length;Bt<Xt;Bt++){let P=n.get(Ut[Bt]);P.__webglTexture===void 0&&(P.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&N.samples>0&&vt(N)===!1){let Ut=Tt?L:[L];at.__webglMultisampledFramebuffer=i.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Bt=0;Bt<Ut.length;Bt++){let Xt=Ut[Bt];at.__webglColorRenderbuffer[Bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,at.__webglColorRenderbuffer[Bt]);let P=r.convert(Xt.format,Xt.colorSpace),I=r.convert(Xt.type),Z=y(Xt.internalFormat,P,I,Xt.colorSpace,N.isXRRenderTarget===!0),E=Nt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,E,Z,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,at.__webglColorRenderbuffer[Bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(at.__webglDepthRenderbuffer=i.createRenderbuffer(),Gt(at.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,wt.__webglTexture),nt(i.TEXTURE_CUBE_MAP,L,Ht);for(let Ut=0;Ut<6;Ut++)if(a&&L.mipmaps&&L.mipmaps.length>0)for(let Bt=0;Bt<L.mipmaps.length;Bt++)Rt(at.__webglFramebuffer[Ut][Bt],N,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Bt);else Rt(at.__webglFramebuffer[Ut],N,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);v(L,Ht)&&x(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){let Ut=N.texture;for(let Bt=0,Xt=Ut.length;Bt<Xt;Bt++){let P=Ut[Bt],I=n.get(P);e.bindTexture(i.TEXTURE_2D,I.__webglTexture),nt(i.TEXTURE_2D,P,Ht),Rt(at.__webglFramebuffer,N,P,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,0),v(P,Ht)&&x(i.TEXTURE_2D)}e.unbindTexture()}else{let Ut=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(a?Ut=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Ut,wt.__webglTexture),nt(Ut,L,Ht),a&&L.mipmaps&&L.mipmaps.length>0)for(let Bt=0;Bt<L.mipmaps.length;Bt++)Rt(at.__webglFramebuffer[Bt],N,L,i.COLOR_ATTACHMENT0,Ut,Bt);else Rt(at.__webglFramebuffer,N,L,i.COLOR_ATTACHMENT0,Ut,0);v(L,Ht)&&x(Ut),e.unbindTexture()}N.depthBuffer&&Yt(N)}function Ce(N){let L=g(N)||a,at=N.isWebGLMultipleRenderTargets===!0?N.texture:[N.texture];for(let wt=0,St=at.length;wt<St;wt++){let Tt=at[wt];if(v(Tt,L)){let Ht=N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ut=n.get(Tt).__webglTexture;e.bindTexture(Ht,Ut),x(Ht),e.unbindTexture()}}}function $t(N){if(a&&N.samples>0&&vt(N)===!1){let L=N.isWebGLMultipleRenderTargets?N.texture:[N.texture],at=N.width,wt=N.height,St=i.COLOR_BUFFER_BIT,Tt=[],Ht=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(N),Bt=N.isWebGLMultipleRenderTargets===!0;if(Bt)for(let Xt=0;Xt<L.length;Xt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Xt=0;Xt<L.length;Xt++){Tt.push(i.COLOR_ATTACHMENT0+Xt),N.depthBuffer&&Tt.push(Ht);let P=Ut.__ignoreDepthValues!==void 0?Ut.__ignoreDepthValues:!1;if(P===!1&&(N.depthBuffer&&(St|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&(St|=i.STENCIL_BUFFER_BIT)),Bt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Xt]),P===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ht]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ht])),Bt){let I=n.get(L[Xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,at,wt,0,0,at,wt,St,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Tt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Bt)for(let Xt=0;Xt<L.length;Xt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Xt]);let P=n.get(L[Xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,P,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}}function Nt(N){return Math.min(s.maxSamples,N.samples)}function vt(N){let L=n.get(N);return a&&N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function ee(N){let L=o.render.frame;h.get(N)!==L&&(h.set(N,L),N.update())}function ae(N,L){let at=N.colorSpace,wt=N.format,St=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||N.format===Gc||at!==ni&&at!==Gn&&(we.getTransfer(at)===ze?a===!1?t.has("EXT_sRGB")===!0&&wt===ei?(N.format=Gc,N.minFilter=_n,N.generateMipmaps=!1):L=aa.sRGBToLinear(L):(wt!==ei||St!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),L}this.allocateTextureUnit=k,this.resetTextureUnits=R,this.setTexture2D=z,this.setTexture2DArray=Y,this.setTexture3D=q,this.setTextureCube=J,this.rebindTextures=ie,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=Ce,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=vt}function G1(i,t,e){let n=e.isWebGL2;function s(r,o=Gn){let a,l=we.getTransfer(o);if(r===ji)return i.UNSIGNED_BYTE;if(r===Gf)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Wf)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Sd)return i.BYTE;if(r===Ed)return i.SHORT;if(r===Ml)return i.UNSIGNED_SHORT;if(r===Vf)return i.INT;if(r===pi)return i.UNSIGNED_INT;if(r===Yi)return i.FLOAT;if(r===_s)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Td)return i.ALPHA;if(r===ei)return i.RGBA;if(r===Ad)return i.LUMINANCE;if(r===Rd)return i.LUMINANCE_ALPHA;if(r===bs)return i.DEPTH_COMPONENT;if(r===fr)return i.DEPTH_STENCIL;if(r===Gc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Cd)return i.RED;if(r===Xf)return i.RED_INTEGER;if(r===Pd)return i.RG;if(r===qf)return i.RG_INTEGER;if(r===Yf)return i.RGBA_INTEGER;if(r===oc||r===ac||r===cc||r===lc)if(l===ze)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===oc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ac)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===cc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===lc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===oc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ac)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===cc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===lc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ph||r===mh||r===gh||r===xh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===ph)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===mh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===gh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===xh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===$f)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===yh||r===bh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===yh)return l===ze?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===bh)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===vh||r===_h||r===Mh||r===wh||r===Sh||r===Eh||r===Th||r===Ah||r===Rh||r===Ch||r===Ph||r===Lh||r===Ih||r===Dh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===vh)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===_h)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Mh)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===wh)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Sh)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Eh)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Th)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ah)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Rh)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ch)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ph)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Lh)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ih)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Dh)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===hc||r===Nh||r===Uh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===hc)return l===ze?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Nh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Uh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ld||r===zh||r===Oh||r===kh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===hc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===zh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Oh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===kh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ys?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var nl=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},wn=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},W1={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let m of t.hand.values()){let g=e.getJointPose(m,n),d=this._getHandJoint(c,m);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,b=.005;c.inputState.pinching&&u>p+b?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-b&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(W1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},il=class extends gi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,b=null,m=e.getContextAttributes(),g=null,d=null,v=[],x=[],y=new Kt,_=null,M=new Mn;M.layers.enable(1),M.viewport=new Ze;let T=new Mn;T.layers.enable(2),T.viewport=new Ze;let F=[M,T],w=new nl;w.layers.enable(1),w.layers.enable(2);let A=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let _t=v[nt];return _t===void 0&&(_t=new qr,v[nt]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(nt){let _t=v[nt];return _t===void 0&&(_t=new qr,v[nt]=_t),_t.getGripSpace()},this.getHand=function(nt){let _t=v[nt];return _t===void 0&&(_t=new qr,v[nt]=_t),_t.getHandSpace()};function H(nt){let _t=x.indexOf(nt.inputSource);if(_t===-1)return;let kt=v[_t];kt!==void 0&&(kt.update(nt.inputSource,nt.frame,c||o),kt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function R(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",k);for(let nt=0;nt<v.length;nt++){let _t=x[nt];_t!==null&&(x[nt]=null,v[nt].disconnect(_t))}A=null,U=null,t.setRenderTarget(g),p=null,u=null,f=null,s=null,d=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",R),s.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(y),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let _t={antialias:s.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new Rn(p.framebufferWidth,p.framebufferHeight,{format:ei,type:ji,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let _t=null,kt=null,Dt=null;m.depth&&(Dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=m.stencil?fr:bs,kt=m.stencil?ys:pi);let Rt={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(Rt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),d=new Rn(u.textureWidth,u.textureHeight,{format:ei,type:ji,depthTexture:new mr(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});let Gt=t.properties.get(d);Gt.__ignoreDepthValues=u.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function k(nt){for(let _t=0;_t<nt.removed.length;_t++){let kt=nt.removed[_t],Dt=x.indexOf(kt);Dt>=0&&(x[Dt]=null,v[Dt].disconnect(kt))}for(let _t=0;_t<nt.added.length;_t++){let kt=nt.added[_t],Dt=x.indexOf(kt);if(Dt===-1){for(let Gt=0;Gt<v.length;Gt++)if(Gt>=x.length){x.push(kt),Dt=Gt;break}else if(x[Gt]===null){x[Gt]=kt,Dt=Gt;break}if(Dt===-1)break}let Rt=v[Dt];Rt&&Rt.connect(kt)}}let B=new W,z=new W;function Y(nt,_t,kt){B.setFromMatrixPosition(_t.matrixWorld),z.setFromMatrixPosition(kt.matrixWorld);let Dt=B.distanceTo(z),Rt=_t.projectionMatrix.elements,Gt=kt.projectionMatrix.elements,te=Rt[14]/(Rt[10]-1),Yt=Rt[14]/(Rt[10]+1),ie=(Rt[9]+1)/Rt[5],ot=(Rt[9]-1)/Rt[5],Ce=(Rt[8]-1)/Rt[0],$t=(Gt[8]+1)/Gt[0],Nt=te*Ce,vt=te*$t,ee=Dt/(-Ce+$t),ae=ee*-Ce;_t.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(ae),nt.translateZ(ee),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert();let N=te+ee,L=Yt+ee,at=Nt-ae,wt=vt+(Dt-ae),St=ie*Yt/L*N,Tt=ot*Yt/L*N;nt.projectionMatrix.makePerspective(at,wt,St,Tt,N,L),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}function q(nt,_t){_t===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(_t.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;w.near=T.near=M.near=nt.near,w.far=T.far=M.far=nt.far,(A!==w.near||U!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),A=w.near,U=w.far);let _t=nt.parent,kt=w.cameras;q(w,_t);for(let Dt=0;Dt<kt.length;Dt++)q(kt[Dt],_t);kt.length===2?Y(w,M,T):w.projectionMatrix.copy(M.projectionMatrix),J(nt,w,_t)};function J(nt,_t,kt){kt===null?nt.matrix.copy(_t.matrixWorld):(nt.matrix.copy(kt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(_t.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(_t.projectionMatrix),nt.projectionMatrixInverse.copy(_t.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=$r*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(nt){l=nt,u!==null&&(u.fixedFoveation=nt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=nt)};let ht=null;function bt(nt,_t){if(h=_t.getViewerPose(c||o),b=_t,h!==null){let kt=h.views;p!==null&&(t.setRenderTargetFramebuffer(d,p.framebuffer),t.setRenderTarget(d));let Dt=!1;kt.length!==w.cameras.length&&(w.cameras.length=0,Dt=!0);for(let Rt=0;Rt<kt.length;Rt++){let Gt=kt[Rt],te=null;if(p!==null)te=p.getViewport(Gt);else{let ie=f.getViewSubImage(u,Gt);te=ie.viewport,Rt===0&&(t.setRenderTargetTextures(d,ie.colorTexture,u.ignoreDepthValues?void 0:ie.depthStencilTexture),t.setRenderTarget(d))}let Yt=F[Rt];Yt===void 0&&(Yt=new Mn,Yt.layers.enable(Rt),Yt.viewport=new Ze,F[Rt]=Yt),Yt.matrix.fromArray(Gt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Gt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(te.x,te.y,te.width,te.height),Rt===0&&(w.matrix.copy(Yt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Dt===!0&&w.cameras.push(Yt)}}for(let kt=0;kt<v.length;kt++){let Dt=x[kt],Rt=v[kt];Dt!==null&&Rt!==void 0&&Rt.update(Dt,_t,c||o)}ht&&ht(nt,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),b=null}let ut=new nu;ut.setAnimationLoop(bt),this.setAnimationLoop=function(nt){ht=nt},this.dispose=function(){}}};function X1(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,eu(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,v,x,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),f(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),u(g,d),d.isMeshPhysicalMaterial&&p(g,d,y)):d.isMeshMatcapMaterial?(r(g,d),b(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),m(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,v,x):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===mn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===mn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let v=t.get(d).envMap;if(v&&(g.envMap.value=v,g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap){g.lightMap.value=d.lightMap;let x=i._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=d.lightMapIntensity*x,e(d.lightMap,g.lightMapTransform)}d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,v,x){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*v,g.scale.value=x*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),t.get(d).envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,v){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===mn&&g.clearcoatNormalScale.value.negate())),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function b(g,d){d.matcap&&(g.matcap.value=d.matcap)}function m(g,d){let v=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function q1(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,x){let y=x.program;n.uniformBlockBinding(v,y)}function c(v,x){let y=s[v.id];y===void 0&&(b(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",g));let _=x.program;n.updateUBOMapping(v,_);let M=t.render.frame;r[v.id]!==M&&(u(v),r[v.id]=M)}function h(v){let x=f();v.__bindingPointIndex=x;let y=i.createBuffer(),_=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,_,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let x=s[v.id],y=v.uniforms,_=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let M=0,T=y.length;M<T;M++){let F=Array.isArray(y[M])?y[M]:[y[M]];for(let w=0,A=F.length;w<A;w++){let U=F[w];if(p(U,M,w,_)===!0){let H=U.__offset,R=Array.isArray(U.value)?U.value:[U.value],k=0;for(let B=0;B<R.length;B++){let z=R[B],Y=m(z);typeof z=="number"||typeof z=="boolean"?(U.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,H+k,U.__data)):z.isMatrix3?(U.__data[0]=z.elements[0],U.__data[1]=z.elements[1],U.__data[2]=z.elements[2],U.__data[3]=0,U.__data[4]=z.elements[3],U.__data[5]=z.elements[4],U.__data[6]=z.elements[5],U.__data[7]=0,U.__data[8]=z.elements[6],U.__data[9]=z.elements[7],U.__data[10]=z.elements[8],U.__data[11]=0):(z.toArray(U.__data,k),k+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,x,y,_){let M=v.value,T=x+"_"+y;if(_[T]===void 0)return typeof M=="number"||typeof M=="boolean"?_[T]=M:_[T]=M.clone(),!0;{let F=_[T];if(typeof M=="number"||typeof M=="boolean"){if(F!==M)return _[T]=M,!0}else if(F.equals(M)===!1)return F.copy(M),!0}return!1}function b(v){let x=v.uniforms,y=0,_=16;for(let T=0,F=x.length;T<F;T++){let w=Array.isArray(x[T])?x[T]:[x[T]];for(let A=0,U=w.length;A<U;A++){let H=w[A],R=Array.isArray(H.value)?H.value:[H.value];for(let k=0,B=R.length;k<B;k++){let z=R[k],Y=m(z),q=y%_;q!==0&&_-q<Y.boundary&&(y+=_-q),H.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=Y.storage}}}let M=y%_;return M>0&&(y+=_-M),v.__size=y,v.__cache={},this}function m(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function g(v){let x=v.target;x.removeEventListener("dispose",g);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function d(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Qr=class{constructor(t={}){let{canvas:e=ep(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let u;n!==null?u=n.getContextAttributes().alpha:u=o;let p=new Uint32Array(4),b=new Int32Array(4),m=null,g=null,d=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=on,this._useLegacyLights=!1,this.toneMapping=Zi,this.toneMappingExposure=1;let x=this,y=!1,_=0,M=0,T=null,F=-1,w=null,A=new Ze,U=new Ze,H=null,R=new jt(0),k=0,B=e.width,z=e.height,Y=1,q=null,J=null,ht=new Ze(0,0,B,z),bt=new Ze(0,0,B,z),ut=!1,nt=new Kr,_t=!1,kt=!1,Dt=null,Rt=new be,Gt=new Kt,te=new W,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ie(){return T===null?Y:1}let ot=n;function Ce(D,st){for(let pt=0;pt<D.length;pt++){let dt=D[pt],lt=e.getContext(dt,st);if(lt!==null)return lt}return null}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",O,!1),e.addEventListener("webglcontextcreationerror",it,!1),ot===null){let st=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&st.shift(),ot=Ce(st,D),ot===null)throw Ce(st)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ot instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ot.getShaderPrecisionFormat===void 0&&(ot.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let $t,Nt,vt,ee,ae,N,L,at,wt,St,Tt,Ht,Ut,Bt,Xt,P,I,Z,E,V,$,G,j,et;function mt(){$t=new fg(ot),Nt=new rg(ot,$t,t),$t.init(Nt),G=new G1(ot,$t,Nt),vt=new H1(ot,$t,Nt),ee=new pg(ot),ae=new C1,N=new V1(ot,$t,vt,ae,Nt,G,ee),L=new ag(x),at=new hg(x),wt=new Mp(ot,Nt),j=new ig(ot,$t,wt,Nt),St=new ug(ot,wt,ee,j),Tt=new yg(ot,St,wt,ee),E=new xg(ot,Nt,N),P=new og(ae),Ht=new R1(x,L,at,$t,Nt,j,P),Ut=new X1(x,ae),Bt=new L1,Xt=new O1($t,Nt),Z=new ng(x,L,at,vt,Tt,u,l),I=new B1(x,Tt,Nt),et=new q1(ot,ee,Nt,vt),V=new sg(ot,$t,ee,Nt),$=new dg(ot,$t,ee,Nt),ee.programs=Ht.programs,x.capabilities=Nt,x.extensions=$t,x.properties=ae,x.renderLists=Bt,x.shadowMap=I,x.state=vt,x.info=ee}mt();let rt=new il(x,ot);this.xr=rt,this.getContext=function(){return ot},this.getContextAttributes=function(){return ot.getContextAttributes()},this.forceContextLoss=function(){let D=$t.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=$t.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(D){D!==void 0&&(Y=D,this.setSize(B,z,!1))},this.getSize=function(D){return D.set(B,z)},this.setSize=function(D,st,pt=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=D,z=st,e.width=Math.floor(D*Y),e.height=Math.floor(st*Y),pt===!0&&(e.style.width=D+"px",e.style.height=st+"px"),this.setViewport(0,0,D,st)},this.getDrawingBufferSize=function(D){return D.set(B*Y,z*Y).floor()},this.setDrawingBufferSize=function(D,st,pt){B=D,z=st,Y=pt,e.width=Math.floor(D*pt),e.height=Math.floor(st*pt),this.setViewport(0,0,D,st)},this.getCurrentViewport=function(D){return D.copy(A)},this.getViewport=function(D){return D.copy(ht)},this.setViewport=function(D,st,pt,dt){D.isVector4?ht.set(D.x,D.y,D.z,D.w):ht.set(D,st,pt,dt),vt.viewport(A.copy(ht).multiplyScalar(Y).floor())},this.getScissor=function(D){return D.copy(bt)},this.setScissor=function(D,st,pt,dt){D.isVector4?bt.set(D.x,D.y,D.z,D.w):bt.set(D,st,pt,dt),vt.scissor(U.copy(bt).multiplyScalar(Y).floor())},this.getScissorTest=function(){return ut},this.setScissorTest=function(D){vt.setScissorTest(ut=D)},this.setOpaqueSort=function(D){q=D},this.setTransparentSort=function(D){J=D},this.getClearColor=function(D){return D.copy(Z.getClearColor())},this.setClearColor=function(){Z.setClearColor.apply(Z,arguments)},this.getClearAlpha=function(){return Z.getClearAlpha()},this.setClearAlpha=function(){Z.setClearAlpha.apply(Z,arguments)},this.clear=function(D=!0,st=!0,pt=!0){let dt=0;if(D){let lt=!1;if(T!==null){let Ft=T.texture.format;lt=Ft===Yf||Ft===qf||Ft===Xf}if(lt){let Ft=T.texture.type,Vt=Ft===ji||Ft===pi||Ft===Ml||Ft===ys||Ft===Gf||Ft===Wf,At=Z.getClearColor(),ne=Z.getClearAlpha(),ce=At.r,re=At.g,oe=At.b;Vt?(p[0]=ce,p[1]=re,p[2]=oe,p[3]=ne,ot.clearBufferuiv(ot.COLOR,0,p)):(b[0]=ce,b[1]=re,b[2]=oe,b[3]=ne,ot.clearBufferiv(ot.COLOR,0,b))}else dt|=ot.COLOR_BUFFER_BIT}st&&(dt|=ot.DEPTH_BUFFER_BIT),pt&&(dt|=ot.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",O,!1),e.removeEventListener("webglcontextcreationerror",it,!1),Bt.dispose(),Xt.dispose(),ae.dispose(),L.dispose(),at.dispose(),Tt.dispose(),j.dispose(),et.dispose(),Ht.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Jt),rt.removeEventListener("sessionend",Qt),Dt&&(Dt.dispose(),Dt=null),se.stop()};function Q(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let D=ee.autoReset,st=I.enabled,pt=I.autoUpdate,dt=I.needsUpdate,lt=I.type;mt(),ee.autoReset=D,I.enabled=st,I.autoUpdate=pt,I.needsUpdate=dt,I.type=lt}function it(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function tt(D){let st=D.target;st.removeEventListener("dispose",tt),ft(st)}function ft(D){ct(D),ae.remove(D)}function ct(D){let st=ae.get(D).programs;st!==void 0&&(st.forEach(function(pt){Ht.releaseProgram(pt)}),D.isShaderMaterial&&Ht.releaseShaderCache(D))}this.renderBufferDirect=function(D,st,pt,dt,lt,Ft){st===null&&(st=Yt);let Vt=lt.isMesh&&lt.matrixWorld.determinant()<0,At=Ge(D,st,pt,dt,lt);vt.setMaterial(dt,Vt);let ne=pt.index,ce=1;if(dt.wireframe===!0){if(ne=St.getWireframeAttribute(pt),ne===void 0)return;ce=2}let re=pt.drawRange,oe=pt.attributes.position,Be=re.start*ce,fn=(re.start+re.count)*ce;Ft!==null&&(Be=Math.max(Be,Ft.start*ce),fn=Math.min(fn,(Ft.start+Ft.count)*ce)),ne!==null?(Be=Math.max(Be,0),fn=Math.min(fn,ne.count)):oe!=null&&(Be=Math.max(Be,0),fn=Math.min(fn,oe.count));let We=fn-Be;if(We<0||We===1/0)return;j.setup(lt,dt,At,pt,ne);let In,Te=V;if(ne!==null&&(In=wt.get(ne),Te=$,Te.setIndex(In)),lt.isMesh)dt.wireframe===!0?(vt.setLineWidth(dt.wireframeLinewidth*ie()),Te.setMode(ot.LINES)):Te.setMode(ot.TRIANGLES);else if(lt.isLine){let fe=dt.linewidth;fe===void 0&&(fe=1),vt.setLineWidth(fe*ie()),lt.isLineSegments?Te.setMode(ot.LINES):lt.isLineLoop?Te.setMode(ot.LINE_LOOP):Te.setMode(ot.LINE_STRIP)}else lt.isPoints?Te.setMode(ot.POINTS):lt.isSprite&&Te.setMode(ot.TRIANGLES);if(lt.isBatchedMesh)Te.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else if(lt.isInstancedMesh)Te.renderInstances(Be,We,lt.count);else if(pt.isInstancedBufferGeometry){let fe=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,as=Math.min(pt.instanceCount,fe);Te.renderInstances(Be,We,as)}else Te.render(Be,We)};function Pt(D,st,pt){D.transparent===!0&&D.side===zn&&D.forceSinglePass===!1?(D.side=mn,D.needsUpdate=!0,gn(D,st,pt),D.side=mi,D.needsUpdate=!0,gn(D,st,pt),D.side=zn):gn(D,st,pt)}this.compile=function(D,st,pt=null){pt===null&&(pt=D),g=Xt.get(pt),g.init(),v.push(g),pt.traverseVisible(function(lt){lt.isLight&&lt.layers.test(st.layers)&&(g.pushLight(lt),lt.castShadow&&g.pushShadow(lt))}),D!==pt&&D.traverseVisible(function(lt){lt.isLight&&lt.layers.test(st.layers)&&(g.pushLight(lt),lt.castShadow&&g.pushShadow(lt))}),g.setupLights(x._useLegacyLights);let dt=new Set;return D.traverse(function(lt){let Ft=lt.material;if(Ft)if(Array.isArray(Ft))for(let Vt=0;Vt<Ft.length;Vt++){let At=Ft[Vt];Pt(At,pt,lt),dt.add(At)}else Pt(Ft,pt,lt),dt.add(Ft)}),v.pop(),g=null,dt},this.compileAsync=function(D,st,pt=null){let dt=this.compile(D,st,pt);return new Promise(lt=>{function Ft(){if(dt.forEach(function(Vt){ae.get(Vt).currentProgram.isReady()&&dt.delete(Vt)}),dt.size===0){lt(D);return}setTimeout(Ft,10)}$t.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let Lt=null;function qt(D){Lt&&Lt(D)}function Jt(){se.stop()}function Qt(){se.start()}let se=new nu;se.setAnimationLoop(qt),typeof self<"u"&&se.setContext(self),this.setAnimationLoop=function(D){Lt=D,rt.setAnimationLoop(D),D===null?se.stop():se.start()},rt.addEventListener("sessionstart",Jt),rt.addEventListener("sessionend",Qt),this.render=function(D,st){if(st!==void 0&&st.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),st.parent===null&&st.matrixWorldAutoUpdate===!0&&st.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(st),st=rt.getCamera()),D.isScene===!0&&D.onBeforeRender(x,D,st,T),g=Xt.get(D,v.length),g.init(),v.push(g),Rt.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),nt.setFromProjectionMatrix(Rt),kt=this.localClippingEnabled,_t=P.init(this.clippingPlanes,kt),m=Bt.get(D,d.length),m.init(),d.push(m),_e(D,st,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(q,J),this.info.render.frame++,_t===!0&&P.beginShadows();let pt=g.state.shadowsArray;if(I.render(pt,D,st),_t===!0&&P.endShadows(),this.info.autoReset===!0&&this.info.reset(),Z.render(m,D),g.setupLights(x._useLegacyLights),st.isArrayCamera){let dt=st.cameras;for(let lt=0,Ft=dt.length;lt<Ft;lt++){let Vt=dt[lt];Me(m,D,Vt,Vt.viewport)}}else Me(m,D,st);T!==null&&(N.updateMultisampleRenderTarget(T),N.updateRenderTargetMipmap(T)),D.isScene===!0&&D.onAfterRender(x,D,st),j.resetDefaultState(),F=-1,w=null,v.pop(),v.length>0?g=v[v.length-1]:g=null,d.pop(),d.length>0?m=d[d.length-1]:m=null};function _e(D,st,pt,dt){if(D.visible===!1)return;if(D.layers.test(st.layers)){if(D.isGroup)pt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(st);else if(D.isLight)g.pushLight(D),D.castShadow&&g.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||nt.intersectsSprite(D)){dt&&te.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Rt);let Vt=Tt.update(D),At=D.material;At.visible&&m.push(D,Vt,At,pt,te.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||nt.intersectsObject(D))){let Vt=Tt.update(D),At=D.material;if(dt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),te.copy(D.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),te.copy(Vt.boundingSphere.center)),te.applyMatrix4(D.matrixWorld).applyMatrix4(Rt)),Array.isArray(At)){let ne=Vt.groups;for(let ce=0,re=ne.length;ce<re;ce++){let oe=ne[ce],Be=At[oe.materialIndex];Be&&Be.visible&&m.push(D,Vt,Be,pt,te.z,oe)}}else At.visible&&m.push(D,Vt,At,pt,te.z,null)}}let Ft=D.children;for(let Vt=0,At=Ft.length;Vt<At;Vt++)_e(Ft[Vt],st,pt,dt)}function Me(D,st,pt,dt){let lt=D.opaque,Ft=D.transmissive,Vt=D.transparent;g.setupLightsView(pt),_t===!0&&P.setGlobalState(x.clippingPlanes,pt),Ft.length>0&&de(lt,Ft,st,pt),dt&&vt.viewport(A.copy(dt)),lt.length>0&&ye(lt,st,pt),Ft.length>0&&ye(Ft,st,pt),Vt.length>0&&ye(Vt,st,pt),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function de(D,st,pt,dt){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;let Ft=Nt.isWebGL2;Dt===null&&(Dt=new Rn(1,1,{generateMipmaps:!0,type:$t.has("EXT_color_buffer_half_float")?_s:ji,minFilter:Yr,samples:Ft?4:0})),x.getDrawingBufferSize(Gt),Ft?Dt.setSize(Gt.x,Gt.y):Dt.setSize(ra(Gt.x),ra(Gt.y));let Vt=x.getRenderTarget();x.setRenderTarget(Dt),x.getClearColor(R),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear();let At=x.toneMapping;x.toneMapping=Zi,ye(D,pt,dt),N.updateMultisampleRenderTarget(Dt),N.updateRenderTargetMipmap(Dt);let ne=!1;for(let ce=0,re=st.length;ce<re;ce++){let oe=st[ce],Be=oe.object,fn=oe.geometry,We=oe.material,In=oe.group;if(We.side===zn&&Be.layers.test(dt.layers)){let Te=We.side;We.side=mn,We.needsUpdate=!0,hn(Be,pt,dt,fn,We,In),We.side=Te,We.needsUpdate=!0,ne=!0}}ne===!0&&(N.updateMultisampleRenderTarget(Dt),N.updateRenderTargetMipmap(Dt)),x.setRenderTarget(Vt),x.setClearColor(R,k),x.toneMapping=At}function ye(D,st,pt){let dt=st.isScene===!0?st.overrideMaterial:null;for(let lt=0,Ft=D.length;lt<Ft;lt++){let Vt=D[lt],At=Vt.object,ne=Vt.geometry,ce=dt===null?Vt.material:dt,re=Vt.group;At.layers.test(pt.layers)&&hn(At,st,pt,ne,ce,re)}}function hn(D,st,pt,dt,lt,Ft){D.onBeforeRender(x,st,pt,dt,lt,Ft),D.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),lt.onBeforeRender(x,st,pt,dt,D,Ft),lt.transparent===!0&&lt.side===zn&&lt.forceSinglePass===!1?(lt.side=mn,lt.needsUpdate=!0,x.renderBufferDirect(pt,st,dt,lt,D,Ft),lt.side=mi,lt.needsUpdate=!0,x.renderBufferDirect(pt,st,dt,lt,D,Ft),lt.side=zn):x.renderBufferDirect(pt,st,dt,lt,D,Ft),D.onAfterRender(x,st,pt,dt,lt,Ft)}function gn(D,st,pt){st.isScene!==!0&&(st=Yt);let dt=ae.get(D),lt=g.state.lights,Ft=g.state.shadowsArray,Vt=lt.state.version,At=Ht.getParameters(D,lt.state,Ft,st,pt),ne=Ht.getProgramCacheKey(At),ce=dt.programs;dt.environment=D.isMeshStandardMaterial?st.environment:null,dt.fog=st.fog,dt.envMap=(D.isMeshStandardMaterial?at:L).get(D.envMap||dt.environment),ce===void 0&&(D.addEventListener("dispose",tt),ce=new Map,dt.programs=ce);let re=ce.get(ne);if(re!==void 0){if(dt.currentProgram===re&&dt.lightsStateVersion===Vt)return Le(D,At),re}else At.uniforms=Ht.getUniforms(D),D.onBuild(pt,At,x),D.onBeforeCompile(At,x),re=Ht.acquireProgram(At,ne),ce.set(ne,re),dt.uniforms=At.uniforms;let oe=dt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(oe.clippingPlanes=P.uniform),Le(D,At),dt.needsLights=Ee(D),dt.lightsStateVersion=Vt,dt.needsLights&&(oe.ambientLightColor.value=lt.state.ambient,oe.lightProbe.value=lt.state.probe,oe.directionalLights.value=lt.state.directional,oe.directionalLightShadows.value=lt.state.directionalShadow,oe.spotLights.value=lt.state.spot,oe.spotLightShadows.value=lt.state.spotShadow,oe.rectAreaLights.value=lt.state.rectArea,oe.ltc_1.value=lt.state.rectAreaLTC1,oe.ltc_2.value=lt.state.rectAreaLTC2,oe.pointLights.value=lt.state.point,oe.pointLightShadows.value=lt.state.pointShadow,oe.hemisphereLights.value=lt.state.hemi,oe.directionalShadowMap.value=lt.state.directionalShadowMap,oe.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,oe.spotShadowMap.value=lt.state.spotShadowMap,oe.spotLightMatrix.value=lt.state.spotLightMatrix,oe.spotLightMap.value=lt.state.spotLightMap,oe.pointShadowMap.value=lt.state.pointShadowMap,oe.pointShadowMatrix.value=lt.state.pointShadowMatrix),dt.currentProgram=re,dt.uniformsList=null,re}function Ln(D){if(D.uniformsList===null){let st=D.currentProgram.getUniforms();D.uniformsList=cr.seqWithValue(st.seq,D.uniforms)}return D.uniformsList}function Le(D,st){let pt=ae.get(D);pt.outputColorSpace=st.outputColorSpace,pt.batching=st.batching,pt.instancing=st.instancing,pt.instancingColor=st.instancingColor,pt.skinning=st.skinning,pt.morphTargets=st.morphTargets,pt.morphNormals=st.morphNormals,pt.morphColors=st.morphColors,pt.morphTargetsCount=st.morphTargetsCount,pt.numClippingPlanes=st.numClippingPlanes,pt.numIntersection=st.numClipIntersection,pt.vertexAlphas=st.vertexAlphas,pt.vertexTangents=st.vertexTangents,pt.toneMapping=st.toneMapping}function Ge(D,st,pt,dt,lt){st.isScene!==!0&&(st=Yt),N.resetTextureUnits();let Ft=st.fog,Vt=dt.isMeshStandardMaterial?st.environment:null,At=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ni,ne=(dt.isMeshStandardMaterial?at:L).get(dt.envMap||Vt),ce=dt.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,re=!!pt.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),oe=!!pt.morphAttributes.position,Be=!!pt.morphAttributes.normal,fn=!!pt.morphAttributes.color,We=Zi;dt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(We=x.toneMapping);let In=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,Te=In!==void 0?In.length:0,fe=ae.get(dt),as=g.state.lights;if(_t===!0&&(kt===!0||D!==w)){let xn=D===w&&dt.id===F;P.setState(dt,D,xn)}let Ne=!1;dt.version===fe.__version?(fe.needsLights&&fe.lightsStateVersion!==as.state.version||fe.outputColorSpace!==At||lt.isBatchedMesh&&fe.batching===!1||!lt.isBatchedMesh&&fe.batching===!0||lt.isInstancedMesh&&fe.instancing===!1||!lt.isInstancedMesh&&fe.instancing===!0||lt.isSkinnedMesh&&fe.skinning===!1||!lt.isSkinnedMesh&&fe.skinning===!0||lt.isInstancedMesh&&fe.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&fe.instancingColor===!1&&lt.instanceColor!==null||fe.envMap!==ne||dt.fog===!0&&fe.fog!==Ft||fe.numClippingPlanes!==void 0&&(fe.numClippingPlanes!==P.numPlanes||fe.numIntersection!==P.numIntersection)||fe.vertexAlphas!==ce||fe.vertexTangents!==re||fe.morphTargets!==oe||fe.morphNormals!==Be||fe.morphColors!==fn||fe.toneMapping!==We||Nt.isWebGL2===!0&&fe.morphTargetsCount!==Te)&&(Ne=!0):(Ne=!0,fe.__version=dt.version);let ci=fe.currentProgram;Ne===!0&&(ci=gn(dt,st,lt));let Lr=!1,li=!1,cs=!1,Ke=ci.getUniforms(),hi=fe.uniforms;if(vt.useProgram(ci.program)&&(Lr=!0,li=!0,cs=!0),dt.id!==F&&(F=dt.id,li=!0),Lr||w!==D){Ke.setValue(ot,"projectionMatrix",D.projectionMatrix),Ke.setValue(ot,"viewMatrix",D.matrixWorldInverse);let xn=Ke.map.cameraPosition;xn!==void 0&&xn.setValue(ot,te.setFromMatrixPosition(D.matrixWorld)),Nt.logarithmicDepthBuffer&&Ke.setValue(ot,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&Ke.setValue(ot,"isOrthographic",D.isOrthographicCamera===!0),w!==D&&(w=D,li=!0,cs=!0)}if(lt.isSkinnedMesh){Ke.setOptional(ot,lt,"bindMatrix"),Ke.setOptional(ot,lt,"bindMatrixInverse");let xn=lt.skeleton;xn&&(Nt.floatVertexTextures?(xn.boneTexture===null&&xn.computeBoneTexture(),Ke.setValue(ot,"boneTexture",xn.boneTexture,N)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}lt.isBatchedMesh&&(Ke.setOptional(ot,lt,"batchingTexture"),Ke.setValue(ot,"batchingTexture",lt._matricesTexture,N));let Ir=pt.morphAttributes;if((Ir.position!==void 0||Ir.normal!==void 0||Ir.color!==void 0&&Nt.isWebGL2===!0)&&E.update(lt,pt,ci),(li||fe.receiveShadow!==lt.receiveShadow)&&(fe.receiveShadow=lt.receiveShadow,Ke.setValue(ot,"receiveShadow",lt.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(hi.envMap.value=ne,hi.flipEnvMap.value=ne.isCubeTexture&&ne.isRenderTargetTexture===!1?-1:1),li&&(Ke.setValue(ot,"toneMappingExposure",x.toneMappingExposure),fe.needsLights&&Bn(hi,cs),Ft&&dt.fog===!0&&Ut.refreshFogUniforms(hi,Ft),Ut.refreshMaterialUniforms(hi,dt,Y,z,Dt),cr.upload(ot,Ln(fe),hi,N)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(cr.upload(ot,Ln(fe),hi,N),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&Ke.setValue(ot,"center",lt.center),Ke.setValue(ot,"modelViewMatrix",lt.modelViewMatrix),Ke.setValue(ot,"normalMatrix",lt.normalMatrix),Ke.setValue(ot,"modelMatrix",lt.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){let xn=dt.uniformsGroups;for(let ls=0,Hn=xn.length;ls<Hn;ls++)if(Nt.isWebGL2){let bo=xn[ls];et.update(bo,ci),et.bind(bo,ci)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ci}function Bn(D,st){D.ambientLightColor.needsUpdate=st,D.lightProbe.needsUpdate=st,D.directionalLights.needsUpdate=st,D.directionalLightShadows.needsUpdate=st,D.pointLights.needsUpdate=st,D.pointLightShadows.needsUpdate=st,D.spotLights.needsUpdate=st,D.spotLightShadows.needsUpdate=st,D.rectAreaLights.needsUpdate=st,D.hemisphereLights.needsUpdate=st}function Ee(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(D,st,pt){ae.get(D.texture).__webglTexture=st,ae.get(D.depthTexture).__webglTexture=pt;let dt=ae.get(D);dt.__hasExternalTextures=!0,dt.__hasExternalTextures&&(dt.__autoAllocateDepthBuffer=pt===void 0,dt.__autoAllocateDepthBuffer||$t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),dt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(D,st){let pt=ae.get(D);pt.__webglFramebuffer=st,pt.__useDefaultFramebuffer=st===void 0},this.setRenderTarget=function(D,st=0,pt=0){T=D,_=st,M=pt;let dt=!0,lt=null,Ft=!1,Vt=!1;if(D){let ne=ae.get(D);ne.__useDefaultFramebuffer!==void 0?(vt.bindFramebuffer(ot.FRAMEBUFFER,null),dt=!1):ne.__webglFramebuffer===void 0?N.setupRenderTarget(D):ne.__hasExternalTextures&&N.rebindTextures(D,ae.get(D.texture).__webglTexture,ae.get(D.depthTexture).__webglTexture);let ce=D.texture;(ce.isData3DTexture||ce.isDataArrayTexture||ce.isCompressedArrayTexture)&&(Vt=!0);let re=ae.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(re[st])?lt=re[st][pt]:lt=re[st],Ft=!0):Nt.isWebGL2&&D.samples>0&&N.useMultisampledRTT(D)===!1?lt=ae.get(D).__webglMultisampledFramebuffer:Array.isArray(re)?lt=re[pt]:lt=re,A.copy(D.viewport),U.copy(D.scissor),H=D.scissorTest}else A.copy(ht).multiplyScalar(Y).floor(),U.copy(bt).multiplyScalar(Y).floor(),H=ut;if(vt.bindFramebuffer(ot.FRAMEBUFFER,lt)&&Nt.drawBuffers&&dt&&vt.drawBuffers(D,lt),vt.viewport(A),vt.scissor(U),vt.setScissorTest(H),Ft){let ne=ae.get(D.texture);ot.framebufferTexture2D(ot.FRAMEBUFFER,ot.COLOR_ATTACHMENT0,ot.TEXTURE_CUBE_MAP_POSITIVE_X+st,ne.__webglTexture,pt)}else if(Vt){let ne=ae.get(D.texture),ce=st||0;ot.framebufferTextureLayer(ot.FRAMEBUFFER,ot.COLOR_ATTACHMENT0,ne.__webglTexture,pt||0,ce)}F=-1},this.readRenderTargetPixels=function(D,st,pt,dt,lt,Ft,Vt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=ae.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Vt!==void 0&&(At=At[Vt]),At){vt.bindFramebuffer(ot.FRAMEBUFFER,At);try{let ne=D.texture,ce=ne.format,re=ne.type;if(ce!==ei&&G.convert(ce)!==ot.getParameter(ot.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let oe=re===_s&&($t.has("EXT_color_buffer_half_float")||Nt.isWebGL2&&$t.has("EXT_color_buffer_float"));if(re!==ji&&G.convert(re)!==ot.getParameter(ot.IMPLEMENTATION_COLOR_READ_TYPE)&&!(re===Yi&&(Nt.isWebGL2||$t.has("OES_texture_float")||$t.has("WEBGL_color_buffer_float")))&&!oe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}st>=0&&st<=D.width-dt&&pt>=0&&pt<=D.height-lt&&ot.readPixels(st,pt,dt,lt,G.convert(ce),G.convert(re),Ft)}finally{let ne=T!==null?ae.get(T).__webglFramebuffer:null;vt.bindFramebuffer(ot.FRAMEBUFFER,ne)}}},this.copyFramebufferToTexture=function(D,st,pt=0){let dt=Math.pow(2,-pt),lt=Math.floor(st.image.width*dt),Ft=Math.floor(st.image.height*dt);N.setTexture2D(st,0),ot.copyTexSubImage2D(ot.TEXTURE_2D,pt,0,0,D.x,D.y,lt,Ft),vt.unbindTexture()},this.copyTextureToTexture=function(D,st,pt,dt=0){let lt=st.image.width,Ft=st.image.height,Vt=G.convert(pt.format),At=G.convert(pt.type);N.setTexture2D(pt,0),ot.pixelStorei(ot.UNPACK_FLIP_Y_WEBGL,pt.flipY),ot.pixelStorei(ot.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pt.premultiplyAlpha),ot.pixelStorei(ot.UNPACK_ALIGNMENT,pt.unpackAlignment),st.isDataTexture?ot.texSubImage2D(ot.TEXTURE_2D,dt,D.x,D.y,lt,Ft,Vt,At,st.image.data):st.isCompressedTexture?ot.compressedTexSubImage2D(ot.TEXTURE_2D,dt,D.x,D.y,st.mipmaps[0].width,st.mipmaps[0].height,Vt,st.mipmaps[0].data):ot.texSubImage2D(ot.TEXTURE_2D,dt,D.x,D.y,Vt,At,st.image),dt===0&&pt.generateMipmaps&&ot.generateMipmap(ot.TEXTURE_2D),vt.unbindTexture()},this.copyTextureToTexture3D=function(D,st,pt,dt,lt=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ft=D.max.x-D.min.x+1,Vt=D.max.y-D.min.y+1,At=D.max.z-D.min.z+1,ne=G.convert(dt.format),ce=G.convert(dt.type),re;if(dt.isData3DTexture)N.setTexture3D(dt,0),re=ot.TEXTURE_3D;else if(dt.isDataArrayTexture||dt.isCompressedArrayTexture)N.setTexture2DArray(dt,0),re=ot.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}ot.pixelStorei(ot.UNPACK_FLIP_Y_WEBGL,dt.flipY),ot.pixelStorei(ot.UNPACK_PREMULTIPLY_ALPHA_WEBGL,dt.premultiplyAlpha),ot.pixelStorei(ot.UNPACK_ALIGNMENT,dt.unpackAlignment);let oe=ot.getParameter(ot.UNPACK_ROW_LENGTH),Be=ot.getParameter(ot.UNPACK_IMAGE_HEIGHT),fn=ot.getParameter(ot.UNPACK_SKIP_PIXELS),We=ot.getParameter(ot.UNPACK_SKIP_ROWS),In=ot.getParameter(ot.UNPACK_SKIP_IMAGES),Te=pt.isCompressedTexture?pt.mipmaps[lt]:pt.image;ot.pixelStorei(ot.UNPACK_ROW_LENGTH,Te.width),ot.pixelStorei(ot.UNPACK_IMAGE_HEIGHT,Te.height),ot.pixelStorei(ot.UNPACK_SKIP_PIXELS,D.min.x),ot.pixelStorei(ot.UNPACK_SKIP_ROWS,D.min.y),ot.pixelStorei(ot.UNPACK_SKIP_IMAGES,D.min.z),pt.isDataTexture||pt.isData3DTexture?ot.texSubImage3D(re,lt,st.x,st.y,st.z,Ft,Vt,At,ne,ce,Te.data):pt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ot.compressedTexSubImage3D(re,lt,st.x,st.y,st.z,Ft,Vt,At,ne,Te.data)):ot.texSubImage3D(re,lt,st.x,st.y,st.z,Ft,Vt,At,ne,ce,Te),ot.pixelStorei(ot.UNPACK_ROW_LENGTH,oe),ot.pixelStorei(ot.UNPACK_IMAGE_HEIGHT,Be),ot.pixelStorei(ot.UNPACK_SKIP_PIXELS,fn),ot.pixelStorei(ot.UNPACK_SKIP_ROWS,We),ot.pixelStorei(ot.UNPACK_SKIP_IMAGES,In),lt===0&&dt.generateMipmaps&&ot.generateMipmap(re),vt.unbindTexture()},this.initTexture=function(D){D.isCubeTexture?N.setTextureCube(D,0):D.isData3DTexture?N.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?N.setTexture2DArray(D,0):N.setTexture2D(D,0),vt.unbindTexture()},this.resetState=function(){_=0,M=0,T=null,vt.reset(),j.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Sl?"display-p3":"srgb",e.unpackColorSpace=we.workingColorSpace===Ma?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===on?vs:Zf}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===vs?on:ni}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},sl=class extends Qr{};sl.prototype.isWebGL1Renderer=!0;var ws=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var En=class extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},er=new be,Pf=new be,$o=[],Lf=new Xn,Y1=new be,Hr=new xe,Vr=new ii,xi=class extends xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new En(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Y1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),Lf.copy(t.boundingBox).applyMatrix4(er),this.boundingBox.union(Lf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),Vr.copy(t.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),t.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),Pf.multiplyMatrices(n,er),Hr.matrixWorld=Pf,Hr.raycast(t,$o);for(let o=0,a=$o.length;o<a;o++){let l=$o[o];l.instanceId=r,l.object=this,e.push(l)}$o.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new En(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var to=class extends ts{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},If=new W,Df=new W,Nf=new be,Nc=new Ms,Zo=new ii,rl=class extends Sn{constructor(t=new rn,e=new to){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)If.fromBufferAttribute(e,s-1),Df.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=If.distanceTo(Df);t.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Zo.radius+=r,t.ray.intersectsSphere(Zo)===!1)return;Nf.copy(s).invert(),Nc.copy(t.ray).applyMatrix4(Nf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new W,h=new W,f=new W,u=new W,p=this.isLineSegments?2:1,b=n.index,g=n.attributes.position;if(b!==null){let d=Math.max(0,o.start),v=Math.min(b.count,o.start+o.count);for(let x=d,y=v-1;x<y;x+=p){let _=b.getX(x),M=b.getX(x+1);if(c.fromBufferAttribute(g,_),h.fromBufferAttribute(g,M),Nc.distanceSqToSegment(c,h,u,f)>l)continue;u.applyMatrix4(this.matrixWorld);let F=t.ray.origin.distanceTo(u);F<t.near||F>t.far||e.push({distance:F,point:f.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,o.start),v=Math.min(g.count,o.start+o.count);for(let x=d,y=v-1;x<y;x+=p){if(c.fromBufferAttribute(g,x),h.fromBufferAttribute(g,x+1),Nc.distanceSqToSegment(c,h,u,f)>l)continue;u.applyMatrix4(this.matrixWorld);let M=t.ray.origin.distanceTo(u);M<t.near||M>t.far||e.push({distance:M,point:f.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Uf=new W,zf=new W,pa=class extends rl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Uf.fromBufferAttribute(e,s),zf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Uf.distanceTo(zf);t.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Di=class extends Wn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ol=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Kt:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new W,s=[],r=[],o=[],a=new W,l=new be;for(let p=0;p<=t;p++){let b=p/t;s[p]=this.getTangentAt(b,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let b=Math.acos(sn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,b))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(sn(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let b=1;b<=t;b++)r[b].applyMatrix4(l.makeRotationAxis(s[b],p*b)),o[b].crossVectors(s[b],r[b])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Al(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var jo=new W,Uc=new Al,zc=new Al,Oc=new Al,eo=class extends ol{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(jo.subVectors(s[0],s[1]).add(s[0]),c=jo);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(jo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,b=Math.pow(c.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);m<1e-4&&(m=1),b<1e-4&&(b=m),g<1e-4&&(g=m),Uc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,b,m,g),zc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,b,m,g),Oc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,b,m,g)}else this.curveType==="catmullrom"&&(Uc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),zc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Oc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Uc.calc(l),zc.calc(l),Oc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var al=class i extends rn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(r.slice(),3)),this.setAttribute("uv",new Ve(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let x=new W,y=new W,_=new W;for(let M=0;M<e.length;M+=3)p(e[M+0],x),p(e[M+1],y),p(e[M+2],_),l(x,y,_,v)}function l(v,x,y,_){let M=_+1,T=[];for(let F=0;F<=M;F++){T[F]=[];let w=v.clone().lerp(y,F/M),A=x.clone().lerp(y,F/M),U=M-F;for(let H=0;H<=U;H++)H===0&&F===M?T[F][H]=w:T[F][H]=w.clone().lerp(A,H/U)}for(let F=0;F<M;F++)for(let w=0;w<2*(M-F)-1;w++){let A=Math.floor(w/2);w%2===0?(u(T[F][A+1]),u(T[F+1][A]),u(T[F][A])):(u(T[F][A+1]),u(T[F+1][A+1]),u(T[F+1][A]))}}function c(v){let x=new W;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(v),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){let v=new W;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];let y=g(v)/2/Math.PI+.5,_=d(v)/Math.PI+.5;o.push(y,1-_)}b(),f()}function f(){for(let v=0;v<o.length;v+=6){let x=o[v+0],y=o[v+2],_=o[v+4],M=Math.max(x,y,_),T=Math.min(x,y,_);M>.9&&T<.1&&(x<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),_<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function p(v,x){let y=v*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function b(){let v=new W,x=new W,y=new W,_=new W,M=new Kt,T=new Kt,F=new Kt;for(let w=0,A=0;w<r.length;w+=9,A+=6){v.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),M.set(o[A+0],o[A+1]),T.set(o[A+2],o[A+3]),F.set(o[A+4],o[A+5]),_.copy(v).add(x).add(y).divideScalar(3);let U=g(_);m(M,A+0,v,U),m(T,A+2,x,U),m(F,A+4,y,U)}}function m(v,x,y,_){_<0&&v.x===1&&(o[x]=v.x-1),y.x===0&&y.z===0&&(o[x]=_/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ma=class i extends al{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ga=class i extends rn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,p=new W,b=new Kt;for(let m=0;m<=s;m++){for(let g=0;g<=n;g++){let d=r+g/n*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),b.x=(p.x/e+1)/2,b.y=(p.y/e+1)/2,h.push(b.x,b.y)}f+=u}for(let m=0;m<s;m++){let g=m*(n+1);for(let d=0;d<n;d++){let v=d+g,x=v,y=v+n+1,_=v+n+2,M=v+1;a.push(x,y,M),a.push(y,_,M)}}this.setIndex(a),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var xa=class i extends rn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new W,u=new W,p=[],b=[],m=[],g=[];for(let d=0;d<=n;d++){let v=[],x=d/n,y=0;d===0&&o===0?y=.5/e:d===n&&l===Math.PI&&(y=-.5/e);for(let _=0;_<=e;_++){let M=_/e;f.x=-t*Math.cos(s+M*r)*Math.sin(o+x*a),f.y=t*Math.cos(o+x*a),f.z=t*Math.sin(s+M*r)*Math.sin(o+x*a),b.push(f.x,f.y,f.z),u.copy(f).normalize(),m.push(u.x,u.y,u.z),g.push(M+y,1-x),v.push(c++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<e;v++){let x=h[d][v+1],y=h[d][v],_=h[d+1][v],M=h[d+1][v+1];(d!==0||o>0)&&p.push(x,y,M),(d!==n-1||l<Math.PI)&&p.push(y,_,M)}this.setIndex(p),this.setAttribute("position",new Ve(b,3)),this.setAttribute("normal",new Ve(m,3)),this.setAttribute("uv",new Ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ya=class extends ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jf,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ko(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function $1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var gr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cl=class extends gr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fh,endingEnd:Fh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bh:r=t,a=2*e-n;break;case Hh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bh:o=t,l=2*n-e;break;case Hh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,b=(n-e)/(s-e),m=b*b,g=m*b,d=-u*g+2*u*m-u*b,v=(1+u)*g+(-1.5-2*u)*m+(-.5+u)*b+1,x=(-1-p)*g+(1.5+p)*m+.5*b,y=p*g-p*m;for(let _=0;_!==a;++_)r[_]=d*o[h+_]+v*o[c+_]+x*o[l+_]+y*o[f+_];return r}},ll=class extends gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},hl=class extends gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},si=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ko(e,this.TimeBufferType),this.values=Ko(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ko(t.times,Array),values:Ko(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Qo:e=this.InterpolantFactoryMethodDiscrete;break;case ta:e=this.InterpolantFactoryMethodLinear;break;case fc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qo;case this.InterpolantFactoryMethodLinear:return ta;case this.InterpolantFactoryMethodSmooth:return fc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&$1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,p=f+n;for(let b=0;b!==n;++b){let m=e[f+b];if(m!==e[u+b]||m!==e[p+b]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=ta;var Ss=class extends si{};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Qo;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends si{};fl.prototype.ValueTypeName="color";var ul=class extends si{};ul.prototype.ValueTypeName="number";var dl=class extends gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)an.slerpFlat(r,0,o,c-a,o,c,l);return r}},no=class extends si{InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}};no.prototype.ValueTypeName="quaternion";no.prototype.DefaultInterpolation=ta;no.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends si{};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Qo;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends si{};pl.prototype.ValueTypeName="vector";var ml=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],b=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return b}return null}}},Z1=new ml,gl=class{constructor(t){this.manager=t!==void 0?t:Z1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var xl=class extends Sn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}};var kc=new be,Of=new W,kf=new W,yl=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Of.setFromMatrixPosition(t.matrixWorld),e.position.copy(Of),kf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kf),e.updateMatrixWorld(),kc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var bl=class extends yl{constructor(){super(new da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ba=class extends xl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new bl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Rl="\\[\\]\\.:\\/",j1=new RegExp("["+Rl+"]","g"),Cl="[^"+Rl+"]",K1="[^"+Rl.replace("\\.","")+"]",J1=/((?:WC+[\/:])*)/.source.replace("WC",Cl),Q1=/(WCOD+)?/.source.replace("WCOD",K1),tx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cl),ex=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cl),nx=new RegExp("^"+J1+Q1+tx+ex+"$"),ix=["material","materials","bones","map"],vl=class{constructor(t,e,n){let s=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(j1,"")}static parseTrackName(t){let e=nx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ix.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=vl;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hy=new Float32Array(1);var xr=class{constructor(t,e,n=0,s=1/0){this.ray=new Ms(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return _l(t,this,n,e),n.sort(Ff),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)_l(t[s],this,n,e);return n.sort(Ff),n}};function Ff(i,t){return i.distance-t.distance}function _l(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)_l(s[r],t,e,!0)}}var io=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(sn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var cu={type:"change"},Pl={type:"start"},lu={type:"end"},Sa=new Ms,hu=new Un,sx=Math.cos(70*Jf.DEG2RAD),Ea=class extends gi{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ri.ROTATE,MIDDLE:ri.DOLLY,RIGHT:ri.PAN},this.touches={ONE:yi.ROTATE,TWO:yi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(E){E.addEventListener("keydown",Tt),this._domElementKeyEvents=E},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Tt),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(cu),n.update(),r=s.NONE},this.update=(function(){let E=new W,V=new an().setFromUnitVectors(t.up,new W(0,1,0)),$=V.clone().invert(),G=new W,j=new an,et=new W,mt=2*Math.PI;return function(Q=null){let O=n.object.position;E.copy(O).sub(n.target),E.applyQuaternion(V),a.setFromVector3(E),n.autoRotate&&r===s.NONE&&U(w(Q)),n.enableDamping?(a.theta+=l.theta*n.dampingFactor,a.phi+=l.phi*n.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let it=n.minAzimuthAngle,tt=n.maxAzimuthAngle;isFinite(it)&&isFinite(tt)&&(it<-Math.PI?it+=mt:it>Math.PI&&(it-=mt),tt<-Math.PI?tt+=mt:tt>Math.PI&&(tt-=mt),it<=tt?a.theta=Math.max(it,Math.min(tt,a.theta)):a.theta=a.theta>(it+tt)/2?Math.max(it,a.theta):Math.min(tt,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&M||n.object.isOrthographicCamera?a.radius=J(a.radius):a.radius=J(a.radius*c),E.setFromSpherical(a),E.applyQuaternion($),O.copy(n.target).add(E),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let ft=!1;if(n.zoomToCursor&&M){let ct=null;if(n.object.isPerspectiveCamera){let Pt=E.length();ct=J(Pt*c);let Lt=Pt-ct;n.object.position.addScaledVector(y,Lt),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let Pt=new W(_.x,_.y,0);Pt.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),ft=!0;let Lt=new W(_.x,_.y,0);Lt.unproject(n.object),n.object.position.sub(Lt).add(Pt),n.object.updateMatrixWorld(),ct=E.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;ct!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(ct).add(n.object.position):(Sa.origin.copy(n.object.position),Sa.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Sa.direction))<sx?t.lookAt(n.target):(hu.setFromNormalAndCoplanarPoint(n.object.up,n.target),Sa.intersectPlane(hu,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),ft=!0);return c=1,M=!1,ft||G.distanceToSquared(n.object.position)>o||8*(1-j.dot(n.object.quaternion))>o||et.distanceToSquared(n.target)>0?(n.dispatchEvent(cu),G.copy(n.object.position),j.copy(n.object.quaternion),et.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",Bt),n.domElement.removeEventListener("pointerdown",ae),n.domElement.removeEventListener("pointercancel",L),n.domElement.removeEventListener("wheel",St),n.domElement.removeEventListener("pointermove",N),n.domElement.removeEventListener("pointerup",L),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",Tt),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,o=1e-6,a=new io,l=new io,c=1,h=new W,f=new Kt,u=new Kt,p=new Kt,b=new Kt,m=new Kt,g=new Kt,d=new Kt,v=new Kt,x=new Kt,y=new W,_=new Kt,M=!1,T=[],F={};function w(E){return E!==null?2*Math.PI/60*n.autoRotateSpeed*E:2*Math.PI/60/60*n.autoRotateSpeed}function A(E){let V=Math.abs(E)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*V)}function U(E){l.theta-=E}function H(E){l.phi-=E}let R=(function(){let E=new W;return function($,G){E.setFromMatrixColumn(G,0),E.multiplyScalar(-$),h.add(E)}})(),k=(function(){let E=new W;return function($,G){n.screenSpacePanning===!0?E.setFromMatrixColumn(G,1):(E.setFromMatrixColumn(G,0),E.crossVectors(n.object.up,E)),E.multiplyScalar($),h.add(E)}})(),B=(function(){let E=new W;return function($,G){let j=n.domElement;if(n.object.isPerspectiveCamera){let et=n.object.position;E.copy(et).sub(n.target);let mt=E.length();mt*=Math.tan(n.object.fov/2*Math.PI/180),R(2*$*mt/j.clientHeight,n.object.matrix),k(2*G*mt/j.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(R($*(n.object.right-n.object.left)/n.object.zoom/j.clientWidth,n.object.matrix),k(G*(n.object.top-n.object.bottom)/n.object.zoom/j.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function z(E){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=E:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Y(E){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=E:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function q(E,V){if(!n.zoomToCursor)return;M=!0;let $=n.domElement.getBoundingClientRect(),G=E-$.left,j=V-$.top,et=$.width,mt=$.height;_.x=G/et*2-1,_.y=-(j/mt)*2+1,y.set(_.x,_.y,1).unproject(n.object).sub(n.object.position).normalize()}function J(E){return Math.max(n.minDistance,Math.min(n.maxDistance,E))}function ht(E){f.set(E.clientX,E.clientY)}function bt(E){q(E.clientX,E.clientX),d.set(E.clientX,E.clientY)}function ut(E){b.set(E.clientX,E.clientY)}function nt(E){u.set(E.clientX,E.clientY),p.subVectors(u,f).multiplyScalar(n.rotateSpeed);let V=n.domElement;U(2*Math.PI*p.x/V.clientHeight),H(2*Math.PI*p.y/V.clientHeight),f.copy(u),n.update()}function _t(E){v.set(E.clientX,E.clientY),x.subVectors(v,d),x.y>0?z(A(x.y)):x.y<0&&Y(A(x.y)),d.copy(v),n.update()}function kt(E){m.set(E.clientX,E.clientY),g.subVectors(m,b).multiplyScalar(n.panSpeed),B(g.x,g.y),b.copy(m),n.update()}function Dt(E){q(E.clientX,E.clientY),E.deltaY<0?Y(A(E.deltaY)):E.deltaY>0&&z(A(E.deltaY)),n.update()}function Rt(E){let V=!1;switch(E.code){case n.keys.UP:E.ctrlKey||E.metaKey||E.shiftKey?H(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):B(0,n.keyPanSpeed),V=!0;break;case n.keys.BOTTOM:E.ctrlKey||E.metaKey||E.shiftKey?H(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):B(0,-n.keyPanSpeed),V=!0;break;case n.keys.LEFT:E.ctrlKey||E.metaKey||E.shiftKey?U(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):B(n.keyPanSpeed,0),V=!0;break;case n.keys.RIGHT:E.ctrlKey||E.metaKey||E.shiftKey?U(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):B(-n.keyPanSpeed,0),V=!0;break}V&&(E.preventDefault(),n.update())}function Gt(E){if(T.length===1)f.set(E.pageX,E.pageY);else{let V=Z(E),$=.5*(E.pageX+V.x),G=.5*(E.pageY+V.y);f.set($,G)}}function te(E){if(T.length===1)b.set(E.pageX,E.pageY);else{let V=Z(E),$=.5*(E.pageX+V.x),G=.5*(E.pageY+V.y);b.set($,G)}}function Yt(E){let V=Z(E),$=E.pageX-V.x,G=E.pageY-V.y,j=Math.sqrt($*$+G*G);d.set(0,j)}function ie(E){n.enableZoom&&Yt(E),n.enablePan&&te(E)}function ot(E){n.enableZoom&&Yt(E),n.enableRotate&&Gt(E)}function Ce(E){if(T.length==1)u.set(E.pageX,E.pageY);else{let $=Z(E),G=.5*(E.pageX+$.x),j=.5*(E.pageY+$.y);u.set(G,j)}p.subVectors(u,f).multiplyScalar(n.rotateSpeed);let V=n.domElement;U(2*Math.PI*p.x/V.clientHeight),H(2*Math.PI*p.y/V.clientHeight),f.copy(u)}function $t(E){if(T.length===1)m.set(E.pageX,E.pageY);else{let V=Z(E),$=.5*(E.pageX+V.x),G=.5*(E.pageY+V.y);m.set($,G)}g.subVectors(m,b).multiplyScalar(n.panSpeed),B(g.x,g.y),b.copy(m)}function Nt(E){let V=Z(E),$=E.pageX-V.x,G=E.pageY-V.y,j=Math.sqrt($*$+G*G);v.set(0,j),x.set(0,Math.pow(v.y/d.y,n.zoomSpeed)),z(x.y),d.copy(v);let et=(E.pageX+V.x)*.5,mt=(E.pageY+V.y)*.5;q(et,mt)}function vt(E){n.enableZoom&&Nt(E),n.enablePan&&$t(E)}function ee(E){n.enableZoom&&Nt(E),n.enableRotate&&Ce(E)}function ae(E){n.enabled!==!1&&(T.length===0&&(n.domElement.setPointerCapture(E.pointerId),n.domElement.addEventListener("pointermove",N),n.domElement.addEventListener("pointerup",L)),Xt(E),E.pointerType==="touch"?Ht(E):at(E))}function N(E){n.enabled!==!1&&(E.pointerType==="touch"?Ut(E):wt(E))}function L(E){P(E),T.length===0&&(n.domElement.releasePointerCapture(E.pointerId),n.domElement.removeEventListener("pointermove",N),n.domElement.removeEventListener("pointerup",L)),n.dispatchEvent(lu),r=s.NONE}function at(E){let V;switch(E.button){case 0:V=n.mouseButtons.LEFT;break;case 1:V=n.mouseButtons.MIDDLE;break;case 2:V=n.mouseButtons.RIGHT;break;default:V=-1}switch(V){case ri.DOLLY:if(n.enableZoom===!1)return;bt(E),r=s.DOLLY;break;case ri.ROTATE:if(E.ctrlKey||E.metaKey||E.shiftKey){if(n.enablePan===!1)return;ut(E),r=s.PAN}else{if(n.enableRotate===!1)return;ht(E),r=s.ROTATE}break;case ri.PAN:if(E.ctrlKey||E.metaKey||E.shiftKey){if(n.enableRotate===!1)return;ht(E),r=s.ROTATE}else{if(n.enablePan===!1)return;ut(E),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Pl)}function wt(E){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;nt(E);break;case s.DOLLY:if(n.enableZoom===!1)return;_t(E);break;case s.PAN:if(n.enablePan===!1)return;kt(E);break}}function St(E){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(E.preventDefault(),n.dispatchEvent(Pl),Dt(E),n.dispatchEvent(lu))}function Tt(E){n.enabled===!1||n.enablePan===!1||Rt(E)}function Ht(E){switch(I(E),T.length){case 1:switch(n.touches.ONE){case yi.ROTATE:if(n.enableRotate===!1)return;Gt(E),r=s.TOUCH_ROTATE;break;case yi.PAN:if(n.enablePan===!1)return;te(E),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case yi.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;ie(E),r=s.TOUCH_DOLLY_PAN;break;case yi.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;ot(E),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Pl)}function Ut(E){switch(I(E),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;Ce(E),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;$t(E),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;vt(E),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;ee(E),n.update();break;default:r=s.NONE}}function Bt(E){n.enabled!==!1&&E.preventDefault()}function Xt(E){T.push(E.pointerId)}function P(E){delete F[E.pointerId];for(let V=0;V<T.length;V++)if(T[V]==E.pointerId){T.splice(V,1);return}}function I(E){let V=F[E.pointerId];V===void 0&&(V=new Kt,F[E.pointerId]=V),V.set(E.pageX,E.pageY)}function Z(E){let V=E.pointerId===T[0]?T[1]:T[0];return F[V]}n.domElement.addEventListener("contextmenu",Bt),n.domElement.addEventListener("pointerdown",ae),n.domElement.addEventListener("pointercancel",L),n.domElement.addEventListener("wheel",St,{passive:!1}),this.update()}};var ve={uT:{value:0},uN:{value:0},uGrow:{value:0},uFold:{value:0},uFocus:{value:new W(0,0,60)},uRect:{value:new Ze(-640,-570,500,500)},uCut:{value:new Ze(0,0,-1,0)},uHQ:{value:0},uDet:{value:new W(0,0,1)}},fu=`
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
`,rx=`
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
 q=instanceMatrix*q; vId=fract(aId+iPh*.731);
#endif
 vW=(modelMatrix*q).xyz;}
`,ox=`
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
`,ax=`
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
`,cx=`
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
`;function Cn(i={}){let t=new ya({vertexColors:!0,roughness:i.rough??.78,metalness:i.metal??0,envMapIntensity:1,side:i.double?zn:mi});return t.defines=Object.assign(t.defines||{},i.defs||{}),t.onBeforeCompile=e=>{Object.assign(e.uniforms,ve),e.vertexShader=fu+e.vertexShader.replace("#include <begin_vertex>",uu).replace("#include <color_vertex>",`#include <color_vertex>
#ifdef INST
 vColor*=mix(vec3(1.),iCol,aTint);
#endif`).replace("#include <project_vertex>",`#include <project_vertex>
`+rx),e.fragmentShader=ox+e.fragmentShader.replace("#include <color_fragment>",ax).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 if(gR>=0.) roughnessFactor=gR;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 if(gM>=0.) metalnessFactor=gM;`).replace("#include <opaque_fragment>",cx)},t.customProgramCacheKey=()=>"pbr"+JSON.stringify(i.defs||{}),t}function Ll(i={}){let t=new Jr({depthPacking:wl});return t.defines=Object.assign(t.defines||{},i.defs||{}),t.onBeforeCompile=e=>{Object.assign(e.uniforms,ve),e.vertexShader=fu+e.vertexShader.replace("#include <begin_vertex>",uu)},t.customProgramCacheKey=()=>"dep"+JSON.stringify(i.defs||{}),t}var Ni={blending:yr,blendEquation:Li,blendSrc:Ki,blendDst:Ji,blendSrcAlpha:br,blendDstAlpha:Ts,transparent:!0,depthWrite:!1},du={...Ni,blendDst:Ts},Ta=class{constructor(t,e){this.r=t,this.samples=e;let n={minFilter:_n,magFilter:_n};this.rt=new Rn(4,4,{...n,samples:e,depthTexture:new mr(4,4,pi)}),this.r2=new Rn(4,4,{...n,depthBuffer:!1});let s="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",r={depthTest:!1,depthWrite:!1};this.m=new ke({uniforms:{tC:{value:this.rt.texture},tD:{value:this.rt.depthTexture},uR:{value:new Kt(1,1)},uNF:{value:new Kt(1,100)},uP:{value:1},uN:ve.uN,uIn:{value:0},uInk:{value:0},tB:{value:null},uBl:{value:0},tD2:{value:null},tA:{value:null},uAO:{value:0},uTilt:{value:0},uPx:{value:1}},vertexShader:s,...r,fragmentShader:`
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
}`}),this.f=new ke({uniforms:{t:{value:this.r2.texture},uR:this.m.uniforms.uR},vertexShader:s,...r,fragmentShader:`
varying vec2 v; uniform sampler2D t; uniform vec2 uR;
void main(){ vec2 px=1./uR; vec4 c=texture2D(t,v);
 float a=texture2D(t,v+vec2(-.5,-.5)*px).a,b=texture2D(t,v+vec2(.5,-.5)*px).a,d=texture2D(t,v+vec2(-.5,.5)*px).a,e=texture2D(t,v+vec2(.5,.5)*px).a;
 float lo=min(c.a,min(min(a,b),min(d,e))),hi=max(c.a,max(max(a,b),max(d,e)));
 if(hi-lo<.035){gl_FragColor=vec4(c.rgb,1.);return;}
 vec2 g=vec2(-((a+b)-(d+e)),(a+d)-(b+e)); float q=max((a+b+d+e)*.03,.008); g=clamp(g/(min(abs(g.x),abs(g.y))+q),-6.,6.)*px;
 vec3 m=.5*(texture2D(t,v+g*(1./3.-.5)).rgb+texture2D(t,v+g*(2./3.-.5)).rgb);
 vec4 n1=texture2D(t,v-g*.5),n2=texture2D(t,v+g*.5); vec3 n=m*.5+.25*(n1.rgb+n2.rgb); float l=dot(n,vec3(.299,.587,.114));
 gl_FragColor=vec4(l<lo||l>hi?m:n,1.); }`}),this.a1=new Rn(4,4,{...n,depthBuffer:!1}),this.ap=new ke({uniforms:{tD:{value:this.rt.depthTexture},uR:this.m.uniforms.uR,uNF:this.m.uniforms.uNF,uPx:this.m.uniforms.uPx},vertexShader:s,...r,fragmentShader:`
varying vec2 v; uniform sampler2D tD; uniform vec2 uR,uNF; uniform float uPx;
float lz(vec2 u){float d=texture2D(tD,u).x*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-d*(uNF.y-uNF.x));}
void main(){ vec2 px=1./uR; float z=lz(v),w0=1./z,o=0.; vec2 g=mod(floor(gl_FragCoord.xy),4.); float n=(g.x+g.y*4.)/16.;
 for(int i=0;i<7;i++){ float a=(float(i)+n)*.4488,R=.3+1.9*fract(float(i)*.618+n); vec2 q=vec2(cos(a),sin(a))*clamp(R*uPx/z,1.5,60.)*px;
  float za=lz(v+q),zb=lz(v-q),dd=((1./za+1./zb)*.5-w0)*z*z/R; float jump=max(abs(za-z),abs(zb-z))/R; o+=clamp(dd-.05,0.,.8)*(1.-smoothstep(1.6,3.4,jump)); }
 gl_FragColor=vec4(clamp(o*.42,0.,.8)); }`}),this.a2=this.a1.clone(),this.a4=new ke({uniforms:{t:{value:this.a1.texture},d:{value:new Kt}},vertexShader:s,...r,fragmentShader:"varying vec2 v;uniform sampler2D t;uniform vec2 d;void main(){gl_FragColor=(texture2D(t,v+d*vec2(-.5,-.5))+texture2D(t,v+d*vec2(1.5,-.5))+texture2D(t,v+d*vec2(-.5,1.5))+texture2D(t,v+d*vec2(1.5,1.5)))*.25;}"}),this.b1=new Rn(4,4,{...n,depthBuffer:!1,type:_s}),this.b2=this.b1.clone(),this.t1=this.b1.clone(),this.bloom=!1,this.tilt=0,this.ao=1,this.gl=1,this.aoOK=!0,this.cp=new ke({uniforms:{t:{value:this.rt.texture}},vertexShader:s,...r,fragmentShader:"varying vec2 v;uniform sampler2D t;void main(){gl_FragColor=vec4(texture2D(t,v).rgb,1.);}"}),this.bp=new ke({uniforms:{t:{value:this.rt.texture},uN:ve.uN},vertexShader:s,...r,fragmentShader:"varying vec2 v;uniform sampler2D t;uniform float uN;void main(){vec3 c=texture2D(t,v).rgb;float l=max(c.r,max(c.g,c.b));float th=mix(.93,.55,uN);gl_FragColor=vec4(c*smoothstep(th,th+.25,l),1.);}"}),this.bb=new ke({uniforms:{t:{value:null},d:{value:new Kt}},vertexShader:s,...r,fragmentShader:"varying vec2 v;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.07;gl_FragColor=vec4(c,1.);}"}),this.s=new ws,this.q=new xe(new qn(2,2),this.m),this.q.frustumCulled=!1,this.s.add(this.q),this.c=new dr,this.smooth=!0}aa(t){this.samples=this.rt.samples=t,this.rt.dispose()}size(t,e,n){this.rt.setSize(t,e),this.r2.setSize(t,e),this.bw=Math.max(1,t>>2),this.bh=Math.max(1,e>>2),this.b1.setSize(this.bw,this.bh),this.b2.setSize(this.bw,this.bh),this.t1.setSize(this.bw,this.bh);for(let s of[this.a1,this.a2])s.setSize(Math.max(1,t>>1),Math.max(1,e>>1));this.a4.uniforms.d.value.set(1/this.a1.width,1/this.a1.height),this.m.uniforms.uR.value.set(t,e),this.m.uniforms.uP.value=n}render(t,e){this.m.uniforms.uNF.value.set(e.near,e.far);let n=this.r;n.setRenderTarget(this.rt),n.render(t,e);let s=this.m.uniforms,r=this.q,o=(a,l)=>{r.material=this.bb;for(let c=0;c<l;c++)this.bb.uniforms.t.value=a.texture,this.bb.uniforms.d.value.set((1+c)/this.bw,0),n.setRenderTarget(this.b2),n.render(this.s,this.c),this.bb.uniforms.t.value=this.b2.texture,this.bb.uniforms.d.value.set(0,(1+c)/this.bh),n.setRenderTarget(a),n.render(this.s,this.c)};s.uAO.value=this.bloom&&this.aoOK?this.ao:0,s.uPx.value=this.bh*2/Math.tan(e.fov*Math.PI/360),s.uTilt.value=this.bloom?this.tilt:0,s.uBl.value=this.bloom?.8*this.gl:0,this.bloom&&s.uAO.value>0&&(r.material=this.ap,n.setRenderTarget(this.a1),n.render(this.s,this.c),r.material=this.a4,n.setRenderTarget(this.a2),n.render(this.s,this.c),s.tA.value=this.a2.texture),this.bloom&&(r.material=this.bp,n.setRenderTarget(this.b1),n.render(this.s,this.c),o(this.b1,3),s.tB.value=this.b1.texture,this.tilt>0&&(r.material=this.cp,n.setRenderTarget(this.t1),n.render(this.s,this.c),o(this.t1,1),s.tD2.value=this.t1.texture)),this.q.material=this.m,n.setRenderTarget(this.smooth?this.r2:null),n.render(this.s,this.c),this.smooth&&(this.q.material=this.f,n.setRenderTarget(null),n.render(this.s,this.c))}};var oo=new Set,Il=[],Dl=!1,yu=0,Fl=0;function Bl(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length;oo.size&&oo.clear(),yu=Fl=0;let r=bu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a=0,l=0,c=0;if(n&&(r=px(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let p=i[u],b=i[u+1];p<a&&(a=p),b<l&&(l=b),p>h&&(h=p),b>f&&(f=b)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}for(pu(r,o,a,l,c);Il.length;)pu(Il.pop(),o,a,l,c);return o}function bu(i,t,e,n,s){let r=null,o=Ax(i,t,e,n);if(yu+=s?Math.abs(o):-Math.abs(o),s===o>0)for(let a=t;a<e;a+=n)r=xu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=xu(a/n|0,i[a],i[a+1],r);return r&&ao(r,r.next)&&(lo(r),r=r.next),r}function Rs(i,t=i){let e=t===i,n=i,s;do s=!1,n!==n.next&&(oo.size===0||!oo.has(n))&&(ao(n,n.next)||qe(n.prev,n,n.next)===0)?((e||n===t)&&(t=n.prev),Dl=!0,lo(n),n=n.prev,s=!0):(e||n!==t)&&(n=n.next,s=!e);while(s||n!==t);return t}function pu(i,t,e,n,s){s&&_x(i,e,n,s);let r=i,o=!1,a=s?lx(i):!1,l=0;for(;i.prev!==i.next;){let c=i.prev,h=i.next,f=qe(c,i,h);if(f<0&&(a||(s?fx(i,e,n,s):hx(i)))){t.push(c.i,i.i,h.i),l-=f,lo(i),i=h,r=h;continue}if(a=!1,i=h,i===r){if(Dl=!1,i=Rs(i),Dl){r=i;continue}if(!o){i=ux(i,t),r=i,o=!0;continue}dx(i);break}}Fl+=l}function lx(i){let t=i;do{if(qe(t.prev,t,t.next)>=0)return!1;t=t.next}while(t!==i);return!0}function hx(i){let t=i.prev,e=i,n=i.next,s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),p=Math.max(a,l,c),b=n.next;for(;b!==t;){if(b.x>=h&&b.x<=u&&b.y>=f&&b.y<=p&&!(s===b.x&&a===b.y)&&Pa(s,a,r,l,o,c,b.x,b.y)&&qe(b.prev,b,b.next)>=0)return!1;b=b.next}return!0}function fx(i,t,e,n){let s=i.prev,r=i,o=i.next,a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,p=Math.min(a,l,c),b=Math.min(h,f,u),m=Math.max(a,l,c),g=Math.max(h,f,u),d=Ol(p,b,t,e,n),v=Ol(m,g,t,e,n),x=i.prevZ;for(;x&&x.z>=d;){if(x.x>=p&&x.x<=m&&x.y>=b&&x.y<=g&&x!==o&&!(a===x.x&&h===x.y)&&Pa(a,h,l,f,c,u,x.x,x.y)&&qe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}let y=i.nextZ;for(;y&&y.z<=v;){if(y.x>=p&&y.x<=m&&y.y>=b&&y.y<=g&&y!==o&&!(a===y.x&&h===y.y)&&Pa(a,h,l,f,c,u,y.x,y.y)&&qe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ux(i,t){let e=i,n=!1;do{let s=e.prev,r=e.next.next;Mu(s,e,e.next,r,!1)&&co(s,r)&&co(r,s)&&(t.push(s.i,e.i,r.i),Fl+=Math.abs(qe(s,e,r)),lo(e),lo(e.next),e=i=r,n=!0),e=e.next}while(e!==i);return n?Rs(e):e}function dx(i){let t=i;do{let e=t.next.next;for(;e!==t.prev;){if(t.i!==e.i&&Sx(t,e)){let n=wu(t,e);t=Rs(t,t.next),n=Rs(n,n.next),Il.push(n,t);return}e=e.next}t=t.next}while(t!==i)}var Nl=!1;function px(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=bu(i,a,l,n,!1);c===c.next&&oo.add(c),s.push(wx(c))}s.sort(mx),xx(i.length/n,t.length),_u(e,e),Nl=!0;for(let r=0;r<s.length;r++)e=gx(s[r],e);return Nl=!1,Rs(e)}function mx(i,t){return i.x-t.x||i.y-t.y||(i.next.y-i.y)/(i.next.x-i.x)-(t.next.y-t.y)/(t.next.x-t.x)}function gx(i,t){let e=bx(i,t);if(!e)return t;let n=wu(e,i),s=n.next;_u(e,s.next),Rs(n.prev,n);let r=e.prev;return qe(r,e,i)===0&&(r.x-e.x)*(i.x-e.x)+(r.y-e.y)*(i.y-e.y)<0?e:Rs(e,e.next)}var vu=16,$e=new Float64Array(0),Ca=0,Ul=[],zl=[];function xx(i,t){let e=Math.ceil((i+2*t)/vu)+t+2;$e.length<e*4&&($e=new Float64Array(e*4)),Ca=0}function _u(i,t){let e=i;do{let n=Ca++;Ul[n]=e;let s=e.x,r=e.y,o=e.x,a=e.y,l=0;do{let h=e.next;e.z=n,h.x<s&&(s=h.x),h.x>o&&(o=h.x),h.y<r&&(r=h.y),h.y>a&&(a=h.y),e=h}while(++l<vu&&e!==t);zl[n]=e;let c=n*4;$e[c]=s,$e[c+1]=r,$e[c+2]=o,$e[c+3]=a}while(e!==t)}function yx(i,t){let e=i.z*4;t.x<$e[e]&&($e[e]=t.x),t.y<$e[e+1]&&($e[e+1]=t.y),t.x>$e[e+2]&&($e[e+2]=t.x),t.y>$e[e+3]&&($e[e+3]=t.y)}function mu(i){let t=zl[i];for(;t.prev.next!==t;)t=t.next;return zl[i]=t,t}function gu(i){let t=Ul[i];for(;t.prev.next!==t;)t=t.next;return Ul[i]=t,t}function bx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ao(i,e))return e;for(let u=0,p=0;u<Ca;u++,p+=4){if(s<$e[p+1]||s>$e[p+3]||$e[p]>n||$e[p+2]<=r)continue;let b=mu(u);e=gu(u);do{if(ao(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,o=e.x<e.next.x?e:e.next,m===n))return o}e=e.next}while(e!==b)}if(!o)return null;let a=o.x,l=o.y,c=Math.min(s,l),h=Math.max(s,l),f=1/0;for(let u=0,p=0;u<Ca;u++,p+=4){if($e[p+2]<a||$e[p]>n||$e[p+3]<c||$e[p+1]>h)continue;let b=mu(u);e=gu(u);do{if(n>=e.x&&e.x>=a&&n!==e.x&&Pa(s<l?n:r,s,a,l,s<l?r:n,s,e.x,e.y)){let m=Math.abs(s-e.y)/(n-e.x);(co(e,i)||e.y===s&&e.next.y===s&&e.next.x>n)&&(m<f||m===f&&(e.x>o.x||e.x===o.x&&vx(o,e)))&&(o=e,f=m)}e=e.next}while(e!==b)}return o}function vx(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}var On=[],Mr=[],As=new Uint32Array(0),so=new Uint32Array(0),ro=new Uint32Array(256);function _x(i,t,e,n){let s=i,r=0;do s.z=Ol(s.x,s.y,t,e,n),On[r++]=s,s=s.next;while(s!==i);Mx(r);let o=null;for(let a=0;a<r;a++){let l=On[a];l.prevZ=o,o&&(o.nextZ=l),o=l}o.nextZ=null,On.fill(null,0,r),Mr.fill(null,0,r)}function Mx(i){if(i<=32){for(let t=1;t<i;t++){let e=On[t],n=e.z,s=t-1;for(;s>=0&&On[s].z>n;)On[s+1]=On[s],s--;On[s+1]=e}return}As.length<i&&(As=new Uint32Array(i),so=new Uint32Array(i),Mr=new Array(i));for(let t=0;t<i;t++)As[t]=On[t].z;Aa(i,On,As,Mr,so,0),Aa(i,Mr,so,On,As,8),Aa(i,On,As,Mr,so,16),Aa(i,Mr,so,On,As,24)}function Aa(i,t,e,n,s,r){ro.fill(0);for(let a=0;a<i;a++)ro[e[a]>>>r&255]++;let o=0;for(let a=0;a<256;a++){let l=ro[a];ro[a]=o,o+=l}for(let a=0;a<i;a++){let l=e[a],c=ro[l>>>r&255]++;n[c]=t[a],s[c]=l}}function Ol(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function wx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Pa(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Sx(i,t){let e=ao(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0;return i.next.i!==t.i&&(e||co(i,t)&&co(t,i)&&(qe(i.prev,i,t.prev)!==0||qe(i,t.prev,t)!==0))&&!Ex(i,t)&&(e||Tx(i,t))}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ao(i,t){return i.x===t.x&&i.y===t.y}function Mu(i,t,e,n,s=!0){let r=qe(i,t,e),o=qe(i,t,n),a=qe(e,n,i),l=qe(e,n,t);return(r>0&&o<0||r<0&&o>0)&&(a>0&&l<0||a<0&&l>0)?!0:s?!!(r===0&&Ra(i,e,t)||o===0&&Ra(i,n,t)||a===0&&Ra(e,i,n)||l===0&&Ra(e,t,n)):!1}function Ra(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ex(i,t){let e=Math.min(i.x,t.x),n=Math.max(i.x,t.x),s=Math.min(i.y,t.y),r=Math.max(i.y,t.y),o=i;do{let a=o.next;if(o.x>n&&a.x>n||o.x<e&&a.x<e||o.y>r&&a.y>r||o.y<s&&a.y<s){o=a;continue}if(o.i!==i.i&&a.i!==i.i&&o.i!==t.i&&a.i!==t.i&&Mu(o,a,i,t))return!0;o=a}while(o!==i);return!1}function co(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function Tx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do{let o=e.next;e.y>r!=o.y>r&&s<(o.x-e.x)*(r-e.y)/(o.y-e.y)+e.x&&(n=!n),e=o}while(e!==i);return n}function wu(i,t){let e=kl(i.i,i.x,i.y),n=kl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xu(i,t,e,n){let s=kl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function lo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ),Nl&&yx(i.prev,i.next)}function kl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function Ax(i,t,e,n){let s=i[t+1],r=0;for(let o=t,a=e-n;o<e;o+=n)r+=(i[a]-i[o])*(i[o+1]-s+(i[a+1]-s)),a=o;return r}var La=new jt,Hl={},Cs=i=>Array.isArray(i)?i:Hl[i]?Hl[i]:(La.set(i),Hl[i]=[La.r,La.g,La.b]),Vl=1,bi=()=>(Vl=(Vl*.61803398875+.137)%1,.04+Vl*.92),Ot=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[],this.w=[],this.ct=[],this.x=[],this.t=[],this.sw=[],this.ctr=[9999,0],this.tint=0,this.swing=0,this.M=null,this.bev=0,this.fine=[]}at(t,e){return this.ctr=[t,e],this}xf(t=0,e=0,n=0,s=0){return this.M=[t,e,n,Math.cos(s),Math.sin(s)],this}v(t,e,n,s,r,o,a,l,c){let h=this.M;if(h){let f=t*h[3]+n*h[4],u=-t*h[4]+n*h[3];t=f+h[0],e+=h[1],n=u+h[2];let p=s*h[3]+o*h[4],b=-s*h[4]+o*h[3];s=p,o=b}return this.p.push(t,e,n),this.n.push(s,r,o),this.c.push(a[0],a[1],a[2]),this.i.push(l),this.ct.push(this.ctr[0],this.ctr[1]),this.t.push(this.tint),this.sw.push(this.swing),c?this.w.push(c[0],c[1],c[2],c[3]):this.w.push(0,0,0,0),this.p.length/3-1}quad(t,e,n,s,r,o={}){let a=e[0]-t[0],l=e[1]-t[1],c=e[2]-t[2],h=s[0]-t[0],f=s[1]-t[1],u=s[2]-t[2],p=l*u-c*f,b=c*h-a*u,m=a*f-l*h,g=Math.hypot(p,b,m)||1;p/=g,b/=g,m/=g,o.n&&([p,b,m]=o.n),r=Cs(r);let d=o.id??bi(),v=o.w||[],x=this.v(...t,p,b,m,r,d,v[0]),y=this.v(...e,p,b,m,r,d,v[1]),_=this.v(...n,p,b,m,r,d,v[2]),M=this.v(...s,p,b,m,r,d,v[3]);return this.x.push(x,y,_,x,_,M),this}tri(t,e,n,s,r={}){let o=e[0]-t[0],a=e[1]-t[1],l=e[2]-t[2],c=n[0]-t[0],h=n[1]-t[1],f=n[2]-t[2],u=a*f-l*h,p=l*c-o*f,b=o*h-a*c,m=Math.hypot(u,p,b)||1;s=Cs(s);let g=r.id??bi(),d=[u/m,p/m,b/m];return this.x.push(this.v(...t,...d,s,g),this.v(...e,...d,s,g),this.v(...n,...d,s,g)),this}box(t,e,n,s,r,o,a,l={}){let c=l.r||0,h=Math.cos(c),f=Math.sin(c),u=s/2,p=o/2,b=e,m=e+r,g=u*(l.tx??1),d=p*(l.tz??1),v=l.sh||0,x=(F,w,A)=>[t+F*h+A*f,w,n-F*f+A*h],y=l.top||a,_=l.win||0,M=Math.round(l.seed??Math.random()*90);if(this.bev&&!_&&l.topId===void 0&&!l.bot){let F=Math.min(this.bev,Math.min(s,r,o)*.24);if(F>.012){let w=[x(-u,b,p),x(u,b,p),x(u,b,-p),x(-u,b,-p),x(-g+v,m,d),x(g+v,m,d),x(g+v,m,-d),x(-g+v,m,-d)],A=[[0,1,5,4,a],[1,2,6,5,l.front||a],[2,3,7,6,a],[3,0,4,7,l.back||a],[4,5,6,7,y]],U=bi(),H={},R=[],k=(z,Y,q)=>{let J=Math.hypot(Y[0]-z[0],Y[1]-z[1],Y[2]-z[2])||1,ht=Math.min(q,J*.4)/J;return[(Y[0]-z[0])*ht,(Y[1]-z[1])*ht,(Y[2]-z[2])*ht]};A.forEach((z,Y)=>{let[q,J,,ht]=z.slice(0,4).map(Rt=>w[Rt]),bt=[J[0]-q[0],J[1]-q[1],J[2]-q[2]],ut=[ht[0]-q[0],ht[1]-q[1],ht[2]-q[2]],nt=[bt[1]*ut[2]-bt[2]*ut[1],bt[2]*ut[0]-bt[0]*ut[2],bt[0]*ut[1]-bt[1]*ut[0]],_t=Math.hypot(...nt)||1;nt=nt.map(Rt=>Rt/_t),R.push(nt);let kt=Cs(z[4]),Dt=[0,1,2,3].map(Rt=>{let Gt=w[z[Rt]],te=w[z[(Rt+1)%4]],Yt=w[z[(Rt+3)%4]],ie=Y<4&&Rt<2,ot=ie?Rt===0?k(Gt,te,F):[0,0,0]:k(Gt,te,F),Ce=ie?Rt===1?k(Gt,Yt,F):[0,0,0]:k(Gt,Yt,F),$t=[Gt[0]+ot[0]+Ce[0],Gt[1]+ot[1]+Ce[1],Gt[2]+ot[2]+Ce[2]];return H[Y+"_"+z[Rt]]=this.v(...$t,...nt,kt,U)});this.x.push(Dt[0],Dt[1],Dt[2],Dt[0],Dt[2],Dt[3])});let B=(z,Y,q,J)=>{let ht=H[z+"_"+J],bt=H[z+"_"+q],ut=H[Y+"_"+q],nt=H[Y+"_"+J];this.x.push(ht,bt,ut,ht,ut,nt)};B(0,1,1,5),B(1,2,2,6),B(2,3,3,7),B(3,0,0,4),B(0,4,5,4),B(1,4,6,5),B(2,4,7,6),B(3,4,4,7);for(let[z,Y,q]of[[4,3,0],[5,0,1],[6,1,2],[7,2,3]])this.x.push(H[Y+"_"+z],H[q+"_"+z],H["4_"+z]);return this}}let T=F=>_?[[0,0,M,_],[F,0,M,_],[F,r,M,_],[0,r,M,_]]:null;return this.quad(x(-u,b,p),x(u,b,p),x(g+v,m,d),x(-g+v,m,d),a,{w:T(s)}),this.quad(x(u,b,-p),x(-u,b,-p),x(-g+v,m,-d),x(g+v,m,-d),a,{w:T(s)}),this.quad(x(u,b,p),x(u,b,-p),x(g+v,m,-d),x(g+v,m,d),l.front||a,{w:T(o)}),this.quad(x(-u,b,-p),x(-u,b,p),x(-g+v,m,d),x(-g+v,m,-d),l.back||a,{w:T(o)}),this.quad(x(-g+v,m,d),x(g+v,m,d),x(g+v,m,-d),x(-g+v,m,-d),y,l.topId!==void 0?{id:l.topId}:{}),l.bot&&this.quad(x(-u,b,-p),x(u,b,-p),x(u,b,p),x(-u,b,p),a),this}bevel(t,e,n,s,r={}){let o=0,a=t.length;for(let y=0;y<a;y++){let[_,M]=t[(y+a-1)%a],[T,F]=t[y];o+=_*F-T*M}o>0&&(t=t.slice().reverse());let l=r.b||.35,c=[];for(let y=0;y<a;y++){let _=t[(y+a-1)%a],M=t[y],T=t[(y+1)%a],F=Math.hypot(M[0]-_[0],M[1]-_[1]),w=Math.hypot(T[0]-M[0],T[1]-M[1]);if(F<.05||w<.05)continue;let A=Math.min(l,F*.3),U=Math.min(l,w*.3),H=((M[0]-_[0])*(T[1]-M[1])-(M[1]-_[1])*(T[0]-M[0]))/(F*w);if(Math.abs(H)<.17){c.push(M);continue}c.push([M[0]-(M[0]-_[0])/F*A,M[1]-(M[1]-_[1])/F*A],[M[0]+(T[0]-M[0])/w*U,M[1]+(T[1]-M[1])/w*U])}let h=c.length;if(h<3)return this.prism(t,e,n,s,r);let f=(y,_)=>u(y,y.map((M,T)=>{let F=y[(T+h-1)%h],w=y[(T+1)%h],A=M[0]-F[0],U=M[1]-F[1],H=w[0]-M[0],R=w[1]-M[1],k=Math.hypot(A,U)||1,B=Math.hypot(H,R)||1;A/=k,U/=k,H/=B,R/=B;let z=U+R,Y=-(A+H),q=Math.hypot(z,Y)||1,J=Math.max(.35,(U*z-A*Y)/q);return[M[0]+z/q*_/J,M[1]+Y/q*_/J]})),u=(y,_)=>{for(let M=0;M<h;M++){let T=(M+1)%h;(y[T][0]-y[M][0])*(_[T][0]-_[M][0])+(y[T][1]-y[M][1])*(_[T][1]-_[M][1])<=0&&(_[M]=_[T]=[(_[M][0]+_[T][0])/2,(_[M][1]+_[T][1])/2])}return _},p=f(c,l),b=r.win||0,m=r.cw??.1,g=2.9+m*2.6,d=Math.round(r.seed??Math.random()*90)+m,v=n-l,x=0;for(let y=0;y<h;y++){let[_,M]=c[y],[T,F]=c[(y+1)%h],w=Math.hypot(T-_,F-M);if(w<.02)continue;let A=typeof s=="function"?s(y):s,U=w>1.6?b:0,H=Math.max(1,Math.round(w/g)),R=x*g,k=(x+H)*g;U&&r.out&&r.out.push({x:_,z:M,tx:(T-_)/w,tz:(F-M)/w,l:w,nc:H,cell:x}),this.quad([_,e,M],[T,e,F],[T,v,F],[_,v,M],A,{w:U?[[R,e,d,U],[k,e,d,U],[k,v,d,U],[R,v,d,U]]:null}),U&&(x+=H);let B=p[y],z=p[(y+1)%h];this.quad([_,v,M],[T,v,F],[z[0],n,z[1]],[B[0],n,B[1]],r.top||A,{})}if(r.top!==null&&this.flat(p,n,r.top||s,r.topW),r.par){let y=this.x.length,_=r.par,M=f(c,l+.24);for(let T=0;T<h;T++){let F=(T+1)%h,w=p[T],A=p[F],U=M[T],H=M[F];this.quad([w[0],n,w[1]],[A[0],n,A[1]],[A[0],n+_,A[1]],[w[0],n+_,w[1]],r.top||s),this.quad([H[0],n,H[1]],[U[0],n,U[1]],[U[0],n+_,U[1]],[H[0],n+_,H[1]],r.top||s),this.quad([w[0],n+_,w[1]],[A[0],n+_,A[1]],[H[0],n+_,H[1]],[U[0],n+_,U[1]],r.cap||"#ffffff")}this.fine.push([y,this.x.length])}return this}prism(t,e,n,s,r={}){let o=0,a=t.length;for(let f=0;f<a;f++){let[u,p]=t[(f+a-1)%a],[b,m]=t[f];o+=u*m-b*p}o>0&&(t=t.slice().reverse());let l=r.win||0,c=Math.round(r.seed??Math.random()*90),h=0;for(let f=0;f<a;f++){let[u,p]=t[f],[b,m]=t[(f+1)%a],g=Math.hypot(b-u,m-p);if(g<.05)continue;let d=typeof s=="function"?s(f):s;this.quad([u,e,p],[b,e,m],[b,n,m],[u,n,p],d,{w:l?[[h,e,c,l],[h+g,e,c,l],[h+g,n,c,l],[h,n,c,l]]:null}),h+=Math.ceil(g/3)*3}return r.top!==null&&this.flat(t,n,r.top||s,r.topW),this}court(t,e,n,s,r={}){let o=Ui(t),a=t.map(([u,p])=>[o[0]+(u-o[0])*e,o[1]+(p-o[1])*e]),l=t.length,c=0;for(let u=0;u<l;u++){let[p,b]=t[(u+l-1)%l],[m,g]=t[u];c+=p*g-m*b}this.prism(t,0,n,s,{...r,top:null});let h=bi(),f=bi();this.flat(a,.3,"#b9d29a");for(let u=0;u<l;u++){let p=(u+1)%l,b=t[u],m=t[p],g=a[u],d=a[p],v=Math.hypot(d[0]-g[0],d[1]-g[1]),x=[[b[0],n,b[1]],[m[0],n,m[1]],[d[0],n,d[1]],[g[0],n,g[1]]],y=[[d[0],0,d[1]],[g[0],0,g[1]],[g[0],n,g[1]],[d[0],n,d[1]]],_=[[0,0,44,1],[v,0,44,1],[v,n,44,1],[0,n,44,1]];c>0?(this.quad(x[1],x[0],x[3],x[2],r.top,{id:h}),this.quad(y[1],y[0],y[3],y[2],s,{w:_,id:f})):(this.quad(...x,r.top,{id:h}),this.quad(...y,s,{w:_,id:f}))}return this}flat(t,e,n,s,r){let o=t.flat(),a=Bl(o);n=Cs(n),r=r??bi();let l=this.p.length/3;for(let[c,h]of t)this.v(c,typeof e=="function"?e(c,h):e,h,0,1,0,n,r,s);for(let c=0;c<a.length;c+=3){let[h,f,u]=[a[c],a[c+1],a[c+2]],[p,b]=t[h],[m,g]=t[f],[d,v]=t[u];(m-p)*(v-b)-(g-b)*(d-p)<0?this.x.push(l+h,l+f,l+u):this.x.push(l+h,l+u,l+f)}return this}cyl(t,e,n,s,r,o,a,l,c={}){l=Cs(l);let h=bi(),f=c.axis,u=(m,g,d)=>{let v=Math.cos(m)*g,x=Math.sin(m)*g;return f==="z"?[t+v,e+x,n+d]:f==="x"?[t+d,e+v,n+x]:[t+v,e+d,n+x]},p=m=>{let g=Math.cos(m),d=Math.sin(m);return f==="z"?[g,d,0]:f==="x"?[0,g,d]:[g,0,d]},b=this.p.length/3;for(let m=0;m<=a;m++){let g=m/a*Math.PI*2;this.v(...u(g,s,0),...p(g),l,h),this.v(...u(g,r,o),...p(g),l,h)}for(let m=0;m<a;m++){let g=b+m*2;f?this.x.push(g,g+2,g+1,g+1,g+2,g+3):this.x.push(g,g+1,g+2,g+1,g+3,g+2)}if(c.cap!==!1){let m=Cs(c.capCol||l),g=bi();for(let[d,v,x]of f?[[0,s,-1],[o,r,1]]:[[o,r,1]]){if(v<.01)continue;let y=f==="z"?[0,0,x]:f==="x"?[x,0,0]:[0,1,0],_=this.v(...u(0,0,d),...y,m,g);for(let M=0;M<=a;M++)this.v(...u(M/a*Math.PI*2,v,d),...y,m,g);for(let M=1;M<=a;M++)(f==="z"||f==="x"?x>0:!1)?this.x.push(_,_+M,_+M+1):this.x.push(_,_+M+1,_+M)}}return this}blob(t,e,n,s,r,o,a,l=1,c=1){a=Cs(a);let h=new ma(1,c),f=h.attributes.position,u=bi(),p=this.p.length/3;for(let b=0;b<f.count;b++){let m=f.getX(b),g=f.getY(b),d=f.getZ(b),v=l===0?1:1+.13*Math.sin(m*5+l)*Math.cos(d*4+l*2)+.08*Math.sin(g*7+l);this.v(t+m*s*v,e+g*r*v,n+d*o*v,m,g,d,a,u),this.x.push(p+b)}return this}ribbon(t,e,n,s,r,o){let a=cn(t,e/2,o),l=cn(t,-e/2,o);r=r??bi();for(let c=0;c<t.length-1;c++)this.quad([a[c][0],n,a[c][1]],[l[c][0],n,l[c][1]],[l[c+1][0],n,l[c+1][1]],[a[c+1][0],n,a[c+1][1]],s,{n:[0,1,0],id:r});return this}disc(t,e,n,s,r,o,a){let l=[];for(let c=0;c<r;c++)l.push([t+Math.cos(c/r*6.2832)*s,n+Math.sin(c/r*6.2832)*s]);return this.flat(l,e,o,null,a)}build(t){let e=new rn,n=(s,r,o,a=Float32Array)=>e.setAttribute(s,new Oe(new a(r),o));return n("position",this.p,3),n("normal",this.n,3),n("color",this.c,3),n("aId",this.i,1),t?(n("aTint",this.t,1),n("aSw",this.sw,1)):(n("aW",this.w,4),n("aC",this.ct,2)),e.setIndex(this.p.length/3>65535?new Oe(new Uint32Array(this.x),1):new Oe(new Uint16Array(this.x),1)),e}};function cn(i,t,e){let n=i.length,s=[];for(let r=0;r<n;r++){let o=i[r?r-1:e?n-2:0],a=i[r],l=i[r<n-1?r+1:e?1:n-1],c=a[0]-o[0],h=a[1]-o[1],f=l[0]-a[0],u=l[1]-a[1],p=Math.hypot(c,h),b=Math.hypot(f,u);p<1e-6?(c=f/b,h=u/b):(c/=p,h/=p),b<1e-6?(f=c,u=h):(f/=b,u/=b);let m=c+f,g=h+u,d=Math.hypot(m,g)||1;m/=d,g/=d;let v=Math.min(1.8,1/Math.max(.3,m*c+g*h));s.push([a[0]+g*t*v,a[1]-m*t*v])}return s}var Ps=i=>{let t=[],e=0,n=0;for(let s=0;s<i.length;s+=2)e+=i[s],n+=i[s+1],t.push([e/2,n/2]);return t},Ui=i=>{let t=0,e=0,n=0;for(let s=0;s<i.length;s++){let[r,o]=i[(s+i.length-1)%i.length],[a,l]=i[s],c=r*l-a*o;t+=c,e+=(r+a)*c,n+=(o+l)*c}return Math.abs(t)<1e-6?i[0]:[e/(3*t),n/(3*t),Math.abs(t/2)]},ns=i=>()=>(i=Math.imul(i^i>>>15,1|i),i^=i+Math.imul(i^i>>>7,61|i),((i^i>>>14)>>>0)/4294967296);var Rx="#2b2a33",Is="#b4d0dc",le="#ffffff",kn=(i,t,e,n,s=.22)=>{i.tint=0,i.cyl(t,n,e-s/2,n,n,s,9,Rx,{axis:"z",capCol:"#8d8c94"})};function ho(i,t,e,n,s,r,o){i.tint=1,i.box(0,n,0,t,s,e,r||le,o),i.tint=0}var wr=(i,t,e,n,s,r={})=>{let o=i.tint;i.tint=r.tint?1:0,i.box(t,e,n,.28,.55,.42,s),i.tint=0,i.blob(t+.02,e+.72,n,.15,.17,.14,"#8a5a3c",1,0),i.blob(t-.02,e+.8,n,.155,.12,.15,"#26202a",2,0),r.legs!==!1&&i.box(t+.25,e-.05,n,.5,.16,.36,r.pant||"#5b6377"),i.tint=o},Tn={car(){let i=new Ot;i.bev=.07,ho(i,4.2,1.72,.32,.62,le,{tx:.98,tz:.95}),i.tint=0,i.box(-.25,.94,0,2.5,.56,1.6,Is,{tx:.68,tz:.84}),i.tint=1,i.box(-.27,1.49,0,1.66,.06,1.33,le),i.tint=0,i.box(2.08,.62,0,.06,.14,1.4,"#fff2c4"),i.box(-2.08,.62,0,.06,.14,1.4,"#d2473f"),i.box(2.06,.36,0,.1,.16,1.6,"#55545e"),i.box(-2.06,.36,0,.1,.16,1.6,"#55545e");for(let t of[1.35,-1.3])for(let e of[.78,-.78])kn(i,t,e,.32);return i},micro(){let i=new Ot;i.bev=.07,ho(i,4.6,1.75,.36,.75,le),i.tint=0,i.box(-.12,1.11,0,4.2,.62,1.66,Is,{tx:.9,tz:.9}),i.tint=1,i.box(-.15,1.72,0,3.75,.1,1.5,le);for(let t of[-1.1,.3])i.box(t,1.11,0,.1,.62,1.68,le,{tz:.92});i.tint=0,i.box(2.29,.62,0,.05,.16,1.4,"#fff2c4"),i.box(-2.29,.7,0,.05,.3,1.5,"#d2473f");for(let t of[1.45,-1.4])for(let e of[.8,-.8])kn(i,t,e,.33);return i},cng(){let i=new Ot;i.bev=.07,i.tint=1,i.box(-.35,.3,0,1.9,.62,1.32,le),i.box(.95,.3,0,.75,.8,.95,le,{tx:.55,tz:.7}),i.box(-.3,1.62,0,2.05,.1,1.3,le,{tx:.94,tz:.9}),i.box(-1.24,.9,0,.1,.75,1.3,le),i.tint=0,i.box(.68,1,0,.06,.62,1.15,Is);for(let t of[.63,-.63]){for(let e=0;e<5;e++)i.box(-1+e*.38,.92,t,.05,.72,.04,"#2f5e41");i.box(-.25,1.24,t,1.7,.05,.04,"#2f5e41")}return wr(i,.28,.75,0,"#7a8fb0"),i.box(1.3,.72,0,.06,.16,.3,"#fff2c4"),i.box(-1.32,.48,0,.05,.14,1.1,"#d2473f"),kn(i,1.12,0,.24,.16),kn(i,-.95,.6,.26),kn(i,-.95,-.6,.26),i},rick(){let i=new Ot;i.bev=.07;let t="#4a4754";i.cyl(1.35,.42,-.03,.42,.42,.06,14,"#5c5966",{axis:"z",capCol:"#cfc9b8"});for(let n of[.56,-.62])i.cyl(-.6,.42,n,.42,.42,.06,14,"#5c5966",{axis:"z",capCol:"#cfc9b8"});i.box(.35,.55,0,2,.06,.06,t),i.box(1.3,.5,0,.08,.72,.06,t),i.box(1.22,1.18,0,.06,.05,.55,t),i.box(.62,.85,0,.3,.08,.2,"#26202a"),i.box(-.62,.5,0,.85,.2,1.02,"#c33b4c",{front:"#e9b23c"}),i.box(-.68,.7,0,.55,.22,.95,"#3f7fae"),i.box(-.98,.7,0,.1,.7,.95,"#e25d8a"),i.tint=1;let e=[[-1.12,.95],[-1.2,1.5],[-1.02,1.92],[-.6,2.08],[-.12,1.98]];for(let n=0;n<4;n++){let[s,r]=e[n],[o,a]=e[n+1];i.quad([s,r,-.54],[s,r,.54],[o,a,.54],[o,a,-.54],n%2?"#ffffff":"#ffd9a8"),i.quad([s,r,.54],[s,r,-.54],[o,a,-.54],[o,a,.54],"#f3e6d8");for(let l of[.54,-.54]){let c=[[s,r,l],[-.62,.95,l],[o,a,l]];l>0?i.tri(c[0],c[1],c[2],"#ffe7c9"):i.tri(c[0],c[2],c[1],"#ffe7c9"),l>0?i.tri(c[0],c[2],c[1],"#ffe7c9"):i.tri(c[0],c[1],c[2],"#ffe7c9")}}return i.tint=0,i.box(-1.06,.5,0,.04,.42,.9,"#f2c54b"),wr(i,-.62,.92,.22,"#d8607e",{pant:"#7d4a78"}),wr(i,-.62,.92,-.22,"#5f9a86"),i.box(.66,.95,0,.3,.6,.38,"#e8e2d2",{sh:.16}),i.blob(.9,1.72,0,.15,.17,.14,"#7a4c31",1,0),i.blob(.88,1.8,0,.155,.11,.15,"#26202a",2,0),i.box(1.02,1.32,0,.5,.08,.4,"#7a4c31"),i.box(.68,.4,.1,.14,.55,.12,"#3f6f9c"),i.box(.8,.32,-.1,.14,.62,.12,"#3f6f9c"),i},auto(){let i=new Ot;i.bev=.07,i.tint=1,i.box(-.3,.34,0,2,.3,1.1,le),i.box(1,.34,0,.5,.95,.8,le,{tx:.5}),i.box(-.3,1.72,0,2.3,.08,1.15,le),i.tint=0;for(let[t,e]of[[.75,.5],[.75,-.5],[-1.3,.5],[-1.3,-.5]])i.box(t,.6,e,.05,1.14,.05,"#6b6876");return wr(i,.4,.72,0,"#8d9cc0"),wr(i,-.55,.72,.25,"#c96f4a"),wr(i,-.55,.72,-.25,"#87a95f"),i.box(-1,.64,0,.14,.7,1.05,"#b3364c"),kn(i,1.15,0,.26,.12),kn(i,-.95,.5,.28,.14),kn(i,-.95,-.5,.28,.14),i},bus(){let i=new Ot;i.bev=.07,ho(i,9.6,2.42,.5,.95,le),i.tint=0,i.box(0,1.45,0,9.5,.92,2.36,Is),i.tint=1,i.box(0,2.37,0,9.6,.42,2.42,le);for(let t=-4;t<=4;t++)i.box(t*1.05,1.45,0,.12,.92,2.42,le);i.tint=0,i.box(0,1.02,0,9.62,.2,2.44,"#f4ead0"),i.box(4.72,1.3,0,.2,1.15,2.2,"#8fa9ba"),i.box(4.8,.72,0,.08,.22,2,"#fff2c4"),i.box(-4.8,.8,0,.06,.3,2.1,"#d2473f"),i.box(2.9,.5,-1.22,.95,1.86,.06,"#4c4a58"),i.box(-1,2.79,0,3,.22,1.6,"#d9d2c2"),i.box(4.7,.42,0,.3,.24,2.4,"#55545e");for(let t of[3.1,-2.9])for(let e of[1.08,-1.08])kn(i,t,e,.5,.3);return i.box(2.2,1,-1.32,.24,.9,.22,"#3f7fae"),i.blob(2.2,2.05,-1.34,.14,.16,.13,"#7a4c31",1,0),i},truck(){let i=new Ot;i.bev=.07,ho(i,1.7,2.1,.6,1.5,le,{});let t=i.p;for(let e=0;e<t.length;e+=3)t[e]+=2.5;i.tint=0,i.box(3.2,1.35,0,.4,.6,1.8,Is),i.box(-.75,.75,0,4.7,.2,2.2,"#7b5b45"),i.tint=0;for(let e of[1.06,-1.06])i.box(-.75,.95,e,4.7,.85,.1,"#d9a441");i.box(-3.05,.95,0,.1,.85,2.2,"#c2573f"),i.box(1.55,.95,0,.1,1.1,2.2,"#4f8a6d"),i.box(-.8,.95,0,4.3,.62,1.9,"#b79a6d");for(let e of[2.5,-1.9])for(let n of[.95,-.95])kn(i,e,n,.46,.28);return i},moto(){let i=new Ot;return i.bev=.07,kn(i,.62,0,.3,.1),kn(i,-.6,0,.3,.12),i.tint=1,i.box(.12,.5,0,.62,.28,.26,le,{tx:.8}),i.tint=0,i.box(-.42,.62,0,.72,.14,.26,"#26202a"),i.box(.55,.55,0,.08,.5,.08,"#6b6876"),i.box(.5,1,0,.06,.05,.62,"#6b6876"),i.box(-.18,.76,0,.26,.56,.4,"#4a6d8c",{sh:.1}),i.box(.14,.66,0,.44,.16,.34,"#5b6377"),i.box(.18,1.08,0,.46,.08,.5,"#4a6d8c"),i.tint=1,i.blob(-.04,1.5,0,.19,.2,.18,le,1,1),i.tint=0,i.box(-.56,.78,0,.24,.5,.38,"#c96f4a"),i.blob(-.54,1.43,0,.15,.17,.14,"#3b2a2a",1,0),i},amb(){let i=new Ot;i.bev=.07,ho(i,4.9,1.8,.38,.85,le),i.tint=1,i.box(-.2,1.23,0,4.4,.95,1.74,le,{tx:.92,tz:.94}),i.tint=0,i.box(2,1.25,0,.3,.55,1.6,Is),i.box(0,.8,0,4.92,.16,1.82,"#d2473f"),i.box(1,2.18,0,.3,.16,1,"#d2473f");for(let t of[.89,-.89])i.box(-.8,1.35,t,.16,.56,.03,"#2f9e68"),i.box(-.8,1.55,t,.56,.16,.03,"#2f9e68");for(let t of[1.5,-1.5])for(let e of[.82,-.82])kn(i,t,e,.35);return i},person(){let i=new Ot;return i.bev=.07,i.swing=.6,i.cyl(0,0,0,.2,.19,.8,8,"#4d5570",{cap:!1}),i.swing=0,i.tint=1,i.cyl(0,.74,0,.27,.15,.72,8,le),i.tint=0,i.blob(.01,1.6,0,.17,.185,.17,"#8a5a3c",0,1),i.blob(-.03,1.68,0,.178,.14,.178,"#26202a",0,1),i},woman(){let i=new Ot;return i.bev=.07,i.swing=.4,i.tint=1,i.cyl(0,0,0,.32,.15,1.42,9,le),i.swing=0,i.tint=0,i.blob(.03,1.55,0,.155,.17,.155,"#94623f",0,1),i.tint=1,i.blob(-.035,1.59,0,.185,.19,.185,"#f0f0f0",0,1),i},student(){let i=new Ot;return i.bev=.07,i.swing=.6,i.cyl(0,0,0,.18,.17,.64,8,"#33405f",{cap:!1}),i.swing=0,i.cyl(0,.6,0,.22,.13,.56,8,"#ffffff"),i.tint=1,i.box(-.2,.66,0,.18,.4,.3,le),i.tint=0,i.blob(.01,1.3,0,.155,.165,.155,"#8a5a3c",0,1),i.blob(-.03,1.37,0,.162,.125,.162,"#26202a",0,1),i},boll(){let i=new Ot;return i.bev=.03,i.cyl(0,0,0,.13,.11,.82,8,"#26262e"),i.cyl(0,.3,0,.135,.13,.16,8,"#f6cb4f",{cap:!1}),i.cyl(0,.58,0,.13,.125,.14,8,"#f6cb4f",{cap:!1}),i},dog(){let i=new Ot;return i.bev=.07,i.tint=1,i.box(0,.3,0,.62,.25,.22,le),i.box(.36,.46,0,.22,.22,.18,le),i.tint=0,i.box(.5,.47,0,.12,.1,.1,"#3a3036"),i.tint=1,i.box(.32,.66,.06,.06,.1,.05,"#c9c0b4"),i.box(.32,.66,-.06,.06,.1,.05,"#c9c0b4"),i.box(-.36,.5,0,.07,.28,.06,le,{sh:-.08}),i.swing=.6,i.box(.24,0,.07,.07,.32,.06,le),i.box(-.24,0,-.07,.07,.32,.06,le),i.swing=-.6,i.box(.24,0,-.07,.07,.32,.06,le),i.box(-.24,0,.07,.07,.32,.06,le),i},coach(){let i=new Ot;i.bev=.07,i.box(0,.1,0,19.2,.7,2.5,"#6f7280"),i.box(0,.8,0,19.4,1,2.8,"#e9ebe8"),i.box(0,1.8,0,19.3,.95,2.74,"#5d7686"),i.box(0,2.75,0,19.4,.55,2.8,"#e9ebe8",{tz:.86}),i.box(0,1.55,0,19.44,.18,2.84,"#1f8a55"),i.box(0,.95,0,19.44,.1,2.84,"#d0453c");for(let t of[-7.2,-2.4,2.4,7.2])for(let e of[1.39,-1.39])i.box(t,.85,e,1.5,1.95,.05,"#d5d9d6"),i.box(t,1.7,e,1.1,.95,.07,"#5d7686");return i.box(-4,3.3,0,3,.3,1.7,"#c9ccc9"),i.box(4,3.3,0,3,.3,1.7,"#c9ccc9"),i},nose(){let i=new Ot;return i.bev=.07,i.box(0,.8,0,1.1,2.4,2.7,"#e9ebe8",{sh:-0,tx:.35,tz:.86}),i.box(.2,1.7,0,.9,1,2.3,"#33414d",{tx:.5}),i.box(.46,1,0,.2,.22,2.2,"#fff2c4"),i.box(.2,1.42,0,.85,.18,2.74,"#1f8a55",{tx:.9}),i},tree(){let i=new Ot;return i.bev=.07,i.box(0,0,0,.34,3,.34,"#7b6152",{tx:.7,tz:.7}),i.tint=1,i.blob(0,4.2,0,2.2,1.7,2.1,"#dcebcf",1,1),i.blob(1.3,4.3,-.6,1.2,1,1.2,le,6,1),i.blob(-.4,4.4,1.3,1.25,1.05,1.2,le,7,1),i.blob(.9,5.3,.5,1.5,1.25,1.5,"#f4fff0",3,1),i.blob(-1,4.9,-.7,1.3,1.1,1.3,"#e9f6e2",5,1),i},palm(){let i=new Ot;i.bev=.07,i.cyl(0,0,0,.2,.13,7,6,"#94816b"),i.tint=1;for(let t=0;t<9;t++){let e=t/9*6.283,n=Math.cos(e),s=Math.sin(e),r=7,o=[n*1.5,r+.55,s*1.5],a=[n*2.9,r-.55,s*2.9],l=.34;for(let c of[1,-1]){let h=[0,r,0],f=[o[0]-s*l*c,o[1],o[2]+n*l*c],u=[o[0]+s*l*c,o[1],o[2]-n*l*c];i.quad(h,f,a,u,le)}}return i},pole(){let i=new Ot;return i.bev=.07,i.box(0,0,0,.22,8.2,.22,"#a7a29a",{tx:.7,tz:.7}),i.box(0,7.2,0,.12,.12,1.7,"#8d877f"),i.box(0,6.4,0,.12,.12,1.2,"#8d877f"),i.box(.15,5,0,.3,.5,.34,"#c9c3b6"),i},lamp(){let i=new Ot;return i.bev=.07,i.cyl(0,0,0,.1,.07,7.4,6,"#77767f"),i.box(.8,7.3,0,1.7,.08,.1,"#77767f"),i.box(1.6,7.18,0,.6,.12,.26,"#ffedb0"),i},tank(){let i=new Ot;return i.bev=.07,i.cyl(0,0,0,.62,.62,1.3,10,"#4a4852",{cap:!1}),i.cyl(0,1.3,0,.62,.2,.3,10,"#5a5863"),i},stall(){let i=new Ot;i.bev=.07,i.box(0,0,0,2.2,.95,1.3,"#8a6a4e"),i.box(0,.95,0,2.3,.06,1.4,"#c39a6b");for(let[t,e]of[[1,.6],[1,-.6],[-1,.6],[-1,-.6]])i.box(t,.95,e,.07,1.35,.07,"#7b5b45");i.tint=1,i.box(0,2.3,0,2.9,.1,2.1,le,{tx:.9}),i.tint=0,i.cyl(.5,1,.2,.17,.15,.3,8,"#c9ccc9");for(let t=0;t<5;t++)i.cyl(-.7+t*.22,1,.4,.05,.06,.14,6,"#e8c08a");return i.box(-.4,1.4,-.55,1.2,.6,.12,"#e2574c"),i.box(0,.42,1.5,2.2,.08,.34,"#a77b52"),i.box(-.9,0,1.5,.08,.42,.3,"#7b5b45"),i.box(.9,0,1.5,.08,.42,.3,"#7b5b45"),i.box(-.35,.5,1.5,.28,.6,.4,"#7a8fb0"),i.blob(-.35,1.28,1.5,.14,.17,.14,"#8a5a3c",1,0),i.box(.45,.5,1.5,.28,.6,.4,"#b7604f"),i.blob(.45,1.28,1.5,.14,.17,.14,"#6f4630",1,0),i},cart(){let i=new Ot;return i.bev=.07,i.box(0,.7,0,1.7,.5,.95,"#e3b23c",{front:"#c33b4c"}),i.box(0,1.2,0,1.6,.42,.85,"#cfe0e6"),i.cyl(-.5,.36,.5,.36,.36,.05,12,"#5c5966",{axis:"z",capCol:"#cfc9b8"}),i.cyl(-.5,.36,-.55,.36,.36,.05,12,"#5c5966",{axis:"z",capCol:"#cfc9b8"}),i.box(.7,0,0,.08,.7,.08,"#7b5b45"),i.box(0,1.2,0,.06,1.2,.06,"#7b5b45"),i.tint=1,i.cyl(0,2.3,0,1.35,.05,.5,8,le),i.tint=0,i.blob(.2,1.7,.1,.35,.2,.3,"#e8c793",4,1),i}},Ls=(i,t,e,n,s,r,o,a=0,l)=>()=>{let c=new Ot;return c.tint=1,c.box(0,e,0,i,n,t,le),c.tint=0,c.box(a,s,0,o,r,t*.92,Is),l&&(c.tint=1,c.box(a,s+r,0,o,.1,t*.94,le)),c},fo={car:Ls(4.2,1.72,.2,.74,.94,.58,2.1,-.25,1),micro:Ls(4.6,1.75,.2,.9,1.1,.68,4,-.1,1),cng:Ls(2.5,1.32,.2,.75,.95,.7,1.9,-.2,1),auto:Ls(2.6,1.1,.3,.4,.7,1,1.9,-.2,1),bus:Ls(9.6,2.42,.3,1.15,1.45,.92,9.5,0,1),truck:Ls(6.4,2.1,.4,1.4,1.35,.6,1.4,2.5),amb:Ls(4.9,1.8,.2,1.05,1.25,.9,4.2,-.2,1),rick(){let i=new Ot;return i.box(.2,.3,0,2.2,.3,.8,"#4a4754"),i.tint=1,i.box(-.7,.7,0,1,1.35,1,le,{tx:.8}),i.tint=0,i.box(.7,.5,0,.4,1.3,.4,"#e8e2d2"),i},moto(){let i=new Ot;return i.tint=1,i.box(0,.15,0,1.6,.55,.3,le),i.tint=0,i.box(-.2,.7,0,.4,.95,.4,"#4a6d8c"),i},person(){let i=new Ot;return i.box(0,0,0,.34,.78,.34,"#4d5570"),i.tint=1,i.box(0,.74,0,.46,.72,.5,le,{tx:.6,tz:.6}),i.tint=0,i.box(0,1.44,0,.28,.36,.28,"#3a2a2a"),i},woman(){let i=new Ot;return i.tint=1,i.box(0,0,0,.58,1.4,.58,le,{tx:.5,tz:.5}),i.box(-.02,1.4,0,.32,.36,.32,"#f0f0f0"),i.tint=0,i},student(){let i=new Ot;return i.box(0,0,0,.32,.62,.32,"#33405f"),i.box(0,.6,0,.4,.56,.4,"#ffffff",{tx:.6,tz:.6}),i.box(0,1.14,0,.28,.33,.28,"#3a2a2a"),i},tree(){let i=new Ot;return i.box(0,0,0,.34,3,.34,"#7b6152"),i.tint=1,i.blob(0,4.3,0,2.4,2,2.3,le,1,0),i.blob(.4,5.3,0,1.7,1.5,1.7,"#f4fff0",3,0),i}},Su={heli(i){let t=new Ot;t.blob(.4,1.75,0,2.5,1.25,1.15,i,0,2),t.blob(1.55,1.95,0,1.5,.98,1,"#bfe0ec",0,2),t.box(.2,2.75,0,1.7,.45,.8,i,{tx:.7}),t.box(.2,3,0,.18,.3,.18,"#6b7486"),t.box(-4.2,1.7,0,5,.52,.5,i),t.box(-6.5,2,0,.9,1.7,.14,i,{tx:.6,sh:-.3}),t.box(-5.8,1.95,0,.6,.1,2,"#ffffff"),t.box(-.2,1.35,0,3.2,.16,2.36,"#ffffff");for(let e of[1.05,-1.05]){t.box(.3,0,e,4,.12,.14,"#4b5263");for(let n of[-.8,1.3])t.box(n,.1,e*.9,.1,.9,.1,"#4b5263")}return t},rotor(){let i=new Ot;for(let t of[0,Math.PI/2])i.xf(0,0,0,t),i.box(0,0,0,11.4,.07,.34,"#4b5263",{bot:1});return i.M=null,i.cyl(0,-.1,0,.28,.2,.3,8,"#6b7486"),i},tail(){let i=new Ot;return i.box(0,-.95,0,.16,1.9,.06,"#4b5263"),i.box(0,-.08,0,1.9,.16,.06,"#4b5263"),i},plane(i){let t=new Ot,e="#ffffff";t.cyl(-13,2.3,0,1.9,1.9,26,18,e,{axis:"x"}),t.blob(13,2.3,0,3.6,1.9,1.9,e,0,2),t.cyl(-21,2.3,0,.4,1.9,8.02,18,e,{axis:"x"}),t.box(14.7,2.75,0,1,.5,1.9,"#5f7f92",{tx:.5,tz:.8});for(let n of[1.9,-1.9])for(let s=0;s<22;s++)Math.abs(s-14.5)>0&&t.box(-10.5+s*1,2.55,n,.34,.5,.06,"#7fa3b5");t.box(-1,1.35,0,27,.5,3.5,i);for(let n of[1,-1]){let s=(r,o,a,l,c)=>{let[h,f,u]=r,[p,b,m]=o,g=[h,a,u*n],d=[f,a,u*n],v=[b,l,m*n],x=[p,l,m*n];n>0?t.quad(g,x,v,d,c):t.quad(d,v,x,g,c);let y=_=>[_[0],_[1]-.22,_[2]];n>0?t.quad(y(d),y(v),y(x),y(g),"#d9dee2"):t.quad(y(g),y(x),y(v),y(d),"#d9dee2"),t.quad(y(d),y(v),v,d,"#eceff1"),t.quad(y(v),y(d),d,v,"#eceff1")};s([-3,4.6,1.4],[-7.6,-4.9,17],1.7,2.9,"#eef1f3"),s([-19.6,-16.2,.4],[-21.6,-19.9,6.2],3.2,3.6,"#eef1f3"),t.cyl(-.2,1,n*5.6,.95,.85,3.6,12,i,{axis:"x",capCol:"#4b5263"}),t.box(1,1.7,n*5.6,2,.5,.3,e)}return t.box(-18.6,3.6,0,4.4,6,.32,i,{tx:.5,sh:-2.2}),t}},vi={car:["\u09AA\u09CD\u09B0\u09BE\u0987\u09AD\u09C7\u099F \u0995\u09BE\u09B0","Private car",["\u0997","\u0995","\u0996"],42,4.4,5,1],micro:["\u09AE\u09BE\u0987\u0995\u09CD\u09B0\u09CB\u09AC\u09BE\u09B8","Microbus",["\u099A"],38,4.8,10,1],cng:["\u09B8\u09BF\u098F\u09A8\u099C\u09BF \u0985\u099F\u09CB\u09B0\u09BF\u0995\u09B6\u09BE","CNG auto-rickshaw",["\u09A5"],32,3,3,1.05],rick:["\u09B0\u09BF\u0995\u09B6\u09BE","Rickshaw",null,12,3,2,1.12],auto:["\u09AC\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09BF \u09B0\u09BF\u0995\u09B6\u09BE","Battery rickshaw",null,19,3,5,1.08],bus:["\u09B2\u09CB\u0995\u09BE\u09B2 \u09AC\u09BE\u09B8","Local bus",["\u09AC"],32,10,42,1],truck:["\u099F\u09CD\u09B0\u09BE\u0995","Truck",["\u099F"],28,7,2,1],moto:["\u09AE\u09CB\u099F\u09B0\u09B8\u09BE\u0987\u0995\u09C7\u09B2","Motorcycle",["\u09B2","\u09B9"],46,2,2,1.1],amb:["\u0985\u09CD\u09AF\u09BE\u09AE\u09CD\u09AC\u09C1\u09B2\u09C7\u09A8\u09CD\u09B8","Ambulance",["\u099B"],44,5.2,5,1]};var zi="#ffffff",is="#c99a66",ss="#8a6345",Eu={cloth:["\u0995\u09BE\u09AA\u09A1\u09BC\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","Clothes rack","\u0997\u09C7\u099E\u09CD\u099C\u09BF, \u09B6\u09BE\u09B0\u09CD\u099F, \u09A5\u09CD\u09B0\u09BF \u09AA\u09BF\u09B8","T-shirts, shirts, three-piece sets"],fruit:["\u09AB\u09B2\u09C7\u09B0 \u09AD\u09CD\u09AF\u09BE\u09A8","Fruit van","\u0995\u09AE\u09B2\u09BE, \u0986\u09AA\u09C7\u09B2, \u09AA\u09C7\u09AF\u09BC\u09BE\u09B0\u09BE, \u0995\u09B2\u09BE","Oranges, apples, guavas, bananas"],shoe:["\u099C\u09C1\u09A4\u09BE \u09B8\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09C7\u09B2","Shoe stall","\u09B8\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09C7\u09B2, \u0995\u09C7\u09A1\u09B8, \u09A8\u09BE\u0997\u09B0\u09BE","Sandals, sneakers, nagra"],tea:["\u099F\u0982 \u09A6\u09CB\u0995\u09BE\u09A8","Tea stall","\u09A6\u09C1\u09A7 \u099A\u09BE, \u09B0\u0982 \u099A\u09BE, \u09AC\u09BF\u09B8\u09CD\u0995\u09C1\u099F","Milk tea, black tea, biscuits"],cover:["\u09AE\u09CB\u09AC\u09BE\u0987\u09B2\u09C7\u09B0 \u0995\u09AD\u09BE\u09B0","Phone covers","\u0995\u09AD\u09BE\u09B0, \u099A\u09BE\u09B0\u09CD\u099C\u09BE\u09B0, \u0987\u09AF\u09BC\u09BE\u09B0\u09AB\u09CB\u09A8","Covers, chargers, earphones"],jhal:["\u099D\u09BE\u09B2\u09AE\u09C1\u09A1\u09BC\u09BF","Jhalmuri","\u099D\u09BE\u09B2\u09AE\u09C1\u09A1\u09BC\u09BF, \u099A\u09BE\u09A8\u09BE\u099A\u09C1\u09B0, \u099B\u09CB\u09B2\u09BE","Spicy puffed rice, chanachur, chickpeas"],juice:["\u0986\u0996\u09C7\u09B0 \u09B0\u09B8","Sugarcane juice","\u09AC\u09B0\u09AB \u09A6\u09C7\u0993\u09AF\u09BC\u09BE \u0986\u0996\u09C7\u09B0 \u09B0\u09B8","Cold sugarcane juice"],bag:["\u09AC\u09CD\u09AF\u09BE\u0997\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","Bags","\u09AD\u09CD\u09AF\u09BE\u09A8\u09BF\u099F\u09BF \u09AC\u09CD\u09AF\u09BE\u0997, \u09B8\u09CD\u0995\u09C1\u09B2 \u09AC\u09CD\u09AF\u09BE\u0997","Handbags, school bags"],fuchka:["\u09AB\u09C1\u099A\u0995\u09BE \u099A\u099F\u09AA\u099F\u09BF","Fuchka cart","\u09AB\u09C1\u099A\u0995\u09BE, \u099A\u099F\u09AA\u099F\u09BF, \u09A6\u0987 \u09AB\u09C1\u099A\u0995\u09BE","Fuchka, chotpoti, yoghurt fuchka"],watch:["\u0998\u09A1\u09BC\u09BF \u0993 \u099A\u09B6\u09AE\u09BE","Watches and sunglasses","\u0998\u09A1\u09BC\u09BF, \u09B0\u09CB\u09A6\u099A\u09B6\u09AE\u09BE, \u09AC\u09C7\u09B2\u09CD\u099F","Watches, sunglasses, belts"],veg:["\u09B8\u09AC\u099C\u09BF\u09B0 \u09AD\u09CD\u09AF\u09BE\u09A8","Vegetable van","\u099F\u09AE\u09C7\u099F\u09CB, \u09B2\u09BE\u0989, \u09B6\u09BF\u09AE, \u09A7\u09A8\u09C7\u09AA\u09BE\u09A4\u09BE","Tomatoes, gourds, beans, coriander"],kebab:["\u0995\u09BE\u09AC\u09BE\u09AC \u0993 \u099A\u09BE\u09AA","Kebab grill","\u09B6\u09BF\u0995 \u0995\u09BE\u09AC\u09BE\u09AC, \u0997\u09B0\u09C1\u09B0 \u099A\u09BE\u09AA, \u09B2\u09C1\u099A\u09BF","Seekh kebab, beef chap, luchi"],toy:["\u0996\u09C7\u09B2\u09A8\u09BE\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","Toys and balloons","\u09AC\u09C7\u09B2\u09C1\u09A8, \u0997\u09BE\u09A1\u09BC\u09BF, \u09AA\u09C1\u09A4\u09C1\u09B2","Balloons, cars, dolls"],dab:["\u09A1\u09BE\u09AC\u09C7\u09B0 \u09AD\u09CD\u09AF\u09BE\u09A8","Green coconuts","\u0995\u099A\u09BF \u09A1\u09BE\u09AC","Fresh green coconuts"],rice:["\u09AD\u09BE\u09A4\u09C7\u09B0 \u09B9\u09CB\u099F\u09C7\u09B2","Street kitchen","\u09AD\u09BE\u09A4, \u09A1\u09BE\u09B2, \u09AD\u09B0\u09CD\u09A4\u09BE, \u09AE\u09BE\u099B","Rice, dal, bhorta, fish"],book:["\u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u09AC\u0987","Second-hand books","\u0997\u09B2\u09CD\u09AA, \u0989\u09AA\u09A8\u09CD\u09AF\u09BE\u09B8, \u0997\u09BE\u0987\u09A1, \u09AE\u09CD\u09AF\u09BE\u0997\u09BE\u099C\u09BF\u09A8","Novels, stories, guides, magazines"]},Ye=(i,t,e,n,s)=>{let r=s?-.35:0;i.cyl(t,Math.max(0,r),e,.2,.17,.75,7,"#4d5570"),i.cyl(t,.7+r,e,.24,.15,.66,7,n),i.blob(t,1.52+r,e,.155,.17,.155,"#8a5a3c",0,1),i.blob(t-.02,1.6+r,e,.165,.12,.165,"#26202a",0,1)},Ds=(i,t,e,n=2.5,s=1.35)=>{i.box(t,.4,e,.06,n-.1,.06,ss),i.tint=1;let r=[t,n+.45,e];for(let o=0;o<8;o++){let a=o/8*6.2832,l=(o+1)/8*6.2832,c=[t+Math.cos(l)*s,n,e+Math.sin(l)*s],h=[t+Math.cos(a)*s,n,e+Math.sin(a)*s];i.tri(c,h,r,o%2?zi:"#fff3d6",{id:.3+o%2*.2}),i.tri(h,c,r,"#e9e4da",{id:.3+o%2*.2})}i.tint=0},Sr=(i,t=2.6,e=1.9,n=2.35)=>{for(let o of[e/2-.1,.1-e/2])for(let a of[t/2-.1,.1-t/2])i.box(o,0,a,.06,n+(o>0?-.2:.1),.06,ss);i.tint=1;let s=[[e/2+.3,n-.25],[-e/2,n+.15]],r=(o,a,l)=>[s[o][0],s[o][1]+l,a];i.quad(r(0,t/2,.05),r(0,-t/2,.05),r(1,-t/2,.05),r(1,t/2,.05),zi),i.quad(r(1,t/2,0),r(1,-t/2,0),r(0,-t/2,0),r(0,t/2,0),"#e3ded2"),i.quad(r(0,t/2,-.28),r(0,-t/2,-.28),r(0,-t/2,.05),r(0,t/2,.05),zi),i.tint=0},Ia=(i,t=.75,e=2.2,n=1,s=is)=>{i.box(0,t,0,n,.1,e,s);for(let r of[n/2-.08,.08-n/2])for(let o of[e/2-.1,.1-e/2])i.box(r,0,o,.08,t,.08,ss)},uo=(i,t=is)=>{i.box(0,.62,0,1.15,.12,2.1,t),i.box(.56,.74,0,.05,.16,2.1,t),i.box(-.56,.74,0,.05,.16,2.1,t);for(let[e,n]of[[.62,.5],[-.62,.5]])i.cyl(e-.03,.36,n,.36,.36,.06,12,"#3a3a45",{axis:"x",capCol:"#d9d4c6"});i.cyl(-.03,.3,-.85,.3,.3,.06,12,"#3a3a45",{axis:"x",capCol:"#d9d4c6"})},ai=(i,t,e,n,s=.13,r=.8)=>{for(let[o,a,l]of[[0,0,0],[.22,.05,0],[-.05,.22,0],[.2,.27,0],[.1,.13,.17]])i.blob(t+o-.1,r+s*.6+l,e+a-.1,s*1.12,s*1.12,s*1.12,n,0,0)},Cx=i=>{let t=new Ot,e=/fruit|shoe|jhal|juice|fuchka|watch|dab/.test(i);return t.box(0,0,0,1.1,.85,2.1,{cloth:"#e58fb0",fruit:"#f29a3a",tea:"#7fb3cf",juice:"#69b08d",fuchka:"#f6cb4f",veg:"#8fbf58",kebab:"#3a3a45",dab:"#8fbf58",cover:"#2f3b68"}[i]||is),i!=="toy"&&i!=="veg"&&i!=="cover"&&(t.tint=1,e?t.cyl(-.3,2.4,0,1.35,.05,.5,7,zi,{cap:!1}):t.box(0,2.3,0,2,.12,2.6,zi),t.tint=0),t.box(-.85,0,.3,.36,1.7,.4,"#5b6f9a"),t};function Gl(i,t){if(t)return Cx(i);let e=new Ot,n=["#ef6a5a","#5b9bc4","#f6cb4f","#69b08d","#e58fb0","#f29a56","#8f7fc0"];if(i==="cloth"){Sr(e),e.box(0,1.62,0,.05,.05,2.2,"#6b6876");for(let s=0;s<7;s++)e.box(0,.82,s*.32-.96,.42,.8,.13,n[s],{tx:.72});Ia(e,.5,2.1,.7);for(let s=0;s<4;s++)e.box(0,.6,s*.5-.75,.5,.12+s%2*.07,.4,n[(s*2+1)%7]);Ye(e,-.75,.6,"#f4f0e6")}else if(i==="fruit")uo(e),ai(e,.25,-.75,"#f29a3a"),ai(e,.25,-.2,"#d8433a"),ai(e,.25,.35,"#a9cf5e"),ai(e,-.2,-.5,"#f6cb4f"),ai(e,-.2,.1,"#f29a3a"),ai(e,.1,.85,"#d8433a",.11),Ds(e,-.35,0,2.6,1.45),Ye(e,-.95,.4,"#7fb3cf");else if(i==="shoe"){e.box(0,0,0,1.3,.3,2.3,zi),e.box(-.35,.3,0,.55,.3,2.3,zi);for(let s=0;s<6;s++)for(let[r,o]of[[.3,.3],[-.35,.6]])e.box(r,o,s*.37-.98,.3,.1,.1,n[(s+(o>.5?3:0))%7]),e.box(r,o,s*.37-.84,.3,.1,.1,n[(s+(o>.5?3:0))%7]);Ds(e,-.5,.7,2.5,1.2),Ye(e,-1,-.3,"#ef6a5a",1)}else if(i==="tea"){Sr(e,2.4,1.9),e.box(-.1,0,0,.9,.9,2,"#7fb3cf"),e.box(-.1,.9,0,1,.07,2.1,is),e.cyl(0,.97,-.55,.2,.16,.32,9,"#d9dcdc"),e.cyl(0,.97,-.05,.17,.13,.28,9,"#d9dcdc");for(let s=0;s<4;s++)e.cyl(.2,.97,.25+s*.17,.05,.06,.13,6,"#d98f4a");for(let s=0;s<5;s++)e.cyl(-.38,1,.1+s*.2,.08,.08,.28,7,n[s]);Ye(e,-.8,0,"#f4f0e6"),e.box(1.5,.4,0,.34,.07,2.1,is);for(let s of[.9,-.9])e.box(1.5,0,s,.28,.4,.08,ss);Ye(e,1.5,.55,"#69b08d",1),Ye(e,1.5,-.45,"#ef6a5a",1)}else if(i==="cover"){Ia(e,.7,2,.8,zi),e.box(-.35,.8,0,.06,1.35,2,"#2f3b68");for(let s=0;s<3;s++)for(let r=0;r<6;r++)e.box(-.3,.92+s*.4,r*.31-.78,.04,.3,.17,n[(r+s*2)%7]);for(let s=0;s<5;s++)e.box(.15,.8,s*.38-.76,.4,.06,.24,n[(s+3)%7]);Ye(e,-.85,.5,"#f6cb4f")}else if(i==="jhal"){e.cyl(0,0,0,.3,.42,.8,9,is),e.cyl(0,.8,0,.62,.66,.12,14,"#f0e2c4"),e.cyl(0,.9,0,.36,.1,.35,10,"#fbeecb");for(let s=0;s<6;s++)e.cyl(Math.cos(s)*.47,.92,Math.sin(s)*.47,.08,.08,.2,7,n[s]);Ye(e,-.8,0,"#69b08d"),Ds(e,-.45,-.5,2.45,1.1)}else if(i==="juice"){uo(e,"#69b08d"),e.box(0,.74,.3,.8,.55,.8,"#ef6a5a");for(let s of[1.3,1.52])e.cyl(-.25,s,.3,.11,.11,.55,10,"#d9dcdc",{axis:"x"});e.cyl(-.45,1.42,.3,.42,.42,.05,14,"#f6cb4f",{axis:"x"});for(let s=0;s<7;s++)e.box(-.3+s%3*.1,.8+(s/3|0)*.09,-.62,.07,.07,1.2,"#b9c96a");for(let s=0;s<3;s++)e.cyl(.4,.74,-.2-s*.22,.07,.09,.2,7,"#e2ecae");Ds(e,-.4,-.3,2.6,1.3),Ye(e,-1,.3,"#f29a56")}else if(i==="bag"){Sr(e);for(let s of[1.75,1.15])for(let r=0;r<5;r++)e.box(-.1,s-.42,r*.46-.92,.2,.42,.36,n[(r*2+(s>1.5?0:3))%7]),e.box(-.1,s,r*.46-.92,.04,.2,.18,ss);e.box(.2,0,0,.8,.35,2.2,zi);for(let s=0;s<4;s++)e.box(.2,.35,s*.5-.75,.5,.36,.36,n[(s+2)%7]);Ye(e,-.8,.2,"#8f7fc0")}else if(i==="fuchka"){uo(e,"#f6cb4f"),e.box(-.05,.74,.1,.9,.62,1.3,"#dcebee"),e.blob(-.05,.98,.1,.36,.3,.55,"#eebf6e",4,1),e.box(.35,.74,-.75,.4,.18,.4,"#ef6a5a"),e.cyl(-.15,.74,-.75,.26,.3,.3,10,"#d9dcdc"),Ds(e,-.1,.1,2.65,1.5),Ye(e,-1,.1,"#ef6a5a");for(let s of[.6,-.6])e.cyl(1.4,0,s,.18,.2,.42,8,n[s>0?1:0]);Ye(e,1.4,.6,"#e58fb0",1)}else if(i==="watch"){Ia(e,.8,1.7,.8,"#2f3b68"),e.quad([.4,.92,.8],[.4,.92,-.8],[-.4,1.35,-.8],[-.4,1.35,.8],"#fffdf4");for(let s=0;s<3;s++)for(let r=0;r<6;r++)e.box(.22-s*.22,.99+s*.12,r*.26-.65,.1,.06,.14,s===1?"#26202a":n[r]);Ye(e,-.8,0,"#fffdf4"),Ds(e,-.5,.7,2.45,1.1)}else if(i==="veg"){uo(e),ai(e,.3,-.8,"#e04b3c",.12),ai(e,.3,-.3,"#7fb04f",.13),ai(e,-.15,-.75,"#8a5aa8",.13);for(let s=0;s<5;s++)e.cyl(-.35,.82,.05+s*.17,.08,.06,.7,7,"#a9cf5e",{axis:"x"});ai(e,.35,.8,"#f4efe2",.12),ai(e,-.2,.95,"#69b04f",.12),Ye(e,-1,0,"#c9a27a")}else if(i==="kebab"){Sr(e,2.6,2),e.box(.1,.5,-.5,.8,.28,1.4,"#3a3a45"),e.box(.1,.78,-.5,.66,.05,1.25,"#ff8a4a");for(let s=0;s<6;s++)e.box(.1,.87,-1.05+s*.22,.85,.07,.07,"#9a4a2c");for(let s of[-1.1,.1])e.box(.1,0,s,.7,.5,.08,"#3a3a45");e.cyl(0,0,.75,.4,.45,.55,10,"#3a3a45"),e.cyl(0,.55,.75,.5,.5,.06,14,"#5a5a66"),e.cyl(0,.6,.75,.3,.3,.05,10,"#f6cb4f"),Ye(e,-.8,0,"#fffdf4"),e.box(1.7,.68,0,.7,.06,1.8,"#dcebee"),e.box(1.7,0,0,.1,.68,.1,ss),Ye(e,2.3,.4,"#5b9bc4",1),Ye(e,2.3,-.4,"#f6cb4f",1)}else if(i==="toy"){e.box(0,0,0,1.1,.12,2,"#7fb3cf");for(let s=0;s<5;s++)e.box(.2,.12,s*.4-.8,.34,.2,.22,n[s]),e.blob(-.25,.3,s*.4-.8,.15,.18,.15,n[(s+3)%7],0,1);Ye(e,-.8,0,"#f6cb4f");for(let s=0;s<7;s++){let r=s/7*6.28;e.box(-.8+Math.cos(r)*.13,1.5,.3+Math.sin(r)*.13,.02,.9,.02,"#6b6876"),e.blob(-.8+Math.cos(r)*.36,2.55+s%3*.24,.3+Math.sin(r)*.36,.22,.27,.22,n[s],0,1)}}else if(i==="dab"){uo(e);for(let s=0;s<14;s++)e.blob(s%3*.34-.34+(s>8?.15:0),.92+(s>8?.26:0),(s%9/3|0)*.42-.75+(s>8?.2:0),.2,.23,.2,s%4?"#8fbf58":"#a9cf5e",0,1);Ye(e,-.95,.5,"#69b08d"),Ds(e,-.4,.75,2.5,1.2)}else if(i==="rice"){Sr(e,3,2.2,2.5),Ia(e,.75,2.4,.8);for(let s=0;s<4;s++)e.cyl(0,.85,s*.58-.87,.22,.26,.24,10,"#d9dcdc"),e.cyl(0,1.06,s*.58-.87,.22,.2,.05,10,["#fffdf4","#f6cb4f","#69b08d","#d9763a"][s]);Ye(e,-.8,.4,"#ef6a5a"),e.box(1.7,.7,0,.7,.06,2.2,"#f8dcc6");for(let s of[.9,-.9])e.box(1.7,0,s,.5,.7,.08,ss);e.box(2.35,.4,0,.3,.06,2.2,is);for(let s of[.9,-.9])e.box(2.35,0,s,.25,.4,.08,ss);Ye(e,2.35,.6,"#7fb3cf",1),Ye(e,2.35,-.4,"#fffdf4",1)}else if(i==="book"){Sr(e,3.6,1.8,2.3),e.box(0,0,0,1.2,.65,3.4,is);for(let s=0;s<2;s++)for(let r=0;r<9;r++)e.box(.25-s*.5,.65,r*.37-1.48,.42,.14+(r*5+s*3)%4*.09,.3,n[(r+s*2)%7]);Ye(e,-.95,.8,"#fffdf4")}return e}var $n=[{id:"circle",n:1,x:-4,z:-16,r:52,az:28,el:38,d:135,h:24,t:["\u0997\u09CB\u09B2\u099A\u09A4\u09CD\u09AC\u09B0","The Circle"]},{id:"metro",n:2,x:-37,z:-148,r:26,az:58,el:25,d:205,h:27,t:["\u09AE\u09C7\u099F\u09CD\u09B0\u09CB \u09B8\u09CD\u099F\u09C7\u09B6\u09A8","Metro Station"]},{id:"stadium",n:3,x:-513,z:3,r:60,az:40,el:34,d:340,h:34,t:["\u09B6\u09C7\u09B0-\u0987-\u09AC\u09BE\u0982\u09B2\u09BE \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE","Sher-e-Bangla Stadium"]},{id:"benarasi",n:4,x:152,z:-372,r:34,az:12,el:38,d:125,h:18,t:["\u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF \u09AA\u09B2\u09CD\u09B2\u09C0","Benarasi Palli"]},{id:"shah-ali",n:5,x:42,z:28,r:12,az:-52,el:30,d:140,h:38,t:["\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE","Shah Ali Plaza"]},{id:"fire-service",n:6,x:-184,z:-28,r:30,az:26,el:34,d:150,h:25,t:["\u09AB\u09BE\u09AF\u09BC\u09BE\u09B0 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8","Fire Service"]},{id:"furniture",n:7,x:104,z:250,r:24,fx:54,fz:262,az:62,el:30,d:105,h:16,t:["\u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0 \u09AA\u09BE\u09A1\u09BC\u09BE","Furniture Row"]},{id:"abu-taleb",n:8,x:62,z:-323,r:12,az:24,el:36,d:110,h:24,t:["\u09B6\u09B9\u09C0\u09A6 \u0986\u09AC\u09C1 \u09A4\u09BE\u09B2\u09C7\u09AC \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC","Shaheed Abu Taleb High School"]},{id:"bmis",n:9,x:-2,z:272,r:9,az:24,el:40,d:112,h:20,t:["\u09AC\u09CD\u09AF\u09BE\u09AA\u099F\u09BF\u09B8\u09CD\u099F \u09AE\u09BF\u09B6\u09A8 \u09B8\u09CD\u0995\u09C1\u09B2","Baptist Mission School"]},{id:"radda",n:10,x:113,z:-64,r:12,az:18,el:34,d:95,h:22,t:["\u09B0\u09BE\u09A1\u09CD\u09A1\u09BE","RADDA"]},{id:"swimming",n:11,x:-323,z:-3,r:26,az:48,el:44,d:150,h:16,t:["\u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u09B8\u09C1\u0987\u09AE\u09BF\u0982 \u0995\u09AE\u09AA\u09CD\u09B2\u09C7\u0995\u09CD\u09B8","National Swimming Complex"]},{id:"indoor",n:12,x:-228,z:-519,r:26,az:22,el:32,d:180,h:26,t:["\u09B8\u09CB\u09B9\u09B0\u09BE\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A6\u09C0 \u0987\u09A8\u09A1\u09CB\u09B0","Suhrawardi Indoor Stadium"]},{id:"adarsha",n:13,x:214,z:48,r:34,fx:215,fz:62,az:16,el:38,d:135,h:20,t:["\u0986\u09A6\u09B0\u09CD\u09B6 \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC","Adarsha High School"]},{id:"meena",n:14,x:62,z:277,r:14,az:30,el:34,d:110,h:26,t:["\u09AE\u09C0\u09A8\u09BE \u09AC\u09BE\u099C\u09BE\u09B0","Meena Bazar"]},{id:"thana",n:15,x:-564,z:284,r:16,az:36,el:34,d:130,h:36,t:["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09AE\u09A1\u09C7\u09B2 \u09A5\u09BE\u09A8\u09BE","Mirpur Model Thana"]},{id:"girls",n:16,x:278,z:-52,r:18,az:20,el:36,d:120,h:17,t:["\u0997\u09BE\u09B0\u09CD\u09B2\u09B8 \u0986\u0987\u09A1\u09BF\u09AF\u09BC\u09BE\u09B2","Girls Ideal"]},{id:"health",n:17,x:-122,z:47,r:12,az:30,el:34,d:110,h:26,t:["\u09AE\u09C7\u09A1\u09BF\u09A8\u09CB\u09AD\u09BE \u0986\u09B0 \u09AA\u09AA\u09C1\u09B2\u09BE\u09B0","Medinova and Popular"]},{id:"stadium-market",n:18,x:-572,z:105,r:12,az:50,el:32,d:150,h:24,t:["\u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE \u09AE\u09BE\u09B0\u09CD\u0995\u09C7\u099F","Stadium Market"]},{id:"convention",n:19,x:-490,z:216,r:12,az:34,el:34,d:120,h:27,t:["\u0995\u09A8\u09AD\u09C7\u09A8\u09B6\u09A8 \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0","Convention Centre"]},{id:"fs-square",n:20,x:20,z:-74,r:20,az:26,el:26,d:150,h:52,t:["\u098F\u09AB\u098F\u09B8 \u09B8\u09CD\u0995\u09AF\u09BC\u09BE\u09B0","FS Square"]}],Da=(i,t,e,n=11)=>{i.cyl(t,0,e,.09,.06,n,6,"#8d877f");for(let s of[0,1]){let r=[t+.1,n-2.1,e],o=[t+3.4,n-2.1,e+.5],a=[t+3.4,n-.1,e+.5],l=[t+.1,n-.1,e];s?i.quad(r,o,a,l,"#11684a"):i.quad(o,r,l,a,"#11684a");for(let c of[.03,-.03]){let h=[];for(let f=0;f<10;f++){let u=f/10*6.283*(c>0?1:-1);h.push([t+1.6+Math.cos(u)*.66,n-1.1+Math.sin(u)*.66,e+.23+c+Math.cos(u)*.1])}for(let f=1;f<9;f++)i.tri(h[0],h[f],h[f+1],"#d6322f",{id:.5})}}},po=(i,t,e,n,s,r,o)=>{let a=cn(t,e/2),l=cn(t,-e/2),c=Math.random(),h=Math.random(),f=Math.random();for(let u=0;u<t.length-1;u++){let p=a[u],b=l[u],m=a[u+1],g=l[u+1];i.quad([p[0],s,p[1]],[b[0],s,b[1]],[g[0],s,g[1]],[m[0],s,m[1]],r,{id:c}),i.quad([b[0],n,b[1]],[g[0],n,g[1]],[g[0],s,g[1]],[b[0],s,b[1]],o||r,{id:h}),i.quad([m[0],n,m[1]],[p[0],n,p[1]],[p[0],s,p[1]],[m[0],s,m[1]],o||r,{id:h}),i.quad([b[0],n,b[1]],[p[0],n,p[1]],[m[0],n,m[1]],[g[0],n,g[1]],o||r,{id:f})}},Tu=(i,t,e,n)=>{let s=Math.cos(n),r=Math.sin(n),o=0;for(let a=0;a<i.length;a++){let[l,c]=i[a],[h,f]=i[(a+1)%i.length],u=h-l,p=f-c,b=s*p-r*u;if(Math.abs(b)<1e-9)continue;let m=((l-t)*p-(c-e)*u)/b,g=((l-t)*r-(c-e)*s)/b;m>0&&g>=0&&g<=1&&(o=Math.max(o,m))}return o},Ns=12.1,Se=[4.6,16.2];function Au(i,t,e,n){i.at(9999,0);let s=t.metro;po(i,s,9.6,10.4,11.9,"#cfcac0","#ded8ca");for(let x of[4.7,-4.7])po(i,cn(s,x),.3,11.9,13,"#fbfaf4","#efece2");for(let x of[2.1+.72,2.1-.72,-2.1+.72,-2.1-.72])po(i,cn(s,x),.16,11.9,12.1,"#77757f");let r=0;for(let x=0;x<s.length-1;x++){let[y,_]=s[x],[M,T]=s[x+1],F=Math.hypot(M-y,T-_),w=Math.atan2(-(T-_),M-y);for(;r<F;){let A=r/F,U=y+(M-y)*A,H=_+(T-_)*A;if(H>-565&&H<495&&!(H>-232&&H<-62)&&((t.posts=t.posts||[]).push([U,H,1.3]),i.cyl(U,0,H,1.15,1.05,8.2,12,"#ece8dc"),i.xf(U,0,H,w),i.box(0,8.2,0,2.6,2.2,3,"#ece8dc",{tz:2.7,r:0}),i.M=null),i.xf(U,0,H,w),!(H>-240&&H<-54)&&H>-565&&H<495){for(let R of[4.55,-4.55])i.box(0,11.9,R,.22,6.6,.22,"#8f9aa1");i.box(0,18.3,0,.2,.22,9.3,"#8f9aa1")}i.M=null,r+=29}r-=F}let o=[-58.7,-233],a=[-16,-62],l=Math.hypot(a[0]-o[0],a[1]-o[1]),c=Math.atan2(-(a[1]-o[1]),a[0]-o[0]),h=(o[0]+a[0])/2,f=(o[1]+a[1])/2;i.at(h,f).xf(h,0,f,c),n.at(h,f).xf(h,0,f,c);let u=l/2-2,p="#f7f5ee";for(let x=-u+6;x<=u-5;x+=13.4){for(let y of[9.4,-9.4])t.posts.push([h+x*Math.cos(c)+y*Math.sin(c),f-x*Math.sin(c)+y*Math.cos(c),1]),i.cyl(x,0,y,.8,.8,6.6,10,"#e6e2d6");i.box(x,5.8,0,1.4,1,23,"#e6e2d6")}i.box(0,6.7,0,u*2-6,.7,25,p,{top:"#eef0ee"});let b=u-27.6;for(let x of[1,-1]){for(let[y,_]of[[-u+4,-b-1.7],[-b+1.7,b-1.7],[b+1.7,u-4]])i.box((y+_)/2,7.4,x*12.1,_-y,1.05,.3,"#1f8a55"),i.box((y+_)/2,8.45,x*12.1,_-y,.1,.4,"#dfe6e2");for(let y=-u+4;y<=u-3.9;y+=(u*2-8)/26)i.box(y,7.4,x*12.1,.16,3.4,.2,"#dfe6e2");i.box(0,10.7,x*11.9,u*2-6,.8,1,p);for(let[y,_]of[[-u+4,-b-1.7],[-b+1.7,b-1.7],[b+1.7,u-4]])n.quad([y,8.55,x*12.1],[_,8.55,x*12.1],[_,10.7,x*12.1],[y,10.7,x*12.1],"#9fd3dc",{n:[0,0,x]})}for(let x of[1,-1])i.box(x*(u-4),7.4,0,.4,3.3,24,p);for(let x of[1,-1]){let y="#ece8dc",_="#f3f1ea",M=.2+x*.03,T=(w,A,U,H)=>i.box((w+A)/2,11.5,x*(U+H)/2,A-w,1.4,H-U,y,{top:_,topId:M}),F=u-4;T(-F,F,4.4,7.2),T(-F,F,9.2,12),T(-F,-Se[1],7.2,9.2),T(-Se[0],Se[0],7.2,9.2),T(Se[1],F,7.2,9.2),i.box(0,12.905,x*5.5,u*2-10,.03,.45,"#f6cb4f");for(let w=-u+4;w<=u-3.9;w+=(u*2-8)/26)i.box(w,12.9,x*11.9,.1,1.75,.12,"#e9efee");n.quad([-u+4,12.95,x*11.9],[u-4,12.95,x*11.9],[u-4,14.6,x*11.9],[-u+4,14.6,x*11.9],"#a5dbe2",{n:[0,0,x]}),i.box(0,14.6,x*11.9,u*2-8,.09,.16,"#1f8a55")}for(let x=-u+8;x<=u-7;x+=13.4)for(let y of[1,-1])i.box(x,12.9,y*10.6,.35,4.4,.35,"#7d8891");let m=9,g=x=>{let y=x/m*2-1;return[y*13.6,17.2+4.4*Math.cos(y*1.45)]},d=u-5;for(let x=0;x<m;x++){let[y,_]=g(x),[M,T]=g(x+1),F=x%2?"#f3f7f5":"#ffffff";if(x===4){n.quad([-d,T,M],[-d,_,y],[d,_,y],[d,T,M],"#a9dfe8",{n:[0,1,0]});continue}i.quad([-d,T,M],[-d,_,y],[d,_,y],[d,T,M],F,{id:.3+x*.01}),i.quad([-d,_,y],[-d,T,M],[d,T,M],[d,_,y],"#dfe6e2",{id:.7})}for(let x=-d;x<=d+.1;x+=d/6)for(let y=0;y<m;y++){let[_,M]=g(y),[T,F]=g(y+1);i.quad([x-.15,F+.12,T],[x-.15,M+.12,_],[x+.15,M+.12,_],[x+.15,F+.12,T],"#1f8a55",{id:.55})}for(let[x,y,_]of[[u-26,15,1],[-u+26,15,-1],[u-26,-15,1],[-u+26,-15,-1]]){for(let M=0;M<12;M++)i.box(x+_*M*1.05,7.4-(M+1)*.617,y,1.1,.617,3,"#ece8dc",{top:"#efe9da"});for(let M of[1.6,-1.6]){let w=[x-_*.5,7.4,y+M],A=[x+_*12,.6,y+M],U=[x+_*12,.6+1,y+M],H=[x-_*.5,7.4+1,y+M];n.quad(w,A,U,H,"#a9dfe8",{n:[0,0,1]})}i.box(x+_*5.4,6.2,y,14,.16,3.8,"#1f8a55",{r:0});for(let M of[.6,11])for(let T of[1.6,-1.6])i.box(x+_*M,M>5?.2:6.7,y+T,.14,M>5?6:-.4,.14,"#7d8891")}i.M=null,n.M=null;let v=(x,y)=>[h+x*Math.cos(c)+y*Math.sin(c),f-x*Math.sin(c)+y*Math.cos(c)];for(let[x,y]of[[0,1],[0,-1],[48,1],[-48,-1]]){let _=v(x,y*12.35);e({t:"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6",e:"Mirpur 10",x:_[0],y:9,z:_[1],w:17,h:2.6,r:c+(y<0?Math.PI:0),bg:"#f7f5ec",fg:"#17614a",ctr:[h,f]})}return{cx:h,cz:f,r:c,L:l}}function Ru(i,t,e,n){let s=t.sp,r=t.ar,o=h=>{let f=$n.find(u=>u.id===h);return i.at(f.fx??f.x,f.fz??f.z),f};o("circle");let a=[];for(let h=0;h<28;h++){let f=h/28*6.2832;a.push([-4+Math.cos(f)*9.6,-16+Math.sin(f)*9.6])}i.prism(a,0,.45,"#e9e2cf",{top:"#a9c58c"}),i.disc(-4,.47,-16,6.4,24,"#c2d6a0"),i.disc(-4,.49,-16,3.4,20,"#dcb98e");for(let h=0;h<14;h++){let f=h/14*6.2832;i.blob(-4+Math.cos(f)*7.9,.9,-16+Math.sin(f)*7.9,.8,.7,.8,h%3?"#7fae6a":"#e07a8c",h,0)}i.box(8.5,0,-40,2.4,2.6,2.4,"#e9ecee",{r:.5}),i.box(8.5,2.6,-40,3,.3,3,"#3f6f9c",{r:.5});let l="#c7ccd0",c="#e6e2d6";for(let h of[[[-22,-25],[17,-4]],[[7,-37],[-15,3]]]){po(i,h,3.4,5.6,6.1,c,l);for(let m of[1.7,-1.7])po(i,cn(h,m),.12,6.1,7.3,"#b7473f","#cf5a4f");let[f,u]=h[0],[p,b]=h[1];for(let m of[.03,.24,.76,.97]){let g=f+(p-f)*m,d=u+(b-u)*m;i.cyl(g,0,d,.38,.38,5.6,8,l)}}for(let[h,f,u,p]of[[17,-4,20.5,12],[-15,3,-27,7],[-22,-25,-34,-22],[7,-37,18,-39.5],[7,-37,3,-52]]){let b=Math.hypot(u-h,p-f),m=Math.atan2(-(p-f),u-h),g=Math.round(b/.9);for(let d=0;d<g;d++){let v=(d+.5)/g;i.box(h+(u-h)*v,5.7*(1-v),f+(p-f)*v,.95,.4,2.4,c,{r:m})}}o("stadium");{let b=y=>y/72*6.2832,m=[],g=[];for(let y=0;y<=72;y++)m.push(Tu(r.pitch,-513,2,b(y))*1.03+2),g.push(Math.max(m[y]+16,Tu(r.stadium,-513,2,b(y))));let d=(y,_,M)=>[-513+Math.cos(b(y))*_,M,2+Math.sin(b(y))*_],v=[];for(let y=0;y<72;y++){let _=d(y,m[y]-.5,0);v.push([_[0],_[2]])}i.flat(v,.3,"#a5c97f");for(let y=9;y>0;y--){let _=[];for(let M=0;M<72;M++){let T=d(M,(m[M]-7)*y/9.5,0);_.push([T[0],T[2]])}i.flat(_,.3+(10-y)*.02,y%2?"#9cc275":"#b1d28c",null,.5+y%2*.004)}let x=[];for(let y=0;y<=72;y++){let _=d(y,m[y]-7,0);x.push([_[0],_[2]])}i.ribbon(x,.7,.56,"#fffdf4"),i.box(-511,.55,2,3.2,.06,22,"#e2cda0",{r:.42});for(let y of[1,-1])i.box(-511+y*9.2*Math.sin(.42),.6,2+y*9.2*Math.cos(.42),.5,.8,.12,"#7b5b45",{r:.42});for(let y=0;y<72;y++){let _=Math.floor(y/4),M=y%12===5,F=M?"#f8f4e8":["#c8504a","#2f7d5b","#e0a93f","#4b7ba6"][_%4];for(let U=0;U<7;U++){let H=U/7,R=(U+1)/7,k=1.6+H*H*13,B=1.6+R*R*13,z=m[y]+(g[y]-m[y])*H,Y=m[y]+(g[y]-m[y])*R,q=m[y+1]+(g[y+1]-m[y+1])*H,J=m[y+1]+(g[y+1]-m[y+1])*R,ht=6,bt=[[y*ht,0,1,6],[y*ht+ht,0,1,6],[y*ht+ht,4,1,6],[y*ht,4,1,6]];i.quad(d(y,z,k),d(y+1,q,k),d(y+1,J,B),d(y,Y,B),F,{w:bt,id:.12+_%7*.1+(M?.05:0)+(U>3?.03:0)})}let w=14.6;i.quad(d(y,g[y],0),d(y+1,g[y+1],0).map((U,H)=>U),d(y+1,g[y+1],w+1.4),d(y,g[y],w+1.4),"#f8f4e8",{n:[Math.cos(b(y)),0,Math.sin(b(y))],id:.33});let A=i.x.length;for(let U=A-6;U<A;U+=3){let H=i.x[U+1];i.x[U+1]=i.x[U+2],i.x[U+2]=H}if(i.quad(d(y,m[y],0),d(y+1,m[y+1],0),d(y+1,m[y+1],1.7),d(y,m[y],1.7),y%2?"#f4efe0":"#3f6f9c",{id:.44}),y%2===0){let U=d(y,g[y]+.2,0);i.box(U[0],0,U[2],1.2,15.4,.8,"#cfc9ba",{r:-b(y)})}if(y>24&&y<47||y<9||y>64){let U=m[y]+(g[y]-m[y])*.28,H=m[y+1]+(g[y+1]-m[y+1])*.28,R=20.5,k=18.2;if(i.quad(d(y+1,H,R),d(y,U,R),d(y,g[y]+1.5,k),d(y+1,g[y+1]+1.5,k),"#ffffff",{id:.81+y%2*.004}),i.quad(d(y,U,R-.2),d(y+1,H,R-.2),d(y+1,g[y+1]+1.5,k-.2),d(y,g[y]+1.5,k-.2),"#f3f1e8",{id:.81+y%2*.004}),y%3===0){let B=d(y,g[y]-1.5,0);i.box(B[0],13,B[2],.4,6,.4,"#7d8891")}}}for(let y=0;y<6;y++){let _=.5+y/6*6.2832,M=Math.round(_/6.2832*72)%72,T=g[M]+4,F=-513+Math.cos(_)*T,w=2+Math.sin(_)*T,A=-_;i.xf(F,0,w,A);for(let[U,H]of[[.9,.9],[.9,-.9],[-.9,.9],[-.9,-.9]])i.box(U,0,H,.3,40,.3,"#7d8891",{tx:1,tz:1});for(let U=4;U<40;U+=4.5)i.box(0,U,0,2.1,.22,2.1,"#7d8891");i.box(-.8,39.5,0,.8,7,9.5,"#5b6470",{back:"#fff6cf"});for(let U=0;U<4;U++)for(let H=-2;H<=2;H++)i.box(-1.3,40.2+U*1.6,H*1.8,.3,1.1,1.3,"#fffbe6",{win:5});i.M=null,n.flood.push([F,43,w])}e({t:"\u09B6\u09C7\u09B0-\u0987-\u09AC\u09BE\u0982\u09B2\u09BE \u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u0995\u09CD\u09B0\u09BF\u0995\u09C7\u099F \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE",x:-409,y:11.5,z:66,w:34,h:4,r:1.02,bg:"#17614a",fg:"#fff8dc",ctr:[-513,3],single:1}),Da(i,-404,86,13)}o("benarasi");{let h=Math.atan2(92,-22);i.xf(163.5,0,-318,h);for(let g of[5.4,-5.4])i.box(0,0,g,1.5,6.4,1.5,"#b5324a"),i.box(0,6.4,g,1.9,.5,1.9,"#e9b23c"),i.blob(0,7.6,g,.7,.9,.7,"#e9b23c",1,1);i.box(0,5.2,0,1.1,2,10.8,"#7d2742"),i.box(0,7.2,0,1.2,.3,11.2,"#e9b23c"),i.M=null;let f=Math.hypot(22,92),u=-22/f,p=-92/f;for(let g of[1,-1])e({t:"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF \u09AA\u09B2\u09CD\u09B2\u09C0",x:163.5-u*.62*g,y:6.2,z:-318-p*.62*g,w:9.6,h:1.7,r:h+(g>0?-Math.PI/2:Math.PI/2),bg:"#7d2742",fg:"#ffe08a",ctr:[152,-372]});let b=["#c5283d","#d9478a","#7b2d8b","#1f7a6b","#e08a1e","#2f5fa8","#b01e55","#0f8a5f","#e5b92f"],m=0;for(let g=12;g<96;g+=9){let d=161-22*g/95,v=-328-92*g/95,x=-p,y=u;for(let _=-2;_<=2;_++){let M=d+x*_*1.75,T=v+y*_*1.75,F=.72,w=6.4-Math.abs(_)*.12,A=w-2.3-m*7%5*.16,U=b[m++%9],H=[M-x*F,A,T-y*F],R=[M+x*F,A,T+y*F],k=[M+x*F,w,T+y*F],B=[M-x*F,w,T-y*F];i.quad(H,R,k,B,U),i.quad(R,H,B,k,U);let z=Y=>[Y[0],Y[1]===A?A+.35:Y[1],Y[2]];for(let Y of[.03,-.03]){let q=J=>[J[0]+u*Y,J[1],J[2]+p*Y];Y>0?i.quad(q(H),q(R),q(z(R)),q(z(H)),"#f2cf6a"):i.quad(q(R),q(H),q(z(H)),q(z(R)),"#f2cf6a")}}i.box(d,6.45,v,.06,.06,9.4,"#6b6876",{r:Math.atan2(-y,x)+Math.PI/2})}i.xf(176,0,-352,.25);for(let[g,d]of[[-3,2.2],[3,2.2],[-3,-2.2],[3,-2.2]])i.box(g,0,d,.2,3.4,.2,"#7b5b45");i.quad([-3.6,3.1,2.9],[3.6,3.1,2.9],[3.6,4.3,0],[-3.6,4.3,0],"#a9b6bd",{w:[[0,0,1,3],[7,0,1,3],[7,3,1,3],[0,3,1,3]]}),i.quad([3.6,3.1,-2.9],[-3.6,3.1,-2.9],[-3.6,4.3,0],[3.6,4.3,0],"#a9b6bd",{w:[[0,0,1,3],[7,0,1,3],[7,3,1,3],[0,3,1,3]]}),i.box(0,.5,0,4,.08,1.4,"#c5283d"),i.box(1.2,.58,0,1.4,.03,1.4,"#f2cf6a");for(let g of[-2,0,2])i.box(g,0,.8,.14,2,.14,"#7b5b45"),i.box(g,0,-.8,.14,2,.14,"#7b5b45"),i.box(g,2,0,.14,.14,1.8,"#7b5b45");i.box(-2.7,.3,0,.5,.7,.5,"#4a6d8c"),i.blob(-2.7,1.25,0,.16,.18,.15,"#8a5a3c",1,0),i.M=null}o("shah-ali"),i.bevel(s.shahali,0,30,"#e8cfae",{win:2,seed:12,top:"#e2d7c1"});{let h=s.shahali,f=Ui(h),u=p=>h.map(([b,m])=>[f[0]+(b-f[0])*p,f[1]+(m-f[1])*p]);for(let p of[4.2,11,20])i.prism(u(1.015),p,p+.7,"#b5473f",{top:"#b5473f"});i.prism(u(1.01),30,31.2,"#b5473f",{top:null}),i.box(42,30,22,9,4,8,"#dcd3c0",{r:.23,win:1}),i.box(52,30,40,6,3,6,"#dcd3c0",{r:.23}),e({t:"\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE",e:"Shah Ali Plaza",x:27.7,y:27,z:16.1,w:19,h:4.4,r:Math.atan2(6.5,21)+Math.PI,bg:"#7d2027",fg:"#ffe9b8",ctr:[42,28]}),e({t:"\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE",x:22.6,y:24.5,z:40.4,w:26,h:4.6,r:Math.atan2(-40.5,10),bg:"#7d2027",fg:"#ffe9b8",ctr:[42,28]}),e({t:"\u09B6\u09AA\u09BF\u0982 \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0",x:22.4,y:13.6,z:40.5,w:30,h:2.6,r:Math.atan2(-40.5,10),bg:"#1f5f8a",fg:"#ffffff",ctr:[42,28]})}o("fire-service"),i.bevel(s.fire,0,17,"#e9d9c3",{win:1,seed:40,top:"#e2d7c1"}),i.box(-186,0,14.5,26,6,7,"#e9e2d3",{r:.21});for(let h=-2;h<=2;h++){let f=-186+Math.cos(.21)*h*5+Math.sin(.21)*3.6,u=14.5-Math.sin(.21)*h*5+Math.cos(.21)*3.6;i.box(f,0,u,4,4.4,.2,h===0||h===1?"#4a4452":"#c4362f",{r:.21})}i.box(-207,0,-30,5,24,5,"#d9c9ae",{win:1,seed:9}),i.box(-207,24,-30,6.2,.8,6.2,"#c4362f");for(let h=3;h<24;h+=3.4)i.box(-203.9,h,-30,1.2,.2,4,"#c4362f");e({t:"\u09AB\u09BE\u09AF\u09BC\u09BE\u09B0 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8 \u0993 \u09B8\u09BF\u09AD\u09BF\u09B2 \u09A1\u09BF\u09AB\u09C7\u09A8\u09CD\u09B8",x:-185.2,y:5.35,z:18.1,w:22,h:1.7,r:.21,bg:"#c4362f",fg:"#fff8dc",ctr:[-184,-28]});for(let[h,f,u]of[[-229,0,1.4],[-196,-28,.2]]){i.xf(h,.15,f,u),i.box(2.7,.5,0,1.7,2,2.2,"#d8362e"),i.box(3.4,1.3,0,.5,.8,2,"#9fb6c4"),i.box(-.9,.5,0,5.2,2,2.2,"#d8362e"),i.box(-.9,1.1,0,5.24,.22,2.24,"#fff8dc"),i.box(-.3,2.6,.3,6,.22,.8,"#d9d9d2"),i.box(2.8,2.5,0,.5,.25,1.2,"#3f6fc0");for(let p of[2.6,-2])for(let b of[1,-1])i.cyl(p,.5,b*1-.14,.5,.5,.28,10,"#2b2a33",{axis:"z",capCol:"#8d8c94"});i.M=null}{let h=o("furniture"),f=[[84,201],[90,215],[142,329]],u=m=>{let g=f[0],d=f[1],v=Math.hypot(6,14);m>v&&(m-=v,g=f[1],d=f[2],v=Math.hypot(52,114));let x=m/v,y=(d[0]-g[0])/v,_=(d[1]-g[1])/v;return[g[0]+(d[0]-g[0])*x+_*7.7,g[1]+(d[1]-g[1])*x-y*7.7,Math.atan2(-_,y)]},p=["#9c6238","#7a4a2b","#b98350","#6d3f2c"],b=["#c44a4f","#3f7f8f","#d9a441","#6b5b95"];for(let m=0;m<17;m++){let[g,d,v]=u(8+m*7);i.xf(g,.15,d,v);let x=p[m%4],y=b[m*3%4];switch(m%5){case 0:i.box(0,.1,0,2.6,.5,1.1,y),i.box(0,.1,.5,2.6,1.15,.3,y),i.box(1.35,.1,0,.3,.8,1.2,y),i.box(-1.35,.1,0,.3,.8,1.2,y);break;case 1:i.box(0,0,0,2.2,.5,1.9,x,{top:"#f4ead0"}),i.box(-1.1,0,0,.14,1.6,2,x),i.box(1.1,0,0,.14,.8,2,x),i.box(-.75,.5,.45,.5,.18,.7,"#fffdf4"),i.box(-.75,.5,-.45,.5,.18,.7,"#fffdf4");break;case 2:i.box(0,0,.2,1.8,2.5,.7,x),i.box(-.44,.2,-.17,.8,2.1,.06,"#d9b68c"),i.box(.44,.2,-.17,.8,2.1,.06,"#d9b68c");break;case 3:for(let _=0;_<4;_++)i.box(_*.5-.8,0,_*.12,1,2.3,.09,p[_],{r:.15});break;default:i.box(0,.75,0,2,.1,1.1,x);for(let[_,M]of[[.8,.4],[.8,-.4],[-.8,.4],[-.8,-.4]])i.box(_,0,M,.1,.75,.1,x);for(let _ of[1,-1])for(let M of[-.5,.5])i.box(M,.3,_*.95,.45,.1,.45,x),i.box(M,.3,_*1.17,.45,.8,.07,x)}i.M=null}}o("abu-taleb"),i.bevel(s.abutaleb,0,15.6,"#f1d9a4",{win:1,seed:21,top:"#e2d7c1"}),i.bevel(s.abutaleb2,0,12.4,"#e7c98f",{win:1,seed:22,top:"#e2d7c1"}),Da(i,58,-298,11),e({t:"\u09B6\u09B9\u09C0\u09A6 \u0986\u09AC\u09C1 \u09A4\u09BE\u09B2\u09C7\u09AC \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC",x:68,y:11.6,z:-310.4,w:24,h:2.4,r:.252,bg:"#fff8dc",fg:"#7d2027",ctr:[62,-323]}),o("bmis"),i.court(s.bmis,.5,9.3,"#cfe0d2",{win:1,seed:25,top:"#e2d7c1"}),i.blob(-6,2.6,270,1.8,1.6,1.8,"#86b06c",2,1),i.box(-6,0,270,.3,1.6,.3,"#7b6152"),i.blob(3,2.4,273,1.5,1.4,1.5,"#9cc07a",4,1),i.box(3,0,273,.3,1.4,.3,"#7b6152"),Da(i,26,262,10),e({t:"\u09AC\u09CD\u09AF\u09BE\u09AA\u099F\u09BF\u09B8\u09CD\u099F \u09AE\u09BF\u09B6\u09A8 \u0987\u09A8\u09CD\u099F\u09BF\u0997\u09CD\u09B0\u09C7\u099F\u09C7\u09A1 \u09B8\u09CD\u0995\u09C1\u09B2",x:2.6,y:7.6,z:284.9,w:24,h:2,r:.39,bg:"#2f5f8a",fg:"#ffffff",ctr:[-2,272]}),i.at(-149,190),i.bevel(s.church,0,7.5,"#f3ece0",{win:1,seed:30,top:"#d9d2c2"}),i.xf(-151,7.5,181,.27),i.quad([-20,0,7],[20,0,7],[20,5,0],[-20,5,0],"#b5594a"),i.quad([20,0,-7],[-20,0,-7],[-20,5,0],[20,5,0],"#b5594a"),i.tri([20,0,7],[20,0,-7],[20,5,0],"#f3ece0"),i.tri([-20,0,-7],[-20,0,7],[-20,5,0],"#f3ece0"),i.M=null,i.box(-131,0,178,4.4,15,4.4,"#f3ece0",{r:.27}),i.box(-131,15,178,4.8,4,4.8,"#b5594a",{r:.27,tx:.02,tz:.02}),i.box(-131,18.6,178,.3,3,.3,"#6b6876"),i.box(-131,20.2,178,1.7,.3,.3,"#6b6876",{r:.27}),o("radda"),i.bevel([[101,-74],[101,-52],[125,-48.5],[125.5,-58],[122.5,-78]],0,12.4,"#dbe8ea",{win:1,seed:50,top:"#e2d7c1"}),i.box(113,12.4,-64,7,3,6,"#dbe8ea"),i.box(113,0,-48.2,7,3.6,3,"#f7f5ee");for(let h of[0])i.box(120.2,9.2,-48.9,3.6,1.1,.3,"#1f8a55",{r:-.14}),i.box(120.2,7.95,-48.9,1.1,3.6,.3,"#1f8a55",{r:-.14});e({t:"\u09B0\u09BE\u09A1\u09CD\u09A1\u09BE \u098F\u09AE\u09B8\u09BF\u098F\u0987\u099A-\u098F\u09AB\u09AA\u09BF \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0",x:109.5,y:8.8,z:-50.4,w:14,h:2.2,r:-.144,bg:"#ffffff",fg:"#17614a",ctr:[113,-64]}),o("swimming");for(let h of["stand1","stand2"])if(s[h]){let f=s[h];i.prism(f,0,6.2,"#dfe6e6",{top:"#c9d6d8"});let u=[-323,-4];for(let p=1;p<4;p++)i.prism(f.map(([b,m])=>{let g=b-u[0],d=m-u[1],v=Math.hypot(g,d);return[b-g/v*-p*0,m]}).map(([b,m])=>[b,m]),6.2,6.21,"#c9d6d8",{top:null})}i.flat(r.swim,.22,"#e6ded0"),t.areas.filter(h=>h[0]==="pool").forEach(([,h],f)=>{let u=Ui(h);if(!(Math.hypot(u[0]+323,u[1])>70)&&(i.flat(h,.34,"#8fd0dc",[0,0,1,4]),i.ribbon([...h,h[0]],1.2,.4,"#f7f5ec"),u[2]>900)){let[p,b,m,g]=h;for(let d=1;d<8;d++){let v=d/8,x=(M,T)=>[M[0]+(T[0]-M[0])*v,M[1]+(T[1]-M[1])*v],y=x(p,b),_=x(g,m);i.ribbon([y,_],.28,.42,d%2?"#d8574e":"#f7f5ec")}}}),i.box(-303,0,8,2.4,10,2.4,"#f8f4e8",{r:.5});for(let h of[3,5,7.5,10])i.box(-306,h,9.6,6,.25,2,"#4b7ba6",{r:.5});e({t:"\u09B8\u09C8\u09AF\u09BC\u09A6 \u09A8\u099C\u09B0\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE \u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u09B8\u09C1\u0987\u09AE\u09BF\u0982 \u0995\u09AE\u09AA\u09CD\u09B2\u09C7\u0995\u09CD\u09B8",x:-305,y:4.2,z:37.6,w:26,h:2.4,r:-.05,bg:"#1f5f8a",fg:"#ffffff",ctr:[-323,-3]}),o("indoor");{let[h,f,u,p]=s.indoor;i.bevel(s.indoor,0,11,"#f8f1e0",{win:0,top:"#e2d7c1"});let b=10,m=(d,v,x)=>[d[0]+(v[0]-d[0])*x,d[1]+(v[1]-d[1])*x],g=d=>11+9.5*Math.sin(Math.PI*d)**.8;for(let d=0;d<b;d++){let v=d/b,x=(d+1)/b,y=m(h,f,v),_=m(h,f,x),M=m(p,u,x),T=m(p,u,v);i.quad([T[0],g(v),T[1]],[M[0],g(x),M[1]],[_[0],g(x),_[1]],[y[0],g(v),y[1]],d%2?"#7fa7b5":"#92b7c2",{id:.2+d*.055,w:[[0,v*70,1,3],[0,x*70,1,3],[80,x*70,1,3],[80,v*70,1,3]]}),i.quad([T[0],11,T[1]],[M[0],11,M[1]],[M[0],g(x),M[1]],[T[0],g(v),T[1]],"#f3ece0",{id:.77}),i.quad([_[0],11,_[1]],[y[0],11,y[1]],[y[0],g(v),y[1]],[_[0],g(x),_[1]],"#f3ece0",{id:.78})}for(let[d,v]of[[p,u],[h,f]])for(let x=0;x<=8;x++){let y=m(d,v,x/8);i.box(y[0],0,y[1],1.3,11.6,1.3,"#b5594a",{r:.23})}i.box(-219,0,-474,22,5,9,"#efe8d8",{r:.23,win:2}),e({t:"\u09B6\u09B9\u09C0\u09A6 \u09B8\u09CB\u09B9\u09B0\u09BE\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A6\u09C0 \u0987\u09A8\u09A1\u09CB\u09B0 \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE",x:-217.6,y:9,z:-479.2,w:34,h:2.8,r:.228,bg:"#17614a",fg:"#fff8dc",ctr:[-228,-519]})}o("adarsha"),i.bevel([[177,39],[176,18],[251.5,15],[252,29.5],[190,32],[190.5,38]],0,13.3,"#f8dcc6",{win:1,seed:33,top:"#ddd3bf"}),i.bevel([[202.5,112],[232.5,113],[232,123],[202.5,122]],0,7.1,"#e9efd2",{win:1,seed:34,top:"#ddd3bf"});for(let h of[3.4,6.5,9.6])i.box(221,h,31.2,60,.22,1.5,"#fffdf4",{r:.024});for(let h=0;h<13;h++)i.box(191.6+h*4.9,0,32.7-h*.118,.3,9.8,.3,"#fffdf4");Da(i,220,42,12),i.disc(221,.3,42,2.4,16,"#f8dcc6");for(let h=0;h<5;h++)for(let f=0;f<9;f++){let u=208+f*2.6,p=50+h*2.2;i.cyl(u,.2,p,.3,.26,.8,7,"#33405f",{cap:!1}),i.cyl(u,1,p,.3,.17,.75,7,"#ffffff"),i.blob(u,1.95,p,.22,.22,.22,h%2?"#8a5a3c":"#26202a",0,1)}for(let h of[70,102]){for(let f of[217.5,224.5])i.box(f,.2,h,.16,2.4,.16,"#ffffff");i.box(221,2.5,h,7.2,.16,.16,"#ffffff")}e({t:"\u0986\u09A6\u09B0\u09CD\u09B6 \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC",e:"Adarsha High School",x:222,y:11.9,z:31,w:22,h:2.5,r:.035,bg:"#1c7a5c",fg:"#fff8dc",ctr:[215,62]}),e({t:"\u0986\u09A6\u09B0\u09CD\u09B6 \u0989\u099A\u09CD\u099A \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC",x:214,y:5.6,z:3,w:11,h:1.7,r:Math.PI,bg:"#1c7a5c",fg:"#fff8dc",ctr:[215,62]})}var ln="#ffffff",Xl=(i,t,e,n,s,r=.02)=>{let[o,a]=n?[[t,e+r],[t,e-r]]:[[t-r,e],[t+r,e]];i.quad([o[0],.04,o[1]],[a[0],.04,a[1]],[a[0],.92,a[1]],[o[0],.92,o[1]],s),i.quad([a[0],.04,a[1]],[o[0],.04,o[1]],[o[0],.92,o[1]],[a[0],.92,a[1]],s)},Wl={balc(){let i=new Ot;i.bev=.05,i.tint=1,i.box(0,-.16,.56,2.5,.2,1.14,ln),i.box(0,.04,1.07,2.5,.8,.11,ln),i.bev=0;for(let t of[1,-1])i.box(t*1.195,.04,.54,.11,.8,1,ln);return i.tint=0,i.box(0,.84,1.07,2.56,.07,.17,"#fbf7ec"),i},grill(){let i=new Ot;i.bev=.04,i.tint=1,i.box(0,-.16,.52,2.5,.2,1.06,ln),i.bev=0,i.tint=0;let t="#4b4350";for(let e=0;e<12;e++)Xl(i,-1.2+e*2.4/11,1,0,t);for(let e of[1,-1])for(let n=0;n<4;n++)Xl(i,e*1.2,.12+n*.24,1,t);i.box(0,.92,1,2.46,.06,.07,t);for(let e of[1,-1])i.box(e*1.2,.92,.5,.07,.06,1,t);return i},shade(){let i=new Ot;return i.tint=1,i.box(0,0,.27,1,.11,.56,ln),i},ac(){let i=new Ot;i.bev=.05,i.box(0,0,.3,.86,.58,.34,"#f4f2ec"),i.bev=0,i.cyl(-.12,.29,.47,.22,.22,.02,12,"#5d6068",{axis:"z",capCol:"#8b9098"}),i.cyl(-.12,.29,.492,.05,.05,.01,6,"#40434b",{axis:"z"});for(let t of[.3,-.3])i.box(t,-.08,.24,.05,.08,.46,"#8a8f96");return i.box(.5,-.9,.06,.05,1.2,.05,"#e6e2d8"),i},tank(){let i=new Ot;i.bev=.05,i.box(0,0,0,1.7,.5,1.7,"#cfc8ba"),i.bev=0,i.tint=1;let t=.5;for(let e=0;e<3;e++)i.cyl(0,t,0,.66,.66,.4,14,ln,{cap:!1}),i.cyl(0,t+.4,0,.66,.61,.04,14,ln,{cap:!1}),i.cyl(0,t+.44,0,.61,.66,.04,14,ln,{cap:!1}),t+=.48;return i.cyl(0,t,0,.66,.24,.3,14,ln),i.cyl(0,t+.3,0,.22,.2,.1,10,ln),i},solar(){let i=new Ot;for(let t of[-1.02,0,1.02])i.quad([t-.48,.25,.8],[t+.48,.25,.8],[t+.48,1,-.7],[t-.48,1,-.7],"#27406b"),i.quad([t+.48,.25,.8],[t-.48,.25,.8],[t-.48,1,-.7],[t+.48,1,-.7],"#c9ced4"),i.quad([t-.02,.262,.8],[t+.02,.262,.8],[t+.02,1.012,-.7],[t-.02,1.012,-.7],"#9fb4d2"),i.quad([t-.48,.637,.05],[t+.48,.637,.05],[t+.48,.657,.01],[t-.48,.657,.01],"#9fb4d2");for(let t of[1.4,-1.4])i.box(t,0,-.66,.06,1,.06,"#9aa1a8"),i.box(t,0,.72,.06,.28,.06,"#9aa1a8");return i},plant(){let i=new Ot;return i.cyl(0,0,0,.2,.28,.42,8,"#c0633f",{capCol:"#5a4334"}),i.tint=1,i.blob(0,.82,0,.42,.5,.42,ln,2,1),i.blob(.2,1.12,.1,.26,.3,.26,"#f2fbe8",4,0),i},wash(){let i=new Ot;for(let e of[2,-2])i.box(e,0,0,.07,1.9,.07,"#8a8f96");return i.box(0,1.8,0,4,.025,.025,"#e8e4da"),["#ffffff","#e2574c","#f2c54b","#ffffff","#5b9bc4"].forEach((e,n)=>{let s=-1.5+n*.74,r=.75+n%3*.18;i.tint=n===1||n===4?1:0,i.quad([s-.28,1.8-r,.1],[s+.28,1.8-r,.04],[s+.28,1.8,0],[s-.28,1.8,0],e),i.quad([s+.28,1.8-r,.04],[s-.28,1.8-r,.1],[s-.28,1.8,0],[s+.28,1.8,0],e)}),i},stub(){let i=new Ot;i.box(0,0,0,.34,.7,.34,"#c4bdb0");for(let[t,e]of[[.1,.1],[.1,-.1],[-.1,.1],[-.1,-.1]])i.box(t,.7,e,.035,.7,.035,"#9a5a3c");return i},dish(){let i=new Ot;return i.box(0,0,0,.07,.9,.07,"#8a8f96"),i.cyl(0,1.05,.05,.12,.5,.2,14,"#e9ebea",{axis:"z",capCol:"#cfd3d4"}),i.box(0,1.03,.2,.04,.04,.5,"#8a8f96"),i}},Cu={balc(){let i=new Ot;return i.tint=1,i.box(0,-.16,.56,2.5,1,1.14,ln),i},grill(){let i=new Ot;i.tint=1,i.box(0,-.16,.52,2.5,.2,1.06,ln),i.tint=0;let t="#4b4350";for(let e=0;e<6;e++)Xl(i,-1.2+e*.48,1,0,t,.035);return i.quad([-1.23,.88,1.02],[1.23,.88,1.02],[1.23,.98,1.02],[-1.23,.98,1.02],t),i},ac(){let i=new Ot;return i.box(0,0,.3,.86,.58,.34,"#e4e2dc"),i},tank(){let i=new Ot;return i.box(0,0,0,1.7,.5,1.7,"#cfc8ba"),i.tint=1,i.cyl(0,.5,0,.66,.66,1.44,8,ln,{cap:!1}),i.cyl(0,1.94,0,.66,.2,.35,8,ln),i},plant(){let i=new Ot;return i.cyl(0,0,0,.2,.28,.42,5,"#c0633f"),i.tint=1,i.blob(0,.85,0,.45,.55,.45,ln,2,0),i}},Px=["#2c2b33","#2c2b33","#2f6fae","#2c2b33","#e7e3d6"],Pu=["#5f9a4c","#7fb35c","#4d8a55","#9abf5e"],Lx=["#e2574c","#5b9bc4","#f2a03d","#9b5fa5","#3f9f86"],Na=class{constructor(t,e){this.L={},this.G=new Map,this.scene=t,this.inst=e;for(let n in Wl)this.L[n]=[];this.at=[1e9,0,0]}add(t,e,n,s,r,o=ln,a=1,l=1,c=1){this.L[t].push([e,n,s,r,a,l,c,o])}dress(t,e){let n=ns(77),s=(p,b,m)=>{let g=!1;for(let d=0,v=p.length-1;d<p.length;v=d++)p[d][1]>m!=p[v][1]>m&&b<(p[v][0]-p[d][0])*(m-p[d][1])/(p[v][1]-p[d][1])+p[d][0]&&(g=!g);return g},r=p=>"#"+new jt(p).multiplyScalar(.86).getHexString();for(let p of e){let b=Math.floor((p.h-.5)/3.1),m=n(),g=n()<.5?"balc":"grill",d=n()<.45?"#fbf6ea":r(p.col),v=.25+n()*.5,x=n()*.3,y=m<.5;if(!p.glass)for(let H of p.walls){let R=-H.tz,k=H.tx,B=Math.atan2(R,k),z=H.l/H.nc,Y=(ut,nt)=>[H.x+H.tx*ut+R*nt,H.z+H.tz*ut+k*nt];if(H.l<2.6)continue;let q=Y(H.l/2,1.7),J=!t.inB(...q),ht=p.sign.reduce((ut,nt)=>nt.nx*R+nt.nz*k>.9?Math.max(ut,nt.rows):ut,0);if(!J)continue;let bt=[];if(b>1){for(let ut=0;ut<H.nc;ut++)if(n()<v&&(ut===0||!bt[ut-1]||n()<.3)){let nt=Y((ut+.5)*z,1.5);bt[ut]=!t.inB(...nt)}}for(let ut=1;ut<b;ut++)if(!(ut<=ht)){if(y){let[nt,_t]=Y(H.l/2,0);this.add("shade",nt,ut*3.1+2.56,_t,B,d,H.l-.5,1,1)}for(let nt=0;nt<H.nc;nt++){let[_t,kt]=Y((nt+.5)*z,0);if(bt[nt]){if(this.add(g,_t,ut*3.1,kt,B,d,z*.84/2.5,1,1),n()<.28){let[Dt,Rt]=Y((nt+.5)*z+(n()-.5)*z*.5,.72);this.add("plant",Dt,ut*3.1+.04,Rt,0,Pu[n()*4|0],.6,.75,.6)}}else if(n()<x){let[Dt,Rt]=Y((nt+.5)*z,0);this.add("ac",Dt,ut*3.1+.24,Rt,B)}}}}let[_,M]=p.c,T=(H,R)=>{for(let k=0;k<H;k++){let B=Math.sqrt(p.A)*.55,z=_+(n()-.5)*2*B,Y=M+(n()-.5)*2*B;if([[R,R],[R,-R],[-R,R],[-R,-R]].every(q=>s(p.P,z+q[0],Y+q[1]))&&!(p.hut&&Math.hypot(z-p.hut[0],Y-p.hut[1])<p.hut[2]+R)&&!(p.huts||[]).some(q=>Math.hypot(z-q[0],Y-q[1])<q[2]+R)&&!F.some(q=>Math.hypot(q[0]-z,q[1]-Y)<q[2]+R))return F.push([z,Y,R]),[z,Y]}return null},F=[],w=p.walls.length?Math.atan2(-p.walls[0].tz,p.walls[0].tx):0,A=p.A>150,U;for(let H=0;H<(A?2:1);H++)n()<.82&&(U=T(6,1.2))&&this.add("tank",U[0],p.h,U[1],w,Px[n()*5|0]);if(b>3&&n()<.42&&(U=T(6,1.9))&&(this.add("solar",U[0],p.h,U[1],w),A&&(U=T(4,1.9))&&this.add("solar",U[0],p.h,U[1],w)),n()<.4&&(U=T(6,2.2))&&this.add("wash",U[0],p.h,U[1],w+(n()<.5?Math.PI/2:0),Lx[n()*5|0]),n()<.38)for(let H=0,R=2+n()*5|0;H<R;H++)(U=T(3,.5))&&this.add("plant",U[0],p.h,U[1],0,Pu[n()*4|0],1,.8+n()*.7,1);if(n()<.3&&(U=T(4,.6))&&this.add("dish",U[0],p.h,U[1],n()*6),!p.glass&&!p.land&&n()<.22&&p.A>60)for(let H of p.P){let R=Math.hypot(_-H[0],M-H[1])||1,k=H[0]+(_-H[0])/R*1.1,B=H[1]+(M-H[1])/R*1.1;s(p.P,k,B)&&this.add("stub",k,p.h,B,w)}}this.n=0;let o=new Qi,a=new an,l=new be,c=new W,h=new W,f=new W(0,1,0),u=new jt;this.M={};for(let p in Wl){let b=this.L[p],m=Wl[p]().build(1),g=new Map;if(this.n+=b.length,!b.length)continue;let d=new Float32Array(b.length*16),v=new Float32Array(b.length*3);b.forEach((M,T)=>{a.setFromAxisAngle(f,M[3]),l.compose(c.set(M[0],M[1],M[2]),a,h.set(M[4],M[5],M[6])),l.toArray(d,T*16),u.set(M[7]),v.set([u.r,u.g,u.b],T*3);let F=Math.floor(M[0]/40)+","+Math.floor(M[2]/40);(g.get(F)||g.set(F,[]).get(F)).push(T)});let x=this.inst(m,Math.min(b.length,6e3),this.scene,{defs:{INST:1,TANK:1,DET:1},cast:!0});x.count=0;let y=null,_=0;if(Cu[p]){let M=Cu[p]().build(1);_=M.index.count/3,y=this.inst(M,Math.min(b.length,6e3),this.scene,{defs:{INST:1,TANK:1,DET:1},cast:!0}),y.count=0}this.M[p]={mesh:x,far:y,mats:d,cols:v,cells:g,tris:m.index.count/3,ft:_}}this.L=null}focus(t,e,n){if(n===this.at[2]&&(!n||Math.hypot(t-this.at[0],e-this.at[1])<n*.09))return!1;this.at=[t,e,n],ve.uDet.value.set(t,e,Math.max(n,1)),this.tris=0;let s=n*n*.9,r=o=>o?Math.min(n*.42,110)**2:1e9;for(let o in this.M){let a=this.M[o],{mats:l,cols:c,cells:h}=a,f=[a.mesh,a.far].filter(Boolean),u=[0,0],p=r(a.far);if(n)for(let b=Math.floor((t-n)/40);b<=Math.floor((t+n)/40);b++)for(let m=Math.floor((e-n)/40);m<=Math.floor((e+n)/40);m++){let g=h.get(b+","+m);if(g)for(let d of g){let v=d*16,x=l[v+12]-t,y=l[v+14]-e,_=x*x+y*y;if(_>s)continue;let M=_<p?0:1,T=f[M],F=u[M];F>=T.instanceMatrix.count||(T.instanceMatrix.array.set(l.subarray(v,v+16),F*16),T.geometry.attributes.iCol.array.set(c.subarray(d*3,d*3+3),F*3),u[M]++)}}f.forEach((b,m)=>{b.count=u[m],b.visible=u[m]>0,b.instanceMatrix.needsUpdate=b.geometry.attributes.iCol.needsUpdate=!0}),this.tris+=u[0]*a.tris+u[1]*a.ft}return!0}};var Ix=(i,t,e,n)=>{let s=n[0]-e[0],r=n[1]-e[1],o=s*s+r*r,a=o?Math.max(0,Math.min(1,((i-e[0])*s+(t-e[1])*r)/o)):0;return[Math.hypot(i-e[0]-a*s,t-e[1]-a*r),a]};function Lu(i){let r=Array.from({length:1600},()=>[]),o=18,a=(l,c)=>Math.max(0,Math.min(39,Math.floor((l-c)/32)));for(let l of i)for(let c=0;c<l.P.length-1;c++){let h=l.P[c],f=l.P[c+1];for(let u=a(Math.min(h[0],f[0])-o,-700);u<=a(Math.max(h[0],f[0])+o,-700);u++)for(let p=a(Math.min(h[1],f[1])-o,-630);p<=a(Math.max(h[1],f[1])+o,-630);p++)r[u+p*40].push([h,f,l])}return(l,c,h)=>{let f=[1e9];for(let[u,p,b]of r[a(l,-700)+a(c,-630)*40]){if(b===h)continue;let[m,g]=Ix(l,c,u,p);m-b.w/2<f[0]&&(f=[m-b.w/2,b,u[0]+(p[0]-u[0])*g,u[1]+(p[1]-u[1])*g])}return f}}function Iu(i,{E:t,offs:e,inside:n,bigR:s,rng:r,lite:o}){let a=new Ot,l=.155,c=r(4242),h=i.bolls=[],f={n:[0,1,0],id:.42},u=(d,v)=>Math.hypot(d+4,v+16),p=(d,v,x,y,_,M,T,F=f)=>a.quad([d-x*_-y*M,l,v-y*_+x*M],[d+x*_-y*M,l,v+y*_+x*M],[d+x*_+y*M,l,v+y*_-x*M],[d-x*_+y*M,l,v-y*_-x*M],T,F),b=(d,v,x,y)=>{let _=[];for(let M=0;M<12;M++)_.push([d+Math.cos(M/12*6.2832)*x,v+Math.sin(M/12*6.2832)*x]);a.flat(_,l,y,null,.42)},m=(d,v,x,y,_)=>{let M=v?e(d,v):d,T=y;for(let F=0;F<M.length-1;F++){let[w,A]=M[F],[U,H]=M[F+1],R=Math.hypot(U-w,H-A);if(R<.05)continue;let k=(U-w)/R,B=(H-A)/R;for(;T<R;){let z=w+k*T,Y=A+B*T;n([z-1.5,Y-1.5])&&n([z+1.5,Y+1.5])&&_(z,Y,k,B),T+=x}T-=R}},g=(d,v)=>{b(d,v,.62,"#77737f"),b(d,v,.5,"#5d5a66"),p(d,v,1,0,.34,.05,"#8a8692"),p(d,v,0,1,.34,.05,"#8a8692")};for(let d of t){let v=s(d),x=d.ty===0,y=d.P.reduce((_,M,T)=>T?_+Math.hypot(M[0]-d.P[T-1][0],M[1]-d.P[T-1][1]):0,0);if(!(y<5)){if(v&&!d.jn&&d.ty!==1){let _=x?3.5:2.5;for(let M of[1,-1]){let T=0,F=w=>M*(d.w/2+w);for(let[w,A]of[[_*.27,"#cfb88f"],[_*.77,"#e6d6b6"]])m(d.P,F(w),3.2,T++*1.6+.8,(U,H,R,k)=>{i.road(U,H,d)[0]>.5&&u(U,H)>25&&p(U,H,R,k,.77,_*.21,A)});x&&m(d.P,F(_*.52),1.3,.5,(w,A,U,H)=>{i.road(w,A,d)[0]>.5&&u(w,A)>25&&p(w,A,U,H,.52,.16,"#e3b53c")}),m(d.P,M*(d.w/2-.22),2,1,(w,A,U,H)=>{i.road(w,A,d)[0]>.3&&u(w,A)>23&&p(w,A,U,H,1.02,.2,"#7f7b87")}),m(d.P,M*(d.w/2-.34),23,9+c()*8,(w,A,U,H)=>{if(i.road(w,A,d)[0]>1&&u(w,A)>25){p(w,A,U,H,.55,.3,"#55525e");for(let R=-2;R<=2;R++)p(w+U*R*.2,A+H*R*.2,U,H,.035,.26,"#a7a3ae")}}),x&&m(d.P,M*(d.w/2-.62),4,2,(w,A,U,H)=>{i.road(w,A,d)[0]>.3&&u(w,A)>25&&p(w,A,U,H,1.95,.055,"#f4efe2")}),m(d.P,F(.5),1.7,.6,(w,A)=>{let U=i.road(w,A,d);U[0]>.25&&U[0]<1.9&&U[1].ty>2&&u(w,A)>30&&h.length<260&&h.push([w,A,0])})}}if(m(d.P,(c()-.5)*d.w*.5,v?34:46,6+c()*20,(_,M)=>{u(_,M)>14&&g(_,M)}),m(d.P,(c()-.5)*d.w*.55,v?21:30,4+c()*15,(_,M,T,F)=>{if(u(_,M)<14)return;let w=(c()-.5)*.16,A=Math.cos(w),U=Math.sin(w);p(_,M,T*A-F*U,T*U+F*A,1+c()*1.9,.5+c()*.75,v?["#827e8a","#9a96a1","#7a7682"][c()*3|0]:["#9b959a","#b4aeaf","#928c93"][c()*3|0])}),(!o||v)&&m(d.P,(c()-.5)*d.w*.6,v?26:38,10+c()*16,(_,M,T,F)=>{let w=Math.atan2(F,T)+(c()-.5)*1.4,A=_,U=M;for(let H=0;H<4;H++){let R=.35+c()*.5,k=Math.cos(w),B=Math.sin(w);p(A+k*R,U+B*R,k,B,R,.035,v?"#716d79":"#8b858c"),A+=k*R*2,U+=B*R*2,w+=(c()-.5)*1.5}}),!v&&!d.jn&&y>9){let _=c()<.5?1:-1;m(d.P,_*(d.w/2-.32),o?2.8:2.1,.8,(M,T,F,w)=>{i.road(M,T,d)[0]>.1&&p(M,T,F,w,.82,.27,"#c4bdb8")}),y>62&&m(d.P,0,1e6,y*(.35+c()*.3),(M,T,F,w)=>{if(!(i.road(M,T,d)[0]<2))for(let A=0,U=Math.floor((d.w-.4)/.5);A<U;A++){let H=-d.w/2+.45+A*.5;p(M+w*H,T-F*H,F,w,.42,.25,A%2?"#f0c43f":"#3b3944")}})}if(x&&!d.jn)for(let _ of d.ow?[1]:[0,1]){let M=_?d.P.slice().reverse():d.P;if(u(M[0][0],M[0][1])>24||y<30)continue;let T=d.ow?Math.max(1,Math.round(d.w/3.4)):1;m(M,0,1e6,20,(F,w,A,U)=>{p(F,w,U,-A,d.w/2-.6,.2,"#ffffff",{n:[0,1,0],id:.43})});for(let F of[27,47])F<y-4&&m(M,0,1e6,F,(w,A,U,H)=>{for(let R=0;R<T;R++){let k=d.ow?-d.w/2+d.w*(R+.5)/T:d.w*.25,B=w+H*k,z=A-U*k,Y={n:[0,1,0],id:.43};p(B+U*.7,z+H*.7,U,H,1.15,.09,"#ffffff",Y),a.tri([B-U*1.5,l,z-H*1.5],[B-U*.3+H*.42,l,z-H*.3-U*.42],[B-U*.3-H*.42,l,z-H*.3+U*.42],"#ffffff",{id:.43})}})}}}return a}var Dx=[-640,-570,500,500],Ua='"Hind Siliguri",sans-serif';var Du=(i,t,e,n)=>{let s=n[0]-e[0],r=n[1]-e[1],o=s*s+r*r,a=o?Math.max(0,Math.min(1,((i-e[0])*s+(t-e[1])*r)/o)):0;return[Math.hypot(i-e[0]-a*s,t-e[1]-a*r),a]};function en(i,t,e,n={}){let s=new xi(i,Cn({defs:{INST:1,...n.defs||{}}}),t),r=new Float32Array(t*3).fill(1),o=new Float32Array(t),a=new Float32Array(t);for(let l=0;l<t;l++)o[l]=Math.random();if(i.setAttribute("iCol",new En(r,3)),i.setAttribute("iPh",new En(o,1)),n.defs&&n.defs.SWING){let l=new En(a,1);l.setUsage(Yn),i.setAttribute("iMv",l)}return s.frustumCulled=!1,s.receiveShadow=!0,s.castShadow=!!n.cast,n.cast&&(s.customDepthMaterial=Ll({defs:{INST:1,...n.defs||{}}})),n.dyn&&s.instanceMatrix.setUsage(Yn),e.add(s),s}var ql=[];function za(i,t,e,n){let s=t.build(1),r=new xi(s,i.material,i.count);for(let o of["iCol","iPh","iMv"])i.geometry.attributes[o]&&s.setAttribute(o,i.geometry.attributes[o]);return r.instanceMatrix=i.instanceMatrix,r.frustumCulled=!1,r.receiveShadow=i.receiveShadow,r.castShadow=i.castShadow,r.customDepthMaterial=i.customDepthMaterial,r.visible=!1,i.parent.add(r),ql.push([i,r,e,n]),r}var Nu=new be,Uu=new an,Nx=new W(0,1,0),Ux=new W,zx=new W,Fe=(i,t,e,n,s,r,o=1,a)=>{Uu.setFromAxisAngle(Nx,r),Nu.compose(Ux.set(e,n,s),Uu,zx.set(o,a||o,o)),i.setMatrixAt(t,Nu)};function zu(i,t,e){let n=ns(1010),s=Ps(t.nodes),r=t.names,o={nodes:s,names:r,anim:[]},a={flood:[],lamp:[]},l=o.edges=t.edges.map(P=>({a:P[0],b:P[1],ty:P[2],w:P[3],ow:P[4],n:P[5],jn:P[6],big:P[7],P:[P[0],...P.slice(8),P[1]].map(I=>s[I])})),c=new Ot,[h,f,u,p]=Dx,b=27,m=(P,I,Z)=>c.quad([P[0],-b,P[1]],[I[0],-b,I[1]],[I[0],0,I[1]],[P[0],0,P[1]],"#f0dfbd",{w:[[0,-b,1,7],[Z,-b,1,7],[Z,0,1,7],[0,0,1,7]]});m([h,p],[u,p],u-h),m([u,p],[u,f],p-f),m([u,f],[h,f],u-h),m([h,f],[h,p],p-f),c.quad([h,0,p],[u,0,p],[u,0,f],[h,0,f],"#e8d9bd",{id:.01});for(let[P,I,Z]of[[h,t.l5[0],-1],[u,t.l5[1],1]])for(let E of[-8,8]){let V=($,G,j)=>{let et=[];for(let mt=0;mt<24;mt++){let rt=mt/24*6.2832;et.push([P+Z*G,-15+Math.cos(rt)*$,I+E+Math.sin(rt)*$])}for(let mt=1;mt<23;mt++)Z>0?c.tri(et[0],et[mt],et[mt+1],j,{id:$/10}):c.tri(et[0],et[mt+1],et[mt],j,{id:$/10})};V(4.4,.15,"#cfcabd"),V(3.6,.3,"#5a5563"),V(1.2,.4,"#8a8593")}let g=new xe(c.build(),Cn({defs:{WIN:1}}));g.receiveShadow=!0,g.renderOrder=-10,i.add(g);let d=new Ot,v=.15,x=o.areas=t.areas.map(P=>[P[0],Ps(P[1])]);t.areas=x,t.ar=Object.fromEntries(Object.entries(t.ar).map(([P,I])=>[P,Ps(I)])),t.sp=Object.fromEntries(Object.entries(t.sp).map(([P,I])=>[P,Ps(I)])),t.metro=Ps(t.metro);let y={park:"#a9cc7c",play:"#d9cc8e",pitch:"#9fca70",grave:"#b2cd8c",yard:"#e3cfa2",water:"#5fb6c9",tank:"#d5cebf"};for(let[P,I]of x)y[P]&&d.flat(I,v,y[P]);d.flat(t.ar.stadium.map(([P,I])=>[-513+(P+513)*1.12,3+(I-3)*1.12]),v,"#f6eed9"),d.flat(t.ar.swim,v,"#f3ecda"),d.flat([[-238,24],[-150,6],[-168,-78],[-250,-62]],v,"#f6eed9");let _=P=>P[0]>h+.5&&P[0]<u-.5&&P[1]>f+.5&&P[1]<p-.5,M=P=>[Math.max(h,Math.min(u,P[0])),Math.max(f,Math.min(p,P[1]))],T=(P,I,Z,E)=>{let V=cn(P,I/2).map(M),$=cn(P,-I/2).map(M);for(let G=0;G<P.length-1;G++)d.quad([V[G][0],v,V[G][1]],[$[G][0],v,$[G][1]],[$[G+1][0],v,$[G+1][1]],[V[G+1][0],v,V[G+1][1]],Z,{n:[0,1,0],id:E})},F=(P,I,Z,E)=>{let V=[];for(let $=0;$<12;$++)V.push(M([P[0]+Math.cos($/12*6.2832)*I,P[1]+Math.sin($/12*6.2832)*I]));d.flat(V,v,Z,null,E)},w=P=>P.ty===0||P.ty===2||P.ty===1,A=P=>P.ty===0?7:5;for(let P of l)if(w(P)){T(P.P,P.w+A(P),"#dcc8a3",.2);for(let I of P.P)F(I,(P.w+A(P))/2,"#dcc8a3",.2)}for(let P of l){let I=w(P)?"#8f8b96":"#a8a2a5",Z=.42;if(T(P.P,P.w,I,Z),!w(P))for(let E of P.P)F(E,P.w/2,I,Z)}for(let P of l)if(w(P)){T(P.P,P.w,"#8f8b96",.42);for(let I of P.P)_(I)&&F(I,P.w/2,"#8f8b96",.42)}F([-4,-16],22,"#8f8b96",.42);let U=(P,I,Z,E,V,$="#ffffff")=>{let G=cn(P,I),j=E;for(let et=0;et<G.length-1;et++){let[mt,rt]=G[et],[Q,O]=G[et+1],it=Math.hypot(Q-mt,O-rt);if(it<.1)continue;let tt=(Q-mt)/it,ft=(O-rt)/it;for(;j<it;){let ct=Math.min(j+Z,it),Pt=[mt+tt*j,rt+ft*j],Lt=[mt+tt*ct,rt+ft*ct];_(Pt)&&_(Lt)&&d.quad([Pt[0]+ft*V,v,Pt[1]-tt*V],[Pt[0]-ft*V,v,Pt[1]+tt*V],[Lt[0]-ft*V,v,Lt[1]+tt*V],[Lt[0]+ft*V,v,Lt[1]-tt*V],$,{n:[0,1,0],id:.43}),j+=Z+E}j-=it}};for(let P of l)if(!P.jn&&P.ty<=2){if(P.P.reduce((E,V,$)=>$?E+Math.hypot(V[0]-P.P[$-1][0],V[1]-P.P[$-1][1]):0,0)<14)continue;let Z=P.ow?Math.max(1,Math.round(P.w/3.4)):2;for(let E=1;E<Z;E++)U(P.P,P.w/2-P.w*E/Z,3,5,.12)}for(let P of l)if(P.ty===0&&!P.jn)for(let I of[0,1]){let Z=I?P.P.slice().reverse():P.P;if(Math.hypot(Z[0][0]+4,Z[0][1]+16)>24)continue;let E=17,V=0;for(;V<Z.length-1;){let mt=Math.hypot(Z[V+1][0]-Z[V][0],Z[V+1][1]-Z[V][1]);if(E<mt)break;E-=mt,V++}if(V>=Z.length-1)continue;let $=Math.hypot(Z[V+1][0]-Z[V][0],Z[V+1][1]-Z[V][1]),G=(Z[V+1][0]-Z[V][0])/$,j=(Z[V+1][1]-Z[V][1])/$,et=[Z[V][0]+G*E,Z[V][1]+j*E];for(let mt=-P.w/2+.6;mt<P.w/2-.3;mt+=1.15){let rt=[et[0]-j*mt,et[1]+G*mt],Q=.3,O=1.7;d.quad([rt[0]-G*O-j*Q,v,rt[1]-j*O+G*Q],[rt[0]+G*O-j*Q,v,rt[1]+j*O+G*Q],[rt[0]+G*O+j*Q,v,rt[1]+j*O-G*Q],[rt[0]-G*O+j*Q,v,rt[1]-j*O-G*Q],"#ffffff",{n:[0,1,0],id:.43})}}o.road=Lu(l);let H=Iu(o,{E:l,offs:cn,inside:_,bigR:w,rng:ns,lite:e}),R=Cn({double:!0});R.depthWrite=!1;let k=new xe(d.build(),R);k.receiveShadow=!0,k.renderOrder=-9,i.add(k);{let P=o.fineG=new wn,I=H.build(),Z=I.index.array,E=6,V=Array.from({length:E*E},()=>[]),$=H.p;for(let G=0;G<Z.length;G+=3){let j=Z[G],et=Math.min(E-1,Math.max(0,Math.floor(($[j*3]+640)/1140*E)))+E*Math.min(E-1,Math.max(0,Math.floor(($[j*3+2]+570)/1070*E)));V[et].push(Z[G],Z[G+1],Z[G+2])}for(let G of V){if(!G.length)continue;let j=new rn;for(let Q in I.attributes)j.setAttribute(Q,I.attributes[Q]);j.setIndex(new Oe(new Uint32Array(G),1));let et=new Xn,mt=new W;for(let Q of G)et.expandByPoint(mt.set($[Q*3],.15,$[Q*3+2]));j.boundingBox=et,j.boundingSphere=et.getBoundingSphere(new ii);let rt=new xe(j,R);rt.receiveShadow=!0,rt.renderOrder=-8.5,P.add(rt)}i.add(P)}let B=new Ot,z=["#f4e6c6","#f0d08c","#eeb77c","#e79a7c","#f3ead9","#bcd3a0","#8fc3b4","#a9cbe0","#f1c4b4","#c5634a","#d9c3df","#f6efe2","#e8d3a8","#b9704f","#cfe0dc","#ecd9b8"],Y=["#d9d0bf","#cdc6b8","#e4dac6","#c9826a","#bfc7b4"],q=["#a9bfc6","#c9785a","#8fb0ba","#7fa58c"],J=t.shop||[],ht=(P,I,Z)=>J.some(E=>Math.abs(E[0]-P)<Z&&Math.abs(E[1]-I)<Z),bt=[],ut=[],nt=[],_t=o.walls=[],kt=l.filter(w),Dt=l.filter(P=>w(P)||/বেনারসি|ফলপট্টি|এভিনিউ|মেইন/.test((r[P.n]||[""])[0])),Rt=(P,I,Z,E)=>{let V=[1e9];for(let $ of Z)for(let G=0;G<$.P.length-1;G++){let j=$.P[G],et=$.P[G+1];if(Math.min(j[0],et[0])-E>P||Math.max(j[0],et[0])+E<P||Math.min(j[1],et[1])-E>I||Math.max(j[1],et[1])+E<I)continue;let[mt,rt]=Du(P,I,j,et);mt-$.w/2<V[0]&&(V=[mt-$.w/2,$,j[0]+(et[0]-j[0])*rt,j[1]+(et[1]-j[1])*rt])}return V};o.near=Rt,o.blds=[];let Gt=[],te=P=>Gt.push([Math.min(...P.map(I=>I[0])),Math.max(...P.map(I=>I[0])),Math.min(...P.map(I=>I[1])),Math.max(...P.map(I=>I[1])),P]);for(let P in t.sp)/stand/.test(P)||(te(t.sp[P]),/metro|station/.test(P)&&(Gt[Gt.length-1].open=1));te([[177,39],[176,18],[251.5,15],[252,29.5],[190,32],[190.5,38]]),o.wall=(P,I)=>o.road(P,I)[0]>-.4&&Yt(P,I,1);let Yt=o.inB=(P,I,Z)=>{for(let E of Gt){let[V,$,G,j,et]=E;if(Z&&E.open||P<V||P>$||I<G||I>j)continue;let mt=!1;for(let rt=0,Q=et.length-1;rt<et.length;Q=rt++)et[rt][1]>I!=et[Q][1]>I&&P<(et[Q][0]-et[rt][0])*(I-et[rt][1])/(et[Q][1]-et[rt][1])+et[rt][0]&&(mt=!mt);if(mt)return!0}return!1},ie=[],ot=new Map,Ce=(P,I,Z)=>{let E=P.reduce((j,et)=>j+Math.hypot(et[0]-I,et[1]-Z),0)/P.length,V=13*3.1+1,$=32,G=j=>Array.from({length:$},(et,mt)=>{let rt=-mt/$*6.2832;return[I+Math.cos(rt)*j,Z+Math.sin(rt)*j]});B.at(I,Z),B.bevel(G(E+1.6),0,6.2,"#efe7d8",{win:2,seed:7,cw:.1,top:"#e6dccb",b:.2}),B.bevel(G(E),6.2,V,"#3b6694",{top:"#e9ecea",cap:"#f4f4f0",b:.3,par:.9});for(let j=6.2+3.1;j<V-1;j+=3.1)B.cyl(I,j-.14,Z,E+.14,E+.14,.3,$,"#f4f6f6",{cap:!1});for(let j=0;j<72;j++){let et=j/72*6.2832,mt=new jt().setHSL(j/12%1,1,.56),rt=I+Math.cos(et)*(E+.2),Q=Z+Math.sin(et)*(E+.2);B.box(rt,6.4,Q,.1,V-6.7,.1,"#"+mt.getHexString(),{r:-et,win:5})}for(let j of[1,-1]){let et=(-4-I)*j,mt=(-16-Z)*j,rt=Math.hypot(et,mt);nt.push({t:"FS SQUARE",x:I+et/rt*(E-.4),y:V+1.1,z:Z+mt/rt*(E-.4),w:12,h:2.3,r:Math.atan2(et/rt,mt/rt),bg:"#ffffff",fg:"#d8262e",ctr:[I,Z],single:1})}o.fsq=[I,Z,E+.06,6.2,V],o.blds.push([I,Z,E,V])};for(let P of t.b){let I=Ps(P.slice(2)),[Z,E,V]=Ui(I),$=P[0],G=$*3.1+(V<38?.1:.9),j=n()*90;if(Math.abs(Z-20)<4&&Math.abs(E+74)<4){Ce(I,Z,E);continue}if(Math.hypot(Z+4,E+16)<20||V<36||Math.abs(Z-212)<9&&Math.abs(E-25)<7||Math.abs(Z-217)<4&&Math.abs(E-117.5)<4||$===1&&V<52)continue;B.at(Z,E),te(I),o.blds.push([Z,E,Math.sqrt(V)*.7,G]);let et=Rt(Z,E,Dt,34),mt=ht(Z,E,Math.sqrt(V)*.75+7),rt=et[0]<24||mt;if($===1&&V<60)B.prism(I,0,2.7,q[j*7%4|0],{win:3,seed:j,top:q[j*3%4|0]});else{let Q=P[1]?"#e6ecd9":z[j*13%16|0],O=[],it=!P[1]&&$>=7&&V>170&&et[0]<24&&j%1<.34,tt=(j*3|0)%5*.1;B.bevel(I,0,G,it?"#dfe4e4":Q,{win:it?8:rt?2:1,seed:j,cw:it?.1:tt,out:O,top:Y[j*5%5|0],cap:it?"#dfe0db":"#ece2d0",b:Math.min(.45,.2+G*.012),par:G>6?.9:0});let ft={P:I,c:[Z,E],h:G,col:Q,A:V,walls:O,glass:it,sign:[]};if(ie.push(ft),V>95&&n()<.72){let ct=2.8+n()*1.2,Pt=I[0],Lt=I[1],qt=Math.atan2(-(Lt[1]-Pt[1]),Lt[0]-Pt[0]);n(),B.bev=.14,B.box(Z,G,E,ct+1,2.5,ct,Q,{r:qt,top:"#e4dac6"}),B.box(Z,G+2.5,E,ct+1.5,.18,ct+.5,"#efe6d3",{r:qt}),B.bev=0;let Jt=ct/2+.03;B.box(Z+Math.sin(qt)*Jt,G,E+Math.cos(qt)*Jt,.95,2,.08,"#6e4a3a",{r:qt}),ft.hut=[Z,E,ct*.85]}if(P[1]){B.blob(Z,G+1.2,E,2.6,2.6,2.6,"#8fb8a4",0,2),B.box(Z,G+3.4,E,.16,1.5,.16,"#c9a23f");let ct=I[0];B.cyl(Z+(ct[0]-Z)*.8,G,E+(ct[1]-E)*.8,.8,.65,9,8,"#e6ecd9"),B.blob(Z+(ct[0]-Z)*.8,G+9.4,E+(ct[1]-E)*.8,.95,1.2,.95,"#8fb8a4",0,1)}}if(rt){let Q=mt&&et[0]>24?Rt(Z,E,l,40):et,O=null;if(Q[1])for(let it=0;it<I.length;it++){let tt=I[it],ft=I[(it+1)%I.length],ct=Math.hypot(ft[0]-tt[0],ft[1]-tt[1]);if(ct<4)continue;let Pt=(tt[0]+ft[0])/2,Lt=(tt[1]+ft[1])/2,qt=Rt(Pt,Lt,[Q[1]],40),Jt=-(ft[1]-tt[1])/ct,Qt=(ft[0]-tt[0])/ct;(Pt-Z)*Jt+(Lt-E)*Qt<0&&(Jt=-Jt,Qt=-Qt),((qt[2]-Pt)*Jt+(qt[3]-Lt)*Qt)/(Math.hypot(qt[2]-Pt,qt[3]-Lt)||1)>.75&&(!O||qt[0]<O.d)&&(O={d:qt[0],mx:Pt,mz:Lt,nx:Jt,nz:Qt,l:ct,h:G,cx:Z,cz:E,e:Q[1],tx:(ft[0]-tt[0])/ct,tz:(ft[1]-tt[1])/ct})}O&&O.d<22&&(O.main=et[0]<24,_t.push(O))}}{let P=t.sp.shahali,[I,Z]=Ui(P);for(let E=0;E<P.length;E++){let V=P[E],$=P[(E+1)%P.length],G=Math.hypot($[0]-V[0],$[1]-V[1]);if(G<7)continue;let j=(V[0]+$[0])/2,et=(V[1]+$[1])/2,mt=($[0]-V[0])/G,rt=($[1]-V[1])/G,Q=-rt,O=mt;if(Yt(j+Q,et+O)&&(Q=-Q,O=-O),Yt(j+Q*2,et+O*2))continue;let it=Rt(j,et,kt,60);it[1]&&_t.push({d:it[0],mx:j,mz:et,nx:Q,nz:O,l:G,h:8,cx:42,cz:28,e:it[1],tx:mt,tz:rt,main:1,y0:3.2})}}let $t={gen:["\u099A\u09BE","\u09AB\u09BE\u09B0\u09CD\u09AE\u09C7\u09B8\u09BF","\u09AE\u09BF\u09B7\u09CD\u099F\u09BF","\u09AE\u09CB\u09AC\u09BE\u0987\u09B2","\u09AC\u09BF\u09B0\u09BF\u09AF\u09BC\u09BE\u09A8\u09BF","\u099C\u09C1\u09A4\u09BE","\u09AC\u0987\u0998\u09B0","\u09B8\u09C7\u09B2\u09C1\u09A8","\u09AB\u09C1\u099A\u0995\u09BE","\u0995\u09A8\u09AB\u09C7\u0995\u09B6\u09A8\u09BE\u09B0\u09BF","\u099F\u09C7\u0987\u09B2\u09BE\u09B0\u09CD\u09B8","\u099A\u09B6\u09AE\u09BE","\u0995\u09BE\u09AC\u09BE\u09AC","\u09AB\u099F\u09CB\u0995\u09AA\u09BF","\u09B9\u09CB\u099F\u09C7\u09B2","\u0998\u09A1\u09BC\u09BF","\u09AC\u09CD\u09AF\u09BE\u0982\u0995","\u0995\u09CB\u099A\u09BF\u0982","\u09A1\u09C7\u09A8\u09CD\u099F\u09BE\u09B2","\u0995\u09AE\u09CD\u09AA\u09BF\u0989\u099F\u09BE\u09B0","\u09AE\u09BE\u09AF\u09BC\u09C7\u09B0 \u09A6\u09CB\u09AF\u09BC\u09BE \u09B8\u09CD\u099F\u09CB\u09B0","\u09A8\u09BF\u0989 \u09AE\u09A6\u09BF\u09A8\u09BE \u09AB\u09BE\u09B0\u09CD\u09AE\u09C7\u09B8\u09BF","\u09AC\u09BF\u09B8\u09AE\u09BF\u09B2\u09CD\u09B2\u09BE\u09B9 \u09B9\u09CB\u099F\u09C7\u09B2","\u0986\u09B2\u09CD\u09B2\u09BE\u09B9\u09B0 \u09A6\u09BE\u09A8 \u09AD\u09CD\u09AF\u09BE\u09B0\u09BE\u0987\u099F\u09BF\u099C","\u09B0\u09B9\u09AE\u09BE\u09A8\u09BF\u09AF\u09BC\u09BE \u09AE\u09BF\u09B7\u09CD\u099F\u09BE\u09A8\u09CD\u09A8","\u09A2\u09BE\u0995\u09BE \u099F\u09C7\u09B2\u09BF\u0995\u09AE","\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09A8\u09BF\u0995\u09CD\u09B8","\u09A8\u09BF\u0989 \u09B8\u09CD\u099F\u09BE\u09B0 \u099F\u09C7\u0987\u09B2\u09BE\u09B0\u09CD\u09B8","\u099C\u09A8\u09A8\u09C0 \u09AE\u09C7\u09A1\u09BF\u0995\u09C7\u09B2 \u09B9\u09B2","\u09B8\u09A4\u09A4\u09BE \u099C\u09C7\u09A8\u09BE\u09B0\u09C7\u09B2 \u09B8\u09CD\u099F\u09CB\u09B0","\u09B9\u09BE\u099C\u09C0 \u09AC\u09BF\u09B0\u09BF\u09AF\u09BC\u09BE\u09A8\u09BF \u0998\u09B0","\u09AC\u09BE\u09AC\u09BE\u09B0 \u09A6\u09CB\u09AF\u09BC\u09BE \u09AB\u099F\u09CB\u0995\u09AA\u09BF","\u09B0\u09C2\u09AA\u09B8\u09C0 \u09AC\u09BF\u0989\u099F\u09BF \u09AA\u09BE\u09B0\u09CD\u09B2\u09BE\u09B0","\u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u099C\u09CB\u09A8","\u09B6\u09BE\u09AA\u09B2\u09BE \u0995\u09CD\u09B2\u09A5 \u09B8\u09CD\u099F\u09CB\u09B0","\u09B8\u09CB\u09A8\u09BE\u09B0 \u09AC\u09BE\u0982\u09B2\u09BE \u09B9\u09BE\u09B0\u09CD\u09A1\u0993\u09AF\u09BC\u09CD\u09AF\u09BE\u09B0","\u09A8\u09C2\u09B0 \u0985\u09AA\u099F\u09BF\u0995\u09CD\u09B8","\u09AE\u09A1\u09BE\u09B0\u09CD\u09A8 \u09B9\u09C7\u09AF\u09BC\u09BE\u09B0 \u0995\u09BE\u099F\u09BF\u0982","\u09A4\u09BE\u099C \u0997\u09CD\u09B2\u09BE\u09B8 \u09B9\u09BE\u0989\u09B8","\u0986\u09B2 \u0986\u09AE\u09BF\u09A8 \u099F\u09CD\u09B0\u09C7\u09A1\u09BE\u09B0\u09CD\u09B8","\u099C\u09AE\u099C\u09AE \u0995\u09BE\u09AC\u09BE\u09AC","\u09AE\u09BE \u099C\u09C1\u09AF\u09BC\u09C7\u09B2\u09BE\u09B0\u09CD\u09B8","\u09AC\u09BE\u0982\u09B2\u09BE \u09B8\u09CD\u09AF\u09BE\u09A8\u09BF\u099F\u09BE\u09B0\u09BF","\u09B8\u09CD\u09AE\u09BE\u09B0\u09CD\u099F \u09AE\u09CB\u09AC\u09BE\u0987\u09B2 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8","\u09B8\u09C1\u09B0\u09AE\u09BE \u09B2\u09BE\u0987\u09AC\u09CD\u09B0\u09C7\u09B0\u09BF","\u09A8\u09BF\u0989 \u09A2\u09BE\u0995\u09BE \u09AC\u09C7\u0995\u09BE\u09B0\u09BF","\u0995\u09BF\u09A1\u09B8 \u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09B2\u09CD\u09A1","\u0997\u09CD\u09B0\u09BE\u09AE\u09C0\u09A3 \u099A\u09C7\u0995","\u09A8\u09BE\u09B9\u09BE\u09B0 \u09AB\u09C1\u09A1 \u0995\u09B0\u09CD\u09A8\u09BE\u09B0","\u098F\u0995\u09CD\u09B8\u09AA\u09CD\u09B0\u09C7\u09B8 \u0995\u09C1\u09B0\u09BF\u09AF\u09BC\u09BE\u09B0","\u0986\u09A6\u09B0\u09CD\u09B6 \u0995\u09CD\u09B2\u09BF\u09A8\u09BF\u0995","\u09B8\u09BF\u099F\u09BF \u09AA\u09C7\u0987\u09A8\u09CD\u099F\u09B8","\u09B0\u0999\u09A7\u09A8\u09C1 \u0996\u09C7\u09B2\u09A8\u09BE \u0998\u09B0","\u09AB\u09CD\u09B0\u09C7\u09B6 \u099C\u09C1\u09B8 \u09AC\u09BE\u09B0","\u09AA\u09CD\u09B0\u09BF\u09A8\u09CD\u09B8 \u099F\u09BF \u09B8\u09CD\u099F\u09B2","\u09A8\u09BF\u0989 \u09AE\u09BE\u09B0\u09CD\u0995\u09C7\u099F \u09B6\u09C1"],sari:["\u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF","\u099C\u09BE\u09AE\u09A6\u09BE\u09A8\u09BF","\u0995\u09BE\u09A4\u09BE\u09A8","\u09B6\u09BE\u09A1\u09BC\u09BF \u0998\u09B0","\u09AC\u09BF\u09AF\u09BC\u09C7\u09B0 \u09AC\u09BE\u099C\u09BE\u09B0","\u09B8\u09BF\u09B2\u09CD\u0995","\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF \u0995\u09C1\u099F\u09BF\u09B0","\u09B0\u09BE\u099C\u0995\u09A8\u09CD\u09AF\u09BE \u09B6\u09BE\u09A1\u09BC\u09BF","\u09B2\u09BE\u09B2 \u09AC\u09C7\u09A8\u09BE\u09B0\u09B8\u09BF","\u09AC\u09A7\u09C2 \u09B8\u09BE\u099C","\u09A4\u09BE\u0981\u09A4 \u09AC\u09BF\u09B2\u09BE\u09B8"],fur:["\u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0","\u09B8\u09CB\u09AB\u09BE","\u09A6\u09B0\u099C\u09BE","\u0996\u09BE\u099F","\u0986\u09B2\u09AE\u09BE\u09B0\u09BF","\u09A1\u09CB\u09B0","\u09A8\u09BF\u0989 \u09B9\u09BE\u09A4\u09BF\u09B2 \u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0","\u0995\u09BE\u09A0 \u0998\u09B0","\u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09AF\u09BC\u0995 \u09B8\u09CB\u09AB\u09BE"],fruit:["\u09AB\u09B2\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","\u0986\u09AE","\u0995\u09BE\u0981\u099A\u09BE\u09AC\u09BE\u099C\u09BE\u09B0"]};o.shops=[];let Nt=[["#d8433a","#ffffff"],["#1c7a5c","#fff3c4"],["#2a6f9e","#ffffff"],["#f6cb4f","#7d2027"],["#8c2f4c","#ffe9ad"],["#fffdf4","#c4362f"],["#ef8a45","#ffffff"],["#2f3b68","#ffe2b0"],["#fffdf4","#1c7a5c"]],vt=["#e2574c","#f2c54b","#5aa7a0","#7fb3cf","#f29a72","#9cc27a"],ee=P=>nt.push(P),ae=P=>Math.atan2(P.nx,P.nz);for(let P of J){let I=null,Z=27;for(let E of _t){let V=Math.max(-E.l/2,Math.min(E.l/2,(P[0]-E.mx)*E.tx+(P[1]-E.mz)*E.tz)),$=Math.hypot(P[0]-E.mx-E.tx*V,P[1]-E.mz-E.tz*V)+(E.q?E.q.length*.7:0),G=Math.max(1,Math.floor(E.l/4.4))*Math.max(1,Math.min(4,Math.floor((E.h-1.5)/3.1)));$<Z&&(!E.q||E.q.length<G)&&(Z=$,I=E,I.u0=V)}I?(I.q=I.q||[]).push(P):o.lost=(o.lost||0)+1}_t.forEach((P,I)=>{let Z=ae(P);if(P.q){let E=Math.max(1,Math.floor(P.l/4.4)),V=Math.min(E,P.q.length),$=Math.min(8.4,P.l/V*.9);P.q.sort((G,j)=>(G[0]-j[0])*P.tx+(G[1]-j[1])*P.tz).forEach((G,j)=>{let et=Math.floor(j/E),mt=Math.min(E,P.q.length-et*E),rt=(j%E+.5)/mt*P.l-P.l/2,Q=P.mx+P.tx*rt,O=P.mz+P.tz*rt,it=(P.y0||3.62)+et*3.1,tt=Math.min(8.4,P.l/mt*.9);ee({t:G[3]||G[4],e:G[3]&&G[4]&&tt>5?G[4]:"",x:Q,y:it,z:O,w:tt,h:tt>5?1.5:1.2,r:Z,c:Nt[(G[0]*7+G[1]*13+9e4)%9],ctr:[P.cx,P.cz],k:1}),o.shops.push({kind:"s",x:Q+P.nx*.4,z:O+P.nz*.4,y:it,q:G,h:Math.atan2(-P.nz,P.nx),r:tt*.5,nx:P.nx,nz:P.nz})})}else if(P.l>4.5&&(n()<(P.main?.9:.5)||P.y0)){let E=(r[P.e.n]||[""])[0],V=/বেনারসি/.test(E)||P.mz<-330&&P.mx>20&&P.mx<220?"sari":P.mz>150&&Math.abs(P.mx-95)<90&&P.e.ty===0?"fur":/ফলপট্টি/.test(E)?"fruit":"gen",$=$t[V],G=(I*7+(n()*3|0))%$.length;ee({t:$[G],x:P.mx,y:P.y0||3.62,z:P.mz,w:Math.min(P.l*.8,7),h:1.2,r:Z,c:Nt[G*5%9],ctr:[P.cx,P.cz],k:1})}if(P.main&&P.l>5&&n()<.5){let E=Math.min(P.l*.9,9),V=vt[n()*6|0];B.at(P.cx,P.cz);let $=(mt,rt,Q)=>[P.mx+P.tx*mt+P.nx*rt,Q,P.mz+P.tz*mt+P.nz*rt],G=P.tx*P.nz-P.tz*P.nx>0?1:-1,j=-E/2*G,et=E/2*G;B.quad($(j,1.5,2.42),$(et,1.5,2.42),$(et,.06,2.92),$(j,.06,2.92),V),B.quad($(j,1.5,2.2),$(et,1.5,2.2),$(et,1.5,2.42),$(j,1.5,2.42),V)}});{let P=new Map(ie.map(I=>[I.c[0]+","+I.c[1],I]));for(let I of _t){let Z=P.get(I.cx+","+I.cz);Z&&Z.sign.push({nx:I.nx,nz:I.nz,rows:I.q?Math.ceil(I.q.length/Math.max(1,Math.floor(I.l/4.4))):1})}}{let P=(E,V,$)=>{let G=1e9;for(let j of l)if(!(j===$||j.jn&&!1))for(let et=0;et<j.P.length-1;et++){let mt=j.P[et],rt=j.P[et+1],Q=j.w/2+2;Math.min(mt[0],rt[0])-Q>E||Math.max(mt[0],rt[0])+Q<E||Math.min(mt[1],rt[1])-Q>V||Math.max(mt[1],rt[1])+Q<V||(G=Math.min(G,Du(E,V,mt,rt)[0]-j.w/2))}return G},I=0,Z=B.x.length;for(let E of l)if(w(E)&&!E.jn&&E.ty!==1)for(let V of[1,-1]){let $=cn(E.P,V*(E.w/2+.14));for(let G=0;G<$.length-1;G++){let[j,et]=$[G],[mt,rt]=$[G+1],Q=Math.hypot(mt-j,rt-et),O=Math.max(1,Math.round(Q/3));if(Q<1)continue;let it=Math.atan2(-(rt-et),mt-j);for(let tt=0;tt<O;tt++){let ft=(tt+.5)/O,ct=j+(mt-j)*ft,Pt=et+(rt-et)*ft;!_([ct-2,Pt-2])||!_([ct+2,Pt+2])||P(ct,Pt,E)<.35||Math.hypot(ct+4,Pt+16)<27||B.at(ct,Pt).box(ct,.1,Pt,Q/O-.04,.24,.28,(I++>>1)%2?"#f4efe2":E.ty===0?"#e9b93f":"#d8d0c0",{r:it})}}}B.fine.push([Z,B.x.length])}B.bev=.09;let N=o.glass=new Ot;if(o.fsq){let[P,I,Z,E,V]=o.fsq;N.at(P,I),N.cyl(P,E,I,Z,Z,V-E,40,"#6f9fc8",{cap:!1}),N.M=null}Ru(B,t,ee,a),o.st=Au(B,t,ee,N),B.bev=0;{let P=B.build(),I=P.index.array,Z=5,E=Array.from({length:(Z*Z+1)*2},()=>[]),V=new Uint8Array(I.length),$=B.p,G=B.ct;o.bmat=Cn({defs:{WIN:1}}),o.bcut=Cn({defs:{WIN:1,CUT:1}});let j=Ll();o.blocks=[];for(let[et,mt]of B.fine)V.fill(1,et,mt);for(let et=0;et<I.length;et+=3){let mt=I[et],rt=Z*Z,Q=G[mt*2]>9e3?$[mt*3]:G[mt*2],O=G[mt*2]>9e3?$[mt*3+2]:G[mt*2+1];G[mt*2]<9e3,rt=Math.min(Z-1,Math.max(0,Math.floor((Q+640)/1140*Z)))+Z*Math.min(Z-1,Math.max(0,Math.floor((O+570)/1070*Z))),E[rt+(V[et]?Z*Z+1:0)].push(I[et],I[et+1],I[et+2])}for(let et of E){if(!et.length)continue;let mt=E.indexOf(et)>Z*Z,rt=new rn;for(let tt in P.attributes)rt.setAttribute(tt,P.attributes[tt]);rt.setIndex(new Oe(new Uint32Array(et),1));let Q=new Xn,O=new W;for(let tt of et)Q.expandByPoint(O.set($[tt*3],$[tt*3+1],$[tt*3+2]));Q.min.y=0,Q.max.y*=1.12,rt.boundingBox=Q,rt.boundingSphere=Q.getBoundingSphere(new ii);let it=new xe(rt,o.bmat);it.castShadow=it.receiveShadow=!0,it.customDepthMaterial=j,it.userData.fine=mt,it.userData.c=Q.getCenter(new W),i.add(it),o.blocks.push(it)}}o.tris=B.x.length/3;{let P=Cn({defs:{WIN:1,GLASS:1},double:!0,rough:.08});Object.assign(P,Ni);let I=new xe(N.build(),P);I.renderOrder=3,I.frustumCulled=!1,i.add(I)}{let P=document.createElement("canvas"),I=4096,Z=e?2048:3072,E=e?42:52;P.width=Z,P.height=I;let V=P.getContext("2d");V.fillStyle="#fff",V.fillRect(0,0,Z,I);let $=0,G=0,j=0,et={},mt=new Ot,rt=[];V.textAlign="center",V.textBaseline="middle",nt.sort((ft,ct)=>(ft.k||0)-(ct.k||0));for(let ft of nt){let ct=ft.bg||ft.c[0],Pt=ft.fg||ft.c[1],Lt=ft.k?Math.max(2,Math.min(6,Math.round(ft.w/ft.h/2)*2)):Math.round(ft.w/ft.h*2)/2,qt=ft.t+ct+Lt+(ft.e||""),Jt=et[qt];if(!Jt){let Le=ft.k?E:e?90:118,Ge=Math.min(Z-8,Math.round(Le*Lt));if($+Ge>Z-2&&($=0,G+=j+2,j=0),j=Math.max(j,Le),G+Le>I-2){o.missed=(o.missed||0)+1;continue}else{V.save(),V.translate($,G),V.fillStyle=ct,V.fillRect(0,0,Ge,Le),V.fillStyle=Pt;let Bn=!!ft.e,Ee=Le*(Bn?.52:.66);V.font=`700 ${Ee}px ${Ua}`;let D=V.measureText(ft.t).width,st=Ge-Le*.3;D>st&&(Ee*=st/D,V.font=`700 ${Ee}px ${Ua}`),V.fillText(ft.t,Ge/2,Le*(Bn?.38:.53)),Bn&&(V.font=`600 ${Le*.22}px ${Ua}`,V.fillText(ft.e,Ge/2,Le*.78,Ge-Le*.3)),V.restore(),Jt=et[qt]=[$/Z,1-(G+Le)/I,($+Ge)/Z,1-G/I],$+=Ge+2}}mt.at(...ft.ctr);let Qt=Math.sin(ft.r),se=Math.cos(ft.r),_e=se,Me=-Qt,de=ft.w/2,ye=ft.h/2,hn=ft.x+Qt*.22,gn=ft.z+se*.22,Ln=[[0,0,1,5],[0,0,1,5],[0,0,1,5],[0,0,1,5]];mt.quad([hn-_e*de,ft.y-ye,gn-Me*de],[hn+_e*de,ft.y-ye,gn+Me*de],[hn+_e*de,ft.y+ye,gn+Me*de],[hn-_e*de,ft.y+ye,gn-Me*de],"#ffffff",{w:Ln}),rt.push(Jt[0],Jt[1],Jt[2],Jt[1],Jt[2],Jt[3],Jt[0],Jt[3])}let Q=new Di(P);Q.anisotropy=8,Q.generateMipmaps=!0;let O=Cn({defs:{WIN:1}});O.map=Q;let it=mt.build();it.setAttribute("uv",new Oe(new Float32Array(rt),2));let tt=new xe(it,O);tt.frustumCulled=!1,tt.receiveShadow=!0,i.add(tt),o.signs=nt.length,o.atlasY=G}{let P=document.createElement("canvas");P.width=1024,P.height=2048;let I=P.getContext("2d");I.textAlign="center",I.textBaseline="middle";let Z={},E=0,V=[],$=[],G=[],j={},et=l.filter(it=>it.n>=0&&!it.jn).map(it=>{let tt=0;for(let ft=1;ft<it.P.length;ft++)tt+=Math.hypot(it.P[ft][0]-it.P[ft-1][0],it.P[ft][1]-it.P[ft-1][1]);return{e:it,L:tt}}).sort((it,tt)=>tt.L-it.L);for(let{e:it,L:tt}of et){let ft=r[it.n];if(!ft[0])continue;let ct=it.ty<=2,Pt=ct?6.4:3.6;if(E>40&&Z[it.n]===void 0)continue;let Lt=Z[it.n];if(Lt===void 0){Lt=Z[it.n]={i:E++,w:0},I.font=`600 34px ${Ua}`;let Ee=Math.min(1e3,I.measureText(ft[0]).width+8);Lt.w=Ee,I.fillStyle="#ffffff",I.fillText(ft[0],Ee/2,Lt.i*48+25,1e3)}let qt=Pt*Lt.w/48;if(tt<qt*1.05)continue;let Jt=it.P.length>2?it.P[it.P.length/2|0]:[(it.P[0][0]+it.P[1][0])/2,(it.P[0][1]+it.P[1][1])/2],Qt=it.P[0],se=it.P[1];for(let Ee=0;Ee<it.P.length-1;Ee++)Math.hypot(it.P[Ee+1][0]-it.P[Ee][0],it.P[Ee+1][1]-it.P[Ee][1])>Math.hypot(se[0]-Qt[0],se[1]-Qt[1])&&(Qt=it.P[Ee],se=it.P[Ee+1]);let _e=(Qt[0]+se[0])/2,Me=(Qt[1]+se[1])/2;if((j[it.n]||[]).some(Ee=>Math.hypot(Ee[0]-_e,Ee[1]-Me)<190))continue;(j[it.n]=j[it.n]||[]).push([_e,Me]);let de=se[0]-Qt[0],ye=se[1]-Qt[1],hn=Math.hypot(de,ye);de/=hn,ye/=hn,(de<0||Math.abs(de)<.12&&ye>0)&&(de=-de,ye=-ye);let gn=-ye,Ln=de,Le=V.length/3;for(let[Ee,D]of[[-1,1],[1,1],[1,-1],[-1,-1]])V.push(_e+de*Ee*qt/2+gn*D*Pt/2,.17,Me+ye*Ee*qt/2+Ln*D*Pt/2);let Ge=1-(Lt.i+1)*48/2048,Bn=1-Lt.i*48/2048;$.push(0,Ge,Lt.w/1024,Ge,Lt.w/1024,Bn,0,Bn),G.push(Le,Le+1,Le+2,Le,Le+2,Le+3)}let mt=new rn;mt.setAttribute("position",new Ve(V,3)),mt.setAttribute("uv",new Ve($,2)),mt.setIndex(G);let rt=new Di(P);rt.anisotropy=8;let Q=o.roadText=new es({map:rt,side:zn,...Ni}),O=new xe(mt,Q);O.renderOrder=-8,O.frustumCulled=!1,i.add(O)}let L=[...Object.values(t.sp),t.ar.swim,...x.filter(P=>P[0]==="pool"||P[0]==="water"||P[0]==="pitch").map(P=>P[1]),[[-10,-240],[-80,-240],[-80,-55],[0,-55]],[[97,-82],[130,-44]]].map(P=>[Math.min(...P.map(I=>I[0])),Math.max(...P.map(I=>I[0])),Math.min(...P.map(I=>I[1])),Math.max(...P.map(I=>I[1]))]),at=(P,I,Z)=>{if(Math.hypot(P+513,I-3)<118)return!1;for(let E of L)if(P>E[0]-Z&&P<E[1]+Z&&I>E[2]-Z&&I<E[3]+Z)return!1;for(let E of o.blds)if(Math.abs(E[0]-P)<E[2]+Z&&Math.abs(E[1]-I)<E[2]+Z)return!1;return!0},wt=[],St=[],Tt=[],Ht=[],Ut=[],Bt=["#86bb5b","#6da84f","#a5cc62","#5f9d57","#93bd6c"];for(let[P,I]of x)if(/park|grave|yard|play/.test(P)){let Z=I.map(G=>G[0]),E=I.map(G=>G[1]),V=Ui(I)[2],$=Math.min(26,V/(P==="park"?42:120)|0);for(let G=0;G<$;G++){let j=Math.min(...Z)+n()*(Math.max(...Z)-Math.min(...Z)),et=Math.min(...E)+n()*(Math.max(...E)-Math.min(...E)),mt=!1;for(let rt=0,Q=I.length-1;rt<I.length;Q=rt++)I[rt][1]>et!=I[Q][1]>et&&j<(I[Q][0]-I[rt][0])*(et-I[rt][1])/(I[Q][1]-I[rt][1])+I[rt][0]&&(mt=!mt);mt&&!(j>199&&j<243&&et>43&&et<105)&&wt.push([j,et,.7+n()*.6])}}for(let P of l){let I=8+n()*10,Z=cn(P.P,P.w/2+(w(P)?2.4:.5)),E=null;for(let V=0;V<Z.length-1;V++){let[$,G]=Z[V],[j,et]=Z[V+1],mt=Math.hypot(j-$,et-G);for(;I<mt;){let rt=I/mt,Q=$+(j-$)*rt,O=G+(et-G)*rt;if(_([Q-2,O-2])&&_([Q+2,O+2])&&!P.jn){if(w(P))Math.hypot(Q+4,O+16)<42||(n()<.5&&at(Q,O,.4)&&!(O>195&&O<335&&Q>80&&Q<160)&&wt.push([Q,O,.62+n()*.4]),Ht.push([Q,O,Math.atan2(-(et-G),j-$)-Math.PI/2]));else if(P.ty<6&&P.w>3){let tt=[Q,O,Math.atan2(-(et-G),j-$)];Tt.push(tt),E&&Math.hypot(E[0]-Q,E[1]-O)<42&&Ut.push([E,tt]),E=tt}}I+=w(P)?30:32}I-=mt}}for(let P=0;P<1500&&!e||P<900;P++){let I=h+n()*(u-h),Z=f+n()*(p-f);at(I,Z,1.4)&&Rt(I,Z,l,8)[0]>1.6&&(n()<.22?St:wt).push([I,Z,.7+n()*.55])}for(let P=0;P<26;P++){let I=P/26*6.283;wt.push([-513+Math.cos(I)*131,3+Math.sin(I)*137,.75+n()*.3])}let Xt=(P,I,Z,E)=>{let V=en(P,I.length,i,{defs:{INST:1,FOLD:1},cast:!0,...E});return I.forEach(($,G)=>{Fe(V,G,$[0],.1,$[1],$[2]!==void 0&&E&&E.rot?$[2]:n()*6.28,E&&E.rot?1:$[2]||1);let j=new jt(Z?Z[n()*Z.length|0]:"#fff");V.geometry.attributes.iCol.setXYZ(G,j.r,j.g,j.b)}),V};o.trees_=Xt(Tn.tree().build(1),wt,Bt),za(o.trees_,fo.tree(),190,1e9),Xt(Tn.palm().build(1),St,["#7fae55","#6b9d4c"]),o.polesM=Xt(Tn.pole().build(1),Tt,null,{rot:1});{let P=[];for(let[Z,E]of Ut){let V=Math.hypot(E[0]-Z[0],E[1]-Z[1]);for(let[$,G]of[[.75,7.32],[0,7.32],[-.75,7.32],[.5,6.5]]){let j=rt=>[rt[0]+Math.sin(rt[2])*$,rt[1]+Math.cos(rt[2])*$],et=j(Z),mt=j(E);for(let rt=0;rt<7;rt++)for(let Q of[rt/7,(rt+1)/7])P.push(et[0]+(mt[0]-et[0])*Q,G-4*Q*(1-Q)*V*.028,et[1]+(mt[1]-et[1])*Q)}}let I=new rn;I.setAttribute("position",new Ve(P,3)),o.wires=new pa(I,new to({color:"#2f2c3a",...Ni,opacity:.5})),o.wires.frustumCulled=!1,o.wires.renderOrder=4,i.add(o.wires)}{let P=o.bolls.filter(I=>at(I[0],I[1],.3));o.bollM=Xt(Tn.boll().build(1),P,null,{rot:1,cast:!1})}o.lampsM=Xt(Tn.lamp().build(1),Ht,null,{rot:1,cast:!1}),o.det=new Na(i,en);for(let[P,I,Z]of[["shahali",30,[[42,22,7],[52,40,6]]],["fire",17,[]],["abutaleb",15.6,[]],["abutaleb2",12.4,[]]]){let E=t.sp[P],[V,$,G]=Ui(E);for(let j=0;j<(P==="shahali"?4:1);j++)ie.push({P:E,c:[V,$],h:I,col:"#e8cfae",A:G,walls:[],sign:[],huts:Z,land:1})}o.det.dress(o,ie),o.dressed=ie;{let P=en(Tn.tank().build(1),Math.max(1,bt.length),i,{defs:{INST:1,TANK:1}});P.visible=!0,bt.forEach((I,Z)=>Fe(P,Z,I[0],I[1],I[2],0,I[3])),o.tanks=P}{let P=Eu,I={},Z=o.stalls=[];for(let tt in P)I[tt]=[];let E=Object.keys(P),V=["#ef6a5a","#f6cb4f","#5aa7a0","#7fb3cf","#f29a72","#9cc27a","#e58fb0"],$=[...Ht,...wt],G=(tt,ft)=>$.some(ct=>Math.abs(ct[0]-tt)<2&&Math.abs(ct[1]-ft)<2)||Z.some(ct=>Math.hypot(ct.x-tt,ct.z-ft)<3.3)||[[0,0],[1.3,0],[-1.3,0],[0,1.3],[0,-1.3]].some(ct=>Yt(tt+ct[0],ft+ct[1])),j=t.metro,et=(tt,ft)=>ft>-236&&ft<-58&&tt>-84&&tt<4,mt=(tt,ft,ct,Pt)=>{let Lt={kind:"h",ty:tt,x:ft,z:ct,h:Pt,i:I[tt].length,id:Z.length,n:P[tt]};return I[tt].push(Lt),Z.push(Lt),Lt},rt=0,Q=["cloth","fruit","shoe","tea","cover","jhal","cloth","juice","bag","fuchka","watch","cloth","veg","kebab","toy","shoe","dab","fruit","rice","cover"];for(let tt of l)if(!(tt.jn||!w(tt)||tt.ty===1))for(let ft of tt.ow?[1]:[1,-1]){let ct=cn(tt.P,ft*(tt.w/2+(tt.ty===0?2.55:1.9))),Pt=3+n()*4;for(let Lt=0;Lt<ct.length-1;Lt++){let[qt,Jt]=ct[Lt],[Qt,se]=ct[Lt+1],_e=Math.hypot(Qt-qt,se-Jt);for(;Pt<_e;){let Me=Pt/_e,de=qt+(Qt-qt)*Me,ye=Jt+(se-Jt)*Me,hn=Math.hypot(de+4,ye+16),gn=de>100&&de<190&&ye<-290,Le=de>60&&ye>185&&ye<345||hn<45?0:hn<230?.8:gn?.5:.28;n()<Le&&_([de-3,ye-3])&&_([de+3,ye+3])&&!et(de,ye)&&!G(de,ye)&&mt(Q[rt++%20],de,ye,Math.atan2(-(se-Jt),Qt-qt)+(ft>0?-Math.PI/2:Math.PI/2)),Pt+=4.4+n()*2.4}Pt-=_e}}for(let[tt,ft]of[[-428,141],[30,-300],[-94,-300],[330,-372],[-300,262],[258,118],[440,-120],[-560,262],[-240,-350],[120,420],[-360,-470]]){let ct=Rt(tt,ft,l,60);if(!ct[1])continue;let Pt=Math.hypot(tt-ct[2],ft-ct[3])||1,Lt=ct[1].w/2+(w(ct[1])?2.2:1.2),qt=ct[2]+(tt-ct[2])/Pt*Lt,Jt=ct[3]+(ft-ct[3])/Pt*Lt;G(qt,Jt)||mt(["tea","fuchka","rice"][rt++%3],qt,Jt,Math.atan2(-(ct[3]-Jt),ct[2]-qt))}let O=cn([[-399,121],[-382,110],[-330,77],[-292,58]],8.3);for(let tt=0;tt<9;tt++){let ft=tt*6.2,ct=0;for(;ct<2&&ft>Math.hypot(O[ct+1][0]-O[ct][0],O[ct+1][1]-O[ct][1]);)ft-=Math.hypot(O[ct+1][0]-O[ct][0],O[ct+1][1]-O[ct][1]),ct++;let Pt=O[ct+1][0]-O[ct][0],Lt=O[ct+1][1]-O[ct][1],qt=Math.hypot(Pt,Lt);mt("book",O[ct][0]+Pt/qt*ft,O[ct][1]+Lt/qt*ft,Math.atan2(-Lt,Pt)-Math.PI/2)}o.near_=[];for(let tt in I)if(I[tt].length){let ft=I[tt],ct=(qt,Jt)=>en(qt.build(1),ft.length,i,{defs:{INST:1,FOLD:1},cast:Jt}),Pt=ct(Gl(tt),!0),Lt=ct(Gl(tt,1),!0);o.near_.push([ft,Pt,Lt])}let it=new jt;o.focus=(tt,ft,ct)=>{for(let[Pt,Lt,qt]of o.near_){let Jt=0,Qt=0;for(let se of Pt){let _e=Math.hypot(se.x-tt,se.z-ft)<ct,Me=_e?Lt:qt,de=_e?Jt++:Qt++;Fe(Me,de,se.x,.15,se.z,se.h),it.set(V[se.id*5%7]),Me.geometry.attributes.iCol.setXYZ(de,it.r,it.g,it.b)}for(let[se,_e]of[[Lt,Jt],[qt,Qt]])se.count=_e,se.instanceMatrix.needsUpdate=!0,se.geometry.attributes.iCol.needsUpdate=!0}},o.focus(0,0,0),o.stallM=o.near_.flatMap(tt=>[tt[1],tt[2]])}return o.lamps=Ht,o.flood=a.flood,o.trees=wt,o.counts={b:t.b.length,trees:wt.length+St.length,stalls:o.stalls.length,shops:o.shops.length,lost:o.lost||0,lamps:Ht.length},o}var Ou='"Hind Siliguri",sans-serif',ku=(i,t)=>{let e=Math.sin(t.r),n=Math.cos(t.r),s=n,r=-e,o=t.w/2,a=t.h/2,l=[0,0,1,t.dim?0:5];i.quad([t.x-s*o,t.y-a,t.z-r*o],[t.x+s*o,t.y-a,t.z+r*o],[t.x+s*o,t.y+a,t.z+r*o],[t.x-s*o,t.y+a,t.z-r*o],"#ffffff",{w:[l,l,l,l]})},Fu=(i,t,e)=>{let n=new Di(e);n.anisotropy=8;let s=Cn({defs:{WIN:1,ROOM:1}});s.map=n;let r=i.build();r.setAttribute("uv",new Oe(new Float32Array(t),2));let o=new xe(r,s);return o.frustumCulled=!1,o};function An(i,t,e,n,s,r,o=700){i.font=`${o} ${r}px ${Ou}`;let a=i.measureText(t).width;a>s&&(i.font=`${o} ${r*s/a}px ${Ou}`),i.fillText(t,e,n)}function Er(i,t=1024,e=1024,n=90){let s=document.createElement("canvas");s.width=t,s.height=e;let r=s.getContext("2d");r.textAlign="center",r.textBaseline="middle";let o=new Ot,a=[],l={},c=0,h=0;for(let f of i){let u=Math.min(t-4,Math.round(n*f.w/f.h)),p=[f.t,f.e,f.bg,u].join(),b=l[p];if(!b){if(c+u>t-2&&(c=0,h+=n+2),h+n>e){console.warn("sign sheet full",f.t);continue}r.save(),r.beginPath(),r.rect(c,h,u,n),r.clip(),r.fillStyle=f.bg,r.fillRect(c,h,u,n),r.fillStyle=f.fg,f.draw?f.draw(r,c,h,u,n):(An(r,f.t,c+u/2,h+n*(f.e?.38:.54),u-n*.3,n*(f.e?.5:.62)),f.e&&An(r,f.e,c+u/2,h+n*.78,u-n*.3,n*.24,600)),r.restore(),b=l[p]=[c/t,1-(h+n)/e,(c+u)/t,1-h/e],c+=u+2}for(let m of f.both?[f.r,f.r+Math.PI]:[f.r]){let g=f.both?.06:0;ku(o,{...f,r:m,x:f.x+Math.sin(m)*g,z:f.z+Math.cos(m)*g}),a.push(b[0],b[1],b[2],b[1],b[2],b[3],b[0],b[3])}}return Fu(o,a,s)}var rs=class{constructor(t,e,n){let s=this.c=document.createElement("canvas");s.width=t,s.height=e,this.g=s.getContext("2d"),this.g.textBaseline="middle";let r=new Ot,o=[];for(let a of n)ku(r,a),o.push(0,0,1,0,1,1,0,1);this.mesh=Fu(r,o,s),this.k=""}set(t,e){t!==this.k&&(this.k=t,this.g.save(),e(this.g,this.c.width,this.c.height),this.g.restore(),this.mesh.material.map.needsUpdate=!0)}};var Tr=Math.random,Ox=i=>Math.atan2(Math.sin(i),Math.cos(i)),Oa=[["\u09A8\u09AC\u09BE\u09AC \u09AC\u09BE\u0998\u09BE","Nawab Bagha","#b8713a","walk",2,"\u09AB\u09CD\u09B0\u09BF \u09AC\u09BF\u09B8\u09CD\u0995\u09C1\u099F \u099B\u09BE\u09A1\u09BC\u09BE \u0995\u09BE\u09B0\u0993 \u09B8\u09BE\u09B2\u09BE\u09AE \u09A8\u09C7\u09A8 \u09A8\u09BE","accepts greetings only with a free biscuit"],["\u09AC\u09BE\u09A6\u09B6\u09BE\u09B9 \u09AE\u09AB\u09BF\u099C","Badshah Mofiz","#d9b98c","eat",1,"\u09B0\u09BE\u099C\u09CD\u09AF \u099B\u09CB\u099F, \u0996\u09BF\u09A6\u09C7 \u09AC\u09A1\u09BC","small kingdom, large appetite"],["\u099C\u09AE\u09BF\u09A6\u09BE\u09B0 \u0995\u09BE\u09B2\u09C1","Zamindar Kalu","#4a4452","walk",4,"\u098F\u0987 \u0997\u09B2\u09BF\u09B0 \u0996\u09BE\u099C\u09A8\u09BE \u09AE\u09BE\u099B\u09C7\u09B0 \u0995\u09BE\u0981\u099F\u09BE\u09AF\u09BC","collects the lane tax in fish bones"],["\u09B0\u09BE\u099C\u09BE \u09AD\u09CB\u09AE\u09CD\u09AC\u09B2","Raja Bhombol","#efe3cc","sleep",1,"\u09A6\u09BF\u09A8\u09C7 \u09B7\u09CB\u09B2\u09CB \u0998\u09A3\u09CD\u099F\u09BE \u09B0\u09BE\u099C\u0995\u09BE\u09B0\u09CD\u09AF, \u09AE\u09BE\u09A8\u09C7 \u0998\u09C1\u09AE","sixteen hours of royal duty a day, all of it sleep"],["\u09B8\u09C1\u09B2\u09A4\u09BE\u09A8 \u099F\u09AE\u09BF","Sultan Tommy","#8c6a4f","walk",3,"\u09B0\u09CB\u09A6 \u09A8\u09BE \u09A5\u09BE\u0995\u09B2\u09C7\u0993 \u099A\u09B6\u09AE\u09BE \u09A5\u09BE\u0995\u09C7","keeps the shades on, sun or no sun"],["\u09AC\u09C7\u0997\u09AE \u09AA\u09C1\u099F\u09BF","Begum Puti","#e9cfa6","mum",5,"\u09A6\u09C1\u0987 \u09AC\u09BE\u099A\u09CD\u099A\u09BE\u09B0 \u09AE\u09BE, \u09AA\u09C1\u09B0\u09CB \u0997\u09B2\u09BF\u09B0 \u0985\u09AD\u09BF\u09AD\u09BE\u09AC\u0995","mother of two, guardian of the whole lane"],["\u09B6\u09BE\u09B9\u099C\u09BE\u09A6\u09BE \u099F\u09C1\u09A8\u09C1","Shahzada Tunu","#d9a56a","pup",0,"\u09AE\u09BE\u09AF\u09BC\u09C7\u09B0 \u09B2\u09C7\u099C \u09A7\u09B0\u09C7 \u09A6\u09C1\u09A8\u09BF\u09AF\u09BC\u09BE \u09A6\u09C7\u0996\u099B\u09C7\u09A8","seeing the world from behind his mother's tail"],["\u09B6\u09BE\u09B9\u099C\u09BE\u09A6\u09BF \u09AE\u09BF\u09A8\u09BF","Shahzadi Mini","#f4ecdc","pup",6,"\u09B8\u09AC\u099A\u09C7\u09AF\u09BC\u09C7 \u099B\u09CB\u099F, \u09B8\u09AC\u099A\u09C7\u09AF\u09BC\u09C7 \u099C\u09CB\u09B0\u09C7 \u0998\u09C7\u0989","the smallest, with the loudest bark"],["\u0995\u09CB\u09A4\u09CB\u09AF\u09BC\u09BE\u09B2 \u09AC\u09C1\u09B2\u09C7\u099F","Kotowal Bullet","#6e5a52","lead",0,"\u099A\u09CB\u09B0 \u09A7\u09B0\u09C7\u09A8 \u09A8\u09BE, \u09A8\u09BF\u099C\u09C7\u0987 \u09A6\u09CC\u09A1\u09BC\u09BE\u09A8","catches no thieves, just loves the running"],["\u09B0\u09BE\u099C\u09BE \u09B0\u0995\u09C7\u099F","Raja Rocket","#c98a52","tail",8,"\u09AC\u09C1\u09B2\u09C7\u099F\u09C7\u09B0 \u09B8\u0999\u09CD\u0997\u09C7 \u09AA\u09C1\u09B0\u09A8\u09CB \u09B9\u09BF\u09B8\u09BE\u09AC","has an old score to settle with Bullet"],["\u09B0\u09BE\u099C\u0995\u09C1\u09AE\u09BE\u09B0 \u09AC\u09BE\u09AC\u09B2\u09C1","Rajkumar Bablu","#a86a3c","tail",0,"\u0995\u09C7\u09A8 \u09A6\u09CC\u09A1\u09BC\u09BE\u099A\u09CD\u099B\u09C7\u09A8 \u09A8\u09BF\u099C\u09C7\u0993 \u099C\u09BE\u09A8\u09C7\u09A8 \u09A8\u09BE","has no idea why everyone is running"],["\u09B8\u09AE\u09CD\u09B0\u09BE\u099F \u09B2\u09BE\u09B2\u09C1","Shomrat Lalu","#c4783f","lead",1,"\u09B0\u09BF\u0995\u09B6\u09BE \u09A6\u09C7\u0996\u09B2\u09C7\u0987 \u09B0\u09C7\u09B8 \u09B2\u09BE\u0997\u09BE\u09A8","races every rickshaw he sees"],["\u09B8\u09C7\u09A8\u09BE\u09AA\u09A4\u09BF \u09A1\u09B2\u09BE\u09B0","Senapoti Dollar","#3a3440","tail",2,"\u09B8\u09AE\u09CD\u09B0\u09BE\u099F\u09C7\u09B0 \u09A0\u09BF\u0995 \u098F\u0995 \u09B2\u09C7\u099C \u09AA\u09C7\u099B\u09A8\u09C7","always exactly one tail behind the emperor"],["\u0989\u099C\u09BF\u09B0 \u09AD\u09C1\u09B2\u09C1","Uzir Bhulu","#d9b98c","eat",7,"\u09AA\u09B0\u09BE\u09AE\u09B0\u09CD\u09B6 \u09A6\u09C7\u09A8, \u09AC\u09BF\u09A8\u09BF\u09AE\u09AF\u09BC\u09C7 \u09B9\u09BE\u09A1\u09CD\u09A1\u09BF \u09A8\u09C7\u09A8","gives advice, charges in bones"],["\u09AE\u09B9\u09BE\u09B0\u09BE\u099C \u0997\u09C1\u09B2\u09CD\u09B2\u09C1","Moharaj Gullu","#f0dcb8","spin",5,"\u09A8\u09BF\u099C\u09C7\u09B0 \u09B2\u09C7\u099C\u0995\u09C7 \u09B6\u09A4\u09CD\u09B0\u09C1 \u09AD\u09BE\u09AC\u09C7\u09A8","considers his own tail an enemy"],["\u09B0\u09BE\u09A8\u09C0 \u099A\u09AE\u099A\u09AE","Rani Chomchom","#e8b98a","walk",6,"\u09AE\u09BF\u09B7\u09CD\u099F\u09BF\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8\u09C7\u09B0 \u09B8\u09BE\u09AE\u09A8\u09C7 \u09A6\u09B0\u09AC\u09BE\u09B0","holds court outside the sweet shop"],["\u0996\u09BE\u099C\u09BE\u099E\u09CD\u099A\u09BF \u09AA\u099F\u09B2","Khajanchi Potol","#8c6a4f","eat",0,"\u09B9\u09BE\u09A1\u09CD\u09A1\u09BF \u0995\u09CB\u09A5\u09BE\u09AF\u09BC \u09AA\u09C1\u0981\u09A4\u09C7\u099B\u09C7\u09A8, \u09AD\u09C1\u09B2\u09C7 \u0997\u09C7\u099B\u09C7\u09A8","has forgotten where he buried the treasury"],["\u09AC\u09BE\u09B9\u09BE\u09A6\u09C1\u09B0 \u099A\u09BE\u09A8\u09CD\u09A6\u09C1","Bahadur Chandu","#4a4452","run",8,"\u09AC\u09BF\u09A1\u09BC\u09BE\u09B2 \u09A6\u09C7\u0996\u09B2\u09C7 \u0985\u09AC\u09B6\u09CD\u09AF \u0985\u09A8\u09CD\u09AF \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","brave, but takes another road if there is a cat"],["\u09B0\u09BE\u099C\u0995\u09C1\u09AE\u09BE\u09B0\u09C0 \u09AB\u09C1\u099A\u0995\u09BE","Rajkumari Fuchka","#d98f5a","run",6,"\u099D\u09BE\u09B2 \u0996\u09C7\u09AF\u09BC\u09C7 \u09A6\u09CC\u09A1\u09BC \u09A6\u09C7\u09A8","one spicy bite and off she goes"],["\u09AE\u09B9\u09BE\u09B0\u09BE\u09A8\u09C0 \u099C\u09BF\u09B2\u09BE\u09AA\u09BF","Moharani Jilapi","#c98a52","spin",1,"\u09B8\u09CB\u099C\u09BE \u09AA\u09A5\u09C7 \u09B9\u09BE\u0981\u099F\u09BE \u0993\u09A8\u09BE\u09B0 \u09B8\u09CD\u09AC\u09AD\u09BE\u09AC \u09A8\u09AF\u09BC","has never walked in a straight line"],["\u09A8\u09BE\u09AF\u09BC\u09C7\u09AC \u099D\u09A8\u09CD\u099F\u09C1","Nayeb Jhontu","#6e5a52","walk",4,"\u099A\u09BE\u09AF\u09BC\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8\u09C7 \u09B9\u09BE\u099C\u09BF\u09B0\u09BE \u09A6\u09C7\u09A8 \u09B0\u09CB\u099C","reports to the tea stall every day"],["\u0997\u09CB\u09AE\u09B8\u09CD\u09A4\u09BE \u09B8\u09BF\u0999\u09CD\u0997\u09BE\u09B0\u09BE","Gomosta Shingara","#b8713a","sleep",0,"\u0997\u09B0\u09AE \u09A4\u09C7\u09B2\u09C7\u09B0 \u0997\u09A8\u09CD\u09A7\u09C7 \u0998\u09C1\u09AE \u09AD\u09BE\u0999\u09C7","wakes only for the smell of hot oil"],["\u09AA\u09C7\u09B6\u0995\u09BE\u09B0 \u09AE\u09A8\u09CD\u099F\u09C1","Peshkar Montu","#efe3cc","walk",7,"\u09B8\u09AC\u09BE\u09B0 \u09A8\u09BE\u09AE\u09C7 \u09A8\u09BE\u09B2\u09BF\u09B6 \u0986\u099B\u09C7","has a complaint about everyone"],["\u09A8\u09AC\u09BE\u09AC\u099C\u09BE\u09A6\u09BE \u09AA\u09BF\u09A8\u09CD\u099F\u09C1","Nawabzada Pintu","#2f2a30","run",3,"\u09B8\u09CD\u099F\u09BE\u0987\u09B2 \u0986\u0997\u09C7, \u09AC\u09CD\u09B0\u09C7\u0995 \u09AA\u09B0\u09C7","style first, brakes later"],["\u09AC\u09BE\u09A6\u09B6\u09BE\u09B9 \u09AC\u09CB\u09A4\u09B2","Badshah Botol","#a86a3c","sleep",1,"\u0998\u09C1\u09AE\u09C7\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7\u0993 \u09AA\u09BE \u099A\u09B2\u09C7","his legs keep running in his sleep"],["\u09B8\u09C1\u09AC\u09C7\u09A6\u09BE\u09B0 \u09AC\u09BF\u09B8\u09CD\u0995\u09C1\u099F","Subedar Biscuit","#e0b478","eat",0,"\u09A8\u09BE\u09AE\u09C7\u09B0 \u09AE\u09B0\u09CD\u09AF\u09BE\u09A6\u09BE \u09B0\u09BE\u0996\u09C7\u09A8","lives up to the name"],["\u09AC\u09C7\u0997\u09AE \u09AE\u09BE\u09B2\u09BE\u0987","Begum Malai","#fbf6ea","walk",5,"\u09A7\u09C1\u09B2\u09BE\u09AF\u09BC \u09AC\u09B8\u09C7\u09A8 \u09A8\u09BE, \u09B6\u09C1\u09AF\u09BC\u09C7 \u09AA\u09A1\u09BC\u09C7\u09A8","never sits in the dust, only lies in it"],["\u09AE\u09B9\u09BE\u09B0\u09BE\u099C\u09BE \u09AE\u09C1\u09A1\u09BC\u09BF","Moharaja Muri","#f4ecdc","eat",2,"\u099D\u09BE\u09B2 \u0995\u09AE, \u099A\u09BE\u09A8\u09BE\u099A\u09C1\u09B0 \u09AC\u09C7\u09B6\u09BF","easy on the chilli, more chanachur"],["\u09B2\u09BE\u099F \u09B8\u09BE\u09B9\u09C7\u09AC \u09B2\u09BE\u09A1\u09CD\u09A1\u09C1","Laat Saheb Laddu","#e2a44e","walk",7,"\u09AB\u09C1\u099F\u09AA\u09BE\u09A4 \u099B\u09BE\u09A1\u09BC\u09BE \u09B9\u09BE\u0981\u099F\u09C7\u09A8 \u09A8\u09BE","walks on the footpath and nowhere else"],["\u09AE\u09B9\u09BE\u09AE\u09BE\u09A8\u09CD\u09AF \u09AE\u09CB\u099F\u09C1","Mohamanno Motu","#8c6a4f","sleep",1,"\u0993\u09A0\u09BE\u09B0 \u0995\u09A5\u09BE \u09AD\u09BE\u09AC\u099B\u09C7\u09A8, \u09AA\u09B0\u09B6\u09C1 \u09A5\u09C7\u0995\u09C7","has been thinking of getting up since yesterday"]],kx=[["\u09B2\u09BE\u09B2\u09C1","Lalu","#c98a52","walk"],["\u0995\u09BE\u09B2\u09C1","Kalu","#4a4452","lead"],["\u09AD\u09C1\u09B2\u09C1","Bhulu","#d9b98c","eat"],["\u099F\u09BE\u0987\u0997\u09BE\u09B0","Tiger","#b8713a","run"],["\u09AC\u09BE\u0998\u09BE","Bagha","#a86a3c","walk"],["\u09AE\u09BF\u09A0\u09C1","Mithu","#efe3cc","sleep"],["\u099F\u09AE\u09BF","Tommy","#8c6a4f","tail"],["\u099D\u09A8\u09CD\u099F\u09C1","Jhontu","#6e5a52","spin"],["\u09AA\u09C1\u099F\u09BF","Puti","#f4ecdc","walk"]],Fx=[[-20,-58],[150,-372],[104,262],[-150,24],[-405,128],[30,-320],[150,-372],[240,126],[12,262]],Bx=[["\u0998\u09C1\u09AE\u09BE\u099A\u09CD\u099B\u09C7","fast asleep"],["\u09B9\u09C7\u0981\u099F\u09C7 \u09AC\u09C7\u09A1\u09BC\u09BE\u099A\u09CD\u099B\u09C7","out for a stroll"],["\u09A6\u09CC\u09A1\u09BC\u09BE\u099A\u09CD\u099B\u09C7","running"],["\u0995\u09BF\u099B\u09C1 \u098F\u0995\u099F\u09BE \u09B6\u09C1\u0981\u0995\u099B\u09C7","sniffing at something"],["\u0996\u09BE\u099A\u09CD\u099B\u09C7","eating"],["\u09A8\u09BF\u099C\u09C7\u09B0 \u09B2\u09C7\u099C \u09A7\u09B0\u09BE\u09B0 \u099A\u09C7\u09B7\u09CD\u099F\u09BE\u09AF\u09BC","chasing its own tail"]],Hx={walk:[[1,8,18,6],[3,2,5,3],[2,2,5,1],[0,4,8,1]],sleep:[[0,12,22,6],[1,6,10,3],[3,2,4,1]],eat:[[4,10,17,6],[1,7,12,4],[3,2,3,1]],run:[[2,7,14,6],[1,3,6,3],[3,2,3,1]],spin:[[5,3,6,4],[1,6,10,5],[3,2,3,1]],lead:[[2,8,15,8],[1,2,5,2]],mum:[[1,9,16,6],[3,3,5,2],[0,7,11,2]]},Vx=[0,1.25,5.4,0,0,0];function Gx(){let i=new Ot,t="#ffffff",e="#2b2530",n=[];i.bev=.05;let s=(c,h)=>{i.swing=c,i.tint=h},r=(c,h)=>{let f=i.p.length/3;h(),n.push([c,f,i.p.length/3])};s(0,1),i.box(.14,.32,0,.32,.27,.25,t),i.box(-.15,.345,0,.34,.225,.205,t),s(0,.35),i.box(.285,.33,0,.06,.19,.17,t),s(10,1),i.box(.31,.47,0,.15,.2,.15,t),i.box(.42,.6,0,.235,.2,.215,t),s(10,.4),i.box(.585,.605,0,.15,.105,.13,t),s(10,0),i.box(.655,.67,0,.04,.05,.06,e);for(let c of[.062,-.062])i.box(.535,.715,c,.022,.055,.045,e),i.box(.545,.745,c+.008,.01,.018,.014,t);s(10,.82);for(let c of[1,-1])i.box(.385,.74,c*.105,.085,.13,.035,"#e6d9cc",{sh:-.03});s(20,1),i.box(-.325,.5,0,.07,.16,.065,t,{sh:-.05}),i.box(-.355,.64,0,.06,.13,.055,t,{sh:.06}),s(20,.3),i.box(-.305,.75,0,.055,.07,.05,t),[[.235,.085,1],[.235,-.085,2],[-.235,.075,3],[-.235,-.075,4]].forEach(([c,h,f])=>{s(f,1),i.box(c,.06,h,.08,.33,.075,t),s(f,.25),i.box(c+.015,0,h,.115,.075,.085,t)});let o="#f2bf2e";s(10,0),r(1,()=>{i.cyl(.41,.79,0,.1,.115,.07,9,o);for(let c=0;c<5;c++){let h=c/5*6.2832;i.box(.41+Math.cos(h)*.1,.85,Math.sin(h)*.1,.035,.07,.035,o)}i.box(.52,.81,0,.02,.04,.04,"#d8433a")}),r(2,()=>{i.blob(.4,.84,0,.15,.085,.14,"#d8433a",0,1),i.blob(.4,.9,0,.1,.06,.1,"#ef8a45",0,1),i.box(.535,.84,0,.03,.06,.05,o),i.box(.53,.9,0,.015,.12,.03,"#ffffff")}),r(3,()=>{for(let c of[1,-1])i.box(.55,.7,c*.06,.02,.08,.1,"#17151c"),i.box(.47,.74,c*.113,.15,.02,.012,"#17151c");i.box(.552,.745,0,.018,.02,.05,"#17151c")}),r(7,()=>{i.cyl(.41,.79,0,.185,.185,.025,12,"#2b2530"),i.cyl(.41,.81,0,.115,.105,.13,12,"#2b2530"),i.cyl(.41,.815,0,.119,.117,.035,12,"#d8433a",{cap:!1})}),r(6,()=>{for(let c of[1,-1])i.blob(.4,.84,c*.065,.035,.05,.065,"#ec5f94",0,1);i.blob(.4,.84,0,.035,.035,.03,"#ffd1e2",0,1)}),s(0,0),r(4,()=>{i.box(.3,.5,0,.13,.09,.2,"#d8433a"),i.box(.36,.32,.03,.03,.2,.1,"#d8433a");for(let c of[.35,.42,.49])i.box(.362,c,.03,.032,.025,.102,"#fff6e6")}),r(5,()=>{for(let c=0;c<9;c++){let h=c/9*6.2832;i.blob(.31+Math.cos(h)*.03,.49+Math.cos(h)*.12,Math.sin(h)*.13,.04,.04,.04,c%2?"#f39a1f":"#f6c42f",0,1)}}),r(8,()=>{i.box(-.04,.585,0,.46,.025,.27,"#c5283d");for(let c of[1,-1])i.box(-.06,.4,c*.135,.42,.2,.02,"#c5283d");i.box(.2,.56,0,.05,.05,.27,o)});let a=i.build(1),l=new Float32Array(i.p.length/3);for(let[c,h,f]of n)l.fill(c,h,f);return a.setAttribute("aAc",new Oe(l,1)),a}var Wx=()=>{let i=new Ot;return i.bev=.02,i.box(0,0,0,.78,.025,.5,"#6fae52",{r:.3}),i.box(.05,.02,0,.5,.02,.07,"#8cc46a",{r:.3}),i.blob(0,.05,0,.19,.09,.16,"#fff8e8",3,1),i.blob(.12,.07,.06,.06,.05,.06,"#e59a3c",2,1),i.blob(-.1,.08,-.05,.05,.04,.05,"#c4512f",5,1),i.build(1)},mo=class{constructor(t,e,n,s){this.sim=e,this.game=s;let r=n.length,o=Gx();this.big=2,this.po=new En(new Float32Array(r*4),4),this.po.setUsage(Yn),o.setAttribute("iPo",this.po);let a=new En(new Float32Array(r),1);o.setAttribute("iAc",a),this.m=en(o,r,t,{defs:{INST:1,DOG:1,CLIPR:1},dyn:1}),this.L=[];let l=new jt;n.forEach((u,p)=>{l.set(u[2]),o.attributes.iCol.setXYZ(p,l.r,l.g,l.b),a.array[p]=u[4]||0,this.L.push({kind:s?"g":"d",i:p,id:p,n:u,role:u[3],acts:Bx,home:s?null:Fx[p],sc:u[3]==="pup"?.56:u[0]==="\u09AE\u09B9\u09BE\u09AE\u09BE\u09A8\u09CD\u09AF \u09AE\u09CB\u099F\u09C1"?1.12:1,x:0,z:0,h:0,st:1,sp:1.25,trip:0,ph:Tr()*6,am:0,hd:0,ly:0,bk:0,ox:0,oz:0,oy:0,tr:[],gone:0,jt:0})});let c=null,h=0;for(let u of this.L)u.role==="lead"||u.role==="mum"?(c=u,h=0):(u.role==="tail"||u.role==="pup")&&(u.boss=s?c:this.L.find(p=>p.role==="lead"),u.k=++h);let f=this.L.filter(u=>u.role==="eat");f.forEach((u,p)=>{u.food=p}),this.fm=en(Wx(),Math.max(1,f.length),t,{defs:{INST:1,CLIPR:1},dyn:1}),this.fm.count=f.length,this.scatter()}scatter(){let t=[],e=this.sim.T;for(let n of this.L)if(Object.assign(n,{gone:0,jt:0,tr:[],ox:0,oz:0,oy:0,st:1,tm:1+Tr()*5,wait:0}),!n.boss){if(n.home)this.sim.stroll(n,n.home);else{let s=null,r=-1;for(let o=0;o<9;o++){this.sim.stroll(n);let a=Math.min(...t.map(c=>Math.hypot(c[0]-n.x,c[1]-n.z)),400),l=n.x>-615&&n.x<475&&n.z>-545&&n.z<475&&!e.inB(n.x,n.z)?1:.05;a*l>r&&(r=a*l,s=[n.d,n.s,n.dir,n.side,n.off,n.x,n.z,n.h])}[n.d,n.s,n.dir,n.side,n.off,n.x,n.z,n.h]=s}t.push([n.x,n.z]),this.turn(n)}for(let n of this.L)if(n.boss){let s=n.boss;n.x=s.x-Math.cos(s.h)*2*n.k,n.z=s.z+Math.sin(s.h)*2*n.k,n.h=s.h,n.st=s.st}}turn(t){let e=Hx[t.role];if(!e)return;let n=0;for(let r of e)r[0]!==t.st&&(n+=r[3]);let s=Tr()*n;for(let r of e)if(r[0]!==t.st&&(s-=r[3],s<=0)){t.st=r[0],t.tm=r[1]+Tr()*(r[2]-r[1]);break}t.sp=t.role==="mum"?.95:Vx[t.st],t.st===4&&(t.fresh=1)}swap(t,e){Object.assign(e,{role:"lead",d:t.d,dir:-t.dir,side:t.side,off:t.off,boss:null,st:2,sp:5.4,tm:6+Tr()*8,tr:[]}),e.s=Math.max(0,Math.min(t.d.len,t.s)),t.role="tail",t.boss=e,t.k=1,t.tr=[];for(let n of this.L)n!==t&&n.boss===t&&(n.boss=e,n.k=2)}step(t){let e=this.sim,n=(s,r,o,a)=>{let l=r-s.x,c=o-s.z,h=Math.hypot(l,c);if(h>26)return s.x=r,s.z=o,0;if(h<.25)return 0;let f=Math.min(a,h*2.4),u=Ox(Math.atan2(-c,l)-s.h);return s.h+=u*(1-Math.exp(-t*7)),s.x+=l/h*f*t,s.z+=c/h*f*t,f};for(let s of this.L){if(s.gone&&(s.jt+=t,!s.boss&&!(s.role==="lead"||s.role==="mum")))continue;let r=s.x,o=s.z;s.tm-=t;let a=s.st;if(s.boss){let u=s.boss,p=u.tr;if(s.role==="pup"&&u.st===0)s.a=(s.a||s.k*3.14)+t*(s.k===1?1.5:1.42),n(s,u.x+Math.cos(s.a)*2.7,u.z+Math.sin(s.a)*2.1,4.4),a=2;else{let b=p[Math.max(0,p.length-1-Math.round((s.role==="pup"?1.7+s.k*1.25:2.4+s.k*2.7)/.5))]||[u.x,u.z],m=s.role==="pup"?Math.sin(e.time*1.7+s.k*2)*.5:Math.sin(e.time*2.3+s.k)*.35,g=n(s,b[0]+Math.sin(u.h)*m,b[1]+Math.cos(u.h)*m,s.role==="pup"?4.6:6.4);a=g<.25?s.role==="pup"?3:u.st===2?1:3:g>2.6?2:1}s.st=a,s.vis=Math.hypot(s.x-r,s.z-o)/Math.max(t,.001)}else{if(s.tm<0){let b=s.role==="lead"&&!s.gone&&Tr()<.55&&this.L.find(m=>m.boss===s&&!m.gone&&Math.hypot(m.x-s.x,m.z-s.z)<9);b?this.swap(s,b):this.turn(s),a=s.st}a===1||a===2?(e.stepWalk(s,t),(s.x<-628||s.x>488||s.z<-558||s.z>488)&&!s.wait&&(s.dir*=-1,s.wait=3),s.wait=Math.max(0,(s.wait||0)-t)):a===5&&(s.h+=t*6.4),s.vis=Math.hypot(s.x-r,s.z-o)/Math.max(t,.001);let u=s.tr,p=u[u.length-1];(!p||Math.hypot(p[0]-s.x,p[1]-s.z)>.5)&&(u.push([s.x,s.z]),u.length>40&&u.shift())}let l=s.st===2,c=1-Math.exp(-t*7),h=a===5?1:Math.min(1,s.vis/(l?2:.7));s.am+=((l?1+h:h)-s.am)*c,s.ph+=t*(a===5?13:l?6+s.vis*1.5:1.5+s.vis*5.4*(s.sc<.8?1.5:1))*(h>.1?1:0),s.bk=Math.max(0,s.bk-t);let f=a===4?1.24:a===3?.86+Math.sin(e.time*1.4+s.i)*.22:a===0?.42:s.bk>0?-.5*Math.abs(Math.sin(s.bk*11)):l?-.05:.08*Math.sin(e.time*.9+s.i*2);s.hd+=(f-s.hd)*(1-Math.exp(-t*(s.bk>0?20:5))),s.ly+=((a===0?1:0)-s.ly)*(1-Math.exp(-t*3.4)),e.dodge(s,t)}}sync(t,e){let n=this.po.array;for(let s of this.L){let r=s.gone?Math.min(1,s.jt*2.2):0,o=t*s.sc*(1-r*.7),a=s.x+s.ox,l=s.z+s.oz;Fe(this.m,s.i,a,r>=1?-99:e+s.oy+Math.sin(r*Math.PI)*3.4,l,s.h+r*9,o);let c=s.i*4;if(n[c]=s.ph,n[c+1]=s.am,n[c+2]=s.hd,n[c+3]=s.ly,s.food!==void 0)if(s.st===4&&!s.gone){let h=.72*o;(s.fresh||!s.fx)&&(s.fresh=0,s.fx=1),Fe(this.fm,s.food,a+Math.cos(s.h)*h,e,l-Math.sin(s.h)*h,s.h,o*.72),s.fs=0}else s.fs||(s.fs=1,Fe(this.fm,s.food,0,-99,0,0,.001))}this.m.instanceMatrix.needsUpdate=this.po.needsUpdate=this.fm.instanceMatrix.needsUpdate=!0}show(t){this.m.visible=this.fm.visible=t}},Bu=(i,t)=>new mo(i,t,kx,0);var ka=[-640,-570,500,500],Xx="\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF",Fn=i=>String(i).replace(/\d/g,t=>Xx[t]),Zn=i=>i[Math.random()*i.length|0],he=Math.random,qx=[[[-155,-570],"\u09AA\u09B2\u09CD\u09B2\u09AC\u09C0","Pallabi"],[[205,500],"\u09AB\u09BE\u09B0\u09CD\u09AE\u0997\u09C7\u099F","Farmgate"],[[-640,290],"\u0997\u09BE\u09AC\u09A4\u09B2\u09C0","Gabtoli"],[[500,55],"\u0995\u099A\u09C1\u0995\u09CD\u09B7\u09C7\u09A4","Kachukhet"]],Fa=class{constructor(t,e,n,s){this.scene=t,this.gd=[],this.T=e,this.lite=s;let r=e.edges,o=this.DE=[],a=this.out={};r.forEach((R,k)=>{let B=z=>{let Y=z?R.P.slice().reverse():R.P,q=[0];for(let ht=1;ht<Y.length;ht++)q.push(q[ht-1]+Math.hypot(Y[ht][0]-Y[ht-1][0],Y[ht][1]-Y[ht-1][1]));let J={i:o.length,e:R,u:k,a:z?R.b:R.a,b:z?R.a:R.b,P:Y,L:q,len:q[q.length-1],ty:R.ty,w:R.w,ow:R.ow,n:R.n,jn:R.jn,big:R.big,v:[]};o.push(J),(a[J.a]=a[J.a]||[]).push(J)};B(!1),R.ow||B(!0)});let l=R=>Math.min(R[0]-ka[0],ka[2]-R[0],R[1]-ka[1],ka[3]-R[1])<1;this.ent=o.filter(R=>l(R.P[0])&&R.big&&R.len>6),this.exi=o.filter(R=>l(R.P[R.P.length-1])&&R.big);let c=R=>k=>{let B=k?R.P[R.P.length-1]:R.P[0],z=null,Y=90;for(let q of qx){let J=Math.hypot(q[0][0]-B[0],q[0][1]-B[1]);J<Y&&R.ty===0&&(Y=J,z=q)}return z};this.arm=(R,k)=>c(R)(k),this.entMain=this.ent.filter(R=>R.ty===0),this.exiMain=this.exi.filter(R=>R.ty===0);let h=[-4,-16];for(let R of o)if(!R.jn&&(a[R.b]||[]).some(k=>k.jn)){let k=R.P[0],B=Math.atan2(k[1]-h[1],k[0]-h[0]);R.sig=R.ty===0?Math.round((B+Math.PI)/(Math.PI/2))%4:-1}let f=s?{bus:9,car:24,micro:5,cng:17,rick:34,auto:12,truck:3,moto:14,amb:1}:{bus:16,car:42,micro:8,cng:30,rick:46,auto:14,truck:4,moto:22,amb:2};this.V=[],this.meshes={},this.S=1.14;let u=document.createElement("canvas");u.width=2048,u.height=1824,this.pc=u;let p=u.getContext("2d"),b=0,m={car:["#f4f2ea","#d9dadb","#c3392f","#51606e","#f4f2ea","#8c97a1","#2e3b57","#e9e4d2"],micro:["#f4f2ea","#cfd4d6","#e9e4d2"],cng:["#3f9f5a","#4bab62","#379052"],rick:["#e25d8a","#3f7fae","#e5b92f","#3f9f7f","#d8574e","#8a5fb0","#e07a2e"],auto:["#3f7fae","#d8574e","#e5b92f","#3f9f7f"],bus:["#c4504a","#3f7fae","#4f9a6b","#e0a43f","#7f6fae","#d9d4c4"],truck:["#e0a43f","#c4504a","#3f7fae"],moto:["#2e3b57","#c4362f","#26202a","#3f7fae"],amb:["#fbfaf5"]};for(let R in f){let k=f[R],B=this.meshes[R]=en(Tn[R]().build(1),k,t,{defs:{INST:1,CLIPR:1},dyn:1});za(B,fo[R](),330,1e9);for(let z=0;z<k;z++){let Y=Zn(m[R]),q=new jt(Y);B.geometry.attributes.iCol.setXYZ(z,q.r,q.g,q.b);let J={kind:"v",k:R,m:B,i:z,col:Y,id:this.V.length,vmax:vi[R][3]/3.6*(.86+he()*.24),v:0,trip:0,x:0,z:0,h:0,L:vi[R][4]*1.12,scale:vi[R][6]*this.S};J.pax=R==="bus"?14+(he()*34|0):R==="rick"?2:R==="amb"?3:R==="truck"?2:1+(he()*vi[R][5]|0),J.pi=b++,this.plate(p,J),this.spawn(J,!0),this.V.push(J)}}this.plates(t,u);let g=this.np=s?140:300;this.P=[];let d=["person","person","woman","student"],v={person:0,woman:0,student:0},x=[];for(let R=0;R<g;R++){let k=R%9===8?"student":R%2?"woman":"person";x.push(k),v[k]++}this.pm={};let y={person:["#6f8fb8","#c96f4a","#e8e2d2","#87a95f","#4d5f86","#b7604f","#d9b14a","#f4f0e6","#74747f"],woman:["#d8607e","#7b4c98","#2f8a7c","#e07a2e","#3a3646","#c5283d","#4f7fae","#d9a441","#95b36a"],student:["#c4362f","#3f7fae","#e5b92f","#8a5fb0"]};for(let R in v)this.pm[R]=en(Tn[R]().build(1),v[R],t,{defs:{INST:1,SWING:1,CLIPR:1},dyn:1}),za(this.pm[R],fo[R](),190,900);let _={person:0,woman:0,student:0},M=this.walk=o.filter(R=>R.big&&!R.jn&&R.len>14&&R.ty!==1),T=M.map(R=>R.len*(R.ty===0?5:R.ty===2?3:R.n>=0?1.2:.6)),F=0;this.wc=T.map(R=>F+=R),this.ws=F;let w=[["\u099A\u09BE \u0996\u09C7\u09A4\u09C7 \u09AF\u09BE\u099A\u09CD\u099B\u09C7\u09A8","off for a cup of tea"],["\u0985\u09AB\u09BF\u09B8\u09C7\u09B0 \u09AA\u09A5\u09C7","on the way to the office"],["\u09AC\u09BE\u099C\u09BE\u09B0 \u0995\u09B0\u09C7 \u09AB\u09BF\u09B0\u099B\u09C7\u09A8","coming home from the bazaar"],["\u09AE\u09C7\u099F\u09CD\u09B0\u09CB \u09A7\u09B0\u09AC\u09C7\u09A8","catching the metro"],["\u09AB\u09C1\u099A\u0995\u09BE\u09B0 \u0996\u09CB\u0981\u099C\u09C7","looking for fuchka"],["\u09AC\u09A8\u09CD\u09A7\u09C1\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE","waiting for a friend"],["\u0996\u09C7\u09B2\u09BE \u09A6\u09C7\u0996\u09A4\u09C7 \u09AF\u09BE\u099A\u09CD\u099B\u09C7\u09A8","going to the match"],["\u09B6\u09BE\u09A1\u09BC\u09BF \u09A6\u09C7\u0996\u09A4\u09C7 \u098F\u09B8\u09C7\u099B\u09C7\u09A8","here to look at saris"],["\u09AB\u09CB\u09A8\u09C7 \u0995\u09A5\u09BE \u09AC\u09B2\u099B\u09C7\u09A8","on the phone"],["\u09AB\u09BE\u09B0\u09CD\u09A8\u09BF\u099A\u09BE\u09B0\u09C7\u09B0 \u09A6\u09BE\u09AE \u0995\u09B0\u099B\u09C7\u09A8","bargaining over a sofa"]];x.forEach((R,k)=>{let B=this.pm[R],z=_[R]++,Y=new jt(Zn(y[R]));B.geometry.attributes.iCol.setXYZ(z,Y.r,Y.g,Y.b);let q={kind:"p",k:R,m:B,i:z,sp:.85+he()*.55,scale:R==="student"?1.25:1.3,act:R==="student"?["\u09B8\u09CD\u0995\u09C1\u09B2 \u09A5\u09C7\u0995\u09C7 \u09AB\u09BF\u09B0\u099B\u09C7","walking home from school"]:Zn(w),id:k,trip:0};if(k%5===0){let J=Zn(e.stalls),ht=1.35+he()*.5,bt=(he()-.5)*1.8;q.still=1,q.x=J.x+Math.cos(J.h)*ht+Math.sin(J.h)*bt,q.z=J.z-Math.sin(J.h)*ht+Math.cos(J.h)*bt,q.h=J.h+Math.PI,q.act=[J.n[0]+", \u09A6\u09B0\u09A6\u09BE\u09AE \u099A\u09B2\u099B\u09C7","bargaining at the "+J.n[1].toLowerCase()]}else if(k%11===0){let J=e.st,ht=(he()-.5)*124,bt=(he()<.5?1:-1)*(5.6+he()*3.6);q.still=2,q.y=12.9,q.scale=1.02;{let ut=Math.abs(ht);ut>3.5&&ut<18&&(bt=Math.sign(bt)*(5.6+he()*.9))}q.x=J.cx+ht*Math.cos(J.r)+bt*Math.sin(J.r),q.z=J.cz-ht*Math.sin(J.r)+bt*Math.cos(J.r),q.h=J.r+(bt>0?1.57:-1.57),q.act=["\u099F\u09CD\u09B0\u09C7\u09A8\u09C7\u09B0 \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE\u09AF\u09BC","waiting for the train"]}else this.stroll(q);this.P.push(q)}),this.time=0,this.me=null,this.dogP=Bu(t,this),this.dogs=this.dogP.L,this.dm=this.dogP.m,this.startGame=()=>{this.royal?this.royal.scatter():this.royal=new mo(t,this,Oa,1),this.gd=this.royal.L,this.royal.show(!0)},this.endGame=()=>{this.gd=[],this.royal&&this.royal.show(!1)};let A=n.metro,U=[0];for(let R=1;R<A.length;R++)U.push(U[R-1]+Math.hypot(A[R][0]-A[R-1][0],A[R][1]-A[R-1][1]));this.ml=U[U.length-1],this.mP=A,this.mL=U;let H=0;{let R=e.st,k=1e9;for(let B=0;B<this.ml;B+=1){let z=this.rail(B,0),Y=Math.hypot(z[0]-R.cx,z[1]-R.cz);Y<k&&(k=Y,H=B)}}this.stop=H,this.cm=en(Tn.coach().build(1),12,t,{defs:{INST:1,CLIPR:1},dyn:1,cast:!1}),this.nm=en(Tn.nose().build(1),4,t,{defs:{INST:1,CLIPR:1},dyn:1}),this.trains=[0,1].map(R=>({kind:"t",i:R,dir:R?-1:1,s:0,v:0,trip:0,t:R?34:4,st:"wait",pax:600+(he()*900|0),id:R})),this.trains.forEach(R=>{R.s=R.dir>0?-70:this.ml+70}),this.sky(t),this.glow(t,e),this.fuel=this.V.length}plate(t,e){let n=e.pi%10*204,s=(e.pi/10|0)*96,r=vi[e.k],o=()=>10+(he()*89|0),a=()=>1e3+(he()*8999|0),l,c,h="#fdfcf6",f="#1c1a26";if(r[2]){let u=Zn(r[2]),p=e.k==="bus"||e.k==="cng"||e.k==="truck";l="\u09A2\u09BE\u0995\u09BE \u09AE\u09C7\u099F\u09CD\u09B0\u09CB-"+u,c=Fn(o())+"-"+Fn(a()),p&&(h="#17734c",f="#fffef4")}else l=e.k==="rick"?"\u09B0\u09BF\u0995\u09B6\u09BE \xB7 \u09A2\u09BE\u0995\u09BE":"\u0985\u099F\u09CB \xB7 \u09AE\u09BF\u09B0\u09AA\u09C1\u09B0",c=Fn(1e4+(he()*89999|0)),h="#f2c54b",f="#7d2027";e.plate=[l,c,h,f],t.fillStyle=h,t.fillRect(n,s,202,94),t.strokeStyle=f,t.lineWidth=3,t.strokeRect(n+5,s+5,192,84),t.fillStyle=f,t.textAlign="center",t.textBaseline="middle",t.font='700 29px "Hind Siliguri",sans-serif',t.fillText(l,n+101,s+30,184),t.font='700 42px "Hind Siliguri",sans-serif',t.fillText(c,n+101,s+66,184)}plates(t,e){let n=this.V.length*2,s=new qn(.96,.455),r=new Float32Array(n*4);this.V.forEach((c,h)=>{let f=c.pi%10*204/2048,u=1-((c.pi/10|0)*96+94)/1824;for(let p of[0,1])r.set([f,u,202/2048,94/1824],(h*2+p)*4)}),s.setAttribute("iU",new En(r,4));let o=new Di(e);o.anisotropy=4;let a=new ke({uniforms:{t:{value:o},uN:ve.uN,uRect:ve.uRect},vertexShader:"attribute vec4 iU;varying vec2 v;varying vec3 w;void main(){v=iU.xy+uv*iU.zw;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"uniform sampler2D t;uniform float uN;uniform vec4 uRect;varying vec2 v;varying vec3 w;void main(){if(w.x<uRect.x||w.x>uRect.z||w.z<uRect.y||w.z>uRect.w)discard;vec3 c=texture2D(t,v).rgb;gl_FragColor=vec4(c*mix(1.,.72,uN),.93);}"});this.plm=new xi(s,a,n),this.plm.frustumCulled=!1,this.plm.instanceMatrix.setUsage(Yn),t.add(this.plm);let l={car:[2.12,.5],micro:[2.33,.5],cng:[1.35,.42],rick:[1.27,.62],auto:[1.33,.5],bus:[4.88,.62],truck:[3.42,.8],moto:[.95,.5],amb:[2.5,.55]};this.V.forEach(c=>{c.po=l[c.k]})}glow(t,e){let n=(s,r,o,a)=>{let l=new qn(1,1);l.rotateX(-Math.PI/2);let c=o?du:Ni,h=new ke({uniforms:{c:{value:new jt(r)},a:{value:1},uRect:ve.uRect,uG:ve.uGrow},vertexShader:"varying vec2 v;varying vec3 w;void main(){v=uv*2.-1.;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"uniform vec3 c;uniform float a;uniform vec4 uRect;varying vec2 v;varying vec3 w;void main(){if(w.x<uRect.x||w.x>uRect.z||w.z<uRect.y||w.z>uRect.w)discard;float d=1.-smoothstep("+(o?"0.,1.":".55,1.")+",length(v));gl_FragColor=vec4(c,d*a);}",...c,depthTest:!0}),f=new xi(l,h,s);return f.frustumCulled=!1,f.renderOrder=a,t.add(f),f};this.nV=this.V.length,this.sh=n(this.nV+this.P.length+9+30+this.air.length,"#4b4668",0,5),this.sh.material.uniforms.a.value=.34,this.sh.instanceMatrix.setUsage(Yn),this.head=n(this.nV,"#ffdf9a",1,6),this.head.instanceMatrix.setUsage(Yn),this.pool=n(e.lamps.length,"#ffc76b",1,6);{let s=e.walls.filter(r=>r.main||r.q);this.spill=n(s.length,"#ffb861",1,6),s.forEach((r,o)=>this.mat(this.spill,o,r.mx+r.nx*2.4,r.mz+r.nz*2.4,Math.atan2(-r.tz,r.tx),r.l*1.35,9,.23))}e.lamps.forEach((s,r)=>Fe(this.pool,r,s[0]+Math.cos(s[2])*1.8,.22,s[1]-Math.sin(s[2])*1.8,0,17))}rail(t,e){let n=this.mP,s=this.mL,r=0;for(;r<s.length-2&&t>s[r+1];)r++;let o=(t-s[r])/(s[r+1]-s[r]),a=(n[r+1][0]-n[r][0])/(s[r+1]-s[r]),l=(n[r+1][1]-n[r][1])/(s[r+1]-s[r]);return[n[r][0]+(n[r+1][0]-n[r][0])*o+l*e,n[r][1]+(n[r+1][1]-n[r][1])*o-a*e,Math.atan2(-l,a)]}coach(t,e){let n=this.rail(t-7,e),s=this.rail(t+7,e);return[(n[0]+s[0])/2,(n[1]+s[1])/2,Math.atan2(-(s[1]-n[1]),s[0]-n[0])]}eta(t){let e=this.trains[t>0?0:1];if(e.st==="dwell")return 0;let n=Math.abs(this.stop-(e.dir>0?-70:this.ml+70))/14.5+6;return e.st==="wait"?e.t+n:e.done?(e.dir>0?this.ml-e.s:e.s)/17+28+n:Math.abs(this.stop-e.s)/14.5+4}stroll(t,e){let n;if(e){n=null;let r=1e9;for(let o of this.walk){let a=o.P[o.P.length>>1],l=Math.hypot(a[0]-e[0],a[1]-e[1]);l<r&&(r=l,n=o)}}else{let r=he()*this.ws,o=0;for(;this.wc[o]<r;)o++;n=this.walk[o]}t.d=n,t.s=he()*n.len,t.dir=he()<.5?1:-1,t.side=n.ow||he()<.5?1:-1,t.off=n.w/2+(n.ty===0?.35+he()*.85:n.ty===2?.8+he()*1.4:-.3-he()*.5);let s=this.at(n,t.s,t.off*t.side);t.x=s[0],t.z=s[1],t.h=s[2],t.tm=3+he()*20,t.go=1}at(t,e,n){let s=t.L,r=t.P,o=0;for(;o<s.length-2&&e>s[o+1];)o++;let a=s[o+1]-s[o]||1,l=(e-s[o])/a,c=(r[o+1][0]-r[o][0])/a,h=(r[o+1][1]-r[o][1])/a;return[r[o][0]+(r[o+1][0]-r[o][0])*l+h*n,r[o][1]+(r[o+1][1]-r[o][1])*l-c*n,Math.atan2(-h,c)]}route(t,e,n,s){let r=new Map,o=new Map,a=[[0,t]];r.set(t,0);let l=f=>f.len/[9,7,7,5,3.6,3,3][f.ty]*(1+f.i*37%10*.02);for(;a.length;){let f=0;for(let b=1;b<a.length;b++)a[b][0]<a[f][0]&&(f=b);let[u,p]=a.splice(f,1)[0];if(p===e)break;if(!(u>r.get(p)))for(let b of this.out[p.b]||[]){if(b.u===p.u&&this.out[p.b].length>1||b.ty>n)continue;let m=u+l(b);m<(r.get(b)??1e9)&&(r.set(b,m),o.set(b,p),a.push([m,b]))}}if(!r.has(e))return null;let c=[e],h=e;for(;h!==t;)h=o.get(h),c.push(h);return c.reverse()}spawn(t,e){let n=t.k==="bus"||t.k==="truck",s=n||t.k==="micro"||t.k==="amb"||t.k==="car"&&t.i%3||t.k==="moto"&&t.i%2||t.k==="cng"&&t.i%2,r=n?3:5,o=null;for(let l=0;l<14&&!o;l++)if(s){let c=Zn(this.entMain.length?this.entMain:this.ent),h=Zn(this.exiMain);if(Math.hypot(c.P[0][0]-h.P[h.P.length-1][0],c.P[0][1]-h.P[h.P.length-1][1])<60)continue;o=this.route(c,h,r),o&&(t.from=this.arm(c,0),t.to=this.arm(h,1),t.thru=1)}else{let c=this.pool0=this.pool0||this.DE.filter(u=>u.big&&!u.jn&&u.ty!==6&&u.ty!==1),h=t.d&&!e?t.d:Zn(c),f=Zn(c);if(h===f)continue;o=this.route(h,f,r),o&&o.length<3&&(o=null),o&&(t.from=t.to=null,t.thru=0,t.dst=f.n)}if(o||(o=[Zn(this.entMain)],t.thru=1),t.r=o,t.ri=0,t.d=o[0],t.lane=n||t.k==="rick"?0:he(),e){let l=0;for(let h of o)l+=h.len;let c=he()*l*.9;for(;t.ri<o.length-1&&c>t.d.len;)c-=t.d.len,t.d=o[++t.ri];t.s=Math.min(c,t.d.len-.1)}else t.thru&&(t.s=0);let a=this.at(t.d,t.s,this.lo(t,t.d));(e||t.thru)&&(t.x=a[0],t.z=a[1],t.h=a[2]),t.v=t.vmax*.5}lo(t,e){let n=e.w;if(e.ow){let s=Math.max(1,Math.floor(n/3)),r=Math.min(s-1,Math.floor(t.lane*s));return s===1?0:n/2-n*(r+.5)/s}return n>8?n/2-(t.lane<.55?1.7:Math.min(4.6,n/2-1.6)):n*.24}green(t){return t<0||Math.floor(this.time/17)%2===t%2}step(t){this.time+=t;let e=this.V;for(let r of this.DE)r.v.length&&(r.v.length=0);for(let r of e)r.own||r.d.v.push(r);let n=this.me;for(let r of e){if(r.own)continue;let o=r.d,a=60,l=this.lo(r,o);for(let y of o.v)if(y!==r&&y.s>r.s-.01&&(y.s>r.s||y.id<r.id)&&Math.abs(this.lo(y,o)-l)<1.7){let _=y.s-r.s-(y.L+r.L)/2;_<a&&(a=_)}let c=r.r[r.ri+1],h=o.len-r.s;if(c&&h<34){let y=this.lo(r,c);for(let _ of c.v)if(_!==r&&_.s<30&&Math.abs(this.lo(_,c)-y)<1.9){let M=h+_.s-(_.L+r.L)/2;M<a&&M>-2&&(a=M)}}let f=!1;if(r.ghost>0&&(r.ghost-=t,a=14),c&&c.jn&&!o.jn&&o.sig!==void 0&&!this.green(o.sig)){f=h<90;let y=h-9-r.L/2;y>-3&&y<a&&(a=y)}if(n&&n.o!==r){let y=n.x-r.x,_=n.z-r.z,M=Math.cos(r.h),T=Math.sin(r.h),F=y*M-_*T,w=Math.abs(y*T+_*M);F>0&&F<22&&w<1+n.r&&(a=Math.min(a,F-(r.L+n.L)/2-.4))}let u=r.vmax*[1,.8,.8,.7,.52,.4,.4][o.ty];if(o.jn&&(u=Math.min(u,6)),c&&h<12){let y=o.P,_=c.P,M=Math.atan2(y[y.length-1][1]-y[y.length-2][1],y[y.length-1][0]-y[y.length-2][0]),T=Math.atan2(_[1][1]-_[0][1],_[1][0]-_[0][0]),F=Math.abs(M-T);F>Math.PI&&(F=2*Math.PI-F),F>.5&&(u=Math.min(u,3.4))}u=Math.min(u,Math.max(0,(a-1.1)*.85)),r.v+=Math.max(-7*t,Math.min(2.4*t,u-r.v)),r.v<.02&&(r.v=0),r.v===0?(r.wait=(r.wait||0)+t,r.wait>(o.big&&h<120&&o.sig!==void 0?40:14)&&!f&&(r.ghost=3.5,r.wait=0)):r.wait=0;let p=r.v*t;for(r.s+=p,r.trip+=p;r.s>=r.d.len;)if(r.ri<r.r.length-1)r.s-=r.d.len,r.d=r.r[++r.ri];else{r.thru&&(r.gone=1),r.s=Math.min(r.s,r.d.len);let y=r.d;this.spawn(r,!1),r.thru||(r.d=r.r[0],r.s=r.d===y?r.d.len:0,r.d===y&&r.r.length>1&&(r.ri=1,r.d=r.r[1],r.s=0));break}let b=this.at(r.d,r.s,this.lo(r,r.d));r.gone&&(r.x=b[0],r.z=b[1],r.h=b[2],r.gone=0,r.left=this.time);let m=1-Math.exp(-t*5.5),g=r.x,d=r.z;r.x+=(b[0]-r.x)*m,r.z+=(b[1]-r.z)*m;let v=r.x-g,x=r.z-d;if(Math.hypot(v,x)>.004){let _=(r.v>.6?Math.atan2(-x,v):b[2])-r.h;_=Math.atan2(Math.sin(_),Math.cos(_)),r.h+=_*(1-Math.exp(-t*6))}}for(let r of this.P)!r.y&&(n||r.ox||r.oz)&&this.dodge(r,t),!r.still&&(r.tm-=t,r.tm<0&&(r.go=r.go&&he()<.3?0:1,r.tm=r.go?6+he()*24:2+he()*5),r.go&&this.stepWalk(r,t));this.gd.length?this.royal.step(t):this.dogP.step(t),this.fly(t);let s=this.trains;for(let r of s){if(r.t-=t,r.st==="wait")r.t<=0&&(r.st="run",r.s=r.dir>0?-118/2-12:this.ml+118/2+12,r.v=15,r.done=0,r.pax=600+(he()*1200|0),r.trip=0);else if(r.st==="run"){let l=(this.stop-r.s)*r.dir,c=17;!r.done&&l>-1&&(c=Math.min(17,Math.sqrt(Math.max(0,2*.95*l)))),r.v+=Math.max(-1.3*t,Math.min(1*t,c-r.v)),!r.done&&l<.35&&(r.v=0,r.st="dwell",r.t=13,r.done=1),r.s+=r.v*t*r.dir,r.trip+=r.v*t,(r.dir>0&&r.s>this.ml+118/2+8||r.dir<0&&r.s<-118/2-8)&&(r.st="wait",r.t=r.ride?.5:22+he()*8)}else r.t<=0&&(r.st="run");let a=this.rail(Math.max(0,Math.min(this.ml,r.s)),0);r.x=a[0],r.z=a[1],r.y=Ns+1.6,r.h=a[2]+(r.dir<0?Math.PI:0)}}stepWalk(t,e){let n=t.d;if(t.s+=t.sp*e*t.dir,t.trip+=t.sp*e,t.s>n.len||t.s<0){let f=t.dir>0?n.b:n.a,u=this.DE.filter(b=>(b.a===f||b.b===f)&&b!==n&&b.u!==n.u&&b.big&&!b.jn&&b.ty!==1&&b.ty!==0==(n.ty!==0)),p=t.home&&Math.hypot(t.x-t.home[0],t.z-t.home[1])>90;if(u.length&&he()<.8&&!p){let b=Zn(u);t.d=b,t.dir=b.a===f?1:-1,t.s=t.dir>0?0:b.len,t.side=b.ow?1:t.side,t.off=b.w/2+(b.ty===0?.9+he()*2.2:b.ty===2?1+he():-.3-he()*.5)}else t.dir*=-1,t.s=Math.max(0,Math.min(n.len,t.s))}let s=this.at(t.d,Math.max(0,Math.min(t.d.len,t.s)),t.off*t.side),r=1-Math.exp(-e*3),o=s[0]-t.x,a=s[1]-t.z,l=Math.min(1,2.6*t.sp*e/(Math.hypot(o,a)*r+1e-6));t.x+=o*r*l,t.z+=a*r*l;let h=s[2]+(t.dir<0?Math.PI:0)-t.h;h=Math.atan2(Math.sin(h),Math.cos(h)),t.h+=h*(1-Math.exp(-e*5))}sync(t,e=0){let s=0;for(let l of this.V){Fe(l.m,l.i,l.x,.16,l.z,l.h,l.scale);let c=Math.cos(l.h),h=Math.sin(l.h),f=l.po,u=l.scale;Fe(this.plm,l.id*2,l.x+c*(f[0]+.03)*u,.16+f[1]*u,l.z-h*(f[0]+.03)*u,l.h+Math.PI/2,1),Fe(this.plm,l.id*2+1,l.x-c*(f[0]+.03)*u,.16+f[1]*u,l.z+h*(f[0]+.03)*u,l.h-Math.PI/2,1);let p=l.k==="bus"||l.k==="truck"?3.3:l.k==="moto"?1:2.2;this.mat(this.sh,s++,l.x,l.z,l.h,l.L*1.14,p),t>.02&&this.mat(this.head,l.id,l.x+c*(l.L*.5+3.6),l.z-h*(l.L*.5+3.6),l.h,l.k==="rick"?.01:9,4.2,.2)}for(let l of this.P){let c=l.ox||0,h=l.oz||0;Fe(l.m,l.i,l.x+c,(l.y||.16)+(l.oy||0),l.z+h,l.h,l.scale),l.m.geometry.attributes.iMv.array[l.i]=l.still||!l.go?0:1,l.y?this.mat(this.sh,s++,0,0,0,.001,.001):this.mat(this.sh,s++,l.x+c,l.z+h,0,.95,.95)}{let l=this.gd.length?this.royal:this.dogP,c=this.dogK||2;if(l.sync(c,.16),l.m.visible)for(let h of l.L)h.gone||this.mat(this.sh,s++,h.x+h.ox,h.z+h.oz,h.h,c*h.sc*.98,c*h.sc*.5)}let r=0,o=0,a=this.hide||[-1,-1];for(let l of this.trains){let c=l.st!=="wait",h=l.dir>0?2.1:-2.1;for(let f=0;f<6;f++){let u=l.s+(f-2.5)*19.8,p=f===0||f===5,b=f===0?-1:1;if(c&&r!==a[0]){let m=this.coach(u,h);Fe(this.cm,r,m[0],Ns,m[1],m[2],1)}else Fe(this.cm,r,0,-99,0,0,.001);if(p){if(c&&o!==a[1]){let m=this.coach(u,h);Fe(this.nm,o,m[0]+Math.cos(m[2])*b*10.2,Ns,m[1]-Math.sin(m[2])*b*10.2,m[2]+(b<0?Math.PI:0),1)}else Fe(this.nm,o,0,-99,0,0,.001);o++}r++}}for(let l of this.air){let c=l.g;if(c.visible=l.st==="fly",c.visible){c.position.set(l.x,l.y,l.z),c.rotation.set(0,0,0),c.rotateY(l.h),c.rotateZ(l.pit),c.rotateX(l.bank),c.scale.setScalar(l.sc);for(let h of l.rot)h.rotateY(l.spin);for(let h of l.rot2)h.rotateZ(l.spin);this.mat(this.sh,s++,l.x+l.y*.2,l.z-l.y*.2,l.h,l.ty==="heli"?12:44,l.ty==="heli"?7:30)}else this.mat(this.sh,s++,0,0,0,.001,.001)}this.sh.count=s;for(let l in this.meshes)this.meshes[l].instanceMatrix.needsUpdate=!0;for(let l in this.pm)this.pm[l].instanceMatrix.needsUpdate=!0,this.pm[l].geometry.attributes.iMv.needsUpdate=!0;this.cm.instanceMatrix.needsUpdate=this.nm.instanceMatrix.needsUpdate=this.plm.instanceMatrix.needsUpdate=this.sh.instanceMatrix.needsUpdate=!0,this.head.visible=this.pool.visible=this.spill.visible=t>.02,this.spill.material.uniforms.a.value=t*.5,this.head.material.uniforms.a.value=t*.5,this.pool.material.uniforms.a.value=t*(.34+e*.4),t>.02&&(this.head.instanceMatrix.needsUpdate=!0),this.sh.material.uniforms.a.value=.34*(1-t*.5)}mat(t,e,n,s,r,o,a,l=.19){let c=t.instanceMatrix.array,h=e*16,f=Math.cos(r),u=Math.sin(r);c[h]=f*o,c[h+1]=0,c[h+2]=-u*o,c[h+3]=0,c[h+4]=0,c[h+5]=1,c[h+6]=0,c[h+7]=0,c[h+8]=u*a,c[h+9]=0,c[h+10]=f*a,c[h+11]=0,c[h+12]=n,c[h+13]=l,c[h+14]=s,c[h+15]=1}dodge(t,e){let n=this.me;t.ox=t.ox||0,t.oz=t.oz||0,t.oy=t.oy||0;let s=0;if(n&&!n.foot&&Math.abs(n.v)>.6){let r=t.x+t.ox-n.x,o=t.z+t.oz-n.z,a=Math.cos(n.h),l=Math.sin(n.h),c=(r*a-o*l)*Math.sign(n.v),h=r*l+o*a,f=n.r+.9;if(c>-n.L*.6&&c<n.L*.6+2+Math.abs(n.v)*.45&&Math.abs(h)<f){let u=(h<0?-1:1)*(3+Math.abs(n.v)*.75)*e;t.ox+=l*u,t.oz+=a*u,t.hop=Math.min(1,(t.hop||0)+e*5),s=1}}if(!s){let r=Math.exp(-e*.9);t.ox*=r,t.oz*=r,Math.abs(t.ox)+Math.abs(t.oz)<.02&&(t.ox=t.oz=0),t.hop=Math.max(0,(t.hop||0)-e*3)}t.oy=t.hop>.01?Math.abs(Math.sin(this.time*11+(t.id||0)))*.5*t.hop:0}attach(t){let e=null,n=1e9,s=Math.cos(t.h),r=-Math.sin(t.h);for(let a of this.DE)if(!(a.jn||a.ty===6||a.ty===1))for(let l=0;l<a.P.length-1;l++){let[c,h]=a.P[l],[f,u]=a.P[l+1],p=f-c,b=u-h,m=Math.hypot(p,b)||1,g=Math.max(0,Math.min(1,((t.x-c)*p+(t.z-h)*b)/m/m)),d=Math.hypot(t.x-c-p*g,t.z-h-b*g)+(1-(p*s+b*r)/m)*5;d<n&&(n=d,e=[a,a.L[l]+m*g])}let o=null;for(let a=0;a<10&&!o;a++){let l=Zn(this.exiMain);o=this.route(e[0],l,5),o&&(t.to=this.arm(l,1))}t.own=0,t.from=null,t.thru=1,t.r=o||[e[0]],t.ri=0,t.d=e[0],t.s=e[1],t.lane=he(),t.v=Math.max(0,Math.min(t.vmax,t.v)),t.wait=0,t.ghost=2}sky(t){let e=[{ty:"heli",reg:"S2-KAK",col:"#ef6a5a",op:["\u0995\u09BE\u0995 \u09B9\u09C7\u09B2\u09BF \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8","Kaak Heli Service"],job:["\u099F\u09CD\u09B0\u09BE\u09AB\u09BF\u0995 \u09A6\u09C7\u0996\u099B\u09C7","watching the traffic"],crew:[["\u09AA\u09BE\u0987\u09B2\u099F","Pilot","\u0995\u09CD\u09AF\u09BE\u09AA\u09CD\u099F\u09C7\u09A8 \u0986\u09B0\u09BF\u09AB \u09B9\u09BE\u09B8\u09A8\u09BE\u09A4","Capt. Arif Hasnat","KH-\u09E7\u09E6\u09E7"],["\u09B8\u09B9-\u09AA\u09BE\u0987\u09B2\u099F","Co-pilot","\u09A8\u09BE\u09AC\u09BF\u09B2\u09BE \u09B0\u09B9\u09BF\u09AE","Nabila Rahim","KH-\u09E7\u09E7\u09EA"]],t:9},{ty:"heli",reg:"S2-CIL",col:"#5b9bc4",op:["\u099A\u09BF\u09B2 \u098F\u09AD\u09BF\u09AF\u09BC\u09C7\u09B6\u09A8","Cheel Aviation"],job:["\u0986\u0995\u09BE\u09B6 \u09A5\u09C7\u0995\u09C7 \u099B\u09AC\u09BF \u09A4\u09C1\u09B2\u099B\u09C7","filming from the air"],crew:[["\u09AA\u09BE\u0987\u09B2\u099F","Pilot","\u0995\u09CD\u09AF\u09BE\u09AA\u09CD\u099F\u09C7\u09A8 \u09A4\u09BE\u09A8\u09BF\u09AF\u09BC\u09BE \u09B8\u09B0\u0995\u09BE\u09B0","Capt. Tania Sarkar","CA-\u09E6\u09ED"],["\u0995\u09CD\u09AF\u09BE\u09AE\u09C7\u09B0\u09BE","Camera","\u09B0\u09BE\u0995\u09BF\u09AC \u09AE\u09CB\u09B2\u09CD\u09B2\u09BE","Rakib Molla","CA-\u09E8\u09E9"]],t:58},{ty:"plane",reg:"S2-DOS",col:"#1c7a5c",op:["\u098F\u09AF\u09BC\u09BE\u09B0 \u09A6\u09B6 \u09A8\u09AE\u09CD\u09AC\u09B0","Air Dosh Number"],job:["\u09AB\u09CD\u09B2\u09BE\u0987\u099F \u09A1\u09BF\u098F\u09A8 \u09E7\u09E6, \u09A8\u09BE\u09AE\u09BE\u09B0 \u09AA\u09A5\u09C7","flight DN 10, on its way down"],crew:[["\u0995\u09CD\u09AF\u09BE\u09AA\u09CD\u099F\u09C7\u09A8","Captain","\u0987\u09AE\u09B0\u09BE\u09A8 \u09B6\u09BF\u0995\u09A6\u09BE\u09B0","Imran Shikder","DN-\u09E6\u09E6\u09E7"],["\u09AB\u09BE\u09B0\u09CD\u09B8\u09CD\u099F \u0985\u09AB\u09BF\u09B8\u09BE\u09B0","First officer","\u09B8\u09BE\u09A6\u09BF\u09AF\u09BC\u09BE \u099C\u09BE\u09B9\u09BE\u09A8","Sadia Jahan","DN-\u09E6\u09E7\u09EE"],["\u0995\u09C7\u09AC\u09BF\u09A8 \u0995\u09CD\u09B0\u09C1","Cabin crew","\u09B0\u09C1\u09AE\u09BF \u09B9\u0995","Rumi Haque","DN-\u09E7\u09E6\u09EB"],["\u0995\u09C7\u09AC\u09BF\u09A8 \u0995\u09CD\u09B0\u09C1","Cabin crew","\u09AA\u09B2\u09BE\u09B6 \u09A6\u09A4\u09CD\u09A4","Palash Datta","DN-\u09E7\u09E7\u09E6"]],t:26}];this.air=e.map((n,s)=>{let r=n.g=new wn,o=Cn({defs:{WIN:1}}),a=(c,h)=>{let f=new xe(Su[c](n.col).build(),o);return f.frustumCulled=!1,h.add(f),f};if(a(n.ty,r),n.rot=[],n.rot2=[],n.ty==="heli"){let c=new wn;c.position.set(.2,3.15,0),a("rotor",c),r.add(c),n.rot.push(c);let h=new wn;h.position.set(-6.4,2.5,.3),a("tail",h),r.add(h),n.rot2.push(h)}let l=n.ty==="heli"?[-3.6,1.93,.27,2.6,.5]:[6.5,2.75,1.97,7.5,1.2];return r.add(Er([1,-1].map(c=>({t:n.ty==="heli"?n.reg:"\u098F\u09AF\u09BC\u09BE\u09B0 \u09A6\u09B6 \u09A8\u09AE\u09CD\u09AC\u09B0",x:l[0],y:l[1],z:l[2]*c,w:l[3],h:l[4],r:c>0?0:Math.PI,bg:n.ty==="heli"?n.col:"#ffffff",fg:n.ty==="heli"?"#ffffff":n.col})).concat(n.ty==="heli"?[]:[1,-1].map(c=>({t:n.reg,x:-12.5,y:2.75,z:1.75*c,w:4.2,h:.8,r:c>0?0:Math.PI,bg:"#ffffff",fg:"#26262e"}))),512,256,80)),r.visible=!1,t.add(r),Object.assign(n,{kind:"a",id:s,st:"wait",sc:n.ty==="heli"?1.7:1.35,spd:n.ty==="heli"?30:74,x:0,y:200,z:0,h:0,pit:0,bank:0,trip:0,spin:0,pax:n.ty==="plane"?132:2})})}launch(t){let e=he()*6.283,n=(l,c,h)=>new W(l,c,h),s=[-60,-30],r;if(t.ty==="plane"){let l=2.36+(he()-.5)*.5,c=(he()-.5)*420,h=[Math.cos(l),Math.sin(l)],f=[-h[1],h[0]],u=(p,b,m=0)=>n(s[0]+h[0]*p+f[0]*(c+m),b,s[1]+h[1]*p+f[1]*(c+m));r=[u(-2300,420),u(-900,330,30),u(300,270,30),u(1300,220),u(2400,170,-60)]}else{let l=[[-4,-16],[-513,3],[120,-330],[-20,210]][he()*4|0],c=84+he()*40,h=58+he()*40;r=[n(s[0]+Math.cos(e)*1250,c+60,s[1]+Math.sin(e)*1250),n(s[0]+Math.cos(e)*620,c+20,s[1]+Math.sin(e)*620)];let f=e+.7;for(let p=0;p<=7;p++){let b=f+p*.785;r.push(n(l[0]+Math.cos(b)*h,c,l[1]+Math.sin(b)*h))}let u=f+7*.785+.5;r.push(n(s[0]+Math.cos(u)*700,c+25,s[1]+Math.sin(u)*700),n(s[0]+Math.cos(u)*1350,c+80,s[1]+Math.sin(u)*1350))}t.path=new eo(r,!1,"centripetal"),t.path.arcLengthDivisions=300,t.len=t.path.getLength(),t.s=0,t.trip=0,t.st="fly",t.v=t.spd,t.bank=t.pit=0;let o=t.path.getPointAt(0),a=t.path.getTangentAt(0);t.x=o.x,t.y=o.y,t.z=o.z,t.h=Math.atan2(-a.z,a.x)}release(t){let e=Math.cos(t.h),n=-Math.sin(t.h),s=[[0,0],[160,6],[700,60],[1700,150]].map(([r,o])=>new W(t.x+e*r,t.y+o,t.z+n*r));t.path=new eo(s,!1,"centripetal"),t.path.arcLengthDivisions=200,t.len=t.path.getLength(),t.s=0,t.own=0,t.st="fly",t.v=t.spd}fly(t){for(let e of this.air){if(e.own)continue;if(e.st==="wait"){e.t-=t,e.t<=0&&this.launch(e);continue}if(e.s+=e.v*t,e.trip+=e.v*t,e.spin=t*24,e.s>=e.len){e.st="wait",e.t=e.ty==="heli"?40+he()*50:55+he()*60;continue}let n=e.s/e.len,s=e.path.getPointAt(n),r=e.path.getTangentAt(n);e.x=s.x,e.y=s.y,e.z=s.z;let a=Math.atan2(-r.z,r.x)-e.h;a=Math.atan2(Math.sin(a),Math.cos(a));let l=a/Math.max(t,.001);e.h+=a;let c=1-Math.exp(-t*1.6);e.bank+=(Math.max(-.42,Math.min(.42,-l*(e.ty==="heli"?.55:2.2)))-e.bank)*c,e.pit+=((e.ty==="heli"?-.1:r.y*.6+.03)-e.pit)*c,e.y+=e.ty==="heli"?Math.sin(this.time*1.1+e.id)*.8:0}}nextTrain(){let t=1e9,e=1;for(let n of this.trains){let s=n.st==="wait"?n.t+46:n.done?n.st==="dwell"?0:1e9:Math.max(1,Math.abs(this.stop-n.s)/14+6);s<t&&(t=s,e=n.dir)}return[t,e]}};var Pe=.84,Ba=3.1,Yl=[-7.2,-2.4,2.4,7.2],Yx="#a9e650",Ha="#f8f7fb",Oi="#c3c9d0",Us="#17614a",Hu=W,go=["#ef6a5a","#5b9bc4","#f6cb4f","#69b08d","#e58fb0","#f29a56","#8f7fc0","#fffdf4","#3f6f9c","#7d2742"],Ar=[["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0","Uttara North"],["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0","Uttara Center"],["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u09A6\u0995\u09CD\u09B7\u09BF\u09A3","Uttara South"],["\u09AA\u09B2\u09CD\u09B2\u09AC\u09C0","Pallabi"],["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E7","Mirpur 11"],["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6","Mirpur 10"],["\u0995\u09BE\u099C\u09C0\u09AA\u09BE\u09A1\u09BC\u09BE","Kazipara"],["\u09B6\u09C7\u0993\u09A1\u09BC\u09BE\u09AA\u09BE\u09A1\u09BC\u09BE","Shewrapara"],["\u0986\u0997\u09BE\u09B0\u0997\u09BE\u0981\u0993","Agargaon"],["\u09AC\u09BF\u099C\u09AF\u09BC \u09B8\u09B0\u09A3\u09BF","Bijoy Sarani"],["\u09AB\u09BE\u09B0\u09CD\u09AE\u0997\u09C7\u099F","Farmgate"],["\u0995\u09BE\u09B0\u0993\u09AF\u09BC\u09BE\u09A8 \u09AC\u09BE\u099C\u09BE\u09B0","Karwan Bazar"],["\u09B6\u09BE\u09B9\u09AC\u09BE\u0997","Shahbagh"],["\u09A2\u09BE\u0995\u09BE \u09AC\u09BF\u09B6\u09CD\u09AC\u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC","Dhaka University"],["\u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6 \u09B8\u099A\u09BF\u09AC\u09BE\u09B2\u09AF\u09BC","Bangladesh Secretariat"],["\u09AE\u09A4\u09BF\u099D\u09BF\u09B2","Motijheel"]],$x=["#8a5a3c","#a5714b","#74492f","#b98358"],Va=(i,t,e,n,s,r={})=>{let o=r.skin||$x[Math.abs(Math.round(t*7+n*13))%4];if(r.sit){let h=r.sit;if(r.lady)i.cyl(t,e+.06,n+h*.36,.24,.2,.42,8,s),i.box(t,e+.42,n+h*.2,.36,.16,.46,s);else for(let f of[.1,-.1])i.box(t+f,e,n+h*.42,.13,.46,.14,"#4d5570"),i.box(t+f,e+.42,n+h*.2,.15,.15,.5,"#4d5570");i.cyl(t,e+.46,n,.22,.14,.58,8,s),i.blob(t,e+1.2,n,.145,.16,.145,o,0,1),r.lady?i.blob(t,e+1.23,n-h*.035,.165,.175,.165,r.scarf||s,0,1):i.blob(t,e+1.28,n-h*.02,.155,.11,.155,"#26202a",0,1);return}r.lady?i.cyl(t,e,n,.28,.14,1.3,9,s):(i.cyl(t,e,n,.17,.16,.78,8,"#4d5570"),i.cyl(t,e+.72,n,.23,.13,.62,8,s)),i.blob(t,e+1.47,n,.145,.16,.145,o,0,1);let a=r.h||0,l=-Math.cos(a)*.035,c=Math.sin(a)*.035;r.lady?i.blob(t+l,e+1.5,n+c,.168,.18,.168,r.scarf||"#f6f0e6",0,1):i.blob(t+l,e+1.55,n+c,.155,.115,.155,"#26202a",0,1)},Zx=(i,t,e,n)=>{let s=(o,a,l)=>[t+l,e+Math.cos(o)*a,n+Math.sin(o)*a];for(let o=0;o<9;o++){let a=o/9*6.2832,l=(o+1)/9*6.2832;i.quad(s(a,.055,.008),s(l,.055,.008),s(l,.082,.008),s(a,.082,.008),"#ffffff",{id:.37}),i.quad(s(l,.055,-.008),s(a,.055,-.008),s(a,.082,-.008),s(l,.082,-.008),"#ffffff",{id:.37})}},Wa=i=>{let t=new xe(i.build(),Cn({defs:{WIN:1,ROOM:1}}));return t.frustumCulled=!1,t};function jx(){let i=new Ot,t=[[-9.55,-7.9],[-6.5,-3.1],[-1.7,1.7],[3.1,6.5],[7.9,9.55]];i.box(0,Pe-.06,0,19.2,.06,2.7,"#d9d6e2"),i.box(0,Ba,0,19.2,.06,2.8,"#fbfafd",{bot:1});for(let e of[1,-1]){for(let[n,s]of t){let r=(n+s)/2,o=s-n;i.box(r,Pe,e*1.38,o,.92,.08,Ha),i.box(r,2.56,e*1.38,o,.56,.08,Ha);for(let a of[n+.06,s-.06])i.box(a,1.74,e*1.38,.12,.84,.08,"#eceaf2");if(o>3){i.box(r,Pe,e*1.18,o-.1,.38,.32,"#e2dfea");for(let a=0;a<7;a++){let l=r-1.41+a*.47;i.box(l,Pe+.38,e*1.08,.45,.07,.5,Yx),i.box(l,Pe+.45,e*1.31,.45,.46,.07,"#94da3e")}for(let a of[n,s])i.box(a,Pe+.32,e*1.08,.04,.78,.52,"#fdfcff"),i.cyl(a,Pe,e*.82,.022,.022,Ba-Pe,7,Oi)}}for(let n of Yl){for(let s of[-.35,.35]){i.box(n+s,Pe,e*1.39,.69,.92,.05,"#eceaf2");for(let r of[-.31,.31])i.box(n+s+r,Pe+.92,e*1.39,.07,.84,.05,"#eceaf2")}i.box(n,2.6,e*1.37,1.38,.52,.1,"#fdfcff"),i.box(n,Pe,e*1.13,1.36,.012,.1,"#f6cb4f")}i.cyl(-9.2,2.62,e*.62,.02,.02,18.4,6,Oi,{axis:"x"});for(let n=-8.9;n<9;n+=.52)i.box(n,2.4,e*.62,.02,.22,.03,"#efeaf6"),Zx(i,n,2.33,e*.62);i.box(0,3.04,e*.5,18.8,.06,.13,"#fffef0",{win:5});for(let n of[1,-1])i.box(n*9.58,Pe,e*.96,.08,Ba-Pe,.82,Ha)}for(let e of[-4.8,0,4.8])i.cyl(e,Pe,0,.022,.022,Ba-Pe,7,Oi),i.box(e+1.2,3.05,0,1.5,.05,.4,"#e2dfea");for(let e of[1,-1])i.box(e*9.58,Pe,0,.06,1,1.1,"#eceaf2"),i.box(e*9.58,Pe+1,0,.05,.85,1.1,"#bcd9e4"),i.box(e*9.58,Pe+1.85,0,.08,.42,1.1,Ha);return Wa(i)}function Kx(i){let t=new Ot,e=ns(700+i*31),n=()=>i===1||e()<.42,s=()=>go[e()*go.length|0],r=()=>["#f6f0e6","#e58fb0","#7fb3cf","#3a3646","#f6cb4f"][e()*5|0];for(let o of[-4.8,0,4.8])for(let a of[1,-1])for(let l=0;l<7;l++)e()<(o===0?.2:.62)&&Va(t,o-1.41+l*.47,Pe,a*1.08,s(),{sit:-a,lady:n(),scarf:r()});for(let o=0;o<7;o++){let a=[-8.4,-6.9,-5.4,3.3,5.2,6.8,8.3][o]+e()*.5;e()<.75&&Va(t,a,Pe,(e()<.5?1:-1)*(.42+e()*.2),s(),{lady:n(),scarf:r(),h:e()*6})}return Wa(t)}function Jx(){let i=new Ot,t="#5a6377",e="#eef0f3";i.box(9.6,Pe-.06,0,3.1,.06,2.75,"#8d93a3"),i.box(9.6,2.98,0,3.1,.06,2.8,"#f3f4f7",{bot:1}),i.box(8.05,Pe,0,.08,2.2,2.75,e);for(let n of[1,-1]){i.box(9.6,Pe,n*1.38,3.1,1,.08,e),i.box(9.6,2.66,n*1.38,3.1,.34,.08,e);for(let s of[8.2,9.55])i.box(s,1.8,n*1.38,.16,.9,.08,e);i.box(11,1.55,n*1.3,.14,1.45,.16,"#dfe3e8")}i.box(11.05,Pe,0,.1,.78,2.75,e),i.box(11.02,2.74,0,.14,.26,2.75,"#dfe3e8"),i.box(10.55,Pe,0,.95,.66,2.55,t,{top:"#707a90"}),i.box(10.78,1.5,0,.42,.16,2.5,"#4b5263",{top:"#667087"});for(let n of[-.5,.28])i.box(10.5,1.5,n,.08,.38,.66,"#2f3543");i.box(10.25,1.5,.92,.3,.05,.26,"#3b4252"),i.box(10.27,1.55,.92,.05,.17,.05,Oi),i.box(10.27,1.71,.92,.09,.09,.17,"#d8433a");for(let n=0;n<6;n++)i.cyl(10.22+n%2*.11,1.5,-1.12+(n/2|0)*.12,.032,.032,.03,8,["#69b08d","#f6cb4f","#ef6a5a"][n%3]);return i.box(10.2,1.5,-.1,.16,.03,.5,"#3b4252"),Wa(i)}var Ga=class{constructor(t,e,n,s,r,o){Object.assign(this,{scene:t,T:e,sim:n,D:s,cam:r,api:o,on:null,yaw:0,pitch:0,yv:0,pv:0,p:new Hu,keys:{},mv:0,veil:0,blink:0,tm:0}),this.car=new wn,this.car.visible=!1,t.add(this.car),this.m4=new be,this.buildStation()}buildStation(){let t=this.T.st,e=t.L/2-2,n=new Ot,s=[],r=Math.cos(t.r),o=Math.sin(t.r);this.H=e,this.w=(v,x)=>[t.cx+v*r+x*o,t.cz-v*o+x*r],this.l=(v,x)=>(v-=t.cx,x-=t.cz,[v*r-x*o,v*o+x*r]);let a=v=>{let x=this.w(v.x,v.z);s.push({...v,x:x[0],z:x[1],r:t.r+v.r})},l={bg:Us,fg:"#ffffff"},c={bg:"#fffdf4",fg:"#2b2940"};n.xf(t.cx,0,t.cz,t.r);for(let v of[1,-1]){for(let y=0;y<10;y++){let _=-7.6+y*1.7;if(n.box(v*24,7.4,_,1.7,1.02,.3,"#eef0f2",{top:"#cfd6da"}),n.box(v*24.6,7.4+1.02,_,.28,.06,.2,y%2?"#69d08d":"#ef6a5a",{win:5}),y<9)for(let M of[.32,-.32])n.box(v*24,7.4+.35,_+.85+M*1.25,.05,.55,.42,"#ef8a7a")}for(let y of[10,-10])n.box(v*24,7.4,y,.08,1.1,3.6,"#dcebee"),n.box(v*24,7.4+1.1,y,.12,.07,3.6,Oi);for(let y=0;y<4;y++){let _=v*(34+y*2.5);n.box(_,7.4,-11.3,1.7,2.1,.7,"#c3c9ce"),n.box(_,7.4+1.05,-10.93,1.5,.1,.16,"#9aa3aa"),n.box(_-.25,7.4+1.22,-10.94,.62,.44,.04,"#d9f1fb",{win:5}),n.box(_+.42,7.4+1.2,-10.94,.3,.3,.04,"#2f3543"),n.box(_,7.4+.55,-10.94,1.3,.3,.04,Us),a({t:"\u099F\u09BF\u0995\u09C7\u099F \u09AC\u09BF\u0995\u09CD\u09B0\u09AF\u09BC \u09AE\u09C7\u09B6\u09BF\u09A8",e:"Ticket Vending Machine",x:_,y:7.4+1.9,z:-10.92,w:1.64,h:.34,r:0,...l})}n.box(v*38,7.4,10.6,9,1.05,2,"#f7f5ee",{top:"#e2dfea"}),n.box(v*38,7.4+2.3,10.4,9.4,.6,2.5,Us);for(let y=-2;y<=2;y++)n.box(v*38+y*2.2,7.4+1.05,9.7,.1,1.25,.1,Oi);for(let y of[-1.5,.5])Va(n,v*38+y*2.2,7.4,11,"#69b08d",{lady:y<0,scarf:"#fffdf4"});a({t:"\u099F\u09BF\u0995\u09C7\u099F \u0995\u09BE\u0989\u09A8\u09CD\u099F\u09BE\u09B0",e:"Ticket Office",x:v*38,y:7.4+2.6,z:9.13,w:6,h:.52,r:Math.PI,...l}),a({t:"\u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE\u09C7 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE\u09B0 \u09AA\u09A5",e:"To the platforms",x:v*25.2,y:10,z:0,w:5.4,h:.8,r:v*Math.PI/2,...l}),a({t:"\u09AC\u09C7\u09B0 \u09B9\u0993\u09AF\u09BC\u09BE\u09B0 \u09AA\u09A5",e:"Way out",x:v*22.8,y:10,z:0,w:4.2,h:.8,r:-v*Math.PI/2,bg:"#f6cb4f",fg:"#2b2940"});for(let y of[1,-1]){let M=Se[1]-Se[0];for(let F=0;F<22;F++){let w=v*(Se[1]-(F+.5)*M/22),A=(F+1)*5.5/22;n.box(w,7.4+A-.3,y*8.7,M/22+.02,.3,.95,"#f3f1ea",{bot:1}),n.box(w,7.4+A-.3,y*7.7,M/22+.02,.3,.95,F%2?"#8b93a5":"#7b8397",{bot:1})}for(let F of[7.22,8.2,9.18]){let w=(U,H)=>[v*U,H,y*F],A=[w(Se[1],7.5),w(Se[0],13),w(Se[0],13.9),w(Se[1],8.4)];n.quad(A[0],A[1],A[2],A[3],"#dcebee",{id:.4}),n.quad(A[1],A[0],A[3],A[2],"#dcebee",{id:.4})}n.box(v*(Se[0]+Se[1])/2,12.9,y*7.12,M,1.05,.07,"#dcebee"),n.box(v*(Se[0]+Se[1])/2,12.9,y*9.28,M,1.05,.07,"#dcebee"),n.box(v*(Se[1]+.05),12.9,y*8.2,.07,1.05,2.2,"#dcebee");let T=y<0?["\u09AE\u09A4\u09BF\u099D\u09BF\u09B2 \u0985\u09AD\u09BF\u09AE\u09C1\u0996\u09C0","Towards Motijheel"]:["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0 \u0985\u09AD\u09BF\u09AE\u09C1\u0996\u09C0","Towards Uttara North"];a({t:T[0],e:T[1],x:v*17.4,y:10.1,z:y*8.2,w:3.6,h:.7,r:v*Math.PI/2,...c})}n.box(v*58,7.4,-11.2,4,2.6,1.4,"#ef8a45",{top:"#fffdf4"}),n.box(v*58,7.4+.95,-10.45,3.6,1.1,.06,"#dcebee");for(let y=0;y<8;y++)n.box(v*58-1.5+y*.42,7.4+1.05,-10.7,.26,.3+y%3*.1,.2,go[y]);a({t:"\u099A\u09BE \u0993 \u09A8\u09BE\u09B8\u09CD\u09A4\u09BE",e:"Tea and snacks",x:v*58,y:7.4+2.3,z:-10.4,w:3.4,h:.5,r:0,bg:"#fffdf4",fg:"#c4362f"})}for(let v=-73.7;v<75;v+=13.4)for(let x of[5.9,-5.9])n.cyl(v,7.4,x,.42,.42,4.1,12,"#f7f5ee",{cap:!1});for(let v=-72;v<74;v+=8)for(let x of[3.2,-3.2,10.4,-10.4])n.box(v,Math.abs(x)<4?10.3:11.4,x,4.6,.07,.22,"#fffef0",{win:5,bot:1});a({t:"line",x:0,y:9.1,z:-11.75,w:26,h:2,r:0,bg:"#fffdf4",fg:Us,draw:(v,x,y,_,M)=>{v.fillStyle=Us,v.textAlign="left",An(v,"\u098F\u09AE\u0986\u09B0\u099F\u09BF \u09B2\u09BE\u0987\u09A8 \u09EC",x+20,y+M*.16,400,M*.2),v.textAlign="center",v.fillRect(x+50,y+M*.52,_-100,M*.05),Ar.forEach((T,F)=>{let w=x+50+F*(_-100)/15;v.fillStyle=F===5?"#d8433a":"#fff",v.strokeStyle=Us,v.lineWidth=4,v.beginPath(),v.arc(w,y+M*.545,F===5?11:7,0,7),v.fill(),v.stroke(),v.fillStyle=F===5?"#d8433a":"#2b2940",An(v,T[0],w,y+M*(F%2?.82:.36),_/9,F===5?21:16)})}});let h=new Set;for(let v=0;v<6;v++)for(let x of Yl)h.add(+((v-2.5)*19.8+x).toFixed(2));let f=[...h].sort((v,x)=>v-x);for(let v of[1,-1]){let x=-64,y=(_,M)=>{M-_<.3||(n.box((_+M)/2,12.9,v*4.62,M-_,.55,.14,"#eef0f2"),n.box((_+M)/2,13.45,v*4.62,M-_,.85,.06,"#d9ecf3"),n.box((_+M)/2,14.3,v*4.62,M-_,.08,.14,Oi))};for(let _ of f)y(x,_-.95),n.box(_,12.9,v*4.6,1.8,1.3,.06,"#f7fafb"),n.box(_,13.45,v*4.6,1.5,.55,.09,"#c9e4ee"),n.box(_,12.91,v*5.5,1.8,.03,.44,"#69b08d"),x=_+.95;y(x,64);for(let _ of[-52,-38,-26,26,38,52]){n.box(_,13.3,v*9.9,2.6,.09,.5,"#5aa7a0"),n.box(_,13.4,v*10.12,2.6,.5,.07,"#5aa7a0");for(let M of[1,-1])n.box(_+M,12.9,v*9.9,.1,.4,.4,Oi);Va(n,_+.6,12.9,v*9.95,go[Math.abs(_)%9],{sit:-v,lady:_<0,scarf:"#f6f0e6"})}for(let _ of[-60,-31,31,60])a({t:"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6",e:"Mirpur 10",x:_,y:15.6,z:v*7.4,w:4.6,h:.95,r:Math.PI/2,both:1,...l}),n.box(_,16.1,v*7.4,.08,2.6,.08,Oi);for(let _ of[-68,68])a({t:v<0?"\u09AE\u09A4\u09BF\u099D\u09BF\u09B2":"\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0",e:v<0?"Motijheel":"Uttara North",x:_,y:14.9,z:v*11.7,w:5,h:1.1,r:v>0?Math.PI:0,...c})}n.M=null;let u=this.station=new wn;u.add(Wa(n),Er(s,2048,1024,112)),this.scene.add(u);let p=(v,x)=>x.map(([y,_])=>{let M=this.w(y,v*7.4);return{x:M[0]+Math.sin(t.r+_)*.08,y:15.4,z:M[1]+Math.cos(t.r+_)*.08,w:3.4,h:.9,r:t.r+_}}),b=[[-18,Math.PI/2],[-18,-Math.PI/2],[18,Math.PI/2],[18,-Math.PI/2],[45,Math.PI/2],[45,-Math.PI/2],[-45,Math.PI/2],[-45,-Math.PI/2]];this.led=[-1,1].map(v=>{let x=new rs(512,136,p(v,b));return u.add(x.mesh),x}),this.clock=new rs(256,256,[-1,1].flatMap(v=>[[-10,1],[-10,-1]].map(([x,y])=>{let _=this.w(x,v*6.2),M=t.r+y*Math.PI/2;return{x:_[0]+Math.sin(M)*.07,y:15.7,z:_[1]+Math.cos(M)*.07,w:1.3,h:1.3,r:M}}))),u.add(this.clock.mesh);let m=this.api.lite?14:26;this.cr=[],this.cm={person:en(Tn.person().build(1),m,this.scene,{defs:{INST:1,SWING:1,ROOM:1},dyn:1}),woman:en(Tn.woman().build(1),m,this.scene,{defs:{INST:1,SWING:1,ROOM:1},dyn:1})};let g=ns(77),d={person:0,woman:0};for(let v=0;v<m;v++){let x=v%2?"woman":"person",y=g()<.5?1:-1,_=g()<.5?1:-1,M=-6.75+(g()*9|0)*1.7,T=_*(v%3?8.7:7.7),F=(g()-.5)*90,w=[[y*(56+g()*12),7.4,(g()-.5)*18],[y*(34+g()*8),7.4,g()<.5?-9.6:8.2],[y*28,7.4,M],[y*21,7.4,M],[y*Se[1],7.4,T],[y*Se[0],12.9,T],[y*2.6,12.9,_*6.3],[F,12.9,_*(5.9+g()*.8)]],A=new jt(go[g()*10|0]);this.cm[x].geometry.attributes.iCol.setXYZ(d[x],A.r,A.g,A.b),this.cr.push({m:this.cm[x],i:d[x]++,L:w,s:g()*7,d:g()<.5?1:-1,v:1.05+g()*.4,w:0,h:0})}for(let v in this.cm)this.cm[v].count=d[v]}crowd(t){for(let e of this.cr){let n=Math.max(0,Math.min(e.L.length-2,Math.floor(e.s))),s=e.L[n],r=e.L[n+1],o=Math.hypot(r[0]-s[0],r[1]-s[1],r[2]-s[2])||1;e.w>0?e.w-=t:(e.s+=e.d*e.v*t/o,(e.s>=e.L.length-1||e.s<=0)&&(e.s=Math.max(0,Math.min(e.L.length-1.001,e.s)),e.d*=-1,e.w=3+Math.random()*14));let a=e.s-n,l=s[0]+(r[0]-s[0])*a,c=s[2]+(r[2]-s[2])*a,h=s[1]+(r[1]-s[1])*a,f=this.w(l,c),p=Math.atan2(-(r[2]-s[2])*e.d,(r[0]-s[0])*e.d)+this.T.st.r-e.h;p=Math.atan2(Math.sin(p),Math.cos(p)),e.h+=p*(1-Math.exp(-t*6));let b=this.cam.position,m=this.on==="station"&&Math.abs(b.x-f[0])<1.5&&Math.abs(b.z-f[1])<1.5&&Math.abs(b.y-1.6-h)<2;Fe(e.m,e.i,f[0],h,f[1],e.h,m?.001:1),e.m.geometry.attributes.iMv.array[e.i]=e.w>0?0:1}for(let e in this.cm)this.cm[e].instanceMatrix.needsUpdate=!0,this.cm[e].geometry.attributes.iMv.needsUpdate=!0}boards(){let t=this.sim,e=s=>(s=Math.max(0,Math.round(s)),`${s/60|0}:${String(s%60).padStart(2,"0")}`);this.led.forEach((s,r)=>{let o=t.eta(r?-1:1),a=o<=0?"\u098F\u0996\u09A8":this.api.bn(e(o)),l=a;s.set(l,(c,h,f)=>{c.fillStyle="#15171c",c.fillRect(0,0,h,f),c.fillStyle="#ff9d3c",c.textAlign="left",An(c,r?"\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0":"\u09AE\u09A4\u09BF\u099D\u09BF\u09B2",18,f*.33,h*.62,54),An(c,r?"Uttara North":"Motijheel",18,f*.76,h*.6,32,600),c.textAlign="right",An(c,a,h-18,f*.52,h*.34,62)})});let n=this.api.dhaka();this.clock.set(n.join(),(s,r)=>{s.fillStyle="#26262e",s.fillRect(0,0,r,r),s.fillStyle="#fffef8",s.beginPath(),s.arc(r/2,r/2,r*.47,0,7),s.fill(),s.fillStyle="#26262e",s.textAlign="center";for(let o=1;o<=12;o++){let a=o/6*Math.PI;An(s,this.api.bn(o),r/2+Math.sin(a)*r*.37,r/2-Math.cos(a)*r*.37,60,32)}s.strokeStyle="#26262e",s.lineCap="round";for(let[o,a,l]of[[(n[0]%12+n[1]/60)/6*Math.PI,.22,11],[n[1]/30*Math.PI,.33,7]])s.lineWidth=l,s.beginPath(),s.moveTo(r/2,r/2),s.lineTo(r/2+Math.sin(o)*r*a,r/2-Math.cos(o)*r*a),s.stroke()})}buildCar(){if(this.shell)return;let t=[],e=(o,a,l)=>t.push({x:o,y:l.y||2.82,z:a*1.325,w:l.w||2.6,h:l.h||.36,r:a>0?Math.PI:0,...l}),n=[["\u09A6\u09B0\u099C\u09BE\u09AF\u09BC \u09B9\u09C7\u09B2\u09BE\u09A8 \u09A6\u09C7\u09AC\u09C7\u09A8 \u09A8\u09BE","Do not lean on the doors","#fffdf4","#c4362f"],["\u09AC\u09AF\u09BC\u09B8\u09CD\u0995 \u0993 \u0997\u09B0\u09CD\u09AD\u09AC\u09A4\u09C0\u09A6\u09C7\u09B0 \u09AC\u09B8\u09A4\u09C7 \u09A6\u09BF\u09A8","Please give up your seat","#dff3e6",Us],["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6, \u0995\u09BE\u0997\u099C\u09C7\u09B0 \u09B6\u09B9\u09B0","Mirpur 10 in miniature","#7d2742","#ffe9ad"]],s=0;for(let o of[1,-1])for(let a of[-4.8,0,4.8]){let l=n[s++%3];e(a,o,{t:l[0],e:l[1],bg:l[2],fg:l[3]})}this.shell=jx(),this.shell.add(Er(t,1024,512,92));let r=[];for(let o of[1,-1])for(let a of Yl)r.push({x:a,y:2.82,z:o*1.31,w:1.36,h:.3,r:o>0?Math.PI:0});this.next=new rs(512,112,r),this.shell.add(this.next.mesh),this.car.add(this.shell),this.pax={},this.lady=Er([1,-1].map(o=>({t:"\u09AE\u09B9\u09BF\u09B2\u09BE \u0995\u09CB\u099A",e:"Women's coach",x:o*9.5,y:2.9,z:0,w:1.7,h:.34,r:-o*Math.PI/2,bg:"#e25d8a",fg:"#ffffff"})),512,128,100),this.car.add(this.lady),this.cab=Jx(),this.dash=new rs(512,256,[{x:10.45,y:1.7,z:-.5,w:.6,h:.3,r:-Math.PI/2}]),this.dash2=new rs(512,256,[{x:10.45,y:1.7,z:.28,w:.6,h:.3,r:-Math.PI/2}]),this.cab.add(this.dash.mesh,this.dash2.mesh),this.car.add(this.cab)}setCoach(t){this.n=t;for(let n in this.pax)this.pax[n].visible=!1;this.pax[t]||this.car.add(this.pax[t]=Kx(t));let e=this.on==="cab";this.pax[t].visible=!e,this.shell.visible=!e,this.lady.visible=!e&&t===1,this.cab.visible=e,this.k=this.tr.dir>0?6-t:t-1,this.sim.hide=[this.tr.i*6+this.k,e||t===1?this.tr.i*2+(this.tr.dir>0?1:0):-1]}enter(t,e={}){if((this.on==="coach"||this.on==="cab")&&(this.tr&&(this.tr.ride=0),this.sim.hide=null),this.on=t,this.keys={},this.mv=0,this.yv=this.pv=0,this.car.visible=!1,this.auto=null,this.fov=62,t==="coach"||t==="cab"){this.buildCar(),this.car.visible=!0;let n=this.tr=e.train||this.tr||this.sim.trains[0];n.ride=1,n.st==="wait"&&(n.t=0,this.sim.step(.02)),t==="cab"?(this.setCoach(1),this.p.set(8.95,Pe+1.42,0),this.yaw=0,this.pitch=-.07,this.fov=66):(this.setCoach(e.n||this.n||3),this.p.set(e.x??-2.6,Pe+1.5,e.z??-.12),this.yaw=e.yaw??.42,this.pitch=-.05)}else if(t==="station"){let n={hall:[47,7.4,1,Math.PI,0],ticket:[43.5,7.4,-5.4,Math.PI/2+.42,.02],gate:[31,7.4,-1,Math.PI,0],south:[-2,12.9,-6.6,.32,0],north:[2,12.9,6.6,Math.PI-.32,0]}[e.at||"hall"];this.at=e.at||"hall",this.p.set(n[0],n[1],n[2]),this.yaw=n[3],this.pitch=n[4],this.fov=64}else if(e.x!==void 0&&e.z!==void 0&&!e.stall){let[n,s]=this.stand(e.x,e.z),r=this.T.road(n,s);this.p.set(n,.15,s),this.yaw=e.yaw??(r[1]?Math.atan2(-(r[3]-s),r[2]-n):0),this.pitch=-.05,this.fov=58}else{let n=e.stall||this.sim.T.stalls.filter(a=>Math.hypot(a.x+4,a.z+16)<90).sort((a,l)=>Math.hypot(a.x-40,a.z+10)-Math.hypot(l.x-40,l.z+10))[0]||this.T.stalls[0],s=Math.cos(n.h),r=-Math.sin(n.h);this.p.set(n.x+s*2.6+r*7,.15,n.z+r*2.6-s*7);let o=Math.atan2(-(n.z-this.p.z),n.x-this.p.x);this.yaw=o,this.pitch=-.03,this.fov=58}this.vy=this.p.y,this.since=0,this.jx=this.jy=0,this.sim.me=t==="street"?{foot:1,x:this.p.x,z:this.p.z,h:0,v:0,L:.8,r:.5}:null}ok(t,e){let n=this.T.road(t,e);if(!n[1]||n[0]>(n[1].ty<=2?3.4:.6)||t<-636||t>496||e<-566||e>496||this.T.wall(t,e)||Math.hypot(t+4,e+16)<10)return!1;for(let s of this.T.stalls)if(Math.abs(s.x-t)<1.3&&Math.abs(s.z-e)<1.3&&Math.hypot(s.x-t,s.z-e)<1.15)return!1;for(let s of this.api.posts)if(Math.abs(s[0]-t)<2&&Math.hypot(s[0]-t,s[1]-e)<s[2]+.35)return!1;return!0}stand(t,e){for(let n=0;n<70;n+=1.2)for(let s=0,r=n?14:1;s<r;s++){let o=s/r*6.2832+n,a=t+Math.cos(o)*n,l=e+Math.sin(o)*n;if(this.ok(a,l))return[a,l]}return[40,-10]}leave(){this.sim.me=null;let t=this.focus();return this.tr&&(this.tr.ride=0),this.sim.hide=null,this.on=null,this.car.visible=!1,this.veil=0,t}focus(){return{x:this.cam.position.x,y:this.cam.position.y,z:this.cam.position.z}}look(t,e){let n=this.fov/62*.0034;this.yaw+=t*n,this.pitch=Math.max(-1.15,Math.min(1.15,this.pitch+e*n)),this.yv=t*n,this.pv=0}floor(t,e,n){let s=Math.abs(t),r=Math.abs(e),o=this.H;if(r>7.25&&r<9.15&&s>Se[0]-.2&&s<Se[1]+.2){let a=12.9-(Math.max(Se[0],Math.min(Se[1],s))-Se[0])/(Se[1]-Se[0])*5.5;return Math.abs(a-n)<.75||n<9&&s>13.5?a:null}return n>11.5?r>5&&r<11.5&&s<o-6&&!(r>6.9&&r<9.5&&s>Se[0]+.1&&s<Se[1]+.4)?12.9:null:s>o-6||r>11.4||r>6.95&&r<9.45&&s>Se[0]&&s<Se[1]-.3?null:7.4}update(t){this.tm+=t,this.since=(this.since||0)+t;let e=this.on;if((e==="station"||this.near)&&(this.crowd(t),this.bt=(this.bt||0)-t,this.bt<0&&(this.bt=.5,this.boards())),!e)return;let n=this.keys,s=(n.w||n.arrowup?1:0)-(n.s||n.arrowdown?1:0)+(this.jy||0),r=(n.d?1:0)-(n.a?1:0)+(this.jx||0),o=(n.q||n.arrowleft?1:0)-(n.e||n.arrowright?1:0);this.yaw+=o*t*1.5,this.drag||(this.yaw+=this.yv*t*22,this.yv*=Math.exp(-t*6)),this.wh=(this.wh||0)*Math.exp(-t*5);let a=(e==="street"?n.shift?8:5.6:e==="coach"?1.7:3.1)*t,l=Math.max(-1.6,Math.min(1.6,s+this.wh)),c=Math.cos(this.yaw),h=Math.sin(this.yaw),f=(c*l+h*r)*a,u=(-h*l+c*r)*a,p=Math.hypot(f,u)>1e-4;this.step=p?(this.step||0)+Math.hypot(f,u):0;let b=this.cam;if(e==="coach"||e==="cab"){let m=this.tr;e==="coach"&&(this.p.x+=f,this.p.z=Math.max(-.6,Math.min(.6,this.p.z+u)),this.p.x>9.1&&(this.n>1?(this.setCoach(this.n-1),this.p.x=-9,this.api.hud()):this.p.x=9.1),this.p.x<-9.1&&(this.n<6?(this.setCoach(this.n+1),this.p.x=9,this.api.hud()):this.p.x=-9.1));let g=m.s+(this.k-2.5)*19.8,d=this.sim.coach(g,m.dir>0?2.1:-2.1),v=d[2]+(m.dir<0?Math.PI:0),x=Math.cos(v),y=Math.sin(v);this.car.position.set(d[0],Ns,d[1]),this.car.rotation.set(0,v,0);let _=Math.min(1,m.v/14),M=(Math.sin(this.tm*11)*.004+Math.sin(this.tm*6.3)*.005)*_,T=Math.sin(this.tm*3.1)*.008*_,F=this.p.x,w=this.p.z+T;b.position.set(d[0]+F*x+w*y,Ns+this.p.y+M,d[1]-F*y+w*x),this.aim(this.yaw+v);let A=m.dir>0?this.sim.ml-g:g,U=m.dir>0?g:this.sim.ml-g,H=m.st==="wait"?1:Math.max(1-Math.max(0,A-18)/42,1-Math.max(0,U-4)/34);this.veil=Math.max(0,Math.min(1,H));let R=m.done&&m.st!=="dwell",k=m.done&&m.st!=="dwell"?m.dir>0?Ar[6]:Ar[4]:Ar[5],B=k[0]+m.st;if(this.next.set(B,(z,Y,q)=>{z.fillStyle="#15171c",z.fillRect(0,0,Y,q),z.textAlign="center",z.fillStyle="#ff9d3c",An(z,m.st==="dwell"?"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6":"\u09AA\u09B0\u09C7\u09B0 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8 "+k[0],Y/2,q*.36,Y-24,48),z.fillStyle="#ffd9a0",An(z,m.st==="dwell"?"This is Mirpur 10":"Next: "+k[1],Y/2,q*.78,Y-24,28,600)}),this.nx=k,e==="cab"){let z=Math.round(m.v*3.6),Y=m.done?0:Math.max(0,Math.round((this.sim.stop-m.s)*m.dir));this.dash.set(""+z,(q,J,ht)=>{q.fillStyle="#10141d",q.fillRect(0,0,J,ht),q.textAlign="center",q.fillStyle="#e9fbff",An(q,this.api.bn(z),J*.36,ht*.45,J*.5,150),q.fillStyle="#7fd9b3",An(q,"\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE",J*.36,ht*.85,J*.5,40,600);for(let bt=0;bt<12;bt++)q.fillStyle=bt<z/6?bt>9?"#ef6a5a":"#7fd9b3":"#29303f",q.fillRect(J*.74,ht*.9-bt*17,80,12)}),this.dash2.set(k[0]+Y+m.st,(q,J,ht)=>{q.fillStyle="#10141d",q.fillRect(0,0,J,ht),q.textAlign="center",q.fillStyle="#ff9d3c",An(q,k[0],J/2,ht*.3,J-40,72),q.fillStyle="#e9fbff",An(q,m.st==="dwell"?"\u09A6\u09B0\u099C\u09BE \u0996\u09CB\u09B2\u09BE":Y?this.api.bn(Y)+" \u09AE\u09BF":"\u099A\u09B2\u099B\u09C7",J/2,ht*.72,J-40,62,600)})}}else if(e==="station"){let m=this.p,g=(v,x)=>{let y=this.floor(v,x,m.y);return y===null?!1:(m.x=v,m.z=x,m.y=y,!0)};p&&(g(m.x+f,m.z+u)||g(m.x+f,m.z)||g(m.x,m.z+u)),this.vy+=(m.y-this.vy)*(1-Math.exp(-t*12));let d=this.w(m.x,m.z);b.position.set(d[0],this.vy+1.6+Math.sin(this.step*5)*.018,d[1]),this.aim(this.yaw+this.T.st.r),this.veil=0}else{let m=this.p;if(p){for(let[g,d]of[[m.x+f,m.z+u],[m.x+f,m.z],[m.x,m.z+u]])if(this.ok(g,d)||!this.ok(m.x,m.z)){m.x=g,m.z=d;break}}this.sim.me&&(this.sim.me.x=m.x,this.sim.me.z=m.z),b.position.set(m.x,2.05+Math.sin(this.step*3.6)*.025,m.z),this.aim(this.yaw),this.veil=0}}aim(t){let e=Math.cos(this.pitch),n=this.cam.position;this.dir=this.dir||new Hu,this.dir.set(Math.cos(t)*e,Math.sin(this.pitch),-Math.sin(t)*e),this.cam.up.set(0,1,0),this.cam.lookAt(n.x+this.dir.x,n.y+this.dir.y,n.z+this.dir.z)}};var Xa=class{constructor(){this.on=!1,this.c=null,this.t=0,this.next={horn:1.5,bell:3,crow:6,talk:0}}start(){if(!this.c){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=this.out=e.createGain(),s=e.createDynamicsCompressor();n.gain.value=0,s.threshold.value=-20,s.ratio.value=5,n.connect(s),s.connect(e.destination);let r=e.sampleRate*4,o=this.brown=e.createBuffer(2,r,e.sampleRate);for(let m=0;m<2;m++){let g=o.getChannelData(m),d=0;for(let x=0;x<r;x++)d=(d+.02*(Math.random()*2-1))/1.02,g[x]=d*3.4;let v=4e3;for(let x=0;x<v;x++){let y=x/v;g[x]=g[x]*y+g[r-v+x]*(1-y)}}let a=this.white=e.createBuffer(1,e.sampleRate,e.sampleRate),l=a.getChannelData(0);for(let m=0;m<l.length;m++)l[m]=Math.random()*2-1;let c=e.createBuffer(2,e.sampleRate*1.6,e.sampleRate);for(let m=0;m<2;m++){let g=c.getChannelData(m);for(let d=0;d<g.length;d++)g[d]=(Math.random()*2-1)*Math.pow(1-d/g.length,3.2)*(d<900?d/900:1)}let h=this.rv=e.createConvolver();h.buffer=c;let f=e.createGain();f.gain.value=.55,h.connect(f),this.bus=e.createGain(),this.mute=e.createBiquadFilter(),this.mute.type="lowpass",this.mute.frequency.value=9e3,this.bus.connect(this.mute),this.mute.connect(n),f.connect(this.mute);let u=(m,g,d,v,x,y=this.bus)=>{let _=e.createBufferSource();_.buffer=m,_.loop=!0;let M=e.createBiquadFilter();M.type=g,M.frequency.value=d,M.Q.value=v;let T=e.createGain();return T.gain.value=x,_.connect(M),M.connect(T),T.connect(y),_.start(0,Math.random()*3),{a:M,v:T}};this.low=u(o,"lowpass",260,.4,.5),this.mid=u(o,"bandpass",720,.5,.24),this.people=u(o,"bandpass",1350,.9,.1),this.rail=u(o,"bandpass",420,.8,0,n),this.whine=e.createOscillator(),this.whine.type="triangle",this.whine.frequency.value=180,this.wg=e.createGain(),this.wg.gain.value=0,this.whine.connect(this.wg),this.wg.connect(n),this.whine.start(),this.rot=u(o,"lowpass",520,.7,0,n);let p=e.createOscillator();p.type="sawtooth",p.frequency.value=13;let b=this.rl=e.createGain();b.gain.value=0,p.connect(b),b.connect(this.rot.v.gain),p.start(),this.jet=u(o,"bandpass",640,.4,0,n)}this.c.resume(),this.on=!0,this.fade(.5,2.2)}stop(){this.on=!1,this.fade(0,.4),setTimeout(()=>{!this.on&&this.c&&this.c.suspend()},600)}fade(t,e){if(!this.c)return;let n=this.out.gain,s=this.c.currentTime;n.cancelScheduledValues(s),n.setValueAtTime(n.value,s),n.linearRampToValueAtTime(t,s+e)}tone(t,e){let n=this.c,s=n.currentTime+(e.at||0),r=n.createGain(),o=n.createStereoPanner?n.createStereoPanner():null,a=n.createBiquadFilter();a.type="lowpass",a.frequency.value=e.lp||2400,r.gain.setValueAtTime(0,s),r.gain.linearRampToValueAtTime(e.g,s+(e.a||.015)),r.gain.setValueAtTime(e.g,s+e.d-(e.r||.05)),r.gain.exponentialRampToValueAtTime(4e-4,s+e.d);for(let l of t){let c=n.createOscillator();c.type=e.type||"square",c.frequency.setValueAtTime(l,s),e.to&&c.frequency.linearRampToValueAtTime(l*e.to,s+e.d);let h=n.createGain();h.gain.value=1/t.length,c.connect(h),h.connect(a),c.start(s),c.stop(s+e.d+.05)}a.connect(r),o?(o.pan.value=e.pan??Math.random()*1.5-.75,r.connect(o),o.connect(e.dry?this.out:this.bus),o.connect(this.rv)):(r.connect(this.bus),r.connect(this.rv))}horn(t){let e=Math.random(),n=.012+t*.022,s=Math.random()*1.6-.8,r=1+(Math.random()-.5)*.08;if(e<.38)for(let o=0,a=1+(Math.random()*3|0);o<a;o++)this.tone([402*r,508*r],{g:n,d:.13+Math.random()*.12,at:o*.24,pan:s,lp:1900,type:"sawtooth"});else if(e<.7)for(let o=0,a=2+(Math.random()*2|0);o<a;o++)this.tone([620*r],{g:n*.8,d:.1,at:o*.17,pan:s,lp:1700});else if(e<.9)this.tone([233*r,294*r],{g:n*1.25,d:.55+Math.random()*.5,pan:s,lp:1100,type:"sawtooth",a:.04,r:.12});else for(let o=0;o<4;o++)this.tone([[470,590][o%2]*r],{g:n*.7,d:.2,at:o*.2,pan:s,lp:1500})}bell(t){let e=Math.random()*1.6-.8,n=.008+t*.02,s=2300+Math.random()*500;for(let r=0;r<4+(Math.random()*4|0);r++)this.tone([s,s*2.76],{type:"sine",g:n*(1-r*.08),d:.34,a:.002,r:.32,at:r*.085,pan:e,lp:9e3})}crow(){let t=Math.random()*1.8-.9,e=1+(Math.random()*3|0);for(let n=0;n<e;n++)this.tone([690,731,1385],{type:"sawtooth",g:.012,d:.26,a:.03,r:.12,to:.8,at:n*.42,pan:t,lp:2100})}cricket(){let t=Math.random()*1.8-.9;for(let e=0;e<5;e++)this.tone([4350+Math.random()*120],{type:"sine",g:.0045,d:.045,a:.008,r:.025,at:e*.062,pan:t,lp:9e3})}chime(){this.on&&[659,523,587,392].forEach((t,e)=>this.tone([t,t*2.01],{type:"sine",g:.05,d:.9,a:.006,r:.8,at:e*.32,pan:0,dry:1,lp:5e3}))}noise(t){if(!this.on)return;let e=this.c,n=e.currentTime,s=e.createBufferSource(),r=e.createBiquadFilter(),o=e.createGain();s.buffer=this.white,r.type=t.type||"lowpass",r.frequency.setValueAtTime(t.f,n),r.frequency.exponentialRampToValueAtTime(t.to||t.f,n+t.d),o.gain.setValueAtTime(t.g,n),o.gain.exponentialRampToValueAtTime(4e-4,n+t.d),s.connect(r),r.connect(o),o.connect(this.out),s.start(n,Math.random()*.5,t.d+.05)}bark(t,e=1){if(!this.on)return;let n=(t?1.9:1)*(.9+Math.random()*.25),s=Math.random()*1.2-.6;for(let r=0;r<2+(Math.random()*1.6|0);r++)this.tone([330*n,495*n,742*n],{type:"sawtooth",g:.075*e,d:.13,a:.008,r:.07,to:.55,at:r*.23,pan:s,lp:1700})}yip(){this.on&&[620,930].forEach((t,e)=>this.tone([t,t*1.5],{type:"triangle",g:.09,d:.14,a:.006,r:.08,to:1.5,at:e*.13,pan:0,dry:1,lp:4200}))}fanfare(){this.on&&[523,659,784,1047,784,1047].forEach((t,e)=>this.tone([t,t*1.5,t*2.01],{type:"sawtooth",g:.055,d:e>4?.7:.16,a:.01,r:e>4?.5:.05,at:.15+e*.13,pan:0,dry:1,lp:2800}))}beep(t){if(!this.on)return;let e=t==="bus"||t==="truck",n=e?[233,294]:t==="moto"?[520,655]:t==="cng"||t==="auto"?[470,590]:[402,508];this.tone(n,{type:"sawtooth",g:.07,d:e?.6:.28,pan:0,dry:1,lp:e?1300:2e3,a:.02})}siren(){if(this.on)for(let t=0;t<4;t++)this.tone([[760,570][t%2]],{g:.035,d:.3,at:t*.3,pan:0,dry:1,lp:1800})}thud(t){this.noise({f:420,to:70,g:Math.min(.5,.12+t*.04),d:.22})}shot(t){t==="sky"?this.on&&this.tone([880],{type:"triangle",g:.03,d:.09,to:.4,pan:0,dry:1,lp:3e3}):t==="water"?this.noise({f:900,to:260,g:.1,d:.2}):this.noise({type:"highpass",f:2600,to:5200,g:.025,d:.3})}pop(){this.noise({f:5200,to:700,g:.3,d:.1}),this.on&&this.tone([1046,1568],{type:"sine",g:.05,d:.3,a:.004,r:.26,at:.05,pan:0,dry:1,lp:6e3})}update(t,e){if(!this.on||!this.c)return;let n=this.c.currentTime,s=(l,c,h=.35)=>l.setTargetAtTime(c,n,h),r=e.near,o=e.night;s(this.mute.frequency,e.inside==="car"?520:e.inside==="hall"?1800:9e3);let a=e.inside==="car"?.55:1;s(this.low.v.gain,(.26+r*.34)*(1-o*.35)*a),s(this.mid.v.gain,(.05+r*.2)*(1-o*.45)*a),s(this.people.v.gain,(.015+r*.12+(e.inside==="hall"?.22:0))*(1-o*.5)),s(this.rail.v.gain,Math.min(.6,e.rail*.55)),s(this.wg.gain,e.inside==="car"?.006+e.v*.0012:e.rail*.006),s(this.whine.frequency,110+e.v*23,.15),s(this.rail.a.frequency,260+e.v*34),s(this.rot.v.gain,e.heli*.42),s(this.rl.gain,e.heli*.4),s(this.jet.v.gain,e.jet*.55);for(let l in this.next)this.next[l]-=t;this.next.horn<0&&(this.horn(r),this.next.horn=(1.2+Math.random()*6.5)*(1+o*1.6)*(1.5-r*.6)),this.next.bell<0&&(this.bell(r),this.next.bell=4+Math.random()*9+o*9),this.next.crow<0&&(o>.5?this.cricket():this.crow(),this.next.crow=o>.5?.7+Math.random()*1.6:7+Math.random()*15)}};var $l=i=>Math.atan2(Math.sin(i),Math.cos(i)),qa=(i,t,e)=>Math.max(t,Math.min(e,i)),Rr={car:[15,5.2,.6,1.02,"wheel","horn"],micro:[13,4.2,.55,1.08,"wheel","horn"],amb:[17,5.4,.58,1.12,"wheel","siren"],bus:[12,2.7,.5,1.45,"wheel","horn"],truck:[11,2.5,.5,1.35,"wheel","horn"],cng:[11,4,.7,.78,"bar","horn"],auto:[8.6,3.2,.7,.75,"bar","horn"],rick:[6.6,2.7,.75,.72,"bar","bell"],moto:[17,6.6,.62,.45,"bar","horn"]},Ya=class{constructor(t,e,n,s,r){Object.assign(this,{T:t,sim:e,cam:n,fx:s,api:r,on:null,o:null,gas:0,brk:0,turn:0,st:0,lx:0,ly:0,keys:{},mode:"water",score:0}),this.posts=r.posts,this.p=new W,this.t=new W}enter(t){if(this.leave(),this.o=t,this.on=t.kind==="a"?"fly":"drive",this.gas=this.brk=this.turn=this.st=this.lx=this.ly=0,this.keys={},this.ch=t.h,this.cd=0,this.since=0,this.cool=0,this.fire=0,this.score=0,this.bump=0,t.own=1,this.first=1,this.on==="drive")this.k=Rr[t.k],t.v=Math.min(t.v,3),this.sim.me={o:t,x:t.x,z:t.z,h:t.h,v:0,L:t.L,r:this.k[3]*1.14};else{if(this.cy=t.ty==="heli"?64:150,t.st!=="fly"&&(this.sim.launch(t),t.own=1),Math.hypot(t.x+70,t.z+35)>620){let e=Math.atan2(t.z+35,t.x+70),n=t.ty==="heli"?380:620;t.x=-70+Math.cos(e)*n,t.z=-35+Math.sin(e)*n,t.h=Math.atan2(t.z+35,-(t.x+70)),this.ch=t.h,t.y=this.cy+14}this.mode="water",t.ty==="heli"&&(this.fx.show(!0),this.fx.targets(t))}}leave(){let t=this.o;return t?(this.on==="drive"?(this.sim.attach(t),this.sim.me=null):(this.sim.release(t),this.fx.show(!1)),this.on=this.o=null,t):null}look(t,e){this.lx=qa(this.lx-t*.006,-2.6,2.6),this.ly=qa(this.ly+e*.004,-.3,.9),this.lt=1.3}pen(t,e,n){let s=this.o,r=Math.cos(n),o=-Math.sin(n),a=s.L*.47,l=this.k[3]*1.05,c=0;for(let[u,p]of[[a,l],[a,-l],[a,0],[-a,l],[-a,-l],[0,l],[0,-l]]){let b=t+r*u-o*p,m=e+o*u+r*p,g=this.T.road(b,m),d=g[1]?g[1].ty<=2?3:.7:0;(!g[1]||g[0]>d)&&(c+=Math.min(4,(g[1]?g[0]:9)-d)),this.T.wall(b,m)&&(c+=1.2);let v=Math.min(b+632,492-b,m+562,492-m);v<0&&(c-=v)}let h=Math.max(1,Math.round(s.L/(l*2))),f=l*1.02;for(let u=0;u<h;u++){let p=h<2?0:(u/(h-1)-.5)*(s.L-l*2),b=t+r*p,m=e+o*p,g=10+f-Math.hypot(b+4,m+16);g>0&&(c+=g);for(let d of this.posts){let v=d[2]+f-Math.hypot(b-d[0],m-d[1]);v>0&&(c+=v)}for(let d of this.T.stalls){if(Math.abs(d.x-b)>3||Math.abs(d.z-m)>3)continue;let v=.95+f-Math.hypot(b-d.x,m-d.z);v>0&&(c+=v)}for(let d of this.sim.V){if(d===s||Math.abs(d.x-b)>9||Math.abs(d.z-m)>9)continue;let v=Math.cos(d.h),x=-Math.sin(d.h),y=b-d.x,_=m-d.z,M=Math.abs(y*v+_*x)-d.L*.46,T=Math.abs(-y*x+_*v)-(Qx[d.k]||1),F=f-(M>0||T>0?Math.hypot(Math.max(0,M),Math.max(0,T)):Math.max(M,T));F>0&&(c+=F,this.hitV=d)}}return c}update(t){let e=this.o;if(!e)return;t=Math.min(t,.05),this.since+=t;let n=this.keys,s=Math.max(this.gas,n.w||n.arrowup?1:0),r=Math.max(this.brk,n.s||n.arrowdown?1:0),o=(n.d||n.arrowright?1:0)-(n.a||n.arrowleft?1:0),a=o||this.turn;if(this.st+=(a-this.st)*(1-Math.exp(-t*(o||this.k?.[4]==="bar"||this.on==="fly"?6:12))),!this.drag&&(this.lt=(this.lt||0)-t,this.lt<0)){let l=Math.exp(-t*2.4);this.lx*=l,this.ly*=l}if(this.bump*=Math.exp(-t*6),this.on==="drive"){let[l,c,h]=this.k,f=e.v;s&&(f+=c*s*(f<0?2.4:Math.max(0,1-f/l))*t),r&&(f=f>.15?Math.max(0,f-11*t):Math.max(e.k==="rick"?-1.4:-3.2,f-2.4*t)),!s&&!r&&(f-=Math.sign(f)*Math.min(Math.abs(f),(.7+Math.abs(f)*.1)*t));let u=this.st*(h+(.15-h)*qa(Math.abs(f)/l,0,1)),p=qa(f/(e.L*.62)*Math.tan(u),-2.1,2.1),b=e.h-p*t,m=Math.cos(b),g=-Math.sin(b),d=m*f*t,v=g*f*t;this.hitV=null;let x=this.pen(e.x,e.z,e.h),y=!1;if(Math.abs(f)>.01){for(let[R,k,B,z]of[[d,v,b,1],[d,v,e.h,1],[d,0,b,.97],[0,v,b,.97],[d,0,e.h,.97],[0,v,e.h,.97]]){if(z<1&&Math.hypot(R,k)<Math.abs(f)*t*.3)continue;let Y=this.pen(e.x+R,e.z+k,B);if(Y<.02||Y<x-5e-4){e.x+=R,e.z+=k,e.h=B,e.trip+=Math.hypot(R,k),z<1&&(f*=Math.exp(-t*2.2)),y=!0;break}}if(!y){let R=Math.abs(f);R>1.2&&(this.bump=Math.min(1,R/9),this.api.thud(R),this.hitV&&!this.hitV.own&&(this.hitV.v=0)),f=R>.8?-f*.24:0}}e.v=f,Object.assign(this.sim.me,{x:e.x,z:e.z,h:e.h,v:f});let _=this.api.tall();this.ch+=$l(e.h+(f<-.5,0)-this.ch)*(1-Math.exp(-t*(2.6+Math.abs(f)*.12)));let M=this.ch+Math.PI+this.lx,T=(4.4+e.L*1.12)*(_?1.16:1),F=2.5+e.L*.36+this.ly*6,w=T;for(;w>3&&this.T.wall(e.x+Math.cos(M)*w,e.z-Math.sin(M)*w);)w-=.5;this.cd=this.first?w:this.cd+(w-this.cd)*(1-Math.exp(-t*(w<this.cd?9:2)));let A=this.cd,U=this.bump*Math.sin(this.since*60)*.18;this.p.set(e.x+Math.cos(M)*A,F*(.55+.45*A/T)+(1-A/T)*2.6+U,e.z-Math.sin(M)*A);let H=3.4+e.L*.5;this.t.set(e.x-Math.cos(M)*H,1.35+(_?-.5:0),e.z+Math.sin(M)*H),this.dist=46,this.fov=46,this.focus=[e.x+Math.cos(e.h)*14,e.z-Math.sin(e.h)*14]}else{let l=e.ty==="heli",c=l?530:820,h=e.x+70,f=e.z+35,u=Math.hypot(h,f),p=Math.atan2(f,-h),b=this.st,m=$l(p-e.h);this.edge=u>c&&Math.abs(m)>.5,this.edge&&(b=-Math.sign(m)*1.05);let g=l?21:56;e.v+=(g-e.v)*(1-Math.exp(-t*.9)),this.ys=(this.ys||0)+(b-(this.ys||0))*(1-Math.exp(-t*2.6)),e.h-=this.ys*(l?.82:.36)*t,e.x+=Math.cos(e.h)*e.v*t,e.z-=Math.sin(e.h)*e.v*t,e.trip+=e.v*t,e.spin=t*24;let d=1-Math.exp(-t*1.4);e.y+=(this.cy-e.y)*(1-Math.exp(-t*.8)),e.bank+=(this.ys*(l?.34:.5)-e.bank)*d*2,e.pit+=((l?-.09:.02)-e.pit)*d,l&&(this.cool-=t,(this.fire||n[" "]||n.f)&&this.cool<=0&&(this.cool={water:.3,sky:.2,petal:.24}[this.mode],this.fx.fire(this.mode,e,M=>{this.score+=M.k?25:10,this.api.pop(M)}),this.api.shot(this.mode)));let v=this.api.tall();this.ch+=$l(e.h-this.ch)*(1-Math.exp(-t*2));let x=this.ch+Math.PI+this.lx,y=(l?31:80)*(v?1.25:1);this.p.set(e.x+Math.cos(x)*y,e.y+(l?13:22)+this.ly*y*.7,e.z-Math.sin(x)*y);let _=l?26:70;this.t.set(e.x-Math.cos(x)*_,e.y-(l?9:26),e.z+Math.sin(x)*_),this.dist=l?210:420,this.fov=46,this.focus=[e.x+Math.cos(e.h)*(l?90:200),e.z-Math.sin(e.h)*(l?90:200)]}this.first=0,this.cam.up.set(0,1,0),this.cam.position.copy(this.p),this.cam.lookAt(this.t)}},Qx={bus:1.6,truck:1.5,car:1.1,micro:1.15,amb:1.2,cng:.85,auto:.8,rick:.78,moto:.45};var je=Math.random,Zl=i=>i[je()*i.length|0],_i=new jt,$a=new be,Vu=new an,Gu=new Qi,jl=new W,Kl=new W,ty=new W(0,-1,0),Jl=["#ec4f8f","#f6c42f","#38b6a8","#5a8df0","#8f5fd0","#f0803c","#58c45c"],ey=["#d92f4f","#ef6f93","#f6a623","#ffd34d","#ffffff","#e4457a"],ny=()=>{let i=new Ot;return i.tint=1,i.blob(0,0,0,1.5,1.85,1.5,"#ffffff",0,2),i.cyl(0,-2.1,0,.22,.1,.3,7,"#ffffff"),i.tint=0,i.blob(-.55,.75,.95,.28,.38,.16,"#ffffff",0,1),i.box(0,-5.2,0,.05,3.1,.05,"#4b4668"),i.build(1)},iy=()=>{let i=new Ot,t=(e,n,s)=>{i.quad(n[0],n[1],n[2],n[3],e),i.quad(n[1],n[0],n[3],n[2],s)};i.tint=1,t("#ffffff",[[-1.7,0,0],[0,-1.7,0],[1.7,0,0],[0,1.7,0]],"#f2f2f2"),i.tint=0,t("#ffffff",[[-.6,0,.03],[0,-.6,.03],[.6,0,.03],[0,.6,.03]],"#ffffff"),i.box(0,-1.7,0,.08,3.4,.06,"#8a5a2e"),i.tint=1;for(let e=0;e<5;e++)i.box(Math.sin(e*1.3)*.25,-2.6-e*.85,0,.5-e*.05,.42,.04,e%2?"#ffffff":"#ffe9b0"),i.box(Math.sin(e*1.3+.6)*.2,-2.2-e*.85,0,.05,.5,.03,"#8a5a2e");return i.build(1)},sy=()=>{let i=new Ot;return i.tint=1,i.bev=.06,i.box(0,-.12,0,.42,.2,.34,"#ffffff"),i.build(1)},Za=class{constructor(t,e,n,s){this.scene=t,this.T=e,this.sim=n;let r=this.n=s?260:420,o={defs:{INST:1},dyn:1};this.pm=en(sy(),r,t,o),this.p=Array.from({length:r},()=>({t:0})),this.pi=0;for(let h=0;h<r;h++)Fe(this.pm,h,0,-99,0,0,.001);let a=this.nd=s?60:90,l=new qn(1,1).rotateX(-Math.PI/2),c=this.da=new En(new Float32Array(a*4),4);c.setUsage(Yn),l.setAttribute("iA",c),this.dm=new xi(l,new ke({...Ni,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uN:ve.uN},vertexShader:"attribute vec4 iA;varying vec4 a;varying vec2 v;void main(){a=iA;v=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec4 a;varying vec2 v;uniform float uN;void main(){float s=fract(a.a)*50.,k=floor(a.a)/20.,t=atan(v.y,v.x),r=length(v);float e=.52+.13*sin(t*3.+s)+.10*sin(t*7.-s*2.)+.09*sin(t*11.+s*3.);float d=1.-smoothstep(e-.03,e+.03,r);for(int i=0;i<5;i++){float q=s+float(i)*1.9;d=max(d,1.-smoothstep(.05,.075,length(v-vec2(cos(q),sin(q))*(.72+.18*sin(q*5.)))));}if(d*k<.01)discard;gl_FragColor=vec4(a.rgb*mix(1.,.42,uN),d*k*.86);}"}),a),this.dm.frustumCulled=!1,this.dm.renderOrder=4,this.dm.instanceMatrix.setUsage(Yn),t.add(this.dm),this.d=Array.from({length:a},()=>({t:0})),this.di=0,this.shots=[],this.bm=en(ny(),12,t,o),this.km=en(iy(),6,t,o),this.tg=[],this.ray=new xr,this.show(!1),this.live=0}show(t){this.on=t,this.bm.visible=this.km.visible=!1,t||(this.tg=[],this.shots=[])}targets(t){this.bm.visible=this.km.visible=!0;for(let e=0;e<18;e++)this.tg.push(this.fresh({i:e,k:e>11},t,1))}fresh(t,e,n){let s=e.h+(je()-.5)*(n?3.6:2.4),r=80+je()*190,o=e.x+Math.cos(s)*r,a=e.z-Math.sin(s)*r,l=Math.hypot(o+70,a+35);l>520&&(o=-70+(o+70)/l*500*Math.sqrt(je()),a=-35+(a+35)/l*500*Math.sqrt(je())),Object.assign(t,{x:o,z:a,y:e.y+(je()-.5)*9,a:je()*6.283,s:.2,dead:0});let c=t.k?this.km:this.bm,h=t.k?t.i-12:t.i;return _i.set(Zl(Jl)),c.geometry.attributes.iCol.setXYZ(h,_i.r,_i.g,_i.b),c.geometry.attributes.iCol.needsUpdate=!0,t}bits(t,e,n,s,r,o){for(let a=0;a<s;a++){let l=this.p[this.pi],c=_i.set(Zl(r));this.pm.geometry.attributes.iCol.setXYZ(this.pi,c.r,c.g,c.b),this.pi=(this.pi+1)%this.n;let h=je()*6.283,f=(o.v||6)*(.35+je()*.75);Object.assign(l,{t:(o.t||1)*(.7+je()*.5),T:1,x:t+(je()-.5)*(o.w||0),y:e+(je()-.5)*(o.w||0)*.4,z:n+(je()-.5)*(o.w||0),vx:Math.cos(h)*f+(o.vx||0),vz:Math.sin(h)*f+(o.vz||0),vy:(o.vy||0)*(.6+je()*.7),g:o.g??16,fl:o.fl||0,s:(o.s||1)*(.7+je()*.6),a:je()*6,b:je()*6,fy:o.fy??.25})}this.pm.geometry.attributes.iCol.needsUpdate=!0,this.live=1}top(t,e,n){this.ray.set(jl.set(t,n,e),ty),this.ray.far=n;let s=this.ray.intersectObjects(this.T.blocks,!1)[0];return s?s.point.y+.06:.2}fire(t,e,n){let s=Math.cos(e.h),r=-Math.sin(e.h);if(t==="water"){let a=()=>(je()-.5)*9,l=e.x+s*(e.v*1.5+22)+a(),c=e.z+r*(e.v*1.5+22)+a(),h=this.top(l,c,e.y-4);this.shots.push({k:"w",t:0,T:1.5*Math.sqrt(Math.max(.2,(e.y-h)/e.y)),a:[e.x+s*3,e.y-1,e.z+r*3],b:[l,h,c],col:Zl(Jl)})}else if(t==="petal")this.bits(e.x-s*2,e.y-2,e.z-r*2,13,ey,{v:5,w:7,vx:s*e.v*.55,vz:r*e.v*.55,vy:1,g:2.4,fl:1,t:11,s:1.7});else{let o=null,a=1e9;for(let h of this.tg){if(h.dead)continue;let f=h.x-e.x,u=h.z-e.z,p=Math.hypot(f,u),b=(f*s+u*r)/p;p<190&&b>.86&&p*(1.5-b)<a&&(a=p*(1.5-b),o=h)}let l=o?0:170,c=o?null:[e.x+s*l,e.y+6,e.z+r*l];this.shots.push({k:"t",t:0,T:o?Math.max(.12,Math.hypot(o.x-e.x,o.z-e.z)/260):.65,a:[e.x+s*4,e.y,e.z+r*4],b:c,to:o,cb:n})}this.live=1}hit(t){if(t.k==="w"){let[e,n,s]=t.b;this.bits(e,n+.3,s,14,[t.col,t.col,"#dff4ff"],{v:7,vy:8,t:.8,s:1.1,g:20,fy:n});let r=this.d[this.di],o=_i.set(t.col);Object.assign(r,{t:26,r:je()*.98+.01,i:this.di}),this.da.setXYZ(this.di,o.r,o.g,o.b),Fe(this.dm,this.di,e,n+.03+this.di*9e-4,s,je()*6,6.5+je()*4),this.dm.instanceMatrix.needsUpdate=!0,this.di=(this.di+1)%this.nd}else if(t.to&&!t.to.dead){let e=t.to;e.dead=1.6,this.bits(e.x,e.y,e.z,20,Jl,{v:9,vy:7,t:1.3,g:9,fl:.5,s:1.5}),t.cb&&t.cb(e)}}step(t,e,n){let s=this.sim.time,r=0;for(let c of this.shots)c.t+=t,c.t>=c.T&&(this.hit(c),c.dead=1);this.shots.length&&(this.shots=this.shots.filter(c=>!c.dead),r=1);let o=0;for(let c of this.p){if(c.t>0){if(r=1,c.t-=t,c.t<=0){Fe(this.pm,o,0,-99,0,0,.001),o++;continue}if(c.vy-=c.g*t,c.fl){c.vy=Math.max(c.vy,-4.6);let f=Math.exp(-t*1.3);c.vx=c.vx*f+Math.sin(s*2+c.a)*t*5*c.fl,c.vz=c.vz*f+Math.cos(s*1.7+c.b)*t*5*c.fl}c.y>c.fy||c.vy>0?(c.x+=c.vx*t,c.y+=c.vy*t,c.z+=c.vz*t,c.a+=t*(c.fl?2.4:7),c.b+=t*3):(c.y=c.fy,c.a=c.b=0);let h=c.s*Math.min(1,c.t*2.4);$a.compose(jl.set(c.x,c.y,c.z),Vu.setFromEuler(Gu.set(c.a,c.b,c.a*.6)),Kl.set(h,h*(c.fl?.3:1),h)),this.pm.setMatrixAt(o,$a)}o++}let a=this.n-1;for(let c of this.shots){let h=c.t/c.T,f=c.to?[c.to.x,c.to.y,c.to.z]:c.b,u=c.k==="w",p=c.a[0]+(f[0]-c.a[0])*h,b=c.a[2]+(f[2]-c.a[2])*h,m=c.a[1]+(f[1]-c.a[1])*(u?h*h:h);_i.set(u?c.col:"#ffe27a"),this.pm.geometry.attributes.iCol.setXYZ(a,_i.r,_i.g,_i.b);let g=Math.atan2(-(f[2]-c.a[2]),f[0]-c.a[0]);$a.compose(jl.set(p,m,b),Vu.setFromEuler(Gu.set(0,g,0)),u?Kl.set(2.8,4.4,3.4):Kl.set(13,.8,1)),this.pm.setMatrixAt(a,$a),this.p[a].t=.02,a--}this.shots.length&&(this.pm.geometry.attributes.iCol.needsUpdate=!0),this.pm.visible=r||this.live,this.live=r,this.pm.visible&&(this.pm.instanceMatrix.needsUpdate=!0);let l=0;for(let c of this.d)c.t>0&&(c.t-=t,l=1,this.da.setW(c.i,Math.floor(20*Math.max(0,Math.min(1,c.t/5)))+c.r));if(this.dm.visible=!!l,l&&(this.da.needsUpdate=!0),e&&this.tg.length){for(let c of this.tg){c.dead?(c.dead-=t,c.dead<=0&&this.fresh(c,e)):Math.hypot(c.x-e.x,c.z-e.z)>310&&this.fresh(c,e),c.s=c.dead?0:Math.min(1,c.s+t*1.5);let h=c.k?this.km:this.bm,f=c.k?c.i-12:c.i;c.k&&(c.x+=Math.cos(s*.5+c.a)*t*7,c.z+=Math.sin(s*.43+c.a)*t*7);let u=c.y+Math.sin(s*(c.k?1.5:.8)+c.a)*(c.k?2.4:1.1),p=Math.atan2(n.x-c.x,n.z-c.z);c.dead?Fe(h,f,0,-99,0,0,.001):Fe(h,f,c.x,u,c.z,p+(c.k?Math.sin(s*2+c.a)*.4:0),(c.k?1.75:1.6)*c.s)}this.bm.instanceMatrix.needsUpdate=this.km.instanceMatrix.needsUpdate=!0}}};we.enabled=!1;var Ct=i=>document.querySelector(i),jn=i=>[...document.querySelectorAll(i)],Re=document.documentElement,Pr=matchMedia("(pointer:coarse)").matches,ja=Math.min(innerWidth,innerHeight)<620,ki=Pr||ja,Mi=matchMedia("(prefers-reduced-motion:reduce)").matches,zs=(i,t)=>{try{return localStorage.getItem(i)||t}catch{return t}},Cr=(i,t)=>{try{localStorage.setItem(i,t)}catch{}},xo=zs("town-lang","bn"),gt=(i,t)=>xo==="bn"?i:t,me=i=>xo==="bn"?Fn(i):String(i),Fi=Ct("#stage"),Pn=Ct("#c"),Ka=Ct("#load"),ry=23.80695,oy=90.36865,os=i=>{try{/fardinraafi\.com$/.test(location.hostname)&&navigator.sendBeacon&&navigator.sendBeacon("/api/track",new Blob([JSON.stringify({e:i})],{type:"application/json"}))}catch{}},yo=null;try{yo=Pn.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"})}catch{}yo?ay().catch(i=>{console.error(i),Re.classList.add("no3d"),Ka.remove()}):(Re.classList.add("no3d"),Ka.remove());async function ay(){let i=document.fonts?Promise.race([Promise.all(['700 40px "Hind Siliguri"','600 40px "Hind Siliguri"'].map(S=>document.fonts.load(S,"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6 Mirpur"))),new Promise(S=>setTimeout(S,4e3))]):0,t=await(await fetch(Pn.dataset.src)).json();await i,await new Promise(S=>setTimeout(S,30));let e=new Qr({canvas:Pn,context:yo,antialias:!1});e.outputColorSpace=ni,e.info.autoReset=!0,e.shadowMap.enabled=!0,e.shadowMap.type=va,e.shadowMap.autoUpdate=!1;let n=new ws,s=new Mn(32,1,2,4e3),r=new jt("#f3ecdc"),o=new jt("#0f1329");n.background=r.clone();let a=new ba("#ffffff",Math.PI);a.position.set(-420,620,380),a.target.position.set(-70,0,-35),a.castShadow=!0;let l=a.shadow.camera;l.left=-760,l.right=760,l.top=620,l.bottom=-620,l.near=50,l.far=1700,a.shadow.mapSize.set(ki?2048:4096,ki?2048:4096),a.shadow.bias=-6e-4,a.shadow.normalBias=.9,n.add(a,a.target);let c=zu(n,t,ki),h=new Fa(n,c,t,ki),f=new Ta(e,0),u=ki;{let S=yo.getExtension("WEBGL_debug_renderer_info"),C=S?String(yo.getParameter(S.UNMASKED_RENDERER_WEBGL)):"";ki||(u=!/nvidia|geforce|rtx|radeon rx|apple m|apple gpu|arc\(tm\)|arc a/i.test(C))}f.aa(u?0:4),f.aoOK=!matchMedia("(pointer: coarse)").matches;{let S=new pr(e),C=new ws;C.add(new xe(new xa(50,32,24),new ke({side:mn,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;void main(){vec3 d=normalize(p);vec3 c=mix(mix(vec3(.62,.55,.47),vec3(.40,.37,.36),clamp(-d.y*1.4,0.,1.)),mix(vec3(.96,.93,.85),vec3(.36,.60,.90),pow(clamp(d.y,0.,1.),.55)),smoothstep(-.05,.05,d.y));c+=vec3(1.,.86,.6)*2.5*smoothstep(.93,1.,dot(d,normalize(vec3(-350.,620.,415.))));gl_FragColor=vec4(c,1.);}"}))),n.environment=S.fromScene(C,.02).texture,S.dispose()}let p=!0,b=S=>{p=S,f.bloom=S,ve.uHQ.value=S?1:0,a.shadow.radius=S?2.4:1,a.shadow.bias=S?-.0016:-6e-4,a.shadow.normalBias=S?1.6:.9,e.shadowMap.needsUpdate=!0;let C=Ct("#b-hq");C&&(C.setAttribute("aria-pressed",S),C.dataset.q=S?"HD":"SD"),q=1};{let S=new xe(new qn(1900,1850).rotateX(-Math.PI/2),new ke({transparent:!0,depthWrite:!1,uniforms:{uN:ve.uN},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float uN;void main(){vec2 q=max(abs(v)-vec2(.60,.58),0.);float d=1.-smoothstep(0.,.17,length(q));gl_FragColor=vec4(mix(vec3(.52,.46,.42),vec3(.03,.04,.10),uN),d*.36);}",blending:yr,blendSrc:Ki,blendDst:Ji,blendSrcAlpha:br,blendDstAlpha:Ts}));S.position.set(-55,-27.5,-18),S.renderOrder=-20,n.add(S)}let m=new Ea(s,Pn);Object.assign(m,{enableDamping:!0,dampingFactor:.08,minDistance:16,maxDistance:2300,maxPolarAngle:1.47,minPolarAngle:.05,zoomSpeed:1.1,rotateSpeed:.55,panSpeed:.9,screenSpacePanning:!1,zoomToCursor:!1}),m.mouseButtons={LEFT:ri.ROTATE,MIDDLE:ri.DOLLY,RIGHT:ri.PAN},m.touches={ONE:yi.ROTATE,TWO:yi.DOLLY_PAN};let g=0,d=0,v=0;Fi.addEventListener("wheel",S=>{if(S.target!==Pn||(S.preventDefault(),S.stopPropagation(),z.on))return;let C=Math.max(-160,Math.min(160,S.deltaY*(S.deltaMode?32:1)));if(R.on){R.wh=Math.max(-2.2,Math.min(2.2,(R.wh||0)-C*.012));return}ut&&!ut.b.live&&(ut=null,m.enabled=!0);let K=Fi.getBoundingClientRect();d=S.clientX-K.left,v=S.clientY-K.top,g=Math.max(-1.4,Math.min(1.4,g+C*.0017)),Re.classList.add("used")},{capture:!0,passive:!1});let x=1,y=1,_=1,M=Math.min(devicePixelRatio||1,ki?1.75:2),T=(S,C,K,xt,yt,X)=>{let Et=xt*Math.PI/180,Mt=yt*Math.PI/180;return{t:new W(S,C,K),p:new W(S+Math.sin(Et)*Math.cos(Mt)*X,C+Math.sin(Mt)*X,K+Math.cos(Et)*Math.cos(Mt)*X)}},F=()=>Math.max(1,1.28/(x/y)),w=()=>T(x/y<.8?-14:-34,0,x/y<.8?-30:-46,30,x/y<.8?44:35,430*(x/y<.8?1.35:Math.max(1,1.6/(x/y)))),A=()=>T(x/y>1.3?-118:-70,0,x/y<.8?-60:34,24,x/y<.8?46:39,1760*(x/y<.8?Math.min(1.16,F()):F())),U=()=>{let S=Fi.getBoundingClientRect();x=Math.max(1,S.width),y=Math.max(1,Fi.clientHeight),s.aspect=x/y,s.updateProjectionMatrix(),e.setPixelRatio(_),e.setSize(x,y,!1),f.size(Math.round(x*_),Math.round(y*_),_),q=1},H=()=>{try{let S=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZone:"Asia/Dhaka"}).format(new Date).split(":");return[+S[0],+S[1]]}catch{return[10,10]}},R=new Ga(n,c,h,t,s,{lite:ki,bn:Fn,dhaka:H,hud:()=>O(),posts:t.posts||[]}),k=new Xa,B=new Za(n,c,h,ki),z=new Ya(c,h,s,B,{posts:t.posts||[],tall:()=>x/y<.8,thud:S=>k.thud(S),shot:S=>k.shot(S),pop:S=>{k.pop(),In(S,"+"+me(S.k?25:10))}}),Y=()=>R.on||z.on,q=1;_=M,U(),b(p);{let S=Ct("#b-hq");S&&(S.onclick=()=>b(!p))}addEventListener("resize",U);let J=A();s.position.copy(J.p),m.target.copy(J.t),m.update();let ht=!0,bt=0,ut=null,nt=(S,C=1500,K)=>{ut={a:{t:m.target.clone(),p:s.position.clone()},b:S,k:0,ms:Mi?1:C,cb:K},m.enabled=!1},_t=S=>S<.5?4*S*S*S:1-Math.pow(-2*S+2,3)/2,kt=()=>{try{return+new Intl.DateTimeFormat("en-GB",{hour:"numeric",hourCycle:"h23",timeZone:"Asia/Dhaka"}).format(new Date)}catch{return 12}},Dt=0,Rt=0,Gt=(S,C)=>{Rt=S?1:0,C&&(Dt=Rt),Re.classList.toggle("night",!!S),Ct("#b-day").setAttribute("aria-pressed",!!S),q=1};Gt(0,1);let te=Ct("#live"),Yt="",ie=()=>{let S=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Dhaka"}).format(new Date),[C]=h.nextTrain(),K=C<=0?gt("\u099F\u09CD\u09B0\u09C7\u09A8 \u098F\u0996\u09A8 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7","train at the platform"):gt(`\u09AA\u09B0\u09C7\u09B0 \u09AE\u09C7\u099F\u09CD\u09B0\u09CB ${Fn(Math.round(C))} \u09B8\u09C7\u0995\u09C7\u09A8\u09CD\u09A1\u09C7`,`next metro in ${Math.round(C)} s`);te.textContent=gt(`\u09A2\u09BE\u0995\u09BE\u09AF\u09BC \u098F\u0996\u09A8 ${Fn(S)}, \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09AF\u09BC ${Fn(h.V.length)}\u099F\u09BF \u0997\u09BE\u09A1\u09BC\u09BF \u0993 ${Fn(h.P.length)} \u099C\u09A8 \u09AE\u09BE\u09A8\u09C1\u09B7, ${K}`,`${S} in Dhaka, ${h.V.length} vehicles and ${h.P.length} people out, ${K}`)};setInterval(()=>{Mo&&ie()},1e3);let ot=Ct("#marks"),Ce=$n.map(S=>{let C=document.createElement("button");return C.className="mk",C.type="button",C.innerHTML=`<i>${Fn(S.n)}</i><span></span>`,C.onclick=()=>wi(S.id),ot.append(C),{l:S,b:C,v:new W(S.x,S.h,S.z)}}),$t=()=>Ce.forEach(S=>{S.b.lastChild.textContent=gt(...S.l.t),S.b.setAttribute("aria-label",S.l.t.join(", "))}),Nt=new W,vt=null,ee=!1,ae=Ct("#card"),N=new Set(JSON.parse(zs("town-dogs","[]")||"[]")),L=new W,at=(S,C)=>{let K=c.near(S,C,c.edges.filter(xt=>xt.n>=0),30);return K[1]&&K[0]<6?c.names[K[1].n]:null},wt=(S,C)=>{let K=null,xt=1e9;for(let yt of $n){let X=Math.hypot(yt.x-S,yt.z-C);X<xt&&(xt=X,K=yt)}return[K,xt]},St=(S,C)=>`<div><dt>${S}</dt><dd>${C}</dd></div>`,Tt=0,Ht="";function Ut(S){if(!vt)return;let C=vt,K,xt="",yt=[],X="",Et="",Mt="",It=at(C.x,C.z),[Wt,Zt]=wt(C.x,C.z),Ae=It?gt(It[0]||It[1],It[1]):gt(Bt(Wt.t[0])+" \u0995\u09BE\u099B\u09C7","near "+Wt.t[1]);if(C.kind==="v"){let ge=vi[C.k];K=gt(ge[0],ge[1]),X=`<p class="plate" style="background:${C.plate[2]};color:${C.plate[3]}"><span>${C.plate[0]}</span><b>${C.plate[1]}</b></p>`;let Xe=Math.round(C.v*3.6);yt=[[gt("\u0997\u09A4\u09BF","Speed"),`<b id="spd">${me(Xe)}</b> ${gt("\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE","km/h")}`],[gt("\u098F\u0996\u09A8 \u0986\u099B\u09C7","Now on"),Ae],[gt("\u09AF\u09BE\u099A\u09CD\u099B\u09C7","Heading for"),C.to?gt(C.to[1],C.to[2]):C.dst>=0&&c.names[C.dst]?gt(c.names[C.dst][0]||c.names[C.dst][1],c.names[C.dst][1]):gt("\u09AA\u09BE\u09B6\u09C7\u09B0 \u0997\u09B2\u09BF","a side lane")],[gt("\u09AF\u09BE\u09A4\u09CD\u09B0\u09C0","On board"),me(C.pax)],[gt("\u099A\u09B2\u09C7\u099B\u09C7","Travelled"),Xt(C.trip)]],xt=Xe<1?gt("\u099C\u09CD\u09AF\u09BE\u09AE\u09C7 \u09A6\u09BE\u0981\u09A1\u09BC\u09BF\u09AF\u09BC\u09C7","stuck in traffic"):gt("\u099A\u09B2\u099B\u09C7","moving")}else if(C.kind==="p")K=gt("\u09AA\u09A5\u099A\u09BE\u09B0\u09C0","Passer-by"),xt=gt(...C.act),yt=[[gt("\u098F\u0996\u09A8 \u0986\u099B\u09C7\u09A8","Now on"),Ae],[gt("\u09B9\u09C7\u0981\u099F\u09C7\u099B\u09C7\u09A8","Walked"),Xt(C.trip)]];else if(C.kind==="d")K=gt(C.n[0],C.n[1]),xt=gt(...C.acts[C.st]),yt=[[gt("\u098F\u09B2\u09BE\u0995\u09BE","Patch"),gt(Wt.t[0],Wt.t[1])],[gt("\u0998\u09C1\u09B0\u09C7\u099B\u09C7","Wandered"),Xt(C.trip)],[gt("\u0995\u09C1\u0995\u09C1\u09B0 \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8","Dogs found"),`${me(N.size)} / ${me(9)}`]],N.size===9&&(xt=gt("\u09B8\u09AC\u09BE\u0987\u0995\u09C7 \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8! \u09AA\u09BE\u09A1\u09BC\u09BE\u09B0 \u0995\u09C1\u0995\u09C1\u09B0\u09C7\u09B0\u09BE \u0986\u09AA\u09A8\u09BE\u0995\u09C7 \u099A\u09BF\u09A8\u09C7 \u09AB\u09C7\u09B2\u09C7\u099B\u09C7\u0964","You found all nine. The whole para knows you now."));else if(C.kind==="s"){let ge=C.q,Xe=t.kinds[ge[2]];K=gt(ge[3]||ge[4],ge[4]||ge[3]),xt=ge[3]&&ge[4]?gt(ge[4],ge[3]):"",yt=[[gt("\u09A7\u09B0\u09A8","Type"),gt(Xe[0],Xe[1])],[gt("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Road"),Ae]],Et=gt("\u09A8\u09BE\u09AE\u099F\u09BE \u0993\u09AA\u09C7\u09A8\u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u099F\u09AE\u09CD\u09AF\u09BE\u09AA \u09A5\u09C7\u0995\u09C7 \u09A8\u09C7\u0993\u09AF\u09BC\u09BE\u0964 \u09A6\u09CB\u0995\u09BE\u09A8 \u09AC\u09A6\u09B2\u09C7 \u0997\u09BF\u09AF\u09BC\u09C7 \u09A5\u09BE\u0995\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964","The name comes from OpenStreetMap. The shop may have changed since.")}else if(C.kind==="h")K=gt(C.n[0],C.n[1]),xt=gt(C.n[2],C.n[3]),yt=[[gt("\u09AB\u09C1\u099F\u09AA\u09BE\u09A4","Footpath"),Ae]],Et=gt("\u09A6\u09CB\u0995\u09BE\u09A8\u0997\u09C1\u09B2\u09CB \u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6-\u098F\u09B0 \u09AB\u09C1\u099F\u09AA\u09BE\u09A4\u09C7\u09B0 \u09AE\u09A4\u09CB \u0995\u09B0\u09C7 \u09B8\u09BE\u099C\u09BE\u09A8\u09CB, \u0995\u09CB\u09A8\u09CB \u09A8\u09BF\u09B0\u09CD\u09A6\u09BF\u09B7\u09CD\u099F \u09A6\u09CB\u0995\u09BE\u09A8 \u09A8\u09AF\u09BC\u0964","Set out the way the Mirpur 10 footpath looks, not a particular stall.");else if(C.kind==="a"){K=gt(...C.op),xt=C.st==="fly"?gt(...C.job):gt("\u09A8\u09C7\u09AE\u09C7 \u0997\u09C7\u099B\u09C7","landed");let ge=[["\u09AA\u09C2\u09B0\u09CD\u09AC","east"],["\u0989\u09A4\u09CD\u09A4\u09B0-\u09AA\u09C2\u09B0\u09CD\u09AC","north-east"],["\u0989\u09A4\u09CD\u09A4\u09B0","north"],["\u0989\u09A4\u09CD\u09A4\u09B0-\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","north-west"],["\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","west"],["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3-\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","south-west"],["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3","south"],["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3-\u09AA\u09C2\u09B0\u09CD\u09AC","south-east"]][(Math.round(C.h/.7854)%8+8)%8];X=`<p class="plate" style="background:${C.col};color:#fff"><span>${gt("\u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09C7\u09B6\u09A8","Registration")} *</span><b>${C.reg}</b></p>`,yt=[[gt("\u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),`${me(Math.round(C.y))} ${gt("\u09AE\u09BF","m")}`],[gt("\u0997\u09A4\u09BF","Speed"),`${me(Math.round(C.v*3.6))} ${gt("\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE","km/h")}`],[gt("\u09AF\u09BE\u099A\u09CD\u099B\u09C7","Heading"),gt(...ge)],...C.crew.map(Xe=>[gt(Xe[0],Xe[1]),`${gt(Xe[2],Xe[3])}<small>${gt("\u09AC\u09CD\u09AF\u09BE\u099C","Badge")} ${xo==="bn"?Xe[4]:Xe[4].replace(/[০-৯]/g,zr=>"\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF".indexOf(zr))}</small>`])],Et=gt("* \u0995\u09BE\u09B2\u09CD\u09AA\u09A8\u09BF\u0995\u0964 \u09A8\u09BE\u09AE, \u09AC\u09CD\u09AF\u09BE\u099C \u0986\u09B0 \u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09C7\u09B6\u09A8 \u09A8\u09AE\u09CD\u09AC\u09B0 \u09AC\u09BE\u09A8\u09BE\u09A8\u09CB, \u09AC\u09BE\u09B8\u09CD\u09A4\u09AC\u09C7\u09B0 \u0995\u09BE\u09B0\u0993 \u09A8\u09AF\u09BC\u0964","* Fictional (kalponik). Names, badges and registration are made up and belong to no real person or aircraft.")}else K=gt("\u09AE\u09C7\u099F\u09CD\u09B0\u09CB\u09B0\u09C7\u09B2, \u098F\u09AE\u0986\u09B0\u099F\u09BF \u09B2\u09BE\u0987\u09A8 \u09EC","Metro, MRT Line 6"),xt=C.st==="dwell"?gt("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7 \u09A6\u09BE\u0981\u09A1\u09BC\u09BF\u09AF\u09BC\u09C7","stopped at Mirpur 10"):gt("\u099A\u09B2\u099B\u09C7","moving"),yt=[[gt("\u0997\u09A4\u09BF","Speed"),`<b>${me(Math.round(C.v*3.6))}</b> ${gt("\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE","km/h")}`],[gt("\u09AF\u09BE\u099A\u09CD\u099B\u09C7","Heading for"),C.dir>0?gt("\u0995\u09BE\u099C\u09C0\u09AA\u09BE\u09A1\u09BC\u09BE","Kazipara"):gt("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E7","Mirpur 11")],[gt("\u09AF\u09BE\u09A4\u09CD\u09B0\u09C0","On board"),me(C.pax)]],Mt=`<div class="bogie"><p>${gt("\u0995\u09CB\u09A8 \u0995\u09CB\u099A\u09C7 \u0989\u09A0\u09AC\u09C7\u09A8?","Which coach?")}</p><button type="button" data-cab>${gt("\u099A\u09BE\u09B2\u0995","Driver")}</button>${[1,2,3,4,5,6].map(ge=>`<button type="button" data-n="${ge}"${ge===1?' class="w"':""}>${me(ge)}</button>`).join("")}</div>`;let Ie=`${X}<h2>${K}</h2><p class="st">${xt}</p><dl>${yt.map(ge=>St(...ge)).join("")}</dl>${Mt}${Et?`<p class="note">${Et}</p>`:""}`,De=C.kind==="t"?Ie.replace(/<b>.*?<\/b>/,""):Ie;if(C.kind!=="t"||Ht!==De)Ct("#card-b").innerHTML=Ie,Ht=De;else{let ge=Ct("#card-b dd b"),Xe=Ie.match(/<dd><b>(.*?)<\/b>/);ge&&Xe&&(ge.textContent=Xe[1])}Ct("#c-follow").hidden=C.kind==="s"||C.kind==="h"||R.on;{let ge=Ct("#c-drive"),Xe=C.kind==="v"||C.kind==="a"&&C.st==="fly";ge.hidden=!Xe,Xe&&(ge.textContent=C.kind==="a"?gt("\u0993\u09A1\u09BC\u09BE\u09A8","Fly it"):gt("\u099A\u09BE\u09B2\u09BE\u09A8","Drive"))}Ct("#c-follow").textContent=ee?gt("\u099B\u09C7\u09A1\u09BC\u09C7 \u09A6\u09BF\u09A8","Stop following"):gt("\u09AA\u09BF\u099B\u09C1 \u09A8\u09BF\u09A8","Follow"),Ct("#c-next").textContent=gt("\u09AA\u09B0\u09C7\u09B0\u099F\u09BF","Next")}let Bt=S=>S+(/[০-৯]$/.test(S)?"-\u098F\u09B0":/[ািীুূৃেৈোৌঅ-ঔ]$/.test(S)?"\u09B0":"\u09C7\u09B0"),Xt=S=>S<1e3?`${me(Math.round(S))} ${gt("\u09AE\u09BF","m")}`:`${me((S/1e3).toFixed(1))} ${gt("\u0995\u09BF\u09AE\u09BF","km")}`;Ct("#card-b").addEventListener("click",S=>{let C=S.target.closest("button");if(!C||!vt)return;let K=vt;C.dataset.n?et("coach",{train:K,n:+C.dataset.n}):et("cab",{train:K})});function P(S,C=!0){if(un&&fi(!0),Ge(!1),Ht="",vt=S,ae.hidden=!S,Re.classList.toggle("carded",!!S),!S){ee=!1;return}if(S.kind==="d"&&!N.has(S.id)&&(N.add(S.id),Cr("town-dogs",JSON.stringify([...N])),E()),S.kind==="s"||S.kind==="h"){if(ee=!1,!R.on){let K=S.kind==="s"?[S.nx,S.nz]:[Math.cos(S.h),-Math.sin(S.h)],xt=S.kind==="s"?S.y:1.2,yt=S.kind==="s"?17:10,X=S.kind==="s"?.32:.5;nt({t:new W(S.x,xt,S.z),p:new W(S.x+(K[0]+K[1]*X)*yt,xt+yt*.34,S.z+(K[1]-K[0]*X)*yt)},1300)}}else I(C&&!R.on);Ut()}function I(S){if(ee=S&&!!vt,ee){let C=vt,K=(C.y||0)+1.4,xt=C.kind==="a"?C.ty==="heli"?52:120:C.kind==="t"?95:C.kind==="v"?C.k==="bus"||C.k==="truck"?42:26:C.kind==="d"?14:18;x/y<.8&&(C.kind==="a"||C.kind==="t")&&(xt*=1.55),ht=!0;let yt=C.kind==="a"?C.h+2.3:C.kind==="t"?C.h+2.5:C.h+Math.PI+.42,X=new W(Math.cos(yt),0,-Math.sin(yt)),Et=C.kind==="a"?.36:C.kind==="t"?.42:.52,Mt={t:new W(C.x,K,C.z),p:new W(C.x+X.x*Math.cos(Et)*xt,K+Math.sin(Et)*xt,C.z+X.z*Math.cos(Et)*xt)};Mt.live=C,nt(Mt,1300)}Ut()}Ct("#c-follow").onclick=()=>I(!ee),Ct("#c-drive").onclick=()=>{vt&&Lt(vt)},Ct("#c-close").onclick=()=>P(null),Ct("#c-next").onclick=Z;function Z(){if(!vt)return P(h.V.find(xt=>xt.k==="rick"&&xt.v>1)||h.V[0]);let S=vt.kind==="v"?h.V:vt.kind==="p"?h.P:vt.kind==="d"?h.dogs:vt.kind==="s"?c.shops:vt.kind==="h"?c.stalls:vt.kind==="a"?h.air.filter(xt=>xt.st==="fly"||xt===vt):h.trains.filter(xt=>xt.st!=="wait");if(!S.length)return;let C=S.indexOf(vt),K=vt.kind==="v"?vt.k:0;for(let xt=1;xt<=S.length;xt++){let yt=S[(C+xt)%S.length];if(!K||yt.k===K){P(yt);return}}}let E=()=>{Ct("#b-dog b").textContent=`${me(N.size)}/${me(9)}`,Ct("#b-dog").setAttribute("aria-label",gt(`\u09AA\u09A5\u09C7\u09B0 \u0995\u09C1\u0995\u09C1\u09B0 \u0996\u09C1\u0981\u099C\u09C1\u09A8, \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8 ${N.size} / \u09EF`,`Find the street dogs, ${N.size} of 9 found`))};Ct("#b-dog").onclick=()=>{let S=h.dogs.filter(C=>!N.has(C.id));P((S.length?S:h.dogs)[Math.random()*(S.length||9)|0])};let V=Ct("#veil"),$=Ct("#ride"),G=0,j=S=>{Ge(!1),V.classList.add("on"),clearTimeout(G),G=setTimeout(()=>{S(),G=setTimeout(()=>V.classList.remove("on"),140)},Mi?30:280)};function et(S,C={}){j(()=>{P(null),un&&fi(!0),z.on&&qt(),ut=null,ee=!1,m.enabled=!1,Ct("#go-walk").hidden=!0,Me.visible=!1,R.enter(S,C),Re.classList.add("inside"),Re.dataset.in=S,hs.hidden=!0,O(),history.replaceState(null,"","#"+{coach:"coach",cab:"driver",station:"station",street:"footpath"}[S])}),os("tool:town-"+S)}function mt(){if(z.on)return Jt();j(()=>{let S=R.on,C=R.tr,K=R.leave();Re.classList.remove("inside"),delete Re.dataset.in,P(null),s.up.set(0,1,0),m.enabled=!0;let xt=S==="coach"||S==="cab"?T(C.x,13,C.z,58,26,150):S==="station"?T(c.st.cx,6,c.st.cz,58,28,190):T(K.x,0,K.z,28,40,120);m.target.copy(xt.t),s.position.copy(xt.p),ht=!0,history.replaceState(null,"",location.pathname),O()})}let rt=null,Q=(S,C,K,xt,yt="")=>`<button type="button" data-k="${S}"${xt!==void 0?` aria-pressed="${!!xt}"`:""}${yt?` class="${yt}"`:""}>${gt(C,K)}</button>`;function O(){if(z.on){$.hidden=!1,$.innerHTML=Q("x",z.on==="fly"?"\u09AE\u09CD\u09AF\u09BE\u09AA\u09C7 \u09AB\u09BF\u09B0\u09C1\u09A8":"\u09A8\u09C7\u09AE\u09C7 \u09AF\u09BE\u09A8",z.on==="fly"?"Back to the map":"Get out",void 0,"out"),Ct("#p-gas span").textContent=z.o.k==="rick"?gt("\u09AA\u09CD\u09AF\u09BE\u09A1\u09C7\u09B2","Pedal"):gt("\u0997\u09A4\u09BF","Go");return}let S=R.on;if(!S){$.hidden=!0;return}$.hidden=!1;let C="";S==="coach"||S==="cab"?C=`<span class="g"><em>${gt("\u0995\u09CB\u099A","Coach")}</em>${Q("cab","\u099A\u09BE\u09B2\u0995","Driver",S==="cab")}${[1,2,3,4,5,6].map(K=>`<button type="button" data-n="${K}" aria-pressed="${S==="coach"&&R.n===K}" aria-label="${gt("\u0995\u09CB\u099A","Coach")} ${me(K)}">${me(K)}</button>`).join("")}</span><span class="g">${S==="coach"?Q("l","\u09AC\u09BE\u0981 \u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Left window")+Q("r","\u09A1\u09BE\u09A8 \u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Right window"):""}${Q("off","\u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7 \u09A8\u09BE\u09AE\u09C1\u09A8","Get off here",void 0,"dw")}</span>`:S==="station"?C=`<span class="g">${Q("hall","\u099F\u09BF\u0995\u09BF\u099F \u0998\u09B0","Ticket hall",R.at==="hall")}${Q("ticket","\u099F\u09BF\u0995\u09BF\u099F \u09AE\u09C7\u09B6\u09BF\u09A8","Ticket machines",R.at==="ticket")}${Q("south","\u09AE\u09A4\u09BF\u099D\u09BF\u09B2\u09C7\u09B0 \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE","Motijheel platform",R.at==="south")}${Q("north","\u0989\u09A4\u09CD\u09A4\u09B0\u09BE\u09B0 \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE","Uttara platform",R.at==="north")}</span><span class="g">${Q("board",rt?"\u099F\u09CD\u09B0\u09C7\u09A8 \u098F\u09B2\u09C7\u0987 \u0989\u09A0\u09AC\u09C7\u09A8":"\u099F\u09CD\u09B0\u09C7\u09A8\u09C7 \u0989\u09A0\u09C1\u09A8",rt?"Boarding when it stops":"Board the train",!!rt)}</span>`:C=`<span class="g">${Q("stall","\u09AA\u09B0\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8","Next stall")}${Q("st","\u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7 \u09A2\u09C1\u0995\u09C1\u09A8","Into the station")}</span>`,$.innerHTML=C+Q("x","\u09AE\u09BE\u09A8\u099A\u09BF\u09A4\u09CD\u09B0\u09C7 \u09AB\u09BF\u09B0\u09C1\u09A8","Back to the map",void 0,"out"),Ct("#say").dataset.k=""}$.addEventListener("click",S=>{let C=S.target.closest("button");if(!C)return;let K=C.dataset.k;if(dt(),C.dataset.n)return j(()=>{R.enter("coach",{train:R.tr,n:+C.dataset.n}),O()});if(K==="cab")return et("cab",{train:R.tr});if(K==="l"||K==="r"){let xt=Math.PI/2*(K==="l"?1:-1);return j(()=>{R.p.set(.3,R.p.y,K==="l"?.35:-.35),R.yaw=xt,R.pitch=-.06})}if(K==="off")return et("station",{at:R.tr.dir>0?"south":"north"});if(K==="x")return rt=null,mt();if(K==="st")return et("station");if(K==="stall"){let xt=c.stalls.filter(X=>Math.hypot(X.x+4,X.z+16)<230),yt=xt.indexOf(R.stall);return R.stall=xt[(yt+1+(Math.random()*6|0))%xt.length],j(()=>R.enter("street",{stall:R.stall}))}if(K==="board"){let xt=R.p.y>11.5?R.p.z<0?1:-1:h.eta(1)<h.eta(-1)?1:-1;if(rt=rt?null:{dir:xt},rt){let yt=h.trains[xt>0?0:1];if(yt.st==="wait"&&(yt.t=Math.min(yt.t,.1)),R.p.y<11.5)return j(()=>{R.enter("station",{at:xt>0?"south":"north"}),O()})}return O()}j(()=>{R.enter("station",{at:K}),O()})});let it="";function tt(){let S=R.on,C=Ct("#say"),K="";if(S==="coach"||S==="cab"){let xt=R.tr,yt=xt.st+xt.done;Re.classList.toggle("dwell",xt.st==="dwell"),yt!==it&&(xt.st==="dwell"&&k.chime(),it=yt);let X=xt.dir>0?["\u09AE\u09A4\u09BF\u099D\u09BF\u09B2","Motijheel"]:["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0","Uttara North"],Et=R.nx||Ar[5];K=R.veil>.7?gt("\u09AE\u09CD\u09AF\u09BE\u09AA \u098F\u0996\u09BE\u09A8\u09C7\u0987 \u09B6\u09C7\u09B7\u0964 \u099F\u09CD\u09B0\u09C7\u09A8 \u0986\u09AC\u09BE\u09B0 \u0998\u09C1\u09B0\u09C7 \u0986\u09B8\u099B\u09C7\u0964","The map ends here. The train is coming round again."):xt.st==="dwell"?gt("\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6\u0964 \u09A6\u09B0\u099C\u09BE \u09AC\u09BE\u0981 \u09A6\u09BF\u0995\u09C7 \u0996\u09C1\u09B2\u09C7\u099B\u09C7\u0964","Mirpur 10. Doors are open on the left."):gt(`\u09AA\u09B0\u09C7\u09B0 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8 ${Et[0]}, ${Fn(Math.round(xt.v*3.6))} \u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE`,`Next station ${Et[1]}, ${Math.round(xt.v*3.6)} km/h`),S==="coach"&&R.n===1&&(K+=gt(" \xB7 \u09AE\u09B9\u09BF\u09B2\u09BE \u0995\u09CB\u099A"," \xB7 women's coach"))}else if(S==="station"){let xt=h.eta(1),yt=h.eta(-1),X=Et=>Et<=0?gt("\u098F\u0996\u09A8 \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE\u09C7","at the platform"):gt(`${Fn(Math.round(Et))} \u09B8\u09C7\u0995\u09C7\u09A8\u09CD\u09A1\u09C7`,`in ${Math.round(Et)} s`);if(K=gt(`\u09AE\u09A4\u09BF\u099D\u09BF\u09B2\u09C7\u09B0 \u099F\u09CD\u09B0\u09C7\u09A8 ${X(xt)}, \u0989\u09A4\u09CD\u09A4\u09B0\u09BE\u09B0 \u099F\u09CD\u09B0\u09C7\u09A8 ${X(yt)}`,`Motijheel train ${X(xt)}, Uttara train ${X(yt)}`),rt&&h.trains[rt.dir>0?0:1].st==="dwell"){let Et=h.trains[rt.dir>0?0:1];rt=null,et("coach",{train:Et,n:3})}}else K=(()=>{let xt=at(R.p.x,R.p.z),yt=wt(R.p.x,R.p.z)[0];return xt?gt(`${xt[0]||xt[1]}, ${Bt(yt.t[0])} \u0995\u09BE\u099B\u09C7`,`${xt[1]}, near ${yt.t[1]}`):gt(`${Bt(yt.t[0])} \u0995\u09BE\u099B\u09C7`,`Near ${yt.t[1]}`)})();R.since<6&&S!=="cab"&&(K=Pr?gt("\u099C\u09AF\u09BC\u09B8\u09CD\u099F\u09BF\u0995 \u09A0\u09C7\u09B2\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8, \u09AA\u09B0\u09CD\u09A6\u09BE \u099F\u09C7\u09A8\u09C7 \u099A\u09BE\u09B0\u09A6\u09BF\u0995\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Push the joystick to walk, drag the screen to look around"):gt("\u099F\u09C7\u09A8\u09C7 \u099A\u09BE\u09B0\u09A6\u09BF\u0995\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8, W A S D \u09AC\u09BE \u09B8\u09CD\u0995\u09CD\u09B0\u09B2 \u0995\u09B0\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Drag to look around, W A S D or scroll to walk")),C.textContent!==K&&(C.textContent=K)}{let S=Ct("#stick"),C=S.firstElementChild,K=null,xt=X=>{let Et=S.getBoundingClientRect(),Mt=Et.width/2,It=(X.clientX-Et.left-Mt)/(Mt*.72),Wt=(X.clientY-Et.top-Mt)/(Mt*.72),Zt=Math.hypot(It,Wt);Zt>1&&(It/=Zt,Wt/=Zt),C.style.transform=`translate(${It*Mt*.62}px,${Wt*Mt*.62}px)`;let Ae=Ie=>Math.abs(Ie)<.14?0:Ie;R.jx=Ae(It),R.jy=Ae(-Wt)},yt=()=>{K=null,R.jx=R.jy=0,C.style.transform=""};S.addEventListener("pointerdown",X=>{X.preventDefault(),K=X.pointerId;try{S.setPointerCapture(K)}catch{}xt(X)}),S.addEventListener("pointermove",X=>{X.pointerId===K&&xt(X)});for(let X of["pointerup","pointercancel","lostpointercapture"])S.addEventListener(X,yt);S.addEventListener("contextmenu",X=>X.preventDefault())}let ft=Ct("#pad"),ct=Ct("#wheel"),Pt=0;function Lt(S){j(()=>{P(null),un&&fi(!0),R.on&&(R.leave(),Re.classList.remove("dwell")),Ct("#go-walk").hidden=!0,Me.visible=!1,ut=null,ee=!1,g=0,m.enabled=!1,z.enter(S),bt=0,Re.classList.add("inside"),Re.dataset.in=z.on,ft.dataset.s=z.on==="fly"?"bar":Rr[S.k][4],ft.dataset.h=z.on==="fly"?"none":Rr[S.k][5],ft.dataset.g=z.on==="fly"&&S.ty==="heli"?"1":"",ft.hidden=!1,hs.hidden=!0,se("water"),O(),history.replaceState(null,"",location.pathname)}),os("tool:town-"+(S.kind==="a"?"fly":"drive"))}function qt(){let S=z.leave();return ft.hidden=!0,Ct("#p-catch").hidden=!0,Pt=0,ct.firstElementChild.style.transform="",Re.classList.remove("inside"),delete Re.dataset.in,S}function Jt(){j(()=>{let S=qt();s.up.set(0,1,0),m.enabled=!0;let C=T(Math.max(-600,Math.min(460,S.x)),0,Math.max(-530,Math.min(460,S.z)),28,42,S.kind==="a"?420:110);m.target.copy(C.t),s.position.copy(C.p),ht=!0,O()})}let Qt=()=>{dt();let S=z.o&&Rr[z.o.k]&&Rr[z.o.k][5];S==="bell"?k.bell(1):S==="siren"?k.siren():k.beep(z.o?z.o.k:"car")};{let S=(yt,X,Et)=>{yt.addEventListener("pointerdown",Mt=>{Mt.preventDefault(),dt(),yt.classList.add("on"),X(Mt);try{yt.setPointerCapture(Mt.pointerId)}catch{}});for(let Mt of["pointerup","pointercancel","lostpointercapture"])yt.addEventListener(Mt,()=>{yt.classList.remove("on"),Et()});yt.addEventListener("contextmenu",Mt=>Mt.preventDefault())};S(Ct("#p-gas"),()=>{z.gas=1},()=>{z.gas=0}),S(Ct("#p-brk"),()=>{z.brk=1},()=>{z.brk=0}),S(Ct("#p-fire"),()=>{z.fire=1},()=>{z.fire=0}),jn("#bars button").forEach(yt=>S(yt,()=>{z.turn=+yt.dataset.t},()=>{z.turn=0})),Ct("#p-bell").addEventListener("pointerdown",yt=>{yt.preventDefault(),Qt()});let C=null,K=0,xt=yt=>{let X=ct.getBoundingClientRect();return Math.atan2(yt.clientY-X.top-X.height/2,yt.clientX-X.left-X.width/2)};ct.addEventListener("pointerdown",yt=>{yt.preventDefault();let X=ct.getBoundingClientRect();if(Math.hypot(yt.clientX-X.left-X.width/2,yt.clientY-X.top-X.height/2)<X.width*.17)return Qt();dt(),C=yt.pointerId,K=xt(yt);try{ct.setPointerCapture(C)}catch{}}),ct.addEventListener("pointermove",yt=>{if(yt.pointerId!==C)return;let X=xt(yt),Et=X-K;Et=Math.atan2(Math.sin(Et),Math.cos(Et)),K=X,Pt=Math.max(-2.3,Math.min(2.3,Pt+Et)),z.turn=Math.max(-1,Math.min(1,Pt/1.55))});for(let yt of["pointerup","pointercancel","lostpointercapture"])ct.addEventListener(yt,()=>{C!==null&&(C=null,z.turn=0)});ct.addEventListener("contextmenu",yt=>yt.preventDefault()),z.wheel=yt=>{if(C===null){let X=z.st*1.55;Pt+=(X-Pt)*(1-Math.exp(-yt*14))}ct.firstElementChild.style.transform=`rotate(${Pt.toFixed(3)}rad)`}}function se(S){z.mode=S,jn("#guns [data-m]").forEach(C=>{let K=C.dataset.m===S;C.setAttribute("aria-pressed",K),K&&(Ct("#p-fire").innerHTML=C.querySelector("svg").outerHTML)})}jn("#guns [data-m]").forEach(S=>{S.onclick=()=>se(S.dataset.m)});function _e(){let S=z.o,C=Ct("#say"),K;if(z.on==="drive"){let xt=at(S.x,S.z);K=`${me(Math.round(Math.abs(S.v)*3.6))} ${gt("\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE","km/h")}${xt?", "+gt(xt[0]||xt[1],xt[1]):""}`,z.since<5&&(K=Pr?ft.dataset.s==="wheel"?gt("\u09B8\u09CD\u099F\u09BF\u09AF\u09BC\u09BE\u09B0\u09BF\u0982 \u0998\u09CB\u09B0\u09BE\u09A8, \u09A1\u09BE\u09A8 \u09AA\u09BE\u09AF\u09BC\u09C7 \u0997\u09A4\u09BF","Turn the wheel, hold Go to move"):gt("\u09AC\u09BE\u0981\u09AF\u09BC\u09C7 \u09A1\u09BE\u09A8\u09C7 \u099A\u09BE\u09AA\u09C1\u09A8, \u09A1\u09BE\u09A8 \u09AA\u09BE\u09B6\u09C7 \u0997\u09A4\u09BF \u0986\u09B0 \u09AC\u09CD\u09B0\u09C7\u0995","Left and right to steer, Go and Brake on the right"):gt("W \u0997\u09A4\u09BF, S \u09AC\u09CD\u09B0\u09C7\u0995, A \u0986\u09B0 D \u09B8\u09CD\u099F\u09BF\u09AF\u09BC\u09BE\u09B0\u09BF\u0982, H \u09B9\u09B0\u09CD\u09A8","W go, S brake, A and D to steer, H horn"))}else K=z.edge?gt("\u09AE\u09CD\u09AF\u09BE\u09AA\u09C7\u09B0 \u0995\u09BF\u09A8\u09BE\u09B0\u09BE, \u09AB\u09BF\u09B0\u09C7 \u09AF\u09BE\u099A\u09CD\u099B\u09C7","Edge of the map, turning back"):z.since<5?Pr?gt("\u09AC\u09BE\u0981\u09AF\u09BC\u09C7 \u0986\u09B0 \u09A1\u09BE\u09A8\u09C7 \u099A\u09BE\u09AA \u09A6\u09BF\u09AF\u09BC\u09C7 \u0998\u09CB\u09B0\u09BE\u09A8","Hold left or right to turn"):gt("A \u0986\u09B0 D \u09A6\u09BF\u09AF\u09BC\u09C7 \u0998\u09CB\u09B0\u09BE\u09A8","A and D to turn")+(S.ty==="heli"?gt(", \u09B8\u09CD\u09AA\u09C7\u09B8 \u099A\u09C7\u09AA\u09C7 \u099B\u09BE\u09A1\u09BC\u09C1\u09A8",", space to release"):""):z.score?gt(`\u0986\u0995\u09BE\u09B6\u09C7 ${me(z.score)} \u09AA\u09AF\u09BC\u09C7\u09A8\u09CD\u099F`,`${me(z.score)} sky points`):gt(...S.op);C.textContent!==K&&(C.textContent=K)}let Me=new xe(new ga(1.5,2,32).rotateX(-Math.PI/2),new es({color:"#c23a31",depthTest:!1,blending:yr,blendSrc:Ki,blendDst:Ji,blendSrcAlpha:br,blendDstAlpha:Ts,transparent:!0,opacity:.95}));Me.renderOrder=20,Me.visible=!1,n.add(Me);let de=Ct("#go-walk"),ye=0;function hn(S){let[C,K]=R.stand(S.x,S.z);Me.position.set(C,.3,K),Me.visible=!0,de.hidden=!1,ye=7}de.onclick=()=>{dt();let S=Me.position,C=new W().subVectors(m.target,s.position);et("street",{x:S.x,z:S.z,yaw:Math.atan2(-C.z,C.x)})};function gn(S){if(de.hidden)return;if(ye-=S,ye<=0||Y()||vt||un){de.hidden=!0,Me.visible=!1;return}let C=s.position.distanceTo(Me.position),K=Math.max(1,C/60)*(1+.12*Math.sin(ve.uT.value*5));Me.scale.setScalar(K),Nt.copy(Me.position).project(s),de.style.transform=`translate(${Math.max(84,Math.min(x-84,(Nt.x*.5+.5)*x)).toFixed(1)}px,${Math.max(120,Math.min(y-40,(-Nt.y*.5+.5)*y)).toFixed(1)}px)`}let Ln=Ct("#menu"),Le=Ct("#b-ex");function Ge(S){Ln.hidden!==!S&&(Ln.hidden=!S,Le.setAttribute("aria-expanded",S),Re.classList.toggle("menued",S))}Le.onclick=()=>{dt(),un&&fi(!0),vt&&P(null),Ge(Ln.hidden)};let Bn=S=>{Ge(!1);let C=h.air.find(K=>K.ty===S&&K.st==="fly"&&K.s<K.len*.75);C||(C=h.air.find(K=>K.ty===S&&K.st==="wait")||h.air.find(K=>K.ty===S),h.launch(C),C.s=C.len*(S==="heli"?.16:.3),h.fly(.02)),P(C),os("tool:town-"+S)},Ee={coach:()=>{let S=h.trains.filter(C=>C.st!=="wait"&&!(C.done&&C.st==="run"));et("coach",{train:S[0]||h.trains[0],n:3})},cab:()=>{let S=h.trains.filter(C=>C.st!=="wait"&&!(C.done&&C.st==="run"));et("cab",{train:S[0]||h.trains[0]})},station:()=>et("station"),street:()=>et("street"),heli:()=>Bn("heli"),plane:()=>Bn("plane"),flyheli:()=>Lt(h.air.find(S=>S.ty==="heli"&&S.st==="fly")||h.air.find(S=>S.ty==="heli")),flyplane:()=>Lt(h.air.find(S=>S.ty==="plane")),drive:()=>{let S=h.V.filter(C=>(C.k==="car"||C.k==="cng"||C.k==="rick")&&C.d.ty<=2&&!C.d.jn&&Math.hypot(C.x+4,C.z+16)<300&&Math.hypot(C.x+4,C.z+16)>40);Lt(S[Math.random()*S.length|0]||h.V[0])}};jn("[data-act]").forEach(S=>{S.onclick=()=>{dt(),Ee[S.dataset.act]()}});let D=!1,st=Ct("#b-snd"),pt=()=>{st.setAttribute("aria-pressed",k.on),Re.classList.toggle("snd",k.on)};function dt(){D||zs("town-sound","1")==="0"||(D=!0,k.start(),pt())}st.onclick=()=>{D=!0,k.on?k.stop():k.start(),Cr("town-sound",k.on?"1":"0"),pt()};let lt=[["\u0995\u09C1\u09A4\u09CD\u09A4\u09BE \u09AB\u09BE\u0987\u09A8\u09CD\u09A1\u09BE\u09B0","Kutta Finder"],["\u0996\u09CB\u0981\u099C \u09A6\u09CD\u09AF \u0995\u09C1\u09A4\u09CD\u09A4\u09BE","Khoj The Kutta"],["\u0997\u09B2\u09BF\u09B0 \u0997\u09CB\u09AF\u09BC\u09C7\u09A8\u09CD\u09A6\u09BE","Golir Goyenda"],["\u0995\u09C1\u09A4\u09CD\u09A4\u09BE \u0995\u09AE\u09BF\u09B6\u09A8\u09BE\u09B0","Kutta Commissioner"],["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0-\u098F\u09B0 \u0995\u09C1\u09A4\u09CD\u09A4\u09BE \u0995\u09BF\u0982","Mirpur-er Kutta King"],["\u0995\u09C1\u09A4\u09CD\u09A4\u09BE \u09AE\u09BE\u09B0\u09BE \u09AC\u09BF\u099C\u09AF\u09BC\u09C0","Kutta Mara Bijoyi"]],Ft=Oa.length,Vt=5,At={on:0,n:0,pts:0,last:0,combo:0,run:"",bark:2},ne=Ct("#kk-hud"),ce=Ct("#kk-win"),re=Ct("#kk-msg"),oe=Ct("#kk-cel"),Be=0,fn=0,We=(S,C=3400)=>{re.innerHTML=S,re.hidden=!1,clearTimeout(Be),Be=setTimeout(()=>{re.hidden=!0},C)},In=(S,C,K="")=>{if(Nt.set(S.x+(S.ox||0),(S.y||0)+2.4,S.z+(S.oz||0)).project(s),Nt.z>1)return;let xt=document.createElement("b");xt.className="kk-pop "+K,xt.textContent=C,xt.style.left=Math.max(70,Math.min(x-70,(Nt.x*.5+.5)*x))+"px",xt.style.top=Math.max(120,(-Nt.y*.5+.5)*y)+"px",Fi.appendChild(xt),setTimeout(()=>xt.remove(),1300)},Te=()=>{if(!At.on)return;let S=Math.floor(At.n/Vt),C=lt[Math.min(5,S)],K=Vt-At.n%Vt;Ct("#kk-n").textContent=`${me(At.n)}/${me(Ft)}`,Ct("#kk-p").textContent=`${me(At.pts)} ${gt("\u09AA\u09AF\u09BC\u09C7\u09A8\u09CD\u099F","points")}`,Ct("#kk-t").textContent=gt(`\u0986\u09B0 ${me(K)}\u099F\u09BE \u09AA\u09C7\u09B2\u09C7 ${C[0]}`,`${K} more for ${C[1]}`),Ct("#kk-u").style.width=At.n/Ft*100+"%"},fe=S=>fetch("/api/fifi",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...S,game:"kutta"})}).then(async C=>{let K=await C.json().catch(()=>({}));if(!C.ok)throw new Error(K.error||"offline");return K});function as(){Y()&&mt(),P(null),un&&fi(!0),ce.hidden=!0,h.startGame(),Object.assign(At,{on:1,n:0,pts:0,last:0,combo:0,run:"",bark:1}),fe({runStart:1}).then(S=>{At.run=S.run||""}).catch(()=>{}),Re.classList.add("kk"),ne.hidden=!1,Te(),nt(T(-30,0,-30,25,56,x/y<.8?460:400),1400),We(`<b>${gt("\u09E9\u09E6\u099F\u09BE \u0995\u09C1\u0995\u09C1\u09B0 \u0998\u09C1\u09B0\u099B\u09C7 \u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6-\u098F","30 dogs are loose in Mirpur 10")}</b>${gt("\u09A6\u09C7\u0996\u09B2\u09C7\u0987 \u099F\u09CD\u09AF\u09BE\u09AA \u0995\u09B0\u09C1\u09A8\u0964 \u09B9\u09C7\u0981\u099F\u09C7 \u09AC\u09BE \u0997\u09BE\u09A1\u09BC\u09BF \u099A\u09BE\u09B2\u09BF\u09AF\u09BC\u09C7 \u09A7\u09B0\u09B2\u09C7 \u09AC\u09BE\u09A1\u09BC\u09A4\u09BF \u09EB\u09E6\u0964 \u09B8\u09AE\u09AF\u09BC\u09C7\u09B0 \u0995\u09CB\u09A8\u09CB \u09A4\u09BE\u09A1\u09BC\u09BE \u09A8\u09C7\u0987\u0964","Tap each one you see. Catch it on foot or from a vehicle for 50 extra. There is no clock.")}`,7e3),os("tool:kutta-khoj")}function Ne(){At.on=0,h.endGame(),Re.classList.remove("kk"),ne.hidden=!0,Ct("#p-catch").hidden=!0,re.hidden=!0,q=1}let ci=()=>R.on==="street"?13:z.on==="drive"?17:0,Lr=S=>{let C=R.on?R.p:z.o;return Math.hypot(S.x+S.ox-C.x,S.z+S.oz-C.z)};function li(S){if(S.gone||!At.on)return;let C=ci();if(C&&Lr(S)>C){We(`<b>${gt(S.n[0],S.n[1])}</b>${gt("\u0986\u09B0\u0993 \u0995\u09BE\u099B\u09C7 \u09AF\u09BE\u09A8, \u09A4\u09BE\u09B0\u09AA\u09B0 \u099F\u09CD\u09AF\u09BE\u09AA \u0995\u09B0\u09C1\u09A8","Get closer, then tap")}`,1800);return}let K=performance.now(),xt=S.vis>2.6;S.gone=1,S.jt=0,At.combo=At.last&&K-At.last<9e3?Math.min(8,At.combo+1):0,At.last=K;let yt=100+(xt?50:0)+(C?50:0)+At.combo*25;if(At.pts+=yt,At.n++,Te(),k.yip(),In(S,`+${me(yt)}${xt?gt(" \u09A6\u09CC\u09A1\u09BC\u09C7!"," on the run!"):""}${At.combo?` \xD7${me(At.combo+1)}`:""}`),We(`<b>${gt(S.n[0],S.n[1])}</b>${gt(S.n[5],S.n[6])}`),At.n%Vt===0){let X=lt[At.n/Vt-1],Et=+zs("town-kk-title","0");At.n/Vt>Et&&Cr("town-kk-title",String(At.n/Vt)),k.fanfare(),At.n>=Ft?setTimeout(Ke,1100):(oe.querySelector("b").textContent=X[0],oe.lastElementChild.textContent=X[1],oe.hidden=!1,clearTimeout(fn),fn=setTimeout(()=>{oe.hidden=!0},2900))}}let cs=S=>{let C=Ct("#kk-b");C.innerHTML="",Ct("#kk-bh").hidden=!S.length;for(let K of S){let xt=document.createElement("li"),yt=document.createElement("span"),X=document.createElement("b");yt.textContent=K.name,X.textContent=me(K.s),xt.append(yt,X),C.append(xt)}};function Ke(){if(!At.on)return;let S=At.n,C=At.pts,K=Math.floor(S/Vt),xt=+zs("town-kk-best","0"),yt=+zs("town-kk-title","0");Ne(),oe.hidden=!0,S&&(C>xt&&Cr("town-kk-best",String(C)),Ct("#kk-wk").textContent=S>=Ft?gt("\u09B8\u09AC \u09E9\u09E6\u099F\u09BE \u0995\u09C1\u0995\u09C1\u09B0 \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8","You found all 30 dogs"):gt(`\u09E9\u09E6\u099F\u09BE\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 ${me(S)}\u099F\u09BE \u0995\u09C1\u0995\u09C1\u09B0 \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7\u09A8`,`You found ${S} of 30 dogs`),Ct("#kk-wt").textContent=K?lt[K-1][0]:gt("\u0996\u09C7\u09A4\u09BE\u09AC \u098F\u0996\u09A8\u09CB \u09AC\u09BE\u0995\u09BF","No title yet"),Ct("#kk-we").textContent=K?lt[K-1][1]:gt("\u09EB\u099F\u09BE \u09AA\u09C7\u09B2\u09C7\u0987 \u09AA\u09CD\u09B0\u09A5\u09AE \u0996\u09C7\u09A4\u09BE\u09AC","The first title comes at 5 dogs"),Ct("#kk-ws").textContent=gt(`${me(C)} \u09AA\u09AF\u09BC\u09C7\u09A8\u09CD\u099F`,`${me(C)} points`),Ct("#kk-wb").textContent=C>xt?gt("\u0986\u09AA\u09A8\u09BE\u09B0 \u09A8\u09A4\u09C1\u09A8 \u09B8\u09C7\u09B0\u09BE \u09B8\u09CD\u0995\u09CB\u09B0!","Your new best score!"):gt(`\u0986\u09AA\u09A8\u09BE\u09B0 \u09B8\u09C7\u09B0\u09BE ${me(xt)} \u09AA\u09AF\u09BC\u09C7\u09A8\u09CD\u099F`,`Your best is ${me(xt)} points`)+(yt>K?gt(`, \u09B8\u09B0\u09CD\u09AC\u09CB\u099A\u09CD\u099A \u0996\u09C7\u09A4\u09BE\u09AC ${lt[yt-1][0]}`,`, highest title ${lt[yt-1][1]}`):""),Ct("#kk-f").hidden=!At.run,Ct("#kk-fm").textContent="",Ct("#kk-nm").value=zs("town-kk-name",""),Ct("#kk-nm").placeholder=gt("\u0986\u09AA\u09A8\u09BE\u09B0 \u09A8\u09BE\u09AE","Your name"),cs([]),ce.hidden=!1,ce.classList.toggle("full",S>=Ft),fetch("/api/fifi?board=1&game=kutta").then(X=>X.json()).then(X=>cs(X.board||[])).catch(()=>{}),S>=Ft&&os("tool:kutta-khoj-win"))}Ct("#kk-f").onsubmit=S=>{S.preventDefault();let C=Ct("#kk-f button"),K=Ct("#kk-nm").value.trim(),xt=Ct("#kk-fm");K.length<2||(C.disabled=!0,xt.textContent="",fe({score:{name:K,s:At.pts,run:At.run}}).then(yt=>{Cr("town-kk-name",K),At.run="",Ct("#kk-f").hidden=!0,xt.textContent=gt("\u0986\u09AA\u09A8\u09BE\u09B0 \u09A8\u09BE\u09AE \u09A4\u09BE\u09B2\u09BF\u0995\u09BE\u09AF\u09BC \u0989\u09A0\u09C7\u099B\u09C7\u0964","Your name is on the board."),cs(yt.board||[])}).catch(yt=>{xt.textContent=/name|score/.test(yt.message)?gt("\u098F\u0987 \u09A8\u09BE\u09AE \u09A8\u09C7\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u099A\u09CD\u099B\u09C7 \u09A8\u09BE, \u0985\u09A8\u09CD\u09AF \u098F\u0995\u099F\u09BE \u09A6\u09BF\u09A8\u0964","That name cannot be used, try another."):gt("\u098F\u0996\u09A8 \u09A4\u09CB\u09B2\u09BE \u0997\u09C7\u09B2 \u09A8\u09BE\u0964 \u098F\u0995\u099F\u09C1 \u09AA\u09B0\u09C7 \u0986\u09AC\u09BE\u09B0 \u099A\u09C7\u09B7\u09CD\u099F\u09BE \u0995\u09B0\u09C1\u09A8\u0964","Could not save it just now. Try again in a moment.")}).finally(()=>{C.disabled=!1}))};function hi(){let S=h.gd.filter(De=>!De.gone);if(!S.length)return;let C=S[0],K=-1;for(let De of S){let ge=S.filter(Xe=>Math.hypot(Xe.x-De.x,Xe.z-De.z)<60).length+Math.random()*1.5;ge>K&&(K=ge,C=De)}At.pts=Math.max(0,At.pts-20),Te();let xt=S.filter(De=>Math.hypot(De.x-C.x,De.z-C.z)<60).length,yt=wt(C.x,C.z)[0],X=()=>We(`<b>${gt(`${C.n[0]} ${Bt(yt.t[0])} \u0986\u09B6\u09AA\u09BE\u09B6\u09C7`,`${C.n[1]} is somewhere near ${yt.t[1]}`)}</b>${xt>1?gt(`\u098F\u0987 \u098F\u09B2\u09BE\u0995\u09BE\u09AF\u09BC ${me(xt)}\u099F\u09BE \u0995\u09C1\u0995\u09C1\u09B0 \u0986\u099B\u09C7`,`${xt} dogs in this area`):gt("\u09AD\u09BE\u09B2\u09CB \u0995\u09B0\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Look around")}`,5200);if(Y())return X();P(null);let Et=Math.random()*6.283,Mt=x/y<.8?5+Math.random()*8:10+Math.random()*15,It=Math.max(-600,Math.min(460,C.x+Math.cos(Et)*Mt)),Wt=Math.max(-530,Math.min(460,C.z+Math.sin(Et)*Mt)),Zt=x/y<.8?165:130,Ae=null,Ie=-1;for(let De=0;De<12;De++){let ge=T(It,0,Wt,25+De*30,57,Zt);Nt.set(C.x,1.4,C.z).sub(ge.p);let Xe=Nt.length();Hn.set(ge.p,Nt.normalize()),Hn.far=Xe-2.5;let zr=(Hn.intersectObjects(c.blocks,!1).length?0:2)+1-De/12;if(zr>Ie&&(Ie=zr,Ae=ge),zr>2)break}Hn.far=1/0,nt(Ae,1200,X)}function Ir(S,C){let K=h.gd.length?h.gd:h.dogs;if(At.bark-=S,At.bark<=0&&C<210){At.bark=2.2+Math.random()*3;let X=K.filter(Mt=>!Mt.gone&&Mt.st!==0&&Mt.st!==4&&(Nt.set(Mt.x,1,Mt.z).project(s),Nt.z<1&&Math.abs(Nt.x)<.85&&Math.abs(Nt.y)<.75)&&s.position.distanceTo(Nt.set(Mt.x,1,Mt.z))<240),Et=X[Math.random()*X.length|0];Et&&(Et.bk=.7,k.bark(Et.sc<.8,Math.max(.25,1-C/260)),In(Et,gt("\u0998\u09C7\u0989!","Woof!"),"w"))}let xt=Ct("#p-catch"),yt=At.on&&ci();if(yt){let X=null,Et=yt;for(let Mt of h.gd)if(!Mt.gone){let It=Lr(Mt);It<Et&&(Nt.set(Mt.x,1,Mt.z).project(s),Nt.z<1&&Math.abs(Nt.x)<1.1&&(Et=It,X=Mt))}At.near=X,xt.hidden=!X}else xt.hidden=!0}Ct("#p-catch").addEventListener("pointerdown",S=>{S.preventDefault(),At.near&&li(At.near)}),Ct("#b-kk").onclick=as,Ct("#kk-x").onclick=Ke,Ct("#kk-h").onclick=hi,Ct("#kk-again").onclick=as,Ct("#kk-close").onclick=()=>{ce.hidden=!0};function xn(S,C){let K=null,xt=1e9,yt=(X,Et,Mt)=>{if(Nt.set(X.x,Et,X.z).project(s),Nt.z>1)return;let It=(Nt.x*.5+.5)*x,Wt=(-Nt.y*.5+.5)*y,Zt=Math.hypot(It-S,Wt-C),Ae=s.position.distanceTo(Nt.set(X.x,Et,X.z)),Ie=Mt*y/(2*Math.tan(s.fov*Math.PI/360)*Ae),De=Math.max(Pr?24:13,Ie);Zt<De&&Zt/De*40+Ae*.02<xt&&(xt=Zt/De*40+Ae*.02,K=X)};for(let X of h.V)yt(X,1.2,X.L*.55);if(s.position.distanceTo(m.target)<420)for(let X of h.P)yt(X,(X.y||0)+1,1.1);if(!At.on)for(let X of h.dogs)yt(X,.6,1.4);if(At.on)for(let X of h.gd)X.gone||yt(X,.8,2.6);for(let X of h.air)X.st==="fly"&&yt(X,X.y+3,X.ty==="heli"?9:24);if(R.on||s.position.distanceTo(m.target)<300){for(let X of c.stalls)yt(X,1.3,1.25);if(!K)for(let X of c.shops)(s.position.x-X.x)*X.nx+(s.position.z-X.z)*X.nz>1&&yt(X,X.y,1.15)}for(let X of h.trains)if(X.st!=="wait")for(let Et=-2;Et<=2;Et++){let Mt=h.rail(Math.max(0,Math.min(h.ml,X.s+Et*22)),0),It={x:Mt[0],z:Mt[1]},Wt=K;yt(It,15,11),K===It?K=X:K=Wt===K?K:Wt}return K}let ls=S=>{if(S.kind!=="s"&&S.kind!=="h"&&S.kind!=="g")return!0;Nt.set(S.x,S.kind==="s"?S.y:1.4,S.z).sub(s.position);let C=Nt.length();Hn.set(s.position,Nt.normalize()),Hn.far=C-2.5;let K=Hn.intersectObjects(c.blocks,!1);return Hn.far=1/0,!K.length},Hn=new xr,bo=new Un(new W(0,1,0),0),Ql=new Kt,vo=(S,C)=>(Ql.set(S/x*2-1,-(C/y)*2+1),Hn.setFromCamera(Ql,s),Hn.ray.intersectPlane(bo,new W)),Dr=null,Bi=null;Pn.addEventListener("pointerdown",S=>{if(dt(),Ge(!1),Y()){Bi=[S.clientX,S.clientY,S.pointerId],R.drag=z.drag=1,R.yv=0;try{Pn.setPointerCapture(S.pointerId)}catch{}}Dr=[S.clientX,S.clientY,performance.now()],ut&&!ut.b.live&&(ut=null,m.enabled=!0),Re.classList.add("used")}),Pn.addEventListener("pointermove",S=>{!Y()||!Bi||Bi[2]!==S.pointerId||((z.on?z:R).look(S.clientX-Bi[0],S.clientY-Bi[1]),Bi[0]=S.clientX,Bi[1]=S.clientY)});let th=()=>{Bi=null,R.drag=z.drag=0};Pn.addEventListener("pointercancel",th),addEventListener("pointerup",th),Pn.addEventListener("pointerup",S=>{if(!Dr||Math.hypot(S.clientX-Dr[0],S.clientY-Dr[1])>7||performance.now()-Dr[2]>600)return;let C=Fi.getBoundingClientRect(),K=S.clientX-C.left,xt=S.clientY-C.top,yt=xn(K,xt);if(yt&&yt.kind==="g"&&ls(yt))return li(yt);if(z.on)return;if(yt&&ls(yt))return P(yt);if(R.on)return vt?P(null):0;let X=vo(K,xt);if(X){let[Et,Mt]=wt(X.x,X.z),It=c.road(X.x,X.z);if(!(It[1]&&It[0]<(It[1].ty<=2?3.4:.6))&&!At.on&&Mt<Math.max(24,Et.id==="stadium"?95:32)&&s.position.distanceTo(m.target)<900)return wi(Et.id);if(vt)return P(null);X.x>-640&&X.x<500&&X.z>-570&&X.z<500&&hn(X)}else vt&&P(null)}),Pn.addEventListener("dblclick",S=>{if(Y())return;let C=Fi.getBoundingClientRect(),K=vo(S.clientX-C.left,S.clientY-C.top);if(K&&Math.abs(K.x+70)<600&&Math.abs(K.z+35)<560){let xt=Math.max(90,s.position.distanceTo(m.target)*.45),yt=s.position.clone().sub(m.target).normalize().multiplyScalar(xt);nt({t:K,p:K.clone().add(yt)},900)}});let hs=Ct("#tip");if(!Pr){let S=0;Pn.addEventListener("pointermove",C=>{if(C.buttons||performance.now()-S<60){C.buttons&&(hs.hidden=!0);return}S=performance.now();let K=Fi.getBoundingClientRect(),xt=C.clientX-K.left,yt=C.clientY-K.top,X=xn(xt,yt);X&&X.kind==="g"&&!ls(X)&&(X=null),Pn.style.cursor=X?"pointer":"";let Et="";if(X)Et=X.kind==="v"?`${gt(vi[X.k][0],vi[X.k][1])}, ${X.plate[0]} ${X.plate[1]}`:X.kind==="g"||X.kind==="d"?gt(X.n[0],X.n[1]):X.kind==="t"?gt("\u09AE\u09C7\u099F\u09CD\u09B0\u09CB\u09B0\u09C7\u09B2","Metro train"):X.kind==="s"?gt(X.q[3]||X.q[4],X.q[4]||X.q[3]):X.kind==="h"?gt(X.n[0],X.n[1]):X.kind==="a"?`${gt(X.op[0],X.op[1])}, ${X.reg}`:gt(...X.act);else if(!R.on&&s.position.distanceTo(m.target)<900){let Mt=vo(xt,yt);if(Mt){let It=c.near(Mt.x,Mt.z,c.edges,12);if(It[1]&&It[0]<.5&&It[1].n>=0){let Wt=c.names[It[1].n];Et=Wt[0]?`${Wt[0]}, ${Wt[1]}`:Wt[1]}}}hs.hidden=!Et,Et&&(hs.textContent=Et,hs.style.transform=`translate(${Math.min(x-230,xt+14)}px,${yt+16}px)`)}),Pn.addEventListener("pointerleave",()=>{hs.hidden=!0})}let eh=Ct("#panel"),fs=Ct("#panel-b"),un=null,Os=0,Hi=0;function wi(S,C=!0){let K=$n.find(Zt=>Zt.id===S);if(!K)return;if(Y()){j(()=>{z.on?qt():R.leave(),Re.classList.remove("inside"),m.enabled=!0,O();let Zt=T(K.x,0,K.z,K.az,K.el+8,K.d*2);m.target.copy(Zt.t),s.position.copy(Zt.p),wi(S,C)});return}Ge(!1),P(null);let xt=Ct("#story-"+S);fs.innerHTML="";let yt=xt.cloneNode(!0);yt.removeAttribute("id"),yt.querySelectorAll("[id]").forEach(Zt=>Zt.removeAttribute("id")),yt.querySelectorAll(".tomap").forEach(Zt=>Zt.remove());{let Zt={metro:[["station","\u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u09AF\u09BE\u09A8","Go inside the station"],["coach","\u099F\u09CD\u09B0\u09C7\u09A8\u09C7 \u0989\u09A0\u09C1\u09A8","Ride the train"],["cab","\u099A\u09BE\u09B2\u0995\u09C7\u09B0 \u0986\u09B8\u09A8\u09C7 \u09AC\u09B8\u09C1\u09A8","Take the driver's seat"]],circle:[["street","\u09AB\u09C1\u099F\u09AA\u09BE\u09A4\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Walk the footpath"],["heli","\u09B9\u09C7\u09B2\u09BF\u0995\u09AA\u09CD\u099F\u09BE\u09B0 \u09A5\u09C7\u0995\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Follow a helicopter"]]}[S];if(Zt){let Ae=document.createElement("div");Ae.className="doit",Ae.innerHTML=Zt.map(Ie=>`<button type="button" data-a="${Ie[0]}" data-bn="${Ie[1]}" data-en="${Ie[2]}">${gt(Ie[1],Ie[2])}</button>`).join(""),Ae.onclick=Ie=>{let De=Ie.target.closest("button");De&&(dt(),De.dataset.a==="heli"&&fi(!0),Ee[De.dataset.a]())},yt.querySelector("header").after(Ae)}}fs.append(yt),fs.append(nh(K)),eh.hidden=!1,un=S,Re.classList.add("paneled"),fs.scrollTop=0,jn("#strip a").forEach(Zt=>{let Ae=Zt.dataset.l===S;Zt.toggleAttribute("aria-current",Ae)}),ve.uFocus.value.set(K.fx??K.x,K.fz??K.z,K.r),Os=1;let X=x>900,Et=K.d*(x/y<.8?1.75:1.08),Mt=T(K.x,Math.min(12,K.h*.3),K.z,K.az,K.el,Et),It=Mt.t.clone().sub(Mt.p).setY(0).normalize(),Wt=new W(-It.z,0,It.x);if(X){let Zt=Et*.17;Mt.t.addScaledVector(Wt,Zt),Mt.p.addScaledVector(Wt,Zt)}else{let Zt=Et*.24;Mt.t.addScaledVector(It,-Zt),Mt.p.addScaledVector(It,-Zt)}nt(Mt,1700),C&&history.replaceState(null,"","#"+S),os("tool:town-"+S.slice(0,18))}function fi(S){un&&(eh.hidden=!0,un=null,Re.classList.remove("paneled"),Os=0,jn("#strip a").forEach(C=>C.removeAttribute("aria-current")),S||nt(A(),1500),history.replaceState(null,"",location.pathname))}function nh(S){let C=(ry-S.z/110750).toFixed(5),K=(oy+S.x/101800).toFixed(5),xt=document.createElement("section");xt.className="where";let yt=t.poi.map(It=>[Math.hypot(It[0]-S.x,It[1]-S.z),It]).filter(It=>It[0]>14&&It[0]<320&&/school|health|faith|bank|food|bus|hall/.test(It[1][2])).sort((It,Wt)=>It[0]-Wt[0]),X=[],Et={};for(let[It,Wt]of yt)if(Et[Wt[2]]=(Et[Wt[2]]||0)+1,!(Et[Wt[2]]>2)&&(X.push([It,Wt]),X.length>6))break;let Mt=$n.filter(It=>It!==S).map(It=>[Math.hypot(It.x-S.x,It.z-S.z),It]).sort((It,Wt)=>It[0]-Wt[0]).slice(0,3);return xt.innerHTML=`<h3>${gt("\u0995\u09CB\u09A5\u09BE\u09AF\u09BC","Where it is")}</h3><p>${me(C)}, ${me(K)}</p><button type="button" class="osm">${gt("\u0993\u09AA\u09C7\u09A8\u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u099F\u09AE\u09CD\u09AF\u09BE\u09AA\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Show on OpenStreetMap")}</button><h3>${gt("\u09B9\u09BE\u0981\u099F\u09BE \u09A6\u09C2\u09B0\u09A4\u09CD\u09AC\u09C7","Within a short walk")}</h3><ul class="near">${Mt.map(([It,Wt])=>`<li><button type="button" data-go="${Wt.id}">${gt(...Wt.t)}</button><span>${me(Math.round(It/5)*5)} ${gt("\u09AE\u09BF","m")}</span></li>`).join("")}${X.map(([It,Wt])=>`<li><span>${Wu(gt(Wt[4]||Wt[3],Wt[3]))}</span><span>${me(Math.round(It/5)*5)} ${gt("\u09AE\u09BF","m")}</span></li>`).join("")}</ul>`,xt.querySelectorAll("[data-go]").forEach(It=>It.onclick=()=>wi(It.dataset.go)),xt.querySelector(".osm").onclick=It=>{let Zt=document.createElement("iframe");Zt.title="OpenStreetMap",Zt.loading="lazy",Zt.src=`https://www.openstreetmap.org/export/embed.html?bbox=${+K-.0016*1.4}%2C${+C-.0016}%2C${+K+.0016*1.4}%2C${+C+.0016}&layer=mapnik&marker=${C}%2C${K}`,It.target.replaceWith(Zt)},xt}let Wu=S=>S.replace(/[&<>"]/g,C=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[C]);Ct("#b-more").onclick=S=>{S.preventDefault(),Ct("#stories").scrollIntoView({behavior:Mi?"auto":"smooth"})},Ct("#p-close").onclick=()=>fi();let ih=S=>{let C=$n.findIndex(K=>K.id===un);wi($n[(C+S+$n.length)%$n.length].id)};Ct("#p-next").onclick=()=>ih(1),Ct("#p-prev").onclick=()=>ih(-1),jn("#strip a[data-l]").forEach(S=>S.onclick=C=>{C.preventDefault(),wi(S.dataset.l)}),jn(".tomap").forEach(S=>{S.hidden=!1,S.onclick=()=>{scrollTo({top:0,behavior:Mi?"auto":"smooth"}),wi(S.dataset.l)}});let _o=S=>{let C=s.position.clone().sub(m.target),K=Math.max(m.minDistance,Math.min(m.maxDistance,C.length()*S));nt({t:m.target.clone(),p:m.target.clone().add(C.setLength(K))},380)};Ct("#b-in").onclick=()=>_o(.6),Ct("#b-out").onclick=()=>_o(1.65);let Xu=()=>{if(Y())return mt();Ge(!1),P(null),un?fi():nt(A(),1400)};Ct("#b-home").onclick=Xu,Ct("#b-day").onclick=()=>{Gt(!Rt),os("tool:town-night")};function Ja(S){if(xo=S,Re.dataset.l=S,Cr("town-lang",S),jn("#b-lang button").forEach(C=>C.setAttribute("aria-pressed",C.dataset.v===S)),jn("[data-bn]").forEach(C=>{C.textContent=S==="bn"?C.dataset.bn:C.dataset.en}),jn("[data-abn]").forEach(C=>{let K=S==="bn"?C.dataset.abn:C.dataset.aen;C.setAttribute("aria-label",K),C.title=K}),$t(),E(),ie(),Ht="",Ut(),O(),Te(),un){let C=fs.scrollTop,K=un,xt=ut,yt=$n.find(X=>X.id===K);fs.lastChild.replaceWith(nh(yt)),fs.scrollTop=C}}jn("#b-lang button").forEach(S=>S.onclick=()=>Ja(S.dataset.v));let ui={};addEventListener("keydown",S=>{if(S.metaKey||S.ctrlKey||S.altKey||/input|textarea|select/i.test(S.target.tagName)||scrollY>y*.6)return;let C=S.key.toLowerCase();if(z.on){if(C==="escape")return Jt();if(C==="h")return Qt();if(C==="enter"&&At.near)return li(At.near);/^(w|a|s|d|f| |arrow.*)$/.test(C)?(z.keys[C]=1,S.preventDefault()):/^[123]$/.test(C)&&se(["water","sky","petal"][C-1]);return}if(R.on){if(C==="escape")return mt();/^(w|a|s|d|q|e|shift|arrow.*)$/.test(C)&&(R.keys[C]=1,S.preventDefault());return}if(C==="escape"&&!Ln.hidden)return Ge(!1);if(["w","a","s","d","q","e"].includes(C))ui[C]=1,ee&&I(!1),ut&&!ut.b.live&&(ut=null,m.enabled=!0);else if(C==="f"&&vt)I(!ee);else if(C==="n")vt?Z():Gt(!Rt);else if(C==="escape")vt?P(null):un&&fi();else if(C==="+"||C==="=")_o(.7);else if(C==="-")_o(1.4);else return;Re.classList.add("used")}),addEventListener("keyup",S=>{ui[S.key.toLowerCase()]=0,R.keys[S.key.toLowerCase()]=0,z.keys[S.key.toLowerCase()]=0}),addEventListener("blur",()=>{for(let S in ui)ui[S]=0;R.keys={},z.keys={},z.gas=z.brk=z.fire=0}),m.addEventListener("start",()=>{ht=!1,ee&&ut&&ut.b.live&&(ut=null,m.enabled=!0)}),Ja(xo),os("tool:mirpur-10");let Mo=!0,Qa=!0,Nr=performance.now(),Ur=16,tc=0,ec=0;new IntersectionObserver(S=>{Qa=S[0].isIntersecting,Mo=Qa&&!document.hidden,Nr=performance.now()},{threshold:.02}).observe(Fi),document.addEventListener("visibilitychange",()=>{Mo=Qa&&!document.hidden,Nr=performance.now()}),ve.uGrow.value=Mi?1.2:0;let Si=Mi?1.2:0,ly=0,wo=()=>{e.shadowMap.needsUpdate=!0};for(let S=0;S<40;S++)h.step(.1);let So=[0,0,0],sh=0,nc=!1,ic=0,ks=new W(-70,0,-35),Ue=new W;function sc(S){if(Si<1.2&&(Si=Math.min(1.2,Si+S/2.1),ve.uGrow.value=Si,wo()),Hi+=(Os-Hi)*(1-Math.exp(-S*(Mi?60:4.2))),Math.abs(Os-Hi)<.002&&(Hi=Os),Hi!==ve.uFold.value&&(ve.uFold.value=Hi,wo()),Dt!==Rt&&(Dt+=(Rt-Dt)*(1-Math.exp(-S*3.2)),Math.abs(Dt-Rt)<.004&&(Dt=Rt)),ve.uN.value=Dt,n.background.copy(r).lerp(o,Dt),c.roadText.color.setRGB(1-Dt*.45,1-Dt*.42,1-Dt*.3),ve.uT.value+=S,h.step(Math.min(S,.05)),h.sync(Dt,Math.min(1,s.position.distanceTo(m.target)/1400)),R.near=!R.on&&s.position.distanceTo(m.target)<420&&Math.hypot(m.target.x-c.st.cx,m.target.z-c.st.cz)<260,h.dogK=Math.max(1.4,Math.min(3.4,1.4+(s.position.distanceTo(m.target)-50)/115)),Y()&&(h.dogK=z.on==="fly"?2.6:1.45),R.update(S),z.on&&(z.update(S),z.wheel(S)),B.step(Math.min(S,.05),z.on==="fly"&&z.o.ty==="heli"?z.o:null,s.position),V.style.opacity=R.on&&R.veil>0?R.veil:"",!Y()){if(ut){ut.k=Math.min(1,ut.k+S*1e3/ut.ms);let X=_t(ut.k);if(ut.b.live){let Mt=ut.b.live,It=(Mt.y||0)+1.4;Ue.set(Mt.x,It,Mt.z).sub(ut.b.t),ut.b.t.add(Ue),ut.b.p.add(Ue)}m.target.lerpVectors(ut.a.t,ut.b.t,X),s.position.lerpVectors(ut.a.p,ut.b.p,X);let Et=Math.sin(Math.PI*X)*Math.min(70,ut.a.t.distanceTo(ut.b.t)*.16);if(s.position.y+=Et,s.lookAt(m.target),ut.k>=1){let Mt=ut.cb;ut=null,m.enabled=!0,Mt&&Mt()}}else if(ee&&vt){if(Ue.set(vt.x,(vt.y||0)+1.4,vt.z).sub(m.target),vt.kind==="a"&&vt.st!=="fly")P(null),nt(w(),2200);else if(Ue.length()>60)I(!0);else if(m.target.add(Ue),s.position.add(Ue),ht&&vt.kind==="v"&&vt.v>1){Ue.copy(s.position).sub(m.target);let X=vt.h+Math.PI+.42,Et=Math.atan2(-Ue.z,Ue.x),Mt=X-Et;Mt=Math.atan2(Math.sin(Mt),Math.cos(Mt)),Ue.applyAxisAngle(s.up,Mt*(1-Math.exp(-S*.9))),s.position.copy(m.target).add(Ue)}}if(!ut){let X=(ui.w?1:0)-(ui.s?1:0),Et=(ui.d?1:0)-(ui.a?1:0),Mt=(ui.q?1:0)-(ui.e?1:0);if(X||Et){let It=m.target.clone().sub(s.position).setY(0).normalize(),Wt=s.position.distanceTo(m.target)*S*.75;Ue.set(It.x*X-It.z*Et,0,It.z*X+It.x*Et).multiplyScalar(Wt),m.target.add(Ue),s.position.add(Ue)}if(Mt&&(Ue.copy(s.position).sub(m.target).applyAxisAngle(s.up,Mt*S*1.2),s.position.copy(m.target).add(Ue)),g){let It=Math.abs(g)<.002?g:g*(1-Math.exp(-S*10));g-=It;let Wt=Math.exp(It),Zt=s.position.distanceTo(m.target),Ae=Math.max(m.minDistance,Math.min(m.maxDistance,Zt*Wt));Wt=Ae/Zt;let Ie=ee||Wt>1?null:vo(d,v);(!Ie||Ie.distanceTo(m.target)>Zt*1.1)&&(Ie=m.target),Ue.copy(m.target).sub(Ie).multiplyScalar(Wt).add(Ie),Wt>1&&Ae>700&&!ee&&Ue.lerp(A().t,Math.min(1,(Wt-1)*1.6));let De=s.position.clone().sub(m.target).multiplyScalar(Wt);m.target.copy(Ue),s.position.copy(Ue).add(De)}if(!(ee&&vt&&vt.kind==="a")){let It=Math.max(-660,Math.min(520,m.target.x)),Wt=Math.max(-590,Math.min(520,m.target.z)),Zt=Math.max(0,Math.min(30,m.target.y));Ue.set(It,Zt,Wt).sub(m.target),Ue.lengthSq()>0&&(m.target.add(Ue),s.position.add(Ue))}m.update()}}let C;if(R.on)C=96,s.fov=Math.min(88,R.fov*(x/y<1?1.28:1)),s.near=.07,s.far=1900,s.clearViewOffset(),s.updateProjectionMatrix(),m.target.set(s.position.x+R.dir.x*34,0,s.position.z+R.dir.z*34);else if(z.on)C=z.dist,s.fov=Math.min(74,z.fov*(x/y<1?1.3:1)),s.near=z.on==="fly"?z.o.ty==="heli"?12:34:1,s.far=3200,s.clearViewOffset(),s.updateProjectionMatrix(),m.target.set(z.focus[0],0,z.focus[1]);else{C=s.position.distanceTo(m.target),s.fov=32,s.near=Math.max(.5,Math.min(24,C*.04)),s.far=C+2600;let X=ja&&vt?y*.17:0;bt+=(X-bt)*(1-Math.exp(-S*5)),Math.abs(bt)>.5?s.setViewOffset(x,y,0,bt,x,y):(s.clearViewOffset(),s.updateProjectionMatrix())}let K=vt&&(vt.kind==="s"||vt.kind==="h");if(vt&&!Y()&&(ee||K)){s.updateMatrixWorld(),Nt.set(vt.x+(vt.kind==="s"?vt.nx*1.4:0),vt.kind==="s"?vt.y:(vt.y||0)+1.2,vt.z+(vt.kind==="s"?vt.nz*1.4:0)).applyMatrix4(s.matrixWorldInverse);let X=K?5.2:vt.kind==="t"||vt.kind==="a"?0:vt.kind==="v"?vt.L*.5+3.5:3.6;ve.uCut.value.set(Nt.x,Nt.y,Nt.z,ve.uCut.value.w+(X-ve.uCut.value.w)*(1-Math.exp(-S*4)))}else ve.uCut.value.w*=Math.exp(-S*6);{let X=C<330&&Si>=1.2,Et=m.target,Mt=X?Math.max(z.on?125:75,Math.min(230,C*1.7)):0;(X?!nc||Math.hypot(Et.x-ks.x,Et.z-ks.z)>Mt*.22||Mt>ic*1.3||Mt<ic*.6:nc)&&(ic=Mt,nc=X,ks.set(X?Et.x:-70,0,X?Et.z:-35),l.left=X?-Mt:-760,l.right=X?Mt:760,l.top=X?Mt:620,l.bottom=X?-Mt:-620,l.updateProjectionMatrix(),a.target.position.copy(ks),a.position.set(ks.x-350,620,ks.z+415),a.target.updateMatrixWorld(),a.updateMatrixWorld(),a.shadow.normalBias=X?Mt*.0016:.9,wo())}c.tanks.visible=C<1100,c.lampsM.visible=C<800,c.polesM.visible=C<620;{let X=Si>=1.2&&Hi<.02?Math.max(0,Math.min(1,(520-C)/260))*.55:0;c.wires.visible=X>.01,c.wires.material.opacity=X}{let X=m.target,Et=p?640:330;c.det.focus(X.x,X.z,C<Et&&Si>=1?p?270:150:0)&&wo()}c.fineG.visible=c.bollM.visible=C<(p?430:300),f.tilt=Y()||ee?0:Math.max(0,Math.min(1,(C-60)/120))*(C>800?.8-Math.min(.5,(C-800)/1400):.8);let xt=R.on&&R.on!=="street";f.gl=xt?.25:1,f.ao=xt||z.on==="fly"?0:z.on?.3:R.on?.45:C>500?Math.max(.3,1-(C-500)/1100):1;for(let X of c.stallM)X.visible=C<900;h.plm.visible=C<420;for(let[X,Et,Mt,It]of ql)X.visible=C<Mt,Et.visible=C>=Mt&&C<It;{let X=m.target,Et=C<260?150:0;(Et!==So[2]||Et&&Math.hypot(X.x-So[0],X.z-So[1])>30)&&(So=[X.x,X.z,Et],c.focus(X.x,X.z,Et))}h.dogP.show(C<700&&!At.on),R.station.visible=R.on?Math.hypot(s.position.x-c.st.cx,s.position.z-c.st.cz)<420:C<360;for(let X in R.cm)R.cm[X].visible=R.station.visible&&C<260;f.m.uniforms.uIn.value=R.on==="coach"||R.on==="cab"||R.on==="station"?1:0;{let X=ve.uCut.value.w>.02,Et=X?c.bcut:c.bmat;for(let Mt of c.blocks)Mt.userData.fine&&(Mt.visible=C<(p?1100:380)),Mt.userData.d=Mt.userData.c.distanceToSquared(s.position),Mt.material!==Et&&(Mt.material=Et);c.blocks.slice().sort((Mt,It)=>Mt.userData.d-It.userData.d).forEach((Mt,It)=>{Mt.renderOrder=-7+It*.01})}f.render(n,s),Re.classList.toggle("zoomed",C<700);let yt=C<760;for(let X of Ce){Nt.copy(X.v).project(s);let Et=(Nt.x*.5+.5)*x,Mt=(-Nt.y*.5+.5)*y,It=Nt.z<1&&Et>-40&&Et<x+40&&Mt>0&&Mt<y&&!ee&&!un&&!Y();X.b.style.visibility=It?"":"hidden",It&&(X.b.style.transform=`translate(${Et.toFixed(1)}px,${Mt.toFixed(1)}px)`,X.b.classList.toggle("nm",yt&&!ja))}Y()&&(sh-=S)<0&&(sh=z.on?.12:.3,z.on?_e():tt()),Ir(S,C),gn(S);{let X=R.on?3:z.on?C*.4:s.position.distanceTo(m.target),Et=h.air,Mt=Zt=>Zt.st==="fly"?Math.hypot(Zt.x-s.position.x,Zt.y-s.position.y,Zt.z-s.position.z):1e9,It=h.trains.reduce((Zt,Ae)=>Ae.st==="wait"?Zt:Math.min(Zt,Math.hypot(Ae.x-s.position.x,13-s.position.y,Ae.z-s.position.z)),1e9),Wt=R.on==="coach"||R.on==="cab";k.update(S,{near:Math.max(0,Math.min(1,1-(X-20)/620)),night:Dt,inside:Wt?"car":R.on==="station"?"hall":"",rail:Wt?Math.min(1,R.tr.v/15):Math.max(0,1-It/110)*.7,v:Wt?R.tr.v:13,heli:Math.max(...Et.map(Zt=>Zt.ty==="heli"?Math.max(0,1-Mt(Zt)/420)**2:0))*(Wt?.3:1),jet:Math.max(...Et.map(Zt=>Zt.ty==="plane"?Math.max(0,1-Mt(Zt)/1100)**1.5:0))*(Wt?.3:1)})}vt&&performance.now()-Tt>400&&(Tt=performance.now(),Ut())}function rh(S){if(requestAnimationFrame(rh),!Mo||window.__hold)return;let C=Math.max(0,Math.min(.1,(S-Nr)/1e3));if(Nr=S,sc(C),Ur+=(C*1e3-Ur)*.05,tc+=C,tc>1.6&&(tc=0,Si>=1.2&&!ut)){let K=Math.min(1,M);Ur>25?(f.samples?f.aa(0):_>K+.01?(_=Math.max(K,_*.86),U()):Ur>40&&_>.72&&(_=Math.max(.72,_*.88),U()),ec=-4):Ur<13&&_<M&&ec++>3&&(ec=0,_=Math.min(M,_*1.12),U())}}window.__town={kk:At,kkStart:as,kkCatch:li,kkStop:Ne,kkDone:Ke,kkHint:hi,pl:z,fx:B,board1:Lt,land:Jt,askWalk:hn,setMode:se,ACT:Ee,ins:R,inside:et,outside:mt,snd:k,menu:Ge,air:Bn,arrive:w,hud:O,insTick:tt,T:c,sim:h,comp:f,scene:n,frame:sc,cam:s,ctl:m,go:nt,openL:wi,closeL:fi,select:P,setNight:Gt,setLang:Ja,pose:T,renderer:e,resize:U,U:ve,setPR:S=>{_=M=S,U()},end:()=>{ut&&(ut.k=.9999),bt=ja&&vt?y*.17:0,ve.uCut.value.w=vt&&(ee||vt.kind==="s"||vt.kind==="h")?5.2:0,Hi=Os,Dt=Rt,Si=1.19}},sc(.001),Ka.classList.add("gone"),setTimeout(()=>Ka.remove(),900),Re.classList.add("ready"),Nr=performance.now(),requestAnimationFrame(rh);let Eo=location.hash.slice(1),oh={coach:"coach",driver:"cab",station:"station",footpath:"street"};$n.some(S=>S.id===Eo)?setTimeout(()=>wi(Eo,!1),Mi?0:2300):oh[Eo]?setTimeout(()=>Ee[oh[Eo]](),Mi?0:2e3):Mi||setTimeout(()=>{!Re.classList.contains("used")&&!un&&!vt&&!ut&&!Y()&&Ln.hidden&&scrollY<80&&nt(w(),3600)},2500)}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
