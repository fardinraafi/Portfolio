(()=>{var Pu=0,Nl=1,Lu=2;var Vo=1,Iu=2,Kn=3,Fn=0,Ke=1,je=2;var vi=0,Ss=1,Dl=2,Ul=3,Ol=4,Yc=5,ti=100,Nu=101,Du=102,Fl=103,zl=104,Zc=200,Go=201,Uu=202,Ou=203,ir=204,sr=205,Fu=206,zu=207,Bu=208,ku=209,Hu=210,Vu=211,Gu=212,Wu=213,qu=214,Xu=0,Yu=1,Zu=2,fo=3,$u=4,Ju=5,ju=6,Ku=7,xh=0,Qu=1,td=2,Mi=0,ed=1,nd=2,id=3,sd=4,rd=5,od=6;var gh=300,As=301,Rs=302,sc=303,rc=304,Wo=306,rr=1e3,Rn=1001,oc=1002,ke=1003,Bl=1004;var _a=1005;var Ve=1006,ad=1007;var Gi=1008;var yi=1009,cd=1010,ld=1011,$c=1012,bh=1013,gi=1014,bi=1015,Wi=1016,vh=1017,Mh=1018,ni=1020,fd=1021,Cn=1023,hd=1024,ud=1025,Hi=1026,_i=1027,dd=1028,yh=1029,pd=1030,_h=1031,wh=1033,wa=33776,Sa=33777,Ea=33778,Ta=33779,kl=35840,Hl=35841,Vl=35842,Gl=35843,Sh=36196,Wl=37492,ql=37496,Xl=37808,Yl=37809,Zl=37810,$l=37811,Jl=37812,jl=37813,Kl=37814,Ql=37815,tf=37816,ef=37817,nf=37818,sf=37819,rf=37820,of=37821,Aa=36492,af=36494,cf=36495,md=36283,lf=36284,ff=36285,hf=36286;var ho=2300,uo=2301,Ra=2302,uf=2400,df=2401,pf=2402;var Eh=3e3,Vi=3001,xd=3200,Jc=3201,Th=0,gd=1,vn="",He="srgb",Pn="srgb-linear",jc="display-p3",qo="display-p3-linear",po="linear",ge="srgb",mo="rec709",xo="p3";var is=7680;var mf=519,bd=512,vd=513,Md=514,Ah=515,yd=516,_d=517,wd=518,Sd=519,xf=35044,Kc=35048;var gf="300 es",ac=1035,ei=2e3,go=2001,wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ca=Math.PI/180,cc=180/Math.PI;function Ds(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function Je(n,t,e){return Math.max(t,Math.min(e,n))}function Ed(n,t){return(n%t+t)%t}function Pa(n,t,e){return(1-e)*n+e*t}function bf(n){return(n&n-1)===0&&n!==0}function lc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function qs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function rn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var gt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],u=i[7],h=i[2],d=i[5],b=i[8],g=s[0],p=s[3],m=s[6],v=s[1],x=s[4],M=s[7],S=s[2],w=s[5],_=s[8];return r[0]=o*g+a*v+c*S,r[3]=o*p+a*x+c*w,r[6]=o*m+a*M+c*_,r[1]=l*g+f*v+u*S,r[4]=l*p+f*x+u*w,r[7]=l*m+f*M+u*_,r[2]=h*g+d*v+b*S,r[5]=h*p+d*x+b*w,r[8]=h*m+d*M+b*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-i*r*f+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],u=f*o-a*l,h=a*c-f*r,d=l*r-o*c,b=e*u+i*h+s*d;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/b;return t[0]=u*g,t[1]=(s*l-f*i)*g,t[2]=(a*i-s*o)*g,t[3]=h*g,t[4]=(f*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(i*c-l*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(La.makeScale(t,e)),this}rotate(t){return this.premultiply(La.makeRotation(-t)),this}translate(t,e){return this.premultiply(La.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},La=new te;function Rh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function bo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Td(){let n=bo("canvas");return n.style.display="block",n}var vf={};function Ks(n){n in vf||(vf[n]=!0,console.warn(n))}var Mf=new te().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),yf=new te().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Or={[Pn]:{transfer:po,primaries:mo,toReference:n=>n,fromReference:n=>n},[He]:{transfer:ge,primaries:mo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[qo]:{transfer:po,primaries:xo,toReference:n=>n.applyMatrix3(yf),fromReference:n=>n.applyMatrix3(Mf)},[jc]:{transfer:ge,primaries:xo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(yf),fromReference:n=>n.applyMatrix3(Mf).convertLinearToSRGB()}},Ad=new Set([Pn,qo]),fe={enabled:!0,_workingColorSpace:Pn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Ad.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Or[t].toReference,s=Or[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Or[n].primaries},getTransfer:function(n){return n===vn?po:Or[n].transfer}};function Es(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ia(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ss,vo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ss===void 0&&(ss=bo("canvas")),ss.width=t.width,ss.height=t.height;let i=ss.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ss}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=bo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Es(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Es(e[i]/255)*255):e[i]=Es(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rd=0,Mo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Ds(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Na(s[o].image)):r.push(Na(s[o]))}else r=Na(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Na(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cd=0,ln=class n extends wi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Rn,s=Rn,r=Ve,o=Gi,a=Cn,c=yi,l=n.DEFAULT_ANISOTROPY,f=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Ds(),this.name="",this.source=new Mo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof f=="string"?this.colorSpace=f:(Ks("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=f===Vi?He:vn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rr:t.x=t.x-Math.floor(t.x);break;case Rn:t.x=t.x<0?0:1;break;case oc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rr:t.y=t.y-Math.floor(t.y);break;case Rn:t.y=t.y<0?0:1;break;case oc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ks("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===He?Vi:Eh}set encoding(t){Ks("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Vi?He:vn}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=gh;ln.DEFAULT_ANISOTROPY=1;var Te=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],f=c[4],u=c[8],h=c[1],d=c[5],b=c[9],g=c[2],p=c[6],m=c[10];if(Math.abs(f-h)<.01&&Math.abs(u-g)<.01&&Math.abs(b-p)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+g)<.1&&Math.abs(b+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,M=(d+1)/2,S=(m+1)/2,w=(f+h)/4,_=(u+g)/4,L=(b+p)/4;return x>M&&x>S?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=w/i,r=_/i):M>S?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=L/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=_/r,s=L/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-b)*(p-b)+(u-g)*(u-g)+(h-f)*(h-f));return Math.abs(v)<.001&&(v=1),this.x=(p-b)/v,this.y=(u-g)/v,this.z=(h-f)/v,this.w=Math.acos((l+d+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fc=class extends wi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(Ks("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Vi?He:vn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new ln(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Mo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends fc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},yo=class extends ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hc=class extends ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],f=i[s+2],u=i[s+3],h=r[o+0],d=r[o+1],b=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=u;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=b,t[e+3]=g;return}if(u!==g||c!==h||l!==d||f!==b){let p=1-a,m=c*h+l*d+f*b+u*g,v=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){let S=Math.sqrt(x),w=Math.atan2(S,m*v);p=Math.sin(p*w)/S,a=Math.sin(a*w)/S}let M=a*v;if(c=c*p+h*M,l=l*p+d*M,f=f*p+b*M,u=u*p+g*M,p===1-a){let S=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=S,l*=S,f*=S,u*=S}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],f=i[s+3],u=r[o],h=r[o+1],d=r[o+2],b=r[o+3];return t[e]=a*b+f*u+c*d-l*h,t[e+1]=c*b+f*h+l*u-a*d,t[e+2]=l*b+f*d+a*h-c*u,t[e+3]=f*b-a*u-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(s/2),u=a(r/2),h=c(i/2),d=c(s/2),b=c(r/2);switch(o){case"XYZ":this._x=h*f*u+l*d*b,this._y=l*d*u-h*f*b,this._z=l*f*b+h*d*u,this._w=l*f*u-h*d*b;break;case"YXZ":this._x=h*f*u+l*d*b,this._y=l*d*u-h*f*b,this._z=l*f*b-h*d*u,this._w=l*f*u+h*d*b;break;case"ZXY":this._x=h*f*u-l*d*b,this._y=l*d*u+h*f*b,this._z=l*f*b+h*d*u,this._w=l*f*u-h*d*b;break;case"ZYX":this._x=h*f*u-l*d*b,this._y=l*d*u+h*f*b,this._z=l*f*b-h*d*u,this._w=l*f*u+h*d*b;break;case"YZX":this._x=h*f*u+l*d*b,this._y=l*d*u+h*f*b,this._z=l*f*b-h*d*u,this._w=l*f*u-h*d*b;break;case"XZY":this._x=h*f*u-l*d*b,this._y=l*d*u-h*f*b,this._z=l*f*b+h*d*u,this._w=l*f*u+h*d*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],u=e[10],h=i+a+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(f-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Je(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=i*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-i*l,this._z=r*f+o*l+i*c-s*a,this._w=o*f-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),u=Math.sin((1-e)*f)/l,h=Math.sin(e*f)/l;return this._w=o*u+this._w*h,this._x=i*u+this._x*h,this._y=s*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_f.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_f.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),f=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*f,this.y=i+c*f+a*l-r*u,this.z=s+c*u+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Da.copy(this).projectOnVector(t),this.sub(Da)}reflect(t){return this.sub(Da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Da=new D,_f=new zn,Bn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fr.copy(i.boundingBox)),Fr.applyMatrix4(t.matrixWorld),this.union(Fr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xs),zr.subVectors(this.max,Xs),rs.subVectors(t.a,Xs),os.subVectors(t.b,Xs),as.subVectors(t.c,Xs),ui.subVectors(os,rs),di.subVectors(as,os),Ui.subVectors(rs,as);let e=[0,-ui.z,ui.y,0,-di.z,di.y,0,-Ui.z,Ui.y,ui.z,0,-ui.x,di.z,0,-di.x,Ui.z,0,-Ui.x,-ui.y,ui.x,0,-di.y,di.x,0,-Ui.y,Ui.x,0];return!Ua(e,rs,os,as,zr)||(e=[1,0,0,0,1,0,0,0,1],!Ua(e,rs,os,as,zr))?!1:(Br.crossVectors(ui,di),e=[Br.x,Br.y,Br.z],Ua(e,rs,os,as,zr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Yn=[new D,new D,new D,new D,new D,new D,new D,new D],En=new D,Fr=new Bn,rs=new D,os=new D,as=new D,ui=new D,di=new D,Ui=new D,Xs=new D,zr=new D,Br=new D,Oi=new D;function Ua(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Oi.fromArray(n,r);let a=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),c=t.dot(Oi),l=e.dot(Oi),f=i.dot(Oi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var Pd=new Bn,Ys=new D,Oa=new D,ii=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Pd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ys.subVectors(t,this.center);let e=Ys.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ys,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ys.copy(t.center).add(Oa)),this.expandByPoint(Ys.copy(t.center).sub(Oa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zn=new D,Fa=new D,kr=new D,pi=new D,za=new D,Hr=new D,Ba=new D,_o=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Fa.copy(t).add(e).multiplyScalar(.5),kr.copy(e).sub(t).normalize(),pi.copy(this.origin).sub(Fa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(kr),a=pi.dot(this.direction),c=-pi.dot(kr),l=pi.lengthSq(),f=Math.abs(1-o*o),u,h,d,b;if(f>0)if(u=o*c-a,h=o*a-c,b=r*f,u>=0)if(h>=-b)if(h<=b){let g=1/f;u*=g,h*=g,d=u*(u+o*h+2*a)+h*(o*u+h+2*c)+l}else h=r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*c)+l;else h<=-b?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+l):h<=b?(u=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+l);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fa).addScaledVector(kr,h),d}intersectSphere(t,e){Zn.subVectors(t.center,this.origin);let i=Zn.dot(this.direction),s=Zn.dot(Zn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(i=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(i=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),f>=0?(r=(t.min.y-h.y)*f,o=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,o=(t.min.y-h.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-h.z)*u,c=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,c=(t.min.z-h.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,i,s,r){za.subVectors(e,t),Hr.subVectors(i,t),Ba.crossVectors(za,Hr);let o=this.direction.dot(Ba),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;pi.subVectors(this.origin,t);let c=a*this.direction.dot(Hr.crossVectors(pi,Hr));if(c<0)return null;let l=a*this.direction.dot(za.cross(pi));if(l<0||c+l>o)return null;let f=-a*pi.dot(Ba);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class n{constructor(t,e,i,s,r,o,a,c,l,f,u,h,d,b,g,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,f,u,h,d,b,g,p)}set(t,e,i,s,r,o,a,c,l,f,u,h,d,b,g,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=f,m[10]=u,m[14]=h,m[3]=d,m[7]=b,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/cs.setFromMatrixColumn(t,0).length(),r=1/cs.setFromMatrixColumn(t,1).length(),o=1/cs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=o*f,d=o*u,b=a*f,g=a*u;e[0]=c*f,e[4]=-c*u,e[8]=l,e[1]=d+b*l,e[5]=h-g*l,e[9]=-a*c,e[2]=g-h*l,e[6]=b+d*l,e[10]=o*c}else if(t.order==="YXZ"){let h=c*f,d=c*u,b=l*f,g=l*u;e[0]=h+g*a,e[4]=b*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*f,e[9]=-a,e[2]=d*a-b,e[6]=g+h*a,e[10]=o*c}else if(t.order==="ZXY"){let h=c*f,d=c*u,b=l*f,g=l*u;e[0]=h-g*a,e[4]=-o*u,e[8]=b+d*a,e[1]=d+b*a,e[5]=o*f,e[9]=g-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let h=o*f,d=o*u,b=a*f,g=a*u;e[0]=c*f,e[4]=b*l-d,e[8]=h*l+g,e[1]=c*u,e[5]=g*l+h,e[9]=d*l-b,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let h=o*c,d=o*l,b=a*c,g=a*l;e[0]=c*f,e[4]=g-h*u,e[8]=b*u+d,e[1]=u,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=d*u+b,e[10]=h-g*u}else if(t.order==="XZY"){let h=o*c,d=o*l,b=a*c,g=a*l;e[0]=c*f,e[4]=-u,e[8]=l*f,e[1]=h*u+g,e[5]=o*f,e[9]=d*u-b,e[2]=b*u-d,e[6]=a*f,e[10]=g*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ld,t,Id)}lookAt(t,e,i){let s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),mi.crossVectors(i,an),mi.lengthSq()===0&&(Math.abs(i.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),mi.crossVectors(i,an)),mi.normalize(),Vr.crossVectors(an,mi),s[0]=mi.x,s[4]=Vr.x,s[8]=an.x,s[1]=mi.y,s[5]=Vr.y,s[9]=an.y,s[2]=mi.z,s[6]=Vr.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],u=i[5],h=i[9],d=i[13],b=i[2],g=i[6],p=i[10],m=i[14],v=i[3],x=i[7],M=i[11],S=i[15],w=s[0],_=s[4],L=s[8],y=s[12],E=s[1],N=s[5],k=s[9],q=s[13],P=s[2],I=s[6],U=s[10],O=s[14],z=s[3],H=s[7],$=s[11],Q=s[15];return r[0]=o*w+a*E+c*P+l*z,r[4]=o*_+a*N+c*I+l*H,r[8]=o*L+a*k+c*U+l*$,r[12]=o*y+a*q+c*O+l*Q,r[1]=f*w+u*E+h*P+d*z,r[5]=f*_+u*N+h*I+d*H,r[9]=f*L+u*k+h*U+d*$,r[13]=f*y+u*q+h*O+d*Q,r[2]=b*w+g*E+p*P+m*z,r[6]=b*_+g*N+p*I+m*H,r[10]=b*L+g*k+p*U+m*$,r[14]=b*y+g*q+p*O+m*Q,r[3]=v*w+x*E+M*P+S*z,r[7]=v*_+x*N+M*I+S*H,r[11]=v*L+x*k+M*U+S*$,r[15]=v*y+x*q+M*O+S*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],u=t[6],h=t[10],d=t[14],b=t[3],g=t[7],p=t[11],m=t[15];return b*(+r*c*u-s*l*u-r*a*h+i*l*h+s*a*d-i*c*d)+g*(+e*c*d-e*l*h+r*o*h-s*o*d+s*l*f-r*c*f)+p*(+e*l*u-e*a*d-r*o*u+i*o*d+r*a*f-i*l*f)+m*(-s*a*f-e*c*u+e*a*h+s*o*u-i*o*h+i*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],u=t[9],h=t[10],d=t[11],b=t[12],g=t[13],p=t[14],m=t[15],v=u*p*l-g*h*l+g*c*d-a*p*d-u*c*m+a*h*m,x=b*h*l-f*p*l-b*c*d+o*p*d+f*c*m-o*h*m,M=f*g*l-b*u*l+b*a*d-o*g*d-f*a*m+o*u*m,S=b*u*c-f*g*c-b*a*h+o*g*h+f*a*p-o*u*p,w=e*v+i*x+s*M+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/w;return t[0]=v*_,t[1]=(g*h*r-u*p*r-g*s*d+i*p*d+u*s*m-i*h*m)*_,t[2]=(a*p*r-g*c*r+g*s*l-i*p*l-a*s*m+i*c*m)*_,t[3]=(u*c*r-a*h*r-u*s*l+i*h*l+a*s*d-i*c*d)*_,t[4]=x*_,t[5]=(f*p*r-b*h*r+b*s*d-e*p*d-f*s*m+e*h*m)*_,t[6]=(b*c*r-o*p*r-b*s*l+e*p*l+o*s*m-e*c*m)*_,t[7]=(o*h*r-f*c*r+f*s*l-e*h*l-o*s*d+e*c*d)*_,t[8]=M*_,t[9]=(b*u*r-f*g*r-b*i*d+e*g*d+f*i*m-e*u*m)*_,t[10]=(o*g*r-b*a*r+b*i*l-e*g*l-o*i*m+e*a*m)*_,t[11]=(f*a*r-o*u*r-f*i*l+e*u*l+o*i*d-e*a*d)*_,t[12]=S*_,t[13]=(f*g*s-b*u*s+b*i*h-e*g*h-f*i*p+e*u*p)*_,t[14]=(b*a*s-o*g*s-b*i*c+e*g*c+o*i*p-e*a*p)*_,t[15]=(o*u*s-f*a*s+f*i*c-e*u*c-o*i*h+e*a*h)*_,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+i,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,u=a+a,h=r*l,d=r*f,b=r*u,g=o*f,p=o*u,m=a*u,v=c*l,x=c*f,M=c*u,S=i.x,w=i.y,_=i.z;return s[0]=(1-(g+m))*S,s[1]=(d+M)*S,s[2]=(b-x)*S,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(h+m))*w,s[6]=(p+v)*w,s[7]=0,s[8]=(b+x)*_,s[9]=(p-v)*_,s[10]=(1-(h+g))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=cs.set(s[0],s[1],s[2]).length(),o=cs.set(s[4],s[5],s[6]).length(),a=cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Tn.copy(this);let l=1/r,f=1/o,u=1/a;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=f,Tn.elements[5]*=f,Tn.elements[6]*=f,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,e.setFromRotationMatrix(Tn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ei){let c=this.elements,l=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),h=(i+s)/(i-s),d,b;if(a===ei)d=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===go)d=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ei){let c=this.elements,l=1/(e-t),f=1/(i-s),u=1/(o-r),h=(e+t)*l,d=(i+s)*f,b,g;if(a===ei)b=(o+r)*u,g=-2*u;else if(a===go)b=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=g,c[14]=-b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},cs=new D,Tn=new re,Ld=new D(0,0,0),Id=new D(1,1,1),mi=new D,Vr=new D,an=new D,wf=new re,Sf=new zn,wo=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sf.setFromEuler(this),this.setFromQuaternion(Sf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wo.DEFAULT_ORDER="XYZ";var So=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nd=0,Ef=new D,ls=new zn,$n=new re,Gr=new D,Zs=new D,Dd=new D,Ud=new zn,Tf=new D(1,0,0),Af=new D(0,1,0),Rf=new D(0,0,1),Od={type:"added"},Fd={type:"removed"},sn=class n extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new wo,i=new zn,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new te}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(Tf,t)}rotateY(t){return this.rotateOnAxis(Af,t)}rotateZ(t){return this.rotateOnAxis(Rf,t)}translateOnAxis(t,e){return Ef.copy(t).applyQuaternion(this.quaternion),this.position.add(Ef.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tf,t)}translateY(t){return this.translateOnAxis(Af,t)}translateZ(t){return this.translateOnAxis(Rf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Gr.copy(t):Gr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Zs,Gr,this.up):$n.lookAt(Gr,Zs,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),ls.setFromRotationMatrix($n),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Od)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fd)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,Dd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,Ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),u=o(t.shapes),h=o(t.skeletons),d=o(t.animations),b=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),b.length>0&&(i.nodes=b)}return i.object=s,i;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};sn.DEFAULT_UP=new D(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new D,Jn=new D,ka=new D,jn=new D,fs=new D,hs=new D,Cf=new D,Ha=new D,Va=new D,Ga=new D,Wr=!1,Ms=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),An.subVectors(t,e),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){An.subVectors(s,e),Jn.subVectors(i,e),ka.subVectors(t,e);let o=An.dot(An),a=An.dot(Jn),c=An.dot(ka),l=Jn.dot(Jn),f=Jn.dot(ka),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let h=1/u,d=(l*c-a*f)*h,b=(o*f-a*c)*h;return r.set(1-d-b,b,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getUV(t,e,i,s,r,o,a,c){return Wr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Wr=!0),this.getInterpolation(t,e,i,s,r,o,a,c)}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,jn.x),c.addScaledVector(o,jn.y),c.addScaledVector(a,jn.z),c)}static isFrontFacing(t,e,i,s){return An.subVectors(i,e),Jn.subVectors(t,e),An.cross(Jn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),An.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return Wr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Wr=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;fs.subVectors(s,i),hs.subVectors(r,i),Ha.subVectors(t,i);let c=fs.dot(Ha),l=hs.dot(Ha);if(c<=0&&l<=0)return e.copy(i);Va.subVectors(t,s);let f=fs.dot(Va),u=hs.dot(Va);if(f>=0&&u<=f)return e.copy(s);let h=c*u-f*l;if(h<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(fs,o);Ga.subVectors(t,r);let d=fs.dot(Ga),b=hs.dot(Ga);if(b>=0&&d<=b)return e.copy(r);let g=d*l-c*b;if(g<=0&&l>=0&&b<=0)return a=l/(l-b),e.copy(i).addScaledVector(hs,a);let p=f*b-d*u;if(p<=0&&u-f>=0&&d-b>=0)return Cf.subVectors(r,s),a=(u-f)/(u-f+(d-b)),e.copy(s).addScaledVector(Cf,a);let m=1/(p+g+h);return o=g*m,a=h*m,e.copy(i).addScaledVector(fs,o).addScaledVector(hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},qr={h:0,s:0,l:0};function Wa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=Ed(t,1),e=Je(e,0,1),i=Je(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Wa(o,r,t+1/3),this.g=Wa(o,r,t),this.b=Wa(o,r,t-1/3)}return fe.toWorkingColorSpace(this,s),this}setStyle(t,e=He){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let i=Ch[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}copyLinearToSRGB(t){return this.r=Ia(t.r),this.g=Ia(t.g),this.b=Ia(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return fe.fromWorkingColorSpace($e.copy(this),t),Math.round(Je($e.r*255,0,255))*65536+Math.round(Je($e.g*255,0,255))*256+Math.round(Je($e.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace($e.copy(this),e);let i=$e.r,s=$e.g,r=$e.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=He){fe.fromWorkingColorSpace($e.copy(this),t);let e=$e.r,i=$e.g,s=$e.b;return t!==He?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(qr);let i=Pa(xi.h,qr.h,e),s=Pa(xi.s,qr.s,e),r=Pa(xi.l,qr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new Gt;Gt.NAMES=Ch;var zd=0,Si=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=Ss,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ir,this.blendDst=sr,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(i.blending=this.blending),this.side!==Fn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ir&&(i.blendSrc=this.blendSrc),this.blendDst!==sr&&(i.blendDst=this.blendDst),this.blendEquation!==ti&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==fo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(i.stencilFail=this.stencilFail),this.stencilZFail!==is&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},or=class extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Le=new D,Xr=new gt,ve=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Xr.fromBufferAttribute(this,e),Xr.applyMatrix3(t),this.setXY(e,Xr.x,Xr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=qs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=rn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qs(e,this.array)),e}setX(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qs(e,this.array)),e}setY(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qs(e,this.array)),e}setW(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),i=rn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),i=rn(i,this.array),s=rn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),i=rn(i,this.array),s=rn(s,this.array),r=rn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xf&&(t.usage=this.usage),t}};var Eo=class extends ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var To=class extends ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var _e=class extends ve{constructor(t,e,i){super(new Float32Array(t),e,i)}};var Bd=0,bn=new re,qa=new sn,us=new D,cn=new Bn,$s=new Bn,Oe=new D,Ge=class n extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rh(t)?To:Eo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,i){return bn.makeTranslation(t,e,i),this.applyMatrix4(bn),this}scale(t,e,i){return bn.makeScale(t,e,i),this.applyMatrix4(bn),this}lookAt(t){return qa.lookAt(t),qa.updateMatrix(),this.applyMatrix4(qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new _e(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];$s.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(cn.min,$s.min),cn.expandByPoint(Oe),Oe.addVectors(cn.max,$s.max),cn.expandByPoint(Oe)):(cn.expandByPoint($s.min),cn.expandByPoint($s.max))}cn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Oe.fromBufferAttribute(a,l),c&&(us.fromBufferAttribute(t,l),Oe.add(us)),s=Math.max(s,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],f=[];for(let E=0;E<a;E++)l[E]=new D,f[E]=new D;let u=new D,h=new D,d=new D,b=new gt,g=new gt,p=new gt,m=new D,v=new D;function x(E,N,k){u.fromArray(s,E*3),h.fromArray(s,N*3),d.fromArray(s,k*3),b.fromArray(o,E*2),g.fromArray(o,N*2),p.fromArray(o,k*2),h.sub(u),d.sub(u),g.sub(b),p.sub(b);let q=1/(g.x*p.y-p.x*g.y);isFinite(q)&&(m.copy(h).multiplyScalar(p.y).addScaledVector(d,-g.y).multiplyScalar(q),v.copy(d).multiplyScalar(g.x).addScaledVector(h,-p.x).multiplyScalar(q),l[E].add(m),l[N].add(m),l[k].add(m),f[E].add(v),f[N].add(v),f[k].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:i.length}]);for(let E=0,N=M.length;E<N;++E){let k=M[E],q=k.start,P=k.count;for(let I=q,U=q+P;I<U;I+=3)x(i[I+0],i[I+1],i[I+2])}let S=new D,w=new D,_=new D,L=new D;function y(E){_.fromArray(r,E*3),L.copy(_);let N=l[E];S.copy(N),S.sub(_.multiplyScalar(_.dot(N))).normalize(),w.crossVectors(L,N);let q=w.dot(f[E])<0?-1:1;c[E*4]=S.x,c[E*4+1]=S.y,c[E*4+2]=S.z,c[E*4+3]=q}for(let E=0,N=M.length;E<N;++E){let k=M[E],q=k.start,P=k.count;for(let I=q,U=q+P;I<U;I+=3)y(i[I+0]),y(i[I+1]),y(i[I+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,f=new D,u=new D;if(t)for(let h=0,d=t.count;h<d;h+=3){let b=t.getX(h+0),g=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,b),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(i,b),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,p),a.add(f),c.add(f),l.add(f),i.setXYZ(b,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,c){let l=a.array,f=a.itemSize,u=a.normalized,h=new l.constructor(c.length*f),d=0,b=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*f;for(let m=0;m<f;m++)h[b++]=l[d++]}return new ve(h,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,u=l.length;f<u;f++){let h=l[f],d=t(h,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let u=0,h=l.length;u<h;u++){let d=l[u];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],u=r[l];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,f=o.length;l<f;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pf=new re,Fi=new _o,Yr=new ii,Lf=new D,ds=new D,ps=new D,ms=new D,Xa=new D,Zr=new D,$r=new gt,Jr=new gt,jr=new gt,If=new D,Nf=new D,Df=new D,Kr=new D,Qr=new D,ue=class extends sn{constructor(t=new Ge,e=new or){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Zr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=a[c],u=r[c];f!==0&&(Xa.fromBufferAttribute(u,t),o?Zr.addScaledVector(Xa,f):Zr.addScaledVector(Xa.sub(e),f))}e.add(Zr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yr.copy(i.boundingSphere),Yr.applyMatrix4(r),Fi.copy(t.ray).recast(t.near),!(Yr.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(Yr,Lf)===null||Fi.origin.distanceToSquared(Lf)>(t.far-t.near)**2))&&(Pf.copy(r).invert(),Fi.copy(t.ray).applyMatrix4(Pf),!(i.boundingBox!==null&&Fi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let b=0,g=h.length;b<g;b++){let p=h[b],m=o[p.materialIndex],v=Math.max(p.start,d.start),x=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,S=x;M<S;M+=3){let w=a.getX(M),_=a.getX(M+1),L=a.getX(M+2);s=to(this,m,t,i,l,f,u,w,_,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let b=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let p=b,m=g;p<m;p+=3){let v=a.getX(p),x=a.getX(p+1),M=a.getX(p+2);s=to(this,o,t,i,l,f,u,v,x,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let b=0,g=h.length;b<g;b++){let p=h[b],m=o[p.materialIndex],v=Math.max(p.start,d.start),x=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,S=x;M<S;M+=3){let w=M,_=M+1,L=M+2;s=to(this,m,t,i,l,f,u,w,_,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let b=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let p=b,m=g;p<m;p+=3){let v=p,x=p+1,M=p+2;s=to(this,o,t,i,l,f,u,v,x,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function kd(n,t,e,i,s,r,o,a){let c;if(t.side===Ke?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Fn,a),c===null)return null;Qr.copy(a),Qr.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Qr);return l<e.near||l>e.far?null:{distance:l,point:Qr.clone(),object:n}}function to(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,ds),n.getVertexPosition(c,ps),n.getVertexPosition(l,ms);let f=kd(n,t,e,i,ds,ps,ms,Kr);if(f){s&&($r.fromBufferAttribute(s,a),Jr.fromBufferAttribute(s,c),jr.fromBufferAttribute(s,l),f.uv=Ms.getInterpolation(Kr,ds,ps,ms,$r,Jr,jr,new gt)),r&&($r.fromBufferAttribute(r,a),Jr.fromBufferAttribute(r,c),jr.fromBufferAttribute(r,l),f.uv1=Ms.getInterpolation(Kr,ds,ps,ms,$r,Jr,jr,new gt),f.uv2=f.uv1),o&&(If.fromBufferAttribute(o,a),Nf.fromBufferAttribute(o,c),Df.fromBufferAttribute(o,l),f.normal=Ms.getInterpolation(Kr,ds,ps,ms,If,Nf,Df,new D),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new D,materialIndex:0};Ms.getNormal(ds,ps,ms,u.normal),f.face=u}return f}var ar=class n extends Ge{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],f=[],u=[],h=0,d=0;b("z","y","x",-1,-1,i,e,t,o,r,0),b("z","y","x",1,-1,i,e,-t,o,r,1),b("x","z","y",1,1,t,i,e,s,o,2),b("x","z","y",1,-1,t,i,-e,s,o,3),b("x","y","z",1,-1,t,e,i,s,r,4),b("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(f,3)),this.setAttribute("uv",new _e(u,2));function b(g,p,m,v,x,M,S,w,_,L,y){let E=M/_,N=S/L,k=M/2,q=S/2,P=w/2,I=_+1,U=L+1,O=0,z=0,H=new D;for(let $=0;$<U;$++){let Q=$*N-q;for(let j=0;j<I;j++){let X=j*E-k;H[g]=X*v,H[p]=Q*x,H[m]=P,l.push(H.x,H.y,H.z),H[g]=0,H[p]=0,H[m]=w>0?1:-1,f.push(H.x,H.y,H.z),u.push(j/_),u.push(1-$/L),O+=1}}for(let $=0;$<L;$++)for(let Q=0;Q<_;Q++){let j=h+Q+I*$,X=h+Q+I*($+1),K=h+(Q+1)+I*($+1),ft=h+(Q+1)+I*$;c.push(j,X,ft),c.push(X,K,ft),z+=6}a.addGroup(d,z,y),d+=z,h+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Cs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function en(n){let t={};for(let e=0;e<n.length;e++){let i=Cs(n[e]);for(let s in i)t[s]=i[s]}return t}function Hd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ph(n){return n.getRenderTarget()===null?n.outputColorSpace:fe.workingColorSpace}var Vd={clone:Cs,merge:en},Gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pe=class extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gd,this.fragmentShader=Wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=Hd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ps=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},nn=class extends Ps{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cc*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ca*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xs=-90,gs=1,uc=class extends sn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(xs,gs,t,e);s.layers=this.layers,this.add(s);let r=new nn(xs,gs,t,e);r.layers=this.layers,this.add(r);let o=new nn(xs,gs,t,e);o.layers=this.layers,this.add(o);let a=new nn(xs,gs,t,e);a.layers=this.layers,this.add(a);let c=new nn(xs,gs,t,e);c.layers=this.layers,this.add(c);let l=new nn(xs,gs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===go)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=b,i.texture.needsPMREMUpdate=!0}},Ao=class extends ln{constructor(t,e,i,s,r,o,a,c,l,f){t=t!==void 0?t:[],e=e!==void 0?e:As,super(t,e,i,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},dc=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(Ks("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Vi?He:vn),this.texture=new Ao(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ve}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ar(5,5,5),r=new Pe({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ke,blending:vi});r.uniforms.tEquirect.value=e;let o=new ue(s,r),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=Ve),new uc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ya=new D,qd=new D,Xd=new te,Qn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ya.subVectors(i,e).cross(qd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ya),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Xd.getNormalMatrix(t),s=this.coplanarPoint(Ya).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},zi=new ii,eo=new D,cr=class{constructor(t=new Qn,e=new Qn,i=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ei){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],f=s[5],u=s[6],h=s[7],d=s[8],b=s[9],g=s[10],p=s[11],m=s[12],v=s[13],x=s[14],M=s[15];if(i[0].setComponents(c-r,h-l,p-d,M-m).normalize(),i[1].setComponents(c+r,h+l,p+d,M+m).normalize(),i[2].setComponents(c+o,h+f,p+b,M+v).normalize(),i[3].setComponents(c-o,h-f,p-b,M-v).normalize(),i[4].setComponents(c-a,h-u,p-g,M-x).normalize(),e===ei)i[5].setComponents(c+a,h+u,p+g,M+x).normalize();else if(e===go)i[5].setComponents(a,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){return zi.center.set(0,0,0),zi.radius=.7071067811865476,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(eo.x=s.normal.x>0?t.max.x:t.min.x,eo.y=s.normal.y>0?t.max.y:t.min.y,eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Lh(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Yd(n,t){let e=t.isWebGL2,i=new WeakMap;function s(l,f){let u=l.array,h=l.usage,d=u.byteLength,b=n.createBuffer();n.bindBuffer(f,b),n.bufferData(f,u,h),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)g=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:b,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function r(l,f,u){let h=f.array,d=f._updateRange,b=f.updateRanges;if(n.bindBuffer(u,l),d.count===-1&&b.length===0&&n.bufferSubData(u,0,h),b.length!==0){for(let g=0,p=b.length;g<p;g++){let m=b[g];e?n.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count):n.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h.subarray(m.start,m.start+m.count))}f.clearUpdateRanges()}d.count!==-1&&(e?n.bufferSubData(u,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):n.bufferSubData(u,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),f.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let f=i.get(l);f&&(n.deleteBuffer(f.buffer),i.delete(l))}function c(l,f){if(l.isGLBufferAttribute){let h=i.get(l);(!h||h.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=i.get(l);if(u===void 0)i.set(l,s(l,f));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,f),u.version=l.version}}return{get:o,remove:a,update:c}}var lr=class n extends Ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,f=c+1,u=t/a,h=e/c,d=[],b=[],g=[],p=[];for(let m=0;m<f;m++){let v=m*h-o;for(let x=0;x<l;x++){let M=x*u-r;b.push(M,-v,0),g.push(0,0,1),p.push(x/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let x=v+l*m,M=v+l*(m+1),S=v+1+l*(m+1),w=v+1+l*m;d.push(x,M,w),d.push(M,S,w)}this.setIndex(d),this.setAttribute("position",new _e(b,3)),this.setAttribute("normal",new _e(g,3)),this.setAttribute("uv",new _e(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$d=`#ifdef USE_ALPHAHASH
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
#endif`,Jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t0=`#ifdef USE_AOMAP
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
#endif`,e0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n0=`#ifdef USE_BATCHING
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
#endif`,i0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,s0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a0=`#ifdef USE_IRIDESCENCE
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
#endif`,c0=`#ifdef USE_BUMPMAP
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,g0=`#define PI 3.141592653589793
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
} // validated`,b0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,v0=`vec3 transformedNormal = objectNormal;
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
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S0="gl_FragColor = linearToOutputTexel( gl_FragColor );",E0=`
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
}`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U0=`#ifdef USE_GRADIENTMAP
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
}`,O0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,F0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k0=`uniform bool receiveShadow;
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
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,V0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X0=`PhysicalMaterial material;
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
#endif`,Y0=`struct PhysicalMaterial {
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
}`,Z0=`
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,tp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sp=`#if defined( USE_POINTS_UV )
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
#endif`,rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ap=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cp=`#ifdef USE_MORPHNORMALS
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
#endif`,lp=`#ifdef USE_MORPHTARGETS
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
#endif`,fp=`#ifdef USE_MORPHTARGETS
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
#endif`,hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xp=`#ifdef USE_NORMALMAP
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
#endif`,gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_p=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ep=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ip=`float getShadowMask() {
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
}`,Np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Up=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Op=`#ifdef USE_SKINNING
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
#endif`,Fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zp=`uniform sampler2D t2D;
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`#include <common>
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
}`,t1=`#if DEPTH_PACKING == 3200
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
}`,e1=`#define DISTANCE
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
}`,n1=`#define DISTANCE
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`uniform float scale;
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
}`,o1=`uniform vec3 diffuse;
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
}`,a1=`#include <common>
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
}`,c1=`uniform vec3 diffuse;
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
}`,l1=`#define LAMBERT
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
}`,f1=`#define LAMBERT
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
}`,h1=`#define MATCAP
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
}`,u1=`#define MATCAP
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
}`,d1=`#define NORMAL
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
}`,p1=`#define NORMAL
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
}`,m1=`#define PHONG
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
}`,x1=`#define PHONG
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
}`,g1=`#define STANDARD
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
}`,b1=`#define STANDARD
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
}`,v1=`#define TOON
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
}`,M1=`#define TOON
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
}`,y1=`uniform float size;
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
}`,_1=`uniform vec3 diffuse;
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
}`,w1=`#include <common>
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
}`,S1=`uniform vec3 color;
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
}`,E1=`uniform float rotation;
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
}`,T1=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Zd,alphahash_pars_fragment:$d,alphamap_fragment:Jd,alphamap_pars_fragment:jd,alphatest_fragment:Kd,alphatest_pars_fragment:Qd,aomap_fragment:t0,aomap_pars_fragment:e0,batching_pars_vertex:n0,batching_vertex:i0,begin_vertex:s0,beginnormal_vertex:r0,bsdfs:o0,iridescence_fragment:a0,bumpmap_pars_fragment:c0,clipping_planes_fragment:l0,clipping_planes_pars_fragment:f0,clipping_planes_pars_vertex:h0,clipping_planes_vertex:u0,color_fragment:d0,color_pars_fragment:p0,color_pars_vertex:m0,color_vertex:x0,common:g0,cube_uv_reflection_fragment:b0,defaultnormal_vertex:v0,displacementmap_pars_vertex:M0,displacementmap_vertex:y0,emissivemap_fragment:_0,emissivemap_pars_fragment:w0,colorspace_fragment:S0,colorspace_pars_fragment:E0,envmap_fragment:T0,envmap_common_pars_fragment:A0,envmap_pars_fragment:R0,envmap_pars_vertex:C0,envmap_physical_pars_fragment:H0,envmap_vertex:P0,fog_vertex:L0,fog_pars_vertex:I0,fog_fragment:N0,fog_pars_fragment:D0,gradientmap_pars_fragment:U0,lightmap_fragment:O0,lightmap_pars_fragment:F0,lights_lambert_fragment:z0,lights_lambert_pars_fragment:B0,lights_pars_begin:k0,lights_toon_fragment:V0,lights_toon_pars_fragment:G0,lights_phong_fragment:W0,lights_phong_pars_fragment:q0,lights_physical_fragment:X0,lights_physical_pars_fragment:Y0,lights_fragment_begin:Z0,lights_fragment_maps:$0,lights_fragment_end:J0,logdepthbuf_fragment:j0,logdepthbuf_pars_fragment:K0,logdepthbuf_pars_vertex:Q0,logdepthbuf_vertex:tp,map_fragment:ep,map_pars_fragment:np,map_particle_fragment:ip,map_particle_pars_fragment:sp,metalnessmap_fragment:rp,metalnessmap_pars_fragment:op,morphcolor_vertex:ap,morphnormal_vertex:cp,morphtarget_pars_vertex:lp,morphtarget_vertex:fp,normal_fragment_begin:hp,normal_fragment_maps:up,normal_pars_fragment:dp,normal_pars_vertex:pp,normal_vertex:mp,normalmap_pars_fragment:xp,clearcoat_normal_fragment_begin:gp,clearcoat_normal_fragment_maps:bp,clearcoat_pars_fragment:vp,iridescence_pars_fragment:Mp,opaque_fragment:yp,packing:_p,premultiplied_alpha_fragment:wp,project_vertex:Sp,dithering_fragment:Ep,dithering_pars_fragment:Tp,roughnessmap_fragment:Ap,roughnessmap_pars_fragment:Rp,shadowmap_pars_fragment:Cp,shadowmap_pars_vertex:Pp,shadowmap_vertex:Lp,shadowmask_pars_fragment:Ip,skinbase_vertex:Np,skinning_pars_vertex:Dp,skinning_vertex:Up,skinnormal_vertex:Op,specularmap_fragment:Fp,specularmap_pars_fragment:zp,tonemapping_fragment:Bp,tonemapping_pars_fragment:kp,transmission_fragment:Hp,transmission_pars_fragment:Vp,uv_pars_fragment:Gp,uv_pars_vertex:Wp,uv_vertex:qp,worldpos_vertex:Xp,background_vert:Yp,background_frag:Zp,backgroundCube_vert:$p,backgroundCube_frag:Jp,cube_vert:jp,cube_frag:Kp,depth_vert:Qp,depth_frag:t1,distanceRGBA_vert:e1,distanceRGBA_frag:n1,equirect_vert:i1,equirect_frag:s1,linedashed_vert:r1,linedashed_frag:o1,meshbasic_vert:a1,meshbasic_frag:c1,meshlambert_vert:l1,meshlambert_frag:f1,meshmatcap_vert:h1,meshmatcap_frag:u1,meshnormal_vert:d1,meshnormal_frag:p1,meshphong_vert:m1,meshphong_frag:x1,meshphysical_vert:g1,meshphysical_frag:b1,meshtoon_vert:v1,meshtoon_frag:M1,points_vert:y1,points_frag:_1,shadow_vert:w1,shadow_frag:S1,sprite_vert:E1,sprite_frag:T1},at={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},On={basic:{uniforms:en([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:en([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Gt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:en([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:en([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:en([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Gt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:en([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:en([at.points,at.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:en([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:en([at.common,at.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:en([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:en([at.sprite,at.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:en([at.common,at.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:en([at.lights,at.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};On.physical={uniforms:en([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var no={r:0,b:0,g:0};function A1(n,t,e,i,s,r,o){let a=new Gt(0),c=r===!0?0:1,l,f,u=null,h=0,d=null;function b(p,m){let v=!1,x=m.isScene===!0?m.background:null;x&&x.isTexture&&(x=(m.backgroundBlurriness>0?e:t).get(x)),x===null?g(a,c):x&&x.isColor&&(g(x,1),v=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Wo)?(f===void 0&&(f=new ue(new ar(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:Cs(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(S,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),f.material.uniforms.envMap.value=x,f.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,f.material.toneMapped=fe.getTransfer(x.colorSpace)!==ge,(u!==x||h!==x.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,u=x,h=x.version,d=n.toneMapping),f.layers.enableAll(),p.unshift(f,f.geometry,f.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ue(new lr(2,2),new Pe({name:"BackgroundMaterial",uniforms:Cs(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=fe.getTransfer(x.colorSpace)!==ge,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,d=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function g(p,m){p.getRGB(no,Ph(n)),i.buffers.color.setClear(no.r,no.g,no.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),c=m,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,g(a,c)},render:b}}function R1(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=p(null),l=c,f=!1;function u(P,I,U,O,z){let H=!1;if(o){let $=g(O,U,I);l!==$&&(l=$,d(l.object)),H=m(P,O,U,z),H&&v(P,O,U,z)}else{let $=I.wireframe===!0;(l.geometry!==O.id||l.program!==U.id||l.wireframe!==$)&&(l.geometry=O.id,l.program=U.id,l.wireframe=$,H=!0)}z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(H||f)&&(f=!1,L(P,I,U,O),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function h(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function d(P){return i.isWebGL2?n.bindVertexArray(P):r.bindVertexArrayOES(P)}function b(P){return i.isWebGL2?n.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function g(P,I,U){let O=U.wireframe===!0,z=a[P.id];z===void 0&&(z={},a[P.id]=z);let H=z[I.id];H===void 0&&(H={},z[I.id]=H);let $=H[O];return $===void 0&&($=p(h()),H[O]=$),$}function p(P){let I=[],U=[],O=[];for(let z=0;z<s;z++)I[z]=0,U[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:O,object:P,attributes:{},index:null}}function m(P,I,U,O){let z=l.attributes,H=I.attributes,$=0,Q=U.getAttributes();for(let j in Q)if(Q[j].location>=0){let K=z[j],ft=H[j];if(ft===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(ft=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(ft=P.instanceColor)),K===void 0||K.attribute!==ft||ft&&K.data!==ft.data)return!0;$++}return l.attributesNum!==$||l.index!==O}function v(P,I,U,O){let z={},H=I.attributes,$=0,Q=U.getAttributes();for(let j in Q)if(Q[j].location>=0){let K=H[j];K===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(K=P.instanceColor));let ft={};ft.attribute=K,K&&K.data&&(ft.data=K.data),z[j]=ft,$++}l.attributes=z,l.attributesNum=$,l.index=O}function x(){let P=l.newAttributes;for(let I=0,U=P.length;I<U;I++)P[I]=0}function M(P){S(P,0)}function S(P,I){let U=l.newAttributes,O=l.enabledAttributes,z=l.attributeDivisors;U[P]=1,O[P]===0&&(n.enableVertexAttribArray(P),O[P]=1),z[P]!==I&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,I),z[P]=I)}function w(){let P=l.newAttributes,I=l.enabledAttributes;for(let U=0,O=I.length;U<O;U++)I[U]!==P[U]&&(n.disableVertexAttribArray(U),I[U]=0)}function _(P,I,U,O,z,H,$){$===!0?n.vertexAttribIPointer(P,I,U,z,H):n.vertexAttribPointer(P,I,U,O,z,H)}function L(P,I,U,O){if(i.isWebGL2===!1&&(P.isInstancedMesh||O.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let z=O.attributes,H=U.getAttributes(),$=I.defaultAttributeValues;for(let Q in H){let j=H[Q];if(j.location>=0){let X=z[Q];if(X===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(X=P.instanceColor)),X!==void 0){let K=X.normalized,ft=X.itemSize,vt=e.get(X);if(vt===void 0)continue;let ht=vt.buffer,Pt=vt.type,Dt=vt.bytesPerElement,Lt=i.isWebGL2===!0&&(Pt===n.INT||Pt===n.UNSIGNED_INT||X.gpuType===bh);if(X.isInterleavedBufferAttribute){let Wt=X.data,V=Wt.stride,Re=X.offset;if(Wt.isInstancedInterleavedBuffer){for(let It=0;It<j.locationSize;It++)S(j.location+It,Wt.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Wt.meshPerAttribute*Wt.count)}else for(let It=0;It<j.locationSize;It++)M(j.location+It);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let It=0;It<j.locationSize;It++)_(j.location+It,ft/j.locationSize,Pt,K,V*Dt,(Re+ft/j.locationSize*It)*Dt,Lt)}else{if(X.isInstancedBufferAttribute){for(let Wt=0;Wt<j.locationSize;Wt++)S(j.location+Wt,X.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Wt=0;Wt<j.locationSize;Wt++)M(j.location+Wt);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let Wt=0;Wt<j.locationSize;Wt++)_(j.location+Wt,ft/j.locationSize,Pt,K,ft*Dt,ft/j.locationSize*Wt*Dt,Lt)}}else if($!==void 0){let K=$[Q];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(j.location,K);break;case 3:n.vertexAttrib3fv(j.location,K);break;case 4:n.vertexAttrib4fv(j.location,K);break;default:n.vertexAttrib1fv(j.location,K)}}}}w()}function y(){k();for(let P in a){let I=a[P];for(let U in I){let O=I[U];for(let z in O)b(O[z].object),delete O[z];delete I[U]}delete a[P]}}function E(P){if(a[P.id]===void 0)return;let I=a[P.id];for(let U in I){let O=I[U];for(let z in O)b(O[z].object),delete O[z];delete I[U]}delete a[P.id]}function N(P){for(let I in a){let U=a[I];if(U[P.id]===void 0)continue;let O=U[P.id];for(let z in O)b(O[z].object),delete O[z];delete U[P.id]}}function k(){q(),f=!0,l!==c&&(l=c,d(l.object))}function q(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:k,resetDefaultState:q,dispose:y,releaseStatesOfGeometry:E,releaseStatesOfProgram:N,initAttributes:x,enableAttribute:M,disableUnusedAttributes:w}}function C1(n,t,e,i){let s=i.isWebGL2,r;function o(f){r=f}function a(f,u){n.drawArrays(r,f,u),e.update(u,r,1)}function c(f,u,h){if(h===0)return;let d,b;if(s)d=n,b="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),b="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[b](r,f,u,h),e.update(u,r,h)}function l(f,u,h){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let b=0;b<h;b++)this.render(f[b],u[b]);else{d.multiDrawArraysWEBGL(r,f,0,u,0,h);let b=0;for(let g=0;g<h;g++)b+=u[g];e.update(b,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function P1(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),f=e.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),b=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=h>0,M=o||t.has("OES_texture_float"),S=x&&M,w=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:f,maxTextures:u,maxVertexTextures:h,maxTextureSize:d,maxCubemapSize:b,maxAttributes:g,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:v,vertexTextures:x,floatFragmentTextures:M,floatVertexTextures:S,maxSamples:w}}function L1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Qn,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||i!==0||s;return s=h,i=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){let b=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||b===null||b.length===0||r&&!p)r?f(null):l();else{let v=r?0:i,x=v*4,M=m.clippingState||null;c.value=M,M=f(b,h,x,d);for(let S=0;S!==x;++S)M[S]=e[S];m.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(u,h,d,b){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=c.value,b!==!0||p===null){let m=d+g*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,M=d;x!==g;++x,M+=4)o.copy(u[x]).applyMatrix4(v,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function I1(n){let t=new WeakMap;function e(o,a){return a===sc?o.mapping=As:a===rc&&(o.mapping=Rs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===sc||a===rc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new dc(c.height/2);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ro=class extends Ps{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ys=4,Uf=[.125,.215,.35,.446,.526,.582],ki=20,Za=new Ro,Of=new Gt,$a=null,Ja=0,ja=0,Bi=(1+Math.sqrt(5))/2,bs=1/Bi,Ff=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,Bi,bs),new D(0,Bi,-bs),new D(bs,0,Bi),new D(-bs,0,Bi),new D(Bi,bs,0),new D(-Bi,bs,0)],Ls=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){$a=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),ja=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($a,Ja,ja),t.scissorTest=!1,io(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===As||t.mapping===Rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$a=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),ja=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ve,minFilter:Ve,generateMipmaps:!1,type:Wi,format:Cn,colorSpace:Pn,depthBuffer:!1},s=zf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=N1(r)),this._blurMaterial=D1(r,t,e)}return s}_compileMaterial(t){let e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,Za)}_sceneToCubeUV(t,e,i,s){let a=new nn(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,h=f.toneMapping;f.getClearColor(Of),f.toneMapping=Mi,f.autoClear=!1;let d=new or({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),b=new ue(new ar,d),g=!1,p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,g=!0):(d.color.copy(Of),g=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):v===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let x=this._cubeSize;io(s,v*x,m>2?x:0,x,x),f.setRenderTarget(s),g&&f.render(b,a),f.render(t,a)}b.geometry.dispose(),b.material.dispose(),f.toneMapping=h,f.autoClear=u,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===As||t.mapping===Rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;io(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Za)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ff[(s-1)%Ff.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new ue(this._lodPlanes[s],l),h=l.uniforms,d=this._sizeLods[i]-1,b=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ki-1),g=r/b,p=isFinite(r)?1+Math.floor(f*g):ki;p>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ki}`);let m=[],v=0;for(let _=0;_<ki;++_){let L=_/g,y=Math.exp(-L*L/2);m.push(y),_===0?v+=y:_<p&&(v+=2*y)}for(let _=0;_<m.length;_++)m[_]=m[_]/v;h.envMap.value=t.texture,h.samples.value=p,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:x}=this;h.dTheta.value=b,h.mipInt.value=x-i;let M=this._sizeLods[s],S=3*M*(s>x-ys?s-x+ys:0),w=4*(this._cubeSize-M);io(e,S,w,3*M,2*M),c.setRenderTarget(e),c.render(u,Za)}};function N1(n){let t=[],e=[],i=[],s=n,r=n-ys+1+Uf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-ys?c=Uf[o-n+ys-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),f=-l,u=1+l,h=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,b=6,g=3,p=2,m=1,v=new Float32Array(g*b*d),x=new Float32Array(p*b*d),M=new Float32Array(m*b*d);for(let w=0;w<d;w++){let _=w%3*2/3-1,L=w>2?0:-1,y=[_,L,0,_+2/3,L,0,_+2/3,L+1,0,_,L,0,_+2/3,L+1,0,_,L+1,0];v.set(y,g*b*w),x.set(h,p*b*w);let E=[w,w,w,w,w,w];M.set(E,m*b*w)}let S=new Ge;S.setAttribute("position",new ve(v,g)),S.setAttribute("uv",new ve(x,p)),S.setAttribute("faceIndex",new ve(M,m)),t.push(S),s>ys&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function zf(n,t,e){let i=new fn(n,t,e);return i.texture.mapping=Wo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function io(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function D1(n,t,e){let i=new Float32Array(ki),s=new D(0,1,0);return new Pe({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Bf(){return new Pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function kf(){return new Pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Qc(){return`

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
	`}function U1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===sc||c===rc,f=c===As||c===Rs;if(l||f)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Ls(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||f&&u&&s(u)){e===null&&(e=new Ls(n));let h=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,h),a.addEventListener("dispose",r),h.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function O1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function F1(n,t,e,i){let s={},r=new WeakMap;function o(u){let h=u.target;h.index!==null&&t.remove(h.index);for(let b in h.attributes)t.remove(h.attributes[b]);for(let b in h.morphAttributes){let g=h.morphAttributes[b];for(let p=0,m=g.length;p<m;p++)t.remove(g[p])}h.removeEventListener("dispose",o),delete s[h.id];let d=r.get(h);d&&(t.remove(d),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(u,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function c(u){let h=u.attributes;for(let b in h)t.update(h[b],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let b in d){let g=d[b];for(let p=0,m=g.length;p<m;p++)t.update(g[p],n.ARRAY_BUFFER)}}function l(u){let h=[],d=u.index,b=u.attributes.position,g=0;if(d!==null){let v=d.array;g=d.version;for(let x=0,M=v.length;x<M;x+=3){let S=v[x+0],w=v[x+1],_=v[x+2];h.push(S,w,w,_,_,S)}}else if(b!==void 0){let v=b.array;g=b.version;for(let x=0,M=v.length/3-1;x<M;x+=3){let S=x+0,w=x+1,_=x+2;h.push(S,w,w,_,_,S)}}else return;let p=new(Rh(h)?To:Eo)(h,1);p.version=g;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function f(u){let h=r.get(u);if(h){let d=u.index;d!==null&&h.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function z1(n,t,e,i){let s=i.isWebGL2,r;function o(d){r=d}let a,c;function l(d){a=d.type,c=d.bytesPerElement}function f(d,b){n.drawElements(r,b,a,d*c),e.update(b,r,1)}function u(d,b,g){if(g===0)return;let p,m;if(s)p=n,m="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,b,a,d*c,g),e.update(b,r,g)}function h(d,b,g){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<g;m++)this.render(d[m]/c,b[m]);else{p.multiDrawElementsWEBGL(r,b,0,a,d,0,g);let m=0;for(let v=0;v<g;v++)m+=b[v];e.update(m,r,1)}}this.setMode=o,this.setIndex=l,this.render=f,this.renderInstances=u,this.renderMultiDraw=h}function B1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function k1(n,t){return n[0]-t[0]}function H1(n,t){return Math.abs(t[1])-Math.abs(n[1])}function V1(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new Te,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,f,u){let h=l.morphTargetInfluences;if(t.isWebGL2===!0){let d=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,b=d!==void 0?d.length:0,g=r.get(f);if(g===void 0||g.count!==b){let P=function(){k.dispose(),r.delete(f),f.removeEventListener("dispose",P)};g!==void 0&&g.texture.dispose();let v=f.morphAttributes.position!==void 0,x=f.morphAttributes.normal!==void 0,M=f.morphAttributes.color!==void 0,S=f.morphAttributes.position||[],w=f.morphAttributes.normal||[],_=f.morphAttributes.color||[],L=0;v===!0&&(L=1),x===!0&&(L=2),M===!0&&(L=3);let y=f.attributes.position.count*L,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let N=new Float32Array(y*E*4*b),k=new yo(N,y,E,b);k.type=bi,k.needsUpdate=!0;let q=L*4;for(let I=0;I<b;I++){let U=S[I],O=w[I],z=_[I],H=y*E*4*I;for(let $=0;$<U.count;$++){let Q=$*q;v===!0&&(o.fromBufferAttribute(U,$),N[H+Q+0]=o.x,N[H+Q+1]=o.y,N[H+Q+2]=o.z,N[H+Q+3]=0),x===!0&&(o.fromBufferAttribute(O,$),N[H+Q+4]=o.x,N[H+Q+5]=o.y,N[H+Q+6]=o.z,N[H+Q+7]=0),M===!0&&(o.fromBufferAttribute(z,$),N[H+Q+8]=o.x,N[H+Q+9]=o.y,N[H+Q+10]=o.z,N[H+Q+11]=z.itemSize===4?o.w:1)}}g={count:b,texture:k,size:new gt(y,E)},r.set(f,g),f.addEventListener("dispose",P)}let p=0;for(let v=0;v<h.length;v++)p+=h[v];let m=f.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",m),u.getUniforms().setValue(n,"morphTargetInfluences",h),u.getUniforms().setValue(n,"morphTargetsTexture",g.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}else{let d=h===void 0?0:h.length,b=i[f.id];if(b===void 0||b.length!==d){b=[];for(let x=0;x<d;x++)b[x]=[x,0];i[f.id]=b}for(let x=0;x<d;x++){let M=b[x];M[0]=x,M[1]=h[x]}b.sort(H1);for(let x=0;x<8;x++)x<d&&b[x][1]?(a[x][0]=b[x][0],a[x][1]=b[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(k1);let g=f.morphAttributes.position,p=f.morphAttributes.normal,m=0;for(let x=0;x<8;x++){let M=a[x],S=M[0],w=M[1];S!==Number.MAX_SAFE_INTEGER&&w?(g&&f.getAttribute("morphTarget"+x)!==g[S]&&f.setAttribute("morphTarget"+x,g[S]),p&&f.getAttribute("morphNormal"+x)!==p[S]&&f.setAttribute("morphNormal"+x,p[S]),s[x]=w,m+=w):(g&&f.hasAttribute("morphTarget"+x)===!0&&f.deleteAttribute("morphTarget"+x),p&&f.hasAttribute("morphNormal"+x)===!0&&f.deleteAttribute("morphNormal"+x),s[x]=0)}let v=f.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",v),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function G1(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,f=c.geometry,u=t.get(c,f);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Is=class extends ln{constructor(t,e,i,s,r,o,a,c,l,f){if(f=f!==void 0?f:Hi,f!==Hi&&f!==_i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Hi&&(i=gi),i===void 0&&f===_i&&(i=ni),super(null,s,r,o,a,c,f,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ke,this.minFilter=c!==void 0?c:ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ih=new ln,Nh=new Is(1,1);Nh.compareFunction=Ah;var Dh=new yo,Uh=new hc,Oh=new Ao,Hf=[],Vf=[],Gf=new Float32Array(16),Wf=new Float32Array(9),qf=new Float32Array(4);function Us(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Hf[s];if(r===void 0&&(r=new Float32Array(s),Hf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ie(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Xo(n,t){let e=Vf[t];e===void 0&&(e=new Int32Array(t),Vf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function W1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function q1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function X1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function Y1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function Z1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ie(e,i))return;qf.set(i),n.uniformMatrix2fv(this.addr,!1,qf),Ne(e,i)}}function $1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ie(e,i))return;Wf.set(i),n.uniformMatrix3fv(this.addr,!1,Wf),Ne(e,i)}}function J1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ie(e,i))return;Gf.set(i),n.uniformMatrix4fv(this.addr,!1,Gf),Ne(e,i)}}function j1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function K1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function Q1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function t2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function e2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function n2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function i2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function s2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function r2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Nh:Ih;e.setTexture2D(t||r,s)}function o2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Uh,s)}function a2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Oh,s)}function c2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Dh,s)}function l2(n){switch(n){case 5126:return W1;case 35664:return q1;case 35665:return X1;case 35666:return Y1;case 35674:return Z1;case 35675:return $1;case 35676:return J1;case 5124:case 35670:return j1;case 35667:case 35671:return K1;case 35668:case 35672:return Q1;case 35669:case 35673:return t2;case 5125:return e2;case 36294:return n2;case 36295:return i2;case 36296:return s2;case 35678:case 36198:case 36298:case 36306:case 35682:return r2;case 35679:case 36299:case 36307:return o2;case 35680:case 36300:case 36308:case 36293:return a2;case 36289:case 36303:case 36311:case 36292:return c2}}function f2(n,t){n.uniform1fv(this.addr,t)}function h2(n,t){let e=Us(t,this.size,2);n.uniform2fv(this.addr,e)}function u2(n,t){let e=Us(t,this.size,3);n.uniform3fv(this.addr,e)}function d2(n,t){let e=Us(t,this.size,4);n.uniform4fv(this.addr,e)}function p2(n,t){let e=Us(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function m2(n,t){let e=Us(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function x2(n,t){let e=Us(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function g2(n,t){n.uniform1iv(this.addr,t)}function b2(n,t){n.uniform2iv(this.addr,t)}function v2(n,t){n.uniform3iv(this.addr,t)}function M2(n,t){n.uniform4iv(this.addr,t)}function y2(n,t){n.uniform1uiv(this.addr,t)}function _2(n,t){n.uniform2uiv(this.addr,t)}function w2(n,t){n.uniform3uiv(this.addr,t)}function S2(n,t){n.uniform4uiv(this.addr,t)}function E2(n,t,e){let i=this.cache,s=t.length,r=Xo(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ih,r[o])}function T2(n,t,e){let i=this.cache,s=t.length,r=Xo(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Uh,r[o])}function A2(n,t,e){let i=this.cache,s=t.length,r=Xo(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Oh,r[o])}function R2(n,t,e){let i=this.cache,s=t.length,r=Xo(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Dh,r[o])}function C2(n){switch(n){case 5126:return f2;case 35664:return h2;case 35665:return u2;case 35666:return d2;case 35674:return p2;case 35675:return m2;case 35676:return x2;case 5124:case 35670:return g2;case 35667:case 35671:return b2;case 35668:case 35672:return v2;case 35669:case 35673:return M2;case 5125:return y2;case 36294:return _2;case 36295:return w2;case 36296:return S2;case 35678:case 36198:case 36298:case 36306:case 35682:return E2;case 35679:case 36299:case 36307:return T2;case 35680:case 36300:case 36308:case 36293:return A2;case 36289:case 36303:case 36311:case 36292:return R2}}var pc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=l2(e.type)}},mc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=C2(e.type)}},xc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Ka=/(\w+)(\])?(\[|\.)?/g;function Xf(n,t){n.seq.push(t),n.map[t.id]=t}function P2(n,t,e){let i=n.name,s=i.length;for(Ka.lastIndex=0;;){let r=Ka.exec(i),o=Ka.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Xf(e,l===void 0?new pc(a,n,t):new mc(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new xc(a),Xf(e,u)),e=u}}}var Ts=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);P2(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Yf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var L2=37297,I2=0;function N2(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function D2(n){let t=fe.getPrimaries(fe.workingColorSpace),e=fe.getPrimaries(n),i;switch(t===e?i="":t===xo&&e===mo?i="LinearDisplayP3ToLinearSRGB":t===mo&&e===xo&&(i="LinearSRGBToLinearDisplayP3"),n){case Pn:case qo:return[i,"LinearTransferOETF"];case He:case jc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Zf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+N2(n.getShaderSource(t),o)}else return s}function U2(n,t){let e=D2(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function O2(n,t){let e;switch(t){case ed:e="Linear";break;case nd:e="Reinhard";break;case id:e="OptimizedCineon";break;case sd:e="ACESFilmic";break;case od:e="AgX";break;case rd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function F2(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(_s).join(`
`)}function z2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(_s).join(`
`)}function B2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function k2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function _s(n){return n!==""}function $f(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var H2=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(n){return n.replace(H2,G2)}var V2=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function G2(n,t){let e=jt[t];if(e===void 0){let i=V2.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return gc(e)}var W2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jf(n){return n.replace(W2,q2)}function q2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kf(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function X2(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Vo?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Iu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function Y2(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case As:case Rs:t="ENVMAP_TYPE_CUBE";break;case Wo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Z2(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Rs&&(t="ENVMAP_MODE_REFRACTION"),t}function $2(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case xh:t="ENVMAP_BLENDING_MULTIPLY";break;case Qu:t="ENVMAP_BLENDING_MIX";break;case td:t="ENVMAP_BLENDING_ADD";break}return t}function J2(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function j2(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=X2(e),l=Y2(e),f=Z2(e),u=$2(e),h=J2(e),d=e.isWebGL2?"":F2(e),b=z2(e),g=B2(r),p=s.createProgram(),m,v,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_s).join(`
`),m.length>0&&(m+=`
`),v=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_s).join(`
`),v.length>0&&(v+=`
`)):(m=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),v=[d,Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?jt.tonemapping_pars_fragment:"",e.toneMapping!==Mi?O2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,U2("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_s).join(`
`)),o=gc(o),o=$f(o,e),o=Jf(o,e),a=gc(a),a=$f(a,e),a=Jf(a,e),o=jf(o),a=jf(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[b,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let M=x+m+o,S=x+v+a,w=Yf(s,s.VERTEX_SHADER,M),_=Yf(s,s.FRAGMENT_SHADER,S);s.attachShader(p,w),s.attachShader(p,_),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function L(k){if(n.debug.checkShaderErrors){let q=s.getProgramInfoLog(p).trim(),P=s.getShaderInfoLog(w).trim(),I=s.getShaderInfoLog(_).trim(),U=!0,O=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,w,_);else{let z=Zf(s,w,"vertex"),H=Zf(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+q+`
`+z+`
`+H)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(P===""||I==="")&&(O=!1);O&&(k.diagnostics={runnable:U,programLog:q,vertexShader:{log:P,prefix:m},fragmentShader:{log:I,prefix:v}})}s.deleteShader(w),s.deleteShader(_),y=new Ts(s,p),E=k2(s,p)}let y;this.getUniforms=function(){return y===void 0&&L(this),y};let E;this.getAttributes=function(){return E===void 0&&L(this),E};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,L2)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=I2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=_,this}var K2=0,bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new vc(t),e.set(t,i)),i}},vc=class{constructor(t){this.id=K2++,this.code=t,this.usedTimes=0}};function Q2(n,t,e,i,s,r,o){let a=new So,c=new bc,l=[],f=s.isWebGL2,u=s.logarithmicDepthBuffer,h=s.vertexTextures,d=s.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return y===0?"uv":`uv${y}`}function p(y,E,N,k,q){let P=k.fog,I=q.geometry,U=y.isMeshStandardMaterial?k.environment:null,O=(y.isMeshStandardMaterial?e:t).get(y.envMap||U),z=O&&O.mapping===Wo?O.image.height:null,H=b[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let $=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Q=$!==void 0?$.length:0,j=0;I.morphAttributes.position!==void 0&&(j=1),I.morphAttributes.normal!==void 0&&(j=2),I.morphAttributes.color!==void 0&&(j=3);let X,K,ft,vt;if(H){let _t=On[H];X=_t.vertexShader,K=_t.fragmentShader}else X=y.vertexShader,K=y.fragmentShader,c.update(y),ft=c.getVertexShaderID(y),vt=c.getFragmentShaderID(y);let ht=n.getRenderTarget(),Pt=q.isInstancedMesh===!0,Dt=q.isBatchedMesh===!0,Lt=!!y.map,Wt=!!y.matcap,V=!!O,Re=!!y.aoMap,It=!!y.lightMap,Ut=!!y.bumpMap,St=!!y.normalMap,pe=!!y.displacementMap,Zt=!!y.emissiveMap,C=!!y.metalnessMap,A=!!y.roughnessMap,G=y.anisotropy>0,st=y.clearcoat>0,nt=y.iridescence>0,it=y.sheen>0,Et=y.transmission>0,ut=G&&!!y.anisotropyMap,bt=st&&!!y.clearcoatMap,Nt=st&&!!y.clearcoatNormalMap,kt=st&&!!y.clearcoatRoughnessMap,et=nt&&!!y.iridescenceMap,ee=nt&&!!y.iridescenceThicknessMap,qt=it&&!!y.sheenColorMap,Ft=it&&!!y.sheenRoughnessMap,At=!!y.specularMap,mt=!!y.specularColorMap,Ht=!!y.specularIntensityMap,se=Et&&!!y.transmissionMap,xe=Et&&!!y.thicknessMap,Xt=!!y.gradientMap,ot=!!y.alphaMap,T=y.alphaTest>0,F=!!y.alphaHash,J=!!y.extensions,ct=!!I.attributes.uv1,rt=!!I.attributes.uv2,dt=!!I.attributes.uv3,yt=Mi;return y.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(yt=n.toneMapping),{isWebGL2:f,shaderID:H,shaderType:y.type,shaderName:y.name,vertexShader:X,fragmentShader:K,defines:y.defines,customVertexShaderID:ft,customFragmentShaderID:vt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Dt,instancing:Pt,instancingColor:Pt&&q.instanceColor!==null,supportsVertexTextures:h,outputColorSpace:ht===null?n.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Pn,map:Lt,matcap:Wt,envMap:V,envMapMode:V&&O.mapping,envMapCubeUVHeight:z,aoMap:Re,lightMap:It,bumpMap:Ut,normalMap:St,displacementMap:h&&pe,emissiveMap:Zt,normalMapObjectSpace:St&&y.normalMapType===gd,normalMapTangentSpace:St&&y.normalMapType===Th,metalnessMap:C,roughnessMap:A,anisotropy:G,anisotropyMap:ut,clearcoat:st,clearcoatMap:bt,clearcoatNormalMap:Nt,clearcoatRoughnessMap:kt,iridescence:nt,iridescenceMap:et,iridescenceThicknessMap:ee,sheen:it,sheenColorMap:qt,sheenRoughnessMap:Ft,specularMap:At,specularColorMap:mt,specularIntensityMap:Ht,transmission:Et,transmissionMap:se,thicknessMap:xe,gradientMap:Xt,opaque:y.transparent===!1&&y.blending===Ss,alphaMap:ot,alphaTest:T,alphaHash:F,combine:y.combine,mapUv:Lt&&g(y.map.channel),aoMapUv:Re&&g(y.aoMap.channel),lightMapUv:It&&g(y.lightMap.channel),bumpMapUv:Ut&&g(y.bumpMap.channel),normalMapUv:St&&g(y.normalMap.channel),displacementMapUv:pe&&g(y.displacementMap.channel),emissiveMapUv:Zt&&g(y.emissiveMap.channel),metalnessMapUv:C&&g(y.metalnessMap.channel),roughnessMapUv:A&&g(y.roughnessMap.channel),anisotropyMapUv:ut&&g(y.anisotropyMap.channel),clearcoatMapUv:bt&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:Nt&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kt&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:et&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&g(y.sheenRoughnessMap.channel),specularMapUv:At&&g(y.specularMap.channel),specularColorMapUv:mt&&g(y.specularColorMap.channel),specularIntensityMapUv:Ht&&g(y.specularIntensityMap.channel),transmissionMapUv:se&&g(y.transmissionMap.channel),thicknessMapUv:xe&&g(y.thicknessMap.channel),alphaMapUv:ot&&g(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(St||G),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,vertexUv1s:ct,vertexUv2s:rt,vertexUv3s:dt,pointsUvs:q.isPoints===!0&&!!I.attributes.uv&&(Lt||ot),fog:!!P,useFog:y.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:q.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:j,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:yt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Lt&&y.map.isVideoTexture===!0&&fe.getTransfer(y.map.colorSpace)===ge,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===je,flipSided:y.side===Ke,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:J&&y.extensions.derivatives===!0,extensionFragDepth:J&&y.extensions.fragDepth===!0,extensionDrawBuffers:J&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:J&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:J&&y.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:f||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function m(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)E.push(N),E.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(v(E,y),x(E,y),E.push(n.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function v(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function x(y,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),y.push(a.mask)}function M(y){let E=b[y.type],N;if(E){let k=On[E];N=Vd.clone(k.uniforms)}else N=y.uniforms;return N}function S(y,E){let N;for(let k=0,q=l.length;k<q;k++){let P=l[k];if(P.cacheKey===E){N=P,++N.usedTimes;break}}return N===void 0&&(N=new j2(n,E,y,r),l.push(N)),N}function w(y){if(--y.usedTimes===0){let E=l.indexOf(y);l[E]=l[l.length-1],l.pop(),y.destroy()}}function _(y){c.remove(y)}function L(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:M,acquireProgram:S,releaseProgram:w,releaseShaderCache:_,programs:l,dispose:L}}function tm(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function em(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Qf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function th(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,h,d,b,g,p){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:h,material:d,groupOrder:b,renderOrder:u.renderOrder,z:g,group:p},n[t]=m):(m.id=u.id,m.object=u,m.geometry=h,m.material=d,m.groupOrder=b,m.renderOrder=u.renderOrder,m.z=g,m.group=p),t++,m}function a(u,h,d,b,g,p){let m=o(u,h,d,b,g,p);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(u,h,d,b,g,p){let m=o(u,h,d,b,g,p);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,h){e.length>1&&e.sort(u||em),i.length>1&&i.sort(h||Qf),s.length>1&&s.sort(h||Qf)}function f(){for(let u=t,h=n.length;u<h;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function nm(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new th,n.set(i,[o])):s>=r.length?(o=new th,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function im(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Gt};break;case"SpotLight":e={position:new D,direction:new D,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function sm(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var rm=0;function om(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function am(n,t){let e=new im,i=sm(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)s.probe.push(new D);let r=new D,o=new re,a=new re;function c(f,u){let h=0,d=0,b=0;for(let k=0;k<9;k++)s.probe[k].set(0,0,0);let g=0,p=0,m=0,v=0,x=0,M=0,S=0,w=0,_=0,L=0,y=0;f.sort(om);let E=u===!0?Math.PI:1;for(let k=0,q=f.length;k<q;k++){let P=f[k],I=P.color,U=P.intensity,O=P.distance,z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=I.r*U*E,d+=I.g*U*E,b+=I.b*U*E;else if(P.isLightProbe){for(let H=0;H<9;H++)s.probe[H].addScaledVector(P.sh.coefficients[H],U);y++}else if(P.isDirectionalLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity*E),P.castShadow){let $=P.shadow,Q=i.get(P);Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,s.directionalShadow[g]=Q,s.directionalShadowMap[g]=z,s.directionalShadowMatrix[g]=P.shadow.matrix,M++}s.directional[g]=H,g++}else if(P.isSpotLight){let H=e.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(I).multiplyScalar(U*E),H.distance=O,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,s.spot[m]=H;let $=P.shadow;if(P.map&&(s.spotLightMap[_]=P.map,_++,$.updateMatrices(P),P.castShadow&&L++),s.spotLightMatrix[m]=$.matrix,P.castShadow){let Q=i.get(P);Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,s.spotShadow[m]=Q,s.spotShadowMap[m]=z,w++}m++}else if(P.isRectAreaLight){let H=e.get(P);H.color.copy(I).multiplyScalar(U),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),s.rectArea[v]=H,v++}else if(P.isPointLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity*E),H.distance=P.distance,H.decay=P.decay,P.castShadow){let $=P.shadow,Q=i.get(P);Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,Q.shadowCameraNear=$.camera.near,Q.shadowCameraFar=$.camera.far,s.pointShadow[p]=Q,s.pointShadowMap[p]=z,s.pointShadowMatrix[p]=P.shadow.matrix,S++}s.point[p]=H,p++}else if(P.isHemisphereLight){let H=e.get(P);H.skyColor.copy(P.color).multiplyScalar(U*E),H.groundColor.copy(P.groundColor).multiplyScalar(U*E),s.hemi[x]=H,x++}}v>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=at.LTC_FLOAT_1,s.rectAreaLTC2=at.LTC_FLOAT_2):(s.rectAreaLTC1=at.LTC_HALF_1,s.rectAreaLTC2=at.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=at.LTC_FLOAT_1,s.rectAreaLTC2=at.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=at.LTC_HALF_1,s.rectAreaLTC2=at.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=h,s.ambient[1]=d,s.ambient[2]=b;let N=s.hash;(N.directionalLength!==g||N.pointLength!==p||N.spotLength!==m||N.rectAreaLength!==v||N.hemiLength!==x||N.numDirectionalShadows!==M||N.numPointShadows!==S||N.numSpotShadows!==w||N.numSpotMaps!==_||N.numLightProbes!==y)&&(s.directional.length=g,s.spot.length=m,s.rectArea.length=v,s.point.length=p,s.hemi.length=x,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=S,s.pointShadowMap.length=S,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=S,s.spotLightMatrix.length=w+_-L,s.spotLightMap.length=_,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=y,N.directionalLength=g,N.pointLength=p,N.spotLength=m,N.rectAreaLength=v,N.hemiLength=x,N.numDirectionalShadows=M,N.numPointShadows=S,N.numSpotShadows=w,N.numSpotMaps=_,N.numLightProbes=y,s.version=rm++)}function l(f,u){let h=0,d=0,b=0,g=0,p=0,m=u.matrixWorldInverse;for(let v=0,x=f.length;v<x;v++){let M=f[v];if(M.isDirectionalLight){let S=s.directional[h];S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),h++}else if(M.isSpotLight){let S=s.spot[b];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),b++}else if(M.isRectAreaLight){let S=s.rectArea[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),a.identity(),o.copy(M.matrixWorld),o.premultiply(m),a.extractRotation(o),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let S=s.point[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let S=s.hemi[p];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),p++}}}return{setup:c,setupView:l,state:s}}function eh(n,t){let e=new am(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function c(u){e.setup(i,u)}function l(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function cm(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),c;return a===void 0?(c=new eh(n,t),e.set(r,[c])):o>=a.length?(c=new eh(n,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:i,dispose:s}}var fr=class extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Mc=class extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},lm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fm=`uniform sampler2D shadow_pass;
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
}`;function hm(n,t,e){let i=new cr,s=new gt,r=new gt,o=new Te,a=new fr({depthPacking:Jc}),c=new Mc,l={},f=e.maxTextureSize,u={[Fn]:Ke,[Ke]:Fn,[je]:je},h=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:lm,fragmentShader:fm}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let b=new Ge;b.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ue(b,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vo;let m=this.type;this.render=function(w,_,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let y=n.getRenderTarget(),E=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),k=n.state;k.setBlending(vi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let q=m!==Kn&&this.type===Kn,P=m===Kn&&this.type!==Kn;for(let I=0,U=w.length;I<U;I++){let O=w[I],z=O.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let H=z.getFrameExtents();if(s.multiply(H),r.copy(z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/H.x),s.x=r.x*H.x,z.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/H.y),s.y=r.y*H.y,z.mapSize.y=r.y)),z.map===null||q===!0||P===!0){let Q=this.type!==Kn?{minFilter:ke,magFilter:ke}:{};z.map!==null&&z.map.dispose(),z.map=new fn(s.x,s.y,Q),z.map.texture.name=O.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let $=z.getViewportCount();for(let Q=0;Q<$;Q++){let j=z.getViewport(Q);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),k.viewport(o),z.updateMatrices(O,Q),i=z.getFrustum(),M(_,L,z.camera,O,this.type)}z.isPointLightShadow!==!0&&this.type===Kn&&v(z,L),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(y,E,N)};function v(w,_){let L=t.update(g);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new fn(s.x,s.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,L,h,g,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,L,d,g,null)}function x(w,_,L,y){let E=null,N=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)E=N;else if(E=L.isPointLight===!0?c:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0){let k=E.uuid,q=_.uuid,P=l[k];P===void 0&&(P={},l[k]=P);let I=P[q];I===void 0&&(I=E.clone(),P[q]=I,_.addEventListener("dispose",S)),E=I}if(E.visible=_.visible,E.wireframe=_.wireframe,y===Kn?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:u[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,L.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let k=n.properties.get(E);k.light=L}return E}function M(w,_,L,y,E){if(w.visible===!1)return;if(w.layers.test(_.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===Kn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let q=t.update(w),P=w.material;if(Array.isArray(P)){let I=q.groups;for(let U=0,O=I.length;U<O;U++){let z=I[U],H=P[z.materialIndex];if(H&&H.visible){let $=x(w,H,y,E);w.onBeforeShadow(n,w,_,L,q,$,z),n.renderBufferDirect(L,null,q,$,w,z),w.onAfterShadow(n,w,_,L,q,$,z)}}}else if(P.visible){let I=x(w,P,y,E);w.onBeforeShadow(n,w,_,L,q,I,null),n.renderBufferDirect(L,null,q,I,w,null),w.onAfterShadow(n,w,_,L,q,I,null)}}let k=w.children;for(let q=0,P=k.length;q<P;q++)M(k[q],_,L,y,E)}function S(w){w.target.removeEventListener("dispose",S);for(let L in l){let y=l[L],E=w.target.uuid;E in y&&(y[E].dispose(),delete y[E])}}}function um(n,t,e){let i=e.isWebGL2;function s(){let T=!1,F=new Te,J=null,ct=new Te(0,0,0,0);return{setMask:function(rt){J!==rt&&!T&&(n.colorMask(rt,rt,rt,rt),J=rt)},setLocked:function(rt){T=rt},setClear:function(rt,dt,yt,Tt,_t){_t===!0&&(rt*=Tt,dt*=Tt,yt*=Tt),F.set(rt,dt,yt,Tt),ct.equals(F)===!1&&(n.clearColor(rt,dt,yt,Tt),ct.copy(F))},reset:function(){T=!1,J=null,ct.set(-1,0,0,0)}}}function r(){let T=!1,F=null,J=null,ct=null;return{setTest:function(rt){rt?Dt(n.DEPTH_TEST):Lt(n.DEPTH_TEST)},setMask:function(rt){F!==rt&&!T&&(n.depthMask(rt),F=rt)},setFunc:function(rt){if(J!==rt){switch(rt){case Xu:n.depthFunc(n.NEVER);break;case Yu:n.depthFunc(n.ALWAYS);break;case Zu:n.depthFunc(n.LESS);break;case fo:n.depthFunc(n.LEQUAL);break;case $u:n.depthFunc(n.EQUAL);break;case Ju:n.depthFunc(n.GEQUAL);break;case ju:n.depthFunc(n.GREATER);break;case Ku:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=rt}},setLocked:function(rt){T=rt},setClear:function(rt){ct!==rt&&(n.clearDepth(rt),ct=rt)},reset:function(){T=!1,F=null,J=null,ct=null}}}function o(){let T=!1,F=null,J=null,ct=null,rt=null,dt=null,yt=null,Tt=null,_t=null;return{setTest:function(Mt){T||(Mt?Dt(n.STENCIL_TEST):Lt(n.STENCIL_TEST))},setMask:function(Mt){F!==Mt&&!T&&(n.stencilMask(Mt),F=Mt)},setFunc:function(Mt,Rt,Vt){(J!==Mt||ct!==Rt||rt!==Vt)&&(n.stencilFunc(Mt,Rt,Vt),J=Mt,ct=Rt,rt=Vt)},setOp:function(Mt,Rt,Vt){(dt!==Mt||yt!==Rt||Tt!==Vt)&&(n.stencilOp(Mt,Rt,Vt),dt=Mt,yt=Rt,Tt=Vt)},setLocked:function(Mt){T=Mt},setClear:function(Mt){_t!==Mt&&(n.clearStencil(Mt),_t=Mt)},reset:function(){T=!1,F=null,J=null,ct=null,rt=null,dt=null,yt=null,Tt=null,_t=null}}}let a=new s,c=new r,l=new o,f=new WeakMap,u=new WeakMap,h={},d={},b=new WeakMap,g=[],p=null,m=!1,v=null,x=null,M=null,S=null,w=null,_=null,L=null,y=new Gt(0,0,0),E=0,N=!1,k=null,q=null,P=null,I=null,U=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,H=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec($)[1]),z=H>=1):$.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),z=H>=2);let Q=null,j={},X=n.getParameter(n.SCISSOR_BOX),K=n.getParameter(n.VIEWPORT),ft=new Te().fromArray(X),vt=new Te().fromArray(K);function ht(T,F,J,ct){let rt=new Uint8Array(4),dt=n.createTexture();n.bindTexture(T,dt),n.texParameteri(T,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(T,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let yt=0;yt<J;yt++)i&&(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)?n.texImage3D(F,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,rt):n.texImage2D(F+yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,rt);return dt}let Pt={};Pt[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Pt[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Dt(n.DEPTH_TEST),c.setFunc(fo),Zt(!1),C(Nl),Dt(n.CULL_FACE),St(vi);function Dt(T){h[T]!==!0&&(n.enable(T),h[T]=!0)}function Lt(T){h[T]!==!1&&(n.disable(T),h[T]=!1)}function Wt(T,F){return d[T]!==F?(n.bindFramebuffer(T,F),d[T]=F,i&&(T===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=F),T===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=F)),!0):!1}function V(T,F){let J=g,ct=!1;if(T)if(J=b.get(F),J===void 0&&(J=[],b.set(F,J)),T.isWebGLMultipleRenderTargets){let rt=T.texture;if(J.length!==rt.length||J[0]!==n.COLOR_ATTACHMENT0){for(let dt=0,yt=rt.length;dt<yt;dt++)J[dt]=n.COLOR_ATTACHMENT0+dt;J.length=rt.length,ct=!0}}else J[0]!==n.COLOR_ATTACHMENT0&&(J[0]=n.COLOR_ATTACHMENT0,ct=!0);else J[0]!==n.BACK&&(J[0]=n.BACK,ct=!0);ct&&(e.isWebGL2?n.drawBuffers(J):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(J))}function Re(T){return p!==T?(n.useProgram(T),p=T,!0):!1}let It={[ti]:n.FUNC_ADD,[Nu]:n.FUNC_SUBTRACT,[Du]:n.FUNC_REVERSE_SUBTRACT};if(i)It[Fl]=n.MIN,It[zl]=n.MAX;else{let T=t.get("EXT_blend_minmax");T!==null&&(It[Fl]=T.MIN_EXT,It[zl]=T.MAX_EXT)}let Ut={[Zc]:n.ZERO,[Go]:n.ONE,[Uu]:n.SRC_COLOR,[ir]:n.SRC_ALPHA,[Hu]:n.SRC_ALPHA_SATURATE,[Bu]:n.DST_COLOR,[Fu]:n.DST_ALPHA,[Ou]:n.ONE_MINUS_SRC_COLOR,[sr]:n.ONE_MINUS_SRC_ALPHA,[ku]:n.ONE_MINUS_DST_COLOR,[zu]:n.ONE_MINUS_DST_ALPHA,[Vu]:n.CONSTANT_COLOR,[Gu]:n.ONE_MINUS_CONSTANT_COLOR,[Wu]:n.CONSTANT_ALPHA,[qu]:n.ONE_MINUS_CONSTANT_ALPHA};function St(T,F,J,ct,rt,dt,yt,Tt,_t,Mt){if(T===vi){m===!0&&(Lt(n.BLEND),m=!1);return}if(m===!1&&(Dt(n.BLEND),m=!0),T!==Yc){if(T!==v||Mt!==N){if((x!==ti||w!==ti)&&(n.blendEquation(n.FUNC_ADD),x=ti,w=ti),Mt)switch(T){case Ss:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dl:n.blendFunc(n.ONE,n.ONE);break;case Ul:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ol:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}else switch(T){case Ss:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ul:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ol:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}M=null,S=null,_=null,L=null,y.set(0,0,0),E=0,v=T,N=Mt}return}rt=rt||F,dt=dt||J,yt=yt||ct,(F!==x||rt!==w)&&(n.blendEquationSeparate(It[F],It[rt]),x=F,w=rt),(J!==M||ct!==S||dt!==_||yt!==L)&&(n.blendFuncSeparate(Ut[J],Ut[ct],Ut[dt],Ut[yt]),M=J,S=ct,_=dt,L=yt),(Tt.equals(y)===!1||_t!==E)&&(n.blendColor(Tt.r,Tt.g,Tt.b,_t),y.copy(Tt),E=_t),v=T,N=!1}function pe(T,F){T.side===je?Lt(n.CULL_FACE):Dt(n.CULL_FACE);let J=T.side===Ke;F&&(J=!J),Zt(J),T.blending===Ss&&T.transparent===!1?St(vi):St(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),c.setFunc(T.depthFunc),c.setTest(T.depthTest),c.setMask(T.depthWrite),a.setMask(T.colorWrite);let ct=T.stencilWrite;l.setTest(ct),ct&&(l.setMask(T.stencilWriteMask),l.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),l.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),G(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?Dt(n.SAMPLE_ALPHA_TO_COVERAGE):Lt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(T){k!==T&&(T?n.frontFace(n.CW):n.frontFace(n.CCW),k=T)}function C(T){T!==Pu?(Dt(n.CULL_FACE),T!==q&&(T===Nl?n.cullFace(n.BACK):T===Lu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Lt(n.CULL_FACE),q=T}function A(T){T!==P&&(z&&n.lineWidth(T),P=T)}function G(T,F,J){T?(Dt(n.POLYGON_OFFSET_FILL),(I!==F||U!==J)&&(n.polygonOffset(F,J),I=F,U=J)):Lt(n.POLYGON_OFFSET_FILL)}function st(T){T?Dt(n.SCISSOR_TEST):Lt(n.SCISSOR_TEST)}function nt(T){T===void 0&&(T=n.TEXTURE0+O-1),Q!==T&&(n.activeTexture(T),Q=T)}function it(T,F,J){J===void 0&&(Q===null?J=n.TEXTURE0+O-1:J=Q);let ct=j[J];ct===void 0&&(ct={type:void 0,texture:void 0},j[J]=ct),(ct.type!==T||ct.texture!==F)&&(Q!==J&&(n.activeTexture(J),Q=J),n.bindTexture(T,F||Pt[T]),ct.type=T,ct.texture=F)}function Et(){let T=j[Q];T!==void 0&&T.type!==void 0&&(n.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function ut(){try{n.compressedTexImage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function bt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Nt(){try{n.texSubImage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function kt(){try{n.texSubImage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function et(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ee(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function qt(){try{n.texStorage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Ft(){try{n.texStorage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function At(){try{n.texImage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function mt(){try{n.texImage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Ht(T){ft.equals(T)===!1&&(n.scissor(T.x,T.y,T.z,T.w),ft.copy(T))}function se(T){vt.equals(T)===!1&&(n.viewport(T.x,T.y,T.z,T.w),vt.copy(T))}function xe(T,F){let J=u.get(F);J===void 0&&(J=new WeakMap,u.set(F,J));let ct=J.get(T);ct===void 0&&(ct=n.getUniformBlockIndex(F,T.name),J.set(T,ct))}function Xt(T,F){let ct=u.get(F).get(T);f.get(F)!==ct&&(n.uniformBlockBinding(F,ct,T.__bindingPointIndex),f.set(F,ct))}function ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Q=null,j={},d={},b=new WeakMap,g=[],p=null,m=!1,v=null,x=null,M=null,S=null,w=null,_=null,L=null,y=new Gt(0,0,0),E=0,N=!1,k=null,q=null,P=null,I=null,U=null,ft.set(0,0,n.canvas.width,n.canvas.height),vt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Dt,disable:Lt,bindFramebuffer:Wt,drawBuffers:V,useProgram:Re,setBlending:St,setMaterial:pe,setFlipSided:Zt,setCullFace:C,setLineWidth:A,setPolygonOffset:G,setScissorTest:st,activeTexture:nt,bindTexture:it,unbindTexture:Et,compressedTexImage2D:ut,compressedTexImage3D:bt,texImage2D:At,texImage3D:mt,updateUBOMapping:xe,uniformBlockBinding:Xt,texStorage2D:qt,texStorage3D:Ft,texSubImage2D:Nt,texSubImage3D:kt,compressedTexSubImage2D:et,compressedTexSubImage3D:ee,scissor:Ht,viewport:se,reset:ot}}function dm(n,t,e,i,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new WeakMap,u,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(C,A){return d?new OffscreenCanvas(C,A):bo("canvas")}function g(C,A,G,st){let nt=1;if((C.width>st||C.height>st)&&(nt=st/Math.max(C.width,C.height)),nt<1||A===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let it=A?lc:Math.floor,Et=it(nt*C.width),ut=it(nt*C.height);u===void 0&&(u=b(Et,ut));let bt=G?b(Et,ut):u;return bt.width=Et,bt.height=ut,bt.getContext("2d").drawImage(C,0,0,Et,ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+Et+"x"+ut+")."),bt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function p(C){return bf(C.width)&&bf(C.height)}function m(C){return a?!1:C.wrapS!==Rn||C.wrapT!==Rn||C.minFilter!==ke&&C.minFilter!==Ve}function v(C,A){return C.generateMipmaps&&A&&C.minFilter!==ke&&C.minFilter!==Ve}function x(C){n.generateMipmap(C)}function M(C,A,G,st,nt=!1){if(a===!1)return A;if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let it=A;if(A===n.RED&&(G===n.FLOAT&&(it=n.R32F),G===n.HALF_FLOAT&&(it=n.R16F),G===n.UNSIGNED_BYTE&&(it=n.R8)),A===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(it=n.R8UI),G===n.UNSIGNED_SHORT&&(it=n.R16UI),G===n.UNSIGNED_INT&&(it=n.R32UI),G===n.BYTE&&(it=n.R8I),G===n.SHORT&&(it=n.R16I),G===n.INT&&(it=n.R32I)),A===n.RG&&(G===n.FLOAT&&(it=n.RG32F),G===n.HALF_FLOAT&&(it=n.RG16F),G===n.UNSIGNED_BYTE&&(it=n.RG8)),A===n.RGBA){let Et=nt?po:fe.getTransfer(st);G===n.FLOAT&&(it=n.RGBA32F),G===n.HALF_FLOAT&&(it=n.RGBA16F),G===n.UNSIGNED_BYTE&&(it=Et===ge?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function S(C,A,G){return v(C,G)===!0||C.isFramebufferTexture&&C.minFilter!==ke&&C.minFilter!==Ve?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function w(C){return C===ke||C===Bl||C===_a?n.NEAREST:n.LINEAR}function _(C){let A=C.target;A.removeEventListener("dispose",_),y(A),A.isVideoTexture&&f.delete(A)}function L(C){let A=C.target;A.removeEventListener("dispose",L),N(A)}function y(C){let A=i.get(C);if(A.__webglInit===void 0)return;let G=C.source,st=h.get(G);if(st){let nt=st[A.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&E(C),Object.keys(st).length===0&&h.delete(G)}i.remove(C)}function E(C){let A=i.get(C);n.deleteTexture(A.__webglTexture);let G=C.source,st=h.get(G);delete st[A.__cacheKey],o.memory.textures--}function N(C){let A=C.texture,G=i.get(C),st=i.get(A);if(st.__webglTexture!==void 0&&(n.deleteTexture(st.__webglTexture),o.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(G.__webglFramebuffer[nt]))for(let it=0;it<G.__webglFramebuffer[nt].length;it++)n.deleteFramebuffer(G.__webglFramebuffer[nt][it]);else n.deleteFramebuffer(G.__webglFramebuffer[nt]);G.__webglDepthbuffer&&n.deleteRenderbuffer(G.__webglDepthbuffer[nt])}else{if(Array.isArray(G.__webglFramebuffer))for(let nt=0;nt<G.__webglFramebuffer.length;nt++)n.deleteFramebuffer(G.__webglFramebuffer[nt]);else n.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&n.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&n.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let nt=0;nt<G.__webglColorRenderbuffer.length;nt++)G.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(G.__webglColorRenderbuffer[nt]);G.__webglDepthRenderbuffer&&n.deleteRenderbuffer(G.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let nt=0,it=A.length;nt<it;nt++){let Et=i.get(A[nt]);Et.__webglTexture&&(n.deleteTexture(Et.__webglTexture),o.memory.textures--),i.remove(A[nt])}i.remove(A),i.remove(C)}let k=0;function q(){k=0}function P(){let C=k;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),k+=1,C}function I(C){let A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function U(C,A){let G=i.get(C);if(C.isVideoTexture&&pe(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){let st=C.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ft(G,C,A);return}}e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+A)}function O(C,A){let G=i.get(C);if(C.version>0&&G.__version!==C.version){ft(G,C,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+A)}function z(C,A){let G=i.get(C);if(C.version>0&&G.__version!==C.version){ft(G,C,A);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+A)}function H(C,A){let G=i.get(C);if(C.version>0&&G.__version!==C.version){vt(G,C,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+A)}let $={[rr]:n.REPEAT,[Rn]:n.CLAMP_TO_EDGE,[oc]:n.MIRRORED_REPEAT},Q={[ke]:n.NEAREST,[Bl]:n.NEAREST_MIPMAP_NEAREST,[_a]:n.NEAREST_MIPMAP_LINEAR,[Ve]:n.LINEAR,[ad]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},j={[bd]:n.NEVER,[Sd]:n.ALWAYS,[vd]:n.LESS,[Ah]:n.LEQUAL,[Md]:n.EQUAL,[wd]:n.GEQUAL,[yd]:n.GREATER,[_d]:n.NOTEQUAL};function X(C,A,G){if(G?(n.texParameteri(C,n.TEXTURE_WRAP_S,$[A.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,$[A.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,$[A.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Q[A.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Q[A.minFilter])):(n.texParameteri(C,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(C,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(A.wrapS!==Rn||A.wrapT!==Rn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(C,n.TEXTURE_MAG_FILTER,w(A.magFilter)),n.texParameteri(C,n.TEXTURE_MIN_FILTER,w(A.minFilter)),A.minFilter!==ke&&A.minFilter!==Ve&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,j[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let st=t.get("EXT_texture_filter_anisotropic");if(A.magFilter===ke||A.minFilter!==_a&&A.minFilter!==Gi||A.type===bi&&t.has("OES_texture_float_linear")===!1||a===!1&&A.type===Wi&&t.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||i.get(A).__currentAnisotropy)&&(n.texParameterf(C,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy)}}function K(C,A){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",_));let st=A.source,nt=h.get(st);nt===void 0&&(nt={},h.set(st,nt));let it=I(A);if(it!==C.__cacheKey){nt[it]===void 0&&(nt[it]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),nt[it].usedTimes++;let Et=nt[C.__cacheKey];Et!==void 0&&(nt[C.__cacheKey].usedTimes--,Et.usedTimes===0&&E(A)),C.__cacheKey=it,C.__webglTexture=nt[it].texture}return G}function ft(C,A,G){let st=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(st=n.TEXTURE_3D);let nt=K(C,A),it=A.source;e.bindTexture(st,C.__webglTexture,n.TEXTURE0+G);let Et=i.get(it);if(it.version!==Et.__version||nt===!0){e.activeTexture(n.TEXTURE0+G);let ut=fe.getPrimaries(fe.workingColorSpace),bt=A.colorSpace===vn?null:fe.getPrimaries(A.colorSpace),Nt=A.colorSpace===vn||ut===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let kt=m(A)&&p(A.image)===!1,et=g(A.image,kt,!1,s.maxTextureSize);et=Zt(A,et);let ee=p(et)||a,qt=r.convert(A.format,A.colorSpace),Ft=r.convert(A.type),At=M(A.internalFormat,qt,Ft,A.colorSpace,A.isVideoTexture);X(st,A,ee);let mt,Ht=A.mipmaps,se=a&&A.isVideoTexture!==!0&&At!==Sh,xe=Et.__version===void 0||nt===!0,Xt=S(A,et,ee);if(A.isDepthTexture)At=n.DEPTH_COMPONENT,a?A.type===bi?At=n.DEPTH_COMPONENT32F:A.type===gi?At=n.DEPTH_COMPONENT24:A.type===ni?At=n.DEPTH24_STENCIL8:At=n.DEPTH_COMPONENT16:A.type===bi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===Hi&&At===n.DEPTH_COMPONENT&&A.type!==$c&&A.type!==gi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=gi,Ft=r.convert(A.type)),A.format===_i&&At===n.DEPTH_COMPONENT&&(At=n.DEPTH_STENCIL,A.type!==ni&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=ni,Ft=r.convert(A.type))),xe&&(se?e.texStorage2D(n.TEXTURE_2D,1,At,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,At,et.width,et.height,0,qt,Ft,null));else if(A.isDataTexture)if(Ht.length>0&&ee){se&&xe&&e.texStorage2D(n.TEXTURE_2D,Xt,At,Ht[0].width,Ht[0].height);for(let ot=0,T=Ht.length;ot<T;ot++)mt=Ht[ot],se?e.texSubImage2D(n.TEXTURE_2D,ot,0,0,mt.width,mt.height,qt,Ft,mt.data):e.texImage2D(n.TEXTURE_2D,ot,At,mt.width,mt.height,0,qt,Ft,mt.data);A.generateMipmaps=!1}else se?(xe&&e.texStorage2D(n.TEXTURE_2D,Xt,At,et.width,et.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,et.width,et.height,qt,Ft,et.data)):e.texImage2D(n.TEXTURE_2D,0,At,et.width,et.height,0,qt,Ft,et.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){se&&xe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Xt,At,Ht[0].width,Ht[0].height,et.depth);for(let ot=0,T=Ht.length;ot<T;ot++)mt=Ht[ot],A.format!==Cn?qt!==null?se?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,mt.width,mt.height,et.depth,qt,mt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,At,mt.width,mt.height,et.depth,0,mt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,mt.width,mt.height,et.depth,qt,Ft,mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,At,mt.width,mt.height,et.depth,0,qt,Ft,mt.data)}else{se&&xe&&e.texStorage2D(n.TEXTURE_2D,Xt,At,Ht[0].width,Ht[0].height);for(let ot=0,T=Ht.length;ot<T;ot++)mt=Ht[ot],A.format!==Cn?qt!==null?se?e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,mt.width,mt.height,qt,mt.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,At,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?e.texSubImage2D(n.TEXTURE_2D,ot,0,0,mt.width,mt.height,qt,Ft,mt.data):e.texImage2D(n.TEXTURE_2D,ot,At,mt.width,mt.height,0,qt,Ft,mt.data)}else if(A.isDataArrayTexture)se?(xe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Xt,At,et.width,et.height,et.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,qt,Ft,et.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,At,et.width,et.height,et.depth,0,qt,Ft,et.data);else if(A.isData3DTexture)se?(xe&&e.texStorage3D(n.TEXTURE_3D,Xt,At,et.width,et.height,et.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,qt,Ft,et.data)):e.texImage3D(n.TEXTURE_3D,0,At,et.width,et.height,et.depth,0,qt,Ft,et.data);else if(A.isFramebufferTexture){if(xe)if(se)e.texStorage2D(n.TEXTURE_2D,Xt,At,et.width,et.height);else{let ot=et.width,T=et.height;for(let F=0;F<Xt;F++)e.texImage2D(n.TEXTURE_2D,F,At,ot,T,0,qt,Ft,null),ot>>=1,T>>=1}}else if(Ht.length>0&&ee){se&&xe&&e.texStorage2D(n.TEXTURE_2D,Xt,At,Ht[0].width,Ht[0].height);for(let ot=0,T=Ht.length;ot<T;ot++)mt=Ht[ot],se?e.texSubImage2D(n.TEXTURE_2D,ot,0,0,qt,Ft,mt):e.texImage2D(n.TEXTURE_2D,ot,At,qt,Ft,mt);A.generateMipmaps=!1}else se?(xe&&e.texStorage2D(n.TEXTURE_2D,Xt,At,et.width,et.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,qt,Ft,et)):e.texImage2D(n.TEXTURE_2D,0,At,qt,Ft,et);v(A,ee)&&x(st),Et.__version=it.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function vt(C,A,G){if(A.image.length!==6)return;let st=K(C,A),nt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let it=i.get(nt);if(nt.version!==it.__version||st===!0){e.activeTexture(n.TEXTURE0+G);let Et=fe.getPrimaries(fe.workingColorSpace),ut=A.colorSpace===vn?null:fe.getPrimaries(A.colorSpace),bt=A.colorSpace===vn||Et===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Nt=A.isCompressedTexture||A.image[0].isCompressedTexture,kt=A.image[0]&&A.image[0].isDataTexture,et=[];for(let ot=0;ot<6;ot++)!Nt&&!kt?et[ot]=g(A.image[ot],!1,!0,s.maxCubemapSize):et[ot]=kt?A.image[ot].image:A.image[ot],et[ot]=Zt(A,et[ot]);let ee=et[0],qt=p(ee)||a,Ft=r.convert(A.format,A.colorSpace),At=r.convert(A.type),mt=M(A.internalFormat,Ft,At,A.colorSpace),Ht=a&&A.isVideoTexture!==!0,se=it.__version===void 0||st===!0,xe=S(A,ee,qt);X(n.TEXTURE_CUBE_MAP,A,qt);let Xt;if(Nt){Ht&&se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,xe,mt,ee.width,ee.height);for(let ot=0;ot<6;ot++){Xt=et[ot].mipmaps;for(let T=0;T<Xt.length;T++){let F=Xt[T];A.format!==Cn?Ft!==null?Ht?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,T,0,0,F.width,F.height,Ft,F.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,T,mt,F.width,F.height,0,F.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,T,0,0,F.width,F.height,Ft,At,F.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,T,mt,F.width,F.height,0,Ft,At,F.data)}}}else{Xt=A.mipmaps,Ht&&se&&(Xt.length>0&&xe++,e.texStorage2D(n.TEXTURE_CUBE_MAP,xe,mt,et[0].width,et[0].height));for(let ot=0;ot<6;ot++)if(kt){Ht?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,et[ot].width,et[ot].height,Ft,At,et[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,mt,et[ot].width,et[ot].height,0,Ft,At,et[ot].data);for(let T=0;T<Xt.length;T++){let J=Xt[T].image[ot].image;Ht?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,T+1,0,0,J.width,J.height,Ft,At,J.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,T+1,mt,J.width,J.height,0,Ft,At,J.data)}}else{Ht?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Ft,At,et[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,mt,Ft,At,et[ot]);for(let T=0;T<Xt.length;T++){let F=Xt[T];Ht?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,T+1,0,0,Ft,At,F.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,T+1,mt,Ft,At,F.image[ot])}}}v(A,qt)&&x(n.TEXTURE_CUBE_MAP),it.__version=nt.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function ht(C,A,G,st,nt,it){let Et=r.convert(G.format,G.colorSpace),ut=r.convert(G.type),bt=M(G.internalFormat,Et,ut,G.colorSpace);if(!i.get(A).__hasExternalTextures){let kt=Math.max(1,A.width>>it),et=Math.max(1,A.height>>it);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,it,bt,kt,et,A.depth,0,Et,ut,null):e.texImage2D(nt,it,bt,kt,et,0,Et,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),St(A)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,nt,i.get(G).__webglTexture,0,Ut(A)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,nt,i.get(G).__webglTexture,it),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(C,A,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),A.depthBuffer&&!A.stencilBuffer){let st=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(G||St(A)){let nt=A.depthTexture;nt&&nt.isDepthTexture&&(nt.type===bi?st=n.DEPTH_COMPONENT32F:nt.type===gi&&(st=n.DEPTH_COMPONENT24));let it=Ut(A);St(A)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it,st,A.width,A.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,it,st,A.width,A.height)}else n.renderbufferStorage(n.RENDERBUFFER,st,A.width,A.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,C)}else if(A.depthBuffer&&A.stencilBuffer){let st=Ut(A);G&&St(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,n.DEPTH24_STENCIL8,A.width,A.height):St(A)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,n.DEPTH24_STENCIL8,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,C)}else{let st=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let nt=0;nt<st.length;nt++){let it=st[nt],Et=r.convert(it.format,it.colorSpace),ut=r.convert(it.type),bt=M(it.internalFormat,Et,ut,it.colorSpace),Nt=Ut(A);G&&St(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,bt,A.width,A.height):St(A)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt,bt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,bt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(C,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),U(A.depthTexture,0);let st=i.get(A.depthTexture).__webglTexture,nt=Ut(A);if(A.depthTexture.format===Hi)St(A)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(A.depthTexture.format===_i)St(A)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Lt(C){let A=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Dt(A.__webglFramebuffer,C)}else if(G){A.__webglDepthbuffer=[];for(let st=0;st<6;st++)e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[st]),A.__webglDepthbuffer[st]=n.createRenderbuffer(),Pt(A.__webglDepthbuffer[st],C,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=n.createRenderbuffer(),Pt(A.__webglDepthbuffer,C,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(C,A,G){let st=i.get(C);A!==void 0&&ht(st.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Lt(C)}function V(C){let A=C.texture,G=i.get(C),st=i.get(A);C.addEventListener("dispose",L),C.isWebGLMultipleRenderTargets!==!0&&(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=A.version,o.memory.textures++);let nt=C.isWebGLCubeRenderTarget===!0,it=C.isWebGLMultipleRenderTargets===!0,Et=p(C)||a;if(nt){G.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(a&&A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[ut]=[];for(let bt=0;bt<A.mipmaps.length;bt++)G.__webglFramebuffer[ut][bt]=n.createFramebuffer()}else G.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(a&&A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let ut=0;ut<A.mipmaps.length;ut++)G.__webglFramebuffer[ut]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(it)if(s.drawBuffers){let ut=C.texture;for(let bt=0,Nt=ut.length;bt<Nt;bt++){let kt=i.get(ut[bt]);kt.__webglTexture===void 0&&(kt.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&C.samples>0&&St(C)===!1){let ut=it?A:[A];G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let bt=0;bt<ut.length;bt++){let Nt=ut[bt];G.__webglColorRenderbuffer[bt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[bt]);let kt=r.convert(Nt.format,Nt.colorSpace),et=r.convert(Nt.type),ee=M(Nt.internalFormat,kt,et,Nt.colorSpace,C.isXRRenderTarget===!0),qt=Ut(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,qt,ee,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,G.__webglColorRenderbuffer[bt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Pt(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nt){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),X(n.TEXTURE_CUBE_MAP,A,Et);for(let ut=0;ut<6;ut++)if(a&&A.mipmaps&&A.mipmaps.length>0)for(let bt=0;bt<A.mipmaps.length;bt++)ht(G.__webglFramebuffer[ut][bt],C,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,bt);else ht(G.__webglFramebuffer[ut],C,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);v(A,Et)&&x(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(it){let ut=C.texture;for(let bt=0,Nt=ut.length;bt<Nt;bt++){let kt=ut[bt],et=i.get(kt);e.bindTexture(n.TEXTURE_2D,et.__webglTexture),X(n.TEXTURE_2D,kt,Et),ht(G.__webglFramebuffer,C,kt,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,0),v(kt,Et)&&x(n.TEXTURE_2D)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(a?ut=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ut,st.__webglTexture),X(ut,A,Et),a&&A.mipmaps&&A.mipmaps.length>0)for(let bt=0;bt<A.mipmaps.length;bt++)ht(G.__webglFramebuffer[bt],C,A,n.COLOR_ATTACHMENT0,ut,bt);else ht(G.__webglFramebuffer,C,A,n.COLOR_ATTACHMENT0,ut,0);v(A,Et)&&x(ut),e.unbindTexture()}C.depthBuffer&&Lt(C)}function Re(C){let A=p(C)||a,G=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let st=0,nt=G.length;st<nt;st++){let it=G[st];if(v(it,A)){let Et=C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ut=i.get(it).__webglTexture;e.bindTexture(Et,ut),x(Et),e.unbindTexture()}}}function It(C){if(a&&C.samples>0&&St(C)===!1){let A=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],G=C.width,st=C.height,nt=n.COLOR_BUFFER_BIT,it=[],Et=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=i.get(C),bt=C.isWebGLMultipleRenderTargets===!0;if(bt)for(let Nt=0;Nt<A.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let Nt=0;Nt<A.length;Nt++){it.push(n.COLOR_ATTACHMENT0+Nt),C.depthBuffer&&it.push(Et);let kt=ut.__ignoreDepthValues!==void 0?ut.__ignoreDepthValues:!1;if(kt===!1&&(C.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),bt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ut.__webglColorRenderbuffer[Nt]),kt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Et]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Et])),bt){let et=i.get(A[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,et,0)}n.blitFramebuffer(0,0,G,st,0,0,G,st,nt,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,it)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),bt)for(let Nt=0;Nt<A.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,ut.__webglColorRenderbuffer[Nt]);let kt=i.get(A[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,kt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}}function Ut(C){return Math.min(s.maxSamples,C.samples)}function St(C){let A=i.get(C);return a&&C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function pe(C){let A=o.render.frame;f.get(C)!==A&&(f.set(C,A),C.update())}function Zt(C,A){let G=C.colorSpace,st=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===ac||G!==Pn&&G!==vn&&(fe.getTransfer(G)===ge?a===!1?t.has("EXT_sRGB")===!0&&st===Cn?(C.format=ac,C.minFilter=Ve,C.generateMipmaps=!1):A=vo.sRGBToLinear(A):(st!==Cn||nt!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}this.allocateTextureUnit=P,this.resetTextureUnits=q,this.setTexture2D=U,this.setTexture2DArray=O,this.setTexture3D=z,this.setTextureCube=H,this.rebindTextures=Wt,this.setupRenderTarget=V,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=St}function pm(n,t,e){let i=e.isWebGL2;function s(r,o=vn){let a,c=fe.getTransfer(o);if(r===yi)return n.UNSIGNED_BYTE;if(r===vh)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Mh)return n.UNSIGNED_SHORT_5_5_5_1;if(r===cd)return n.BYTE;if(r===ld)return n.SHORT;if(r===$c)return n.UNSIGNED_SHORT;if(r===bh)return n.INT;if(r===gi)return n.UNSIGNED_INT;if(r===bi)return n.FLOAT;if(r===Wi)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===fd)return n.ALPHA;if(r===Cn)return n.RGBA;if(r===hd)return n.LUMINANCE;if(r===ud)return n.LUMINANCE_ALPHA;if(r===Hi)return n.DEPTH_COMPONENT;if(r===_i)return n.DEPTH_STENCIL;if(r===ac)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===dd)return n.RED;if(r===yh)return n.RED_INTEGER;if(r===pd)return n.RG;if(r===_h)return n.RG_INTEGER;if(r===wh)return n.RGBA_INTEGER;if(r===wa||r===Sa||r===Ea||r===Ta)if(c===ge)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===wa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Sa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ea)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ta)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===wa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Sa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ea)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ta)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===kl||r===Hl||r===Vl||r===Gl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===kl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Hl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Vl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Gl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Sh)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Wl||r===ql)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Wl)return c===ge?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===ql)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Xl||r===Yl||r===Zl||r===$l||r===Jl||r===jl||r===Kl||r===Ql||r===tf||r===ef||r===nf||r===sf||r===rf||r===of)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Xl)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Yl)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Zl)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===$l)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Jl)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===jl)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Kl)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ql)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===tf)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ef)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===nf)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===sf)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===rf)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===of)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Aa||r===af||r===cf)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Aa)return c===ge?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===af)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===cf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===md||r===lf||r===ff||r===hf)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Aa)return a.COMPRESSED_RED_RGTC1_EXT;if(r===lf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ff)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===hf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ni?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var yc=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Mn=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},mm={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,i),m=this._getHandJoint(l,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,b=.005;l.inputState.pinching&&h>d+b?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-b&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Mn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},_c=class extends wi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,h=null,d=null,b=null,g=e.getContextAttributes(),p=null,m=null,v=[],x=[],M=new gt,S=null,w=new nn;w.layers.enable(1),w.viewport=new Te;let _=new nn;_.layers.enable(2),_.viewport=new Te;let L=[w,_],y=new yc;y.layers.enable(1),y.layers.enable(2);let E=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let K=v[X];return K===void 0&&(K=new Qs,v[X]=K),K.getTargetRaySpace()},this.getControllerGrip=function(X){let K=v[X];return K===void 0&&(K=new Qs,v[X]=K),K.getGripSpace()},this.getHand=function(X){let K=v[X];return K===void 0&&(K=new Qs,v[X]=K),K.getHandSpace()};function k(X){let K=x.indexOf(X.inputSource);if(K===-1)return;let ft=v[K];ft!==void 0&&(ft.update(X.inputSource,X.frame,l||o),ft.dispatchEvent({type:X.type,data:X.inputSource}))}function q(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",P);for(let X=0;X<v.length;X++){let K=x[X];K!==null&&(x[X]=null,v[X].disconnect(K))}E=null,N=null,t.setRenderTarget(p),d=null,h=null,u=null,s=null,m=null,j.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",q),s.addEventListener("inputsourceschange",P),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(M),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let K={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new fn(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let K=null,ft=null,vt=null;g.depth&&(vt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=g.stencil?_i:Hi,ft=g.stencil?ni:gi);let ht={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=new XRWebGLBinding(s,e),h=u.createProjectionLayer(ht),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),m=new fn(h.textureWidth,h.textureHeight,{format:Cn,type:yi,depthTexture:new Is(h.textureWidth,h.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let Pt=t.properties.get(m);Pt.__ignoreDepthValues=h.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(X){for(let K=0;K<X.removed.length;K++){let ft=X.removed[K],vt=x.indexOf(ft);vt>=0&&(x[vt]=null,v[vt].disconnect(ft))}for(let K=0;K<X.added.length;K++){let ft=X.added[K],vt=x.indexOf(ft);if(vt===-1){for(let Pt=0;Pt<v.length;Pt++)if(Pt>=x.length){x.push(ft),vt=Pt;break}else if(x[Pt]===null){x[Pt]=ft,vt=Pt;break}if(vt===-1)break}let ht=v[vt];ht&&ht.connect(ft)}}let I=new D,U=new D;function O(X,K,ft){I.setFromMatrixPosition(K.matrixWorld),U.setFromMatrixPosition(ft.matrixWorld);let vt=I.distanceTo(U),ht=K.projectionMatrix.elements,Pt=ft.projectionMatrix.elements,Dt=ht[14]/(ht[10]-1),Lt=ht[14]/(ht[10]+1),Wt=(ht[9]+1)/ht[5],V=(ht[9]-1)/ht[5],Re=(ht[8]-1)/ht[0],It=(Pt[8]+1)/Pt[0],Ut=Dt*Re,St=Dt*It,pe=vt/(-Re+It),Zt=pe*-Re;K.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Zt),X.translateZ(pe),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();let C=Dt+pe,A=Lt+pe,G=Ut-Zt,st=St+(vt-Zt),nt=Wt*Lt/A*C,it=V*Lt/A*C;X.projectionMatrix.makePerspective(G,st,nt,it,C,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function z(X,K){K===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(K.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;y.near=_.near=w.near=X.near,y.far=_.far=w.far=X.far,(E!==y.near||N!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,N=y.far);let K=X.parent,ft=y.cameras;z(y,K);for(let vt=0;vt<ft.length;vt++)z(ft[vt],K);ft.length===2?O(y,w,_):y.projectionMatrix.copy(w.projectionMatrix),H(X,y,K)};function H(X,K,ft){ft===null?X.matrix.copy(K.matrixWorld):(X.matrix.copy(ft.matrixWorld),X.matrix.invert(),X.matrix.multiply(K.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=cc*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(X){c=X,h!==null&&(h.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)};let $=null;function Q(X,K){if(f=K.getViewerPose(l||o),b=K,f!==null){let ft=f.views;d!==null&&(t.setRenderTargetFramebuffer(m,d.framebuffer),t.setRenderTarget(m));let vt=!1;ft.length!==y.cameras.length&&(y.cameras.length=0,vt=!0);for(let ht=0;ht<ft.length;ht++){let Pt=ft[ht],Dt=null;if(d!==null)Dt=d.getViewport(Pt);else{let Wt=u.getViewSubImage(h,Pt);Dt=Wt.viewport,ht===0&&(t.setRenderTargetTextures(m,Wt.colorTexture,h.ignoreDepthValues?void 0:Wt.depthStencilTexture),t.setRenderTarget(m))}let Lt=L[ht];Lt===void 0&&(Lt=new nn,Lt.layers.enable(ht),Lt.viewport=new Te,L[ht]=Lt),Lt.matrix.fromArray(Pt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(Pt.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),ht===0&&(y.matrix.copy(Lt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),vt===!0&&y.cameras.push(Lt)}}for(let ft=0;ft<v.length;ft++){let vt=x[ft],ht=v[ft];vt!==null&&ht!==void 0&&ht.update(vt,K,l||o)}$&&$(X,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),b=null}let j=new Lh;j.setAnimationLoop(Q),this.setAnimationLoop=function(X){$=X},this.dispose=function(){}}};function xm(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Ph(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,x,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),f(p,m)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),b(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,v,x):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ke&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ke&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m).envMap;if(v&&(p.envMap.value=v,p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let x=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*x,e(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=x*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function f(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),t.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ke&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function b(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gm(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,x){let M=x.program;i.uniformBlockBinding(v,M)}function l(v,x){let M=s[v.id];M===void 0&&(b(v),M=f(v),s[v.id]=M,v.addEventListener("dispose",p));let S=x.program;i.updateUBOMapping(v,S);let w=t.render.frame;r[v.id]!==w&&(h(v),r[v.id]=w)}function f(v){let x=u();v.__bindingPointIndex=x;let M=n.createBuffer(),S=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,M),M}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let x=s[v.id],M=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,_=M.length;w<_;w++){let L=Array.isArray(M[w])?M[w]:[M[w]];for(let y=0,E=L.length;y<E;y++){let N=L[y];if(d(N,w,y,S)===!0){let k=N.__offset,q=Array.isArray(N.value)?N.value:[N.value],P=0;for(let I=0;I<q.length;I++){let U=q[I],O=g(U);typeof U=="number"||typeof U=="boolean"?(N.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,k+P,N.__data)):U.isMatrix3?(N.__data[0]=U.elements[0],N.__data[1]=U.elements[1],N.__data[2]=U.elements[2],N.__data[3]=0,N.__data[4]=U.elements[3],N.__data[5]=U.elements[4],N.__data[6]=U.elements[5],N.__data[7]=0,N.__data[8]=U.elements[6],N.__data[9]=U.elements[7],N.__data[10]=U.elements[8],N.__data[11]=0):(U.toArray(N.__data,P),P+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,x,M,S){let w=v.value,_=x+"_"+M;if(S[_]===void 0)return typeof w=="number"||typeof w=="boolean"?S[_]=w:S[_]=w.clone(),!0;{let L=S[_];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return S[_]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function b(v){let x=v.uniforms,M=0,S=16;for(let _=0,L=x.length;_<L;_++){let y=Array.isArray(x[_])?x[_]:[x[_]];for(let E=0,N=y.length;E<N;E++){let k=y[E],q=Array.isArray(k.value)?k.value:[k.value];for(let P=0,I=q.length;P<I;P++){let U=q[P],O=g(U),z=M%S;z!==0&&S-z<O.boundary&&(M+=S-z),k.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=M,M+=O.storage}}}let w=M%S;return w>0&&(M+=S-w),v.__size=M,v.__cache={},this}function g(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function p(v){let x=v.target;x.removeEventListener("dispose",p);let M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var hr=class{constructor(t={}){let{canvas:e=Td(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let h;i!==null?h=i.getContextAttributes().alpha:h=o;let d=new Uint32Array(4),b=new Int32Array(4),g=null,p=null,m=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=He,this._useLegacyLights=!1,this.toneMapping=Mi,this.toneMappingExposure=1;let x=this,M=!1,S=0,w=0,_=null,L=-1,y=null,E=new Te,N=new Te,k=null,q=new Gt(0),P=0,I=e.width,U=e.height,O=1,z=null,H=null,$=new Te(0,0,I,U),Q=new Te(0,0,I,U),j=!1,X=new cr,K=!1,ft=!1,vt=null,ht=new re,Pt=new gt,Dt=new D,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Wt(){return _===null?O:1}let V=i;function Re(R,B){for(let Y=0;Y<R.length;Y++){let Z=R[Y],W=e.getContext(Z,B);if(W!==null)return W}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",T,!1),e.addEventListener("webglcontextcreationerror",F,!1),V===null){let B=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&B.shift(),V=Re(B,R),V===null)throw Re(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&V instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),V.getShaderPrecisionFormat===void 0&&(V.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let It,Ut,St,pe,Zt,C,A,G,st,nt,it,Et,ut,bt,Nt,kt,et,ee,qt,Ft,At,mt,Ht,se;function xe(){It=new O1(V),Ut=new P1(V,It,t),It.init(Ut),mt=new pm(V,It,Ut),St=new um(V,It,Ut),pe=new B1(V),Zt=new tm,C=new dm(V,It,St,Zt,Ut,mt,pe),A=new I1(x),G=new U1(x),st=new Yd(V,Ut),Ht=new R1(V,It,st,Ut),nt=new F1(V,st,pe,Ht),it=new G1(V,nt,st,pe),qt=new V1(V,Ut,C),kt=new L1(Zt),Et=new Q2(x,A,G,It,Ut,Ht,kt),ut=new xm(x,Zt),bt=new nm,Nt=new cm(It,Ut),ee=new A1(x,A,G,St,it,h,c),et=new hm(x,it,Ut),se=new gm(V,pe,Ut,St),Ft=new C1(V,It,pe,Ut),At=new z1(V,It,pe,Ut),pe.programs=Et.programs,x.capabilities=Ut,x.extensions=It,x.properties=Zt,x.renderLists=bt,x.shadowMap=et,x.state=St,x.info=pe}xe();let Xt=new _c(x,V);this.xr=Xt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let R=It.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=It.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(R){R!==void 0&&(O=R,this.setSize(I,U,!1))},this.getSize=function(R){return R.set(I,U)},this.setSize=function(R,B,Y=!0){if(Xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=R,U=B,e.width=Math.floor(R*O),e.height=Math.floor(B*O),Y===!0&&(e.style.width=R+"px",e.style.height=B+"px"),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(I*O,U*O).floor()},this.setDrawingBufferSize=function(R,B,Y){I=R,U=B,O=Y,e.width=Math.floor(R*Y),e.height=Math.floor(B*Y),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy($)},this.setViewport=function(R,B,Y,Z){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,B,Y,Z),St.viewport(E.copy($).multiplyScalar(O).floor())},this.getScissor=function(R){return R.copy(Q)},this.setScissor=function(R,B,Y,Z){R.isVector4?Q.set(R.x,R.y,R.z,R.w):Q.set(R,B,Y,Z),St.scissor(N.copy(Q).multiplyScalar(O).floor())},this.getScissorTest=function(){return j},this.setScissorTest=function(R){St.setScissorTest(j=R)},this.setOpaqueSort=function(R){z=R},this.setTransparentSort=function(R){H=R},this.getClearColor=function(R){return R.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor.apply(ee,arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha.apply(ee,arguments)},this.clear=function(R=!0,B=!0,Y=!0){let Z=0;if(R){let W=!1;if(_!==null){let xt=_.texture.format;W=xt===wh||xt===_h||xt===yh}if(W){let xt=_.texture.type,Ct=xt===yi||xt===gi||xt===$c||xt===ni||xt===vh||xt===Mh,Ot=ee.getClearColor(),Bt=ee.getClearAlpha(),Kt=Ot.r,Yt=Ot.g,$t=Ot.b;Ct?(d[0]=Kt,d[1]=Yt,d[2]=$t,d[3]=Bt,V.clearBufferuiv(V.COLOR,0,d)):(b[0]=Kt,b[1]=Yt,b[2]=$t,b[3]=Bt,V.clearBufferiv(V.COLOR,0,b))}else Z|=V.COLOR_BUFFER_BIT}B&&(Z|=V.DEPTH_BUFFER_BIT),Y&&(Z|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",T,!1),e.removeEventListener("webglcontextcreationerror",F,!1),bt.dispose(),Nt.dispose(),Zt.dispose(),A.dispose(),G.dispose(),it.dispose(),Ht.dispose(),se.dispose(),Et.dispose(),Xt.dispose(),Xt.removeEventListener("sessionstart",_t),Xt.removeEventListener("sessionend",Mt),vt&&(vt.dispose(),vt=null),Rt.stop()};function ot(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function T(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=pe.autoReset,B=et.enabled,Y=et.autoUpdate,Z=et.needsUpdate,W=et.type;xe(),pe.autoReset=R,et.enabled=B,et.autoUpdate=Y,et.needsUpdate=Z,et.type=W}function F(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function J(R){let B=R.target;B.removeEventListener("dispose",J),ct(B)}function ct(R){rt(R),Zt.remove(R)}function rt(R){let B=Zt.get(R).programs;B!==void 0&&(B.forEach(function(Y){Et.releaseProgram(Y)}),R.isShaderMaterial&&Et.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,Y,Z,W,xt){B===null&&(B=Lt);let Ct=W.isMesh&&W.matrixWorld.determinant()<0,Ot=Tu(R,B,Y,Z,W);St.setMaterial(Z,Ct);let Bt=Y.index,Kt=1;if(Z.wireframe===!0){if(Bt=nt.getWireframeAttribute(Y),Bt===void 0)return;Kt=2}let Yt=Y.drawRange,$t=Y.attributes.position,Ce=Yt.start*Kt,on=(Yt.start+Yt.count)*Kt;xt!==null&&(Ce=Math.max(Ce,xt.start*Kt),on=Math.min(on,(xt.start+xt.count)*Kt)),Bt!==null?(Ce=Math.max(Ce,0),on=Math.min(on,Bt.count)):$t!=null&&(Ce=Math.max(Ce,0),on=Math.min(on,$t.count));let Ue=on-Ce;if(Ue<0||Ue===1/0)return;Ht.setup(W,Z,Ot,Y,Bt);let Xn,Me=Ft;if(Bt!==null&&(Xn=st.get(Bt),Me=At,Me.setIndex(Xn)),W.isMesh)Z.wireframe===!0?(St.setLineWidth(Z.wireframeLinewidth*Wt()),Me.setMode(V.LINES)):Me.setMode(V.TRIANGLES);else if(W.isLine){let Qt=Z.linewidth;Qt===void 0&&(Qt=1),St.setLineWidth(Qt*Wt()),W.isLineSegments?Me.setMode(V.LINES):W.isLineLoop?Me.setMode(V.LINE_LOOP):Me.setMode(V.LINE_STRIP)}else W.isPoints?Me.setMode(V.POINTS):W.isSprite&&Me.setMode(V.TRIANGLES);if(W.isBatchedMesh)Me.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)Me.renderInstances(Ce,Ue,W.count);else if(Y.isInstancedBufferGeometry){let Qt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ba=Math.min(Y.instanceCount,Qt);Me.renderInstances(Ce,Ue,ba)}else Me.render(Ce,Ue)};function dt(R,B,Y){R.transparent===!0&&R.side===je&&R.forceSinglePass===!1?(R.side=Ke,R.needsUpdate=!0,Ur(R,B,Y),R.side=Fn,R.needsUpdate=!0,Ur(R,B,Y),R.side=je):Ur(R,B,Y)}this.compile=function(R,B,Y=null){Y===null&&(Y=R),p=Nt.get(Y),p.init(),v.push(p),Y.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),R!==Y&&R.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights(x._useLegacyLights);let Z=new Set;return R.traverse(function(W){let xt=W.material;if(xt)if(Array.isArray(xt))for(let Ct=0;Ct<xt.length;Ct++){let Ot=xt[Ct];dt(Ot,Y,W),Z.add(Ot)}else dt(xt,Y,W),Z.add(xt)}),v.pop(),p=null,Z},this.compileAsync=function(R,B,Y=null){let Z=this.compile(R,B,Y);return new Promise(W=>{function xt(){if(Z.forEach(function(Ct){Zt.get(Ct).currentProgram.isReady()&&Z.delete(Ct)}),Z.size===0){W(R);return}setTimeout(xt,10)}It.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let yt=null;function Tt(R){yt&&yt(R)}function _t(){Rt.stop()}function Mt(){Rt.start()}let Rt=new Lh;Rt.setAnimationLoop(Tt),typeof self<"u"&&Rt.setContext(self),this.setAnimationLoop=function(R){yt=R,Xt.setAnimationLoop(R),R===null?Rt.stop():Rt.start()},Xt.addEventListener("sessionstart",_t),Xt.addEventListener("sessionend",Mt),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Xt.enabled===!0&&Xt.isPresenting===!0&&(Xt.cameraAutoUpdate===!0&&Xt.updateCamera(B),B=Xt.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,B,_),p=Nt.get(R,v.length),p.init(),v.push(p),ht.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),X.setFromProjectionMatrix(ht),ft=this.localClippingEnabled,K=kt.init(this.clippingPlanes,ft),g=bt.get(R,m.length),g.init(),m.push(g),Vt(R,B,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(z,H),this.info.render.frame++,K===!0&&kt.beginShadows();let Y=p.state.shadowsArray;if(et.render(Y,R,B),K===!0&&kt.endShadows(),this.info.autoReset===!0&&this.info.reset(),ee.render(g,R),p.setupLights(x._useLegacyLights),B.isArrayCamera){let Z=B.cameras;for(let W=0,xt=Z.length;W<xt;W++){let Ct=Z[W];Be(g,R,Ct,Ct.viewport)}}else Be(g,R,B);_!==null&&(C.updateMultisampleRenderTarget(_),C.updateRenderTargetMipmap(_)),R.isScene===!0&&R.onAfterRender(x,R,B),Ht.resetDefaultState(),L=-1,y=null,v.pop(),v.length>0?p=v[v.length-1]:p=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function Vt(R,B,Y,Z){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||X.intersectsSprite(R)){Z&&Dt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ht);let Ct=it.update(R),Ot=R.material;Ot.visible&&g.push(R,Ct,Ot,Y,Dt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||X.intersectsObject(R))){let Ct=it.update(R),Ot=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Dt.copy(R.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Dt.copy(Ct.boundingSphere.center)),Dt.applyMatrix4(R.matrixWorld).applyMatrix4(ht)),Array.isArray(Ot)){let Bt=Ct.groups;for(let Kt=0,Yt=Bt.length;Kt<Yt;Kt++){let $t=Bt[Kt],Ce=Ot[$t.materialIndex];Ce&&Ce.visible&&g.push(R,Ct,Ce,Y,Dt.z,$t)}}else Ot.visible&&g.push(R,Ct,Ot,Y,Dt.z,null)}}let xt=R.children;for(let Ct=0,Ot=xt.length;Ct<Ot;Ct++)Vt(xt[Ct],B,Y,Z)}function Be(R,B,Y,Z){let W=R.opaque,xt=R.transmissive,Ct=R.transparent;p.setupLightsView(Y),K===!0&&kt.setGlobalState(x.clippingPlanes,Y),xt.length>0&&Li(W,xt,B,Y),Z&&St.viewport(E.copy(Z)),W.length>0&&Un(W,B,Y),xt.length>0&&Un(xt,B,Y),Ct.length>0&&Un(Ct,B,Y),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Li(R,B,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;let xt=Ut.isWebGL2;vt===null&&(vt=new fn(1,1,{generateMipmaps:!0,type:It.has("EXT_color_buffer_half_float")?Wi:yi,minFilter:Gi,samples:xt?4:0})),x.getDrawingBufferSize(Pt),xt?vt.setSize(Pt.x,Pt.y):vt.setSize(lc(Pt.x),lc(Pt.y));let Ct=x.getRenderTarget();x.setRenderTarget(vt),x.getClearColor(q),P=x.getClearAlpha(),P<1&&x.setClearColor(16777215,.5),x.clear();let Ot=x.toneMapping;x.toneMapping=Mi,Un(R,Y,Z),C.updateMultisampleRenderTarget(vt),C.updateRenderTargetMipmap(vt);let Bt=!1;for(let Kt=0,Yt=B.length;Kt<Yt;Kt++){let $t=B[Kt],Ce=$t.object,on=$t.geometry,Ue=$t.material,Xn=$t.group;if(Ue.side===je&&Ce.layers.test(Z.layers)){let Me=Ue.side;Ue.side=Ke,Ue.needsUpdate=!0,Ii(Ce,Y,Z,on,Ue,Xn),Ue.side=Me,Ue.needsUpdate=!0,Bt=!0}}Bt===!0&&(C.updateMultisampleRenderTarget(vt),C.updateRenderTargetMipmap(vt)),x.setRenderTarget(Ct),x.setClearColor(q,P),x.toneMapping=Ot}function Un(R,B,Y){let Z=B.isScene===!0?B.overrideMaterial:null;for(let W=0,xt=R.length;W<xt;W++){let Ct=R[W],Ot=Ct.object,Bt=Ct.geometry,Kt=Z===null?Ct.material:Z,Yt=Ct.group;Ot.layers.test(Y.layers)&&Ii(Ot,B,Y,Bt,Kt,Yt)}}function Ii(R,B,Y,Z,W,xt){R.onBeforeRender(x,B,Y,Z,W,xt),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(x,B,Y,Z,R,xt),W.transparent===!0&&W.side===je&&W.forceSinglePass===!1?(W.side=Ke,W.needsUpdate=!0,x.renderBufferDirect(Y,B,Z,W,R,xt),W.side=Fn,W.needsUpdate=!0,x.renderBufferDirect(Y,B,Z,W,R,xt),W.side=je):x.renderBufferDirect(Y,B,Z,W,R,xt),R.onAfterRender(x,B,Y,Z,W,xt)}function Ur(R,B,Y){B.isScene!==!0&&(B=Lt);let Z=Zt.get(R),W=p.state.lights,xt=p.state.shadowsArray,Ct=W.state.version,Ot=Et.getParameters(R,W.state,xt,B,Y),Bt=Et.getProgramCacheKey(Ot),Kt=Z.programs;Z.environment=R.isMeshStandardMaterial?B.environment:null,Z.fog=B.fog,Z.envMap=(R.isMeshStandardMaterial?G:A).get(R.envMap||Z.environment),Kt===void 0&&(R.addEventListener("dispose",J),Kt=new Map,Z.programs=Kt);let Yt=Kt.get(Bt);if(Yt!==void 0){if(Z.currentProgram===Yt&&Z.lightsStateVersion===Ct)return Pl(R,Ot),Yt}else Ot.uniforms=Et.getUniforms(R),R.onBuild(Y,Ot,x),R.onBeforeCompile(Ot,x),Yt=Et.acquireProgram(Ot,Bt),Kt.set(Bt,Yt),Z.uniforms=Ot.uniforms;let $t=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&($t.clippingPlanes=kt.uniform),Pl(R,Ot),Z.needsLights=Ru(R),Z.lightsStateVersion=Ct,Z.needsLights&&($t.ambientLightColor.value=W.state.ambient,$t.lightProbe.value=W.state.probe,$t.directionalLights.value=W.state.directional,$t.directionalLightShadows.value=W.state.directionalShadow,$t.spotLights.value=W.state.spot,$t.spotLightShadows.value=W.state.spotShadow,$t.rectAreaLights.value=W.state.rectArea,$t.ltc_1.value=W.state.rectAreaLTC1,$t.ltc_2.value=W.state.rectAreaLTC2,$t.pointLights.value=W.state.point,$t.pointLightShadows.value=W.state.pointShadow,$t.hemisphereLights.value=W.state.hemi,$t.directionalShadowMap.value=W.state.directionalShadowMap,$t.directionalShadowMatrix.value=W.state.directionalShadowMatrix,$t.spotShadowMap.value=W.state.spotShadowMap,$t.spotLightMatrix.value=W.state.spotLightMatrix,$t.spotLightMap.value=W.state.spotLightMap,$t.pointShadowMap.value=W.state.pointShadowMap,$t.pointShadowMatrix.value=W.state.pointShadowMatrix),Z.currentProgram=Yt,Z.uniformsList=null,Yt}function Cl(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=Ts.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function Pl(R,B){let Y=Zt.get(R);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Tu(R,B,Y,Z,W){B.isScene!==!0&&(B=Lt),C.resetTextureUnits();let xt=B.fog,Ct=Z.isMeshStandardMaterial?B.environment:null,Ot=_===null?x.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:Pn,Bt=(Z.isMeshStandardMaterial?G:A).get(Z.envMap||Ct),Kt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Yt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),$t=!!Y.morphAttributes.position,Ce=!!Y.morphAttributes.normal,on=!!Y.morphAttributes.color,Ue=Mi;Z.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&(Ue=x.toneMapping);let Xn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Me=Xn!==void 0?Xn.length:0,Qt=Zt.get(Z),ba=p.state.lights;if(K===!0&&(ft===!0||R!==y)){let gn=R===y&&Z.id===L;kt.setState(Z,R,gn)}let Ee=!1;Z.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==ba.state.version||Qt.outputColorSpace!==Ot||W.isBatchedMesh&&Qt.batching===!1||!W.isBatchedMesh&&Qt.batching===!0||W.isInstancedMesh&&Qt.instancing===!1||!W.isInstancedMesh&&Qt.instancing===!0||W.isSkinnedMesh&&Qt.skinning===!1||!W.isSkinnedMesh&&Qt.skinning===!0||W.isInstancedMesh&&Qt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Qt.instancingColor===!1&&W.instanceColor!==null||Qt.envMap!==Bt||Z.fog===!0&&Qt.fog!==xt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==kt.numPlanes||Qt.numIntersection!==kt.numIntersection)||Qt.vertexAlphas!==Kt||Qt.vertexTangents!==Yt||Qt.morphTargets!==$t||Qt.morphNormals!==Ce||Qt.morphColors!==on||Qt.toneMapping!==Ue||Ut.isWebGL2===!0&&Qt.morphTargetsCount!==Me)&&(Ee=!0):(Ee=!0,Qt.__version=Z.version);let Ni=Qt.currentProgram;Ee===!0&&(Ni=Ur(Z,B,W));let Ll=!1,Ws=!1,va=!1,Ye=Ni.getUniforms(),Di=Qt.uniforms;if(St.useProgram(Ni.program)&&(Ll=!0,Ws=!0,va=!0),Z.id!==L&&(L=Z.id,Ws=!0),Ll||y!==R){Ye.setValue(V,"projectionMatrix",R.projectionMatrix),Ye.setValue(V,"viewMatrix",R.matrixWorldInverse);let gn=Ye.map.cameraPosition;gn!==void 0&&gn.setValue(V,Dt.setFromMatrixPosition(R.matrixWorld)),Ut.logarithmicDepthBuffer&&Ye.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ye.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,Ws=!0,va=!0)}if(W.isSkinnedMesh){Ye.setOptional(V,W,"bindMatrix"),Ye.setOptional(V,W,"bindMatrixInverse");let gn=W.skeleton;gn&&(Ut.floatVertexTextures?(gn.boneTexture===null&&gn.computeBoneTexture(),Ye.setValue(V,"boneTexture",gn.boneTexture,C)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}W.isBatchedMesh&&(Ye.setOptional(V,W,"batchingTexture"),Ye.setValue(V,"batchingTexture",W._matricesTexture,C));let Ma=Y.morphAttributes;if((Ma.position!==void 0||Ma.normal!==void 0||Ma.color!==void 0&&Ut.isWebGL2===!0)&&qt.update(W,Y,Ni),(Ws||Qt.receiveShadow!==W.receiveShadow)&&(Qt.receiveShadow=W.receiveShadow,Ye.setValue(V,"receiveShadow",W.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Di.envMap.value=Bt,Di.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),Ws&&(Ye.setValue(V,"toneMappingExposure",x.toneMappingExposure),Qt.needsLights&&Au(Di,va),xt&&Z.fog===!0&&ut.refreshFogUniforms(Di,xt),ut.refreshMaterialUniforms(Di,Z,O,U,vt),Ts.upload(V,Cl(Qt),Di,C)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ts.upload(V,Cl(Qt),Di,C),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ye.setValue(V,"center",W.center),Ye.setValue(V,"modelViewMatrix",W.modelViewMatrix),Ye.setValue(V,"normalMatrix",W.normalMatrix),Ye.setValue(V,"modelMatrix",W.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let gn=Z.uniformsGroups;for(let ya=0,Cu=gn.length;ya<Cu;ya++)if(Ut.isWebGL2){let Il=gn[ya];se.update(Il,Ni),se.bind(Il,Ni)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ni}function Au(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function Ru(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(R,B,Y){Zt.get(R.texture).__webglTexture=B,Zt.get(R.depthTexture).__webglTexture=Y;let Z=Zt.get(R);Z.__hasExternalTextures=!0,Z.__hasExternalTextures&&(Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||It.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,B){let Y=Zt.get(R);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,Y=0){_=R,S=B,w=Y;let Z=!0,W=null,xt=!1,Ct=!1;if(R){let Bt=Zt.get(R);Bt.__useDefaultFramebuffer!==void 0?(St.bindFramebuffer(V.FRAMEBUFFER,null),Z=!1):Bt.__webglFramebuffer===void 0?C.setupRenderTarget(R):Bt.__hasExternalTextures&&C.rebindTextures(R,Zt.get(R.texture).__webglTexture,Zt.get(R.depthTexture).__webglTexture);let Kt=R.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Ct=!0);let Yt=Zt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Yt[B])?W=Yt[B][Y]:W=Yt[B],xt=!0):Ut.isWebGL2&&R.samples>0&&C.useMultisampledRTT(R)===!1?W=Zt.get(R).__webglMultisampledFramebuffer:Array.isArray(Yt)?W=Yt[Y]:W=Yt,E.copy(R.viewport),N.copy(R.scissor),k=R.scissorTest}else E.copy($).multiplyScalar(O).floor(),N.copy(Q).multiplyScalar(O).floor(),k=j;if(St.bindFramebuffer(V.FRAMEBUFFER,W)&&Ut.drawBuffers&&Z&&St.drawBuffers(R,W),St.viewport(E),St.scissor(N),St.setScissorTest(k),xt){let Bt=Zt.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+B,Bt.__webglTexture,Y)}else if(Ct){let Bt=Zt.get(R.texture),Kt=B||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Bt.__webglTexture,Y||0,Kt)}L=-1},this.readRenderTargetPixels=function(R,B,Y,Z,W,xt,Ct){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ot=Ot[Ct]),Ot){St.bindFramebuffer(V.FRAMEBUFFER,Ot);try{let Bt=R.texture,Kt=Bt.format,Yt=Bt.type;if(Kt!==Cn&&mt.convert(Kt)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let $t=Yt===Wi&&(It.has("EXT_color_buffer_half_float")||Ut.isWebGL2&&It.has("EXT_color_buffer_float"));if(Yt!==yi&&mt.convert(Yt)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Yt===bi&&(Ut.isWebGL2||It.has("OES_texture_float")||It.has("WEBGL_color_buffer_float")))&&!$t){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-Z&&Y>=0&&Y<=R.height-W&&V.readPixels(B,Y,Z,W,mt.convert(Kt),mt.convert(Yt),xt)}finally{let Bt=_!==null?Zt.get(_).__webglFramebuffer:null;St.bindFramebuffer(V.FRAMEBUFFER,Bt)}}},this.copyFramebufferToTexture=function(R,B,Y=0){let Z=Math.pow(2,-Y),W=Math.floor(B.image.width*Z),xt=Math.floor(B.image.height*Z);C.setTexture2D(B,0),V.copyTexSubImage2D(V.TEXTURE_2D,Y,0,0,R.x,R.y,W,xt),St.unbindTexture()},this.copyTextureToTexture=function(R,B,Y,Z=0){let W=B.image.width,xt=B.image.height,Ct=mt.convert(Y.format),Ot=mt.convert(Y.type);C.setTexture2D(Y,0),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Y.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Y.unpackAlignment),B.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Z,R.x,R.y,W,xt,Ct,Ot,B.image.data):B.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Z,R.x,R.y,B.mipmaps[0].width,B.mipmaps[0].height,Ct,B.mipmaps[0].data):V.texSubImage2D(V.TEXTURE_2D,Z,R.x,R.y,Ct,Ot,B.image),Z===0&&Y.generateMipmaps&&V.generateMipmap(V.TEXTURE_2D),St.unbindTexture()},this.copyTextureToTexture3D=function(R,B,Y,Z,W=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let xt=R.max.x-R.min.x+1,Ct=R.max.y-R.min.y+1,Ot=R.max.z-R.min.z+1,Bt=mt.convert(Z.format),Kt=mt.convert(Z.type),Yt;if(Z.isData3DTexture)C.setTexture3D(Z,0),Yt=V.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)C.setTexture2DArray(Z,0),Yt=V.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Z.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Z.unpackAlignment);let $t=V.getParameter(V.UNPACK_ROW_LENGTH),Ce=V.getParameter(V.UNPACK_IMAGE_HEIGHT),on=V.getParameter(V.UNPACK_SKIP_PIXELS),Ue=V.getParameter(V.UNPACK_SKIP_ROWS),Xn=V.getParameter(V.UNPACK_SKIP_IMAGES),Me=Y.isCompressedTexture?Y.mipmaps[W]:Y.image;V.pixelStorei(V.UNPACK_ROW_LENGTH,Me.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Me.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,R.min.x),V.pixelStorei(V.UNPACK_SKIP_ROWS,R.min.y),V.pixelStorei(V.UNPACK_SKIP_IMAGES,R.min.z),Y.isDataTexture||Y.isData3DTexture?V.texSubImage3D(Yt,W,B.x,B.y,B.z,xt,Ct,Ot,Bt,Kt,Me.data):Y.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),V.compressedTexSubImage3D(Yt,W,B.x,B.y,B.z,xt,Ct,Ot,Bt,Me.data)):V.texSubImage3D(Yt,W,B.x,B.y,B.z,xt,Ct,Ot,Bt,Kt,Me),V.pixelStorei(V.UNPACK_ROW_LENGTH,$t),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ce),V.pixelStorei(V.UNPACK_SKIP_PIXELS,on),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ue),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Xn),W===0&&Z.generateMipmaps&&V.generateMipmap(Yt),St.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?C.setTextureCube(R,0):R.isData3DTexture?C.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?C.setTexture2DArray(R,0):C.setTexture2D(R,0),St.unbindTexture()},this.resetState=function(){S=0,w=0,_=null,St.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===jc?"display-p3":"srgb",e.unpackColorSpace=fe.workingColorSpace===qo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===He?Vi:Eh}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Vi?He:Pn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},wc=class extends hr{};wc.prototype.isWebGL1Renderer=!0;var qi=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Co=class extends ln{constructor(t=null,e=1,i=1,s,r,o,a,c,l=ke,f=ke,u,h){super(null,o,a,c,l,f,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=class extends ve{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vs=new re,nh=new re,so=[],ih=new Bn,bm=new re,Js=new ue,js=new ii,Po=class extends ue{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ei(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,bm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vs),ih.copy(t.boundingBox).applyMatrix4(vs),this.boundingBox.union(ih)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vs),js.copy(t.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(i),t.ray.intersectsSphere(js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vs),nh.multiplyMatrices(i,vs),Js.matrixWorld=nh,Js.raycast(t,so);for(let o=0,a=so.length;o<a;o++){let c=so[o];c.instanceId=r,c.object=this,e.push(c)}so.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ei(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Lo=class extends Si{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},sh=new D,rh=new D,oh=new re,Qa=new _o,ro=new ii,Sc=class extends sn{constructor(t=new Ge,e=new Lo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)sh.fromBufferAttribute(e,s-1),rh.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=sh.distanceTo(rh);t.setAttribute("lineDistance",new _e(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ro.copy(i.boundingSphere),ro.applyMatrix4(s),ro.radius+=r,t.ray.intersectsSphere(ro)===!1)return;oh.copy(s).invert(),Qa.copy(t.ray).applyMatrix4(oh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new D,f=new D,u=new D,h=new D,d=this.isLineSegments?2:1,b=i.index,p=i.attributes.position;if(b!==null){let m=Math.max(0,o.start),v=Math.min(b.count,o.start+o.count);for(let x=m,M=v-1;x<M;x+=d){let S=b.getX(x),w=b.getX(x+1);if(l.fromBufferAttribute(p,S),f.fromBufferAttribute(p,w),Qa.distanceSqToSegment(l,f,h,u)>c)continue;h.applyMatrix4(this.matrixWorld);let L=t.ray.origin.distanceTo(h);L<t.near||L>t.far||e.push({distance:L,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),v=Math.min(p.count,o.start+o.count);for(let x=m,M=v-1;x<M;x+=d){if(l.fromBufferAttribute(p,x),f.fromBufferAttribute(p,x+1),Qa.distanceSqToSegment(l,f,h,u)>c)continue;h.applyMatrix4(this.matrixWorld);let w=t.ray.origin.distanceTo(h);w<t.near||w>t.far||e.push({distance:w,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},ah=new D,ch=new D,ur=class extends Sc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)ah.fromBufferAttribute(e,s),ch.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ah.distanceTo(ch);t.setAttribute("lineDistance",new _e(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xi=class extends ln{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let f=i[s],h=i[s+1]-f,d=(o-f)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new gt:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new D,s=[],r=[],o=[],a=new D,c=new re;for(let d=0;d<=t;d++){let b=d/t;s[d]=this.getTangentAt(b,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=l&&(l=f,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),h<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let b=Math.acos(Je(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,b))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Je(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let b=1;b<=t;b++)r[b].applyMatrix4(c.makeRotationAxis(s[b],d*b)),o[b].crossVectors(s[b],r[b])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},dr=class extends yn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let i=e||new gt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*f-d*u+this.aX,l=h*u+d*f+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ec=class extends dr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function tl(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,u){let h=(o-r)/l-(a-r)/(l+f)+(a-o)/f,d=(a-o)/f-(c-o)/(f+u)+(c-a)/u;h*=f,d*=f,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var oo=new D,tc=new tl,ec=new tl,nc=new tl,Tc=class extends yn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(oo.subVectors(s[0],s[1]).add(s[0]),l=oo);let u=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(oo.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=oo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,b=Math.pow(l.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d),p=Math.pow(h.distanceToSquared(f),d);g<1e-4&&(g=1),b<1e-4&&(b=g),p<1e-4&&(p=g),tc.initNonuniformCatmullRom(l.x,u.x,h.x,f.x,b,g,p),ec.initNonuniformCatmullRom(l.y,u.y,h.y,f.y,b,g,p),nc.initNonuniformCatmullRom(l.z,u.z,h.z,f.z,b,g,p)}else this.curveType==="catmullrom"&&(tc.initCatmullRom(l.x,u.x,h.x,f.x,this.tension),ec.initCatmullRom(l.y,u.y,h.y,f.y,this.tension),nc.initCatmullRom(l.z,u.z,h.z,f.z,this.tension));return i.set(tc.calc(c),ec.calc(c),nc.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function lh(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function vm(n,t){let e=1-n;return e*e*t}function Mm(n,t){return 2*(1-n)*n*t}function ym(n,t){return n*n*t}function tr(n,t,e,i){return vm(n,t)+Mm(n,e)+ym(n,i)}function _m(n,t){let e=1-n;return e*e*e*t}function wm(n,t){let e=1-n;return 3*e*e*n*t}function Sm(n,t){return 3*(1-n)*n*n*t}function Em(n,t){return n*n*n*t}function er(n,t,e,i,s){return _m(n,t)+wm(n,e)+Sm(n,i)+Em(n,s)}var Io=class extends yn{constructor(t=new gt,e=new gt,i=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new gt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(er(t,s.x,r.x,o.x,a.x),er(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ac=class extends yn{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(er(t,s.x,r.x,o.x,a.x),er(t,s.y,r.y,o.y,a.y),er(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},No=class extends yn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rc=class extends yn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends yn{constructor(t=new gt,e=new gt,i=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new gt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(tr(t,s.x,r.x,o.x),tr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cc=class extends yn{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(tr(t,s.x,r.x,o.x),tr(t,s.y,r.y,o.y),tr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(lh(a,c.x,l.x,f.x,u.x),lh(a,c.y,l.y,f.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},fh=Object.freeze({__proto__:null,ArcCurve:Ec,CatmullRomCurve3:Tc,CubicBezierCurve:Io,CubicBezierCurve3:Ac,EllipseCurve:dr,LineCurve:No,LineCurve3:Rc,QuadraticBezierCurve:Do,QuadraticBezierCurve3:Cc,SplineCurve:Uo}),Pc=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let f=c[l];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new fh[s.type]().fromJSON(s))}return this}},Oo=class extends Pc{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new No(this.currentPoint.clone(),new gt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Do(this.currentPoint.clone(),new gt(t,e),new gt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Io(this.currentPoint.clone(),new gt(t,e),new gt(i,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Uo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new dr(t,e,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Lc=class n extends Ge{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),f(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let x=new D,M=new D,S=new D;for(let w=0;w<e.length;w+=3)d(e[w+0],x),d(e[w+1],M),d(e[w+2],S),c(x,M,S,v)}function c(v,x,M,S){let w=S+1,_=[];for(let L=0;L<=w;L++){_[L]=[];let y=v.clone().lerp(M,L/w),E=x.clone().lerp(M,L/w),N=w-L;for(let k=0;k<=N;k++)k===0&&L===w?_[L][k]=y:_[L][k]=y.clone().lerp(E,k/N)}for(let L=0;L<w;L++)for(let y=0;y<2*(w-L)-1;y++){let E=Math.floor(y/2);y%2===0?(h(_[L][E+1]),h(_[L+1][E]),h(_[L][E])):(h(_[L][E+1]),h(_[L+1][E+1]),h(_[L+1][E]))}}function l(v){let x=new D;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(v),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function f(){let v=new D;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];let M=p(v)/2/Math.PI+.5,S=m(v)/Math.PI+.5;o.push(M,1-S)}b(),u()}function u(){for(let v=0;v<o.length;v+=6){let x=o[v+0],M=o[v+2],S=o[v+4],w=Math.max(x,M,S),_=Math.min(x,M,S);w>.9&&_<.1&&(x<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function d(v,x){let M=v*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function b(){let v=new D,x=new D,M=new D,S=new D,w=new gt,_=new gt,L=new gt;for(let y=0,E=0;y<r.length;y+=9,E+=6){v.set(r[y+0],r[y+1],r[y+2]),x.set(r[y+3],r[y+4],r[y+5]),M.set(r[y+6],r[y+7],r[y+8]),w.set(o[E+0],o[E+1]),_.set(o[E+2],o[E+3]),L.set(o[E+4],o[E+5]),S.copy(v).add(x).add(M).divideScalar(3);let N=p(S);g(w,E+0,v,N),g(_,E+2,x,N),g(L,E+4,M,N)}}function g(v,x,M,S){S<0&&v.x===1&&(o[x]=v.x-1),M.x===0&&M.z===0&&(o[x]=S/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var pr=class extends Oo{constructor(t){super(t),this.uuid=Ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Oo().fromJSON(s))}return this}},Tm={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Fh(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,f,u,h,d;if(i&&(r=Lm(n,t,r,e)),n.length>80*e){a=l=n[0],c=f=n[1];for(let b=e;b<s;b+=e)u=n[b],h=n[b+1],u<a&&(a=u),h<c&&(c=h),u>l&&(l=u),h>f&&(f=h);d=Math.max(l-a,f-c),d=d!==0?32767/d:0}return mr(r,o,e,a,c,d,0),o}};function Fh(n,t,e,i,s){let r,o;if(s===Vm(n,t,e,i)>0)for(r=t;r<e;r+=i)o=hh(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=hh(r,n[r],n[r+1],o);return o&&Yo(o,o.next)&&(gr(o),o=o.next),o}function Yi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Yo(e,e.next)||ye(e.prev,e,e.next)===0)){if(gr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function mr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Om(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?Rm(n,i,s,r):Am(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),gr(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Cm(Yi(n),t,e),mr(n,t,e,i,s,r,2)):o===2&&Pm(n,t,e,i,s,r):mr(Yi(n),t,e,i,s,r,1);break}}}function Am(n){let t=n.prev,e=n,i=n.next;if(ye(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,f=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,h=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,b=i.next;for(;b!==t;){if(b.x>=f&&b.x<=h&&b.y>=u&&b.y<=d&&ws(s,a,r,c,o,l,b.x,b.y)&&ye(b.prev,b,b.next)>=0)return!1;b=b.next}return!0}function Rm(n,t,e,i){let s=n.prev,r=n,o=n.next;if(ye(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,f=s.y,u=r.y,h=o.y,d=a<c?a<l?a:l:c<l?c:l,b=f<u?f<h?f:h:u<h?u:h,g=a>c?a>l?a:l:c>l?c:l,p=f>u?f>h?f:h:u>h?u:h,m=Ic(d,b,t,e,i),v=Ic(g,p,t,e,i),x=n.prevZ,M=n.nextZ;for(;x&&x.z>=m&&M&&M.z<=v;){if(x.x>=d&&x.x<=g&&x.y>=b&&x.y<=p&&x!==s&&x!==o&&ws(a,f,c,u,l,h,x.x,x.y)&&ye(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=d&&M.x<=g&&M.y>=b&&M.y<=p&&M!==s&&M!==o&&ws(a,f,c,u,l,h,M.x,M.y)&&ye(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=g&&x.y>=b&&x.y<=p&&x!==s&&x!==o&&ws(a,f,c,u,l,h,x.x,x.y)&&ye(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=g&&M.y>=b&&M.y<=p&&M!==s&&M!==o&&ws(a,f,c,u,l,h,M.x,M.y)&&ye(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Cm(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Yo(s,r)&&zh(s,i,i.next,r)&&xr(s,r)&&xr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),gr(i),gr(i.next),i=n=r),i=i.next}while(i!==n);return Yi(i)}function Pm(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Bm(o,a)){let c=Bh(o,a);o=Yi(o,o.next),c=Yi(c,c.next),mr(o,t,e,i,s,r,0),mr(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Lm(n,t,e,i){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Fh(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(zm(l));for(s.sort(Im),r=0;r<s.length;r++)e=Nm(s[r],e);return e}function Im(n,t){return n.x-t.x}function Nm(n,t){let e=Dm(n,t);if(!e)return t;let i=Bh(e,n);return Yi(i,i.next),Yi(e,e.next)}function Dm(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let h=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=r&&h>i&&(i=h,s=e.x<e.next.x?e:e.next,h===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,f=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&ws(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),xr(e,n)&&(u<f||u===f&&(e.x>s.x||e.x===s.x&&Um(s,e)))&&(s=e,f=u)),e=e.next;while(e!==a);return s}function Um(n,t){return ye(n.prev,n,t.prev)<0&&ye(t.next,n,n.next)<0}function Om(n,t,e,i){let s=n;do s.z===0&&(s.z=Ic(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Fm(s)}function Fm(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function Ic(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function zm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ws(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Bm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!km(n,t)&&(xr(n,t)&&xr(t,n)&&Hm(n,t)&&(ye(n.prev,n,t.prev)||ye(n,t.prev,t))||Yo(n,t)&&ye(n.prev,n,n.next)>0&&ye(t.prev,t,t.next)>0)}function ye(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Yo(n,t){return n.x===t.x&&n.y===t.y}function zh(n,t,e,i){let s=co(ye(n,t,e)),r=co(ye(n,t,i)),o=co(ye(e,i,n)),a=co(ye(e,i,t));return!!(s!==r&&o!==a||s===0&&ao(n,e,t)||r===0&&ao(n,i,t)||o===0&&ao(e,n,i)||a===0&&ao(e,t,i))}function ao(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function co(n){return n>0?1:n<0?-1:0}function km(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&zh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function xr(n,t){return ye(n.prev,n,n.next)<0?ye(n,t,n.next)>=0&&ye(n,n.prev,t)>=0:ye(n,t,n.prev)<0||ye(n,n.next,t)<0}function Hm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Bh(n,t){let e=new Nc(n.i,n.x,n.y),i=new Nc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function hh(n,t,e,i){let s=new Nc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function gr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Nc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Vm(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var nr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];uh(t),dh(i,t);let o=t.length;e.forEach(uh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,dh(i,e[c]);let a=Tm.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function uh(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function dh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Fo=class n extends Lc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var zo=class n extends Ge{constructor(t=new pr([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let f=0;f<t.length;f++)l(t[f]),this.addGroup(a,c,f),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new _e(s,3)),this.setAttribute("normal",new _e(r,3)),this.setAttribute("uv",new _e(o,2));function l(f){let u=s.length/3,h=f.extractPoints(e),d=h.shape,b=h.holes;nr.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=b.length;p<m;p++){let v=b[p];nr.isClockWise(v)===!0&&(b[p]=v.reverse())}let g=nr.triangulateShape(d,b);for(let p=0,m=b.length;p<m;p++){let v=b[p];d=d.concat(v)}for(let p=0,m=d.length;p<m;p++){let v=d[p];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,m=g.length;p<m;p++){let v=g[p],x=v[0]+u,M=v[1]+u,S=v[2]+u;i.push(x,M,S),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Gm(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Gm(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Bo=class n extends Ge{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,f=[],u=new D,h=new D,d=[],b=[],g=[],p=[];for(let m=0;m<=i;m++){let v=[],x=m/i,M=0;m===0&&o===0?M=.5/e:m===i&&c===Math.PI&&(M=-.5/e);for(let S=0;S<=e;S++){let w=S/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+x*a),b.push(u.x,u.y,u.z),h.copy(u).normalize(),g.push(h.x,h.y,h.z),p.push(w+M,1-x),v.push(l++)}f.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let x=f[m][v+1],M=f[m][v],S=f[m+1][v],w=f[m+1][v+1];(m!==0||o>0)&&d.push(x,M,w),(m!==i-1||c<Math.PI)&&d.push(M,S,w)}this.setIndex(d),this.setAttribute("position",new _e(b,3)),this.setAttribute("normal",new _e(g,3)),this.setAttribute("uv",new _e(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ko=class extends Si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Th,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function lo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Wm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ns=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Dc=class extends Ns{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uf,endingEnd:uf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case df:r=t,a=2*e-i;break;case pf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case df:o=t,c=2*i-e;break;case pf:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,f=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,b=(i-e)/(s-e),g=b*b,p=g*b,m=-h*p+2*h*g-h*b,v=(1+h)*p+(-1.5-2*h)*g+(-.5+h)*b+1,x=(-1-d)*p+(1.5+d)*g+.5*b,M=d*p-d*g;for(let S=0;S!==a;++S)r[S]=m*o[f+S]+v*o[l+S]+x*o[c+S]+M*o[u+S];return r}},Uc=class extends Ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=(i-e)/(s-e),u=1-f;for(let h=0;h!==a;++h)r[h]=o[l+h]*u+o[c+h]*f;return r}},Oc=class extends Ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lo(e,this.TimeBufferType),this.values=lo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:lo(t.times,Array),values:lo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ho:e=this.InterpolantFactoryMethodDiscrete;break;case uo:e=this.InterpolantFactoryMethodLinear;break;case Ra:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ho;case this.InterpolantFactoryMethodLinear:return uo;case this.InterpolantFactoryMethodSmooth:return Ra}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Wm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ra,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],f=t[a+1];if(l!==f&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,h=u-i,d=u+i;for(let b=0;b!==i;++b){let g=e[u+b];if(g!==e[h+b]||g!==e[d+b]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,h=o*i;for(let d=0;d!==i;++d)e[h+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=uo;var Zi=class extends Ln{};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=ho;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fc=class extends Ln{};Fc.prototype.ValueTypeName="color";var zc=class extends Ln{};zc.prototype.ValueTypeName="number";var Bc=class extends Ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let f=l+a;l!==f;l+=4)zn.slerpFlat(r,0,o,l-a,o,l,c);return r}},br=class extends Ln{InterpolantFactoryMethodLinear(t){return new Bc(this.times,this.values,this.getValueSize(),t)}};br.prototype.ValueTypeName="quaternion";br.prototype.DefaultInterpolation=uo;br.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Ln{};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=ho;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends Ln{};kc.prototype.ValueTypeName="vector";var Hc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){let u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=l.length;u<h;u+=2){let d=l[u],b=l[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return b}return null}}},qm=new Hc,Vc=class{constructor(t){this.manager=t!==void 0?t:qm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Vc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gc=class extends sn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}};var ic=new re,ph=new D,mh=new D,Wc=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cr,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;ph.setFromMatrixPosition(t.matrixWorld),e.position.copy(ph),mh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mh),e.updateMatrixWorld(),ic.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ic),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ic)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var qc=class extends Wc{constructor(){super(new Ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ho=class extends Gc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new qc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var el="\\[\\]\\.:\\/",Xm=new RegExp("["+el+"]","g"),nl="[^"+el+"]",Ym="[^"+el.replace("\\.","")+"]",Zm=/((?:WC+[\/:])*)/.source.replace("WC",nl),$m=/(WCOD+)?/.source.replace("WCOD",Ym),Jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nl),jm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nl),Km=new RegExp("^"+Zm+$m+Jm+jm+"$"),Qm=["material","materials","bones","map"],Xc=class{constructor(t,e,i){let s=i||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xm,"")}static parseTrackName(t){let e=Km.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Qm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=Xc;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ag=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var ne={uT:{value:0},uN:{value:0},uGrow:{value:0},uFold:{value:0},uFocus:{value:new D(0,0,60)},uRect:{value:new Te(-1740,-1500,641,1110)},uCut:{value:new Te(0,0,-1,0)},uHQ:{value:0},uDet:{value:new D(0,0,1)},uNs:{value:null},uLM:{value:null},uLB:{value:new Te(0,0,1,1)},uMa:{value:0},uCh:{value:0},uD:{value:0},uRa:{value:0},uSd:{value:new D(-350,620,415).normalize()}},kh=`
attribute float aId; varying float vId; varying vec3 vW;
uniform float uT,uGrow,uFold,uRa,uCh; uniform vec3 uFocus,uDet;
#ifdef INST
 attribute vec3 iCol; attribute float iPh; attribute float aTint;
 #ifdef CROWD
  attribute float aSw;
 #endif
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
`,Hh=`
vec3 transformed=vec3(position);
#ifdef CROWD
 { float an=atan(instanceMatrix[3].z-2.,instanceMatrix[3].x+513.),wv=pow(max(0.,cos(an-uT*.8)),30.)*(1.-uCh),up=clamp(uCh+wv,0.,1.); // arms fly up when they cheer, and a wave goes round in between
  if(aSw>8.){ transformed.z+=sin(position.x*3.4-uT*9.+iPh*30.)*.16*min(1.,position.x); transformed.x+=sin(uT*2.4+iPh*40.)*position.y*.16; }
  else { if(aSw>4.) transformed.y-=.52*(1.-up); transformed.y+=max(0.,sin(uT*(6.+iPh*3.)+iPh*40.))*(.03+.30*uCh)+wv*.34; } }
#endif
#ifdef SWAY
 { float w=smoothstep(1.5,7.,position.y)*(.10+.16*uRa); transformed.x+=sin(uT*1.3+iPh*40.+position.y*.35+position.z)*w; transformed.z+=cos(uT*1.05+iPh*23.+position.x)*w*.7; } // a light wind, stronger in the rain
#endif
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
`;var tx=`
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
 q=instanceMatrix*q; vId=fract(aId+iPh*.731);
#endif
 vW=(modelMatrix*q).xyz;}
`,ex=`
varying float vId; varying vec3 vW; uniform float uN,uT,uD,uRa; uniform vec4 uRect,uCut; uniform vec3 uSd; uniform sampler2D uNs,uLM; uniform vec4 uLB; uniform float uMa;
#ifdef WIN
 varying vec4 vWn;
#endif
float h1(float n){return fract(sin(n*91.345)*47453.545);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.545);}
float bx(vec2 p,vec2 a,vec2 b,vec2 w){vec2 q=smoothstep(a-w,a+w,p)*(1.-smoothstep(b-w,b+w,p));return q.x*q.y;}
vec3 glow=vec3(0.); float kdR=0.; float gR=-1.,gM=-1.,gA=0.; vec3 gC=vec3(0.); uniform float uHQ;
// what a window reflects: blue overhead, pale at the horizon, the warm town below it
vec3 sky(vec3 d){ vec3 up=mix(vec3(.95,.94,.88),vec3(.40,.65,.90),pow(clamp(d.y,0.,1.),.55)); vec3 dn=mix(vec3(.80,.74,.67),vec3(.52,.50,.50),clamp(-d.y*1.4,0.,1.));
 up=mix(up,mix(vec3(1.,.74,.48),vec3(.42,.42,.66),pow(clamp(d.y,0.,1.),.6)),uD); up=mix(up,mix(vec3(.74,.78,.80),vec3(.52,.57,.63),clamp(d.y,0.,1.)),uRa);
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
`,nx=`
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
    wall=mix(wall,mix(vec3(.97,.96,.93),vec3(.34,.27,.24),step(.62,h1(sd*4.1))),max(fr,sill)*lod*(1.-win)); gl=win; lit=step(.52,h2(id+sd*29.+3.)); { float k=h1(r*91.+3.); lc*=(.50+.62*k)*mix(.74,1.10,smoothstep(.34,.78,f.y)); if(k>.92) lc=vec3(.40,.60,1.)*(.62+.30*step(.5,fract(uT*1.7+k*40.))*step(.4,fract(uT*.61+k*9.))); } // some rooms dim, some bright, a few lit by a television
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
   if(off<.5){ // years of monsoon: faded patches, dirt running from sills and slabs, damp climbing from the ground, plaster showing through
    float age=.25+.75*h1(sd*3.3+1.7), dry=1.-clamp(gl+shop*step(p.y,2.4),0.,1.); vec2 q=p+vec2(sd*13.7,sd*5.1); vec4 n0=texture2D(uNs,q*.021), n1=texture2D(uNs,vec2(q.x*.085,q.y*.03)); float st=n1.a;
    wall=mix(wall,wall*.55+vec3(.40,.385,.36),smoothstep(.50,.86,n0.r)*.50*age*dry); // sun-bleached
    float run=smoothstep(.42,.80,st)*(smoothstep(.36,.98,f.y)*.55+smoothstep(.30,.04,f.y)*bx(vec2(f.x),vec2(.2),vec2(.8),vec2(.07))*1.1)*lod+smoothstep(.55,.9,st)*(1.-lod)*.22;
    wall=mix(wall,wall*vec3(.56,.54,.52),clamp(run*age*.85,0.,.72)*dry);
    float dm=smoothstep(3.0,.1,p.y+(n0.g-.5)*2.6); wall=mix(wall,wall*vec3(.55,.58,.52),dm*.62*dry);
    float pe=n0.g*.62+n1.b*.38; float pk=smoothstep(.665,.675,pe)*step(.62,age)*dry; float rim=smoothstep(.645,.665,pe)*step(.62,age)*dry; wall=mix(wall,wall*.72,rim*lod); wall=mix(wall,mix(vec3(.66,.61,.55),vec3(.63,.40,.31),step(.93,age))*(.86+.22*n1.b),pk*mix(.6,1.,lod));
    if(uHQ>.5&&max(fw.x,fw.y)<.06){ float g=texture2D(uNs,q*.55).b; wall*=mix(1.,.90+.20*g,dry); float cr=abs(texture2D(uNs,q*.050).g-.5); wall*=1.-(1.-smoothstep(.0008,.0042,cr))*.34*dry*step(.55,age)*smoothstep(.60,.66,texture2D(uNs,q*.017+.4).g); } // grain and hairline cracks up close
   }
   if(kd<2.5) wall*=mix(.80,1.,smoothstep(0.,.5,p.y)); // the plinth the monsoon splashes
   diffuseColor.rgb=wall;
  }else if(kd<3.5){ // corrugated tin, with rust
   float s=abs(fract(p.x*1.4)-.5)*2.; float l=1.-smoothstep(.2,.6,fw.x*1.4);
   diffuseColor.rgb*=mix(.93,.80+.26*s,l); gR=.38; gM=.35; { float ru=texture2D(uNs,p*vec2(.09,.045)).a*.6+texture2D(uNs,p*.05).g*.4; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.50,.27,.15),smoothstep(.52,.74,ru)*.72); }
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
#ifndef ROOM
 else { // plain concrete and plaster: roofs, stair huts, boundary walls, the metro line
  vec3 wn0=normalize((vec4(vNormal,0.)*viewMatrix).xyz); vec2 q=abs(wn0.y)>.6?vW.xz:vec2(vW.x*wn0.z-vW.z*wn0.x,vW.y); vec4 n0=texture2D(uNs,q*.027); float lum=dot(diffuseColor.rgb,vec3(.33)); float ok=step(.05,vW.y)*smoothstep(.32,.55,lum);
  if(wn0.y>.6) diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.90,.90,.885),(smoothstep(.600,.612,n0.r*.6+n0.g*.4)*.55+smoothstep(.575,.587,n0.r*.6+n0.g*.4)*.35)*ok*step(2.,vW.y)); // dried rain on flat roofs, with a clear edge so it never looks like a shadow
  else { float st=texture2D(uNs,vec2(q.x*.031,q.y*.022)).a; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.60,.59,.57),(smoothstep(.62,.92,st)*.26+smoothstep(1.7,.1,vW.y+(n0.g-.5)*1.6)*.34)*ok); }
  if(uHQ>.5){ float fd=max(fwidth(q.x),fwidth(q.y)); if(fd<.06) diffuseColor.rgb*=.93+.14*texture2D(uNs,q*.6).b; }
 }
#endif
#endif
`,ix=`
{
 vec3 alb=diffuseColor.rgb; vec3 wn=inverseTransformDirection(normal,viewMatrix);
 // direct sun on this point: angle times soft shadow
 float sh=dot(reflectedLight.directDiffuse,vec3(1.))/max(dot(material.diffuseColor,vec3(1.)),.001);
 float ao=mix(.80,1.,smoothstep(0.,7.,vW.y)); ao=mix(ao,1.,clamp(wn.y,0.,1.)); // walls darken towards the street
 vec3 amb=mix(vec3(.66,.615,.60),vec3(.63,.65,.725),wn.y*.5+.5)*ao; // cool sky from above, warm bounce from the ground
 amb=mix(amb,mix(vec3(.62,.47,.43),vec3(.52,.47,.62),wn.y*.5+.5)*ao,uD); amb=mix(amb,vec3(.83,.86,.90)*ao*mix(.84,1.04,wn.y*.5+.5),uRa*.85);
 vec3 sc=mix(vec3(.555,.50,.41),vec3(.92,.50,.20),uD)*(1.-uRa*.90);
 // rain: everything outside turns darker and shinier, puddles gather in the dips of the ground
 float wet=0.,pud=0.; vec3 wR=vec3(0.); float up=smoothstep(.86,.97,wn.y);
#ifndef ROOM
 if(uRa>.01){ alb*=mix(1.,mix(.92,.78,up),uRa); if(up>.01){ float g=1.-smoothstep(.30,.60,vW.y); vec2 q=vW.xz; float n=texture2D(uNs,q*.0155).r*.55+texture2D(uNs,q*.041+.37).g*.45; float lv=mix(.75,.525,uRa); pud=smoothstep(lv,lv+.035,n)*mix(.22*step(2.,vW.y),1.,g)*up*uRa*(1.-smoothstep(.25,1.1,fwidth(q.x)+fwidth(q.y))*.75); wet=max(pud,.17*g*up*uRa);
   vec3 V=normalize(vW-cameraPosition); float px=max(fwidth(q.x),fwidth(q.y)); float ri=0.; vec2 rn=vec2(0.); if(px<.10&&g>.5){ for(int i=0;i<2;i++){ vec2 c=q*(2.1+1.3*float(i))+float(i)*7.3; vec2 id=floor(c); float k=h2(id+float(i)*31.); float t=fract(uT*(.8+.5*k)+k*9.); vec2 o=fract(c)-.5-(vec2(k,fract(k*37.))-.5)*.5; float l=length(o); float w=smoothstep(.05,.0,abs(l-t*.40))*(1.-t)*step(.45,k); ri+=w; rn+=o/max(l,.01)*w; } float k=1.-smoothstep(.03,.10,px); ri*=k; rn*=k; }
   vec3 N=normalize(vec3(rn.x*.22*pud,1.,rn.y*.22*pud)); float F=.16+.84*pow(1.-clamp(-dot(V,N),0.,1.),3.); wR=sky(reflect(V,N)); alb*=1.-.35*pud; wet*=F; wR+=ri*.20*max(pud,.12); } }
#endif
 vec3 spec=reflectedLight.directSpecular*.30*(1.-uRa)+reflectedLight.indirectSpecular*.34;
 vec3 st=vec3(0.); if(uN+uD>.01){ vec2 lp=vW.xz+wn.xz*2.2; vec3 lm=texture2D(uLM,(lp-uLB.xy)*uLB.zw).rgb; float hy=max(vW.y,0.); st=lm*lm*1.05*exp(-hy*.17)*mix(1.,.86,clamp(wn.y,0.,1.))+lm*vec3(1.,.78,.55)*.13*exp(-hy*.055); // light from the lamps, shops and stalls around this spot
  st+=vec3(.95,.98,1.)*uMa*.60*(1.-smoothstep(74.,132.,distance(vW.xz,vec2(-513.,2.))))*mix(.62,1.,clamp(wn.y,0.,1.)); } // floodlights on match night
 vec3 day=alb*(amb+sc*sh)+spec*(1.-gA);
 day=mix(day,gC*mix(.80,1.06,clamp(sh*1.4,0.,1.))+reflectedLight.directSpecular*.5*(1.-uRa),gA); day+=alb*st*uD*.45*(1.-gA); day+=glow*uD*.55*step(.02,max(glow.r,glow.b));
 day=day/(1.+max(day-.92,0.)*.6); // roll the brightest whites off gently

 day=mix(day,wR,wet); // the film of water
 vec3 ngt=alb*(vec3(.180,.225,.41)*(.70+.62*sh)*ao+min(st,vec3(.80,.72,.62)))*(1.-gA)+spec*.10+glow; ngt=ngt/(1.+max(ngt-.62,0.)*.95); ngt=mix(ngt,wR+st*.5,wet);
#ifdef ROOM
 float sf=.955+.04*wn.y+.03*wn.x-.018*abs(wn.z);
 day=alb*sf; ngt=mix(alb*vec3(1.,.97,.91)*sf*.9,alb,step(4.5,kdR)*step(kdR,5.5));
#endif
#ifdef GLASS
 { vec3 V=normalize(vW-cameraPosition); float F=.10+.80*pow(1.-abs(dot(V,wn)),3.); vec3 rf=sky(reflect(V,faceforward(wn,V,wn)));
   gl_FragColor=vec4(mix(mix(alb,rf,clamp(F*1.4,0.,1.)),mix(alb*vec3(.9,.72,.44),rf,F),uN)+reflectedLight.directSpecular*.6*(1.-uN),clamp(.20+F,0.,.92)); }
#else
 gl_FragColor=vec4(mix(day,ngt,uN),uRa>.01?max(pud,wet*.8):0.); // alpha tells the last pass how mirror-like the ground is
#endif
}
`;function _n(n={}){let t=new ko({vertexColors:!0,roughness:n.rough??.78,metalness:n.metal??0,envMapIntensity:1,side:n.double?je:Fn});return t.defines=Object.assign(t.defines||{},n.defs||{}),t.onBeforeCompile=e=>{Object.assign(e.uniforms,ne),e.vertexShader=kh+e.vertexShader.replace("#include <begin_vertex>",Hh).replace("#include <color_vertex>",`#include <color_vertex>
#ifdef INST
 vColor*=mix(vec3(1.),iCol,max(aTint,0.)); if(aTint<-1.5){float q=fract(iPh*5.7); vColor*=q<.3?vec3(.20,.24,.36):q<.55?vec3(.17,.16,.20):q<.78?vec3(.45,.40,.33):vec3(.33,.38,.45);} else if(aTint<-.5) vColor*=mix(vec3(.70,.66,.64),vec3(1.12,1.1,1.08),fract(iPh*9.3));
#endif`).replace("#include <project_vertex>",`#include <project_vertex>
`+tx),e.fragmentShader=ex+e.fragmentShader.replace("#include <color_fragment>",nx).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 if(gR>=0.) roughnessFactor=gR;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 if(gM>=0.) metalnessFactor=gM;`).replace("#include <opaque_fragment>",ix)},t.customProgramCacheKey=()=>"pbr"+JSON.stringify(n.defs||{}),t}function $o(n={}){let t=new fr({depthPacking:Jc});return t.defines=Object.assign(t.defines||{},n.defs||{}),t.onBeforeCompile=e=>{Object.assign(e.uniforms,ne),e.vertexShader=kh+e.vertexShader.replace("#include <begin_vertex>",Hh)},t.customProgramCacheKey=()=>"dep"+JSON.stringify(n.defs||{}),t}var Os={blending:Yc,blendEquation:ti,blendSrc:ir,blendDst:sr,blendSrcAlpha:Zc,blendDstAlpha:Go,transparent:!0,depthWrite:!1},cg={...Os,blendDst:Go},Zo=class{constructor(t,e){this.r=t,this.samples=e;let i={minFilter:Ve,magFilter:Ve};this.rt=new fn(4,4,{...i,samples:e,stencilBuffer:!0,depthTexture:new Is(4,4,ni,void 0,void 0,void 0,void 0,void 0,void 0,_i)}),this.r2=new fn(4,4,{...i,depthBuffer:!1});let s="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",r={depthTest:!1,depthWrite:!1};this.m=new Pe({uniforms:{tC:{value:this.rt.texture},tD:{value:this.rt.depthTexture},uR:{value:new gt(1,1)},uN:ne.uN,uIn:{value:0},tB:{value:null},uBl:{value:0},tD2:{value:null},uTilt:{value:0},uPx:{value:1},uRa:ne.uRa,uIP:{value:new re},uPM:{value:new re},uUp:{value:new D},uSS:{value:0}},vertexShader:s,...r,fragmentShader:`
varying vec2 v; uniform sampler2D tC,tD,tB,tD2; uniform vec2 uR; uniform float uN,uBl,uTilt,uRa,uSS; uniform mat4 uIP,uPM; uniform vec3 uUp;
vec3 at(vec2 u,float d){ vec4 q=uIP*vec4(vec3(u,d)*2.-1.,1.); return q.xyz/q.w; }
void main(){ vec4 c=texture2D(tC,v);
 if(uSS>0.&&uRa>.05&&c.a>.10){ // puddles mirror whatever stands behind them on the screen
  vec3 P=at(v,texture2D(tD,v).x), V=normalize(P), R=normalize(reflect(V,uUp)); float t=.10-P.z*.004, t0=0., k=0.; vec2 h=v;
  for(int i=0;i<24;i++){ vec3 Q=P+R*t; vec4 q=uPM*vec4(Q,1.); vec2 u=q.xy/q.w*.5+.5; if(q.w<=0.||u.x<0.||u.x>1.||u.y>1.||u.y<0.) break; float g=at(u,texture2D(tD,u).x).z-Q.z; if(g>.015*t){ if(g<(t-t0)*2.2+.5){ float a=t0,b=t; for(int n=0;n<5;n++){ float m=(a+b)*.5; vec3 M=P+R*m; vec4 e=uPM*vec4(M,1.); vec2 w=e.xy/e.w*.5+.5; if(at(w,texture2D(tD,w).x).z>M.z){ b=m; h=w; } else a=m; } h=h==v?u:h; k=1.; } break; } t0=t; t*=1.27; } // walk along the reflected ray, then close in on the hit
  if(k>0.){ vec2 e=min(h,1.-h); k*=smoothstep(0.,.06,min(e.x,e.y)); c.rgb=mix(c.rgb,texture2D(tC,h).rgb*.86,k*min(1.,c.a*1.15+.12)); } }
 if(uTilt>0.){ float k=smoothstep(.24,.56,abs(v.y-.47))*uTilt; c.rgb=mix(c.rgb,texture2D(tD2,v).rgb,k); } // tilt shift: the top and bottom go soft, like a photo of a model
 vec3 col=c.rgb; if(uBl>0.) col+=texture2D(tB,v).rgb*uBl*mix(.18,1.,uN);
 float vg=smoothstep(1.3,.5,length((v-.5)*vec2(1.2,1.05))); col*=mix(mix(.95,.78,uN),1.,vg);
 gl_FragColor=vec4(col,dot(col,vec3(.299,.587,.114)));
}`}),this.f=new Pe({uniforms:{t:{value:this.r2.texture},uR:this.m.uniforms.uR},vertexShader:s,...r,fragmentShader:`
varying vec2 v; uniform sampler2D t; uniform vec2 uR;
void main(){ vec2 px=1./uR; vec4 c=texture2D(t,v);
 float a=texture2D(t,v+vec2(-.5,-.5)*px).a,b=texture2D(t,v+vec2(.5,-.5)*px).a,d=texture2D(t,v+vec2(-.5,.5)*px).a,e=texture2D(t,v+vec2(.5,.5)*px).a;
 float lo=min(c.a,min(min(a,b),min(d,e))),hi=max(c.a,max(max(a,b),max(d,e)));
 if(hi-lo<.035){gl_FragColor=vec4(c.rgb,1.);return;}
 vec2 g=vec2(-((a+b)-(d+e)),(a+d)-(b+e)); float q=max((a+b+d+e)*.03,.008); g=clamp(g/(min(abs(g.x),abs(g.y))+q),-6.,6.)*px;
 vec3 m=.5*(texture2D(t,v+g*(1./3.-.5)).rgb+texture2D(t,v+g*(2./3.-.5)).rgb);
 vec4 n1=texture2D(t,v-g*.5),n2=texture2D(t,v+g*.5); vec3 n=m*.5+.25*(n1.rgb+n2.rgb); float l=dot(n,vec3(.299,.587,.114));
 gl_FragColor=vec4(l<lo||l>hi?m:n,1.); }`}),this.b1=new fn(4,4,{...i,depthBuffer:!1,type:Wi}),this.b2=this.b1.clone(),this.t1=this.b1.clone(),this.bloom=!1,this.tilt=0,this.gl=1,this.ssr=!0,this.cp=new Pe({uniforms:{t:{value:this.rt.texture}},vertexShader:s,...r,fragmentShader:"varying vec2 v;uniform sampler2D t;void main(){gl_FragColor=vec4(texture2D(t,v).rgb,1.);}"}),this.bp=new Pe({uniforms:{t:{value:this.rt.texture},uN:ne.uN},vertexShader:s,...r,fragmentShader:"varying vec2 v;uniform sampler2D t;uniform float uN;void main(){vec3 c=texture2D(t,v).rgb;float l=max(c.r,max(c.g,c.b));float th=mix(.93,.55,uN);gl_FragColor=vec4(c*smoothstep(th,th+.25,l),1.);}"}),this.bb=new Pe({uniforms:{t:{value:null},d:{value:new gt}},vertexShader:s,...r,fragmentShader:"varying vec2 v;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.07;gl_FragColor=vec4(c,1.);}"}),this.s=new qi,this.q=new ue(new lr(2,2),this.m),this.q.frustumCulled=!1,this.s.add(this.q),this.c=new Ps,this.smooth=!0}aa(t){this.samples=this.rt.samples=t,this.rt.dispose()}size(t,e,i){this.rt.setSize(t,e),this.r2.setSize(t,e),this.bw=Math.max(1,t>>2),this.bh=Math.max(1,e>>2),this.b1.setSize(this.bw,this.bh),this.b2.setSize(this.bw,this.bh),this.t1.setSize(this.bw,this.bh),this.m.uniforms.uR.value.set(t,e)}render(t,e){let i=this.r;{let a=this.m.uniforms;a.uIP.value.copy(e.projectionMatrixInverse),a.uPM.value.copy(e.projectionMatrix),a.uUp.value.set(0,1,0).transformDirection(e.matrixWorldInverse),a.uSS.value=this.bloom&&this.ssr?1:0}i.setRenderTarget(this.rt),i.render(t,e);let s=this.m.uniforms,r=this.q,o=(a,c)=>{r.material=this.bb;for(let l=0;l<c;l++)this.bb.uniforms.t.value=a.texture,this.bb.uniforms.d.value.set((1+l)/this.bw,0),i.setRenderTarget(this.b2),i.render(this.s,this.c),this.bb.uniforms.t.value=this.b2.texture,this.bb.uniforms.d.value.set(0,(1+l)/this.bh),i.setRenderTarget(a),i.render(this.s,this.c)};s.uTilt.value=this.bloom?this.tilt:0,s.uBl.value=this.bloom?.8*this.gl:0,this.bloom&&(r.material=this.bp,i.setRenderTarget(this.b1),i.render(this.s,this.c),o(this.b1,3),s.tB.value=this.b1.texture,this.tilt>0&&(r.material=this.cp,i.setRenderTarget(this.t1),i.render(this.s,this.c),o(this.t1,1),s.tD2.value=this.t1.texture)),this.q.material=this.m,i.setRenderTarget(this.smooth?this.r2:null),i.render(this.s,this.c),this.smooth&&(this.q.material=this.f,i.setRenderTarget(null),i.render(this.s,this.c))}};var yr=new Set,il=[],sl=!1,Xh=0,fl=0;function Er(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length;yr.size&&yr.clear(),Xh=fl=0;let r=Yh(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a=0,c=0,l=0;if(i&&(r=lx(n,t,r,e)),n.length>80*e){a=n[0],c=n[1];let f=a,u=c;for(let h=e;h<s;h+=e){let d=n[h],b=n[h+1];d<a&&(a=d),b<c&&(c=b),d>f&&(f=d),b>u&&(u=b)}l=Math.max(f-a,u-c),l=l!==0?32767/l:0}for(Vh(r,o,a,c,l);il.length;)Vh(il.pop(),o,a,c,l);return o}function Yh(n,t,e,i,s){let r=null,o=_x(n,t,e,i);if(Xh+=s?Math.abs(o):-Math.abs(o),s===o>0)for(let a=t;a<e;a+=i)r=qh(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=qh(a/i|0,n[a],n[a+1],r);return r&&_r(r,r.next)&&(Sr(r),r=r.next),r}function ji(n,t=n){let e=t===n,i=n,s;do s=!1,i!==i.next&&(yr.size===0||!yr.has(i))&&(_r(i,i.next)||we(i.prev,i,i.next)===0)?((e||i===t)&&(t=i.prev),sl=!0,Sr(i),i=i.prev,s=!0):(e||i!==t)&&(i=i.next,s=!e);while(s||i!==t);return t}function Vh(n,t,e,i,s){s&&xx(n,e,i,s);let r=n,o=!1,a=s?sx(n):!1,c=0;for(;n.prev!==n.next;){let l=n.prev,f=n.next,u=we(l,n,f);if(u<0&&(a||(s?ox(n,e,i,s):rx(n)))){t.push(l.i,n.i,f.i),c-=u,Sr(n),n=f,r=f;continue}if(a=!1,n=f,n===r){if(sl=!1,n=ji(n),sl){r=n;continue}if(!o){n=ax(n,t),r=n,o=!0;continue}cx(n);break}}fl+=c}function sx(n){let t=n;do{if(we(t.prev,t,t.next)>=0)return!1;t=t.next}while(t!==n);return!0}function rx(n){let t=n.prev,e=n,i=n.next,s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,f=Math.min(s,r,o),u=Math.min(a,c,l),h=Math.max(s,r,o),d=Math.max(a,c,l),b=i.next;for(;b!==t;){if(b.x>=f&&b.x<=h&&b.y>=u&&b.y<=d&&!(s===b.x&&a===b.y)&&Qo(s,a,r,c,o,l,b.x,b.y)&&we(b.prev,b,b.next)>=0)return!1;b=b.next}return!0}function ox(n,t,e,i){let s=n.prev,r=n,o=n.next,a=s.x,c=r.x,l=o.x,f=s.y,u=r.y,h=o.y,d=Math.min(a,c,l),b=Math.min(f,u,h),g=Math.max(a,c,l),p=Math.max(f,u,h),m=cl(d,b,t,e,i),v=cl(g,p,t,e,i),x=n.prevZ;for(;x&&x.z>=m;){if(x.x>=d&&x.x<=g&&x.y>=b&&x.y<=p&&x!==o&&!(a===x.x&&f===x.y)&&Qo(a,f,c,u,l,h,x.x,x.y)&&we(x.prev,x,x.next)>=0)return!1;x=x.prevZ}let M=n.nextZ;for(;M&&M.z<=v;){if(M.x>=d&&M.x<=g&&M.y>=b&&M.y<=p&&M!==o&&!(a===M.x&&f===M.y)&&Qo(a,f,c,u,l,h,M.x,M.y)&&we(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ax(n,t){let e=n,i=!1;do{let s=e.prev,r=e.next.next;Jh(s,e,e.next,r,!1)&&wr(s,r)&&wr(r,s)&&(t.push(s.i,e.i,r.i),fl+=Math.abs(we(s,e,r)),Sr(e),Sr(e.next),e=n=r,i=!0),e=e.next}while(e!==n);return i?ji(e):e}function cx(n){let t=n;do{let e=t.next.next;for(;e!==t.prev;){if(t.i!==e.i&&vx(t,e)){let i=jh(t,e);t=ji(t,t.next),i=ji(i,i.next),il.push(i,t);return}e=e.next}t=t.next}while(t!==n)}var rl=!1;function lx(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Yh(n,a,c,i,!1);l===l.next&&yr.add(l),s.push(bx(l))}s.sort(fx),ux(n.length/i,t.length),$h(e,e),rl=!0;for(let r=0;r<s.length;r++)e=hx(s[r],e);return rl=!1,ji(e)}function fx(n,t){return n.x-t.x||n.y-t.y||(n.next.y-n.y)/(n.next.x-n.x)-(t.next.y-t.y)/(t.next.x-t.x)}function hx(n,t){let e=px(n,t);if(!e)return t;let i=jh(e,n),s=i.next;$h(e,s.next),ji(i.prev,i);let r=e.prev;return we(r,e,n)===0&&(r.x-e.x)*(n.x-e.x)+(r.y-e.y)*(n.y-e.y)<0?e:ji(e,e.next)}var Zh=16,Ae=new Float64Array(0),Ko=0,ol=[],al=[];function ux(n,t){let e=Math.ceil((n+2*t)/Zh)+t+2;Ae.length<e*4&&(Ae=new Float64Array(e*4)),Ko=0}function $h(n,t){let e=n;do{let i=Ko++;ol[i]=e;let s=e.x,r=e.y,o=e.x,a=e.y,c=0;do{let f=e.next;e.z=i,f.x<s&&(s=f.x),f.x>o&&(o=f.x),f.y<r&&(r=f.y),f.y>a&&(a=f.y),e=f}while(++c<Zh&&e!==t);al[i]=e;let l=i*4;Ae[l]=s,Ae[l+1]=r,Ae[l+2]=o,Ae[l+3]=a}while(e!==t)}function dx(n,t){let e=n.z*4;t.x<Ae[e]&&(Ae[e]=t.x),t.y<Ae[e+1]&&(Ae[e+1]=t.y),t.x>Ae[e+2]&&(Ae[e+2]=t.x),t.y>Ae[e+3]&&(Ae[e+3]=t.y)}function Gh(n){let t=al[n];for(;t.prev.next!==t;)t=t.next;return al[n]=t,t}function Wh(n){let t=ol[n];for(;t.prev.next!==t;)t=t.next;return ol[n]=t,t}function px(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(_r(n,e))return e;for(let h=0,d=0;h<Ko;h++,d+=4){if(s<Ae[d+1]||s>Ae[d+3]||Ae[d]>i||Ae[d+2]<=r)continue;let b=Gh(h);e=Wh(h);do{if(_r(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=i&&g>r&&(r=g,o=e.x<e.next.x?e:e.next,g===i))return o}e=e.next}while(e!==b)}if(!o)return null;let a=o.x,c=o.y,l=Math.min(s,c),f=Math.max(s,c),u=1/0;for(let h=0,d=0;h<Ko;h++,d+=4){if(Ae[d+2]<a||Ae[d]>i||Ae[d+3]<l||Ae[d+1]>f)continue;let b=Gh(h);e=Wh(h);do{if(i>=e.x&&e.x>=a&&i!==e.x&&Qo(s<c?i:r,s,a,c,s<c?r:i,s,e.x,e.y)){let g=Math.abs(s-e.y)/(i-e.x);(wr(e,n)||e.y===s&&e.next.y===s&&e.next.x>i)&&(g<u||g===u&&(e.x>o.x||e.x===o.x&&mx(o,e)))&&(o=e,u=g)}e=e.next}while(e!==b)}return o}function mx(n,t){return we(n.prev,n,t.prev)<0&&we(t.next,n,n.next)<0}var hn=[],Fs=[],Ji=new Uint32Array(0),vr=new Uint32Array(0),Mr=new Uint32Array(256);function xx(n,t,e,i){let s=n,r=0;do s.z=cl(s.x,s.y,t,e,i),hn[r++]=s,s=s.next;while(s!==n);gx(r);let o=null;for(let a=0;a<r;a++){let c=hn[a];c.prevZ=o,o&&(o.nextZ=c),o=c}o.nextZ=null,hn.fill(null,0,r),Fs.fill(null,0,r)}function gx(n){if(n<=32){for(let t=1;t<n;t++){let e=hn[t],i=e.z,s=t-1;for(;s>=0&&hn[s].z>i;)hn[s+1]=hn[s],s--;hn[s+1]=e}return}Ji.length<n&&(Ji=new Uint32Array(n),vr=new Uint32Array(n),Fs=new Array(n));for(let t=0;t<n;t++)Ji[t]=hn[t].z;Jo(n,hn,Ji,Fs,vr,0),Jo(n,Fs,vr,hn,Ji,8),Jo(n,hn,Ji,Fs,vr,16),Jo(n,Fs,vr,hn,Ji,24)}function Jo(n,t,e,i,s,r){Mr.fill(0);for(let a=0;a<n;a++)Mr[e[a]>>>r&255]++;let o=0;for(let a=0;a<256;a++){let c=Mr[a];Mr[a]=o,o+=c}for(let a=0;a<n;a++){let c=e[a],l=Mr[c>>>r&255]++;i[l]=t[a],s[l]=c}}function cl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function bx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Qo(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function vx(n,t){let e=_r(n,t)&&we(n.prev,n,n.next)>0&&we(t.prev,t,t.next)>0;return n.next.i!==t.i&&(e||wr(n,t)&&wr(t,n)&&(we(n.prev,n,t.prev)!==0||we(n,t.prev,t)!==0))&&!Mx(n,t)&&(e||yx(n,t))}function we(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function _r(n,t){return n.x===t.x&&n.y===t.y}function Jh(n,t,e,i,s=!0){let r=we(n,t,e),o=we(n,t,i),a=we(e,i,n),c=we(e,i,t);return(r>0&&o<0||r<0&&o>0)&&(a>0&&c<0||a<0&&c>0)?!0:s?!!(r===0&&jo(n,e,t)||o===0&&jo(n,i,t)||a===0&&jo(e,n,i)||c===0&&jo(e,t,i)):!1}function jo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Mx(n,t){let e=Math.min(n.x,t.x),i=Math.max(n.x,t.x),s=Math.min(n.y,t.y),r=Math.max(n.y,t.y),o=n;do{let a=o.next;if(o.x>i&&a.x>i||o.x<e&&a.x<e||o.y>r&&a.y>r||o.y<s&&a.y<s){o=a;continue}if(o.i!==n.i&&a.i!==n.i&&o.i!==t.i&&a.i!==t.i&&Jh(o,a,n,t))return!0;o=a}while(o!==n);return!1}function wr(n,t){return we(n.prev,n,n.next)<0?we(n,t,n.next)>=0&&we(n,n.prev,t)>=0:we(n,t,n.prev)<0||we(n,n.next,t)<0}function yx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do{let o=e.next;e.y>r!=o.y>r&&s<(o.x-e.x)*(r-e.y)/(o.y-e.y)+e.x&&(i=!i),e=o}while(e!==n);return i}function jh(n,t){let e=ll(n.i,n.x,n.y),i=ll(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function qh(n,t,e,i){let s=ll(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Sr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ),rl&&dx(n.prev,n.next)}function ll(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function _x(n,t,e,i){let s=n[t+1],r=0;for(let o=t,a=e-i;o<e;o+=i)r+=(n[a]-n[o])*(n[o+1]-s+(n[a+1]-s)),a=o;return r}var ta=new Gt,hl={},We=n=>Array.isArray(n)?n:hl[n]?hl[n]:(ta.set(n),hl[n]=[ta.r,ta.g,ta.b]),ul=1,kn=()=>(ul=(ul*.61803398875+.137)%1,.04+ul*.92),tt=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[],this.w=[],this.ct=[],this.x=[],this.t=[],this.sw=[],this.ctr=[9999,0],this.tint=0,this.swing=0,this.M=null,this.bev=0,this.fine=[]}at(t,e){return this.ctr=[t,e],this}xf(t=0,e=0,i=0,s=0){return this.M=[t,e,i,Math.cos(s),Math.sin(s)],this}v(t,e,i,s,r,o,a,c,l){let f=this.M;if(f){let u=t*f[3]+i*f[4],h=-t*f[4]+i*f[3];t=u+f[0],e+=f[1],i=h+f[2];let d=s*f[3]+o*f[4],b=-s*f[4]+o*f[3];s=d,o=b}return this.p.push(t,e,i),this.n.push(s,r,o),this.c.push(a[0],a[1],a[2]),this.i.push(c),this.ct.push(this.ctr[0],this.ctr[1]),this.t.push(this.tint),this.sw.push(this.swing),l?this.w.push(l[0],l[1],l[2],l[3]):this.w.push(0,0,0,0),this.p.length/3-1}quad(t,e,i,s,r,o={}){let a=e[0]-t[0],c=e[1]-t[1],l=e[2]-t[2],f=s[0]-t[0],u=s[1]-t[1],h=s[2]-t[2],d=c*h-l*u,b=l*f-a*h,g=a*u-c*f,p=Math.hypot(d,b,g)||1;d/=p,b/=p,g/=p,o.n&&([d,b,g]=o.n),r=We(r);let m=o.id??kn(),v=o.w||[],x=this.v(...t,d,b,g,r,m,v[0]),M=this.v(...e,d,b,g,r,m,v[1]),S=this.v(...i,d,b,g,r,m,v[2]),w=this.v(...s,d,b,g,r,m,v[3]);return this.x.push(x,M,S,x,S,w),this}tri(t,e,i,s,r={}){let o=e[0]-t[0],a=e[1]-t[1],c=e[2]-t[2],l=i[0]-t[0],f=i[1]-t[1],u=i[2]-t[2],h=a*u-c*f,d=c*l-o*u,b=o*f-a*l,g=Math.hypot(h,d,b)||1;s=We(s);let p=r.id??kn(),m=[h/g,d/g,b/g];return this.x.push(this.v(...t,...m,s,p),this.v(...e,...m,s,p),this.v(...i,...m,s,p)),this}box(t,e,i,s,r,o,a,c={}){let l=c.r||0,f=Math.cos(l),u=Math.sin(l),h=s/2,d=o/2,b=e,g=e+r,p=h*(c.tx??1),m=d*(c.tz??1),v=c.sh||0,x=(L,y,E)=>[t+L*f+E*u,y,i-L*u+E*f],M=c.top||a,S=c.win||0,w=Math.round(c.seed??Math.random()*90);if(this.bev&&!S&&c.topId===void 0&&!c.bot){let L=Math.min(this.bev,Math.min(s,r,o)*.24);if(L>.012){let y=[x(-h,b,d),x(h,b,d),x(h,b,-d),x(-h,b,-d),x(-p+v,g,m),x(p+v,g,m),x(p+v,g,-m),x(-p+v,g,-m)],E=[[0,1,5,4,a],[1,2,6,5,c.front||a],[2,3,7,6,a],[3,0,4,7,c.back||a],[4,5,6,7,M]],N=kn(),k={},q=[],P=(U,O,z)=>{let H=Math.hypot(O[0]-U[0],O[1]-U[1],O[2]-U[2])||1,$=Math.min(z,H*.4)/H;return[(O[0]-U[0])*$,(O[1]-U[1])*$,(O[2]-U[2])*$]};E.forEach((U,O)=>{let[z,H,,$]=U.slice(0,4).map(ht=>y[ht]),Q=[H[0]-z[0],H[1]-z[1],H[2]-z[2]],j=[$[0]-z[0],$[1]-z[1],$[2]-z[2]],X=[Q[1]*j[2]-Q[2]*j[1],Q[2]*j[0]-Q[0]*j[2],Q[0]*j[1]-Q[1]*j[0]],K=Math.hypot(...X)||1;X=X.map(ht=>ht/K),q.push(X);let ft=We(U[4]),vt=[0,1,2,3].map(ht=>{let Pt=y[U[ht]],Dt=y[U[(ht+1)%4]],Lt=y[U[(ht+3)%4]],Wt=O<4&&ht<2,V=Wt?ht===0?P(Pt,Dt,L):[0,0,0]:P(Pt,Dt,L),Re=Wt?ht===1?P(Pt,Lt,L):[0,0,0]:P(Pt,Lt,L),It=[Pt[0]+V[0]+Re[0],Pt[1]+V[1]+Re[1],Pt[2]+V[2]+Re[2]];return k[O+"_"+U[ht]]=this.v(...It,...X,ft,N)});this.x.push(vt[0],vt[1],vt[2],vt[0],vt[2],vt[3])});let I=(U,O,z,H)=>{let $=k[U+"_"+H],Q=k[U+"_"+z],j=k[O+"_"+z],X=k[O+"_"+H];this.x.push($,Q,j,$,j,X)};I(0,1,1,5),I(1,2,2,6),I(2,3,3,7),I(3,0,0,4),I(0,4,5,4),I(1,4,6,5),I(2,4,7,6),I(3,4,4,7);for(let[U,O,z]of[[4,3,0],[5,0,1],[6,1,2],[7,2,3]])this.x.push(k[O+"_"+U],k[z+"_"+U],k["4_"+U]);return this}}let _=L=>S?[[0,0,w,S],[L,0,w,S],[L,r,w,S],[0,r,w,S]]:null;return this.quad(x(-h,b,d),x(h,b,d),x(p+v,g,m),x(-p+v,g,m),a,{w:_(s)}),this.quad(x(h,b,-d),x(-h,b,-d),x(-p+v,g,-m),x(p+v,g,-m),a,{w:_(s)}),this.quad(x(h,b,d),x(h,b,-d),x(p+v,g,-m),x(p+v,g,m),c.front||a,{w:_(o)}),this.quad(x(-h,b,-d),x(-h,b,d),x(-p+v,g,m),x(-p+v,g,-m),c.back||a,{w:_(o)}),this.quad(x(-p+v,g,m),x(p+v,g,m),x(p+v,g,-m),x(-p+v,g,-m),M,c.topId!==void 0?{id:c.topId}:{}),c.bot&&this.quad(x(-h,b,-d),x(h,b,-d),x(h,b,d),x(-h,b,d),a),this}bevel(t,e,i,s,r={}){let o=0,a=t.length;for(let M=0;M<a;M++){let[S,w]=t[(M+a-1)%a],[_,L]=t[M];o+=S*L-_*w}o>0&&(t=t.slice().reverse());let c=r.b||.35,l=[];for(let M=0;M<a;M++){let S=t[(M+a-1)%a],w=t[M],_=t[(M+1)%a],L=Math.hypot(w[0]-S[0],w[1]-S[1]),y=Math.hypot(_[0]-w[0],_[1]-w[1]);if(L<.05||y<.05)continue;let E=Math.min(c,L*.3),N=Math.min(c,y*.3),k=((w[0]-S[0])*(_[1]-w[1])-(w[1]-S[1])*(_[0]-w[0]))/(L*y);if(Math.abs(k)<.17){l.push(w);continue}l.push([w[0]-(w[0]-S[0])/L*E,w[1]-(w[1]-S[1])/L*E],[w[0]+(_[0]-w[0])/y*N,w[1]+(_[1]-w[1])/y*N])}let f=l.length;if(f<3)return this.prism(t,e,i,s,r);let u=(M,S)=>h(M,M.map((w,_)=>{let L=M[(_+f-1)%f],y=M[(_+1)%f],E=w[0]-L[0],N=w[1]-L[1],k=y[0]-w[0],q=y[1]-w[1],P=Math.hypot(E,N)||1,I=Math.hypot(k,q)||1;E/=P,N/=P,k/=I,q/=I;let U=N+q,O=-(E+k),z=Math.hypot(U,O)||1,H=Math.max(.35,(N*U-E*O)/z);return[w[0]+U/z*S/H,w[1]+O/z*S/H]})),h=(M,S)=>{for(let w=0;w<f;w++){let _=(w+1)%f;(M[_][0]-M[w][0])*(S[_][0]-S[w][0])+(M[_][1]-M[w][1])*(S[_][1]-S[w][1])<=0&&(S[w]=S[_]=[(S[w][0]+S[_][0])/2,(S[w][1]+S[_][1])/2])}return S},d=u(l,c),b=r.win||0,g=r.cw??.1,p=2.9+g*2.6,m=Math.round(r.seed??Math.random()*90)+g,v=i-c,x=0;for(let M=0;M<f;M++){let[S,w]=l[M],[_,L]=l[(M+1)%f],y=Math.hypot(_-S,L-w);if(y<.02)continue;let E=typeof s=="function"?s(M):s,N=y>1.6?b:0,k=Math.max(1,Math.round(y/p)),q=x*p,P=(x+k)*p;N&&r.out&&r.out.push({x:S,z:w,tx:(_-S)/y,tz:(L-w)/y,l:y,nc:k,cell:x}),this.quad([S,e,w],[_,e,L],[_,v,L],[S,v,w],E,{w:N?[[q,e,m,N],[P,e,m,N],[P,v,m,N],[q,v,m,N]]:null}),N&&(x+=k);let I=d[M],U=d[(M+1)%f];this.quad([S,v,w],[_,v,L],[U[0],i,U[1]],[I[0],i,I[1]],r.top||E,{})}if(r.top!==null&&this.flat(d,i,r.top||s,r.topW),r.par){let M=this.x.length,S=r.par,w=u(l,c+.24);for(let _=0;_<f;_++){let L=(_+1)%f,y=d[_],E=d[L],N=w[_],k=w[L];this.quad([y[0],i,y[1]],[E[0],i,E[1]],[E[0],i+S,E[1]],[y[0],i+S,y[1]],r.top||s),this.quad([k[0],i,k[1]],[N[0],i,N[1]],[N[0],i+S,N[1]],[k[0],i+S,k[1]],r.top||s),this.quad([y[0],i+S,y[1]],[E[0],i+S,E[1]],[k[0],i+S,k[1]],[N[0],i+S,N[1]],r.cap||"#ffffff")}this.fine.push([M,this.x.length])}return this}prism(t,e,i,s,r={}){let o=0,a=t.length;for(let u=0;u<a;u++){let[h,d]=t[(u+a-1)%a],[b,g]=t[u];o+=h*g-b*d}o>0&&(t=t.slice().reverse());let c=r.win||0,l=Math.round(r.seed??Math.random()*90),f=0;for(let u=0;u<a;u++){let[h,d]=t[u],[b,g]=t[(u+1)%a],p=Math.hypot(b-h,g-d);if(p<.05)continue;let m=typeof s=="function"?s(u):s;this.quad([h,e,d],[b,e,g],[b,i,g],[h,i,d],m,{w:c?[[f,e,l,c],[f+p,e,l,c],[f+p,i,l,c],[f,i,l,c]]:null}),f+=Math.ceil(p/3)*3}return r.top!==null&&this.flat(t,i,r.top||s,r.topW),this}court(t,e,i,s,r={}){let o=zs(t),a=t.map(([h,d])=>[o[0]+(h-o[0])*e,o[1]+(d-o[1])*e]),c=t.length,l=0;for(let h=0;h<c;h++){let[d,b]=t[(h+c-1)%c],[g,p]=t[h];l+=d*p-g*b}this.prism(t,0,i,s,{...r,top:null});let f=kn(),u=kn();this.flat(a,.3,"#b9d29a");for(let h=0;h<c;h++){let d=(h+1)%c,b=t[h],g=t[d],p=a[h],m=a[d],v=Math.hypot(m[0]-p[0],m[1]-p[1]),x=[[b[0],i,b[1]],[g[0],i,g[1]],[m[0],i,m[1]],[p[0],i,p[1]]],M=[[m[0],0,m[1]],[p[0],0,p[1]],[p[0],i,p[1]],[m[0],i,m[1]]],S=[[0,0,44,1],[v,0,44,1],[v,i,44,1],[0,i,44,1]];l>0?(this.quad(x[1],x[0],x[3],x[2],r.top,{id:f}),this.quad(M[1],M[0],M[3],M[2],s,{w:S,id:u})):(this.quad(...x,r.top,{id:f}),this.quad(...M,s,{w:S,id:u}))}return this}flat(t,e,i,s,r){let o=t.flat(),a=Er(o);i=We(i),r=r??kn();let c=this.p.length/3;for(let[l,f]of t)this.v(l,typeof e=="function"?e(l,f):e,f,0,1,0,i,r,s);for(let l=0;l<a.length;l+=3){let[f,u,h]=[a[l],a[l+1],a[l+2]],[d,b]=t[f],[g,p]=t[u],[m,v]=t[h];(g-d)*(v-b)-(p-b)*(m-d)<0?this.x.push(c+f,c+u,c+h):this.x.push(c+f,c+h,c+u)}return this}cyl(t,e,i,s,r,o,a,c,l={}){c=We(c);let f=kn(),u=l.axis,h=(g,p,m)=>{let v=Math.cos(g)*p,x=Math.sin(g)*p;return u==="z"?[t+v,e+x,i+m]:u==="x"?[t+m,e+v,i+x]:[t+v,e+m,i+x]},d=g=>{let p=Math.cos(g),m=Math.sin(g);return u==="z"?[p,m,0]:u==="x"?[0,p,m]:[p,0,m]},b=this.p.length/3;for(let g=0;g<=a;g++){let p=g/a*Math.PI*2;this.v(...h(p,s,0),...d(p),c,f),this.v(...h(p,r,o),...d(p),c,f)}for(let g=0;g<a;g++){let p=b+g*2;u?this.x.push(p,p+2,p+1,p+1,p+2,p+3):this.x.push(p,p+1,p+2,p+1,p+3,p+2)}if(l.cap!==!1){let g=We(l.capCol||c),p=kn();for(let[m,v,x]of u?[[0,s,-1],[o,r,1]]:[[o,r,1]]){if(v<.01)continue;let M=u==="z"?[0,0,x]:u==="x"?[x,0,0]:[0,1,0],S=this.v(...h(0,0,m),...M,g,p);for(let w=0;w<=a;w++)this.v(...h(w/a*Math.PI*2,v,m),...M,g,p);for(let w=1;w<=a;w++)(u==="z"||u==="x"?x>0:!1)?this.x.push(S,S+w,S+w+1):this.x.push(S,S+w+1,S+w)}}return this}blob(t,e,i,s,r,o,a,c=1,l=1){a=We(a);let f=new Fo(1,l),u=f.attributes.position,h=kn(),d=this.p.length/3;for(let b=0;b<u.count;b++){let g=u.getX(b),p=u.getY(b),m=u.getZ(b),v=c===0?1:1+.13*Math.sin(g*5+c)*Math.cos(m*4+c*2)+.08*Math.sin(p*7+c);this.v(t+g*s*v,e+p*r*v,i+m*o*v,g,p,m,a,h),this.x.push(d+b)}return this}ribbon(t,e,i,s,r,o){let a=un(t,e/2,o),c=un(t,-e/2,o);r=r??kn();for(let l=0;l<t.length-1;l++)this.quad([a[l][0],i,a[l][1]],[c[l][0],i,c[l][1]],[c[l+1][0],i,c[l+1][1]],[a[l+1][0],i,a[l+1][1]],s,{n:[0,1,0],id:r});return this}disc(t,e,i,s,r,o,a){let c=[];for(let l=0;l<r;l++)c.push([t+Math.cos(l/r*6.2832)*s,i+Math.sin(l/r*6.2832)*s]);return this.flat(c,e,o,null,a)}build(t){let e=new Ge,i=(s,r,o,a=Float32Array)=>e.setAttribute(s,new ve(new a(r),o));return i("position",this.p,3),i("normal",this.n,3),i("color",this.c,3),i("aId",this.i,1),t?(i("aTint",this.t,1),i("aSw",this.sw,1)):(i("aW",this.w,4),i("aC",this.ct,2)),e.setIndex(this.p.length/3>65535?new ve(new Uint32Array(this.x),1):new ve(new Uint16Array(this.x),1)),e}};function un(n,t,e){let i=n.length,s=[];for(let r=0;r<i;r++){let o=n[r?r-1:e?i-2:0],a=n[r],c=n[r<i-1?r+1:e?1:i-1],l=a[0]-o[0],f=a[1]-o[1],u=c[0]-a[0],h=c[1]-a[1],d=Math.hypot(l,f),b=Math.hypot(u,h);d<1e-6?(l=u/b,f=h/b):(l/=d,f/=d),b<1e-6?(u=l,h=f):(u/=b,h/=b);let g=l+u,p=f+h,m=Math.hypot(g,p)||1;g/=m,p/=m;let v=Math.min(1.8,1/Math.max(.3,g*l+p*f));s.push([a[0]+p*t*v,a[1]-g*t*v])}return s}var dl=n=>{let t=[],e=0,i=0;for(let s=0;s<n.length;s+=2)e+=n[s],i+=n[s+1],t.push([e/2,i/2]);return t},zs=n=>{let t=0,e=0,i=0;for(let s=0;s<n.length;s++){let[r,o]=n[(s+n.length-1)%n.length],[a,c]=n[s],l=r*c-a*o;t+=l,e+=(r+a)*l,i+=(o+c)*l}return Math.abs(t)<1e-6?n[0]:[e/(3*t),i/(3*t),Math.abs(t/2)]},dn=n=>()=>(n=Math.imul(n^n>>>15,1|n),n^=n+Math.imul(n^n>>>7,61|n),((n^n>>>14)>>>0)/4294967296);var pl=.1,Kh=()=>(pl=(pl*.618+.137)%1,.04+pl*.92);function Se(n,t,e,i,s={}){let r=We(i),o=Kh(),a=n.p.length/3;t.forEach((c,l)=>{let[f,u,h,d=0,b=0]=c,g=t[Math.max(0,l-1)],p=t[Math.min(t.length-1,l+1)],m=p[0]-g[0]||.001,v=(p[1]+p[2]-(g[1]+g[2]))/2;for(let x=0;x<=e;x++){let M=x/e*6.28319,S=Math.cos(M),w=Math.sin(M),_=S/Math.max(u,.01)*Math.max(u,h),L=w/Math.max(h,.01)*Math.max(u,h),y=Math.hypot(_,L)||1;_/=y,L/=y;let E=-v/m,N=Math.hypot(1,E);n.v((s.x||0)+d+S*u,(s.y||0)+f,(s.z||0)+b+w*h,_/N,E/N,L/N,r,o)}});for(let c=0;c<t.length-1;c++)for(let l=0;l<e;l++){let f=a+c*(e+1)+l,u=f+e+1;n.x.push(f,u,f+1,f+1,u,u+1)}return n}function lt(n,t,e,i,s,r,o,a){let c=We(o),l=Kh(),f=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],u=Math.hypot(...f)||1;f[0]/=u,f[1]/=u,f[2]/=u;let h=Math.abs(f[1])>.9?[1,0,0]:[0,1,0],d=[f[1]*h[2]-f[2]*h[1],f[2]*h[0]-f[0]*h[2],f[0]*h[1]-f[1]*h[0]],b=Math.hypot(...d);d=d.map(m=>m/b);let g=[f[1]*d[2]-f[2]*d[1],f[2]*d[0]-f[0]*d[2],f[0]*d[1]-f[1]*d[0]],p=n.p.length/3;for(let m=0;m<=r;m++){let v=m/r*6.28319,x=Math.cos(v),M=Math.sin(v),S=[d[0]*x+g[0]*M,d[1]*x+g[1]*M,d[2]*x+g[2]*M];n.v(t[0]+S[0]*i,t[1]+S[1]*i,t[2]+S[2]*i,...S,c,l),n.v(e[0]+S[0]*s,e[1]+S[1]*s,e[2]+S[2]*s,...S,c,l)}for(let m=0;m<r;m++){let v=p+m*2;n.x.push(v,v+2,v+1,v+1,v+2,v+3)}if(a){let m=n.v(e[0],e[1],e[2],...f,c,l),v=n.p.length/3;for(let x=0;x<=r;x++){let M=x/r*6.28319,S=Math.cos(M),w=Math.sin(M);n.v(e[0]+(d[0]*S+g[0]*w)*s,e[1]+(d[1]*S+g[1]*w)*s,e[2]+(d[2]*S+g[2]*w)*s,...f,c,l)}for(let x=0;x<r;x++)n.x.push(m,v+x,v+x+1)}return n}var Ki="#1f1a22",xl="#d29c74";function In(n,t,e,i,s={}){let r=n.tint,o=s.s||1,a=(u,h,d=10)=>Se(n,u.map(b=>[b[0]*o,b[1]*o,b[2]*o,(b[3]||0)*o,0]),d,h,{x:t,y:e,z:i}),c=(u,h,d,b,g,p,m)=>{let v=n.bev;n.bev=0,n.box(t+u*o,e+h*o,i+d*o,b*o,g*o,p*o,m),n.bev=v},l=s.skin?0:-1,f=s.skin||xl;if(n.tint=l,a([[-.08,.058,.058,-.01],[.02,.06,.06,0]],f,8),a([[0,.045,.05,.035],[.03,.088,.078,.02],[.085,.115,.1,.008],[.15,.125,.108,0],[.21,.115,.1,-.004],[.262,.072,.066,-.008],[.283,.012,.012,-.01]],f),c(.122,.088,0,.035,.045,.03,f),s.cover!=="hijab")for(let u of[1,-1])c(-.005,.092,u*.108,.045,.06,.022,f);n.tint=0;for(let u of[1,-1])c(.112,.128,u*.044,.016,.03,.026,"#ffffff"),c(.1175,.13,u*.043,.014,.026,.016,"#1b1620"),c(.113,.168,u*.044,.016,.01,.042,Ki);if(c(.112,.05,0,.014,.011,.046,"#8c3f3a"),s.tash&&c(.119,.066,0,.016,.014,.062,Ki),s.glass){for(let u of[1,-1])c(.127,.12,u*.046,.006,.006,.052,"#1b1620"),c(.127,.158,u*.046,.006,.006,.052,"#1b1620"),c(.127,.12,u*.071,.006,.044,.005,"#1b1620");c(.128,.144,0,.006,.007,.03,"#1b1620")}if(s.cover==="hijab"){n.tint=s.coverTint??1;let u=s.coverCol||"#f2ecef";a([[-.1,.15,.185,-.02],[-.04,.115,.125,-.02],[.03,.118,.118,-.03],[.12,.142,.132,-.034],[.2,.138,.126,-.03],[.27,.092,.084,-.03],[.302,.012,.012,-.03]],u,12),n.tint=s.coverTint??1,c(.055,.222,0,.1,.035,.15,u)}else s.cover==="cap"?(n.tint=1,a([[.17,.132,.116,-.005],[.24,.118,.105,-.01],[.292,.05,.045,-.01],[.3,.01,.01,-.01]],"#ffffff"),c(.15,.172,0,.13,.018,.16,"#ffffff")):s.cover==="helmet"?(n.tint=s.coverTint??1,a([[0,.15,.14,-.03],[.1,.168,.15,-.02],[.2,.16,.145,-.02],[.29,.1,.09,-.02],[.32,.012,.012,-.02]],"#ffffff",12),n.tint=0,c(.145,.06,0,.03,.12,.2,"#2b3440")):(a([[.15,.127,.112,-.016],[.2,.13,.115,-.014],[.262,.096,.088,-.012],[.302,.014,.014,-.012]],Ki),a([[.05,.06,.098,-.062],[.12,.072,.112,-.06],[.19,.08,.113,-.05],[.21,.02,.03,-.05]],Ki),s.side!==!1&&c(.085,.19,.02,.06,.05,.15,Ki),s.long&&a([[-.24,.035,.055,-.13],[-.2,.055,.085,-.125],[-.05,.065,.105,-.105],[.08,.07,.11,-.075],[.16,.05,.09,-.06]],Ki,9),s.bun&&a([[.09,.01,.01,-.16],[.12,.055,.06,-.16],[.17,.058,.062,-.16],[.21,.01,.01,-.16]],Ki,8));n.tint=r}var Qi=(n,t={})=>{let e=t.top||.84;for(let i of[1,-1]){n.swing=.6*i,n.tint=t.pt??-2,lt(n,[0,e,i*.085],[.012,e*.53,i*.09],.092,.074,7,t.pant||"#ffffff"),lt(n,[.012,e*.54,i*.09],[-.01,.07,i*.09],.075,t.wide||.062,7,t.pant||"#ffffff"),n.tint=0;let s=n.bev;n.bev=.03,n.box(.045,0,i*.09,.25,.085,.1,t.shoe||"#2a2430"),n.bev=s}n.swing=0},ts=(n,t={})=>{let e=t.y||1.36,i=t.w||.205,s=t.s||1;for(let r of[1,-1]){n.swing=-1.6*r;let o=[0,e-.27*s,r*(i+.05)],a=[.075,e-.49*s,r*(i+.035)];n.tint=t.sleeve??1,n.blob(0,e-.012,r*(i-.012),.072*s,.066*s,.066*s,t.col||"#ffffff",0,0),lt(n,[0,e-.01,r*(i-.005)],o,.062*s,.052*s,7,t.col||"#ffffff"),t.full&&lt(n,o,[o[0]+(a[0]-o[0])*.85,o[1]+(a[1]-o[1])*.85,a[2]],.054*s,.046*s,7,t.col||"#ffffff"),n.tint=-1,t.full||lt(n,o,a,.044*s,.034*s,6,xl),n.blob(a[0]+.01,a[1]-.025,a[2],.042*s,.052*s,.034*s,xl,0,0)}n.swing=0},ml=(n,t,e,i,s,r)=>{n.tint=r;let o=n.bev;n.bev=.05,n.box(t-.1,e,i,.17,.4,.3,s),n.box(t-.19,e+.04,i,.07,.2,.22,s),n.bev=o,n.tint=0;for(let a of[1,-1])lt(n,[t+.16,e+.33,i+a*.11],[t+.12,e+.04,i+a*.13],.02,.02,5,"#2b2733")},ea={person(n){Qi(n),n.tint=-2,Se(n,[[.76,.115,.165],[.88,.125,.172]],10,"#ffffff"),n.tint=0,Se(n,[[.872,.13,.177],[.905,.13,.177]],10,"#1f1a22"),n.tint=1,Se(n,[[.895,.128,.176],[1.05,.13,.18],[1.25,.138,.206],[1.35,.122,.205],[1.41,.085,.13],[1.435,.062,.07]],12,"#ffffff"),ts(n),n.tint=0;for(let t=0;t<4;t++)n.box(.134-t*.001,1+t*.085,0,.012,.016,.016,"#f7f3ea");In(n,0,1.49,0,{tash:1})},boy(n){Qi(n),n.tint=-2,Se(n,[[.76,.115,.165],[.88,.125,.172]],10,"#ffffff"),n.tint=0,Se(n,[[.872,.13,.177],[.905,.13,.177]],10,"#1f1a22"),n.tint=1,Se(n,[[.88,.13,.18],[1.05,.13,.18],[1.25,.136,.202],[1.35,.12,.2],[1.41,.085,.13],[1.435,.062,.07]],12,"#ffffff"),ts(n),n.tint=0,n.box(.09,1.02,0,.012,.34,.02,"#2f5fb0"),n.box(.142,.97,0,.012,.1,.075,"#f7f7f2"),ml(n,-.15,.94,0,"#33405f",0),In(n,0,1.49,0,{glass:1})},sir(n){Qi(n,{pt:0,pant:"#39404f",shoe:"#33241c"}),n.tint=0,Se(n,[[.76,.115,.165],[.88,.125,.172]],10,"#39404f"),Se(n,[[.872,.13,.177],[.905,.13,.177]],10,"#2a1c14"),n.tint=1,Se(n,[[.895,.13,.178],[1.05,.136,.184],[1.25,.14,.208],[1.35,.122,.205],[1.41,.085,.13],[1.435,.062,.07]],12,"#ffffff"),ts(n,{full:1}),n.tint=0,n.box(.142,.96,0,.014,.4,.055,"#7d2742"),n.box(.08,.5,.25,.36,.27,.09,"#6b4329"),n.box(.08,.77,.25,.12,.035,.03,"#3a251a"),In(n,0,1.49,0,{glass:1,tash:1})},panjabi(n){Qi(n,{pt:0,pant:"#efe9dc",wide:.075,shoe:"#6b4a33"}),n.tint=1,n.swing=.25,Se(n,[[.5,.165,.215],[.62,.155,.205],[.74,.145,.196]],11,"#ffffff"),n.swing=0,Se(n,[[.74,.145,.196],[.95,.136,.188],[1.24,.14,.208],[1.35,.122,.205],[1.41,.085,.13],[1.455,.062,.068]],12,"#ffffff"),ts(n,{full:1}),n.tint=0,n.box(.138,1.1,0,.012,.28,.035,"#f2d489"),In(n,0,1.49,0,{glass:1})},woman(n){Qi(n,{top:.6,pt:0,pant:"#efe4d6",wide:.055,shoe:"#a3533f"}),n.tint=1,n.swing=.28,Se(n,[[.4,.195,.25],[.42,.2,.255],[.6,.175,.228],[.74,.155,.2]],12,"#ffffff"),n.swing=0,Se(n,[[.74,.155,.2],[.96,.115,.148],[1.1,.125,.158],[1.22,.138,.172],[1.33,.11,.172],[1.39,.06,.09]],12,"#ffffff"),ts(n,{y:1.31,w:.175,full:1,s:.92}),In(n,0,1.44,0,{cover:"hijab",coverCol:"#f7dfe4"}),n.tint=1,Se(n,[[1.1,.02,.07,.12],[1.2,.045,.15,.11],[1.33,.1,.178,.045],[1.41,.125,.13,.012],[1.45,.125,.115,0]],10,"#f7dfe4"),n.tint=0,n.box(-.02,.72,-.26,.2,.2,.07,"#7a3f2c")},girl(n){Qi(n,{top:.72,pt:-2}),n.tint=1,n.swing=.22,Se(n,[[.58,.17,.215],[.74,.148,.19]],11,"#ffffff"),n.swing=0,Se(n,[[.74,.148,.19],[.96,.112,.145],[1.1,.124,.156],[1.22,.136,.17],[1.33,.11,.17],[1.39,.06,.085]],12,"#ffffff"),ts(n,{y:1.31,w:.172,s:.92}),n.tint=0,lt(n,[.09,1.36,.07],[.155,.84,.1],.034,.042,6,"#fff2cf"),lt(n,[.09,1.36,-.07],[.15,.98,-.09],.034,.042,6,"#fff2cf"),ml(n,-.14,.92,0,"#4a5f8f",0),In(n,0,1.44,0,{long:1})},student(n){Qi(n,{top:.66,pt:0,pant:"#2f3b5c"}),n.tint=0,Se(n,[[.6,.1,.14],[.7,.108,.148]],10,"#2f3b5c"),Se(n,[[.7,.112,.152],[.9,.112,.154],[1.04,.11,.168],[1.1,.08,.11],[1.125,.05,.058]],11,"#ffffff"),ts(n,{y:1.05,w:.165,sleeve:0,s:.82}),n.tint=0,n.box(.112,.82,0,.014,.24,.04,"#b2333a"),ml(n,-.13,.68,0,"#ffffff",1),In(n,0,1.17,0,{s:.96})}};function Qe(n,t,e,i,s,r={}){let o=n.tint,a=(f,u,h)=>[t+f,e+u,i+h],c=r.pant||"#46506b";n.tint=0;let l=r.lady;for(let f of[1,-1]){let u=a(r.knee??.36,r.kneeY??.07,f*.1);lt(n,a(0,.07,f*.09),u,.088,.072,7,l?s:c);let h=a((r.knee??.36)+(r.foot??.04),-(r.drop??.38)+(f>0?0:r.step||0),f*.1);lt(n,u,h,.07,.05,7,l?"#efe4d6":c),n.box(h[0]+.04,h[1]-.06,h[2],.2,.07,.09,r.shoe||"#2a2430")}n.tint=r.tint?1:0,Se(n,[[0,.14,.185],[.18,.13,.18],[.38,.135,.2,(r.lean||0)*.6],[.48,.115,.19,r.lean||0],[.54,.06,.075,r.lean||0]],11,s,{x:t,y:e,z:i});for(let f of[1,-1]){let u=a(r.lean||0,.49,f*.19),h=r.hand?[r.hand[0],r.hand[1],i+f*(r.hand[2]??.22)]:a(.3,.16,f*.1),d=[(u[0]+h[0])/2-.03,Math.min(u[1],(u[1]+h[1])/2)-.07,(u[2]+h[2])/2+f*.05];n.tint=r.tint?1:0,lt(n,u,d,.058,.05,7,s),n.tint=0,lt(n,d,h,.043,.034,6,r.skin||"#9a6643"),n.blob(...h,.042,.042,.042,r.skin||"#9a6643",0,0)}In(n,t+(r.lean||0)*1.15,e+.6,i,{skin:r.skin||"#9a6643",cover:r.cover||(l?"hijab":0),coverTint:r.coverTint??0,coverCol:r.coverCol||"#f3d9df",tash:r.tash,long:r.long}),n.tint=o}var Ai=[[-1480,-1090],[-650,-1090],[-600,-1500],[-110,-1500],[40,-570],[500,-570],[500,500],[410,500],[641,1080],[219,1080],[20,500],[-640,500],[-1250,860],[-1400,1090],[-1690,1110],[-1740,940],[-1600,480],[-1480,90]],na=[-1740,-1500,641,1110],Qh=Ai.length,tu=(n,t,e)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++)n[s][1]>e!=n[r][1]>e&&t<(n[r][0]-n[s][0])*(e-n[s][1])/(n[r][1]-n[s][1])+n[s][0]&&(i=!i);return i},wx=(n,t)=>{let e=1e9,i=n,s=t;for(let r=0;r<Qh;r++){let[o,a]=Ai[r],[c,l]=Ai[(r+1)%Qh],f=c-o,u=l-a,h=Math.max(0,Math.min(1,((n-o)*f+(t-a)*u)/(f*f+u*u))),d=o+f*h,b=a+u*h,g=(n-d)**2+(t-b)**2;g<e&&(e=g,i=d,s=b)}return[Math.sqrt(e),i,s]},Sx=(n,t)=>{let e=wx(n,t)[0];return tu(Ai,n,t)?e:-e},ia=(n,t,e=0)=>n>na[0]&&n<na[2]&&t>na[1]&&t<na[3]&&(n>-600&&n<460&&t>-530&&t<460?!0:e?Sx(n,t)>e:tu(Ai,n,t));function eu(){let t=new Uint8Array(262144),e=77,i=()=>((e=Math.imul(e^e>>>15,2246822519)+2654435769|0)>>>0)/4294967296,s=(c,l)=>{let f=Float32Array.from({length:c*l},i),u=h=>h*h*(3-2*h);return(h,d)=>{let b=h/256*c,g=d/256*l,p=Math.floor(b),m=Math.floor(g),v=u(b-p),x=u(g-m),M=(S,w)=>f[S%c+w%l*c];return(M(p,m)*(1-v)+M(p+1,m)*v)*(1-x)+(M(p,m+1)*(1-v)+M(p+1,m+1)*v)*x}},r=c=>{let l=c.map(([u,h,d])=>[s(u,h),d]),f=c.reduce((u,h)=>u+h[2],0);return(u,h)=>l.reduce((d,[b,g])=>d+b(u,h)*g,0)/f};[r([[4,4,1],[8,8,.55],[16,16,.3],[32,32,.16]]),r([[9,9,1],[19,19,.6],[41,41,.35]]),r([[32,32,1],[64,64,.7],[128,128,.5]]),r([[36,2,1],[80,3,.7],[15,3,.7]])].forEach((c,l)=>{let f=new Float32Array(65536),u=9,h=-9;for(let d=0;d<256*256;d++){let b=f[d]=c(d%256,d/256|0);u=Math.min(u,b),h=Math.max(h,b)}for(let d=0;d<256*256;d++)t[d*4+l]=(f[d]-u)/(h-u)*255});let a=new Co(t,256,256);return a.wrapS=a.wrapT=rr,a.magFilter=Ve,a.minFilter=Gi,a.generateMipmaps=!0,a.needsUpdate=!0,a}var ra={day:new D(-350,620,415).normalize(),dusk:new D(-700,330,300).normalize()},Ex=()=>{let n=new tt,t=8,e=(i,s,r)=>[Math.cos(i/t*6.2832)*s,r,Math.sin(i/t*6.2832)*s];n.tint=1;for(let i=0;i<t;i++){let s=i%2?"#ffffff":"#e9e6e2",r=e(i,.56,0),o=e(i+1,.56,0),a=e(i,.34,.17),c=e(i+1,.34,.17),l=[0,.25,0];n.quad(o,r,a,c,s),n.tri(c,a,l,s),n.quad(r,o,c,a,"#b9b4b4"),n.tri(a,c,l,"#b9b4b4")}return n.tint=0,lt(n,[0,-.52,0],[0,.33,0],.014,.014,4,"#3a3842"),n.build(1)},Tx=()=>{let n=new tt,t=[[-.04,1.8],[0,1.4],[.06,1.02],[.1,.7],[.06,.52]];n.tint=1;for(let e=0;e<t.length-1;e++){let[i,s]=t[e],[r,o]=t[e+1];n.quad([r,o,.55],[r,o,-.55],[i,s,-.55],[i,s,.55],e%2?"#f4f8fb":"#ffffff"),n.quad([r,o,-.55],[r,o,.55],[i,s,.55],[i,s,-.55],"#cfd8e0")}return n.build(1)},sa=class{constructor(t,e,i,s,r){this.sim=e,this.place=r,this.lite=i,this.rain=this.rainT=this.dusk=this.duskT=0;let o=new Ge;o.setAttribute("position",new _e([-1,-1,0,3,-1,0,-1,3,0],3));let a={value:new re},c={value:new re},l=new Pe({depthWrite:!1,uniforms:{iP:a,cW:c,uNs:ne.uNs,uT:ne.uT,uN:ne.uN,uD:ne.uD,uRa:ne.uRa,uSd:ne.uSd,uHQ:ne.uHQ,uF:this.flat={value:1}},vertexShader:"uniform mat4 iP;varying vec3 r;void main(){vec4 q=iP*vec4(position.xy,1.,1.);r=q.xyz/q.w;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`
varying vec3 r; uniform mat4 cW; uniform sampler2D uNs; uniform float uT,uN,uD,uRa,uHQ,uF; uniform vec3 uSd;
float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.545);}
void main(){ // the plain paper desk the model stands on. The real sky only shows when you are down in the streets or in the air
 vec3 desk=mix(mix(mix(vec3(.953,.925,.863),vec3(.965,.800,.655),uD),vec3(.835,.830,.800),uRa),vec3(.050,.063,.140),uN); if(uF>.5){ gl_FragColor=vec4(desk,0.); return; }
 vec3 d=normalize(mat3(cW)*r), C=cW[3].xyz; float h=d.y, a=abs(h);
 vec3 top=mix(vec3(.25,.53,.86),vec3(.30,.33,.60),uD), mid=mix(vec3(.55,.77,.93),vec3(.86,.56,.55),uD), hor=mix(vec3(.88,.93,.93),vec3(1.,.77,.50),uD);
 float s=max(dot(d,uSd),0.); hor=mix(hor,vec3(1.,.66,.30),uD*pow(s,3.)*.8);
 vec3 c=mix(mix(hor,mid,smoothstep(0.,.24,a)),top,smoothstep(.16,.85,h));
 vec3 below=mix(mix(vec3(.47,.71,.90),vec3(.55,.42,.58),uD),mid,.25);
 vec3 lt=mix(vec3(1.,1.,.99),vec3(1.,.82,.66),uD), sh=mix(vec3(.74,.84,.93),vec3(.72,.48,.55),uD);
 if(h<0.) c=mix(hor,desk,smoothstep(0.,.05,a));
 // stars and the sun, before the clouds cover them
 vec3 nt=mix(vec3(.13,.15,.30),vec3(.030,.042,.105),smoothstep(-.05,.6,h)); if(uN>.01&&h>0.){ vec2 q=vec2(atan(d.z,d.x)*60.,h*70.); vec2 i=floor(q); float k=hh(i); nt+=vec3(.9,.92,1.)*step(.982,k)*smoothstep(.16,.0,length(fract(q)-.5))*(.35+.65*fract(k*57.))*smoothstep(.03,.2,h); }
 c+=vec3(1.,.90,.70)*(smoothstep(.9994-.0012*uD,.9998-.0012*uD,s)*1.2+pow(s,60.)*mix(.10,.42,uD))*(1.-uRa);
 // clouds: a high layer overhead, and a white sea far below the model
 float H=h>0.?520.:-560.-C.y, t=H/(abs(h)<1e-3?1e-3:h); vec2 p=(h>0.?C.xz*.4+d.xz*t:C.xz+d.xz*t)/(h>0.?4600.:5200.); p+=vec2(uT*.0011,uT*.0005);
 float n=texture2D(uNs,p).r*.62+texture2D(uNs,p*2.7+.31).r*.26+texture2D(uNs,p*7.3-uT*.0009).g*.12;
 vec2 o=normalize(uSd.xz)*.022; float n2=texture2D(uNs,p+o).r*.62+texture2D(uNs,p*2.7+.31+o*2.7).r*.26+texture2D(uNs,p*7.3-uT*.0009).g*.12;
 float lo=mix(h>0.?.52:.46,.10,uRa), cv=smoothstep(lo,lo+mix(.10,.45,uRa),n)*smoothstep(.015,.16,h); float lit=clamp(.62+(n-n2)*3.4,0.,1.);
 vec3 cl=mix(sh,lt,smoothstep(.30,.72,lit)); cl=mix(cl,hor,(1.-smoothstep(.03,.30,a))*.75);
 c=mix(c,cl,cv*.96);
 vec3 gr=mix(vec3(.74,.78,.80),vec3(.50,.55,.61),smoothstep(0.,.7,a)); gr=mix(gr,gr*vec3(1.06,.92,.88),uD); gr*=mix(.93,1.05,smoothstep(.2,.8,n)); c=mix(c,h<0.?desk:gr,uRa);
 // a moon with a soft ring
 { vec3 M=normalize(vec3(.62,.46,-.55)); float m=dot(d,M); nt+=vec3(.95,.94,.86)*(smoothstep(.99935,.99955,m)*.95+pow(max(m,0.),220.)*.16+pow(max(m,0.),18.)*.05)*(1.-uRa); }
 if(h<0.) nt=mix(nt,desk,smoothstep(0.,.05,a)); nt=mix(nt,nt+vec3(.075,.08,.125)*smoothstep(.45,.75,n),smoothstep(.02,.2,h)); nt=mix(nt,vec3(.10,.115,.17)*mix(.8,1.2,n),uRa*.8);
 gl_FragColor=vec4(mix(c,nt,uN),0.); }`}),f=this.sky=new ue(o,l);f.frustumCulled=!1,f.renderOrder=900,l.transparent=!1,f.onBeforeRender=(v,x,M)=>{a.value.copy(M.projectionMatrixInverse),c.value.copy(M.matrixWorld)},t.add(f);{let v=new pr(Ai.map(([S,w])=>new gt(S,-w))),x=new zo(v);x.rotateX(-Math.PI/2);let M=this.under=new ue(x,new Pe({side:je,uniforms:{uN:ne.uN,uD:ne.uD,uRa:ne.uRa},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uN,uD,uRa;void main(){gl_FragColor=vec4(mix(mix(mix(vec3(.842,.800,.728),vec3(.84,.655,.545),uD),vec3(.775,.770,.742),uRa),vec3(.032,.040,.098),uN),0.);}"}));M.position.set(26,-28,-30),M.renderOrder=-21,M.frustumCulled=!1,t.add(M)}let u=i?1500:2800,h=new Float32Array(u*8),d=new Float32Array(u*2);for(let v=0;v<u;v++){let x=[Math.random(),Math.random(),Math.random(),.75+Math.random()*.5];h.set(x,v*8),h.set(x,v*8+4),d[v*2+1]=1}let b=new Ge;b.setAttribute("position",new ve(new Float32Array(u*6),3)),b.setAttribute("q",new ve(h,4)),b.setAttribute("e",new ve(d,1)),this.ru={uT:ne.uT,uC:{value:new D},uB:{value:new D(40,30,40)},uL:{value:1},uA:{value:0},uN:ne.uN},this.drops=new ur(b,new Pe({...Os,uniforms:this.ru,vertexShader:"attribute vec4 q;attribute float e;uniform float uT,uL;uniform vec3 uC,uB;varying float v;void main(){float sp=uB.y*.9*q.w;vec3 w=vec3(.10,-1.,.05);vec3 f=q.xyz+w*sp*uT/uB; vec3 o=(uC-uB*.5)/uB; vec3 p=(o+fract(f-o))*uB; p-=w*uL*e*q.w; v=(1.-e)*smoothstep(.0,.6,p.y); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"uniform float uA,uN;varying float v;void main(){gl_FragColor=vec4(mix(vec3(.93,.96,1.),vec3(.62,.70,.90),uN),v*uA);}"}),0),this.drops.frustumCulled=!1,this.drops.renderOrder=20,this.drops.visible=!1,t.add(this.drops);let g=["#23222b","#23222b","#c4362f","#2f6fae","#23222b","#e6a23c","#4f9a6b","#8a5fb0","#d8607e"],p=new Gt,m=(v,x)=>{for(let M=0;M<v.instanceMatrix.count;M++)p.set(x[M%x.length]),v.geometry.attributes.iCol.setXYZ(M,p.r,p.g,p.b);return v};this.um=m(s(Ex(),e.P.length,t,{defs:{CLIPR:1},dyn:1}),g),this.ricks=e.V.filter(v=>v.k==="rick"),this.pm=m(s(Tx(),this.ricks.length,t,{defs:{CLIPR:1},dyn:1}),["#5f93cf","#6fa4d8","#f0cf52","#5f93cf","#58b08c"]),this.um.visible=this.pm.visible=!1}set(t){t.rain!==void 0&&(this.rainT=t.rain?1:0),t.dusk!==void 0&&(this.duskT=t.dusk?1:0),t.now&&(this.rain=this.rainT,this.dusk=this.duskT)}step(t,e,i,s,r){this.flat.value=r.desk?1:0,this.under.visible=!!r.desk;let o=(h,d,b)=>Math.abs(d-h)<.004?d:h+(d-h)*(1-Math.exp(-t*b));this.rain=o(this.rain,this.rainT,1.1),this.dusk=o(this.dusk,this.duskT,2.6),ne.uRa.value=this.rain,ne.uD.value=this.dusk*(1-ne.uN.value);let a=this.rain>.02&&!r.dry;if(this.drops.visible=a,a){let h=r.eye,d=h?26:Math.max(46,Math.min(900,s*.95)),b=this.ru;b.uB.value.set(d,h?15:d*.7,d),h?b.uC.value.set(e.position.x+r.fx*d*.42,7.4,e.position.z+r.fz*d*.42):b.uC.value.set(i.x,d*.35,i.z),b.uL.value=h?.62:d*.022,b.uA.value=this.rain*(h?.42:.5)}let c=this.sim,l=this.rain>.12&&s<420;if(this.um.visible=this.pm.visible=l,!l)return;let f=Math.min(1,this.rain*1.6),u=0;for(let h of c.P){if(h.y||h.id%5===4){this.place(this.um,u++,0,-99,0,0,.001);continue}let d=h.scale,b=h.x+(h.ox||0),g=h.z+(h.oz||0),p=Math.cos(h.h),m=Math.sin(h.h);this.place(this.um,u++,b+p*.1*d,.16+(h.oy||0)+(h.k==="student"?1.62:1.95)*d+Math.sin(ne.uT.value*3+h.id)*.02,g-m*.1*d,h.h,Math.max(.01,d*.92*f*(h.fade??1)))}this.um.instanceMatrix.needsUpdate=!0,u=0;for(let h of this.ricks)this.place(this.pm,u++,h.x,.16,h.z,h.h,h.scale*c.size(h)*f);this.pm.instanceMatrix.needsUpdate=!0}};var oa=class{constructor(){this.far=0,this.on=!1,this.c=null,this.t=0,this.next={horn:30,bell:14,crow:4}}start(){if(!this.c){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,i=this.out=e.createGain(),s=e.createDynamicsCompressor();i.gain.value=0,s.threshold.value=-20,s.ratio.value=5,i.connect(s),s.connect(e.destination);let r=e.sampleRate*4,o=this.brown=e.createBuffer(2,r,e.sampleRate);for(let g=0;g<2;g++){let p=o.getChannelData(g),m=0;for(let x=0;x<r;x++)m=(m+.02*(Math.random()*2-1))/1.02,p[x]=m*3.4;let v=4e3;for(let x=0;x<v;x++){let M=x/v;p[x]=p[x]*M+p[r-v+x]*(1-M)}}let a=this.white=e.createBuffer(1,e.sampleRate,e.sampleRate),c=a.getChannelData(0);for(let g=0;g<c.length;g++)c[g]=Math.random()*2-1;let l=e.createBuffer(2,e.sampleRate*3.4,e.sampleRate);for(let g=0;g<2;g++){let p=l.getChannelData(g);for(let m=0;m<p.length;m++)p[m]=(Math.random()*2-1)*Math.pow(1-m/p.length,2.6)*(m<900?m/900:1)}let f=this.rv=e.createConvolver();f.buffer=l;let u=e.createGain();u.gain.value=.55,f.connect(u),this.bus=e.createGain(),this.mute=e.createBiquadFilter(),this.mute.type="lowpass",this.mute.frequency.value=9e3,this.bus.connect(this.mute),this.mute.connect(i),u.connect(this.mute);let h=(g,p,m,v,x,M=this.bus)=>{let S=e.createBufferSource();S.buffer=g,S.loop=!0;let w=e.createBiquadFilter();w.type=p,w.frequency.value=m,w.Q.value=v;let _=e.createGain();return _.gain.value=x,S.connect(w),w.connect(_),_.connect(M),S.start(0,Math.random()*3),{a:w,v:_}};this.low=h(o,"lowpass",170,.3,.16),this.mid=h(o,"lowpass",420,.2,.03),this.people=h(o,"bandpass",620,.5,.015),this.wind=h(a,"bandpass",520,.5,.004),this.rail=h(o,"bandpass",300,.5,0,i),this.whine=e.createOscillator(),this.whine.type="sine",this.whine.frequency.value=120,this.wg=e.createGain(),this.wg.gain.value=0,this.whine.connect(this.wg),this.wg.connect(i),this.whine.start(),this.music(),this.fans=h(a,"bandpass",760,.45,0,i),this.roar=h(o,"bandpass",520,.4,0,i),this.wet=h(a,"bandpass",2600,.35,0,i),this.drip=h(o,"bandpass",480,.6,0,i),this.rot=h(o,"lowpass",520,.7,0,i);let d=e.createOscillator();d.type="sawtooth",d.frequency.value=13;let b=this.rl=e.createGain();b.gain.value=0,d.connect(b),b.connect(this.rot.v.gain),d.start(),this.jet=h(o,"bandpass",640,.4,0,i)}this.c.resume(),this.on=!0,this.fade(.5,2.2)}music(){let t=this.c,e=this.mus=t.createGain();e.gain.value=1e-4,e.connect(this.out);let i=this.mlp=t.createBiquadFilter();i.type="lowpass",i.frequency.value=1250,i.Q.value=.2,i.connect(e);let s=t.createGain();s.gain.value=.5,i.connect(s),s.connect(this.rv),this.chord=-1,this.nextC=0,this.nextP=3,this.nextF=17}pad(t,e,i,s){let r=this.c;for(let[o,a]of[[1,1],[1.0035,.8],[.5,.45]]){let c=r.createOscillator(),l=r.createGain();c.type=o===.5?"sine":"triangle",c.frequency.value=t*o,l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(s*a,e+i*.38),l.gain.setValueAtTime(s*a,e+i*.58),l.gain.linearRampToValueAtTime(1e-4,e+i),c.connect(l),l.connect(this.mlp),c.start(e),c.stop(e+i+.1)}}pluck(t,e,i=0){let s=this.c,r=s.currentTime,o=s.createStereoPanner?s.createStereoPanner():s.createGain();o.pan&&(o.pan.value=i);for(let[a,c,l]of[[1,1,2.6],[2,.28,1.4],[3.99,.07,.5]]){let f=s.createOscillator(),u=s.createGain();f.type="sine",f.frequency.value=t*a,u.gain.setValueAtTime(0,r),u.gain.linearRampToValueAtTime(e*c,r+.012),u.gain.exponentialRampToValueAtTime(2e-4,r+l),f.connect(u),u.connect(o),f.start(r),f.stop(r+l+.05)}o.connect(this.mus),o.connect(this.rv)}flute(){let t=this.c,e=[587.33,659.26,739.99,880,987.77],i=[[2,3,4,3],[3,2,1,0],[0,1,2,1,0],[4,3,2,3]][Math.random()*4|0],s=t.currentTime+.05,r=t.createOscillator(),o=t.createOscillator(),a=t.createGain(),c=t.createGain(),l=t.createOscillator(),f=t.createGain(),u=t.createStereoPanner?t.createStereoPanner():t.createGain();r.type="sine",o.type="triangle",c.gain.value=.1,l.frequency.value=4.6,f.gain.value=3.2,l.connect(f),f.connect(r.frequency),f.connect(o.frequency),u.pan&&(u.pan.value=Math.random()*.8-.4),a.gain.setValueAtTime(0,s);let h=s;i.forEach((d,b)=>{let g=.75+Math.random()*.7,p=e[d]*.5;for(let m of[r,o])b?m.frequency.linearRampToValueAtTime(p,s+.11):m.frequency.setValueAtTime(p,s);a.gain.linearRampToValueAtTime(.03,s+.22),a.gain.linearRampToValueAtTime(.017,s+g);for(let m of[r,o])m.frequency.setValueAtTime(p,s+g);s+=g}),a.gain.linearRampToValueAtTime(0,s+1),r.connect(a),o.connect(c),c.connect(a),a.connect(u),u.connect(this.mus),u.connect(this.rv);for(let d of[r,o,l])d.start(h),d.stop(s+1.1)}play(t,e){let i=this.c,s=i.currentTime,r=73.42,o=[[r*2,r*3,r*5,r*7.5],[r*1.6818,r*2.5198,r*4,r*6],[r*1.3348,r*2.6697,r*4,r*5.0397],[r*1.4983,r*2.9966,r*4.4898,r*6]];if(s>=this.nextC){this.chord=(this.chord+1)%4;let a=13;o[this.chord].forEach((c,l)=>this.pad(c,s+l*.25,a,[.04,.026,.017,.009][l])),this.nextC=s+a*.62}if((this.nextP-=t)<0){let a=[293.66,329.63,369.99,440,493.88,587.33],c=Math.random()*6|0;this.pluck(a[c]*(Math.random()<.25?2:1),.02+Math.random()*.012,Math.random()*1.2-.6),Math.random()<.35&&setTimeout(()=>this.on&&this.pluck(a[(c+2)%6],.016,Math.random()-.5),420),this.nextP=(1.7+Math.random()*3.6)*(1+e*.5)}(this.nextF-=t)<0&&(this.flute(),this.nextF=24+Math.random()*26)}bird(){let t=Math.random()*1.6-.8,e=2100+Math.random()*900,i=2+(Math.random()*3|0);for(let s=0;s<i;s++)this.tone([e*(1+s*.06)],{type:"sine",g:.0055,d:.13+Math.random()*.08,a:.03,r:.07,to:s%2?1.18:.84,at:s*.19,pan:t,lp:6e3})}cheer(t){if(!this.on)return;let e=this.c.currentTime,i=Math.max(.3,this.far);for(let[s,r]of[[this.fans.v.gain,.26],[this.roar.v.gain,.95]])s.cancelScheduledValues(e),s.setValueAtTime(Math.max(1e-4,s.value),e),s.linearRampToValueAtTime(r*t*i,e+.35),s.linearRampToValueAtTime(r*t*.7*i,e+1.6),s.linearRampToValueAtTime(.02*i,e+4.6);this.hush=4.8;for(let s=0;s<5;s++)this.tone([330+Math.random()*240],{type:"triangle",g:.01*t*i,d:.7+Math.random()*.5,a:.15,r:.3,to:1.12,at:Math.random()*.8,lp:1300})}knock(){this.on&&(this.noise({f:1900,to:500,g:.1*this.far,d:.06}),this.tone([620,940],{type:"triangle",g:.03*this.far,d:.09,a:.002,r:.08,pan:0,dry:1,lp:2600}))}coin(){this.on&&[1318,1760,2093].forEach((t,e)=>this.tone([t,t*2.02],{type:"sine",g:.034,d:.32,a:.003,r:.28,at:e*.07,pan:0,dry:1,lp:8e3}))}whirr(t){this.on&&(this.tone([t?150:420,t?301:842],{type:"triangle",g:.05,d:t?1.1:.7,a:.08,r:.3,to:t?3:.36,pan:0,dry:1,lp:1800}),t&&[784,1175].forEach((e,i)=>this.tone([e],{type:"sine",g:.03,d:.16,a:.01,r:.1,at:.05+i*.12,pan:0,dry:1,lp:5e3})))}meow(t){if(!this.on)return;let e=.95+Math.random()*.16;if(this.tone([560*e,1122*e,1690*e],{type:"sawtooth",g:.042,d:.2,a:.05,r:.05,to:1.52,pan:0,dry:1,lp:2300}),this.tone([850*e,1702*e,2550*e],{type:"sawtooth",g:.046,d:.44,a:.03,r:.26,to:.6,at:.17,pan:0,dry:1,lp:1900}),t)for(let i=0;i<26;i++)this.tone([58,87],{type:"triangle",g:.05,d:.045,a:.012,r:.02,at:.7+i*.05,pan:0,dry:1,lp:420})}click(){this.noise({type:"highpass",f:2600,to:1800,g:.1,d:.05})}stop(){this.on=!1,this.fade(0,.4),setTimeout(()=>{!this.on&&this.c&&this.c.suspend()},600)}fade(t,e){if(!this.c)return;let i=this.out.gain,s=this.c.currentTime;i.cancelScheduledValues(s),i.setValueAtTime(i.value,s),i.linearRampToValueAtTime(t,s+e)}tone(t,e){let i=this.c,s=i.currentTime+(e.at||0),r=i.createGain(),o=i.createStereoPanner?i.createStereoPanner():null,a=i.createBiquadFilter();a.type="lowpass",a.frequency.value=e.lp||2400,r.gain.setValueAtTime(0,s),r.gain.linearRampToValueAtTime(e.g,s+(e.a||.015)),r.gain.setValueAtTime(e.g,s+e.d-(e.r||.05)),r.gain.exponentialRampToValueAtTime(4e-4,s+e.d);for(let c of t){let l=i.createOscillator();l.type=e.type||"square",l.frequency.setValueAtTime(c,s),e.to&&l.frequency.linearRampToValueAtTime(c*e.to,s+e.d);let f=i.createGain();f.gain.value=1/t.length,l.connect(f),f.connect(a),l.start(s),l.stop(s+e.d+.05)}a.connect(r),o?(o.pan.value=e.pan??Math.random()*1.5-.75,r.connect(o),o.connect(e.dry?this.out:this.bus),o.connect(this.rv)):(r.connect(this.bus),r.connect(this.rv))}horn(t){let e=Math.random(),i=.012+t*.022,s=Math.random()*1.6-.8,r=1+(Math.random()-.5)*.08;if(e<.38)for(let o=0,a=1+(Math.random()*3|0);o<a;o++)this.tone([402*r,508*r],{g:i,d:.13+Math.random()*.12,at:o*.24,pan:s,lp:1900,type:"sawtooth"});else if(e<.7)for(let o=0,a=2+(Math.random()*2|0);o<a;o++)this.tone([620*r],{g:i*.8,d:.1,at:o*.17,pan:s,lp:1700});else if(e<.9)this.tone([233*r,294*r],{g:i*1.25,d:.55+Math.random()*.5,pan:s,lp:1100,type:"sawtooth",a:.04,r:.12});else for(let o=0;o<4;o++)this.tone([[470,590][o%2]*r],{g:i*.7,d:.2,at:o*.2,pan:s,lp:1500})}bell(t){let e=Math.random()*1.6-.8,i=.008+t*.02,s=2300+Math.random()*500;for(let r=0;r<4+(Math.random()*4|0);r++)this.tone([s,s*2.76],{type:"sine",g:i*(1-r*.08),d:.34,a:.002,r:.32,at:r*.085,pan:e,lp:9e3})}crow(){let t=Math.random()*1.8-.9,e=1+(Math.random()*3|0);for(let i=0;i<e;i++)this.tone([690,731,1385],{type:"sawtooth",g:.012,d:.26,a:.03,r:.12,to:.8,at:i*.42,pan:t,lp:2100})}cricket(){let t=Math.random()*1.8-.9;for(let e=0;e<5;e++)this.tone([4350+Math.random()*120],{type:"sine",g:.0045,d:.045,a:.008,r:.025,at:e*.062,pan:t,lp:9e3})}chime(){this.on&&[659,523,587,392].forEach((t,e)=>this.tone([t,t*2.01],{type:"sine",g:.05,d:.9,a:.006,r:.8,at:e*.32,pan:0,dry:1,lp:5e3}))}noise(t){if(!this.on)return;let e=this.c,i=e.currentTime,s=e.createBufferSource(),r=e.createBiquadFilter(),o=e.createGain();s.buffer=this.white,r.type=t.type||"lowpass",r.frequency.setValueAtTime(t.f,i),r.frequency.exponentialRampToValueAtTime(t.to||t.f,i+t.d),o.gain.setValueAtTime(t.g,i),o.gain.exponentialRampToValueAtTime(4e-4,i+t.d),s.connect(r),r.connect(o),o.connect(this.out),s.loop=!0,s.start(i,Math.random()*.5),s.stop(i+t.d+.05)}bark(t,e=1){if(!this.on)return;let i=(t?1.9:1)*(.9+Math.random()*.25),s=Math.random()*1.2-.6;for(let r=0;r<2+(Math.random()*1.6|0);r++)this.tone([330*i,495*i,742*i],{type:"sawtooth",g:.075*e,d:.13,a:.008,r:.07,to:.55,at:r*.23,pan:s,lp:1700})}yip(){this.on&&[620,930].forEach((t,e)=>this.tone([t,t*1.5],{type:"triangle",g:.09,d:.14,a:.006,r:.08,to:1.5,at:e*.13,pan:0,dry:1,lp:4200}))}fanfare(){this.on&&[523,659,784,1047,784,1047].forEach((t,e)=>this.tone([t,t*1.5,t*2.01],{type:"sawtooth",g:.055,d:e>4?.7:.16,a:.01,r:e>4?.5:.05,at:.15+e*.13,pan:0,dry:1,lp:2800}))}beep(t){if(!this.on)return;let e=t==="bus"||t==="truck",i=e?[233,294]:t==="moto"?[520,655]:t==="cng"||t==="auto"?[470,590]:[402,508];this.tone(i,{type:"sawtooth",g:.07,d:e?.6:.28,pan:0,dry:1,lp:e?1300:2e3,a:.02})}siren(){if(this.on)for(let t=0;t<4;t++)this.tone([[760,570][t%2]],{g:.035,d:.3,at:t*.3,pan:0,dry:1,lp:1800})}thud(t){this.noise({f:420,to:70,g:Math.min(.5,.12+t*.04),d:.22})}crash(t){let e=Math.min(.55,.16+t*.05);this.noise({f:900,to:90,g:e,d:.26}),this.noise({type:"bandpass",f:2300,to:1500,g:e*.35,d:.16}),this.on&&this.tone([310,467,743],{type:"triangle",g:e*.12,d:.22,a:.002,r:.2,pan:0,dry:1,lp:3600})}shot(t){t==="sky"?this.on&&this.tone([880],{type:"triangle",g:.03,d:.09,to:.4,pan:0,dry:1,lp:3e3}):t==="water"?this.noise({f:900,to:260,g:.1,d:.2}):this.noise({type:"highpass",f:2600,to:5200,g:.025,d:.3})}pop(){this.noise({f:5200,to:700,g:.3,d:.1}),this.on&&this.tone([1046,1568],{type:"sine",g:.05,d:.3,a:.004,r:.26,at:.05,pan:0,dry:1,lp:6e3})}update(t,e){if(!this.on||!this.c)return;let i=this.c.currentTime,s=(c,l,f=.35)=>c.setTargetAtTime(l,i,f),r=e.near,o=e.night;s(this.mute.frequency,e.inside==="car"?520:e.inside==="hall"?1800:9e3);let a=e.inside==="car"?.55:1;s(this.low.v.gain,(.045+r*.06)*a),s(this.mid.v.gain,(.012+r*.035)*(1-o*.4)*a),s(this.people.v.gain,(r*.022+(e.inside==="hall"?.1:0))*(1-o*.4)),s(this.wind.v.gain,.003+.003*Math.sin(i*.21)),s(this.mus.gain,1.9*(e.rain?.85:1)*(e.match?.35:1)*(e.drive?.7:1),1.5),this.play(t,o),this.far=e.match||0,(this.hush=(this.hush||0)-t)<0&&(s(this.fans.v.gain,.045*this.far,.8),s(this.roar.v.gain,.24*this.far,.8)),s(this.rail.v.gain,Math.min(.3,e.rail*.26)),s(this.wg.gain,e.inside==="car"?.003+e.v*6e-4:e.rail*.002),s(this.whine.frequency,90+e.v*11,.15),s(this.rail.a.frequency,260+e.v*34),s(this.wet.v.gain,e.rain*(e.inside?.012:.034)),s(this.drip.v.gain,e.rain*.22),e.rain>.6&&(this.thu=(this.thu??9)-t)<0&&(this.thu=16+Math.random()*26,this.noise({f:210,to:48,g:.16,d:3.4})),s(this.rot.v.gain,e.heli*.22),s(this.rl.gain,e.heli*.2),s(this.jet.v.gain,e.jet*.26);for(let c in this.next)this.next[c]-=t;this.next.horn<0&&(this.tone([233,294],{type:"triangle",g:.006+r*.004,d:.5,a:.08,r:.3,lp:620}),this.next.horn=38+Math.random()*60),this.next.bell<0&&(this.bell(r*.3),this.next.bell=16+Math.random()*26+o*20),this.next.crow<0&&(o>.5?this.cricket():this.bird(),this.next.crow=o>.5?1.6+Math.random()*2.6:5+Math.random()*9)}};var de="#ffffff",Ri="#9fc3d2",ae="#26232c",ce="#cfd3d8",pn="#d8362f",si="#fff4cf";function gl(n,t,e,i,s=.06){let r=0,o=t.length;for(let b=0;b<o;b++){let[g,p]=t[b],[m,v]=t[(b+1)%o];r+=g*v-m*p}let a=r>0?t:t.slice().reverse(),c=typeof e=="function"?e:()=>e,l=We(i),f=Math.random()*.9+.05,u=a.map((b,g)=>{let p=a[(g+1)%o],m=Math.hypot(p[0]-b[0],p[1]-b[1])||1;return[(p[1]-b[1])/m,-(p[0]-b[0])/m]}),h=a.map((b,g)=>{let p=u[(g+o-1)%o],m=u[g],v=p[0]+m[0],x=p[1]+m[1],M=Math.hypot(v,x)||1,S=s/Math.max(.45,(v*m[0]+x*m[1])/M);return[b[0]-v/M*S,b[1]-x/M*S]}),d=Er(h.flat());for(let b of[1,-1]){let g=n.p.length/3;for(let[p,m]of h){let x=(c(m+.02)-c(m-.02))/.04,M=Math.hypot(1,x);n.v(p,m,b*c(m),0,-x/M,b/M,l,f)}for(let p=0;p<d.length;p+=3)b>0?n.x.push(g+d[p],g+d[p+1],g+d[p+2]):n.x.push(g+d[p],g+d[p+2],g+d[p+1])}for(let b=0;b<o;b++){let g=(b+1)%o,[p,m]=u[b],v=a[b],x=a[g],M=h[b],S=h[g],w=c(v[1])-s,_=c(x[1])-s,L=(y,E,N)=>n.v(y[0],y[1],E,N[0],N[1],N[2],l,f);{let y=[L(v,w,[p,m,0]),L(v,-w,[p,m,0]),L(x,-_,[p,m,0]),L(x,_,[p,m,0])];n.x.push(y[0],y[1],y[2],y[0],y[2],y[3])}for(let y of[1,-1]){let E=[L(v,y*w,[p,m,0]),L(x,y*_,[p,m,0]),L(S,y*c(S[1]),[0,0,y]),L(M,y*c(M[1]),[0,0,y])];y>0?n.x.push(E[0],E[1],E[2],E[0],E[2],E[3]):n.x.push(E[0],E[2],E[1],E[0],E[3],E[2])}}return n}var Tr=(n,t)=>{let e=n.bev;n.bev=0,t(),n.bev=e};function wn(n,t,e,i,s=.2,r={}){let o=n.tint,a=Math.sign(e)||1,c=r.n||14;n.tint=0,n.cyl(t,i,e-s/2,i,i,s,c,"#24222a",{axis:"z",capCol:"#24222a"});for(let l of r.both?[1,-1]:[a]){let f=e+l*s/2;if(n.cyl(t,i,l>0?f:f-.012,i*.66,i*.66,.012,c,ce,{axis:"z",capCol:ce}),n.cyl(t,i,l>0?f:f-.02,i*.52,i*.52,.02,c,"#8d9198",{axis:"z",capCol:"#5c6068"}),r.sp!==0)for(let u=0;u<5;u++){let h=u/5*6.2832+.3;lt(n,[t,i,f+l*.022],[t+Math.cos(h)*i*.58,i+Math.sin(h)*i*.58,f+l*.016],i*.1,i*.08,4,ce)}n.cyl(t,i,l>0?f:f-.032,i*.15,i*.15,.032,8,ce,{axis:"z"})}n.tint=o}function Ml(n,t,e,i){let s=Math.sign(e);n.tint=0,n.cyl(t,i,s>0?e-.02:e,i*1.24,i*1.24,.02,16,"#201d26",{axis:"z"})}function bl(n,t,e,i,s=12,r=ce){let a=(c,l,f)=>[t+Math.cos(c)*l,i+Math.sin(c)*l,e+f];n.tint=0;for(let c=0;c<20;c++){let l=c/20*6.2832,f=(c+1)/20*6.2832,u=i*.9;for(let h of[1,-1]){let d=[a(l,u,h*.022),a(f,u,h*.022),a(f,i,h*.022),a(l,i,h*.022)];h>0?n.quad(d[1],d[0],d[3],d[2],ae,{id:.3}):n.quad(d[0],d[1],d[2],d[3],ae,{id:.3})}n.quad(a(l,i,.022),a(l,i,-.022),a(f,i,-.022),a(f,i,.022),ae,{id:.3}),n.quad(a(f,u,.022),a(f,u,-.022),a(l,u,-.022),a(l,u,.022),ce,{id:.31})}for(let c=0;c<s;c++){let l=c/s*6.2832;lt(n,[t,i,e+(c%2?.03:-.03)],[t+Math.cos(l)*i*.91,i+Math.sin(l)*i*.91,e],.008,.008,3,r)}n.cyl(t,i,e-.06,.045,.045,.12,8,ce,{axis:"z"})}var Ax=(n,t,e,i,s,r,o,a)=>{for(let c of[1,-1])n.box(t,e,c*i,s,r,o,a)};function zt(n,t,e,i=3,s){let r=We(e),o=Math.random()*.9+.05,a=4*(i+1),c=[],l=[],f=[];for(let[d,b,g,p,m]of t){let v=Math.max(.002,Math.min(m,p*.98,(g-b)*.49));for(let[x,M,S]of[[g-v,p-v,0],[b+v,p-v,1],[b+v,v-p,2],[g-v,v-p,3]])for(let w=0;w<=i;w++){let _=(S+w/i)*1.5708,L=x+Math.cos(_)*v,y=M+Math.sin(_)*v;c.push([L,s?s(L,d):d,y]),l.push([0,0,0])}}for(let d=0;d<t.length-1;d++)for(let b=0;b<a;b++){let g=d*a+b,p=d*a+(b+1)%a;f.push([g,g+a,p],[p,g+a,p+a])}let u=(t.length-1)*a;for(let d=1;d<a-1;d++)f.push([0,d,d+1],[u,u+d+1,u+d]);for(let[d,b,g]of f){let p=c[d],m=c[b],v=c[g],x=m[0]-p[0],M=m[1]-p[1],S=m[2]-p[2],w=v[0]-p[0],_=v[1]-p[1],L=v[2]-p[2],y=[M*L-S*_,S*w-x*L,x*_-M*w];for(let E of[d,b,g])for(let N=0;N<3;N++)l[E][N]+=y[N]}let h=n.p.length/3;c.forEach((d,b)=>{let g=l[b],p=Math.hypot(...g)||1;n.v(d[0],d[1],d[2],g[0]/p,g[1]/p,g[2]/p,r,o)});for(let d of f)n.x.push(h+d[0],h+d[1],h+d[2]);return n}var oe=(n,t,e,i,s,r,o=.12,a=o)=>{let c=(l,f)=>[l,e+f,i-f,s-f,Math.max(.03,r-f*.6)];return[c(n,a),c(n+a*.3,a*.3),c(n+a,0),c(t-o,0),c(t-o*.3,o*.3),c(t,o)]},Bs=(n,t,e)=>{let i=Math.min(n[4],n[3])*.293;return[t>0?n[2]-i:n[1]+i,n[0],e*(n[3]-i)]},nu=(n,t,e,i,s,r=5)=>{for(let o of[1,-1])for(let a of[1,-1])lt(n,Bs(t,o,a),Bs(e,o,a),i,i,r,s)},tn=(n,t,e,i,s,r,o,a)=>{for(let c of[1,-1])n.blob(t,e,c*i,s,r,o,a,0,1)},Hn=(n,t,e,i,s,r)=>{for(let o of t)for(let a of[1,-1])r?n.cyl(o,i,a*e-s/2,i,i,s,r,"#24222a",{axis:"z",capCol:"#8d9198"}):wn(n,o,a*e,i,s)},vl=(n,t,e,i)=>{for(let s of t)for(let r of[1,-1])Ml(n,s,r*e,i)},ri={car(n,t){let e=t?1:3,i=(o,a)=>a>.6?a-(a-.6)/.34*(Math.max(0,o-.8)*.15+Math.max(0,-1.3-o)*.07):a,s=[.86,-1.66,1.1,.82,.34],r=[1.47,-1.16,.4,.67,.3];if(n.tint=0,t||zt(n,oe(.24,.46,-2.16,2.16,.9,.46,.07),"#3a3842",e),n.tint=1,zt(n,oe(.33,.97,-2.12,2.1,.93,.5,.17,.1),de,e,i),n.tint=0,zt(n,[s,[1.2,-1.4,.74,.75,.33],r],Ri,e),n.tint=1,zt(n,[[1.42,-1.24,.46,.7,.32],[1.49,-1.24,.46,.7,.32],[1.57,-1.15,.37,.62,.3],[1.61,-.95,.16,.44,.24]],de,e),t)return Hn(n,[1.3,-1.27],.84,.37,.24,8);nu(n,s,r,.04,de);for(let o of[1,-1])lt(n,[-.32,.9,o*.82],[-.34,1.46,o*.675],.036,.036,5,de)},micro(n,t){let e=t?1:3,i=[1.04,-2.24,2.02,.88,.4],s=[1.72,-2.14,1.42,.8,.36],r=(o,a)=>a>.8?a-(a-.8)*Math.max(0,o-1.5)*.5:a;if(n.tint=0,t||zt(n,oe(.25,.46,-2.38,2.38,.9,.46,.07),"#3a3842",e),n.tint=1,zt(n,oe(.34,1.14,-2.34,2.33,.94,.5,.16,.1),de,e,r),n.tint=0,zt(n,[i,s],Ri,e),n.tint=1,zt(n,[[1.67,-2.22,1.48,.84,.38],[1.75,-2.22,1.48,.84,.38],[1.85,-2.12,1.36,.75,.36],[1.9,-1.9,1.12,.56,.3]],de,e),t)return Hn(n,[1.42,-1.42],.86,.38,.24,8);nu(n,i,s,.05,de);for(let o of[1,-1])for(let a of[.8,-.36,-1.42])lt(n,[a,1.06,o*.885],[a,1.7,o*.81],.04,.04,5,de)},amb(n,t){let e=t?1:3,i="#fbfaf5",s=[1.1,.7,2.12,.88,.36],r=[2,.7,1.3,.84,.3];if(n.tint=0,t||zt(n,oe(.26,.48,-2.5,2.5,.92,.44,.07),"#3a3842",e),zt(n,oe(.35,1.2,-2.46,2.44,.95,.46,.16,.1),i,e),zt(n,[s,r],Ri,e),zt(n,oe(1,2.26,-2.44,1.06,.95,.3,.2,.05),i,e),t){Hn(n,[1.52,-1.52],.87,.4,.24,8);for(let o of[1,-1])n.box(-.1,.82,o*.955,4.2,.14,.02,pn)}else for(let o of[1,-1])lt(n,Bs(s,1,o),Bs(r,1,o),.05,.05,5,i)},cng(n,t){let e=t?1:3;n.tint=1,zt(n,oe(.26,.5,-1.38,.72,.66,.24,.08),de,e),zt(n,oe(.36,.98,-1.46,-.56,.67,.3,.12),de,e),zt(n,[[.34,.5,1.18,.34,.3],[.44,.46,1.36,.5,.42],[.7,.46,1.4,.54,.46],[.92,.5,1.28,.5,.42],[1.05,.56,1.04,.4,.3]],de,e),zt(n,[[1.5,-1.46,.8,.67,.34],[1.6,-1.48,.84,.68,.36],[1.73,-1.4,.72,.6,.34],[1.8,-1.14,.42,.38,.26]],de,e),t&&(n.tint=0,n.box(-.4,.55,0,1.7,.95,1.1,"#3f5a50"),Hn(n,[-.95],.57,.29,.16,7),n.cyl(1.12,.28,-.07,.28,.28,.14,7,"#24222a",{axis:"z"}))},auto(n,t){let e=t?1:3;if(n.tint=1,zt(n,oe(.3,.5,-1.4,.82,.57,.24,.08),de,e),zt(n,oe(.4,.82,-1.42,-.3,.58,.26,.1),de,e),zt(n,[[.4,.66,1.1,.3,.22],[.56,.64,1.28,.43,.34],[.84,.66,1.26,.44,.34],[1.06,.72,1.04,.38,.24],[1.12,.76,.94,.28,.14]],de,e),zt(n,[[1.7,-1.5,.98,.62,.32],[1.78,-1.52,1,.64,.34],[1.88,-1.42,.88,.55,.32],[1.94,-1.16,.6,.34,.24]],de,e),t){n.tint=0,n.box(-.4,.7,0,1.5,.85,.9,"#8a5a56");for(let i of[1,-1])for(let s of[.92,-1.32])n.box(s,.8,i*.5,.05,.95,.05,ce);Hn(n,[-.95],.5,.3,.14,7),n.cyl(1.15,.3,-.06,.3,.3,.12,7,"#24222a",{axis:"z"})}},bus(n,t){let e=t?1:3;n.tint=0,t||zt(n,oe(.36,.58,-4.9,4.9,1.21,.4,.07),"#4b4a55",e),n.tint=1,zt(n,oe(.46,1.5,-4.86,4.84,1.25,.46,.1,.12),de,e),n.tint=0,zt(n,[[1.4,-4.78,4.8,1.19,.42],[2.46,-4.74,4.68,1.15,.4]],Ri,e),n.tint=1,zt(n,[[2.4,-4.84,4.78,1.23,.44],[2.62,-4.86,4.8,1.25,.46],[2.8,-4.74,4.66,1.13,.44],[2.9,-4.4,4.28,.8,.36]],de,e),t&&Hn(n,[3.7,-2.9],1.12,.48,.3,8)},truck(n,t){let e=t?1:3;if(n.tint=1,zt(n,oe(.56,2.3,1.62,3.46,1.1,.4,.22,.12),de,e),n.tint=0,zt(n,[[1.4,2,3.475,1.112,.41],[1.46,1.98,3.485,1.12,.42],[1.96,1.98,3.485,1.12,.42],[2.02,2,3.475,1.112,.41]],Ri,e),t)n.box(-.7,.5,0,4.9,.35,1.6,"#3a3842"),n.box(-.75,.86,0,4.7,.96,2.14,"#c2573f"),zt(n,oe(1.5,2,-2.95,1.45,.95,.4,.2),"#c9ab7a",1),Hn(n,[2.55,-1.9],.98,.48,.3,8);else for(let i of[1,-1])lt(n,Bs([1.42,0,3.5,1.13,.42],1,i),Bs([2.02,0,3.5,1.13,.42],1,i),.05,.05,5,de)}},iu={...Object.fromEntries(Object.keys(ri).map(n=>[n,()=>{let t=new tt;return ri[n](t,1),t}]))},Ar={car(){let n=new tt;n.bev=.04,ri.car(n),n.tint=0,Tr(n,()=>{for(let t of[1,-1]){for(let e of[.86,-.32,-1.2])n.box(e,.45,t*.932,.014,.4,.008,"#55525c");for(let e of[0,-.88])n.box(e,.76,t*.94,.18,.035,.03,ce)}}),tn(n,1.96,.67,.58,.16,.12,.17,si),tn(n,2.03,.47,.62,.07,.05,.1,"#f29a36"),zt(n,oe(.5,.68,2,2.13,.36,.06,.03),ae,2);for(let t=0;t<2;t++)n.box(2.125,.55+t*.055,0,.014,.018,.6,ce);tn(n,-2,.74,.58,.13,.11,.18,pn),lt(n,[-2,.3,-.5],[-2.22,.3,-.5],.04,.04,7,ce,1),n.tint=1,tn(n,.74,1.02,.97,.08,.08,.12,de),n.tint=0;for(let t of[1,-1])lt(n,[.98,.98,t*.36-.1],[.72,1.18,t*.36+.16],.01,.01,4,ae);return lt(n,[-1.1,1.58,.36],[-1.34,1.96,.36],.013,.007,4,ae),vl(n,[1.3,-1.27],.935,.36),Hn(n,[1.3,-1.27],.85,.37,.27),n},micro(){let n=new tt;return n.bev=.05,ri.micro(n),n.tint=0,Tr(n,()=>{for(let t of[1,-1]){for(let e of[.95,-.35])n.box(e,.48,t*.942,.014,.56,.008,"#6a6772");n.box(-1.2,1,t*.945,1.6,.03,.014,"#6a6772");for(let e of[.78,-.5])n.box(e,.86,t*.95,.18,.04,.03,ce)}}),tn(n,2.18,.74,.62,.16,.14,.18,si),zt(n,oe(.62,.82,2.24,2.36,.4,.06,.03),ae,2),tn(n,-2.24,.82,.72,.1,.22,.12,pn),n.tint=1,tn(n,1.66,1.16,1,.08,.12,.1,de),vl(n,[1.42,-1.42],.945,.37),Hn(n,[1.42,-1.42],.86,.38,.27),n},amb(){let n=new tt;n.bev=.05,ri.amb(n),n.tint=0;for(let t of[1,-1])n.box(-.2,1.42,t*.945,1.3,.42,.03,"#7fb0c4"),n.box(-1.6,1.42,t*.945,.9,.42,.03,"#7fb0c4"),n.box(-.1,.84,t*.95,4,.13,.02,pn),n.box(-.1,.72,t*.95,4,.05,.02,"#2f6fb0"),n.box(.68,1.4,t*.952,.11,.34,.02,pn),n.box(.68,1.515,t*.952,.34,.11,.02,pn),n.box(.95,.98,t*.955,.17,.035,.03,ce),n.box(-2.45,1.42,t*.38,.04,.42,.5,"#7fb0c4");tn(n,-2.38,.92,.76,.08,.2,.12,pn),tn(n,2.3,.78,.64,.15,.14,.18,si),tn(n,1.86,1.28,1.04,.08,.13,.1,ae),zt(n,oe(.66,.86,2.34,2.47,.4,.06,.03),ae,2),zt(n,oe(2.22,2.3,.4,.84,.62,.1,.03),ae,2);for(let t of[1,-1])n.blob(.62,2.36,t*.32,.17,.11,.26,t>0?"#e0322c":"#2b62d8",0,1);return vl(n,[1.52,-1.52],.955,.39),Hn(n,[1.52,-1.52],.87,.4,.27),n},cng(){let n=new tt;n.bev=.04,ri.cng(n),n.tint=0,gl(n,[[.8,1.02],[.86,1.02],[.74,1.54],[.68,1.54]],.56,Ri,.015);let t="#1f5a38";for(let e of[1,-1]){for(let[i,s,r,o]of[[.86,.98,.72,1.55],[-.02,.46,-.02,1.56],[-1.3,.9,-1.3,1.56],[-.62,.9,-.62,1.56]])lt(n,[i,s,e*.6],[r,o,e*.6],.034,.034,5,t);for(let i=0;i<8;i++)lt(n,[-.56+i*.072,.5,e*.612],[-.56+i*.072,1.42,e*.612],.011,.011,3,t);for(let i of[.98,1.42])lt(n,[-.62,i,e*.614],[-.02,i,e*.614],.018,.018,4,t);tn(n,.9,1.24,.74,.04,.09,.07,ae),n.box(-1,1.02,e*.645,.5,.34,.015,de),n.box(-1,1.1,e*.652,.36,.05,.012,t),n.box(-1,1.2,e*.652,.4,.07,.012,t)}return tn(n,-1.42,.72,.44,.06,.08,.1,pn),n.box(-1.42,1.08,0,.03,.34,.8,Ri),n.box(-1.47,.42,0,.05,.1,.9,"#e9b92e"),zt(n,oe(.6,.76,-1.2,-.66,.56,.12,.05),"#2b2730",2),zt(n,oe(.72,1.26,-1.3,-1.12,.56,.08,.06),"#2b2730",2),n.blob(1.37,.8,0,.06,.13,.13,si,0,1),tn(n,1.3,.66,.32,.07,.05,.07,"#f29a36"),lt(n,[.62,1,-.3],[.62,1,.3],.024,.024,5,ae),lt(n,[.8,.6,0],[.62,1,0],.03,.03,5,ae),Qe(n,.18,.66,0,"#6f8fae",{hand:[.62,1.01,.24],knee:.3,drop:.26,tash:1}),Qe(n,-.92,.74,.24,"#d8607e",{lady:1,drop:.3,knee:.32}),Qe(n,-.92,.74,-.25,"#e8e2d2",{drop:.3,knee:.32}),wn(n,1.12,0,.28,.15,{both:1}),wn(n,-.95,.58,.3,.18),wn(n,-.95,-.58,.3,.18),n},rick(){let n=new tt;n.bev=.03;let t="#2f6fae";bl(n,1.35,0,.42,14),bl(n,-.6,.6,.42,14),bl(n,-.6,-.6,.42,14),lt(n,[-.6,.42,-.62],[-.6,.42,.62],.025,.025,6,ae),n.tint=0;for(let[r,o]of[[[1.18,1,0],[.62,.46,0]],[[1.2,.86,0],[.55,.88,0]],[[.55,.92,0],[.62,.44,0]],[[.62,.44,0],[-.6,.42,0]],[[.55,.8,0],[-.35,.5,0]]])lt(n,r,o,.026,.026,6,t);for(let r of[1,-1])lt(n,[1.35,.42,r*.05],[1.2,.98,r*.04],.02,.022,5,ce),lt(n,[1.16,1.14,r*.03],[1.02,1.2,r*.3],.017,.017,5,ce),lt(n,[1.02,1.2,r*.26],[.95,1.2,r*.3],.026,.026,6,ae,1),lt(n,[.55,.5,r*.28],[-.28,.5,r*.42],.02,.02,5,t),lt(n,[1.35,.42,r*.06],[1.62,.72,r*.12],.008,.008,3,ce);lt(n,[1.18,.95,0],[1.16,1.16,0],.022,.022,5,ce),n.cyl(1.24,1.08,0,.055,.07,.08,9,ce,{axis:"x",capCol:si}),n.blob(1.04,1.25,-.16,.04,.035,.04,"#e9c14a",0,1);{let r=.25;for(let o=0;o<7;o++){let a=r+o/7*2.5,c=r+(o+1)/7*2.5,l=b=>[1.35+Math.cos(b)*.47,.42+Math.sin(b)*.47],[f,u]=l(a),[h,d]=l(c);n.quad([f,u,.07],[f,u,-.07],[h,d,-.07],[h,d,.07],o%2?"#e25d8a":"#f2c54b"),n.quad([h,d,.07],[h,d,-.07],[f,u,-.07],[f,u,.07],"#b9466c")}}n.box(.5,.92,0,.28,.07,.2,ae),n.cyl(.62,.44,-.05,.1,.1,.03,12,ce,{axis:"z"}),n.box(0,.4,-.06,1.15,.09,.03,"#c33b4c"),zt(n,oe(.48,.8,-1.06,-.2,.53,.16,.08),"#c8324a",3),n.box(-.14,.46,0,.36,.05,.92,"#8a5a2e"),zt(n,oe(.76,.95,-.96,-.36,.5,.13,.07),"#1f8f8a",3),zt(n,oe(.78,1.46,-1.05,-.88,.5,.08,.07),"#d8437a",3),Tr(n,()=>{for(let r of[1,-1]){n.box(-.62,.56,r*.533,.6,.15,.012,"#f6cb4f");for(let o=0;o<4;o++)n.box(-.88+o*.17,.59,r*.542,.09,.09,.01,["#1f8f8a","#d8362f","#2f6fae","#e25d8a"][o],{r:0})}n.box(-1.06,.54,0,.02,.42,.8,"#f2c54b"),n.box(-1.072,.57,0,.015,.36,.74,"#1c6fa3")});{n.cyl(-1.08-.012,.77,0,.12,.12,.012,14,"#ffffff",{axis:"x",capCol:"#ffffff"}),n.tri([-1.08-.02,.66,.34],[-1.08-.02,.66,.14],[-1.08-.02,.9,.25],"#58b368"),n.tri([-1.08-.02,.66,-.14],[-1.08-.02,.66,-.34],[-1.08-.02,.9,-.25],"#58b368");for(let o=0;o<6;o++){let a=o/6*6.283;n.blob(-1.08-.012,.77+Math.cos(a)*.065,Math.sin(a)*.065,.012,.036,.036,"#e8386b",0,0)}n.blob(-1.08-.02,.77,0,.014,.03,.03,"#f6cb4f",0,0);for(let o of[1,-1])n.box(-1.08,.5,o*.4,.03,.07,.08,pn)}let e=[];for(let r=0;r<=10;r++){let o=3.05-r/10*2.62;e.push([-.62+Math.cos(o)*.62,.98+Math.sin(o)*1.1])}{let r=[-.62,1.1],o=[-.56,-.55,-.5,-.4,-.2,.2,.4,.5,.55,.56],a=[.34,.16,.06,.01,0,0,.01,.06,.16,.34],c=We("#ffffff"),l=We("#ffe2bd"),f=.37,u=(h,d)=>{let[b,g]=e[h],p=m=>m%2?1:.985;return[r[0]+(b-r[0])*(1-a[d])*p(h),r[1]+(g-r[1])*(1-a[d])*p(h),o[d]]};n.tint=1;for(let h of[1,-1]){let d=n.p.length/3;for(let g=0;g<e.length;g++)for(let p=0;p<o.length;p++){let m=u(g,p),v=m[2]/.56,x=[(m[0]-r[0])/.62,(m[1]-r[1])/1.1,Math.sign(v)*Math.abs(v)**7*1.4],M=Math.hypot(...x)||1;n.v(m[0]-(h<0?x[0]*.014:0),m[1]-(h<0?x[1]*.014:0),m[2],h*x[0]/M,h*x[1]/M,h*x[2]/M,g%2?c:l,f)}let b=o.length;for(let g=0;g<e.length-1;g++)for(let p=0;p<b-1;p++){let m=d+g*b+p,v=m+b;h>0?n.x.push(m,m+1,v,m+1,v+1,v):n.x.push(m,v,m+1,m+1,v,v+1)}}for(let h of[1,-1])for(let d=0;d<e.length-1;d++){let b=h>0?o.length-1:0,g=u(d,b),p=u(d+1,b),m=[-.62,.98,h*.55],v=d%2?"#fff0d8":"#ffd6a4";n.tri(g,p,m,v),n.tri(p,g,m,v)}}n.tint=0;for(let r=0;r<e.length;r+=2){let[o,a]=e[r];for(let c of[1,-1])lt(n,[-.62,.98,c*.562],[-.62+(o+.62)*.66,1.1+(a-1.1)*.66,c*.566],.014,.014,4,"#8a5a2e")}let[i,s]=e[e.length-1];for(let r=0;r<13;r++){let o=-.54+r*.09;n.tri([i,s,o-.042],[i+.02,s-.1,o],[i,s,o+.042],["#e8386b","#f6cb4f","#38b6a8"][r%3]),n.tri([i,s,o+.042],[i+.02,s-.1,o],[i,s,o-.042],["#e8386b","#f6cb4f","#38b6a8"][r%3])}for(let r of[1,-1])lt(n,[-.3,.52,r*.5],[-.3,1,r*.55],.016,.016,5,ce);for(let r of[1,-1])lt(n,[-.3,1,r*.55],[-.86,1,r*.55],.02,.02,5,"#8a5a2e");return Qe(n,-.66,.92,.23,"#b83f86",{lady:1,knee:.36,drop:.36,coverCol:"#f6c2d9"}),Qe(n,-.66,.92,-.23,"#e9eef2",{knee:.36,drop:.36}),Qe(n,.5,1,0,"#dfe7d6",{lean:.16,hand:[.99,1.22,.28],knee:.28,kneeY:-.1,foot:-.08,drop:.5,step:.22,pant:"#3f6f9c",shoe:"#7a4c31",skin:"#7a4c31",tash:1}),n.box(.62,1.5,0,.19,.05,.24,"#d8362f"),n},auto(){let n=new tt;n.bev=.04,ri.auto(n),n.tint=0,gl(n,[[.92,1.06],[.97,1.06],[.82,1.72],[.77,1.72]],.5,Ri,.015);for(let t of[1,-1]){for(let[e,i]of[[[.93,1.04],[.78,1.74]],[[-1.32,.74],[-1.32,1.74]],[[.02,.46],[.02,1.74]]])lt(n,[e[0],e[1],t*.53],[i[0],i[1],t*.53],.022,.022,5,ce);lt(n,[-1.3,1.04,t*.53],[-.4,1.04,t*.53],.018,.018,5,ce),n.blob(1.02,1.22,t*.62,.04,.08,.06,ae,0,1),n.blob(-1.4,.6,t*.4,.05,.07,.08,pn,0,1);for(let e=0;e<9;e++){let i=-1.38+e*.28;n.tri([i,1.72,t*.64],[i+.24,1.72,t*.64],[i+.12,1.62,t*.64],["#e8386b","#f6cb4f","#38b6a8"][e%3]),n.tri([i+.24,1.72,t*.64],[i,1.72,t*.64],[i+.12,1.62,t*.64],["#e8386b","#f6cb4f","#38b6a8"][e%3])}n.box(-.9,.5,t*.584,.6,.16,.012,"#f6cb4f")}return zt(n,oe(.74,.88,-1.2,-.66,.52,.12,.05),"#b3364c",2),zt(n,oe(.84,1.36,-1.3,-1.14,.52,.08,.06),"#b3364c",2),zt(n,oe(.46,.7,.26,.58,.25,.1,.05),"#b3364c",2),n.blob(1.27,.8,0,.06,.11,.11,si,0,1),lt(n,[.74,1.1,-.3],[.74,1.1,.3],.018,.018,5,ae),lt(n,[1.08,.5,0],[.74,1.1,0],.026,.026,5,ce),Qe(n,.36,.7,0,"#8d9cc0",{hand:[.73,1.11,.25],knee:.26,drop:.32,tash:1}),Qe(n,-.9,.84,.24,"#c96f4a",{knee:.34,drop:.34}),Qe(n,-.9,.84,-.24,"#7a5fb0",{lady:1,knee:.34,drop:.34}),n.tint=1,n.box(1.12,.54,0,.44,.05,.2,de),wn(n,1.15,0,.3,.13,{both:1}),wn(n,-.95,.52,.31,.16),wn(n,-.95,-.52,.31,.16),n},bus(){let n=new tt;n.bev=.06,ri.bus(n),Tr(n,()=>{for(let t of[1,-1])for(let e=0;e<9;e++){let i=-4.5+e*1.08;i<3.9&&n.box(i,1.4,t*1.185,.13,1,.05,de)}}),n.tint=0,Tr(n,()=>{for(let t of[1,-1]){for(let e=0;e<8;e++)n.box(-3.96+e*1.08,1.88,t*1.19,.98,.035,.03,"#7b8791");n.box(-.2,1.16,t*1.252,8.8,.16,.02,"#f4ead0"),n.box(-.2,.98,t*1.252,8.8,.07,.02,"#2f3b57");for(let e of[-3.9,-1.6,.6])n.box(e,.56,t*1.25,.012,.6,.012,"#8a8791");for(let e of[-4.4,-.4,1.6,4.3])n.box(e,.62,t*1.255,.1,.06,.02,"#f29a36")}for(let[t,e,i,s]of[[-2.2,1,.7,.12],[1.4,-1,.55,-.1],[3.6,1,.4,.2]])n.box(t,.74,e*1.253,i,.05,.012,"#9c958b",{r:0})}),n.box(4.77,1.46,0,.05,.98,.06,ae,{sh:-.08}),zt(n,oe(2.44,2.72,4.6,4.86,.84,.1,.05),"#fff3cf",2),n.box(4.862,2.51,0,.012,.15,1.36,"#c0392f"),tn(n,4.72,.98,.82,.16,.15,.18,si),tn(n,4.78,.7,.84,.09,.07,.13,"#f29a36"),n.box(4.83,.8,0,.04,.34,1.1,ae);for(let t=0;t<4;t++)n.box(4.853,.85+t*.07,0,.012,.02,1.04,ce);tn(n,-4.74,.98,.96,.1,.22,.13,pn),n.box(-4.8,1.5,0,.05,.76,1.8,"#8fb0c0");for(let t=0;t<5;t++)lt(n,[-4.9,.85+t*.4,-.62],[-4.9,.85+t*.4,-.3],.016,.016,4,ce);for(let t of[-.62,-.3])lt(n,[-4.9,.75,t],[-4.86,2.85,t],.018,.018,4,ce);n.box(2.95,.5,-1.225,.98,1.86,.06,"#3c3a46");for(let t of[2.5,3.4])lt(n,[t,.8,-1.28],[t,2.1,-1.28],.02,.02,5,"#e9c14a");n.box(2.95,.42,-1.22,.9,.06,.2,"#6b6876");for(let t of[1,-1])lt(n,[4.6,2.2,t*1.18],[4.95,2.05,t*1.38],.02,.02,4,ae),n.box(4.95,1.72,t*1.4,.1,.38,.2,ae);n.tint=0;for(let t of[1,-1])lt(n,[-3.4,2.97,t*.7],[1.8,2.97,t*.7],.022,.022,4,ce);for(let t=0;t<6;t++)lt(n,[-3.4+t*1.04,2.97,-.7],[-3.4+t*1.04,2.97,.7],.018,.018,4,ce);n.box(-2.2,2.88,.1,1.1,.3,.7,"#9a7a52"),n.box(-.9,2.88,-.2,.8,.22,.6,"#5f7f5a"),zt(n,oe(2.84,3,2.8,3.6,.46,.12,.06),"#d9d2c2",2),Qe(n,3.9,1.3,.62,"#7a8fb0",{knee:.3,drop:.3}),Qe(n,-1.1,1.36,1,"#c96f4a",{knee:.2,drop:.1}),n.xf(2.6,.55,-1.34,.3),n.M=null,lt(n,[2.6,.5,-1.36],[2.62,1.2,-1.36],.08,.1,7,"#46506b"),Se(n,[[1.18,.13,.17],[1.45,.13,.19],[1.62,.1,.16],[1.68,.06,.07]],10,"#3f7fae",{x:2.62,z:-1.36}),lt(n,[2.62,1.6,-1.36+.1],[2.52,1.95,-1.26],.05,.035,6,"#3f7fae"),lt(n,[2.62,1.6,-1.36-.16],[2.9,1.4,-1.36-.3],.05,.035,6,"#3f7fae"),Ar.head(n,2.63,1.74,-1.36,{skin:"#7a4c31"});for(let t of[3.1,-2.9])for(let e of[1.14,-1.14]){if(t>0&&e<0){Ml(n,3.78,e-.08,.46),wn(n,3.78,e+.06,.46,.28);continue}let i=t>0?3.78:t;Ml(n,i,e+Math.sign(e)*.08,.46),wn(n,i,e-Math.sign(e)*.06,.46,.28)}return n},truck(){let n=new tt;n.bev=.06,ri.truck(n);for(let e of[1,-1])n.box(2.35,1.2,e*1.106,.2,.04,.03,ce),n.box(3.3,1.5,e*1.24,.07,.34,.18,ae),lt(n,[3.1,1.95,e*1.04],[3.3,1.85,e*1.24],.018,.018,4,ae),n.blob(3.38,.98,e*.72,.12,.15,.17,si,0,1),n.blob(3.42,.76,e*.74,.07,.06,.12,"#f29a36",0,1),n.cyl(1.2,.62,e>0?.7:-1,.22,.22,.3,12,"#b7bcc2",{axis:"z"});n.box(3.46,.84,0,.04,.4,.9,ae);for(let e=0;e<4;e++)n.box(3.484,.89+e*.09,0,.012,.025,.9,"#f6cb4f");zt(n,oe(.42,.66,1.8,3.58,1.12,.36,.07),"#c0392f",3),zt(n,oe(2.22,2.58,2.5,3.3,.96,.2,.09),"#f6cb4f",3),n.box(3.302,2.3,0,.014,.19,1.5,"#c0392f"),n.box(-.6,.62,0,5.2,.14,.9,"#3a3842"),n.box(-.75,.76,0,4.72,.18,2.16,"#7b5b45");let t=["#d9a441","#c2573f","#3f8a6d","#2f6fae"];for(let e of[1,-1]){for(let i=0;i<3;i++)n.box(-.75,.96+i*.29,e*1.06,4.7,.25,.06,t[i]);for(let i=0;i<7;i++)n.box(-3+i*.75,.9,e*1.1,.08,1,.05,"#8a5a2e"),i<6&&n.cyl(-2.62+i*.75,1.37,e>0?1.09:-1.105,.09,.09,.015,10,"#fff6e6",{axis:"z",capCol:t[(i+1)%4]})}for(let e=0;e<3;e++)n.box(-3.08,.96+e*.29,0,.06,.25,2.1,t[(e+1)%4]),n.box(1.58,.96+e*.36,0,.07,.32,2.1,"#4f8a6d");Ax(n,-3.12,.74,.86,.05,.14,.2,pn);for(let e=0;e<6;e++)for(let i=0;i<3;i++)n.blob(-2.6+e*.74,1.66+(e+i)%2*.06,-.66+i*.66,.42,.22,.36,["#c9ab7a","#bfa070","#d3b888"][(e+i)%3],e+i,1);lt(n,[-2.9,1.9,-1],[1.4,1.95,1],.02,.02,4,"#6b4a33"),lt(n,[-2.9,1.9,1],[1.4,1.95,-1],.02,.02,4,"#6b4a33"),Qe(n,2.5,1.2,.5,"#d8c69a",{knee:.3,drop:.3,tash:1});for(let e of[2.55,-1.9])for(let i of[.98,-.98])wn(n,e,i,.47,.3);return n},moto(n){let t=new tt;t.bev=.03,wn(t,.66,0,.32,.13,{both:1}),wn(t,-.62,0,.32,.17,{both:1}),t.tint=1,zt(t,[[.66,0,.4,.1,.08],[.76,-.06,.46,.16,.13],[.9,-.04,.46,.17,.14],[.99,.04,.36,.13,.1],[1.02,.12,.26,.06,.05]],de,3),zt(t,oe(.72,.94,-1.02,-.1,.15,.12,.07),de,3,(e,i)=>i+Math.max(0,-.3-e)*.12),t.blob(.57,.98,0,.12,.17,.15,de,0,1);for(let e=0;e<5;e++){let i=c=>[.66+Math.cos(c)*.36,.31+Math.sin(c)*.36],[s,r]=i(.7+e*.4),[o,a]=i(1.1+e*.4);t.quad([s,r,.07],[s,r,-.07],[o,a,-.07],[o,a,.07],de)}t.tint=0,zt(t,oe(.86,.97,-.84,-.02,.14,.12,.04),ae,3),gl(t,[[-.2,.34],[.24,.34],[.3,.62],[-.16,.66]],.13,"#77767f",.03);for(let e=0;e<4;e++)t.box(.06,.42+e*.055,0,.3,.02,.3,"#a7a6b0");for(let e of[1,-1])lt(t,[.68,.31,e*.09],[.46,1.08,e*.07],.022,.026,6,ce),lt(t,[-.62,.31,e*.1],[-.5,.8,e*.1],.02,.024,5,ae),lt(t,[.44,1.1,0],[.34,1.16,e*.33],.016,.016,5,ae),lt(t,[.4,1.18,e*.24],[.46,1.38,e*.32],.008,.008,4,ae),t.box(.46,1.36,e*.34,.03,.08,.13,ae),t.box(.6,.92,e*.14,.05,.05,.06,"#f29a36");return lt(t,[.2,.36,-.13],[-.9,.4,-.17],.04,.055,7,ce,1),t.cyl(.62,.96,0,.09,.1,.07,12,ae,{axis:"x",capCol:si}),t.box(-1,.86,0,.04,.07,.16,pn),t.box(-1,.5,0,.02,.3,.16,ae),n===1||(Qe(t,-.18,.92,0,"#3f5f86",{lean:.1,hand:[.36,1.19,.28],knee:.34,kneeY:-.04,foot:-.16,drop:.46,cover:"helmet",coverTint:1}),Qe(t,-.6,.95,0,"#c96f4a",{knee:.3,kneeY:-.06,foot:-.12,drop:.42,cover:"helmet",coverCol:"#3b3946"})),t}};var Rx="#2b2a33",ks="#b4d0dc",Jt="#ffffff",mn=(n,t,e,i,s=.22)=>{n.tint=0,n.cyl(t,i,e-s/2,i,i,s,9,Rx,{axis:"z",capCol:"#8d8c94"})};function Rr(n,t,e,i,s,r,o){n.tint=1,n.box(0,i,0,t,s,e,r||Jt,o),n.tint=0}var Hs=(n,t,e,i,s,r={})=>{let o=n.tint;n.tint=r.tint?1:0,n.box(t,e,i,.28,.55,.42,s),n.tint=0,n.blob(t+.02,e+.72,i,.15,.17,.14,"#8a5a3c",1,0),n.blob(t-.02,e+.8,i,.155,.12,.15,"#26202a",2,0),r.legs!==!1&&n.box(t+.25,e-.05,i,.5,.16,.36,r.pant||"#5b6377"),n.tint=o},qe={car(){let n=new tt;n.bev=.07,Rr(n,4.2,1.72,.32,.62,Jt,{tx:.98,tz:.95}),n.tint=0,n.box(-.25,.94,0,2.5,.56,1.6,ks,{tx:.68,tz:.84}),n.tint=1,n.box(-.27,1.49,0,1.66,.06,1.33,Jt),n.tint=0,n.box(2.08,.62,0,.06,.14,1.4,"#fff2c4"),n.box(-2.08,.62,0,.06,.14,1.4,"#d2473f"),n.box(2.06,.36,0,.1,.16,1.6,"#55545e"),n.box(-2.06,.36,0,.1,.16,1.6,"#55545e");for(let t of[1.35,-1.3])for(let e of[.78,-.78])mn(n,t,e,.32);return n},micro(){let n=new tt;n.bev=.07,Rr(n,4.6,1.75,.36,.75,Jt),n.tint=0,n.box(-.12,1.11,0,4.2,.62,1.66,ks,{tx:.9,tz:.9}),n.tint=1,n.box(-.15,1.72,0,3.75,.1,1.5,Jt);for(let t of[-1.1,.3])n.box(t,1.11,0,.1,.62,1.68,Jt,{tz:.92});n.tint=0,n.box(2.29,.62,0,.05,.16,1.4,"#fff2c4"),n.box(-2.29,.7,0,.05,.3,1.5,"#d2473f");for(let t of[1.45,-1.4])for(let e of[.8,-.8])mn(n,t,e,.33);return n},cng(){let n=new tt;n.bev=.07,n.tint=1,n.box(-.35,.3,0,1.9,.62,1.32,Jt),n.box(.95,.3,0,.75,.8,.95,Jt,{tx:.55,tz:.7}),n.box(-.3,1.62,0,2.05,.1,1.3,Jt,{tx:.94,tz:.9}),n.box(-1.24,.9,0,.1,.75,1.3,Jt),n.tint=0,n.box(.68,1,0,.06,.62,1.15,ks);for(let t of[.63,-.63]){for(let e=0;e<5;e++)n.box(-1+e*.38,.92,t,.05,.72,.04,"#2f5e41");n.box(-.25,1.24,t,1.7,.05,.04,"#2f5e41")}return Hs(n,.28,.75,0,"#7a8fb0"),n.box(1.3,.72,0,.06,.16,.3,"#fff2c4"),n.box(-1.32,.48,0,.05,.14,1.1,"#d2473f"),mn(n,1.12,0,.24,.16),mn(n,-.95,.6,.26),mn(n,-.95,-.6,.26),n},rick(){let n=new tt;n.bev=.07;let t="#4a4754";n.cyl(1.35,.42,-.03,.42,.42,.06,14,"#5c5966",{axis:"z",capCol:"#cfc9b8"});for(let i of[.56,-.62])n.cyl(-.6,.42,i,.42,.42,.06,14,"#5c5966",{axis:"z",capCol:"#cfc9b8"});n.box(.35,.55,0,2,.06,.06,t),n.box(1.3,.5,0,.08,.72,.06,t),n.box(1.22,1.18,0,.06,.05,.55,t),n.box(.62,.85,0,.3,.08,.2,"#26202a"),n.box(-.62,.5,0,.85,.2,1.02,"#c33b4c",{front:"#e9b23c"}),n.box(-.68,.7,0,.55,.22,.95,"#3f7fae"),n.box(-.98,.7,0,.1,.7,.95,"#e25d8a"),n.tint=1;let e=[[-1.12,.95],[-1.2,1.5],[-1.02,1.92],[-.6,2.08],[-.12,1.98]];for(let i=0;i<4;i++){let[s,r]=e[i],[o,a]=e[i+1];n.quad([s,r,-.54],[s,r,.54],[o,a,.54],[o,a,-.54],i%2?"#ffffff":"#ffd9a8"),n.quad([s,r,.54],[s,r,-.54],[o,a,-.54],[o,a,.54],"#f3e6d8");for(let c of[.54,-.54]){let l=[[s,r,c],[-.62,.95,c],[o,a,c]];c>0?n.tri(l[0],l[1],l[2],"#ffe7c9"):n.tri(l[0],l[2],l[1],"#ffe7c9"),c>0?n.tri(l[0],l[2],l[1],"#ffe7c9"):n.tri(l[0],l[1],l[2],"#ffe7c9")}}return n.tint=0,n.box(-1.06,.5,0,.04,.42,.9,"#f2c54b"),Hs(n,-.62,.92,.22,"#d8607e",{pant:"#7d4a78"}),Hs(n,-.62,.92,-.22,"#5f9a86"),n.box(.66,.95,0,.3,.6,.38,"#e8e2d2",{sh:.16}),n.blob(.9,1.72,0,.15,.17,.14,"#7a4c31",1,0),n.blob(.88,1.8,0,.155,.11,.15,"#26202a",2,0),n.box(1.02,1.32,0,.5,.08,.4,"#7a4c31"),n.box(.68,.4,.1,.14,.55,.12,"#3f6f9c"),n.box(.8,.32,-.1,.14,.62,.12,"#3f6f9c"),n},auto(){let n=new tt;n.bev=.07,n.tint=1,n.box(-.3,.34,0,2,.3,1.1,Jt),n.box(1,.34,0,.5,.95,.8,Jt,{tx:.5}),n.box(-.3,1.72,0,2.3,.08,1.15,Jt),n.tint=0;for(let[t,e]of[[.75,.5],[.75,-.5],[-1.3,.5],[-1.3,-.5]])n.box(t,.6,e,.05,1.14,.05,"#6b6876");return Hs(n,.4,.72,0,"#8d9cc0"),Hs(n,-.55,.72,.25,"#c96f4a"),Hs(n,-.55,.72,-.25,"#87a95f"),n.box(-1,.64,0,.14,.7,1.05,"#b3364c"),mn(n,1.15,0,.26,.12),mn(n,-.95,.5,.28,.14),mn(n,-.95,-.5,.28,.14),n},bus(){let n=new tt;n.bev=.07,Rr(n,9.6,2.42,.5,.95,Jt),n.tint=0,n.box(0,1.45,0,9.5,.92,2.36,ks),n.tint=1,n.box(0,2.37,0,9.6,.42,2.42,Jt);for(let t=-4;t<=4;t++)n.box(t*1.05,1.45,0,.12,.92,2.42,Jt);n.tint=0,n.box(0,1.02,0,9.62,.2,2.44,"#f4ead0"),n.box(4.72,1.3,0,.2,1.15,2.2,"#8fa9ba"),n.box(4.8,.72,0,.08,.22,2,"#fff2c4"),n.box(-4.8,.8,0,.06,.3,2.1,"#d2473f"),n.box(2.9,.5,-1.22,.95,1.86,.06,"#4c4a58"),n.box(-1,2.79,0,3,.22,1.6,"#d9d2c2"),n.box(4.7,.42,0,.3,.24,2.4,"#55545e");for(let t of[3.1,-2.9])for(let e of[1.08,-1.08])mn(n,t,e,.5,.3);return n.box(2.2,1,-1.32,.24,.9,.22,"#3f7fae"),n.blob(2.2,2.05,-1.34,.14,.16,.13,"#7a4c31",1,0),n},truck(){let n=new tt;n.bev=.07,Rr(n,1.7,2.1,.6,1.5,Jt,{});let t=n.p;for(let e=0;e<t.length;e+=3)t[e]+=2.5;n.tint=0,n.box(3.2,1.35,0,.4,.6,1.8,ks),n.box(-.75,.75,0,4.7,.2,2.2,"#7b5b45"),n.tint=0;for(let e of[1.06,-1.06])n.box(-.75,.95,e,4.7,.85,.1,"#d9a441");n.box(-3.05,.95,0,.1,.85,2.2,"#c2573f"),n.box(1.55,.95,0,.1,1.1,2.2,"#4f8a6d"),n.box(-.8,.95,0,4.3,.62,1.9,"#b79a6d");for(let e of[2.5,-1.9])for(let i of[.95,-.95])mn(n,e,i,.46,.28);return n},moto(){let n=new tt;return n.bev=.07,mn(n,.62,0,.3,.1),mn(n,-.6,0,.3,.12),n.tint=1,n.box(.12,.5,0,.62,.28,.26,Jt,{tx:.8}),n.tint=0,n.box(-.42,.62,0,.72,.14,.26,"#26202a"),n.box(.55,.55,0,.08,.5,.08,"#6b6876"),n.box(.5,1,0,.06,.05,.62,"#6b6876"),n.box(-.18,.76,0,.26,.56,.4,"#4a6d8c",{sh:.1}),n.box(.14,.66,0,.44,.16,.34,"#5b6377"),n.box(.18,1.08,0,.46,.08,.5,"#4a6d8c"),n.tint=1,n.blob(-.04,1.5,0,.19,.2,.18,Jt,1,1),n.tint=0,n.box(-.56,.78,0,.24,.5,.38,"#c96f4a"),n.blob(-.54,1.43,0,.15,.17,.14,"#3b2a2a",1,0),n},amb(){let n=new tt;n.bev=.07,Rr(n,4.9,1.8,.38,.85,Jt),n.tint=1,n.box(-.2,1.23,0,4.4,.95,1.74,Jt,{tx:.92,tz:.94}),n.tint=0,n.box(2,1.25,0,.3,.55,1.6,ks),n.box(0,.8,0,4.92,.16,1.82,"#d2473f"),n.box(1,2.18,0,.3,.16,1,"#d2473f");for(let t of[.89,-.89])n.box(-.8,1.35,t,.16,.56,.03,"#2f9e68"),n.box(-.8,1.55,t,.56,.16,.03,"#2f9e68");for(let t of[1.5,-1.5])for(let e of[.82,-.82])mn(n,t,e,.35);return n},person(){let n=new tt;return n.bev=.07,n.swing=.6,n.cyl(0,0,0,.2,.19,.8,8,"#4d5570",{cap:!1}),n.swing=0,n.tint=1,n.cyl(0,.74,0,.27,.15,.72,8,Jt),n.tint=0,n.blob(.01,1.6,0,.17,.185,.17,"#8a5a3c",0,1),n.blob(-.03,1.68,0,.178,.14,.178,"#26202a",0,1),n},woman(){let n=new tt;return n.bev=.07,n.swing=.4,n.tint=1,n.cyl(0,0,0,.32,.15,1.42,9,Jt),n.swing=0,n.tint=0,n.blob(.03,1.55,0,.155,.17,.155,"#94623f",0,1),n.tint=1,n.blob(-.035,1.59,0,.185,.19,.185,"#f0f0f0",0,1),n},student(){let n=new tt;return n.bev=.07,n.swing=.6,n.cyl(0,0,0,.18,.17,.64,8,"#33405f",{cap:!1}),n.swing=0,n.cyl(0,.6,0,.22,.13,.56,8,"#ffffff"),n.tint=1,n.box(-.2,.66,0,.18,.4,.3,Jt),n.tint=0,n.blob(.01,1.3,0,.155,.165,.155,"#8a5a3c",0,1),n.blob(-.03,1.37,0,.162,.125,.162,"#26202a",0,1),n},boll(){let n=new tt;return n.bev=.03,n.cyl(0,0,0,.13,.11,.82,8,"#26262e"),n.cyl(0,.3,0,.135,.13,.16,8,"#f6cb4f",{cap:!1}),n.cyl(0,.58,0,.13,.125,.14,8,"#f6cb4f",{cap:!1}),n},dog(){let n=new tt;return n.bev=.07,n.tint=1,n.box(0,.3,0,.62,.25,.22,Jt),n.box(.36,.46,0,.22,.22,.18,Jt),n.tint=0,n.box(.5,.47,0,.12,.1,.1,"#3a3036"),n.tint=1,n.box(.32,.66,.06,.06,.1,.05,"#c9c0b4"),n.box(.32,.66,-.06,.06,.1,.05,"#c9c0b4"),n.box(-.36,.5,0,.07,.28,.06,Jt,{sh:-.08}),n.swing=.6,n.box(.24,0,.07,.07,.32,.06,Jt),n.box(-.24,0,-.07,.07,.32,.06,Jt),n.swing=-.6,n.box(.24,0,-.07,.07,.32,.06,Jt),n.box(-.24,0,.07,.07,.32,.06,Jt),n},coach(){let n=new tt;n.bev=.07,n.box(0,.1,0,19.2,.7,2.5,"#6f7280"),n.box(0,.8,0,19.4,1,2.8,"#e9ebe8"),n.box(0,1.8,0,19.3,.95,2.74,"#5d7686"),n.box(0,2.75,0,19.4,.55,2.8,"#e9ebe8",{tz:.86}),n.box(0,1.55,0,19.44,.18,2.84,"#1f8a55"),n.box(0,.95,0,19.44,.1,2.84,"#d0453c");for(let t of[-7.2,-2.4,2.4,7.2])for(let e of[1.39,-1.39])n.box(t,.85,e,1.5,1.95,.05,"#d5d9d6"),n.box(t,1.7,e,1.1,.95,.07,"#5d7686");return n.box(-4,3.3,0,3,.3,1.7,"#c9ccc9"),n.box(4,3.3,0,3,.3,1.7,"#c9ccc9"),n},nose(){let n=new tt;return n.bev=.07,n.box(0,.8,0,1.1,2.4,2.7,"#e9ebe8",{sh:-0,tx:.35,tz:.86}),n.box(.2,1.7,0,.9,1,2.3,"#33414d",{tx:.5}),n.box(.46,1,0,.2,.22,2.2,"#fff2c4"),n.box(.2,1.42,0,.85,.18,2.74,"#1f8a55",{tx:.9}),n},tree(){let n=new tt;return n.bev=.07,n.box(0,0,0,.34,3,.34,"#7b6152",{tx:.7,tz:.7}),n.tint=1,n.blob(0,4.2,0,2.2,1.7,2.1,"#dcebcf",1,1),n.blob(1.3,4.3,-.6,1.2,1,1.2,Jt,6,1),n.blob(-.4,4.4,1.3,1.25,1.05,1.2,Jt,7,1),n.blob(.9,5.3,.5,1.5,1.25,1.5,"#f4fff0",3,1),n.blob(-1,4.9,-.7,1.3,1.1,1.3,"#e9f6e2",5,1),n},palm(){let n=new tt;n.bev=.07,n.cyl(0,0,0,.2,.13,7,6,"#94816b"),n.tint=1;for(let t=0;t<9;t++){let e=t/9*6.283,i=Math.cos(e),s=Math.sin(e),r=7,o=[i*1.5,r+.55,s*1.5],a=[i*2.9,r-.55,s*2.9],c=.34;for(let l of[1,-1]){let f=[0,r,0],u=[o[0]-s*c*l,o[1],o[2]+i*c*l],h=[o[0]+s*c*l,o[1],o[2]-i*c*l];n.quad(f,u,a,h,Jt)}}return n},pole(){let n=new tt;return n.bev=.07,n.box(0,0,0,.22,8.2,.22,"#a7a29a",{tx:.7,tz:.7}),n.box(0,7.2,0,.12,.12,1.7,"#8d877f"),n.box(0,6.4,0,.12,.12,1.2,"#8d877f"),n.box(.15,5,0,.3,.5,.34,"#c9c3b6"),n},lamp(){let n=new tt;return n.bev=.07,n.cyl(0,0,0,.1,.07,7.4,6,"#77767f"),n.box(.8,7.3,0,1.7,.08,.1,"#77767f"),n.box(1.6,7.18,0,.6,.12,.26,"#ffedb0"),n},tank(){let n=new tt;return n.bev=.07,n.cyl(0,0,0,.62,.62,1.3,10,"#4a4852",{cap:!1}),n.cyl(0,1.3,0,.62,.2,.3,10,"#5a5863"),n},stall(){let n=new tt;n.bev=.07,n.box(0,0,0,2.2,.95,1.3,"#8a6a4e"),n.box(0,.95,0,2.3,.06,1.4,"#c39a6b");for(let[t,e]of[[1,.6],[1,-.6],[-1,.6],[-1,-.6]])n.box(t,.95,e,.07,1.35,.07,"#7b5b45");n.tint=1,n.box(0,2.3,0,2.9,.1,2.1,Jt,{tx:.9}),n.tint=0,n.cyl(.5,1,.2,.17,.15,.3,8,"#c9ccc9");for(let t=0;t<5;t++)n.cyl(-.7+t*.22,1,.4,.05,.06,.14,6,"#e8c08a");return n.box(-.4,1.4,-.55,1.2,.6,.12,"#e2574c"),n.box(0,.42,1.5,2.2,.08,.34,"#a77b52"),n.box(-.9,0,1.5,.08,.42,.3,"#7b5b45"),n.box(.9,0,1.5,.08,.42,.3,"#7b5b45"),n.box(-.35,.5,1.5,.28,.6,.4,"#7a8fb0"),n.blob(-.35,1.28,1.5,.14,.17,.14,"#8a5a3c",1,0),n.box(.45,.5,1.5,.28,.6,.4,"#b7604f"),n.blob(.45,1.28,1.5,.14,.17,.14,"#6f4630",1,0),n},cart(){let n=new tt;return n.bev=.07,n.box(0,.7,0,1.7,.5,.95,"#e3b23c",{front:"#c33b4c"}),n.box(0,1.2,0,1.6,.42,.85,"#cfe0e6"),n.cyl(-.5,.36,.5,.36,.36,.05,12,"#5c5966",{axis:"z",capCol:"#cfc9b8"}),n.cyl(-.5,.36,-.55,.36,.36,.05,12,"#5c5966",{axis:"z",capCol:"#cfc9b8"}),n.box(.7,0,0,.08,.7,.08,"#7b5b45"),n.box(0,1.2,0,.06,1.2,.06,"#7b5b45"),n.tint=1,n.cyl(0,2.3,0,1.35,.05,.5,8,Jt),n.tint=0,n.blob(.2,1.7,.1,.35,.2,.3,"#e8c793",4,1),n}};Ar.head=In;for(let n in Ar)n!=="head"&&(qe[n]=Ar[n]);for(let n in ea)qe[n]=()=>{let t=new tt;return ea[n](t),t.tint=t.swing=0,t};var es={palm(){return qe.palm()},pole(){let n=new tt;return n.box(0,0,0,.22,8.2,.22,"#a7a29a",{tx:.7,tz:.7}),n.box(0,7.2,0,.12,.12,1.7,"#8d877f"),n},...iu,rick(){let n=new tt;n.box(.2,.3,0,2.2,.3,.8,"#4a4754"),n.tint=1,n.blob(-.62,1.35,0,.6,.72,.56,Jt,0,1),n.tint=0,n.box(-.62,.5,0,.8,.5,.9,"#c8324a"),n.box(.6,.8,0,.36,.95,.36,"#dfe7d6",{tx:.6,tz:.7});for(let[t,e]of[[1.35,0],[-.6,.6],[-.6,-.6]])n.cyl(t,.42,e-.03,.42,.42,.06,9,"#2b2830",{axis:"z",capCol:"#77747e"});return n},moto(){let n=new tt;return n.tint=1,n.box(0,.15,0,1.6,.55,.3,Jt),n.tint=0,n.box(-.2,.7,0,.4,.95,.4,"#4a6d8c"),n},person(){let n=new tt;return n.box(0,0,0,.34,.78,.34,"#4d5570"),n.tint=1,n.box(0,.74,0,.46,.72,.5,Jt,{tx:.6,tz:.6}),n.tint=0,n.box(0,1.44,0,.28,.36,.28,"#3a2a2a"),n},woman(){let n=new tt;return n.tint=1,n.box(0,0,0,.58,1.4,.58,Jt,{tx:.5,tz:.5}),n.box(-.02,1.4,0,.32,.36,.32,"#f0f0f0"),n.tint=0,n},student(){let n=new tt;return n.box(0,0,0,.32,.62,.32,"#33405f"),n.box(0,.6,0,.4,.56,.4,"#ffffff",{tx:.6,tz:.6}),n.box(0,1.14,0,.28,.33,.28,"#3a2a2a"),n},panjabi(){return es.person()},boy(){return es.person()},sir(){return es.person()},girl(){return es.woman()},tree(){let n=new tt;return n.box(0,0,0,.34,3,.34,"#7b6152"),n.tint=1,n.blob(0,4.3,0,2.4,2,2.3,Jt,1,0),n.blob(.4,5.3,0,1.7,1.5,1.7,"#f4fff0",3,0),n}};var yl={car:["\u09AA\u09CD\u09B0\u09BE\u0987\u09AD\u09C7\u099F \u0995\u09BE\u09B0","Private car",["\u0997","\u0995","\u0996"],42,4.4,5,1],micro:["\u09AE\u09BE\u0987\u0995\u09CD\u09B0\u09CB\u09AC\u09BE\u09B8","Microbus",["\u099A"],38,4.8,10,1],cng:["\u09B8\u09BF\u098F\u09A8\u099C\u09BF \u0985\u099F\u09CB\u09B0\u09BF\u0995\u09B6\u09BE","CNG auto-rickshaw",["\u09A5"],32,3,3,1.05],rick:["\u09B0\u09BF\u0995\u09B6\u09BE","Rickshaw",null,12,3,2,1.12],auto:["\u09AC\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09BF \u09B0\u09BF\u0995\u09B6\u09BE","Battery rickshaw",null,19,3,5,1.08],bus:["\u09B2\u09CB\u0995\u09BE\u09B2 \u09AC\u09BE\u09B8","Local bus",["\u09AC"],32,10,42,1],truck:["\u099F\u09CD\u09B0\u09BE\u0995","Truck",["\u099F"],28,7,2,1],moto:["\u09AE\u09CB\u099F\u09B0\u09B8\u09BE\u0987\u0995\u09C7\u09B2","Motorcycle",["\u09B2","\u09B9"],46,2,2,1.1],amb:["\u0985\u09CD\u09AF\u09BE\u09AE\u09CD\u09AC\u09C1\u09B2\u09C7\u09A8\u09CD\u09B8","Ambulance",["\u099B"],44,5.2,5,1]};var Cr=(n,t)=>()=>{let e=new tt;e.tint=0,n(e);for(let[i,s,r,o,a,c,l,f]of t)e.tint=f??1,e.blob(i,s,r,o,a,c,l,2+i*3,1);return e},aa=(n,t,e)=>i=>i.box(0,0,0,t,n,t,e),Cx={mango:Cr(aa(3,.4,"#7a604c"),[[0,4.7,0,2.2,1.9,2.15,"#b2d494"],[1.3,4.2,.6,1.3,1.05,1.3,"#a6c988"],[-1.1,4.1,-.6,1.4,1.1,1.4,"#a6c988"]]),krishna:Cr(aa(4,.34,"#8a7460"),[[0,4.7,0,2.9,.55,2.9,"#6f9a4d",0],[0,5.05,0,2.7,.55,2.7,"#e33d2a",0]]),neem:Cr(aa(4,.3,"#80695a"),[[0,5.5,0,1.5,1.3,1.5,"#c6dc9c"],[1,4.6,.4,1.3,1,1.3,"#b4cd8a"],[-.9,4.6,-.2,1.35,1,1.4,"#b4cd8a"]]),deb:Cr(aa(2,.26,"#8a7a68"),[[0,3.4,0,.95,2.2,.95,"#8fb87a"],[0,6.2,0,.6,2.6,.6,"#9cc487"]]),coco:Cr(n=>{n.box(.35,0,0,.24,7,.24,"#a08c74",{sh:.3})},[[.6,7,0,2.3,.5,2.3,"#a6c97c"]])};var su='"Hind Siliguri",sans-serif',ru=(n,t)=>{let e=Math.sin(t.r),i=Math.cos(t.r),s=i,r=-e,o=t.w/2,a=t.h/2,c=[0,0,1,t.dim?0:5];n.quad([t.x-s*o,t.y-a,t.z-r*o],[t.x+s*o,t.y-a,t.z+r*o],[t.x+s*o,t.y+a,t.z+r*o],[t.x-s*o,t.y+a,t.z-r*o],"#ffffff",{w:[c,c,c,c]})},ou=(n,t,e)=>{let i=new Xi(e);i.anisotropy=8;let s=_n({defs:{WIN:1,ROOM:1}});s.map=i;let r=n.build();r.setAttribute("uv",new ve(new Float32Array(t),2));let o=new ue(r,s);return o.frustumCulled=!1,o};function Xe(n,t,e,i,s,r,o=700){n.font=`${o} ${r}px ${su}`;let a=n.measureText(t).width;a>s&&(n.font=`${o} ${r*s/a}px ${su}`),n.fillText(t,e,i)}function Nn(n,t=1024,e=1024,i=90){let s=document.createElement("canvas");s.width=t,s.height=e;let r=s.getContext("2d");r.textAlign="center",r.textBaseline="middle";let o=new tt,a=[],c={},l=0,f=0;for(let u of n){let h=Math.min(t-4,Math.round(i*u.w/u.h)),d=[u.t,u.e,u.bg,h].join(),b=c[d];if(!b){if(l+h>t-2&&(l=0,f+=i+2),f+i>e){console.warn("sign sheet full",u.t);continue}r.save(),r.beginPath(),r.rect(l,f,h,i),r.clip(),r.fillStyle=u.bg,r.fillRect(l,f,h,i),r.fillStyle=u.fg,u.draw?u.draw(r,l,f,h,i):(Xe(r,u.t,l+h/2,f+i*(u.e?.38:.54),h-i*.3,i*(u.e?.5:.62)),u.e&&Xe(r,u.e,l+h/2,f+i*.78,h-i*.3,i*.24,600)),r.restore(),b=c[d]=[l/t,1-(f+i)/e,(l+h)/t,1-f/e],l+=h+2}for(let g of u.both?[u.r,u.r+Math.PI]:[u.r]){let p=u.both?.06:0;ru(o,{...u,r:g,x:u.x+Math.sin(g)*p,z:u.z+Math.cos(g)*p}),a.push(b[0],b[1],b[2],b[1],b[2],b[3],b[0],b[3])}}return ou(o,a,s)}var Ci=class{constructor(t,e,i){let s=this.c=document.createElement("canvas");s.width=t,s.height=e,this.g=s.getContext("2d"),this.g.textBaseline="middle";let r=new tt,o=[];for(let a of i)ru(r,a),o.push(0,0,1,0,1,1,0,1);this.mesh=ou(r,o,s),this.k=""}set(t,e){t!==this.k&&(this.k=t,this.g.save(),e(this.g,this.c.width,this.c.height),this.g.restore(),this.mesh.material.map.needsUpdate=!0)}};var Pr='"Hind Siliguri",sans-serif',Px='Galada,"Hind Siliguri",cursive',Gn="#1b1430",Vs=Math.PI*2,oi=n=>(t,e,i,s,r)=>{t.save();let o=r/200;t.translate(e,i),t.scale(o,o),t.lineJoin=t.lineCap="round",n(t,s/o),t.restore()},pt=(n,t,e,i=3.4,s=Gn)=>{let r=new Path2D(t);e&&(n.fillStyle=e,n.fill(r)),i&&(n.lineWidth=i,n.strokeStyle=s,n.stroke(r))},le=(n,t,e,i,s,r=3,o=Gn)=>{n.beginPath(),n.arc(t,e,i,0,Vs),s&&(n.fillStyle=s,n.fill()),r&&(n.lineWidth=r,n.strokeStyle=o,n.stroke())},Vn=(n,t,e,i,s,r,o,a=3)=>{n.beginPath(),n.ellipse(t,e,i,s,r,0,Vs),o&&(n.fillStyle=o,n.fill()),a&&(n.lineWidth=a,n.strokeStyle=Gn,n.stroke())},li=(n,t,e,i,s,r=0)=>{n.save(),n.translate(t,e),n.rotate(r),n.scale(i,i),s(),n.restore()},ai=(n,t,e,i,s,r=200)=>{let o=n.createLinearGradient(0,0,0,r);o.addColorStop(0,e),o.addColorStop(.6,i),o.addColorStop(1,s),n.fillStyle=o,n.fillRect(0,0,t,200)},wl=(n,t,e,i,s,r="#ffd34d")=>{for(let[o,a,c]of[[1,8,s],[.66,7,"#ffffff"],[.56,7,s]])for(let l=0;l<a;l++){let f=l/a*Vs+o;Vn(n,t+Math.cos(f)*i*.5*o,e+Math.sin(f)*i*.5*o,i*.46*o,i*.3*o,f,c,o===1?2.2:0)}le(n,t,e,i*.2,r,1.6)},Sl=(n,t,e,i,s,r="#1f9a55")=>li(n,t,e,1,()=>{pt(n,`M0 0Q${i*.5} ${-i*.42} ${i} 0Q${i*.5} ${i*.42} 0 0Z`,r,2.2),pt(n,`M${i*.1} 0L${i*.84} 0`,0,1.6,"#c9f0b0")},s),Dn=(n,t,e,i,s)=>li(n,t,e,i,()=>{for(let r of[-2.6,-1.9,-1.1,-.4,.5,2.4])Sl(n,Math.cos(r)*12,Math.sin(r)*12,34,r,r>0?"#167a45":"#27ac62");wl(n,0,0,24,s)}),ci=(n,t,e="#d81f3a",i="#ffd034")=>{n.lineWidth=16,n.strokeStyle=e,n.strokeRect(4,4,t-8,192);for(let s=12;s<t-4;s+=16)for(let r of[12,188])le(n,s,r,7,i,1.6);for(let s=28;s<180;s+=16)for(let r of[12,t-12])le(n,r,s,7,i,1.6);n.lineWidth=2.4,n.strokeStyle="#fff",n.strokeRect(21,21,t-42,158)},xn=(n,t,e,i,s,r,o={})=>{n.font=`${o.w||700} ${s}px ${o.f||Px}`,n.textAlign=o.a||"center",n.textBaseline="middle",n.lineWidth=s*.2,n.strokeStyle=o.c||Gn,n.strokeText(t,e,i),n.lineWidth=s*.1,n.strokeStyle="#fff",n.strokeText(t,e,i),n.fillStyle=r,n.fillText(t,e,i)},Lx=(n,t,e,i)=>{for(let[s,r,o]of[[0,0,16],[18,-6,19],[38,0,15]])le(n,t+s*i,e+r*i,o*i,"#fff",0)},Lr=(n,t,e,i,s=1)=>{pt(n,`M${t} ${e}Q${t+8*s} ${e-i*.5} ${t+3*s} ${e-i}`,0,9),pt(n,`M${t} ${e}Q${t+8*s} ${e-i*.5} ${t+3*s} ${e-i}`,0,5,"#a8693a");for(let r of[-2.9,-2.4,-1.7,-1.1,-.5,0])Sl(n,t+3*s,e-i,32,r,"#159a50")},_l=(n,t,e,i,s=1)=>li(n,t,e,i,()=>{n.scale(s,1);for(let[r,o,a]of[[104,13,13],[78,11,12],[52,8,11]])for(let c=0;c<o;c++){let l=-Math.PI*(.06+.88*c/(o-1)),f=Math.cos(l)*r,u=Math.sin(l)*r;pt(n,`M0 0L${f} ${u}`,0,3,"#0f6b46"),Vn(n,f,u,a*1.5,a,l,"#18a05c",2.2),Vn(n,f,u,a*.95,a*.66,l,"#ffc62e",0),Vn(n,f*1.01,u*1.01,a*.55,a*.42,l,"#1746c8",0)}pt(n,"M-22 26Q-30 -6 -8 -16Q-14 -46 2 -58Q18 -64 22 -48Q24 -40 16 -34Q26 0 14 26Q-4 40 -22 26Z","#1a4fd6"),pt(n,"M21 -50L38 -45L21 -41Z","#ffb01f",2.4),le(n,11,-49,4.2,"#fff",1.6),le(n,12,-49,1.8,Gn,0);for(let r of[-14,-4,6])pt(n,`M4 -60L${r} -80`,0,2.4),le(n,r,-82,4,"#ff4f7b",1.6);pt(n,"M-10 32L-14 52M6 33L8 52",0,4,"#ffb01f")}),au=(n,t,e,i)=>{le(n,t,e,i,"rgba(255,255,255,.2)",6),le(n,t,e,i,0,2.4,"#e9edf2");for(let s=0;s<10;s++){let r=s/10*Vs;pt(n,`M${t} ${e}L${t+Math.cos(r)*i} ${e+Math.sin(r)*i}`,0,1.4,"#e9edf2")}le(n,t,e,i*.16,"#ffd034",2)},cu=(n,t,e,i,s)=>li(n,t,e,i,()=>{pt(n,"M-34 -8L56 -8L78 -44M56 -8L40 -40L74 -36M40 -40L34 -46",0,7),pt(n,"M-34 -8L56 -8L78 -44M56 -8L40 -40L74 -36M40 -40L34 -46",0,3,"#ff5a3c"),au(n,-40,0,27),au(n,88,0,27),pt(n,"M-84 -34Q-86 -20 -70 -18L-14 -18Q-4 -20 -6 -34Z","#1d8f5a"),pt(n,"M-86 -36Q-96 -92 -50 -100Q-20 -104 -8 -78L-26 -74Q-40 -84 -58 -66L-62 -36Z","#e6285a");for(let r=0;r<4;r++)pt(n,`M${-80+r*6} ${-42-r*4}Q${-78+r*8} ${-78-r*3} ${-46+r*9} ${-92+r*4}`,0,2.4,["#ffd034","#fff","#45d08a","#ffd034"][r]);pt(n,"M-60 -36L-14 -36L-14 -30L-60 -30Z","#ffd034",2.4),wl(n,-46,-26,9,"#ff4f7b"),s&&s(),pt(n,"M66 -42L78 -52M78 -44L88 -58",0,4)}),lu=(n,t,e,i)=>li(n,t,e,i,()=>{pt(n,"M-20 34Q-30 0 0 -2Q30 0 20 34Z","#fff"),pt(n,"M-26 -22A10 10 0 1 1 -12 -32M26 -22A10 10 0 1 0 12 -32","#ff9a1f"),Vn(n,0,-14,27,24,0,"#ff9a1f"),Vn(n,0,-4,15,11,0,"#fff",2),pt(n,"M0 -36L0 -26M-9 -35L-7 -26M9 -35L7 -26M-27 -14L-17 -12M-26 -6L-17 -7M27 -14L17 -12M26 -6L17 -7",0,3.4);for(let s of[-10,10])le(n,s,-18,5.4,"#fff",2),le(n,s+1,-18,2.4,Gn,0);pt(n,"M-4 -9L4 -9L0 -5Z",Gn,0),pt(n,"M0 -5Q-5 2 -10 -2M0 -5Q5 2 10 -2",0,2.2)}),Ix=(n,t,e,i)=>{let s=Math.round(i/92);for(let r=0;r<s;r++){let o=t+r*92;pt(n,`M${o} ${e}h88v-44${r===s-1?"h-1Q"+(o+70)+" "+(e-46)+" "+(o+58)+" "+(e-46):"h-20"}H${o}Z`,"#f2f6f4"),n.fillStyle="#0e8a50",n.fillRect(o+2,e-13,84,7),n.fillStyle="#d8262e",n.fillRect(o+2,e-5,84,3);for(let a=0;a<4;a++)o+8+a*20+14<o+(r===s-1?70:88)&&pt(n,`M${o+8+a*20} ${e-36}h14v16h-14z`,"#37a7d8",2.2)}},Nx=[oi((n,t)=>{ai(n,t,"#ff6a3d","#ffb23c","#ffe58a"),le(n,t/2,96,84,"#ffef9e",0);for(let e=0;e<24;e++){let i=e/24*Vs;pt(n,`M${t/2+Math.cos(i)*88} ${96+Math.sin(i)*88}L${t/2+Math.cos(i-.07)*520} ${96+Math.sin(i-.07)*520}L${t/2+Math.cos(i+.07)*520} ${96+Math.sin(i+.07)*520}Z`,"rgba(255,240,170,.45)",0)}_l(n,170,128,.98),_l(n,t-170,128,.98,-1),xn(n,"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6",t/2,92,104,"#e0203c"),xn(n,"\u09B8\u09AC \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u098F\u0996\u09BE\u09A8\u09C7 \u09AE\u09C7\u09B2\u09C7",t/2,158,30,"#1746c8",{f:Pr});for(let e of[320,t-320])Dn(n,e,160,.8,"#ff3f74");ci(n,t)}),oi((n,t)=>{ai(n,t,"#1f55d8","#5ab4f2","#c9f0ff"),le(n,800,62,34,"#ffd034");for(let[e,i,s]of[[110,48,1],[330,40,.8],[610,46,1.1]])Lx(n,e,i,s);n.fillStyle="#26a35c",n.fillRect(0,158,t,42);for(let e=0;e<9;e++){let i=60+e*105,s=40+e*37%34;pt(n,`M${i} 160v${-s}h56v${s}z`,["#ffb13d","#ff6a8a","#7ad0c0","#ffe07a","#b58cf0"][e%5]);for(let r=0;r<3;r++)for(let o=0;o<2;o++)pt(n,`M${i+7+r*16} ${168-s+o*17}h9v9h-9z`,"#fff3c4",1.6)}pt(n,`M-10 126H${t+10}v13H-10Z`,"#d9d5c8");for(let e=80;e<t;e+=170)pt(n,`M${e} 139h26l-6 12v38h-14v-38z`,"#e9e5d8");Ix(n,150,125,640),Dn(n,70,160,.9,"#ffd034"),Dn(n,t-70,160,.9,"#ff3f74"),xn(n,"\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u09A5\u09C7\u0995\u09C7 \u09AE\u09A4\u09BF\u099D\u09BF\u09B2",t/2-20,42,34,"#ffd034",{f:Pr}),ci(n,t,"#0f8a50","#ffd034")}),oi((n,t)=>{ai(n,t,"#0f8f7a","#4fd0a0","#f6f0a0"),n.fillStyle="#6a3fa8",n.fillRect(0,166,t,34);for(let e=20;e<t;e+=66)pt(n,`M${e} 184h34`,0,5,"#ffd034");Lr(n,90,168,104),Lr(n,t-96,168,112,-1);for(let[e,i]of[[230,"#ff3f74"],[770,"#ffd034"]])Dn(n,e,150,.85,i);cu(n,470,142,1.02,()=>{lu(n,40,-66,.78);for(let[e,i,s]of[[-46,"#ffffff",1],[-24,"#c98a4a",0]])Vn(n,e,-44,11,13,0,i,2.6),le(n,e,-62,11,i,2.6),s?pt(n,`M${e-10} -66l-1 -12l9 6M${e+10} -66l1 -12l-9 6`,i,2.4):pt(n,`M${e-9} -68q-9 4 -6 15M${e+9} -68q9 4 6 15`,0,5,"#8a5a2a"),le(n,e-4,-63,1.9,Gn,0),le(n,e+5,-63,1.9,Gn,0),pt(n,`M${e-3} -57q3.500 3 7 0`,0,1.8)}),xn(n,"\u09AE\u09BE\u09AE\u09BE, \u09AF\u09BE\u0987\u09AC\u09C7\u09A8?",660,58,46,"#ff2f5e"),xn(n,"\u09A6\u09B6 \u099F\u09BE\u0995\u09BE \u09AC\u09C7\u09B6\u09BF \u09A6\u09BF\u09AE\u09C1",660,100,26,"#1746c8",{f:Pr}),ci(n,t,"#6a3fa8","#45d08a")}),oi((n,t)=>{ai(n,t,"#1b1550","#4a2fa0","#e8508a");for(let e=0;e<40;e++)le(n,e*137%t,24+e*53%70,1.6,"#fff",0);for(let e of[120,t-120]){pt(n,`M${e-8} 168L${e-4} 62h8L${e+8} 168z`,"#9aa6c0"),pt(n,`M${e-34} 30h68v34h-68z`,"#fff6c0");for(let i=0;i<4;i++)for(let s=0;s<2;s++)le(n,e-25+i*17,39+s*16,6,"#ffd034",1.6)}pt(n,`M0 168Q${t/2} 128 ${t} 168V200H0Z`,"#1f9a50"),pt(n,`M${t/2-150} 176h300v12h-300z`,"#e0c48a");for(let e of[-1,1])for(let i of[-8,0,8])pt(n,`M${t/2+e*130+i} 178v-34`,0,5,"#ffd034");li(n,t/2-40,178,1.16,()=>{pt(n,"M-14 0L-8 -34L8 -34L16 0",0,13),pt(n,"M-14 0L-8 -34L8 -34L16 0",0,8,"#0f8a50"),pt(n,"M-12 -34Q-16 -70 2 -72Q18 -70 14 -34Z","#0f8a50"),pt(n,"M-13 -52h27",0,6,"#e0282e"),le(n,2,-84,12,"#8a5a36"),pt(n,"M-11 -86A13 13 0 0 1 15 -88L24 -84L14 -82Z","#e0282e"),pt(n,"M10 -64L34 -82L46 -76",0,11),pt(n,"M10 -64L34 -82L46 -76",0,7,"#8a5a36"),pt(n,"M44 -70L84 -112L92 -104L52 -64Z","#f2d08a")}),le(n,t/2+176,52,11,"#e0282e"),pt(n,`M${t/2+60} 96Q${t/2+110} 60 ${t/2+160} 54`,0,4,"#ffd034"),xn(n,"\u099B\u0995\u09CD\u0995\u09BE!",t/2-210,84,74,"#ffd034"),xn(n,"\u09AE\u09BE\u09A0 \u09AA\u09BE\u09B6\u09C7\u0987",t/2+230,108,30,"#fff",{f:Pr,c:"#1b1550"}),ci(n,t,"#e0282e","#fff")}),oi((n,t)=>{ai(n,t,"#ff3f74","#ff9a5a","#ffe58a");for(let e=0;e<9;e++)pt(n,`M${t*e/9} 0L${t*(e+.5)/9} 0L${t/2} 210Z`,"rgba(255,255,255,.16)",0);Vn(n,270,146,150,34,0,"#fff"),Vn(n,270,140,128,25,0,"#e8f2f6",2);for(let[e,i]of[[180,134],[232,146],[290,148],[346,136],[210,116],[264,122],[322,118],[240,98],[296,100]])le(n,e,i,23,"#f0b04a"),Vn(n,e+2,i-9,13,8,-.1,"#5a3a22",2),le(n,e+4,i-11,4,"#4fb84a",0),le(n,e-5,i-9,3,"#e8362c",0),pt(n,`M${e-16} ${i-4}q3 12 12 16`,0,2.6,"#ffe2a0");li(n,560,150,1,()=>{pt(n,"M-34 -62L-26 28H26L34 -62Z","rgba(255,255,255,.8)"),pt(n,"M-31 -40L-25 25H25L31 -40Z","#c8763a",2);for(let e of[-12,4,18])pt(n,`M${e} -72q-9 -12 0 -22q9 -10 0 -22`,0,4.4,"#fff")}),xn(n,"\u099D\u09BE\u09B2 \u09AC\u09C7\u09B6\u09BF, \u09AE\u09BE\u09AE\u09BE!",770,74,44,"#ffd034"),xn(n,"\u099F\u0995 \u0986\u09B2\u09BE\u09A6\u09BE",770,118,34,"#fff",{f:Pr,c:"#b3203c"}),Dn(n,70,60,.8,"#8f4fe0"),Dn(n,660,156,.8,"#ffd034"),Dn(n,t-70,156,.8,"#8f4fe0"),ci(n,t,"#8f2f63","#ffd034")}),oi((n,t)=>{ai(n,t,"#ff8a3d","#ffd98a","#fff0b8",120),le(n,520,98,40,"#ff4f3c"),n.fillStyle="#2f9ad8",n.fillRect(0,108,t,92);for(let e=0;e<22;e++)pt(n,`M${e*97%t} ${120+e*31%66}q14 -7 28 0`,0,2.6,"#bfe8ff");pt(n,"M470 112h100M484 126h72M500 140h40",0,5,"#ffb23c"),pt(n,"M0 112Q90 84 230 110L210 200H0Z","#2fae5c"),pt(n,`M${t} 106Q${t-120} 84 ${t-250} 112L${t-200} 200H${t}Z`,"#2fae5c"),Lr(n,60,120,78),Lr(n,104,124,62),Lr(n,t-60,118,82,-1),pt(n,`M${t-190} 128v-30h64v30z`,"#e8b060"),pt(n,`M${t-204} 100l46 -30l46 30z`,"#b5653a"),li(n,400,158,1,()=>{pt(n,"M-90 -4Q0 34 96 -14Q60 26 0 26Q-60 26 -90 -4Z","#7a3f22"),pt(n,"M-30 8Q-28 -28 6 -28Q36 -28 36 6Z","#e0a04a"),pt(n,"M2 -26L2 -104",0,4),pt(n,"M4 -102Q66 -74 6 -32Z","#e0282e"),pt(n,"M4 -84Q40 -70 5 -54Z","#ffd034",0),le(n,70,-34,7,"#8a5a36",2.4),pt(n,"M70 -26L66 -6",0,9,"#1746c8")}),xn(n,"\u09AC\u09BE\u09A1\u09BC\u09BF \u09AF\u09BE\u09AC\u09CB \u0995\u09AC\u09C7?",690,60,42,"#1746c8"),Dn(n,250,170,.8,"#ff3f74"),Dn(n,t-280,170,.7,"#ffd034"),ci(n,t,"#1746c8","#ffd034")})];Nx.wall=[oi((n,t)=>{ai(n,t,"#e8285a","#ff8a3d","#ffd98a"),le(n,t/2,92,62,"#ffe58a",0),_l(n,t/2,116,.9),xn(n,"\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0",t/2,168,46,"#1746c8");for(let e of[58,t-58])Dn(n,e,58,.8,"#ffd034"),Dn(n,e,146,.8,"#ff3f74");ci(n,t,"#1746c8","#ffd034")}),oi((n,t)=>{ai(n,t,"#1b1550","#6a3fa8","#ff6a8a"),le(n,t-90,62,26,"#fff3b0");for(let e=0;e<26;e++)le(n,28+e*83%(t-56),28+e*41%70,1.5,"#fff",0);for(let e=0;e<6;e++){let i=26+e*(t-52)/6,s=38+e*29%36;pt(n,`M${i} 180v${-s}h${(t-70)/6}v${s}z`,["#2f3f8a","#8f2f63","#1f6f7a"][e%3]);for(let r=0;r<3;r++)for(let o=0;o<2;o++)pt(n,`M${i+7+r*15} ${186-s+o*15}h8v8h-8z`,"#ffd034",1.4)}cu(n,t/2-8,156,.74,()=>lu(n,40,-64,.74)),xn(n,"\u09B0\u09BE\u09A4\u09C7\u09B0 \u09A6\u09B6 \u09A8\u09AE\u09CD\u09AC\u09B0",t/2,46,36,"#ffd034"),ci(n,t,"#ff3f74","#45d08a")}),oi((n,t)=>{ai(n,t,"#0f8f7a","#7ad8b0","#fff0b0"),wl(n,t/2,90,74,"#ff3f74");for(let e=0;e<8;e++){let i=e/8*Vs+.2;Sl(n,t/2+Math.cos(i)*60,90+Math.sin(i)*52,46,i,e%2?"#12804a":"#24a862")}for(let[e,i]of[[74,1],[t-74,-1]])li(n,e,108,1,()=>{n.scale(i,1),pt(n,"M-34 24Q-40 -14 0 -18Q28 -20 34 0L52 -8Q48 26 10 34Q-18 38 -34 24Z","#ffd034"),le(n,24,-14,15,"#ffd034"),pt(n,"M38 -16l16 4l-15 6z","#ff5a3c",2.4),le(n,28,-18,3,Gn,0),pt(n,"M-20 8Q0 26 14 4Q-4 -2 -20 8Z","#1746c8",2.4)});xn(n,"\u09AD\u09BE\u09B2\u09CB \u09A5\u09BE\u0995\u09C1\u09A8",t/2,170,38,"#e0203c"),ci(n,t,"#ff5a3c","#fff")})];var wt=(n,t,e,i,s)=>[n,t,e,i,s],Dx=[wt(-22,-5,"\u09AD\u09CB\u099C\u09A8 \u09AC\u09BE\u09A1\u09BC\u09BF \u09B9\u09CB\u099F\u09C7\u09B2 \u098F\u09A8\u09CD\u09A1 \u09B0\u09C7\u09B8\u09CD\u099F\u09C1\u09B0\u09C7\u09A8\u09CD\u099F","Vojon Bari Hotel & Restaurant","Restaurant"),wt(-22,15,"\u09B9\u09BE\u099C\u09C0 \u09AC\u09BF\u09B0\u09BF\u09AF\u09BC\u09BE\u09A8\u09C0 \u09B9\u09BE\u0989\u099C","Haji Biryani House","Restaurant"),wt(-18,24,"\u09AD\u09BE\u0987\u09AC\u09CD\u09B0\u09C7\u09A8\u09CD\u099F","Vibrant","Shoes"),wt(-25,30,"\u09A8\u09CD\u09AF\u09BE\u099A\u09BE\u09B0\u09BE\u09B2 \u0986\u0987\u099F\u09C7\u09AE \u09AC\u09BF\u09A1\u09BF","Natural Item BD","Cosmetics"),wt(-42,8,"\u09B0\u09B9\u09BF\u09AE \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09A8\u09BF\u0995\u09CD\u09B8","Rahim Electronics","Electronics"),wt(-17,48,"\u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6 \u0986\u0987\u099F\u09BF \u0987\u09A8\u09B8\u09CD\u099F\u09BF\u099F\u09BF\u0989\u099F","Bangladesh IT Institute","Coaching"),wt(-35,56,"\u09AC\u09BF\u09B8\u09BF\u098F\u09B8 \u0993\u09B0\u09BE\u0995\u09B2","BCS Oracle","Coaching"),wt(-42,52,"\u0987\u09AE\u09AA\u09CD\u09B0\u09BF\u09A8\u09CD\u099F \u09AC\u09BF\u09A1\u09BF","Imprintbd","Photocopy"),wt(-83,48,"\u09AE\u09C3\u09A7\u09BE \u09A1\u09CD\u09B0\u09BE\u0997\u09B8","Mridha Drugs","Pharmacy"),wt(-145,47,"\u09A8\u09CD\u09AF\u09BE\u09B6\u09A8\u09BE\u09B2 \u09B9\u09C7\u09B2\u09A5\u0995\u09C7\u09AF\u09BC\u09BE\u09B0 \u09A8\u09C7\u099F\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u0995","National Healthcare Network","Pharmacy"),wt(-185,57,"\u09AC\u09BF\u099F\u09C1\u0989\u0987\u09A8","B2win","Clothes"),wt(-161,56,"\u09B8\u09BF\u09A6\u09CD\u09A6\u09BF\u0995 \u09AE\u09CB\u099F\u09B0\u09B8","Siddique Motors","Motorcycles"),wt(-110,55,"\u09AE\u09BE\u09AE\u09C1\u09A8 \u09AE\u09CB\u099F\u09B0\u09B8 \u098F\u09A8\u09CD\u09A1 \u09AC\u09BE\u0987\u0995 \u098F\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C","Mamun Motors & Bike Accessories","Motorcycles"),wt(25,9,"\u099C\u09C7\u09A1 \u099F\u09C7\u0995 \u09B8\u09B2\u09BF\u0989\u09B6\u09A8","Z Tech Solution","Computers"),wt(38,35,"\u09AE\u09BF\u0989\u099C\u09BF\u0995 \u09AA\u09AF\u09BC\u09C7\u09A8\u09CD\u099F","Music Point","Shop"),wt(40,-3,"\u09B8\u09BE\u0987\u09A6 \u0993\u09AF\u09BC\u09BE\u099A","Sayed Watch","Watches"),wt(47,0,"\u0985\u09AA\u099F\u09BF\u0995\u09B8 \u09B9\u09BF\u0989\u09AE\u09CD\u09AF\u09BE\u09A8","Optics Human","Optician"),wt(47,13,"\u099F\u09BF\u098F\u09B8 \u09B8\u09CD\u09AA\u09CB\u09B0\u09CD\u099F\u09B8","Ts Sports","Sports goods"),wt(49,54,"\u09A8\u0995\u09BF\u09AF\u09BC\u09BE \u09B8\u09CD\u099F\u09CB\u09B0","Nokia Store","Mobile phones"),wt(54,44,"\u0986\u09AF\u09BC\u09A8 \u098F\u09A8\u09CD\u099F\u09BE\u09B0\u09AA\u09CD\u09B0\u09BE\u0987\u099C","Ayon Enterprise","Electronics"),wt(56,37,"\u098F\u0986\u09B0 \u0995\u09AE\u09CD\u09AA\u09BF\u0989\u099F\u09BE\u09B0\u09B8","AR Computers","Computers"),wt(62,50,"\u0995\u09CB\u09AF\u09BC\u09BE\u09B2\u09BF\u099F\u09BF \u09AE\u09CD\u09AF\u09BE\u0995","Quality Mac","Computers"),wt(65,6,"\u09AE\u09A8\u09BF \u09AE\u09C1\u0995\u09CD\u09A4\u09BE \u09AA\u09CD\u09B2\u09BE\u099C\u09BE","Moni Mukta Plaza","Department store"),wt(100,-10,"\u0986\u0987\u099F\u09BF \u0997\u09CD\u09AF\u09BE\u09B2\u09BE\u09B0\u09BF","IT Gallery","Computers"),wt(108,44,"\u098F\u09B8\u098F\u09B8 \u0995\u09AE\u09CD\u09AA\u09BF\u0989\u099F\u09BE\u09B0","SS Computer","Computers"),wt(89,56,"\u09A6\u09C7\u0993\u09AF\u09BC\u09BE\u09A8 \u09AE\u09BE\u09B0\u09CD\u0995\u09C7\u099F","Dewan Market","Department store"),wt(111,38,"\u09AC\u09C7\u09B8\u09CD\u099F \u09B2\u09CD\u09AF\u09BE\u09AA\u099F\u09AA \u0997\u09CD\u09AF\u09BE\u09B2\u09BE\u09B0\u09BF","Best Laptop Gallery","Computers"),wt(136,21,"\u0987\u09B8\u09B2\u09BE\u09AE\u09BF\u09AF\u09BC\u09BE \u09B2\u09BE\u0987\u09AC\u09CD\u09B0\u09C7\u09B0\u09BF","Islamia Library","Books"),wt(141,54,"\u098F\u09B6\u09BF\u09AF\u09BC\u09BE \u09B2\u09BE\u0987\u09AC\u09CD\u09B0\u09C7\u09B0\u09BF","Asia Library","Books"),wt(144,1,"\u0987\u0989\u09B0\u09CB\u09AA\u09BF\u09AF\u09BC\u09BE\u09A8 \u0986\u0987\u099F\u09BF \u0987\u09A8\u09B8\u09CD\u099F\u09BF\u099F\u09BF\u0989\u099F","European IT Institute","Coaching"),wt(150,10,"\u09B8\u09C1\u09AC\u09B0\u09CD\u09A3\u09BE \u09AA\u09CD\u09B0\u09BF\u09A8\u09CD\u099F\u09BE\u09B0\u09CD\u09B8","Suborna Printers","Photocopy"),wt(159,25,"\u0987\u0995\u09CB \u09A1\u09BF\u099C\u09BF\u099F\u09BE\u09B2 \u09AA\u09CD\u09B0\u09BF\u09A8\u09CD\u099F\u09BF\u0982","Eco Digital Printing","Photocopy"),wt(163,-6,"\u09A1\u09C7\u0987\u09B2\u09BF \u09B6\u09AA\u09BF\u0982","Daily Shopping","Supermarket"),wt(173,-5,"\u09A1\u09CD\u09B0\u09C7\u09B8 \u0995\u09CB\u09A1","Dress Code","Clothes"),wt(251,23,"\u0995\u09CD\u09B0\u0995\u09CD\u09B8 \u09B6\u09AA","Crox Shop","Shoes"),wt(63,-50,"\u0986\u09B2\u09AA\u09A8\u09BE \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u09B9\u09BE\u0989\u099C","Alpona Fashion House","Boutique"),wt(78,-52,"\u09A5\u09CD\u09B0\u09BF \u09AB\u099F\u09CB\u09B9\u09BE\u099F \u09A1\u09BF\u099C\u09BF\u099F\u09BE\u09B2 \u0995\u09BE\u09B2\u09BE\u09B0 \u09B2\u09CD\u09AF\u09BE\u09AC","Thr Photohat Digital Colour Lab","Photo studio"),wt(60,30,"\u099F\u09C1\u09AF\u09BC\u09C7\u09A8\u09CD\u099F\u09BF \u0993\u09AF\u09BC\u09BE\u09A8 \u099F\u09C7\u0995\u09A8\u09CB\u09B2\u099C\u09BF","21 Technology","Electronics"),wt(24,78,"\u0986\u0987\u099F\u09C7\u09B2 \u0985\u09AB\u09BF\u09B6\u09BF\u09AF\u09BC\u09BE\u09B2 \u09B8\u09CD\u099F\u09CB\u09B0","itel Official Store","Mobile phones"),wt(45,72,"\u09B6\u09C7\u09AB\u09B8 \u098F\u09A8\u09CD\u09A1 \u0995\u09CD\u09B0\u09BE\u09AB\u099F\u09B8","Chef\u2019s and Crafts","Restaurant"),wt(52,82,"\u0987\u0989\u09B8\u09BF\u09B8\u09BF \u09AE\u09BF\u09B0\u09AA\u09C1\u09B0","UCC Mirpur","Coaching"),wt(60,92,"\u09B8\u09CD\u0995\u09BF\u09B2 \u0986\u09AA \u09AE\u09CB\u09AC\u09BE\u0987\u09B2 \u099F\u09CD\u09B0\u09C7\u09A8\u09BF\u0982 \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0","Skill UP Mobile Training Center","Coaching"),wt(54,104,"\u0986\u09B2\u09CD\u099F\u09BF\u09AE\u09C7\u099F \u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u09B2\u09BE\u0987\u09AB","Ultimate Organic Life","Department store"),wt(62,108,"\u09A1\u09BF\u09AB\u09C7\u09A8\u09CD\u09B8 \u0995\u09C7\u09AF\u09BC\u09BE\u09B0","Defence Care","Coaching"),wt(14,124,"\u09B8\u09C1\u0987\u099F\u09B8 \u09B2\u09BE\u09AD\u09BE\u09B0","Sweets Lover","Sweets"),wt(28,146,"\u09B9\u09CB\u09B8\u09C7\u09A8 \u09AA\u09C7\u0987\u09A8\u09CD\u099F \u0993 \u09B9\u09BE\u09B0\u09CD\u09A1\u0993\u09AF\u09BC\u09CD\u09AF\u09BE\u09B0","Hossain Paint & Hardware","Hardware"),wt(26,156,"\u09A1\u09BF\u098F\u0987\u099A\u098F\u09B2 \u098F\u0995\u09CD\u09B8\u09AA\u09CD\u09B0\u09C7\u09B8 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8 \u09AA\u09AF\u09BC\u09C7\u09A8\u09CD\u099F","DHL Express Service Point","Shop"),wt(72,104,"\u09B9\u09BE\u0993\u09B2\u09BE\u09A6\u09BE\u09B0 \u09AC\u09BF\u09B0\u09BF\u09AF\u09BC\u09BE\u09A8\u09BF \u09B9\u09BE\u0989\u099C","Howladar Biriyani House","Restaurant"),wt(-4,-220,"\u0995\u09BF\u0989\u09B0 \u098F\u09A8\u09CD\u09A1 \u09AA\u09CD\u09B0\u09C7\u09B8\u09BF\u09A1\u09C7\u09A8\u09CD\u099F \u09AB\u09BE\u09B0\u09CD\u09AE\u09C7\u09B8\u09BF","Cure and President Pharmacy","Pharmacy"),wt(2,-206,"\u0986\u09B2\u09CB\u0995 \u09B9\u09C7\u09B2\u09A5\u0995\u09C7\u09AF\u09BC\u09BE\u09B0","Aalok Healthcare","Pharmacy"),wt(8,-180,"\u09AB\u09CD\u09B0\u09C7\u09B6 \u09B8\u09C1\u09AA\u09BE\u09B0 \u09AE\u09BE\u09B0\u09CD\u099F","Fresh Super Mart, Mirpur 10","Supermarket"),wt(296,0,"\u0996\u09BE\u09A8 \u09AC\u09BF\u09B0\u09BF\u09AF\u09BC\u09BE\u09A8\u09BF \u09B9\u09BE\u0989\u099C","Khan Briani House","Restaurant"),wt(300,-14,"\u09AC\u09CB\u0997\u09BE\u09B8","BHOGAS","Clothes"),wt(320,-10,"\u09B9\u09CB\u09AA \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u099F \u09AE\u09BE\u09B0\u09CD\u0995\u09C7\u099F","Hope Street Market","Clothes"),wt(285,24,"\u0997\u09CB\u09B2\u09CD\u09A1\u09C7\u09A8 \u09AA\u09BE\u09B0\u09CD\u0995 \u099A\u09BE\u0987\u09A8\u09BF\u099C","Golden Park Chinese Restaurant","Restaurant"),wt(322,42,"\u098F\u0995\u09C1\u09B6\u09C7 \u099F\u09BE\u0993\u09AF\u09BC\u09BE\u09B0","Ekushey Tower","Department store"),wt(318,36,"\u09B2\u09BE\u099C\u09AB\u09BE\u09B0\u09CD\u09AE\u09BE","Lazz Pharma","Pharmacy"),wt(98,226,"\u0987\u09AF\u09BC\u09BE\u099B\u09BF\u09A8 \u099F\u09BE\u0987\u09B2\u09B8 \u098F\u09A8\u09CD\u09A1 \u09B8\u09CD\u09AF\u09BE\u09A8\u09BF\u099F\u09BE\u09B0\u09C0 \u0997\u09CD\u09AF\u09BE\u09B2\u09BE\u09B0\u09C0","Yasin Tiles & Sanitary Gallery","Hardware"),wt(92,216,"\u09AD\u09C7\u09A8\u09BE\u09B8 \u09B8\u09BF\u09B0\u09BE\u09AE\u09BF\u0995\u09BE","Venus Ceramica","Hardware"),wt(118,252,"\u09AF\u09AE\u09C1\u09A8\u09BE \u09AC\u09CD\u09AF\u09BE\u0982\u0995","Jamuna Bank","Bank")];var Ux=n=>{let t=0,e=0;return n.flatMap(([i,s])=>{let r=[Math.round(i*2)-t,Math.round(s*2)-e];return t+=r[0],e+=r[1],r})},Ox=[[[-137,-3],[-55,-22.5],[-57,-30],[-64,-30],[-96,-25],[-114,-22],[-138,-12]],[[-66,-80],[-124,-69],[-131,-87],[-70,-102]],[[-52,-24.5],[-39,-29.5],[-44,-50],[-51,-56],[-63,-93],[-74,-90],[-68,-64],[-56,-48],[-57,-33]]].map(n=>["park",Ux(n)]);var ca=(n,t,e,i,s,r,o)=>{let a=un(t,e/2),c=un(t,-e/2),l=Math.random(),f=Math.random(),u=Math.random();for(let h=0;h<t.length-1;h++){let d=a[h],b=c[h],g=a[h+1],p=c[h+1];n.quad([d[0],s,d[1]],[b[0],s,b[1]],[p[0],s,p[1]],[g[0],s,g[1]],r,{id:l}),n.quad([b[0],i,b[1]],[p[0],i,p[1]],[p[0],s,p[1]],[b[0],s,b[1]],o||r,{id:f}),n.quad([g[0],i,g[1]],[d[0],i,d[1]],[d[0],s,d[1]],[g[0],s,g[1]],o||r,{id:f}),n.quad([b[0],i,b[1]],[d[0],i,d[1]],[g[0],i,g[1]],[p[0],i,p[1]],o||r,{id:u})}};var Gs=12.1,he=[4.6,16.2];function fu(n,t,e,i,s){let r=s.a,o=s.b,a=Math.hypot(o[0]-r[0],o[1]-r[1]),c=Math.atan2(-(o[1]-r[1]),o[0]-r[0]),l=(r[0]+o[0])/2,f=(r[1]+o[1])/2;n.at(l,f).xf(l,0,f,c),i.at(l,f).xf(l,0,f,c);let u=a/2-2,h="#f7f5ee";for(let v=-u+6;v<=u-5;v+=13.4){for(let x of[12.1,0,-12.1]){let M=l+v*Math.cos(c)+x*Math.sin(c),S=f-v*Math.sin(c)+x*Math.cos(c);t.road(M,S)[0]<.8||(t.posts.push([M,S,.95]),n.cyl(v,0,x,.75,.75,6.6,10,"#e6e2d6"))}n.box(v,5.8,0,1.4,1,25.6,"#e6e2d6")}n.box(0,6.7,0,u*2-6,.7,25,h,{top:"#eef0ee"});let d=u-27.6;for(let v of[1,-1]){for(let[x,M]of[[-u+4,-d-1.7],[-d+1.7,d-1.7],[d+1.7,u-4]])n.box((x+M)/2,7.4,v*12.1,M-x,1.05,.3,"#1f8a55"),n.box((x+M)/2,8.45,v*12.1,M-x,.1,.4,"#dfe6e2");for(let x=-u+4;x<=u-3.9;x+=(u*2-8)/26)Math.abs(Math.abs(x)-d)>1.75&&n.box(x,7.4,v*12.1,.16,3.4,.2,"#dfe6e2");for(let x of[d+1.7,d-1.7,-d+1.7,-d-1.7])n.box(x,7.4,v*12.1,.22,3.4,.3,"#1f8a55");n.box(0,10.7,v*11.9,u*2-6,.8,1,h);for(let[x,M]of[[-u+4,-d-1.7],[-d+1.7,d-1.7],[d+1.7,u-4]])i.quad([x,8.55,v*12.1],[M,8.55,v*12.1],[M,10.7,v*12.1],[x,10.7,v*12.1],"#9fd3dc",{n:[0,0,v]})}for(let v of[1,-1])n.box(v*(u-4),7.4,0,.4,3.3,24,h);for(let v of[1,-1]){let x="#ece8dc",M="#f3f1ea",S=.2+v*.03,w=(L,y,E,N)=>n.box((L+y)/2,11.5,v*(E+N)/2,y-L,1.4,N-E,x,{top:M,topId:S}),_=u-4;w(-_,_,4.4,7.2),w(-_,_,9.2,12),w(-_,-he[1],7.2,9.2),w(-he[0],he[0],7.2,9.2),w(he[1],_,7.2,9.2),n.box(0,12.905,v*5.5,u*2-10,.03,.45,"#f6cb4f");for(let L=-u+4;L<=u-3.9;L+=(u*2-8)/26)n.box(L,12.9,v*11.9,.1,1.75,.12,"#e9efee");i.quad([-u+4,12.95,v*11.9],[u-4,12.95,v*11.9],[u-4,14.6,v*11.9],[-u+4,14.6,v*11.9],"#a5dbe2",{n:[0,0,v]}),n.box(0,14.6,v*11.9,u*2-8,.09,.16,"#1f8a55")}for(let v=-u+8;v<=u-7;v+=13.4)for(let x of[1,-1])n.box(v,12.9,x*10.6,.35,4.4,.35,"#7d8891");let b=9,g=v=>{let x=v/b*2-1;return[x*13.6,17.2+4.4*Math.cos(x*1.45)]},p=u-5;for(let v=0;v<b;v++){let[x,M]=g(v),[S,w]=g(v+1),_=v%2?"#f3f7f5":"#ffffff";if(v===4){i.quad([-p,w,S],[-p,M,x],[p,M,x],[p,w,S],"#a9dfe8",{n:[0,1,0]});continue}n.quad([-p,w,S],[-p,M,x],[p,M,x],[p,w,S],_,{id:.3+v*.01}),n.quad([-p,M,x],[-p,w,S],[p,w,S],[p,M,x],"#dfe6e2",{id:.7})}for(let v=-p;v<=p+.1;v+=p/6)for(let x=0;x<b;x++){let[M,S]=g(x),[w,_]=g(x+1);n.quad([v-.15,_+.12,w],[v-.15,S+.12,M],[v+.15,S+.12,M],[v+.15,_+.12,w],"#1f8a55",{id:.55})}for(let[v,x,M]of[[u-26,15,1],[-u+26,15,-1],[u-26,-15,1],[-u+26,-15,-1]]){for(let S=0;S<12;S++)n.box(v+M*S*1.05,7.4-(S+1)*.617,x,1.1,.617,3,"#ece8dc",{top:"#efe9da"});for(let S of[1.6,-1.6]){let L=[v-M*.5,7.4,x+S],y=[v+M*12,.6,x+S],E=[v+M*12,.6+1,x+S],N=[v-M*.5,7.4+1,x+S];i.quad(L,y,E,N,"#a9dfe8",{n:[0,0,1]})}{let S=Math.sign(x),w=E=>v+M*E,_=[[-3.2,10.6],[-.4,10.6],[12.8,3.05]],L=[x-1.95,x+1.95];for(let E=0;E<2;E++){let[N,k]=_[E],[q,P]=_[E+1],I=[w(N),k,L[0]],U=[w(q),P,L[0]],O=[w(q),P,L[1]],z=[w(N),k,L[1]];for(let[H,$]of[[[z,O,U,I],"#1f8a55"],[[I,U,O,z],"#eef0ee"]]){let Q=M>0?H:H.slice().reverse(),j=$!=="#1f8a55";n.quad(...Q.map(X=>[X[0],X[1]+(j?0:.14),X[2]]),$,{id:j?.31:.32})}for(let H of L)lt(n,[w(N),k+.06,H],[w(q),P+.06,H],.1,.1,5,"#186c43")}n.box(w(-1.85),7,x-S*.55,2.8,.4,4.1,"#ece8dc",{top:"#efe9da"}),n.box(w(-1.85),7.4,x+S*1.6,2.8,1.05,.1,"#cfe3e6"),n.box(w(-3.2),7.4,x-S*.3,.1,1.05,3.8,"#cfe3e6");for(let[E,N]of[[-3.1,10.6],[-.4,10.6],[5.5,7.2],[11.6,3.7]])for(let k of[1.75,-1.75]){let q=E>11?0:7.4-Math.max(0,E)*.588-.3;n.cyl(w(E),q,x+k,.07,.07,N-q,6,"#7d8891")}let y=[l+w(12.95)*Math.cos(c)+x*Math.sin(c),f-w(12.95)*Math.sin(c)+x*Math.cos(c)];e({t:"\u09AE\u09C7\u099F\u09CD\u09B0\u09CB\u09A4\u09C7 \u0993\u09A0\u09BE\u09B0 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF",e:"Stairs to the metro",x:y[0],y:3.45,z:y[1],w:3.9,h:.8,r:c+M*Math.PI/2,bg:"#17614a",fg:"#ffffff",ctr:[l,f],single:1})}}n.M=null,i.M=null;let m=(v,x)=>[l+v*Math.cos(c)+x*Math.sin(c),f-v*Math.sin(c)+x*Math.cos(c)];for(let[v,x]of[[0,1],[0,-1],[48,1],[-48,-1]]){let M=m(v,x*12.35);e({t:s.q[2],e:s.q[3],x:M[0],y:9,z:M[1],w:17,h:2.6,r:c+(x<0?Math.PI:0),bg:"#f7f5ec",fg:"#17614a",ctr:[l,f]})}return{cx:l,cz:f,r:c,L:a,q:s.q}}var Fe="#ffffff",hu=(n,t,e,i,s,r=.02)=>{let[o,a]=i?[[t,e+r],[t,e-r]]:[[t-r,e],[t+r,e]];n.quad([o[0],.04,o[1]],[a[0],.04,a[1]],[a[0],.92,a[1]],[o[0],.92,o[1]],s),n.quad([a[0],.04,a[1]],[o[0],.04,o[1]],[o[0],.92,o[1]],[a[0],.92,a[1]],s)},Fx={balc(){let n=new tt;n.bev=.05,n.tint=1,n.box(0,-.16,.56,2.5,.2,1.14,Fe),n.box(0,.04,1.07,2.5,.8,.11,Fe),n.bev=0;for(let t of[1,-1])n.box(t*1.195,.04,.54,.11,.8,1,Fe);return n.tint=0,n.box(0,.84,1.07,2.56,.07,.17,"#fbf7ec"),n},grill(){let n=new tt;n.bev=.04,n.tint=1,n.box(0,-.16,.52,2.5,.2,1.06,Fe),n.bev=0,n.tint=0;let t="#4b4350";for(let e=0;e<12;e++)hu(n,-1.2+e*2.4/11,1,0,t);for(let e of[1,-1])for(let i=0;i<4;i++)hu(n,e*1.2,.12+i*.24,1,t);n.box(0,.92,1,2.46,.06,.07,t);for(let e of[1,-1])n.box(e*1.2,.92,.5,.07,.06,1,t);return n},shade(){let n=new tt;return n.tint=1,n.box(0,0,.27,1,.11,.56,Fe),n},ac(){let n=new tt;n.bev=.05,n.box(0,0,.3,.86,.58,.34,"#f4f2ec"),n.bev=0,n.cyl(-.12,.29,.47,.22,.22,.02,12,"#5d6068",{axis:"z",capCol:"#8b9098"}),n.cyl(-.12,.29,.492,.05,.05,.01,6,"#40434b",{axis:"z"});for(let t of[.3,-.3])n.box(t,-.08,.24,.05,.08,.46,"#8a8f96");return n.box(.5,-.9,.06,.05,1.2,.05,"#e6e2d8"),n},tank(){let n=new tt;n.bev=.05,n.box(0,0,0,1.7,.5,1.7,"#cfc8ba"),n.bev=0,n.tint=1;let t=.5;for(let e=0;e<3;e++)n.cyl(0,t,0,.66,.66,.4,14,Fe,{cap:!1}),n.cyl(0,t+.4,0,.66,.61,.04,14,Fe,{cap:!1}),n.cyl(0,t+.44,0,.61,.66,.04,14,Fe,{cap:!1}),t+=.48;return n.cyl(0,t,0,.66,.24,.3,14,Fe),n.cyl(0,t+.3,0,.22,.2,.1,10,Fe),n},solar(){let n=new tt;for(let t of[-1.02,0,1.02])n.quad([t-.48,.25,.8],[t+.48,.25,.8],[t+.48,1,-.7],[t-.48,1,-.7],"#27406b"),n.quad([t+.48,.25,.8],[t-.48,.25,.8],[t-.48,1,-.7],[t+.48,1,-.7],"#c9ced4"),n.quad([t-.02,.262,.8],[t+.02,.262,.8],[t+.02,1.012,-.7],[t-.02,1.012,-.7],"#9fb4d2"),n.quad([t-.48,.637,.05],[t+.48,.637,.05],[t+.48,.657,.01],[t-.48,.657,.01],"#9fb4d2");for(let t of[1.4,-1.4])n.box(t,0,-.66,.06,1,.06,"#9aa1a8"),n.box(t,0,.72,.06,.28,.06,"#9aa1a8");return n},plant(){let n=new tt;return n.cyl(0,0,0,.2,.28,.42,8,"#c0633f",{capCol:"#5a4334"}),n.tint=1,n.blob(0,.82,0,.42,.5,.42,Fe,2,1),n.blob(.2,1.12,.1,.26,.3,.26,"#f2fbe8",4,0),n},wash(){let n=new tt;for(let e of[2,-2])n.box(e,0,0,.07,1.9,.07,"#8a8f96");return n.box(0,1.8,0,4,.025,.025,"#e8e4da"),["#ffffff","#e2574c","#f2c54b","#ffffff","#5b9bc4"].forEach((e,i)=>{let s=-1.5+i*.74,r=.75+i%3*.18;n.tint=i===1||i===4?1:0,n.quad([s-.28,1.8-r,.1],[s+.28,1.8-r,.04],[s+.28,1.8,0],[s-.28,1.8,0],e),n.quad([s+.28,1.8-r,.04],[s-.28,1.8-r,.1],[s-.28,1.8,0],[s+.28,1.8,0],e)}),n},stub(){let n=new tt;n.box(0,0,0,.34,.7,.34,"#c4bdb0");for(let[t,e]of[[.1,.1],[.1,-.1],[-.1,.1],[-.1,-.1]])n.box(t,.7,e,.035,.7,.035,"#9a5a3c");return n},dish(){let n=new tt;return n.box(0,0,0,.07,.9,.07,"#8a8f96"),n.cyl(0,1.05,.05,.12,.5,.2,14,"#e9ebea",{axis:"z",capCol:"#cfd3d4"}),n.box(0,1.03,.2,.04,.04,.5,"#8a8f96"),n}},zx=(n,t,e,i,s=4)=>{for(let r=0;r<t.length-1;r++)lt(n,t[r],t[r+1],e,e,s,i)},uu={pipe(){let n=new tt;return n.tint=1,lt(n,[0,.1,.09],[0,1,.09],.055,.055,7,Fe),n},clamp(){let n=new tt;return n.box(0,0,.07,.2,.06,.15,"#8a8f96"),n.tint=1,n.cyl(0,.06,.09,.075,.075,.1,7,Fe),n},bars(){let n=new tt;n.tint=1;let t=.5;for(let e=0;e<7;e++)n.box(-t+e*t/3,0,.1,.014,1,.018,Fe);for(let e of[.02,.34,.66,.97])n.box(0,e,.1,1.02,.02,.022,Fe);return n},cloth(){let n=new tt,t=["#ffffff","#f0d9b0","#ffffff","#cfe0e8"];for(let e=0;e<4;e++){n.tint=e%2?0:1;let i=-.78+e*.5,s=.19+e%3*.03,r=.62+e%2*.22;for(let o of[1,-1]){let a=[[i-s,.95-r,1.17],[i+s,.95-r,1.19],[i+s,.96,1.16],[i-s,.96,1.16]];o>0?n.quad(...a,t[e]):n.quad(a[1],a[0],a[3],a[2],t[e])}}return n},cable(){let n=new tt;for(let t=0;t<5;t++){let e=[];for(let i=0;i<=8;i++){let s=i/8;e.push([s-.5,-.1-t*.045-Math.sin(s*3.1416)*(.14+t*.05)-(t===3?Math.sin(s*6.28)*.12:0),.12+t*.016])}zx(n,e,.014,t===2?"#3d4a66":"#1f1d26",3)}return n},meter(){let n=new tt;n.bev=.02,n.box(0,0,.06,1.15,.78,.1,"#6f6a62");for(let t=0;t<3;t++)n.box(-.36+t*.36,.22,.14,.27,.4,.1,"#e7e4da"),n.box(-.36+t*.36,.44,.195,.17,.1,.012,"#26262e"),n.box(-.36+t*.36,.31,.195,.06,.04,.012,"#c4362f"),lt(n,[-.36+t*.36,0,.14],[-.3+t*.3,-.7,.05],.014,.014,3,"#1f1d26");return n},poster(){let n=new tt,t=["#ffffff","#f3e6c4","#ffffff","#e9d9d9"];for(let e=0;e<4;e++){let i=-1.05+e*.7,s=e*37%11*.012,r=(e*53%7-3)*.012;n.tint=e%2?1:0;let o=(a,c,l)=>[i+a-c*r,s+c+a*r,l];n.quad(o(-.3,0,.03),o(.3,0,.03),o(.3,.86,.03),o(-.3,.86,.03),t[e]),n.tint=0,n.quad(o(-.22,.38,.036),o(.22,.38,.036),o(.22,.76,.036),o(-.22,.76,.036),["#c4362f","#2f6fae","#1c7a5c","#26262e"][e]);for(let a=0;a<3;a++)n.quad(o(-.22,.08+a*.09,.036),o(.12+a*.04,.08+a*.09,.036),o(.12+a*.04,.13+a*.09,.036),o(-.22,.13+a*.09,.036),"#55525e")}return n},fan(){let n=new tt;n.cyl(0,0,0,.25,.25,.1,12,"#8a8f96",{axis:"z",capCol:"#26262e"});for(let t=0;t<5;t++){let e=t/5*6.283;lt(n,[0,0,.11],[Math.cos(e)*.2,Math.sin(e)*.2,.11],.03,.05,3,"#b5b9be")}return n},gate(){let n=new tt;n.tint=1;for(let t=0;t<13;t++)n.box(-1+t/6,0,.06,.03,2.15,.03,Fe);n.tint=0;for(let t=0;t<4;t++)for(let e=0;e<6;e++)for(let i of[1,-1])lt(n,[-1+e/3,.3+t*.46+(i>0?0:.34),.085],[-1+(e+1)/3,.3+t*.46+(i>0?.34:0),.085],.011,.011,3,"#7b7f86");return n.box(0,2.15,.06,2.1,.07,.09,"#6f6a62"),n},bin(){let n=new tt;return n.tint=1,n.cyl(0,0,0,.27,.34,.78,10,Fe,{capCol:"#26262e"}),n.tint=0,n.blob(.05,.82,0,.26,.16,.25,"#4a4754",3,1),n.blob(.48,.14,.12,.24,.17,.22,"#26262e",5,1),n.blob(.42,.1,-.28,.18,.13,.17,"#7fa7c0",2,0),n.box(-.42,.01,.3,.3,.02,.22,"#c9a878",{r:.5}),n.box(-.3,.01,-.35,.2,.02,.14,"#e8e2d2",{r:1.2}),n},bricks(){let n=new tt;for(let t=0;t<4;t++)for(let e=0;e<6-t;e++)for(let i=0;i<2;i++)n.box(-.75+e*.27+t*.13,t*.12,-.14+i*.27,.25,.11,.25,["#b5563c","#a64a33","#c0664a"][(e+i+t)%3],{r:((e*7+t*3)%5-2)*.02});return n.blob(1.15,.02,0,.62,.34,.55,"#d8bd8c",4,1),n},crate(){let n=new tt,t=["#c4362f","#2f6fae","#e6a23c"];for(let e=0;e<3;e++){let i=e*.3,s=(e-1)*.06;n.box(0,i,0,.56,.05,.4,t[e],{r:s});for(let r of[1,-1])n.box(0,i+.03,r*.19,.56,.11,.025,t[e],{r:s}),n.box(0,i+.18,r*.19,.56,.08,.025,t[e],{r:s}),n.box(r*.27,i+.03,0,.025,.23,.4,t[e],{r:s})}return n.bev=.04,n.box(.62,0,.06,.46,.4,.4,"#b98d57",{r:.2}),n},crow(){let n=new tt,t="#23222b";n.blob(0,.15,0,.17,.085,.08,t,0,1),n.blob(.15,.23,0,.07,.065,.06,"#4b4854",0,1),n.box(.24,.215,0,.09,.025,.025,"#15141a"),n.box(-.21,.13,0,.17,.02,.07,t);for(let e of[1,-1])n.box(.01,0,e*.03,.012,.08,.012,"#15141a");return n},rust(){let n=new tt;return n.quad([-.5,0,.025],[.5,0,.025],[.5,1,.025],[-.5,1,.025],Fe,{w:[[0,0,0,0],[1,0,0,0],[1,1,0,0],[0,1,0,0]]}),n}};for(let n in uu)Fx[n]=uu[n];var du=.2838,_b=Math.cos(du),wb=Math.sin(du);function fi(n,t,e,i={}){let s=new Po(n,_n({defs:{INST:1,...i.defs||{}}}),t),r=new Float32Array(t*3).fill(1),o=new Float32Array(t),a=new Float32Array(t);for(let c=0;c<t;c++)o[c]=Math.random();if(n.setAttribute("iCol",new Ei(r,3)),n.setAttribute("iPh",new Ei(o,1)),i.defs&&i.defs.SWING){let c=new Ei(a,1);c.setUsage(Kc),n.setAttribute("iMv",c)}return s.frustumCulled=!1,s.receiveShadow=!0,s.castShadow=!!i.cast,i.cast&&(s.customDepthMaterial=$o({defs:{INST:1,...i.defs||{}}})),i.dyn&&s.instanceMatrix.setUsage(Kc),e.add(s),s}var pu=new re,mu=new zn,kx=new D(0,1,0),Hx=new D,Vx=new D,Sn=(n,t,e,i,s,r,o=1,a)=>{mu.setFromAxisAngle(kx,r),pu.compose(Hx.set(e,i,s),mu,Vx.set(o,a||o,o)),n.setMatrixAt(t,pu)};var me=.84,la=3.1,El=[-7.2,-2.4,2.4,7.2],Gx="#a9e650",fa="#f8f7fb",hi="#c3c9d0",ns="#17614a",xu=D,Ir=["#ef6a5a","#5b9bc4","#f6cb4f","#69b08d","#e58fb0","#f29a56","#8f7fc0","#fffdf4","#3f6f9c","#7d2742"],ze=[["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0","Uttara North"],["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0","Uttara Center"],["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u09A6\u0995\u09CD\u09B7\u09BF\u09A3","Uttara South"],["\u09AA\u09B2\u09CD\u09B2\u09AC\u09C0","Pallabi"],["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E7","Mirpur 11"],["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6","Mirpur 10"],["\u0995\u09BE\u099C\u09C0\u09AA\u09BE\u09A1\u09BC\u09BE","Kazipara"],["\u09B6\u09C7\u0993\u09A1\u09BC\u09BE\u09AA\u09BE\u09A1\u09BC\u09BE","Shewrapara"],["\u0986\u0997\u09BE\u09B0\u0997\u09BE\u0981\u0993","Agargaon"],["\u09AC\u09BF\u099C\u09AF\u09BC \u09B8\u09B0\u09A3\u09BF","Bijoy Sarani"],["\u09AB\u09BE\u09B0\u09CD\u09AE\u0997\u09C7\u099F","Farmgate"],["\u0995\u09BE\u09B0\u0993\u09AF\u09BC\u09BE\u09A8 \u09AC\u09BE\u099C\u09BE\u09B0","Karwan Bazar"],["\u09B6\u09BE\u09B9\u09AC\u09BE\u0997","Shahbagh"],["\u09A2\u09BE\u0995\u09BE \u09AC\u09BF\u09B6\u09CD\u09AC\u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC","Dhaka University"],["\u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6 \u09B8\u099A\u09BF\u09AC\u09BE\u09B2\u09AF\u09BC","Bangladesh Secretariat"],["\u09AE\u09A4\u09BF\u099D\u09BF\u09B2","Motijheel"]],Wx=["#8a5a3c","#a5714b","#74492f","#b98358"],ha=(n,t,e,i,s,r={})=>{let o=r.skin||Wx[Math.abs(Math.round(t*7+i*13))%4];if(r.sit){let f=r.sit;if(r.lady)n.cyl(t,e+.06,i+f*.36,.24,.2,.42,8,s),n.box(t,e+.42,i+f*.2,.36,.16,.46,s);else for(let u of[.1,-.1])n.box(t+u,e,i+f*.42,.13,.46,.14,"#4d5570"),n.box(t+u,e+.42,i+f*.2,.15,.15,.5,"#4d5570");n.cyl(t,e+.46,i,.22,.14,.58,8,s),n.blob(t,e+1.2,i,.145,.16,.145,o,0,1),r.lady?n.blob(t,e+1.23,i-f*.035,.165,.175,.165,r.scarf||s,0,1):n.blob(t,e+1.28,i-f*.02,.155,.11,.155,"#26202a",0,1);return}r.lady?n.cyl(t,e,i,.28,.14,1.3,9,s):(n.cyl(t,e,i,.17,.16,.78,8,"#4d5570"),n.cyl(t,e+.72,i,.23,.13,.62,8,s)),n.blob(t,e+1.47,i,.145,.16,.145,o,0,1);let a=r.h||0,c=-Math.cos(a)*.035,l=Math.sin(a)*.035;r.lady?n.blob(t+c,e+1.5,i+l,.168,.18,.168,r.scarf||"#f6f0e6",0,1):n.blob(t+c,e+1.55,i+l,.155,.115,.155,"#26202a",0,1)},qx=(n,t,e,i)=>{let s=(o,a,c)=>[t+c,e+Math.cos(o)*a,i+Math.sin(o)*a];for(let o=0;o<9;o++){let a=o/9*6.2832,c=(o+1)/9*6.2832;n.quad(s(a,.055,.008),s(c,.055,.008),s(c,.082,.008),s(a,.082,.008),"#ffffff",{id:.37}),n.quad(s(c,.055,-.008),s(a,.055,-.008),s(a,.082,-.008),s(c,.082,-.008),"#ffffff",{id:.37})}},da=n=>{let t=new ue(n.build(),_n({defs:{WIN:1,ROOM:1}}));return t.frustumCulled=!1,t};function Xx(){let n=new tt,t=[[-9.55,-7.9],[-6.5,-3.1],[-1.7,1.7],[3.1,6.5],[7.9,9.55]];n.box(0,me-.06,0,19.2,.06,2.7,"#d9d6e2"),n.box(0,la,0,19.2,.06,2.8,"#fbfafd",{bot:1});for(let e of[1,-1]){for(let[i,s]of t){let r=(i+s)/2,o=s-i;n.box(r,me,e*1.38,o,.92,.08,fa),n.box(r,2.56,e*1.38,o,.56,.08,fa);for(let a of[i+.06,s-.06])n.box(a,1.74,e*1.38,.12,.84,.08,"#eceaf2");if(o>3){n.box(r,me,e*1.18,o-.1,.38,.32,"#e2dfea");for(let a=0;a<7;a++){let c=r-1.41+a*.47;n.box(c,me+.38,e*1.08,.45,.07,.5,Gx),n.box(c,me+.45,e*1.31,.45,.46,.07,"#94da3e")}for(let a of[i,s])n.box(a,me+.32,e*1.08,.04,.78,.52,"#fdfcff"),n.cyl(a,me,e*.82,.022,.022,la-me,7,hi)}}for(let i of El){for(let s of[-.35,.35]){n.box(i+s,me,e*1.39,.69,.92,.05,"#eceaf2");for(let r of[-.31,.31])n.box(i+s+r,me+.92,e*1.39,.07,.84,.05,"#eceaf2")}n.box(i,2.6,e*1.37,1.38,.52,.1,"#fdfcff"),n.box(i,me,e*1.13,1.36,.012,.1,"#f6cb4f")}n.cyl(-9.2,2.62,e*.62,.02,.02,18.4,6,hi,{axis:"x"});for(let i=-8.9;i<9;i+=.52)n.box(i,2.4,e*.62,.02,.22,.03,"#efeaf6"),qx(n,i,2.33,e*.62);n.box(0,3.04,e*.5,18.8,.06,.13,"#fffef0",{win:5});for(let i of[1,-1])n.box(i*9.58,me,e*.96,.08,la-me,.82,fa)}for(let e of[-4.8,0,4.8])n.cyl(e,me,0,.022,.022,la-me,7,hi),n.box(e+1.2,3.05,0,1.5,.05,.4,"#e2dfea");for(let e of[1,-1])n.box(e*9.58,me,0,.06,1,1.1,"#eceaf2"),n.box(e*9.58,me+1,0,.05,.85,1.1,"#bcd9e4"),n.box(e*9.58,me+1.85,0,.08,.42,1.1,fa);return da(n)}function Yx(n){let t=new tt,e=dn(700+n*31),i=()=>n===1||e()<.42,s=()=>Ir[e()*Ir.length|0],r=()=>["#f6f0e6","#e58fb0","#7fb3cf","#3a3646","#f6cb4f"][e()*5|0];for(let o of[-4.8,0,4.8])for(let a of[1,-1])for(let c=0;c<7;c++)e()<(o===0?.2:.62)&&ha(t,o-1.41+c*.47,me,a*1.08,s(),{sit:-a,lady:i(),scarf:r()});for(let o=0;o<7;o++){let a=[-8.4,-6.9,-5.4,3.3,5.2,6.8,8.3][o]+e()*.5;e()<.75&&ha(t,a,me,(e()<.5?1:-1)*(.42+e()*.2),s(),{lady:i(),scarf:r(),h:e()*6})}return da(t)}function Zx(){let n=new tt,t="#5a6377",e="#eef0f3";n.box(9.6,me-.06,0,3.1,.06,2.75,"#8d93a3"),n.box(9.6,2.98,0,3.1,.06,2.8,"#f3f4f7",{bot:1}),n.box(8.05,me,0,.08,2.2,2.75,e);for(let i of[1,-1]){n.box(9.6,me,i*1.38,3.1,1,.08,e),n.box(9.6,2.66,i*1.38,3.1,.34,.08,e);for(let s of[8.2,9.55])n.box(s,1.8,i*1.38,.16,.9,.08,e);n.box(11,1.55,i*1.3,.14,1.45,.16,"#dfe3e8")}n.box(11.05,me,0,.1,.78,2.75,e),n.box(11.02,2.74,0,.14,.26,2.75,"#dfe3e8"),n.box(10.55,me,0,.95,.66,2.55,t,{top:"#707a90"}),n.box(10.78,1.5,0,.42,.16,2.5,"#4b5263",{top:"#667087"});for(let i of[-.5,.28])n.box(10.5,1.5,i,.08,.38,.66,"#2f3543");n.box(10.25,1.5,.92,.3,.05,.26,"#3b4252"),n.box(10.27,1.55,.92,.05,.17,.05,hi),n.box(10.27,1.71,.92,.09,.09,.17,"#d8433a");for(let i=0;i<6;i++)n.cyl(10.22+i%2*.11,1.5,-1.12+(i/2|0)*.12,.032,.032,.03,8,["#69b08d","#f6cb4f","#ef6a5a"][i%3]);return n.box(10.2,1.5,-.1,.16,.03,.5,"#3b4252"),da(n)}var ua=class{constructor(t,e,i,s,r,o){Object.assign(this,{scene:t,T:e,sim:i,D:s,cam:r,api:o,on:null,yaw:0,pitch:0,yv:0,pv:0,p:new xu,keys:{},mv:0,veil:0,blink:0,tm:0}),this.car=new Mn,this.car.visible=!1,t.add(this.car),this.m4=new re,this.B={},this.use(o.first??1),this.stairs()}use(t){if(this.si===t)return;let e=i=>{if(this.station){this.station.visible=i;for(let s in this.cm)this.cm[s].visible=i}};e(!1),this.si=t,this.B[t]?Object.assign(this,this.B[t]):(this.st=this.T.sts[t],this.buildStation(),this.B[t]={st:this.st,H:this.H,w:this.w,l:this.l,station:this.station,led:this.led,clock:this.clock,cr:this.cr,cm:this.cm}),e(!0)}buildStation(){let t=this.st,e=ze[t.q[1]],i=t.L/2-2,s=new tt,r=[],o=Math.cos(t.r),a=Math.sin(t.r);this.H=i,this.w=(x,M)=>[t.cx+x*o+M*a,t.cz-x*a+M*o],this.l=(x,M)=>(x-=t.cx,M-=t.cz,[x*o-M*a,x*a+M*o]);let c=x=>{let M=this.w(x.x,x.z);r.push({...x,x:M[0],z:M[1],r:t.r+x.r})},l={bg:ns,fg:"#ffffff"},f={bg:"#fffdf4",fg:"#2b2940"};s.xf(t.cx,0,t.cz,t.r);for(let x of[1,-1]){for(let S=0;S<10;S++){let w=-7.6+S*1.7;if(s.box(x*24,7.4,w,1.7,1.02,.3,"#eef0f2",{top:"#cfd6da"}),s.box(x*24.6,7.4+1.02,w,.28,.06,.2,S%2?"#69d08d":"#ef6a5a",{win:5}),S<9)for(let _ of[.32,-.32])s.box(x*24,7.4+.35,w+.85+_*1.25,.05,.55,.42,"#ef8a7a")}for(let S of[10,-10])s.box(x*24,7.4,S,.08,1.1,3.6,"#dcebee"),s.box(x*24,7.4+1.1,S,.12,.07,3.6,hi);for(let S=0;S<4;S++){let w=x*(34+S*2.5);s.box(w,7.4,-11.3,1.7,2.1,.7,"#c3c9ce"),s.box(w,7.4+1.05,-10.93,1.5,.1,.16,"#9aa3aa"),s.box(w-.25,7.4+1.22,-10.94,.62,.44,.04,"#d9f1fb",{win:5}),s.box(w+.42,7.4+1.2,-10.94,.3,.3,.04,"#2f3543"),s.box(w,7.4+.55,-10.94,1.3,.3,.04,ns),c({t:"\u099F\u09BF\u0995\u09C7\u099F \u09AC\u09BF\u0995\u09CD\u09B0\u09AF\u09BC \u09AE\u09C7\u09B6\u09BF\u09A8",e:"Ticket Vending Machine",x:w,y:7.4+1.9,z:-10.92,w:1.64,h:.34,r:0,...l})}s.box(x*38,7.4,10.6,9,1.05,2,"#f7f5ee",{top:"#e2dfea"}),s.box(x*38,7.4+2.3,10.4,9.4,.6,2.5,ns);for(let S=-2;S<=2;S++)s.box(x*38+S*2.2,7.4+1.05,9.7,.1,1.25,.1,hi);for(let S of[-1.5,.5])ha(s,x*38+S*2.2,7.4,11,"#69b08d",{lady:S<0,scarf:"#fffdf4"});c({t:"\u099F\u09BF\u0995\u09C7\u099F \u0995\u09BE\u0989\u09A8\u09CD\u099F\u09BE\u09B0",e:"Ticket Office",x:x*38,y:7.4+2.6,z:9.13,w:6,h:.52,r:Math.PI,...l}),c({t:"\u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE\u09C7 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE\u09B0 \u09AA\u09A5",e:"To the platforms",x:x*25.2,y:10,z:0,w:5.4,h:.8,r:x*Math.PI/2,...l}),c({t:"\u09AC\u09C7\u09B0 \u09B9\u0993\u09AF\u09BC\u09BE\u09B0 \u09AA\u09A5",e:"Way out",x:x*22.8,y:10,z:0,w:4.2,h:.8,r:-x*Math.PI/2,bg:"#f6cb4f",fg:"#2b2940"});for(let S of[1,-1]){let _=he[1]-he[0];for(let y=0;y<22;y++){let E=x*(he[1]-(y+.5)*_/22),N=(y+1)*5.5/22;s.box(E,7.4+N-.3,S*8.7,_/22+.02,.3,.95,"#f3f1ea",{bot:1}),s.box(E,7.4+N-.3,S*7.7,_/22+.02,.3,.95,y%2?"#8b93a5":"#7b8397",{bot:1})}for(let y of[7.22,8.2,9.18]){let E=(k,q)=>[x*k,q,S*y],N=[E(he[1],7.5),E(he[0],13),E(he[0],13.9),E(he[1],8.4)];s.quad(N[0],N[1],N[2],N[3],"#dcebee",{id:.4}),s.quad(N[1],N[0],N[3],N[2],"#dcebee",{id:.4})}s.box(x*(he[0]+he[1])/2,12.9,S*7.12,_,1.05,.07,"#dcebee"),s.box(x*(he[0]+he[1])/2,12.9,S*9.28,_,1.05,.07,"#dcebee"),s.box(x*(he[1]+.05),12.9,S*8.2,.07,1.05,2.2,"#dcebee");let L=S<0?["\u09AE\u09A4\u09BF\u099D\u09BF\u09B2 \u0985\u09AD\u09BF\u09AE\u09C1\u0996\u09C0","Towards Motijheel"]:["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0 \u0985\u09AD\u09BF\u09AE\u09C1\u0996\u09C0","Towards Uttara North"];c({t:L[0],e:L[1],x:x*17.4,y:10.1,z:S*8.2,w:3.6,h:.7,r:x*Math.PI/2,...f})}s.box(x*68,7.4,-11.2,4,2.6,1.4,"#ef8a45",{top:"#fffdf4"}),s.box(x*68,7.4+.95,-10.45,3.6,1.1,.06,"#dcebee");for(let S=0;S<8;S++)s.box(x*68-1.5+S*.42,7.4+1.05,-10.7,.26,.3+S%3*.1,.2,Ir[S]);c({t:"\u099A\u09BE \u0993 \u09A8\u09BE\u09B8\u09CD\u09A4\u09BE",e:"Tea and snacks",x:x*68,y:7.4+2.3,z:-10.4,w:3.4,h:.5,r:0,bg:"#fffdf4",fg:"#c4362f"})}for(let x=-73.7;x<75;x+=13.4)for(let M of[5.9,-5.9])s.cyl(x,7.4,M,.42,.42,4.1,12,"#f7f5ee",{cap:!1});for(let x=-72;x<74;x+=8)for(let M of[3.2,-3.2,10.4,-10.4])s.box(x,Math.abs(M)<4?10.3:11.4,M,4.6,.07,.22,"#fffef0",{win:5,bot:1});c({t:"line",x:0,y:9.1,z:-11.75,w:26,h:2,r:0,bg:"#fffdf4",fg:ns,draw:(x,M,S,w,_)=>{x.fillStyle=ns,x.textAlign="left",Xe(x,"\u098F\u09AE\u0986\u09B0\u099F\u09BF \u09B2\u09BE\u0987\u09A8 \u09EC",M+20,S+_*.16,400,_*.2),x.textAlign="center",x.fillRect(M+50,S+_*.52,w-100,_*.05),ze.forEach((L,y)=>{let E=M+50+y*(w-100)/15;x.fillStyle=y===t.q[1]?"#d8433a":"#fff",x.strokeStyle=ns,x.lineWidth=4,x.beginPath(),x.arc(E,S+_*.545,y===t.q[1]?11:7,0,7),x.fill(),x.stroke(),x.fillStyle=y===t.q[1]?"#d8433a":"#2b2940",Xe(x,L[0],E,S+_*(y%2?.82:.36),w/9,y===t.q[1]?21:16)})}});let u=new Set;for(let x=0;x<6;x++)for(let M of El)u.add(+((x-2.5)*19.8+M).toFixed(2));let h=[...u].sort((x,M)=>x-M);for(let x of[1,-1]){let M=-64,S=(w,_)=>{_-w<.3||(s.box((w+_)/2,12.9,x*4.62,_-w,.55,.14,"#eef0f2"),s.box((w+_)/2,13.45,x*4.62,_-w,.85,.06,"#d9ecf3"),s.box((w+_)/2,14.3,x*4.62,_-w,.08,.14,hi))};for(let w of h)S(M,w-.95),s.box(w,12.9,x*4.6,1.8,1.3,.06,"#f7fafb"),s.box(w,13.45,x*4.6,1.5,.55,.09,"#c9e4ee"),s.box(w,12.91,x*5.5,1.8,.03,.44,"#69b08d"),M=w+.95;S(M,64);for(let w of[-52,-38,-26,26,38,52]){s.box(w,13.3,x*9.9,2.6,.09,.5,"#5aa7a0"),s.box(w,13.4,x*10.12,2.6,.5,.07,"#5aa7a0");for(let _ of[1,-1])s.box(w+_,12.9,x*9.9,.1,.4,.4,hi);ha(s,w+.6,12.9,x*9.95,Ir[Math.abs(w)%9],{sit:-x,lady:w<0,scarf:"#f6f0e6"})}for(let w of[-60,-31,31,60])c({t:e[0],e:e[1],x:w,y:15.6,z:x*7.4,w:4.6,h:.95,r:Math.PI/2,both:1,...l}),s.box(w,16.1,x*7.4,.08,2.6,.08,hi);for(let w of[-68,68])c({t:x<0?"\u09AE\u09A4\u09BF\u099D\u09BF\u09B2":"\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0",e:x<0?"Motijheel":"Uttara North",x:w,y:14.9,z:x*11.7,w:5,h:1.1,r:x>0?Math.PI:0,...f})}s.M=null;let d=this.station=new Mn;d.add(da(s),Nn(r,2048,1024,112)),this.scene.add(d);let b=(x,M)=>M.map(([S,w])=>{let _=this.w(S,x*7.4);return{x:_[0]+Math.sin(t.r+w)*.08,y:15.4,z:_[1]+Math.cos(t.r+w)*.08,w:3.4,h:.9,r:t.r+w}}),g=[[-18,Math.PI/2],[-18,-Math.PI/2],[18,Math.PI/2],[18,-Math.PI/2],[45,Math.PI/2],[45,-Math.PI/2],[-45,Math.PI/2],[-45,-Math.PI/2]];this.led=[-1,1].map(x=>{let M=new Ci(512,136,b(x,g));return d.add(M.mesh),M}),this.clock=new Ci(256,256,[-1,1].flatMap(x=>[[-10,1],[-10,-1]].map(([M,S])=>{let w=this.w(M,x*6.2),_=t.r+S*Math.PI/2;return{x:w[0]+Math.sin(_)*.07,y:15.7,z:w[1]+Math.cos(_)*.07,w:1.3,h:1.3,r:_}}))),d.add(this.clock.mesh);let p=this.api.lite?14:26;this.cr=[],this.cm={person:fi(qe.person().build(1),p,this.scene,{defs:{INST:1,SWING:1,ROOM:1},dyn:1}),woman:fi(qe.woman().build(1),p,this.scene,{defs:{INST:1,SWING:1,ROOM:1},dyn:1})};let m=dn(77),v={person:0,woman:0};for(let x=0;x<p;x++){let M=x%2?"woman":"person",S=m()<.5?1:-1,w=m()<.5?1:-1,_=-6.75+(m()*9|0)*1.7,L=w*(x%3?8.7:7.7),y=(m()-.5)*90,E=[[S*(56+m()*12),7.4,(m()-.5)*18],[S*(34+m()*8),7.4,m()<.5?-9.6:8.2],[S*28,7.4,_],[S*21,7.4,_],[S*he[1],7.4,L],[S*he[0],12.9,L],[S*2.6,12.9,w*6.3],[y,12.9,w*(5.9+m()*.8)]],N=new Gt(Ir[m()*10|0]);this.cm[M].geometry.attributes.iCol.setXYZ(v[M],N.r,N.g,N.b),this.cr.push({m:this.cm[M],i:v[M]++,L:E,s:m()*7,d:m()<.5?1:-1,v:1.05+m()*.4,w:0,h:0})}for(let x in this.cm)this.cm[x].count=v[x]}crowd(t){for(let e of this.cr){let i=Math.max(0,Math.min(e.L.length-2,Math.floor(e.s))),s=e.L[i],r=e.L[i+1],o=Math.hypot(r[0]-s[0],r[1]-s[1],r[2]-s[2])||1;e.w>0?e.w-=t:(e.s+=e.d*e.v*t/o,(e.s>=e.L.length-1||e.s<=0)&&(e.s=Math.max(0,Math.min(e.L.length-1.001,e.s)),e.d*=-1,e.w=3+Math.random()*14));let a=e.s-i,c=s[0]+(r[0]-s[0])*a,l=s[2]+(r[2]-s[2])*a,f=s[1]+(r[1]-s[1])*a,u=this.w(c,l),d=Math.atan2(-(r[2]-s[2])*e.d,(r[0]-s[0])*e.d)+this.st.r-e.h;d=Math.atan2(Math.sin(d),Math.cos(d)),e.h+=d*(1-Math.exp(-t*6));let b=this.cam.position,g=this.on==="station"&&Math.abs(b.x-u[0])<1.5&&Math.abs(b.z-u[1])<1.5&&Math.abs(b.y-1.6-f)<2;Sn(e.m,e.i,u[0],f,u[1],e.h,g?.001:1),e.m.geometry.attributes.iMv.array[e.i]=e.w>0?0:1}for(let e in this.cm)this.cm[e].instanceMatrix.needsUpdate=!0,this.cm[e].geometry.attributes.iMv.needsUpdate=!0}boards(){let t=this.sim,e=s=>(s=Math.max(0,Math.round(s)),`${s/60|0}:${String(s%60).padStart(2,"0")}`);this.led.forEach((s,r)=>{let o=t.eta(r?-1:1,this.si),a=o<=0?"\u098F\u0996\u09A8":this.api.bn(e(o)),c=a;s.set(c,(l,f,u)=>{l.fillStyle="#15171c",l.fillRect(0,0,f,u),l.fillStyle="#ff9d3c",l.textAlign="left",Xe(l,r?"\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0":"\u09AE\u09A4\u09BF\u099D\u09BF\u09B2",18,u*.33,f*.62,54),Xe(l,r?"Uttara North":"Motijheel",18,u*.76,f*.6,32,600),l.textAlign="right",Xe(l,a,f-18,u*.52,f*.34,62)})});let i=this.api.dhaka();this.clock.set(i.join(),(s,r)=>{s.fillStyle="#26262e",s.fillRect(0,0,r,r),s.fillStyle="#fffef8",s.beginPath(),s.arc(r/2,r/2,r*.47,0,7),s.fill(),s.fillStyle="#26262e",s.textAlign="center";for(let o=1;o<=12;o++){let a=o/6*Math.PI;Xe(s,this.api.bn(o),r/2+Math.sin(a)*r*.37,r/2-Math.cos(a)*r*.37,60,32)}s.strokeStyle="#26262e",s.lineCap="round";for(let[o,a,c]of[[(i[0]%12+i[1]/60)/6*Math.PI,.22,11],[i[1]/30*Math.PI,.33,7]])s.lineWidth=c,s.beginPath(),s.moveTo(r/2,r/2),s.lineTo(r/2+Math.sin(o)*r*a,r/2-Math.cos(o)*r*a),s.stroke()})}buildCar(){if(this.shell)return;let t=[],e=(o,a,c)=>t.push({x:o,y:c.y||2.82,z:a*1.325,w:c.w||2.6,h:c.h||.36,r:a>0?Math.PI:0,...c}),i=[["\u09A6\u09B0\u099C\u09BE\u09AF\u09BC \u09B9\u09C7\u09B2\u09BE\u09A8 \u09A6\u09C7\u09AC\u09C7\u09A8 \u09A8\u09BE","Do not lean on the doors","#fffdf4","#c4362f"],["\u09AC\u09AF\u09BC\u09B8\u09CD\u0995 \u0993 \u0997\u09B0\u09CD\u09AD\u09AC\u09A4\u09C0\u09A6\u09C7\u09B0 \u09AC\u09B8\u09A4\u09C7 \u09A6\u09BF\u09A8","Please give up your seat","#dff3e6",ns],["\u09AE\u09BF\u09B0\u09AA\u09C1\u09B0 \u09E7\u09E6, \u0995\u09BE\u0997\u099C\u09C7\u09B0 \u09B6\u09B9\u09B0","Mirpur 10 in miniature","#7d2742","#ffe9ad"]],s=0;for(let o of[1,-1])for(let a of[-4.8,0,4.8]){let c=i[s++%3];e(a,o,{t:c[0],e:c[1],bg:c[2],fg:c[3]})}this.shell=Xx(),this.shell.add(Nn(t,1024,512,92));let r=[];for(let o of[1,-1])for(let a of El)r.push({x:a,y:2.82,z:o*1.31,w:1.36,h:.3,r:o>0?Math.PI:0});this.next=new Ci(512,112,r),this.shell.add(this.next.mesh),this.car.add(this.shell),this.pax={},this.lady=Nn([1,-1].map(o=>({t:"\u09AE\u09B9\u09BF\u09B2\u09BE \u0995\u09CB\u099A",e:"Women's coach",x:o*9.5,y:2.9,z:0,w:1.7,h:.34,r:-o*Math.PI/2,bg:"#e25d8a",fg:"#ffffff"})),512,128,100),this.car.add(this.lady),this.cab=Zx(),this.dash=new Ci(512,256,[{x:10.45,y:1.7,z:-.5,w:.6,h:.3,r:-Math.PI/2}]),this.dash2=new Ci(512,256,[{x:10.45,y:1.7,z:.28,w:.6,h:.3,r:-Math.PI/2}]),this.cab.add(this.dash.mesh,this.dash2.mesh),this.car.add(this.cab)}setCoach(t){this.n=t;for(let i in this.pax)this.pax[i].visible=!1;this.pax[t]||this.car.add(this.pax[t]=Yx(t));let e=this.on==="cab";this.pax[t].visible=!e,this.shell.visible=!e,this.lady.visible=!e&&t===1,this.cab.visible=e,this.k=this.tr.dir>0?6-t:t-1,this.sim.hide=[this.tr.i*6+this.k,e||t===1?this.tr.i*2+(this.tr.dir>0?1:0):-1]}enter(t,e={}){if((this.on==="coach"||this.on==="cab")&&(this.tr&&(this.tr.ride=0),this.sim.hide=null),this.on=t,this.keys={},this.mv=0,this.yv=this.pv=0,this.car.visible=!1,this.auto=null,this.fov=62,t==="coach"||t==="cab"){this.buildCar(),this.car.visible=!0;let i=this.tr=e.train||this.tr||this.sim.trains[0];i.ride=1,i.st==="wait"&&(i.t=0,this.sim.step(.02)),t==="cab"?(this.setCoach(1),this.p.set(8.95,me+1.42,0),this.yaw=0,this.pitch=-.07,this.fov=66):(this.setCoach(e.n||this.n||3),this.p.set(e.x??-2.6,me+1.5,e.z??-.12),this.yaw=e.yaw??.42,this.pitch=-.05)}else if(t==="station"){this.use(e.si??1),this.eh=1.6;let i={hall:[47,7.4,1,Math.PI,0],ticket:[43.5,7.4,-5.4,Math.PI/2+.42,.02],gate:[31,7.4,-1,Math.PI,0],south:[-2,12.9,-6.6,.32,0],north:[2,12.9,6.6,Math.PI-.32,0]}[e.at||"hall"];this.at=e.at||"hall",this.p.set(i[0],i[1],i[2]),this.yaw=i[3],this.pitch=i[4],this.fov=64}else if(e.x!==void 0&&e.z!==void 0&&!e.stall){let[i,s]=this.stand(e.x,e.z),r=this.T.road(i,s);this.p.set(i,.15,s),this.yaw=e.yaw??(r[1]?Math.atan2(-(r[3]-s),r[2]-i):0),this.pitch=e.pitch??-.05,this.fov=58}else{let i=e.stall||this.sim.T.stalls.filter(a=>Math.hypot(a.x+4,a.z+16)<90).sort((a,c)=>Math.hypot(a.x-40,a.z+10)-Math.hypot(c.x-40,c.z+10))[0]||this.T.stalls[0],s=Math.cos(i.h),r=-Math.sin(i.h);this.p.set(i.x+s*2.6+r*7,.15,i.z+r*2.6-s*7);let o=Math.atan2(-(i.z-this.p.z),i.x-this.p.x);this.yaw=o,this.pitch=-.03,this.fov=58}t==="street"&&(this.eh=1.9),this.vy=this.p.y,this.since=0,this.jx=this.jy=0,this.sim.me=t==="street"?{foot:1,x:this.p.x,z:this.p.z,h:0,v:0,L:.8,r:.5}:null}stairs(){let t=this.steps=[],e=(i,s,r,o,a,c=-1)=>{let l=Math.hypot(s[0]-i[0],s[1]-i[1]);t.push({a:i,u:(s[0]-i[0])/l,v:(s[1]-i[1])/l,l,ya:r,yb:o,w:a,st:c})};this.T.sts.forEach((i,s)=>{let r=i.L/2-2,o=Math.cos(i.r),a=Math.sin(i.r),c=(l,f)=>[i.cx+l*o+f*a,i.cz-l*a+f*o];for(let l of[1,-1])for(let f of[15,-15])e(c(l*(r-26),f),c(l*(r-13.6),f),7.4,.2,1.3,s)}),e([-22,-25],[17,-4],5.94,5.94,1.35),e([7,-37],[-15,3],5.94,5.94,1.35);for(let[i,s,r,o]of[[17,-4,20.5,12],[-15,3,-27,7],[-22,-25,-34,-22],[7,-37,18,-39.5],[7,-37,3,-52]])e([i,s],[r,o],6,.2,1.05)}up(t,e,i){let s=null;for(let r of this.steps){let o=t-r.a[0],a=e-r.a[1];if(Math.abs(o)>60||Math.abs(a)>60)continue;let c=o*r.u+a*r.v;if(Math.abs(o*r.v-a*r.u)>r.w||c<-1.2||c>r.l+.3)continue;let f=r.ya+(r.yb-r.ya)*Math.max(0,Math.min(1,c/r.l));Math.abs(f-i)<.95&&(!s||Math.abs(f-i)<Math.abs(s[0]-i))&&(s=[f,r,c])}return s}under(t,e){for(let i of this.steps){let s=t-i.a[0],r=e-i.a[1];if(Math.abs(s)>60||Math.abs(r)>60)continue;let o=s*i.u+r*i.v,a=Math.abs(s*i.v-r*i.u);if(a>i.w+.45||o<0||o>i.l)continue;let c=i.ya+(i.yb-i.ya)*o/i.l;if(c<2.7&&(c>.75||a>i.w))return!0}return!1}foot(t,e){for(let i of this.steps)if(i.ya!==i.yb&&Math.hypot(t-i.a[0]-i.u*(i.l+1.5),e-i.a[1]-i.v*(i.l+1.5))<6)return!0;return!1}ok(t,e){let i=this.T.road(t,e),s=this.T.camp;if(this.under(t,e)||!(s.near(t,e)?s.ok(t,e):i[1]&&i[0]<=(this.foot(t,e)?8:i[1].ty<=2?3.4:.6))||!ia(t,e,4)||!s.near(t,e)&&this.T.wall(t,e)||Math.hypot(t+4,e+16)<10)return!1;for(let r of this.T.stalls)if(Math.abs(r.x-t)<1.3&&Math.abs(r.z-e)<1.3&&Math.hypot(r.x-t,r.z-e)<1.15)return!1;for(let r of this.api.posts)if(Math.abs(r[0]-t)<2&&Math.hypot(r[0]-t,r[1]-e)<r[2]+.35)return!1;return!0}stand(t,e){for(let i=0;i<70;i+=1.2)for(let s=0,r=i?14:1;s<r;s++){let o=s/r*6.2832+i,a=t+Math.cos(o)*i,c=e+Math.sin(o)*i;if(this.ok(a,c))return[a,c]}return[40,-10]}leave(){this.sim.me=null;let t=this.focus();return this.tr&&(this.tr.ride=0),this.sim.hide=null,this.on=null,this.car.visible=!1,this.veil=0,t}focus(){return{x:this.cam.position.x,y:this.cam.position.y,z:this.cam.position.z}}look(t,e){let i=this.fov/62*.0034;this.yaw+=t*i,this.pitch=Math.max(-1.15,Math.min(1.15,this.pitch+e*i)),this.yv=t*i,this.pv=0}floor(t,e,i){let s=Math.abs(t),r=Math.abs(e),o=this.H,a=s-o+26;if(r>11.3)return this.api.shut||r>16.35||i>9?null:a>-3&&a<-.2?7.4:a>-.3&&a<13.4&&r>13.7?Math.max(.2,7.4-Math.max(0,a)*.588):null;if(r>7.25&&r<9.15&&s>he[0]-.2&&s<he[1]+.2){let c=12.9-(Math.max(he[0],Math.min(he[1],s))-he[0])/(he[1]-he[0])*5.5;return Math.abs(c-i)<.75||i<9&&s>13.5?c:null}return i>11.5?r>5&&r<11.5&&s<o-6&&!(r>6.9&&r<9.5&&s>he[0]+.1&&s<he[1]+.4)?12.9:null:s>o-6||r>11.4||r>6.95&&r<9.45&&s>he[0]&&s<he[1]-.3?null:7.4}update(t){this.tm+=t,this.since=(this.since||0)+t;let e=this.on;if((e==="station"||this.near)&&(this.crowd(t),this.bt=(this.bt||0)-t,this.bt<0&&(this.bt=.5,this.boards())),!e)return;let i=this.keys,s=(i.w||i.arrowup?1:0)-(i.s||i.arrowdown?1:0)+(this.jy||0),r=(i.d?1:0)-(i.a?1:0)+(this.jx||0),o=(i.q||i.arrowleft?1:0)-(i.e||i.arrowright?1:0);this.yaw+=o*t*1.5,this.drag||(this.yaw+=this.yv*t*22,this.yv*=Math.exp(-t*6)),this.wh=(this.wh||0)*Math.exp(-t*5);let a=(e==="street"?i.shift?8:5.6:e==="coach"?1.7:3.1)*t,c=Math.max(-1.6,Math.min(1.6,s+this.wh)),l=Math.cos(this.yaw),f=Math.sin(this.yaw),u=(l*c+f*r)*a,h=(-f*c+l*r)*a,d=Math.hypot(u,h)>1e-4;this.step=d?(this.step||0)+Math.hypot(u,h):0;let b=this.cam;if(e==="coach"||e==="cab"){let g=this.tr;e==="coach"&&(this.p.x+=u,this.p.z=Math.max(-.6,Math.min(.6,this.p.z+h)),this.p.x>9.1&&(this.n>1?(this.setCoach(this.n-1),this.p.x=-9,this.api.hud()):this.p.x=9.1),this.p.x<-9.1&&(this.n<6?(this.setCoach(this.n+1),this.p.x=9,this.api.hud()):this.p.x=-9.1));let p=g.s+(this.k-2.5)*19.8,m=this.sim.coach(p,g.dir>0?2.1:-2.1),v=m[2]+(g.dir<0?Math.PI:0),x=Math.cos(v),M=Math.sin(v);this.car.position.set(m[0],Gs,m[1]),this.car.rotation.set(0,v,0);let S=Math.min(1,g.v/14),w=(Math.sin(this.tm*11)*.004+Math.sin(this.tm*6.3)*.005)*S,_=Math.sin(this.tm*3.1)*.008*S,L=this.p.x,y=this.p.z+_;b.position.set(m[0]+L*x+y*M,Gs+this.p.y+w,m[1]-L*M+y*x),this.aim(this.yaw+v);let E=g.dir>0?this.sim.ml-p:p,N=g.dir>0?p:this.sim.ml-p,k=g.st==="wait"?1:Math.max(1-Math.max(0,E-18)/42,1-Math.max(0,N-4)/34);this.veil=Math.max(0,Math.min(1,k));let q=ze[this.sim.next(g)],P=q[0]+g.st;if(this.next.set(P,(I,U,O)=>{I.fillStyle="#15171c",I.fillRect(0,0,U,O),I.textAlign="center",I.fillStyle="#ff9d3c",Xe(I,g.st==="dwell"?q[0]:"\u09AA\u09B0\u09C7\u09B0 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8 "+q[0],U/2,O*.36,U-24,48),I.fillStyle="#ffd9a0",Xe(I,g.st==="dwell"?"This is "+q[1]:"Next: "+q[1],U/2,O*.78,U-24,28,600)}),this.nx=q,e==="cab"){let I=Math.round(g.v*3.6),U=this.sim.left(g);this.dash.set(""+I,(O,z,H)=>{O.fillStyle="#10141d",O.fillRect(0,0,z,H),O.textAlign="center",O.fillStyle="#e9fbff",Xe(O,this.api.bn(I),z*.36,H*.45,z*.5,150),O.fillStyle="#7fd9b3",Xe(O,"\u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE",z*.36,H*.85,z*.5,40,600);for(let $=0;$<12;$++)O.fillStyle=$<I/6?$>9?"#ef6a5a":"#7fd9b3":"#29303f",O.fillRect(z*.74,H*.9-$*17,80,12)}),this.dash2.set(q[0]+U+g.st,(O,z,H)=>{O.fillStyle="#10141d",O.fillRect(0,0,z,H),O.textAlign="center",O.fillStyle="#ff9d3c",Xe(O,q[0],z/2,H*.3,z-40,72),O.fillStyle="#e9fbff",Xe(O,g.st==="dwell"?"\u09A6\u09B0\u099C\u09BE \u0996\u09CB\u09B2\u09BE":U?this.api.bn(U)+" \u09AE\u09BF":"\u099A\u09B2\u099B\u09C7",z/2,H*.72,z-40,62,600)})}}else if(e==="station"){let g=this.p,p=(v,x)=>{let M=this.floor(v,x,g.y);return M===null?!1:(g.x=v,g.z=x,g.y=M,!0)};if(d&&(p(g.x+u,g.z+h)||p(g.x+u,g.z)||p(g.x,g.z+h)),Math.abs(g.z)>13&&Math.abs(g.x)-this.H+26>12.8){let v=this.w(g.x,g.z);this.yaw+=this.st.r,this.p.set(v[0],.2,v[1]),this.on="street",this.sim.me={foot:1,x:v[0],z:v[1],h:0,v:0,L:.8,r:.5},this.api.moved();return}this.vy+=(g.y-this.vy)*(1-Math.exp(-t*12));let m=this.w(g.x,g.z);this.eh+=(1.6-this.eh)*(1-Math.exp(-t*3)),b.position.set(m[0],this.vy+this.eh+Math.sin(this.step*5)*.018,m[1]),this.aim(this.yaw+this.st.r),this.veil=0}else{let g=this.p;if(d){let p=g.y<.8,m=p&&!this.up(g.x,g.z,g.y)&&!this.ok(g.x,g.z),v=p?1:.72;for(let[x,M]of[[g.x+u*v,g.z+h*v],[g.x+u*v,g.z],[g.x,g.z+h*v]]){let S=this.up(x,M,g.y);if(S){if(g.set(x,S[0],M),S[1].st>=0&&S[2]<S[1].l-.9){this.use(S[1].st);let w=this.l(x,M);this.yaw-=this.st.r,this.at="",this.on="station",this.sim.me=null,g.set(w[0],this.floor(w[0],w[1],S[0])??S[0],w[1]),this.api.moved();return}break}if(p&&(this.ok(x,M)||m)){g.set(x,.15,M);break}}}this.vy+=(g.y-this.vy)*(1-Math.exp(-t*12)),this.eh+=(1.9-this.eh)*(1-Math.exp(-t*3)),this.sim.me&&(this.sim.me.x=g.x,this.sim.me.z=g.z),b.position.set(g.x,this.vy+this.eh+Math.sin(this.step*3.6)*.025,g.z),this.aim(this.yaw),this.veil=0}}aim(t){let e=Math.cos(this.pitch),i=this.cam.position;this.dir=this.dir||new xu,this.dir.set(Math.cos(t)*e,Math.sin(this.pitch),-Math.sin(t)*e),this.cam.up.set(0,1,0),this.cam.lookAt(i.x+this.dir.x,i.y+this.dir.y,i.z+this.dir.z)}};var $x=["#f4e6c6","#f0d08c","#eeb77c","#e79a7c","#f3ead9","#bcd3a0","#8fc3b4","#a9cbe0","#f1c4b4","#c5634a","#d9c3df","#f6efe2","#e8d3a8","#b9704f","#cfe0dc","#ecd9b8"],gu=["#d9d0bf","#cdc6b8","#e4dac6","#c9826a","#bfc7b4"],bu=["#a9bfc6","#c9785a","#8fb0ba","#7fa58c"],vu="#e8d9bd",Jx=[[-560,-7800,"\u09A6\u09BF\u09AF\u09BC\u09BE\u09AC\u09BE\u09A1\u09BC\u09BF \u09A1\u09BF\u09AA\u09CB, \u099F\u09CD\u09B0\u09C7\u09A8\u09C7\u09B0 \u09AC\u09BE\u09A1\u09BC\u09BF","Diabari depot, where the trains sleep"],[-228,-519,"\u09B8\u09CB\u09B9\u09B0\u09BE\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A6\u09C0 \u0987\u09A8\u09A1\u09CB\u09B0 \u09B8\u09CD\u099F\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09AE","Suhrawardi Indoor Stadium"],[43,32,"\u09B6\u09BE\u09B9 \u0986\u09B2\u09C0 \u09AA\u09CD\u09B2\u09BE\u099C\u09BE","Shah Ali Plaza"],[1086,3137,"\u09AC\u09BF\u09B8\u09BF\u098F\u09B8 \u0995\u09AE\u09CD\u09AA\u09BF\u0989\u099F\u09BE\u09B0 \u09B8\u09BF\u099F\u09BF","BCS Computer City"],[1255,3092,"\u09AC\u09BF\u09AE\u09BE\u09A8 \u09AC\u09BE\u09B9\u09BF\u09A8\u09C0 \u099C\u09BE\u09A6\u09C1\u0998\u09B0","Air Force Museum"],[1296,4184,"\u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6-\u099A\u09C0\u09A8 \u09AE\u09C8\u09A4\u09CD\u09B0\u09C0 \u09B8\u09AE\u09CD\u09AE\u09C7\u09B2\u09A8 \u0995\u09C7\u09A8\u09CD\u09A6\u09CD\u09B0","Bangladesh China Friendship Conference Centre"],[1666,5368,"\u0987\u09B8\u09CD\u09AA\u09BE\u09B9\u09BE\u09A8\u09C0 \u0987\u09B8\u09B2\u09BE\u09AE\u09BF\u09AF\u09BC\u09BE \u099A\u0995\u09CD\u09B7\u09C1 \u09B9\u09BE\u09B8\u09AA\u09BE\u09A4\u09BE\u09B2","Ispahani Islamia Eye Hospital"],[2442,5954,"\u0993\u09AF\u09BC\u09BE\u09B8\u09BE \u09AD\u09AC\u09A8","WASA Bhaban"],[2503,6322,"\u09B8\u09BE\u09B0\u09CD\u0995 \u09AB\u09CB\u09AF\u09BC\u09BE\u09B0\u09BE","SAARC Fountain","saarc"],[2643,6359,"\u09B8\u09CB\u09A8\u09BE\u09B0\u0997\u09BE\u0981\u0993 \u09B9\u09CB\u099F\u09C7\u09B2","Sonargaon Hotel"],[2893,7278,"\u0987\u09A8\u09CD\u099F\u09BE\u09B0\u0995\u09A8\u09CD\u099F\u09BF\u09A8\u09C7\u09A8\u09CD\u099F\u09BE\u09B2 \u09B9\u09CB\u099F\u09C7\u09B2","InterContinental Hotel"],[2835,7491,"\u09AC\u09BE\u09B0\u09A1\u09C7\u09AE \u09B9\u09BE\u09B8\u09AA\u09BE\u09A4\u09BE\u09B2","BIRDEM Hospital"],[2610,7688,"\u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u099C\u09BE\u09A6\u09C1\u0998\u09B0","National Museum"],[2672,7892,"\u099A\u09BE\u09B0\u09C1\u0995\u09B2\u09BE \u0985\u09A8\u09C1\u09B7\u09A6","Faculty of Fine Art"],[2656,7960,"\u0995\u09AC\u09BF \u0995\u09BE\u099C\u09C0 \u09A8\u099C\u09B0\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE\u09C7\u09B0 \u09B8\u09AE\u09BE\u09A7\u09BF","Tomb of the poet Kazi Nazrul Islam"],[2752,8229,"\u09B0\u09BE\u099C\u09C1 \u09AD\u09BE\u09B8\u09CD\u0995\u09B0\u09CD\u09AF \u0986\u09B0 \u099F\u09BF\u098F\u09B8\u09B8\u09BF","Raju Memorial and TSC"],[3183,8621,"\u09A4\u09BF\u09A8 \u09A8\u09C7\u09A4\u09BE\u09B0 \u09AE\u09BE\u099C\u09BE\u09B0","Mausoleum of Three Leaders","three"],[3221,8744,"\u09A6\u09CB\u09AF\u09BC\u09C7\u09B2 \u099A\u09A4\u09CD\u09AC\u09B0","Doyel Chattar","doyel"],[3388,8816,"\u0995\u09BE\u09B0\u09CD\u099C\u09A8 \u09B9\u09B2","Curzon Hall"],[3563,8668,"\u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u09B9\u09BE\u0987\u0995\u09CB\u09B0\u09CD\u099F\u09C7\u09B0 \u0997\u09C7\u099F","Old High Court gate"],[3893,8586,"\u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u09AA\u09CD\u09B0\u09C7\u09B8 \u0995\u09CD\u09B2\u09BE\u09AC","National Press Club"],[4483,8579,"\u09AC\u09BE\u09AF\u09BC\u09A4\u09C1\u09B2 \u09AE\u09CB\u0995\u09BE\u09B0\u09B0\u09AE \u099C\u09BE\u09A4\u09C0\u09AF\u09BC \u09AE\u09B8\u099C\u09BF\u09A6","Baitul Mukarram National Mosque"],[4910,8736,"\u09AC\u09B2\u09BE\u0995\u09BE \u09AD\u09BE\u09B8\u09CD\u0995\u09B0\u09CD\u09AF","Balaka sculpture","balaka"],[5393,8904,"\u09B6\u09BE\u09AA\u09B2\u09BE \u099A\u09A4\u09CD\u09AC\u09B0","Shapla Square","shapla"]],jx=[[3388,8816,"#b8523c"],[4483,8579,"#f4f3ee"],[2610,7688,"#d9d6cc"],[2672,7892,"#c4694c"],[1296,4184,"#eceae2"]],ma=class{constructor(t,e,i){Object.assign(this,{scene:t,lite:i,D:e,sts:[],P:new Map,S:new Map,up:[],lamps:[],walls:[]});let s=e.track,r=this.T=[];for(let o=0;o<s.length;o+=2)r.push([s[o]/20,s[o+1]/20]);this.N=r.length,this.len=(this.N-1)*10,this.stops=e.stops,this.half=e.half,this.C=e.chunk,this.K=e.c.length,this.mat=_n({defs:{WIN:1}}),this.mat.shadowSide=je,this.dep=$o(),this.gm=_n({double:!0}),this.gm.depthWrite=!1,this.glass=_n({defs:{WIN:1,GLASS:1},double:!0,rough:.08}),Object.assign(this.glass,Os),this.stops.forEach((o,a)=>{let c=this.at(o-85),l=this.at(o+85);this.sts.push({cx:(c[0]+l[0])/2,cz:(c[1]+l[1])/2,r:Math.atan2(-(l[1]-c[1]),l[0]-c[0]),L:Math.hypot(l[0]-c[0],l[1]-c[1]),q:[0,a,...ze[a]],a:c,b:l})}),this.poi=Jx.map(o=>{let a=1e9,c=0;r.forEach((u,h)=>{let d=Math.hypot(u[0]-o[0],u[1]-o[1]);d<a&&(a=d,c=h)});let l=this.dir(c),f=(o[0]-r[c][0])*-l[1]+(o[1]-r[c][1])*l[0];return{s:c*10,side:Math.sign(f),d:a,n:[o[2],o[3]],k:o[4],x:o[0],z:o[1]}}),this.track(),this.cars()}dir(t){let e=this.T,i=e[Math.max(0,t-1)],s=e[Math.min(this.N-1,t+1)],r=Math.hypot(s[0]-i[0],s[1]-i[1])||1;return[(s[0]-i[0])/r,(s[1]-i[1])/r]}at(t){let e=Math.max(0,Math.min(this.N-1.001,t/10)),i=Math.floor(e),s=e-i,r=this.T[i],o=this.T[i+1];return[r[0]+(o[0]-r[0])*s,r[1]+(o[1]-r[1])*s]}track(){let t=this.T,e=i=>this.stops.some(s=>Math.abs(s-i)<80);for(let i=0;i<this.K;i++){let s=i*this.C,r=Math.min(this.N-1,s+this.C);if(r-s<2)continue;let o=new tt,a=t[Math.min(r,s+(this.C>>1))];o.at(9999,0);let c=[];for(let f=s;f<=r;f+=2)c.push(t[f]);c[c.length-1]!==t[r]&&c.push(t[r]),ca(o,c,9.6,10.4,11.9,"#cfcac0","#ded8ca");for(let f of[4.7,-4.7])ca(o,un(c,f),.3,11.9,13,"#fbfaf4","#efece2");for(let f of[2.82,1.38,-1.38,-2.82])ca(o,un(c,f),.16,11.9,12.1,"#77757f");for(let f=s+(s%3?3-s%3:0);f<r;f+=3){let[u,h]=t[f],d=this.dir(f),b=Math.atan2(-d[1],d[0]);if(!e(f*10)){o.cyl(u,0,h,1.05,.97,8.2,12,"#ece8dc"),o.xf(u,0,h,b),o.box(0,8.2,0,2.6,2.2,3,"#ece8dc",{tz:2.7,r:0});for(let g of[4.55,-4.55])o.box(0,11.9,g,.22,6.6,.22,"#8f9aa1");o.box(0,18.3,0,.2,.22,9.3,"#8f9aa1"),o.M=null}}let l=this.mesh(o,a);l.userData.s=(s+r)*5,(this.V=this.V||[]).push(l)}}mesh(t,e,i=!0){let s=new ue(t.build(),this.mat);return s.castShadow=i,s.receiveShadow=!0,s.customDepthMaterial=this.dep,this.scene.add(s),s}piece(t){let e=this.D,i=e.c[t],s=[e.org[t*2],e.org[t*2+1]],r=dn(t*77+5),o=t*this.C,a=Math.min(this.N-1,o+this.C),c=this.T,l=this.half,f=_=>{let L=[],y=s[0],E=s[1];for(let N=0;N<_.length;N+=2)y+=_[N],E+=_[N+1],L.push([y/2,E/2]);return L},u=new tt,h=new tt,d=new tt,b=[],g=[];h.at(9999,0),u.at(9999,0),d.at(9999,0);{let _=[],L=[];for(let q=o;;q=Math.min(a,q+5)){let P=this.dir(q),I=c[q];if(_.push([I[0]+P[1]*l,I[1]-P[0]*l]),L.push([I[0]-P[1]*l,I[1]+P[0]*l]),q>=a)break}let y={n:[0,1,0],id:.01},E="#f0dfbd",N=-16;for(let q=0;q<_.length-1;q++){let P=_[q],I=_[q+1],U=L[q],O=L[q+1];d.quad([P[0],0,P[1]],[U[0],0,U[1]],[O[0],0,O[1]],[I[0],0,I[1]],vu,y),d.quad([I[0],N,I[1]],[P[0],N,P[1]],[P[0],0,P[1]],[I[0],0,I[1]],E,{id:.02}),d.quad([U[0],N,U[1]],[O[0],N,O[1]],[O[0],0,O[1]],[U[0],0,U[1]],E,{id:.02})}let k=(q,P)=>{d.quad([q[0],N,q[1]],[P[0],N,P[1]],[P[0],0,P[1]],[q[0],0,q[1]],E,{id:.02}),d.quad([P[0],N,P[1]],[q[0],N,q[1]],[q[0],0,q[1]],[P[0],0,P[1]],E,{id:.02})};o===0&&k(_[0],L[0]),a===this.N-1&&k(_[_.length-1],L[L.length-1])}t===0&&this.depot(u,h,d);let p=.1,m=[];for(let _ of i.a){let L=f(_.slice(1));if(u.flat(L,p,["#a9cc7c","#8fb868","#9fca70","#5fb6c9"][_[0]],null,.05),_[0]<2){let[y,E,N]=zs(L),k=Math.min(this.lite?14:30,Math.round(Math.abs(N)/(_[0]?260:620))),q=Math.min(...L.map(O=>O[0])),P=Math.max(...L.map(O=>O[0])),I=Math.min(...L.map(O=>O[1])),U=Math.max(...L.map(O=>O[1]));for(let O=0,z=0;O<k*4&&z<k;O++){let H=q+r()*(P-q),$=I+r()*(U-I);Kx(L,H,$)&&(m.push([H,$]),z++)}}}let v=i.r.map(_=>({w:_[0],t:_[1],ow:_[2],P:f(_.slice(4))})).sort((_,L)=>L.t-_.t||_.w-L.w),x=_=>_<2?"#8f8b96":"#a9a2a5";for(let _ of v)if(_.t<2){u.ribbon(_.P,_.w+6,p,"#dcc9a2",.4);for(let L of[_.P[0],_.P[_.P.length-1]])Mu(u,L,_.w/2+3,p,"#dcc9a2",.4)}for(let _ of v){u.ribbon(_.P,_.w,p,x(_.t),.42);for(let L of _.P)Mu(u,L,_.w/2,p,x(_.t),.42)}for(let _ of v)if(_.t<2){let L=_.ow?Math.max(1,Math.round(_.w/3.4)):2;for(let y=1;y<L;y++)Qx(u,un(_.P,_.w/2-_.w*y/L),p,.13);for(let y of[1,-1])yu(_.P,y*(_.w/2+1.7),26,8+r()*10,(E,N,k,q)=>{v.some(I=>I!==_&&tg(I.P,E,N)<I.w/2+1)||(r()<.55?m.push([E,N]):g.push([E,N,Math.atan2(-q,k)+(y>0?Math.PI/2:-Math.PI/2)]))})}this.roads=this.roads||new Map,this.roads.set(t,v.filter(_=>_.t<2&&_.P.length>1).map(_=>{let L=[0];for(let y=1;y<_.P.length;y++)L.push(L[y-1]+Math.hypot(_.P[y][0]-_.P[y-1][0],_.P[y][1]-_.P[y-1][1]));return{..._,L,len:L[L.length-1]}}).filter(_=>_.len>45));for(let _ of i.b){let L=f(_.slice(2)),[y,E,N]=zs(L),k=_[0],q=k*3.1+.6,P=Math.floor(r()*90)+.1*Math.floor(r()*5),I=Math.abs(N);if(this.poi.some(z=>z.k&&Math.hypot(z.x-y,z.z-E)<22))continue;h.at(y,E);let U=jx.find(z=>Math.hypot(z[0]-y,z[1]-E)<26),O=U?U[2]:_[1]?"#e6ecd9":k>11&&r()<.5?["#7fa3bd","#8fb3c4","#6f93ab"][r()*3|0]:$x[r()*16|0];if(k===1)h.prism(L,0,3.2,bu[r()*4|0],{win:3,seed:P,top:bu[r()*4|0]});else if(I>160&&!this.lite?h.bevel(L,0,q,O,{win:1,seed:P,top:gu[r()*5|0]}):h.prism(L,0,q,O,{win:1,seed:P,top:gu[r()*5|0]}),I>80&&r()<.7){let[z,H]=L,$=Math.atan2(-(H[1]-z[1]),H[0]-z[0]);h.box(y,q,E,3.6,2.4,2.8,O,{r:$,top:"#e4dac6"}),r()<.6&&h.cyl(y+Math.cos($)*3.4,q,E-Math.sin($)*3.4,.8,.8,1.5,9,r()<.6?"#26262e":"#2f6fae")}_[1]&&k>1&&(h.blob(y,q+1.2,E,2.6,2.6,2.6,"#8fb8a4",0,1),h.cyl(L[0][0]*.8+y*.2,q,L[0][1]*.8+E*.2,.8,.65,9,7,"#e6ecd9")),b.push([y,E,Math.sqrt(I)*.6])}for(let[_,L]of m){if(b.some(N=>Math.hypot(N[0]-_,N[1]-L)<N[2]+2)||this.near(_,L,o,a)<7)continue;let y=.8+r()*.6,E=["#6fa84f","#5f9d45","#7fb356","#8aa94a","#4f8f45"][r()*5|0];h.at(_,L),h.cyl(_,0,L,.2,.15,2.6*y,5,"#7b6152",{cap:!1}),h.blob(_,3.9*y,L,2*y,1.7*y,1.9*y,E,r()*9,0),h.blob(_+.5*y,4.9*y,L+.3*y,1.4*y,1.2*y,1.4*y,E,r()*9,0)}for(let[_,L,y]of g)h.at(_,L),h.box(_,0,L,.16,7.4,.16,"#6d747c",{tx:.6,tz:.6}),h.xf(_,0,L,y),h.box(.9,7.3,0,1.9,.1,.12,"#6d747c"),h.box(1.7,7.18,0,.8,.1,.26,"#fff6cf",{win:5}),h.M=null;for(let _ of this.poi)_.k&&Math.floor(_.s/10/this.C)===t&&(h.at(_.x,_.z),eg[_.k](h,_.x,_.z,u));let M=new ue(u.build(),this.gm);M.receiveShadow=!0,M.renderOrder=-9,this.scene.add(M);let S=this.mesh(h,c[o]),w=new ue(d.build(),this.mat);return w.receiveShadow=!0,w.renderOrder=-10,M.add(w),{gg:M,m:S,k:t,t:0,lamps:g.map(_=>[_[0]+Math.cos(_[2])*1.7,_[1]-Math.sin(_[2])*1.7])}}near(t,e,i,s){let r=1e9;for(let o=Math.max(0,i-20);o<=Math.min(this.N-1,s+20);o+=1)r=Math.min(r,Math.abs(this.T[o][0]-t)+Math.abs(this.T[o][1]-e)>60?1e9:Math.hypot(this.T[o][0]-t,this.T[o][1]-e));return r}depot(t,e,i){let s=[[-1090,-7990],[-1085,-7690],[-560,-7672],[-150,-7640],[-20,-7650],[-20,-7760],[-330,-7830],[-560,-7990],[-1e3,-8090]];i.flat(s,0,vu,null,.01);for(let r=0;r<s.length;r++){let o=s[r],a=s[(r+1)%s.length];for(let[c,l]of[[o,a],[a,o]])i.quad([c[0],-16,c[1]],[l[0],-16,l[1]],[l[0],0,l[1]],[c[0],0,c[1]],"#f0dfbd",{id:.02})}t.flat([[-885,-7730],[-560,-7730],[-300,-7700],[-300,-7750],[-520,-7800],[-700,-7960],[-885,-7960]],.1,"#cfc6b4",null,.3);for(let r of this.D.yard){let o=dl(r);for(let a of[.72,-.72])t.ribbon(un(o,a),.16,.12,"#77757f",.5)}for(let r=0;r<7;r++){let o=-7748-r*6.6;e.at(-835,o),e.box(-838,0,o,72,7.2,5.6,r%2?"#c9d3d6":"#dfe6e6",{win:3,seed:r,top:r%2?"#8fb0ba":"#a9bfc6"})}e.at(-820,-7840),e.box(-815,0,-7838,64,9.5,44,"#e9e4d6",{win:1,seed:4,top:"#1f8a55"});for(let r=0;r<4;r++)for(let o=0;o<6;o++)e.at(-640+o*20,-7774-r*9),e.box(-640+o*19.9-60,.3,-7772-r*6.4+o*-1.6,19.4,3.5,2.9,"#f4f3f8",{top:"#dfe3e8"}),e.box(-640+o*19.9-60,1.7,-7772-r*6.4+o*-1.6,19.45,.5,2.95,"#c4362f")}stop(t){if(this.S.has(t))return this.S.get(t);let e=this.sts[t],i=new tt,s=new tt,r=[];fu(i,{road:()=>[9],posts:[]},f=>r.push(f),s,e);let o=this.mesh(i),a=new Mn,c=new ue(s.build(),this.glass);c.renderOrder=3,a.add(c,Nn(r,1024,512,110)),this.scene.add(a);let l={m:o,a,i:t};return this.S.set(t,l),l}show(t,e,i,s,r){let o=Math.max(0,Math.floor((t-e)/10/this.C)),a=Math.min(this.K-1,Math.floor((t+i)/10/this.C)),c=[];for(let u=o;u<=a;u++)c.push(u);c.sort((u,h)=>Math.abs((u+.5)*this.C*10-t)-Math.abs((h+.5)*this.C*10-t));let l=r?99:1,f=!1;for(let u of c)if(!this.P.has(u)&&l>0){let h=this.piece(u);h.t=r?1:0,this.P.set(u,h),l--,f=!0,r?h.m.scale.y=1:h.m.scale.y=.001}for(let[u,h]of this.P){let d=u>=o&&u<=a;if(h.m.visible!==d&&(h.m.visible=h.gg.visible=d,f=!0,d&&!r&&(h.t=0)),d&&h.t<1){h.t=Math.min(1,h.t+s/.9);let b=1-(1-h.t)**3;h.m.scale.y=Math.max(.001,b+Math.sin(h.t*3.14159)*.06),h.t===1&&(f=!0)}if(!d&&this.P.size>12&&Math.abs((u+.5)*this.C*10-t)>3500){for(let b of[h.m,h.gg]){this.scene.remove(b),b.geometry.dispose();for(let g of b.children)g.geometry.dispose()}this.P.delete(u),this.roads.delete(u)}}this.stops.forEach((u,h)=>{let d=u>t-e-200&&u<t+i+200;d&&!this.S.has(h)&&l>0&&(this.stop(h),l--,f=!0);let b=this.S.get(h);b&&b.m.visible!==d&&(b.m.visible=b.a.visible=d,f=!0)});for(let u of this.V)u.visible=Math.abs(u.userData.s-t)<4200;return f}cars(){let t=this.lite?14:30;this.fleet=["car","cng","bus","rick","micro"].map((e,i)=>{let s=e==="bus"?t>>1:t,r=fi((this.lite?es[e]||qe[e]:qe[e])().build(1),s,this.scene,{dyn:1,cast:!1}),o=e==="cng"?["#1f8a55"]:e==="bus"?["#c4362f","#2f6fae","#1f8a55","#e6a23c"]:["#ffffff","#c9ced4","#26262e","#a8322d","#2f4f7a","#e6a23c"],a=new Gt;for(let c=0;c<s;c++)a.set(o[(c*7+i)%o.length]),r.geometry.attributes.iCol.setXYZ(c,a.r,a.g,a.b);return{k:e,m:r,V:Array.from({length:s},()=>({v:({rick:4,bus:8,cng:8}[e]||10)*(.8+Math.random()*.4)})),sc:yl[e]&&yl[e][6]||1}})}drive(t,e){let i=[];for(let[r,o]of this.P)o.m.visible&&i.push(...this.roads.get(r)||[]);let s=i.reduce((r,o)=>r+o.len,0);for(let r of this.fleet)r.V.forEach((o,a)=>{if(!o.r||!i.includes(o.r)){if(!s){Sn(r.m,a,0,-99,0,0,.001),o.r=null;return}let x=Math.random()*s;o.r=i.find(M=>(x-=M.len)<=0)||i[0],o.d=o.r.ow||Math.random()<.5?1:-1,o.s=Math.random()*o.r.len,o.o=Math.random(),o.age=0}if(o.age+=t,o.s+=o.v*t*o.d,o.s<0||o.s>o.r.len){o.r=null,Sn(r.m,a,0,-99,0,0,.001);return}let c=o.r,l=1;for(;l<c.L.length-1&&c.L[l]<o.s;)l++;let f=c.P[l-1],u=c.P[l],h=c.L[l]-c.L[l-1]||1,d=(o.s-c.L[l-1])/h,b=(u[0]-f[0])/h,g=(u[1]-f[1])/h,p=Math.max(1,Math.round(c.w/3.4)),m=c.ow?c.w/2-c.w*(Math.floor(o.o*p)+.5)/p:c.w*.24*o.d,v=Math.min(1,o.age*2,o.s/6+.01,(c.len-o.s)/6+.01);Sn(r.m,a,f[0]+b*h*d+g*m,.12,f[1]+g*h*d-b*m,Math.atan2(-g*o.d,b*o.d),Math.max(.001,v)*r.sc)}),r.m.instanceMatrix.needsUpdate=!0}},Kx=(n,t,e)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++)n[s][1]>e!=n[r][1]>e&&t<(n[r][0]-n[s][0])*(e-n[s][1])/(n[r][1]-n[s][1])+n[s][0]&&(i=!i);return i},Mu=(n,t,e,i,s,r)=>{let o=[];for(let a=0;a<10;a++)o.push([t[0]+Math.cos(a/10*6.2832)*e,t[1]+Math.sin(a/10*6.2832)*e]);n.flat(o,i,s,null,r)},yu=(n,t,e,i,s)=>{let r=t?un(n,t):n,o=i;for(let a=0;a<r.length-1;a++){let[c,l]=r[a],[f,u]=r[a+1],h=Math.hypot(f-c,u-l);if(h<.05)continue;let d=(f-c)/h,b=(u-l)/h;for(;o<h;)s(c+d*o,l+b*o,d,b),o+=e;o-=h}},Qx=(n,t,e,i)=>yu(t,0,8,3,(s,r,o,a)=>n.quad([s-o*1.5-a*i,e,r-a*1.5+o*i],[s+o*1.5-a*i,e,r+a*1.5+o*i],[s+o*1.5+a*i,e,r+a*1.5-o*i],[s-o*1.5+a*i,e,r-a*1.5-o*i],"#ffffff",{n:[0,1,0],id:.43})),tg=(n,t,e)=>{let i=1e9;for(let s=0;s<n.length-1;s++){let[r,o]=n[s],a=n[s+1][0]-r,c=n[s+1][1]-o,l=a*a+c*c||1,f=Math.max(0,Math.min(1,((t-r)*a+(e-o)*c)/l));i=Math.min(i,Math.hypot(t-r-a*f,e-o-c*f))}return i},pa=(n,t,e,i)=>Array.from({length:i},(s,r)=>[n+Math.cos(r/i*6.2832)*e,t+Math.sin(r/i*6.2832)*e]),eg={saarc(n,t,e){n.bevel(pa(t,e,13,28),.1,.8,"#e6e0d2",{top:"#d8d0bf"}),n.cyl(t,.8,e,11,11,.12,28,"#5fb6c9",{capCol:"#7cc7d6"});for(let i=0;i<7;i++){let s=i/7*6.2832,r=Math.cos(s),o=Math.sin(s);for(let a=0;a<7;a++){let c=a/7,l=(a+1)/7,f=g=>7.6*(1-g)+1.2*g,u=g=>.9+13*Math.sin(g*1.5708),h=[t+r*f(c),u(c),e+o*f(c)],d=[t+r*f(l),u(l),e+o*f(l)],b=.34;n.quad([h[0]-o*b,h[1],h[2]+r*b],[h[0]+o*b,h[1],h[2]-r*b],[d[0]+o*b,d[1],d[2]-r*b],[d[0]-o*b,d[1],d[2]+r*b],"#cfd8dc"),n.quad([h[0]+o*b,h[1],h[2]-r*b],[h[0]-o*b,h[1],h[2]+r*b],[d[0]-o*b,d[1],d[2]+r*b],[d[0]+o*b,d[1],d[2]-r*b],"#aebcc4")}n.cyl(t+r*4,.9,e+o*4,.1,.02,4.4,5,"#e9f6fa")}n.blob(t,14.2,e,1.5,.5,1.5,"#dfe6ea",0,1)},three(n,t,e){n.box(t,0,e,20,1.2,20,"#e6dfd0",{top:"#efe9da"});for(let[s,r]of[[0,1],[2.0944,.92],[4.1888,.92]]){let c=h=>{let d=h/9*2-1;return[d*5.2,(1-Math.abs(d)**1.7)*20*r+1.2]},l=Math.cos(s),f=Math.sin(s),u=(h,d,b)=>[t+l*h-f*(b+3.4),d,e+f*h+l*(b+3.4)];for(let h=0;h<9;h++){let[d,b]=c(h),[g,p]=c(h+1);for(let m of[.7,-.7]){let v=u(d,b,m),x=u(g,p,m),M=u(g*.74,Math.max(1.2,p-2.3),m),S=u(d*.74,Math.max(1.2,b-2.3),m);m>0?n.quad(S,M,x,v,"#d8cbb2"):n.quad(v,x,M,S,"#c9bba1"),m>0?n.quad(v,x,M,S,"#d8cbb2"):n.quad(S,M,x,v,"#c9bba1")}n.quad(u(d,b,.7),u(g,p,.7),u(g,p,-.7),u(d,b,-.7),"#efe4cc"),n.quad(u(d,b,-.7),u(g,p,-.7),u(g,p,.7),u(d,b,.7),"#efe4cc")}}},doyel(n,t,e){n.bevel(pa(t,e,10,24),.1,1,"#e6e0d2",{top:"#8dbb63"}),n.cyl(t,1,e,3,2.4,2.6,14,"#e9e2d2",{capCol:"#d8d0bf"});for(let i of[1,-1]){let s=t+i*1.7,r=1.5;n.blob(s,6,e,1.5*r,.95*r,.8*r,"#23242b",0,1),n.blob(s,5.6,e,1.25*r,.7*r,.74*r,"#fbfaf4",0,1),n.blob(s+i*1.35*r,7.1,e,.62*r,.58*r,.52*r,"#23242b",0,1),n.box(s+i*2.1*r,7,e,.7,.16,.16,"#5a5a63"),n.box(s-i*1.9*r,6.7,e,2.6,.24,.7,"#23242b",{sh:0});for(let o of[.3,-.3])n.box(s+o,3.6,e+o*.6,.12,1.7,.12,"#5a5a63")}},balaka(n,t,e){n.bevel(pa(t,e,6,18),.1,1,"#e6e0d2",{top:"#5fb6c9"});for(let[i,s,r]of[[-1.6,0,7.5],[1.4,.9,9],[.4,-1.5,6.2]]){let o=t+i,a=e+s;n.cyl(o,1,a,.12,.1,r*.5,5,"#d9d4c8"),n.blob(o,1+r*.62,a,.8,1.5,.7,"#ffffff",0,1),n.cyl(o+.25,1+r*.72,a,.24,.14,r*.34,6,"#ffffff"),n.blob(o+.4,1+r*1.08,a,.34,.26,.24,"#ffffff",0,1),n.box(o+.95,1+r*1.05,a,.9,.1,.1,"#e0a93f")}},shapla(n,t,e){n.bevel(pa(t,e,17,30),.1,.9,"#e6e0d2",{top:"#d8d0bf"}),n.cyl(t,.9,e,14.6,14.6,.12,30,"#4fa9bf",{capCol:"#6cc0d2"}),n.cyl(t,1,e,3.2,2.2,2.4,16,"#efe9da");for(let[i,s,r,o,a]of[[10,7.4,4.4,"#ffffff",0],[10,5.6,7,"#f6f3fa",.31],[8,3.4,9,"#ffffff",.1]])for(let c=0;c<i;c++){let l=c/i*6.2832+a,f=Math.cos(l),u=Math.sin(l),h=s*.3,d=[t+f*1.2,3.2,e+u*1.2],b=[t+f*s,3.2+r,e+u*s],g=[t+f*s*.62-u*h,3.2+r*.42,e+u*s*.62+f*h],p=[t+f*s*.62+u*h,3.2+r*.42,e+u*s*.62-f*h];n.quad(d,p,b,g,o,{id:.5+i*.01}),n.quad(g,b,p,d,"#e3dcec",{id:.52+i*.01})}n.blob(t,5.4,e,1.3,1.5,1.3,"#f6cb4f",0,1);for(let i=0;i<8;i++){let s=i/8*6.2832+.2;n.cyl(t+Math.cos(s)*11.4,1.02,e+Math.sin(s)*11.4,1.9,1.9,.1,12,"#5f9d45",{capCol:"#79b356"})}}};fe.enabled=!1;var ie=n=>document.querySelector(n),xa=n=>[...document.querySelectorAll(n)],Pi=document.documentElement,ng=matchMedia("(pointer:coarse)").matches,ig=Math.min(innerWidth,innerHeight)<620,Wn=ng||ig,sg=matchMedia("(prefers-reduced-motion:reduce)").matches,rg="\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF",Su=n=>String(n).replace(/\d/g,t=>rg[t]),Eu=(n,t)=>{try{return localStorage.getItem(n)||t}catch{return t}},_u=(n,t)=>{try{localStorage.setItem(n,t)}catch{}},Nr=Eu("town-lang","bn"),De=(n,t)=>Nr==="bn"?n:t,ga=n=>Nr==="bn"?Su(n):String(n),wu=n=>{try{/fardinraafi\.com$/.test(location.hostname)&&navigator.sendBeacon&&navigator.sendBeacon("/api/track",new Blob([JSON.stringify({e:n})],{type:"application/json"}))}catch{}},Tl=ie("#stage"),qn=ie("#c"),Al=ie("#load"),Dr=null;try{Dr=qn.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"})}catch{}Dr?og().catch(n=>{console.error(n),Pi.classList.add("no3d"),Al.remove()}):(Pi.classList.add("no3d"),Al.remove());var Rl=class{constructor(t,e){Object.assign(this,{L:e,stops:e.stops,ml:e.len,P:[],V:[],hide:null,fast:1,T:{stalls:[]}});let i=10;this.cm=fi(qe.coach().build(1),i*6,t,{dyn:1,cast:!1}),this.nm=fi(qe.nose().build(1),i*2,t,{dyn:1});let s=this.stops[0],r=this.stops[15];this.trains=Array.from({length:i},(o,a)=>{let c=a%2?-1:1,l=s+(r-s)*((a>>1)+.5)/(i/2);return this.put({kind:"t",i:a,id:a,v:20,trip:0,t:0,done:0,pax:600+(Math.random()*900|0),sg:c},c,l)})}put(t,e,i){t.dir=e,t.s=i,t.st="run",t.at=-1;let s=0;for(;s<15&&(this.stops[e>0?s:15-s]-i)*e<60;)s++;return t.k=s,t.sg=e,t}ix(t){return t.dir>0?t.k:15-t.k}next(t){return t.st==="dwell"?t.at:this.ix(t)}left(t){return t.st==="dwell"?0:Math.max(0,Math.round((this.stops[this.ix(t)]-t.s)*t.dir))}rail(t,e){let i=this.L.at(t),s=this.L.at(t-6),r=this.L.at(t+6),o=Math.hypot(r[0]-s[0],r[1]-s[1])||1,a=(r[0]-s[0])/o,c=(r[1]-s[1])/o;return[i[0]+c*e,i[1]-a*e,Math.atan2(-c,a)]}coach(t,e){let i=this.rail(t-7,e),s=this.rail(t+7,e);return[(i[0]+s[0])/2,(i[1]+s[1])/2,Math.atan2(-(s[1]-i[1]),s[0]-i[0])]}due(t,e){let i=this.stops[e],s=(i-t.s)*t.dir;if(t.st==="dwell"&&t.at===e)return 0;let r=(a,c)=>a/19+c*15;if(s>0){let a=t.dir>0?e:15-e;return r(s,Math.max(0,a-t.k))+(t.st==="dwell"?t.t:0)+5}let o=t.dir>0?this.stops[15]-t.s:t.s-this.stops[0];return r(Math.max(0,o)+(this.stops[15]-this.stops[0])+(t.dir>0?i-this.stops[0]:this.stops[15]-i),20)+40}eta(t,e){let i=this.stops[0],s=this.stops[15],r=this.stops[e];return Math.min(...this.trains.map(o=>{if(o.dir===t)return this.due(o,e);let a=o.dir>0?s-o.s:o.s-i,c=o.dir>0?s-r:r-i;return(Math.max(0,a)+c)/19+(Math.max(0,15-o.k)+(o.dir>0?15-e:e))*12+20}))}call(t,e){(t>0&&e===15||t<0&&e===0)&&(t=-t);let i=this.trains.filter(s=>s.dir===t&&!s.ride).sort((s,r)=>this.due(s,e)-this.due(r,e))[0];return this.due(i,e)>24&&(this.put(i,t,this.stops[e]-t*340),i.v=18),i}step(t){for(let e of this.trains){let i=t*(e.ride?this.fast:1);for(let s=i;s>0;s-=.06)this.one(e,Math.min(.06,s))}}one(t,e){if(t.st==="run"){let i=(this.stops[this.ix(t)]-t.s)*t.dir,s=Math.min(26,Math.sqrt(Math.max(0,2*.95*i)));t.v+=Math.max(-1.4*e,Math.min(1.05*e,s-t.v)),i<.35?(t.v=0,t.st="dwell",t.t=this.ix(t)===15||this.ix(t)===0?14:10,t.at=this.ix(t)):(t.s+=t.v*e*t.dir,t.trip+=t.v*e)}else{if(t.t-=e,t.t>0)return;t.k>=15?(t.dir*=-1,t.sg=t.dir,t.k=0,t.t=8,t.ride&&this.turned&&this.turned(t)):t.k++,t.t<=0&&(t.st="run",t.at=-1,t.v=0)}}draw(t){let e=this.hide||[-1,-1],i=0,s=0;for(let r of this.trains){let o=r.dir>0?2.1:-2.1,a=Math.abs(r.s-t)>3600;for(let c=0;c<6;c++){let l=r.s+(c-2.5)*19.8,f=c===0||c===5,u=c===0?-1:1,h=a?null:this.coach(l,o);h&&i!==e[0]?Sn(this.cm,i,h[0],Gs,h[1],h[2],1):Sn(this.cm,i,0,-99,0,0,.001),f&&(h&&s!==e[1]?Sn(this.nm,s,h[0]+Math.cos(h[2])*u*10.2,Gs,h[1]-Math.sin(h[2])*u*10.2,h[2]+(u<0?Math.PI:0),1):Sn(this.nm,s,0,-99,0,0,.001),s++),i++}}this.cm.instanceMatrix.needsUpdate=this.nm.instanceMatrix.needsUpdate=!0}};async function og(){let n=document.fonts?Promise.race([Promise.all(['700 40px "Hind Siliguri"','600 40px "Hind Siliguri"'].map(T=>document.fonts.load(T,"\u09AE\u09C7\u099F\u09CD\u09B0\u09CB Line 6"))),new Promise(T=>setTimeout(T,4e3))]):0,t=await(await fetch(qn.dataset.src)).json();await n;let e=new hr({canvas:qn,context:Dr,antialias:!1});e.outputColorSpace=Pn,e.shadowMap.enabled=!0,e.shadowMap.type=Vo,e.shadowMap.autoUpdate=!1;let i=new qi,s=new nn(40,1,.3,9e3);ne.uNs.value=eu(),ne.uGrow.value=99,ne.uRect.value.set(-1e5,-1e5,1e5,1e5),ne.uHQ.value=1;let r=new Ho("#ffffff",Math.PI);r.castShadow=!0,r.shadow.mapSize.set(Wn?1536:3072,Wn?1536:3072),r.shadow.radius=.8,i.add(r,r.target);let o=ra.day.clone();{let T=new Ls(e),F=new qi;F.add(new ue(new Bo(50,32,24),new Pe({side:Ke,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;void main(){vec3 d=normalize(p);vec3 c=mix(mix(vec3(.62,.55,.47),vec3(.40,.37,.36),clamp(-d.y*1.4,0.,1.)),mix(vec3(.96,.93,.85),vec3(.36,.60,.90),pow(clamp(d.y,0.,1.),.55)),smoothstep(-.05,.05,d.y));c+=vec3(1.,.86,.6)*2.5*smoothstep(.93,1.,dot(d,normalize(vec3(-350.,620.,415.))));gl_FragColor=vec4(c,1.);}"}))),i.environment=T.fromScene(F,.02).texture,T.dispose()}let a=new ma(i,t,Wn),c=new Rl(i,a),l=new Zo(e,0),f=Wn;{let T=Dr.getExtension("WEBGL_debug_renderer_info"),F=T?String(Dr.getParameter(T.UNMASKED_RENDERER_WEBGL)):"";Wn||(f=!/nvidia|geforce|rtx|radeon rx|apple m|apple gpu|arc\(tm\)|arc a/i.test(F))}l.aa(f?0:4),l.bloom=!Wn;let u={sts:a.sts,stalls:[],camp:{near:()=>!1,name:()=>null},road:()=>[9],wall:()=>!1},h=()=>{try{let T=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZone:"Asia/Dhaka"}).format(new Date).split(":");return[+T[0],+T[1]]}catch{return[10,10]}},d=Math.max(0,ze.findIndex(T=>"#"+T[1].toLowerCase().replace(/ /g,"-")===location.hash)),b=location.hash.length>1?d:5,g=new ua(i,u,c,{posts:[]},s,{lite:Wn,first:b,shut:1,bn:Su,dhaka:h,hud:()=>G(),moved:()=>{},posts:[]}),p=new oa,m=new sa(i,{P:[],V:[]},Wn,fi,Sn);m.under.visible=!1;let v=document.createElement("canvas"),x=1024;v.width=v.height=512;let M=v.getContext("2d"),S=new Xi(v);S.flipY=!1,ne.uLM.value=S;let w=1e9,_=0,L=(T,F,J)=>{if(!J&&Math.hypot(T-w,F-_)<180)return;w=T,_=F;let ct=T-x/2,rt=F-x/2,dt=512/x;ne.uLB.value.set(ct,rt,1/x,1/x),M.globalCompositeOperation="source-over",M.fillStyle="#000",M.fillRect(0,0,512,512),M.globalCompositeOperation="lighter";let yt=(_t,Mt,Rt,Vt,Be)=>{let Li=(_t-ct)*dt,Un=(Mt-rt)*dt;if(Rt*=dt,Li<-Rt||Un<-Rt||Li>512+Rt||Un>512+Rt)return;let Ii=M.createRadialGradient(Li,Un,0,Li,Un,Rt);Ii.addColorStop(0,`rgba(${Vt},${Be})`),Ii.addColorStop(.4,`rgba(${Vt},${Be*.4})`),Ii.addColorStop(1,`rgba(${Vt},0)`),M.fillStyle=Ii,M.fillRect(Li-Rt,Un-Rt,Rt*2,Rt*2)},Tt=0;for(let _t of a.P.values())if(_t.m.visible)for(let Mt of _t.lamps)yt(Mt[0],Mt[1],22,Tt++%5>2?"206,226,255":"255,158,66",.9);for(let _t of a.sts)for(let Mt=-3;Mt<=3;Mt++)yt(_t.cx+Math.cos(_t.r)*Mt*24,_t.cz-Math.sin(_t.r)*Mt*24,26,"255,222,170",.8);M.globalCompositeOperation="source-over",M.fillStyle="#000",M.fillRect(0,0,512,1),M.fillRect(0,511,512,1),M.fillRect(0,0,1,512),M.fillRect(511,0,1,512),S.needsUpdate=!0},y=1,E=1,N=1,k=Math.min(devicePixelRatio||1,Wn?1.6:2);f&&!Wn&&(k=Math.min(k,Math.max(.7,Math.sqrt(115e4/Math.max(1,innerWidth*innerHeight))))),N=k;let q=()=>{y=Math.max(1,Tl.clientWidth),E=Math.max(1,Tl.clientHeight),s.aspect=y/E,s.updateProjectionMatrix(),e.setPixelRatio(N),e.setSize(y,E,!1),l.size(Math.round(y*N),Math.round(E*N),N),Zt()},P="out",I=c.trains[0],U=b,O=null,z=0,H=0,$=0,Q=0,j={a:2.35,e:.6,d:140,va:0},X=ie("#veil"),K=T=>{X.classList.add("on"),clearTimeout(Q),Q=setTimeout(()=>{T(),Q=setTimeout(()=>X.classList.remove("on"),160)},sg?20:260)},ft=(T,F)=>{$=T,H=T===2?1:0,F&&(z=H),m.set({dusk:T===1,now:F}),T<2&&(o.copy(T?ra.dusk:ra.day),ne.uSd.value.copy(o),ee=1e9),Pi.classList.toggle("night",T===2),ie("#b-day").dataset.t=T},vt=T=>{c.trains.forEach(F=>{F.ride=0}),I=T,T.ride=1};function ht(T,F={}){K(()=>{g.on&&g.leave(),O=null,F.si!==void 0&&(U=F.si),T==="station"?(g.enter("station",{si:U,at:F.at||"hall"}),Dt(c.stops[U])):(F.train&&vt(F.train),T==="out"?c.hide=null:(g.enter(T,{train:I,n:F.n||g.n||3}),T==="cab"&&(g.pitch=-.15)),I.ride=1,Dt(I.s)),P=T,Pi.dataset.in=T,G(),Lt()}),wu("tool:line6-"+T)}function Pt(T){if(Wt(),P==="station")return ht("station",{si:T});K(()=>{let F=T===15?-1:T===0?1:I.dir;c.put(I,F,c.stops[T]-F*40),I.k=F>0?T:15-T,I.v=7,U=T,P!=="out"&&(g.enter(P,{train:I,n:g.n}),P==="cab"&&(g.pitch=-.15)),I.ride=1,Dt(I.s),G(),Lt()}),wu("tool:line6-visit")}let Dt=T=>{a.show(T,700,1e3,0,!0),L(...a.at(T),!0),ee=1e9},Lt=()=>{let T=P==="station"?U:c.next(I);history.replaceState(null,"","#"+ze[T][1].toLowerCase().replace(/ /g,"-"))};c.turned=()=>{K(()=>{})};let Wt=()=>{p.asked||(p.asked=1,Eu("town-sound","1")!=="0"&&p.start(),ie("#b-snd").setAttribute("aria-pressed",p.on))},V=ie("#dots"),Re=ie("#pos"),It=ie("#track"),Ut=0,St=T=>{let F=c.stops[0],J=c.stops[15];return 34+(T-F)/(J-F)*(Ut-68)};ze.forEach((T,F)=>{let J=document.createElement("button");J.type="button",J.dataset.i=F,J.innerHTML="<i></i><span></span>",J.onclick=()=>Pt(F),V.append(J)});let pe=[...V.children];function Zt(){let T=ie("#strip").clientWidth;Ut=Math.max(T,1240),It.style.width=Ut+"px",pe.forEach((F,J)=>{F.style.left=St(c.stops[J])+"px"}),A(!0)}let C=0;ie("#strip").addEventListener("pointerdown",()=>{C=performance.now()+6e3}),ie("#strip").addEventListener("wheel",T=>{C=performance.now()+4e3,ie("#strip").scrollLeft+=T.deltaY+T.deltaX,T.preventDefault()},{passive:!1});let A=T=>{let F=P==="station"?c.stops[U]:I.s,J=St(F),ct=ie("#strip");if(Re.style.transform=`translateX(${J.toFixed(1)}px) scaleX(${P!=="station"&&I.dir<0?-1:1})`,Ut>ct.clientWidth&&performance.now()>C){let rt=Math.max(0,Math.min(Ut-ct.clientWidth,J-ct.clientWidth/2));ct.scrollLeft=T?rt:ct.scrollLeft+(rt-ct.scrollLeft)*.08}};function G(){pe.forEach((T,F)=>{T.querySelector("span").textContent=De(...ze[F]),T.setAttribute("aria-label",De(`${ze[F][0]} \u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7 \u09AF\u09BE\u09A8`,`Go to ${ze[F][1]}`))}),xa("#modes [data-m]").forEach(T=>T.setAttribute("aria-pressed",T.dataset.m===P)),ie("#speed").hidden=P==="station",xa("#speed button").forEach(T=>{T.setAttribute("aria-pressed",+T.dataset.x===c.fast),T.textContent=ga(T.dataset.x)+"\xD7"}),ie("#extra").innerHTML=P==="coach"?`<button type="button" data-w="l">${De("\u09AC\u09BE\u0981 \u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Left window")}</button><button type="button" data-w="r">${De("\u09A1\u09BE\u09A8 \u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Right window")}</button>`:P==="station"?`<button type="button" data-at="hall">${De("\u099F\u09BF\u0995\u09BF\u099F \u0998\u09B0","Ticket hall")}</button><button type="button" data-at="south">${De("\u09AE\u09A4\u09BF\u099D\u09BF\u09B2\u09C7\u09B0 \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE","Motijheel side")}</button><button type="button" data-at="north">${De("\u0989\u09A4\u09CD\u09A4\u09B0\u09BE\u09B0 \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09AB\u09B0\u09CD\u09AE","Uttara side")}</button><button type="button" class="go" data-b="1">${O?De("\u099F\u09CD\u09B0\u09C7\u09A8 \u098F\u09B2\u09C7\u0987 \u0989\u09A0\u09AC\u09C7\u09A8","Boarding when it stops"):De("\u099F\u09CD\u09B0\u09C7\u09A8\u09C7 \u0989\u09A0\u09C1\u09A8","Board a train")}</button>`:"",ie("#extra").hidden=P!=="coach"&&P!=="station"}ie("#modes").addEventListener("click",T=>{let F=T.target.closest("button");if(!F)return;Wt();let J=F.dataset.m;if(J!==P){if(J==="station")return ht("station",{si:c.next(I),at:"hall"});if(P==="station"){let ct=c.call(1,U);return c.put(ct,ct.dir,c.stops[U]-ct.dir*60),ct.k=ct.dir>0?U:15-U,ct.v=9,ht(J,{train:ct})}ht(J)}}),ie("#speed").addEventListener("click",T=>{let F=T.target.closest("button");F&&(c.fast=+F.dataset.x,G())}),ie("#extra").addEventListener("click",T=>{let F=T.target.closest("button");if(F){if(Wt(),F.dataset.w){let J=Math.PI/2*(F.dataset.w==="l"?1:-1);return K(()=>{g.p.set(.3,g.p.y,F.dataset.w==="l"?.35:-.35),g.yaw=J,g.pitch=-.06})}if(F.dataset.at)return ht("station",{si:U,at:F.dataset.at});if(F.dataset.b){let J=U===15?-1:U===0?1:g.p.y>11.5?g.p.z<0?1:-1:c.eta(1,U)<c.eta(-1,U)?1:-1;if(O=O?null:{dir:J},O&&(c.call(J,U),g.p.y<11.5))return K(()=>{g.enter("station",{si:U,at:J>0?"south":"north"}),G()});G()}}});let st=ie("#l1"),nt=ie("#l2"),it="",Et="";function ut(){let T,F,J=dt=>(dt=Math.max(0,Math.round(dt)),ga(`${dt/60|0}:${String(dt%60).padStart(2,"0")}`));if(P==="station"){let dt=c.eta(1,U),yt=c.eta(-1,U);T=De(ze[U][0],ze[U][1]),F=[U<15&&De(`\u09AE\u09A4\u09BF\u099D\u09BF\u09B2 ${dt<=0?"\u098F\u0996\u09A8":J(dt)}`,`Motijheel ${dt<=0?"now":J(dt)}`),U>0&&De(`\u0989\u09A4\u09CD\u09A4\u09B0\u09BE \u0989\u09A4\u09CD\u09A4\u09B0 ${yt<=0?"\u098F\u0996\u09A8":J(yt)}`,`Uttara North ${yt<=0?"now":J(yt)}`)].filter(Boolean).join(De(", ",", "));let Tt=O&&c.trains.find(_t=>_t.dir===O.dir&&_t.st==="dwell"&&_t.at===U);Tt&&ht("coach",{train:Tt,n:3})}else{let dt=c.next(I),yt=c.left(I),Tt=I.st+dt;Tt!==Et&&(I.st==="dwell"&&p.chime(),Et=Tt,Lt());let _t=a.poi.filter(Rt=>(Rt.s-I.s)*I.dir>-40&&(Rt.s-I.s)*I.dir<170).sort((Rt,Vt)=>Math.abs(Rt.s-I.s)-Math.abs(Vt.s-I.s))[0];T=I.st==="dwell"?De(ze[dt][0],ze[dt][1]):De(`\u09AA\u09B0\u09C7\u09B0 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8 ${ze[dt][0]}`,`Next: ${ze[dt][1]}`);let Mt=_t&&_t.side*I.dir<0;F=_t&&_t.d>14?De(`${Mt?"\u09AC\u09BE\u0981\u09AF\u09BC\u09C7":"\u09A1\u09BE\u09A8\u09C7"} ${_t.n[0]}`,`On the ${Mt?"left":"right"}: ${_t.n[1]}`):_t?De(`\u09A8\u09BF\u099A\u09C7 ${_t.n[0]}`,`Below: ${_t.n[1]}`):I.st==="dwell"?De("\u09A6\u09B0\u099C\u09BE \u0996\u09CB\u09B2\u09BE","Doors open"):De(`${ga(yt>999?(yt/1e3).toFixed(1):Math.round(yt/10)*10)} ${yt>999?"\u0995\u09BF\u09AE\u09BF":"\u09AE\u09BF"} \u09AC\u09BE\u0995\u09BF, ${ga(Math.round(I.v*3.6))} \u0995\u09BF\u09AE\u09BF/\u0998\u09A3\u09CD\u099F\u09BE`,`${yt>999?(yt/1e3).toFixed(1)+" km":Math.round(yt/10)*10+" m"} to go, ${Math.round(I.v*3.6)} km/h`)}let ct=T+"|"+F;ct!==it&&(it=ct,st.textContent=T,nt.textContent=F);let rt=P==="station"?U:c.next(I);pe.forEach((dt,yt)=>{dt.classList.toggle("on",yt===rt),dt.classList.toggle("past",P!=="station"&&(yt-rt)*I.dir<0)})}{let T=new Map,F=0,J=rt=>[rt.clientX,rt.clientY];qn.addEventListener("pointerdown",rt=>{Wt(),T.set(rt.pointerId,J(rt));try{qn.setPointerCapture(rt.pointerId)}catch{}if(g.drag=1,g.yv=0,j.va=0,bt(),T.size===2){let[dt,yt]=[...T.values()];F=Math.hypot(dt[0]-yt[0],dt[1]-yt[1])}}),qn.addEventListener("pointermove",rt=>{let dt=T.get(rt.pointerId);if(!dt)return;let yt=J(rt),Tt=yt[0]-dt[0],_t=yt[1]-dt[1];if(T.set(rt.pointerId,yt),T.size===2){let[Mt,Rt]=[...T.values()],Vt=Math.hypot(Mt[0]-Rt[0],Mt[1]-Rt[1]);P==="out"?j.d=Math.max(34,Math.min(520,j.d*F/Math.max(20,Vt))):g.fov=Math.max(34,Math.min(74,(g.fov||60)*F/Math.max(20,Vt))),F=Vt;return}P==="out"?(j.a-=Tt*.006,j.va=-Tt*.006,j.e=Math.max(.05,Math.min(1.35,j.e+_t*.005))):g.look(Tt,_t)});let ct=rt=>{T.delete(rt.pointerId),T.size||(g.drag=0)};qn.addEventListener("pointerup",ct),qn.addEventListener("pointercancel",ct),qn.addEventListener("wheel",rt=>{rt.preventDefault(),P==="out"?j.d=Math.max(34,Math.min(520,j.d*Math.exp(rt.deltaY*.0012))):P==="station"?g.wh=Math.max(-2.2,Math.min(2.2,(g.wh||0)-rt.deltaY*.012)):g.fov=Math.max(34,Math.min(74,(g.fov||60)+rt.deltaY*.02))},{passive:!1}),qn.addEventListener("contextmenu",rt=>rt.preventDefault());for(let rt of["gesturestart","gesturechange"])addEventListener(rt,dt=>dt.preventDefault(),{passive:!1});Tl.addEventListener("touchmove",rt=>{rt.touches.length>1&&rt.cancelable&&rt.preventDefault()},{passive:!1})}{let T=ie("#stick"),F=T.firstElementChild,J=null,ct=dt=>{let yt=T.getBoundingClientRect(),Tt=yt.width/2,_t=(dt.clientX-yt.left-Tt)/(Tt*.72),Mt=(dt.clientY-yt.top-Tt)/(Tt*.72),Rt=Math.hypot(_t,Mt);Rt>1&&(_t/=Rt,Mt/=Rt),F.style.transform=`translate(${_t*Tt*.62}px,${Mt*Tt*.62}px)`;let Vt=Be=>Math.abs(Be)<.14?0:Be;g.jx=Vt(_t),g.jy=Vt(-Mt)},rt=()=>{J=null,g.jx=g.jy=0,F.style.transform=""};T.addEventListener("pointerdown",dt=>{dt.preventDefault(),J=dt.pointerId;try{T.setPointerCapture(J)}catch{}ct(dt)}),T.addEventListener("pointermove",dt=>{dt.pointerId===J&&ct(dt)});for(let dt of["pointerup","pointercancel","lostpointercapture"])T.addEventListener(dt,rt)}addEventListener("keydown",T=>{if(T.metaKey||T.ctrlKey||T.altKey||!ie("#info").hidden)return;let F=T.key.toLowerCase();if(/^(w|a|s|d|q|e|shift|arrow.*)$/.test(F)){if(g.on)g.keys[F]=1;else if(F==="arrowleft"||F==="a")j.a-=.12;else if(F==="arrowright"||F==="d")j.a+=.12;else return;/arrow/.test(F)&&T.preventDefault()}}),addEventListener("keyup",T=>{g.keys[T.key.toLowerCase()]=0});let bt=()=>{let T=ie("#hint");T&&!T.classList.contains("off")&&T.classList.add("off")};ie("#b-day").onclick=()=>{Wt(),ft(($+1)%3)},ie("#b-snd").onclick=()=>{p.asked=1,p.on?p.stop():p.start(),_u("town-sound",p.on?"1":"0"),ie("#b-snd").setAttribute("aria-pressed",p.on)};let Nt=ie("#info");ie("#b-info").onclick=()=>{Nt.hidden=!1,ie("#i-x").focus({preventScroll:!0})};let kt=()=>{Nt.hidden=!0};ie("#i-x").onclick=kt,Nt.addEventListener("click",T=>{T.target===Nt&&kt();let F=T.target.closest("[data-go]");F&&(kt(),Pt(+F.dataset.go))}),addEventListener("keydown",T=>{T.key==="Escape"&&!Nt.hidden&&kt()});let et=T=>{Nr=T,Pi.lang=T,Pi.dataset.l=T,_u("town-lang",T),xa("[data-bn]").forEach(F=>{F.textContent=F.dataset[T]}),xa("[data-abn]").forEach(F=>{let J=F.dataset[T==="bn"?"abn":"aen"];F.setAttribute("aria-label",J),F.tagName==="BUTTON"&&(F.title=J)}),ie("#b-lang").textContent=T==="bn"?"English":"\u09AC\u09BE\u0982\u09B2\u09BE",it="",G()};ie("#b-lang").onclick=()=>et(Nr==="bn"?"en":"bn");let ee=1e9,qt=0,Ft=-1,At=new D,mt=new D;function Ht(T){c.step(Math.min(T,.1)),z!==H&&(z+=(H-z)*(1-Math.exp(-T*3.2)),Math.abs(z-H)<.004&&(z=H)),ne.uN.value=z,ne.uT.value+=T;let F=P==="station"?c.stops[U]:I.s,J=P==="station"?1:I.dir,ct=f?420:650,rt=f?1050:1600,dt=a.show(F,J>0?ct:rt,J>0?rt:ct,T);if(a.drive(Math.min(T,.05),F),c.draw(F),P!=="station"){let Tt=0,_t=1e9;if(c.stops.forEach((Mt,Rt)=>{let Vt=Math.abs(Mt-F);Vt<_t&&(_t=Vt,Tt=Rt)}),_t<260&&Tt!==g.si&&g.B[Tt]&&g.use(Tt),I.st==="dwell"&&Ft!==I.at){Ft=I.at;let Mt=I.at+I.dir;if(Mt>=0&&Mt<16&&!g.B[Mt]){let Rt=g.si;g.use(Mt),g.use(Rt)}for(let Rt of Object.keys(g.B))if(Math.abs(Rt-I.at)>2&&+Rt!==g.si){let Vt=g.B[Rt];i.remove(Vt.station),Vt.station.traverse(Be=>{Be.geometry&&Be.geometry.dispose(),Be.material&&Be.material.map&&Be.material.map.dispose()});for(let Be in Vt.cm)i.remove(Vt.cm[Be]),Vt.cm[Be].dispose();delete g.B[Rt]}}}{let Tt=g.st,_t=Math.hypot(s.position.x-Tt.cx,s.position.z-Tt.cz);g.station.visible=_t<460;for(let Mt in g.cm)g.cm[Mt].visible=_t<260;g.near=P!=="station"&&_t<240}g.update(Math.min(T,.05)),X.style.opacity="";let yt=40;if(P==="out"){let Tt=c.rail(I.s,I.dir>0?2.1:-2.1),_t=y/E<.8,Mt=j.d*(_t?1.45:1);g.drag||(j.a+=j.va,j.va*=Math.exp(-T*4));let Rt=Tt[2]+(I.dir<0?Math.PI:0);j.h=j.h===void 0?Rt:j.h+Math.atan2(Math.sin(Rt-j.h),Math.cos(Rt-j.h))*(1-Math.exp(-T*1.2));let Vt=j.h+j.a;mt.set(Tt[0],13,Tt[1]),At.set(Tt[0]+Math.cos(Vt)*Math.cos(j.e)*Mt,13+Math.sin(j.e)*Mt,Tt[1]-Math.sin(Vt)*Math.cos(j.e)*Mt),At.y<2.5&&(At.y=2.5),s.up.set(0,1,0),s.position.copy(At),s.lookAt(mt),_t&&(yt=46)}else yt=(g.fov||62)*(y/E<.8?1.12:1);Math.abs(s.fov-yt)>.05&&(s.fov=yt,s.updateProjectionMatrix());{let Tt=s.position,_t=P==="out"?j.d:40;if(P==="out"?Math.hypot(mt.x-ee,mt.z-qt)>46||dt:Math.hypot(Tt.x-ee,Tt.z-qt)>40||dt){let Mt=P==="out"?mt:Tt;ee=Mt.x,qt=Mt.z;let Rt=Math.max(170,Math.min(420,_t*1.7)),Vt=r.shadow.camera;Vt.left=Vt.bottom=-Rt,Vt.right=Vt.top=Rt,Vt.near=400,Vt.far=1500,Vt.updateProjectionMatrix(),r.target.position.set(ee,0,qt),r.position.copy(r.target.position).addScaledVector(o,900),r.target.updateMatrixWorld(),r.updateMatrixWorld(),r.shadow.bias=-(.05+Rt*.0011)/1100,r.shadow.normalBias=Rt*($?1.6:1)*.0014+.02,e.shadowMap.needsUpdate=!0}}r.intensity=Math.PI,z>.01&&L(...a.at(F)),m.step(T,s,mt,60,{desk:P==="out"&&j.e>.16,dry:1,eye:1,fx:0,fz:0}),m.under.visible=!1,l.m.uniforms.uIn.value=P==="out"?0:1,l.gl=P==="out"?1-z*.1:.25,l.tilt=P==="out"?Math.min(.8,Math.max(0,(j.d-70)/120)):0,l.ssr=0,l.render(i,s),ut(),A();{let Tt=P==="coach"||P==="cab";p.update(T,{near:P==="out"?.35:.6,night:z,inside:Tt?"car":P==="station"?"hall":"",rail:Tt?Math.min(1,I.v/15):P==="out"?.55*Math.min(1,I.v/12):0,v:I.v,heli:0,jet:0,rain:0,match:0,drive:0})}}addEventListener("resize",q),ft(z,1),vt(c.call(b===15?-1:1,b)),c.put(I,I.dir,c.stops[b]-I.dir*430),I.k=I.dir>0?b:15-b,I.v=20,Pi.dataset.in="out",Dt(I.s),et(Nr),q(),Ht(.001),Al.classList.add("gone"),Pi.classList.add("ready"),setTimeout(()=>{try{e.compileAsync(i,s).catch(()=>{})}catch{}},600),setTimeout(bt,9e3);let se=performance.now(),xe=16,Xt=0,ot=T=>{if(requestAnimationFrame(ot),document.hidden||window.__hold){se=T;return}let F=Math.max(0,Math.min(.1,(T-se)/1e3));se=T,Ht(F),xe+=(F*1e3-xe)*.05,Xt+=F,Xt>1.6&&(Xt=0,xe>30&&N>.72&&(l.samples?l.aa(0):(N=Math.max(.72,N*.88),q())))};requestAnimationFrame(ot),window.__line={L:a,sim:c,ins:g,cam:s,scene:i,renderer:e,comp:l,frame:Ht,go:ht,visit:Pt,setTime:ft,setLang:et,orb:j,U:ne,get tr(){return I},get mode(){return P},set pr(T){N=T,q()},led:ut}}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
