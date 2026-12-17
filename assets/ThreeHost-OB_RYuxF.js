import{y as Z,z as Ie}from"./index-B-goFxee.js";import{initAAAPbr as _aInit,createAAAMaterial as _aMat,createAAASkyBackdrop as _aSky,updateAAAShaders as _aTickShd,clearAAASceneAnimated as _aClrShd,disposeAAAShared as _aDispShd}from"./aaa-pbr.js";import{createAAAsset as _aAsset,createBear3D as _aBear,createSilhouette3D as _aSil,createBubble3D as _aBub,createMoon3D as _aMoon,spawnAAAEmote as _aEmote,findAAARig as _aFind,triggerAAAHappy as _aHappy,triggerAAAExcited as _aExcite,setAAAPointerNDC as _aPtr,updateAAACharacters as _aTickRig,unregisterAAARig as _aUnreg,clearAAACharacters as _aClrRig}from"./aaa-characters.js";import{createAAAHubScene as _aHub}from"./aaa-hub.js";import{preloadGameGLBs as _glbPreload,instantiateGLB as _glbInst,hasGLB as _glbHas,disposeGLBCache as _glbDispose}from"./glb-loader.js";import{createGLBCloud as _ggCloud,createGLBTree as _ggTree,createGLBShapeBlock as _ggShape,createGLBTramLoco as _ggLoco,createGLBTramWagon as _ggWagon,createGLBViaduct as _ggViaduct,createGLBMusicNote as _ggNote,createGLBXyloMallet as _ggMallet,createGLBXyloBar as _ggXyloBar,createGLBHoneyJar as _ggHoney,createGLBFireworkPoolItem as _ggFw,createGLBBlock as _ggBlock,createGLBBlocksIsland as _ggBlkIsl,createGLBMemoryCardShell as _ggMemCard,createGLBRainbowCar as _ggCar,createGLBDriverBarn as _ggDrvBarn,createGLBBoostRamp as _ggRamp,createGLBCollectStar as _ggStar,createGLBGingerbreadRig as _ggCookie,createGLBRunnerObstacle as _ggRunObs,createGLBRunnerCollectible as _ggRunCol,createGLBCandyHouse as _ggCandyHouse}from"./glb-games.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const va="187",Vh=0,rl=1,Wh=2,xr=1,Xh=2,ds=3,an=0,ii=1,xe=2,Vn=0,ps=1,ol=2,al=3,ll=4,Yh=5,kn=100,qh=101,$h=102,Kh=103,Zh=104,Jh=200,Qh=201,jh=202,td=203,Rc=204,Pc=205,ed=206,id=207,nd=208,sd=209,rd=210,od=211,ad=212,ld=213,cd=214,Eo=0,To=1,Ao=2,bs=3,Co=4,Ro=5,Po=6,Lo=7,Lc=0,hd=1,dd=2,Yi=0,Dc=1,Ic=2,Fc=3,Ma=4,Nc=5,Uc=6,Oc=7,Bc=300,Yn=301,ws=302,Wr=303,Xr=304,Es=1e3,Wi=1001,Do=1002,We=1003,ud=1004,Ws=1005,fe=1006,Yr=1007,rn=1008,ai=1009,kc=1010,zc=1011,Ts=1012,ya=1013,Ri=1014,Ti=1015,Pi=1016,Sa=1017,ba=1018,qn=1020,Gc=35902,Hc=35899,Vc=1021,Wc=1022,Ai=1023,ln=1026,on=1027,Xc=1028,wa=1029,Mn=1030,Ea=1031,Ta=1033,vr=33776,Mr=33777,yr=33778,Sr=33779,Io=35840,Fo=35841,No=35842,Uo=35843,Oo=36196,Bo=37492,ko=37496,zo=37488,Go=37489,Er=37490,Ho=37491,Vo=37808,Wo=37809,Xo=37810,Yo=37811,qo=37812,$o=37813,Ko=37814,Zo=37815,Jo=37816,Qo=37817,jo=37818,ta=37819,ea=37820,ia=37821,na=36492,sa=36494,ra=36495,oa=36283,aa=36284,Tr=36285,la=36286,fd=3200,ca=0,pd=1,sn="",Oe="srgb",Ar="srgb-linear",Cr="linear",me="srgb",qr=7680,md=519,gd=512,_d=513,xd=514,Yc=515,vd=516,Md=517,qc=518,$c=519,yd=35044,cl="300 es",Mi=2e3,As=2001;function Sd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Rr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function bd(){const s=Rr("canvas");return s.style.display="block",s}const hl={};function dl(...s){const t="THREE."+s.shift();console.log(t,...s)}function Kc(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Xt(...s){s=Kc(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function he(...s){s=Kc(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function br(...s){const t=s.join(" ");t in hl||(hl[t]=!0,Xt(...s))}function wd(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Ed={[Eo]:Eo,[Ao]:Po,[Co]:Co,[bs]:Ro,[To]:To,[Po]:Ao,[Lo]:Lo,[Ro]:bs};class bn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}}const $e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ul=1234567;const ms=Math.PI/180,Cs=180/Math.PI;function wn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($e[s&255]+$e[s>>8&255]+$e[s>>16&255]+$e[s>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]).toLowerCase()}function ie(s,t,e){return Math.max(t,Math.min(e,s))}function Aa(s,t){return(s%t+t)%t}function Td(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Ad(s,t,e){return s!==t?(e-s)/(t-s):0}function gs(s,t,e){return(1-e)*s+e*t}function Cd(s,t,e,i){return gs(s,t,1-Math.exp(-e*i))}function Rd(s,t=1){return t-Math.abs(Aa(s,t*2)-t)}function Pd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Ld(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Dd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Id(s,t){return s+Math.random()*(t-s)}function Fd(s){return s*(.5-Math.random())}function Nd(s){s!==void 0&&(ul=s);let t=ul+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ud(s){return s*ms}function Od(s){return s*Cs}function Bd(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function kd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Zc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function zd(s,t,e,i,n){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),u=o((t-i)/2),f=r((i-t)/2),p=o((i-t)/2);switch(n){case"XYX":s.set(a*h,l*d,l*u,a*c);break;case"YZY":s.set(l*u,a*h,l*d,a*c);break;case"ZXZ":s.set(l*d,l*u,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:Xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Ca(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jc(s,t){if(t.constructor===Float32Array)return s;const e=Ca(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Qc(s,t){if(t.constructor===Float32Array)return s;const e=Ca(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const Ra={DEG2RAD:ms,RAD2DEG:Cs,generateUUID:wn,clamp:ie,euclideanModulo:Aa,mapLinear:Td,inverseLerp:Ad,lerp:gs,damp:Cd,pingpong:Rd,smoothstep:Pd,smootherstep:Ld,randInt:Dd,randFloat:Id,randFloatSpread:Fd,seededRandom:Nd,degToRad:Ud,radToDeg:Od,isPowerOfTwo:Bd,ceilPowerOfTwo:kd,floorPowerOfTwo:Zc,setQuaternionFromProperEuler:zd,normalize:Qc,denormalize:Jc},Wa=class Wa{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Wa.prototype.isVector2=!0;let pt=Wa;class jn{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){const v=Math.acos(m),T=Math.sin(v);g=Math.sin(g*v)/T,a=Math.sin(a*v)/T,l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+x*a}else{l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+x*a;const v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,o){const a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),d=a(r/2),u=l(i/2),f=l(n/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-n)*f}else if(i>a&&i>d){const f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-a);this._w=(o-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Xa=class Xa{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=n+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $r.copy(this).projectOnVector(t),this.sub($r)}reflect(t){return this.sub($r.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Xa.prototype.isVector3=!0;let O=Xa;const $r=new O,fl=new jn,Ya=class Ya{constructor(t,e,i,n,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],x=n[0],m=n[3],g=n[6],v=n[1],T=n[4],M=n[7],E=n[2],C=n[5],_=n[8];return r[0]=o*x+a*v+l*E,r[3]=o*m+a*T+l*C,r[6]=o*g+a*M+l*_,r[1]=c*x+h*v+d*E,r[4]=c*m+h*T+d*C,r[7]=c*g+h*M+d*_,r[2]=u*x+f*v+p*E,r[5]=u*m+f*T+p*C,r[8]=u*g+f*M+p*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+i*u+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=d*x,t[1]=(n*c-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=u*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return br("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kr.makeScale(t,e)),this}rotate(t){return br("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kr.makeRotation(-t)),this}translate(t,e){return br("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ya.prototype.isMatrix3=!0;let Kt=Ya;const Kr=new Kt,pl=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ml=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gd(){const s={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(n.r=qi(n.r),n.g=qi(n.g),n.b=qi(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(n.r=Wn(n.r),n.g=Wn(n.g),n.b=Wn(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===sn?Cr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ar]:{primaries:t,whitePoint:i,transfer:Cr,toXYZ:pl,fromXYZ:ml,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:i,transfer:me,toXYZ:pl,fromXYZ:ml,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),s}const le=Gd();function qi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Wn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let An;class Hd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{An===void 0&&(An=Rr("canvas")),An.width=t.width,An.height=t.height;const n=An.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=An}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Rr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(qi(e[i]/255)*255):e[i]=qi(e[i]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Vd=0;class Pa{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=wn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Zr(n[o].image)):r.push(Zr(n[o]))}else r=Zr(n);i.url=r}return e||(t.images[this.uuid]=i),i}}function Zr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Hd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}let Wd=0;const Jr=new O;class Ze extends bn{constructor(t=Ze.DEFAULT_IMAGE,e=Ze.DEFAULT_MAPPING,i=Wi,n=Wi,r=fe,o=rn,a=Ai,l=ai,c=Ze.DEFAULT_ANISOTROPY,h=sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=wn(),this.name="",this.source=new Pa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jr).x}get height(){return this.source.getSize(Jr).y}get depth(){return this.source.getSize(Jr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Es:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case Do:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Es:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case Do:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Bc;Ze.DEFAULT_ANISOTROPY=1;const qa=class qa{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(c+1)/2,M=(f+1)/2,E=(g+1)/2,C=(h+u)/4,_=(d+x)/4,b=(p+m)/4;return T>M&&T>E?T<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(T),n=C/i,r=_/i):M>E?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=C/n,r=b/n):E<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(E),i=_/r,n=b/r),this.set(i,n,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qa.prototype.isVector4=!0;let Ce=qa;class Xd extends bn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];const n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Ze({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new Pa(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ci extends Xd{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class jc extends Ze{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=We,this.minFilter=We,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yd extends Ze{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=We,this.minFilter=We,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Fr=class Fr{constructor(t,e,i,n,r,o,a,l,c,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,d,u,f,p,x,m)}set(t,e,i,n,r,o,a,l,c,h,d,u,f,p,x,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fr().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,n=1/Cn.setFromMatrixColumn(t,0).length(),r=1/Cn.setFromMatrixColumn(t,1).length(),o=1/Cn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){const u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qd,t,$d)}lookAt(t,e,i){const n=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),Qi.crossVectors(i,si),Qi.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Qi.crossVectors(i,si)),Qi.normalize(),Xs.crossVectors(si,Qi),n[0]=Qi.x,n[4]=Xs.x,n[8]=si.x,n[1]=Qi.y,n[5]=Xs.y,n[9]=si.y,n[2]=Qi.z,n[6]=Xs.z,n[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],v=i[3],T=i[7],M=i[11],E=i[15],C=n[0],_=n[4],b=n[8],I=n[12],w=n[1],A=n[5],F=n[9],B=n[13],P=n[2],k=n[6],Y=n[10],H=n[14],nt=n[3],X=n[7],tt=n[11],it=n[15];return r[0]=o*C+a*w+l*P+c*nt,r[4]=o*_+a*A+l*k+c*X,r[8]=o*b+a*F+l*Y+c*tt,r[12]=o*I+a*B+l*H+c*it,r[1]=h*C+d*w+u*P+f*nt,r[5]=h*_+d*A+u*k+f*X,r[9]=h*b+d*F+u*Y+f*tt,r[13]=h*I+d*B+u*H+f*it,r[2]=p*C+x*w+m*P+g*nt,r[6]=p*_+x*A+m*k+g*X,r[10]=p*b+x*F+m*Y+g*tt,r[14]=p*I+x*B+m*H+g*it,r[3]=v*C+T*w+M*P+E*nt,r[7]=v*_+T*A+M*k+E*X,r[11]=v*b+T*F+M*Y+E*tt,r[15]=v*I+T*B+M*H+E*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=l*f-c*u,T=a*f-c*d,M=a*u-l*d,E=o*f-c*h,C=o*u-l*h,_=o*d-a*h;return e*(x*v-m*T+g*M)-i*(p*v-m*E+g*C)+n*(p*T-x*E+g*_)-r*(p*M-x*C+m*_)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+n*(r*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*a-i*o,T=e*l-n*o,M=e*c-r*o,E=i*l-n*a,C=i*c-r*a,_=n*c-r*l,b=h*x-d*p,I=h*m-u*p,w=h*g-f*p,A=d*m-u*x,F=d*g-f*x,B=u*g-f*m,P=v*B-T*F+M*A+E*w-C*I+_*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/P;return t[0]=(a*B-l*F+c*A)*k,t[1]=(n*F-i*B-r*A)*k,t[2]=(x*_-m*C+g*E)*k,t[3]=(u*C-d*_-f*E)*k,t[4]=(l*w-o*B-c*I)*k,t[5]=(e*B-n*w+r*I)*k,t[6]=(m*M-p*_-g*T)*k,t[7]=(h*_-u*M+f*T)*k,t[8]=(o*F-a*w+c*b)*k,t[9]=(i*w-e*F-r*b)*k,t[10]=(p*C-x*M+g*v)*k,t[11]=(d*M-h*C-f*v)*k,t[12]=(a*I-o*A-l*b)*k,t[13]=(e*A-i*I+n*b)*k,t[14]=(x*T-p*E-m*v)*k,t[15]=(h*E-d*T+u*v)*k,this}scale(t){const e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,x=o*h,m=o*d,g=a*d,v=l*c,T=l*h,M=l*d,E=i.x,C=i.y,_=i.z;return n[0]=(1-(x+g))*E,n[1]=(f+M)*E,n[2]=(p-T)*E,n[3]=0,n[4]=(f-M)*C,n[5]=(1-(u+g))*C,n[6]=(m+v)*C,n[7]=0,n[8]=(p+T)*_,n[9]=(m-v)*_,n[10]=(1-(u+x))*_,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Cn.set(n[0],n[1],n[2]).length();const a=Cn.set(n[4],n[5],n[6]).length(),l=Cn.set(n[8],n[9],n[10]).length();r<0&&(o=-o),gi.copy(this);const c=1/o,h=1/a,d=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=d,gi.elements[9]*=d,gi.elements[10]*=d,e.setFromRotationMatrix(gi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,n,r,o,a=Mi,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n);let p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Mi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===As)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Mi,l=!1){const c=this.elements,h=2/(e-t),d=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n);let p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Mi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===As)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Fr.prototype.isMatrix4=!0;let Ee=Fr;const Cn=new O,gi=new Ee,qd=new O(0,0,0),$d=new O(1,1,1),Qi=new O,Xs=new O,si=new O,gl=new Ee,_l=new jn;class cn{constructor(t=0,e=0,i=0,n=cn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return gl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _l.setFromEuler(this),this.setFromQuaternion(_l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cn.DEFAULT_ORDER="XYZ";class La{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Kd=0;const xl=new O,Rn=new jn,Ui=new Ee,Ys=new O,ns=new O,Zd=new O,Jd=new jn,vl=new O(1,0,0),Ml=new O(0,1,0),yl=new O(0,0,1),Sl={type:"added"},Qd={type:"removed"},Pn={type:"childadded",child:null},Qr={type:"childremoved",child:null};class Xe extends bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xe.DEFAULT_UP.clone();const t=new O,e=new cn,i=new jn,n=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Kt}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=Xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new La,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rn.setFromAxisAngle(t,e),this.quaternion.multiply(Rn),this}rotateOnWorldAxis(t,e){return Rn.setFromAxisAngle(t,e),this.quaternion.premultiply(Rn),this}rotateX(t){return this.rotateOnAxis(vl,t)}rotateY(t){return this.rotateOnAxis(Ml,t)}rotateZ(t){return this.rotateOnAxis(yl,t)}translateOnAxis(t,e){return xl.copy(t).applyQuaternion(this.quaternion),this.position.add(xl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vl,t)}translateY(t){return this.translateOnAxis(Ml,t)}translateZ(t){return this.translateOnAxis(yl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ys.copy(t):Ys.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(ns,Ys,this.up):Ui.lookAt(Ys,ns,this.up),this.quaternion.setFromRotationMatrix(Ui),n&&(Ui.extractRotation(n.matrixWorld),Rn.setFromRotationMatrix(Ui),this.quaternion.premultiply(Rn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(he("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sl),Pn.child=t,this.dispatchEvent(Pn),Pn.child=null):he("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qd),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sl),Pn.child=t,this.dispatchEvent(Pn),Pn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,t,Zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,Jd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Xe.DEFAULT_UP=new O(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ut extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jd={type:"move"};class jr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jd)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ut;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},qs={h:0,s:0,l:0};function to(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Vt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=le.workingColorSpace){if(t=Aa(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=to(o,r,t+1/3),this.g=to(o,r,t),this.b=to(o,r,t-1/3)}return le.colorSpaceToWorking(this,n),this}setStyle(t,e=Oe){function i(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){const i=th[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return le.workingToColorSpace(Ke.copy(this),t),Math.round(ie(Ke.r*255,0,255))*65536+Math.round(ie(Ke.g*255,0,255))*256+Math.round(ie(Ke.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Ke.copy(this),e);const i=Ke.r,n=Ke.g,r=Ke.b,o=Math.max(i,n,r),a=Math.min(i,n,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=Oe){le.workingToColorSpace(Ke.copy(this),t);const e=Ke.r,i=Ke.g,n=Ke.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+e,ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ji),t.getHSL(qs);const i=gs(ji.h,qs.h,e),n=gs(ji.s,qs.s,e),r=gs(ji.l,qs.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ke=new Vt;Vt.NAMES=th;class Da{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=i}clone(){return new Da(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class hi extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const _i=new O,Oi=new O,eo=new O,Bi=new O,Ln=new O,Dn=new O,bl=new O,io=new O,no=new O,so=new O,ro=new Ce,oo=new Ce,ao=new Ce;class vi{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),_i.subVectors(t,e),n.cross(_i);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){_i.subVectors(n,e),Oi.subVectors(i,e),eo.subVectors(t,e);const o=_i.dot(_i),a=_i.dot(Oi),l=_i.dot(eo),c=Oi.dot(Oi),h=Oi.dot(eo),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(o,Bi.y),l.addScaledVector(a,Bi.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return ro.setScalar(0),oo.setScalar(0),ao.setScalar(0),ro.fromBufferAttribute(t,e),oo.fromBufferAttribute(t,i),ao.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(ro,r.x),o.addScaledVector(oo,r.y),o.addScaledVector(ao,r.z),o}static isFrontFacing(t,e,i,n){return _i.subVectors(i,e),Oi.subVectors(t,e),_i.cross(Oi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),_i.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return vi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return vi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return vi.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return vi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return vi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,r=this.c;let o,a;Ln.subVectors(n,i),Dn.subVectors(r,i),io.subVectors(t,i);const l=Ln.dot(io),c=Dn.dot(io);if(l<=0&&c<=0)return e.copy(i);no.subVectors(t,n);const h=Ln.dot(no),d=Dn.dot(no);if(h>=0&&d<=h)return e.copy(n);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Ln,o);so.subVectors(t,r);const f=Ln.dot(so),p=Dn.dot(so);if(p>=0&&f<=p)return e.copy(r);const x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(Dn,a);const m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return bl.subVectors(r,n),a=(d-h)/(d-h+(f-p)),e.copy(n).addScaledVector(bl,a);const g=1/(m+x+u);return o=x*g,a=u*g,e.copy(i).addScaledVector(Ln,o).addScaledVector(Dn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Us{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xi):xi.fromBufferAttribute(r,o),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$s.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$s.copy(i.boundingBox)),$s.applyMatrix4(t.matrixWorld),this.union($s)}const n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ss),Ks.subVectors(this.max,ss),In.subVectors(t.a,ss),Fn.subVectors(t.b,ss),Nn.subVectors(t.c,ss),tn.subVectors(Fn,In),en.subVectors(Nn,Fn),mn.subVectors(In,Nn);let e=[0,-tn.z,tn.y,0,-en.z,en.y,0,-mn.z,mn.y,tn.z,0,-tn.x,en.z,0,-en.x,mn.z,0,-mn.x,-tn.y,tn.x,0,-en.y,en.x,0,-mn.y,mn.x,0];return!lo(e,In,Fn,Nn,Ks)||(e=[1,0,0,0,1,0,0,0,1],!lo(e,In,Fn,Nn,Ks))?!1:(Zs.crossVectors(tn,en),e=[Zs.x,Zs.y,Zs.z],lo(e,In,Fn,Nn,Ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ki=[new O,new O,new O,new O,new O,new O,new O,new O],xi=new O,$s=new Us,In=new O,Fn=new O,Nn=new O,tn=new O,en=new O,mn=new O,ss=new O,Ks=new O,Zs=new O,gn=new O;function lo(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){gn.fromArray(s,r);const a=n.x*Math.abs(gn.x)+n.y*Math.abs(gn.y)+n.z*Math.abs(gn.z),l=t.dot(gn),c=e.dot(gn),h=i.dot(gn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Ue=new O,Js=new pt;let tu=0;class vn extends bn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=yd,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=t!==void 0?Ca(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Js.fromBufferAttribute(this,e),Js.applyMatrix3(t),this.setXY(e,Js.x,Js.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jc(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qc(t,this.array)}}class eh extends vn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ih extends vn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ve extends vn{constructor(t,e,i){super(new Float32Array(t),e,i)}}const eu=new Us,rs=new O,co=new O;class Ia{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):eu.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rs.subVectors(t,this.center);const e=rs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(rs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(co.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rs.copy(t.center).add(co)),this.expandByPoint(rs.copy(t.center).sub(co))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let iu=0;const di=new Ee,ho=new Xe,Un=new O,ri=new Us,os=new Us,He=new O;class ni extends bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sd(t)?ih:eh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,e,i){return di.makeTranslation(t,e,i),this.applyMatrix4(di),this}scale(t,e,i){return di.makeScale(t,e,i),this.applyMatrix4(di),this}lookAt(t){return ho.lookAt(t),ho.updateMatrix(),this.applyMatrix4(ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Un).negate(),this.translate(Un.x,Un.y,Un.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,r=t.length;n<r;n++){const o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ve(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Us);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const r=e[i];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&he('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ia);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const i=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];os.setFromBufferAttribute(a),this.morphTargetsRelative?(He.addVectors(ri.min,os.min),ri.expandByPoint(He),He.addVectors(ri.max,os.max),ri.expandByPoint(He)):(ri.expandByPoint(os.min),ri.expandByPoint(os.max))}ri.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)He.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(He));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)He.fromBufferAttribute(a,c),l&&(Un.fromBufferAttribute(t,c),He.add(Un)),n=Math.max(n,i.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&he('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){he("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new vn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new O,l[I]=new O;const h=new O,d=new O,u=new O,f=new pt,p=new pt,x=new pt,m=new O,g=new O;function v(I,w,A){c[I]=c[w]=c[A]=1,h.fromBufferAttribute(i,I),d.fromBufferAttribute(i,w),u.fromBufferAttribute(i,A),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,w),x.fromBufferAttribute(r,A),d.sub(h),u.sub(h),p.sub(f),x.sub(f);const F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(F),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(F),a[I].add(m),a[w].add(m),a[A].add(m),l[I].add(g),l[w].add(g),l[A].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,w=T.length;I<w;++I){const A=T[I],F=A.start,B=A.count;for(let P=F,k=F+B;P<k;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const M=new O,E=new O,C=new O,_=new O;function b(I){C.fromBufferAttribute(n,I),_.copy(C);const w=a[I];M.copy(w),M.sub(C.multiplyScalar(C.dot(w))).normalize(),E.crossVectors(_,w);const F=E.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,F)}for(let I=0,w=i.count;I<w;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,d=new O;if(t)for(let u=0,f=t.count;u<f;u+=3){const p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(n,r),h.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new vn(u,h,d)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ni,i=this.index.array,n=this.attributes;for(const a in n){const l=n[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const uo=new O,nu=new O,su=new Kt;class wi{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=uo.subVectors(i,e).cross(nu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const n=t.delta(uo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||su.getNormalMatrix(t),n=this.coplanarPoint(uo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let ru=0;class Os extends bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=wn(),this.name="",this.type="Material",this.blending=ps,this.side=an,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rc,this.blendDst=Pc,this.blendEquation=kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qr,this.stencilZFail=qr,this.stencilZPass=qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new wi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const zi=new O,fo=new O,Qs=new O,js=new O;class nh{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){fo.copy(t).add(e).multiplyScalar(.5),Qs.copy(e).sub(t).normalize(),js.copy(this.origin).sub(fo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Qs),a=js.dot(this.direction),l=-js.dot(Qs),c=js.lengthSq(),h=Math.abs(1-o*o);let d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){const x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(fo).addScaledVector(Qs,u),f}intersectSphere(t,e){if(t.radius<0)return null;zi.subVectors(t.center,this.origin);const i=zi.dot(this.direction),n=zi.dot(zi)-i*i,r=t.radius*t.radius;if(n>r)return null;const o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,i,n,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=i.x-o.x,v=i.y-o.y,T=i.z-o.z,M=Math.abs(l),E=Math.abs(c),C=Math.abs(h);let _,b,I,w,A,F,B,P,k,Y,H,nt;if(M>=E&&M>=C?(I=l,F=d,k=p,nt=g,l>=0?(_=c,b=h,w=u,A=f,B=x,P=m,Y=v,H=T):(_=h,b=c,w=f,A=u,B=m,P=x,Y=T,H=v)):E>=C?(I=c,F=u,k=x,nt=v,c>=0?(_=h,b=l,w=f,A=d,B=m,P=p,Y=T,H=g):(_=l,b=h,w=d,A=f,B=p,P=m,Y=g,H=T)):(I=h,F=f,k=m,nt=T,h>=0?(_=l,b=c,w=d,A=u,B=p,P=x,Y=g,H=v):(_=c,b=l,w=u,A=d,B=x,P=p,Y=v,H=g)),I===0)return null;const X=_/I,tt=b/I,it=1/I,Rt=w-X*F,Bt=A-tt*F,q=B-X*k,st=P-tt*k,at=Y-X*nt,Pt=H-tt*nt,ot=at*st-Pt*q,At=Rt*Pt-Bt*at,ne=q*Bt-st*Rt;if(n){if(ot<0||At<0||ne<0)return null}else if((ot<0||At<0||ne<0)&&(ot>0||At>0||ne>0))return null;const Ut=ot+At+ne;if(Ut===0)return null;const Wt=it*(ot*F+At*k+ne*nt);return(Ut>0?Wt<0:Wt>0)?null:this.at(Wt/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Me extends Os{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const wl=new Ee,_n=new nh,tr=new Ia,El=new O,er=new O,ir=new O,nr=new O,po=new O,sr=new O,Tl=new O,rr=new O;class D extends Xe{constructor(t=new ni,e=new Me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){const a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const a=this.morphTargetInfluences;if(r&&a){sr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],d=r[l];h!==0&&(po.fromBufferAttribute(d,t),o?sr.addScaledVector(po,h):sr.addScaledVector(po.sub(e),h))}e.add(sr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tr.copy(i.boundingSphere),tr.applyMatrix4(r),_n.copy(t.ray).recast(t.near),!(tr.containsPoint(_n.origin)===!1&&(_n.intersectSphere(tr,El)===null||_n.origin.distanceToSquared(El)>(t.far-t.near)**2))&&(wl.copy(r).invert(),_n.copy(t.ray).applyMatrix4(wl),!(i.boundingBox!==null&&_n.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,_n)))}_computeIntersections(t,e,i){let n;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){const m=u[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,E=T;M<E;M+=3){const C=a.getX(M),_=a.getX(M+1),b=a.getX(M+2);n=or(this,g,t,i,c,h,d,C,_,b),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){const v=a.getX(m),T=a.getX(m+1),M=a.getX(m+2);n=or(this,o,t,i,c,h,d,v,T,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){const m=u[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,E=T;M<E;M+=3){const C=M,_=M+1,b=M+2;n=or(this,g,t,i,c,h,d,C,_,b),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){const v=m,T=m+1,M=m+2;n=or(this,o,t,i,c,h,d,v,T,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function ou(s,t,e,i,n,r,o,a){let l;if(t.side===ii?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===an,a),l===null)return null;rr.copy(a),rr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(rr);return c<e.near||c>e.far?null:{distance:c,point:rr.clone(),object:s}}function or(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,er),s.getVertexPosition(l,ir),s.getVertexPosition(c,nr);const h=ou(s,t,e,i,er,ir,nr,Tl);if(h){const d=new O;vi.getBarycoord(Tl,er,ir,nr,d),n&&(h.uv=vi.getInterpolatedAttribute(n,a,l,c,d,new pt)),r&&(h.uv1=vi.getInterpolatedAttribute(r,a,l,c,d,new pt)),o&&(h.normal=vi.getInterpolatedAttribute(o,a,l,c,d,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new O,materialIndex:0};vi.getNormal(er,ir,nr,u.normal),h.face=u,h.barycoord=d}return h}class au extends Ze{constructor(t=null,e=1,i=1,n,r,o,a,l,c=We,h=We,d,u){super(null,o,a,l,c,h,n,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const xn=new Ia,lu=new pt(.5,.5),ar=new O;class Rs{constructor(t=new wi,e=new wi,i=new wi,n=new wi,r=new wi,o=new wi){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Mi,i=!1){const n=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],T=r[13],M=r[14],E=r[15];if(n[0].setComponents(c-o,f-h,g-p,E-v).normalize(),n[1].setComponents(c+o,f+h,g+p,E+v).normalize(),n[2].setComponents(c+a,f+d,g+x,E+T).normalize(),n[3].setComponents(c-a,f-d,g-x,E-T).normalize(),i)n[4].setComponents(l,u,m,M).normalize(),n[5].setComponents(c-l,f-u,g-m,E-M).normalize();else if(n[4].setComponents(c-l,f-u,g-m,E-M).normalize(),e===Mi)n[5].setComponents(c+l,f+u,g+m,E+M).normalize();else if(e===As)n[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xn)}intersectsSprite(t){xn.center.set(0,0,0);const e=lu.distanceTo(t.center);return xn.radius=.7071067811865476+e,xn.applyMatrix4(t.matrixWorld),this.intersectsSphere(xn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(ar.x=n.normal.x>0?t.max.x:t.min.x,ar.y=n.normal.y>0?t.max.y:t.min.y,ar.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ar)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Al=new Ee;class Fa{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){const r=e[n];Al.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Rs),i[n].setFromProjectionMatrix(Al,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Rs),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new Fa().copy(this)}}class sh extends Ze{constructor(t=[],e=Yn,i,n,r,o,a,l,c,h){super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class dn extends Ze{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $n extends Ze{constructor(t,e,i=Ri,n,r,o,a=We,l=We,c,h=ln,d=1){if(h!==ln&&h!==on)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Pa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class rh extends $n{constructor(t,e=Ri,i=Yn,n,r,o=We,a=We,l,c=ln){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class oh extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ge extends ni{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};const a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,n,o,2),p("x","z","y",1,-1,t,i,-e,n,o,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(d,2));function p(x,m,g,v,T,M,E,C,_,b,I){const w=M/_,A=E/b,F=M/2,B=E/2,P=C/2,k=_+1,Y=b+1;let H=0,nt=0;const X=new O;for(let tt=0;tt<Y;tt++){const it=tt*A-B;for(let Rt=0;Rt<k;Rt++){const Bt=Rt*w-F;X[x]=Bt*v,X[m]=it*T,X[g]=P,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=C>0?1:-1,h.push(X.x,X.y,X.z),d.push(Rt/_),d.push(1-tt/b),H+=1}}for(let tt=0;tt<b;tt++)for(let it=0;it<_;it++){const Rt=u+it+k*tt,Bt=u+it+k*(tt+1),q=u+(it+1)+k*(tt+1),st=u+(it+1)+k*tt;l.push(Rt,Bt,st),l.push(Bt,q,st),nt+=6}a.addGroup(f,nt,I),f+=nt,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Na extends ni{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new O,h=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=i+d/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(a,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Na(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class qt extends ni{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;n=Math.floor(n),r=Math.floor(r);const h=[],d=[],u=[],f=[];let p=0;const x=[],m=i/2;let g=0;v(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ve(d,3)),this.setAttribute("normal",new ve(u,3)),this.setAttribute("uv",new ve(f,2));function v(){const M=new O,E=new O;let C=0;const _=(e-t)/i;for(let b=0;b<=r;b++){const I=[],w=b/r,A=w*(e-t)+t;for(let F=0;F<=n;F++){const B=F/n,P=B*l+a,k=Math.sin(P),Y=Math.cos(P);E.x=A*k,E.y=-w*i+m,E.z=A*Y,d.push(E.x,E.y,E.z),M.set(k,_,Y).normalize(),u.push(M.x,M.y,M.z),f.push(B,1-w),I.push(p++)}x.push(I)}for(let b=0;b<n;b++)for(let I=0;I<r;I++){const w=x[I][b],A=x[I+1][b],F=x[I+1][b+1],B=x[I][b+1];(t>0||I!==0)&&(h.push(w,A,B),C+=3),(e>0||I!==r-1)&&(h.push(A,F,B),C+=3)}c.addGroup(g,C,0),g+=C}function T(M){const E=p,C=new pt,_=new O;let b=0;const I=M===!0?t:e,w=M===!0?1:-1;for(let F=1;F<=n;F++)d.push(0,m*w,0),u.push(0,w,0),f.push(.5,.5),p++;const A=p;for(let F=0;F<=n;F++){const P=F/n*l+a,k=Math.cos(P),Y=Math.sin(P);_.x=I*Y,_.y=m*w,_.z=I*k,d.push(_.x,_.y,_.z),u.push(0,w,0),C.x=k*.5+.5,C.y=Y*.5*w+.5,f.push(C.x,C.y),p++}for(let F=0;F<n;F++){const B=E+F,P=A+F;M===!0?h.push(P,P+1,B):h.push(P+1,P,B),b+=3}c.addGroup(g,b,M===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ts extends qt{constructor(t=1,e=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new ts(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Li{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let n=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(r-1);const h=i[n],u=i[n+1]-h,f=(o-h)/u;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);const o=this.getPoint(n),a=this.getPoint(r),l=e||(o.isVector2?new pt:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new O,n=[],r=[],o=[],a=new O,l=new Ee;for(let f=0;f<=t;f++){const p=f/t;n[f]=this.getTangentAt(p,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(ie(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(ie(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),o[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Ua extends Li{constructor(t=0,e=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){const i=e,n=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class cu extends Ua{constructor(t,e,i,n,r,o){super(t,e,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Oa(){let s=0,t=0,e=0,i=0;function n(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){n(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,n(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+i*a}}}const Cl=new O,Rl=new O,mo=new Oa,go=new Oa,_o=new Oa;class hu extends Li{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new O){const i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%r]:(Rl.subVectors(n[0],n[1]).add(n[0]),c=Rl);const d=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:(Cl.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Cl),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),mo.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,m),go.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,m),_o.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(mo.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),go.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),_o.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(mo.calc(l),go.calc(l),_o.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new O().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Pl(s,t,e,i,n){const r=(i-t)*.5,o=(n-e)*.5,a=s*s,l=s*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*s+e}function du(s,t){const e=1-s;return e*e*t}function uu(s,t){return 2*(1-s)*s*t}function fu(s,t){return s*s*t}function _s(s,t,e,i){return du(s,t)+uu(s,e)+fu(s,i)}function pu(s,t){const e=1-s;return e*e*e*t}function mu(s,t){const e=1-s;return 3*e*e*s*t}function gu(s,t){return 3*(1-s)*s*s*t}function _u(s,t){return s*s*s*t}function xs(s,t,e,i,n){return pu(s,t)+mu(s,e)+gu(s,i)+_u(s,n)}class ah extends Li{constructor(t=new pt,e=new pt,i=new pt,n=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new pt){const i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xs(t,n.x,r.x,o.x,a.x),xs(t,n.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class xu extends Li{constructor(t=new O,e=new O,i=new O,n=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new O){const i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xs(t,n.x,r.x,o.x,a.x),xs(t,n.y,r.y,o.y,a.y),xs(t,n.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class lh extends Li{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vu extends Li{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ch extends Li{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){const i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(_s(t,n.x,r.x,o.x),_s(t,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mu extends Li{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){const i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(_s(t,n.x,r.x,o.x),_s(t,n.y,r.y,o.y),_s(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hh extends Li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const i=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],d=n[o>n.length-3?n.length-1:o+2];return i.set(Pl(a,l.x,c.x,h.x,d.x),Pl(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new pt().fromArray(n))}return this}}var ha=Object.freeze({__proto__:null,ArcCurve:cu,CatmullRomCurve3:hu,CubicBezierCurve:ah,CubicBezierCurve3:xu,EllipseCurve:Ua,LineCurve:lh,LineCurve3:vu,QuadraticBezierCurve:ch,QuadraticBezierCurve3:Mu,SplineCurve:hh});class yu extends Li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ha[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),n=this.getCurveLengths();let r=0;for(;r<n.length;){if(n[r]>=i){const o=n[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let n=0,r=this.curves;n<r.length;n++){const o=r[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(new ha[n.type]().fromJSON(n))}return this.cacheLengths=null,this}}class Ll extends yu{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new lh(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){const r=new ch(this.currentPoint.clone(),new pt(t,e),new pt(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,o){const a=new ah(this.currentPoint.clone(),new pt(t,e),new pt(i,n),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new hh(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,n,r,o),this}absarc(t,e,i,n,r,o){return this.absellipse(t,e,i,i,n,r,o),this}ellipse(t,e,i,n,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,o,a,l),this}absellipse(t,e,i,n,r,o,a,l){const c=new Ua(t,e,i,n,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Bs extends Ll{constructor(t){super(t),this.uuid=wn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(new Ll().fromJSON(n))}return this}}function Su(s,t,e=2){const i=t&&t.length,n=i?t[0]*e:s.length;let r=dh(s,0,n,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Au(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,d=l;for(let u=e;u<n;u+=e){const f=s[u],p=s[u+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Ps(r,o,e,a,l,c,0),o}function dh(s,t,e,i,n){let r;if(n===Bu(s,t,e,i)>0)for(let o=t;o<e;o+=i)r=Dl(o/i|0,s[o],s[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Dl(o/i|0,s[o],s[o+1],r);return r&&Kn(r,r.next)&&(Ds(r),r=r.next),r}function yn(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Kn(e,e.next)||Re(e.prev,e,e.next)===0)){if(Ds(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ps(s,t,e,i,n,r,o){if(!s)return;!o&&r&&Du(s,i,n,r);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?wu(s,i,n,r):bu(s)){t.push(l.i,s.i,c.i),Ds(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Eu(yn(s),t),Ps(s,t,e,i,n,r,2)):o===2&&Tu(s,t,e,i,n,r):Ps(yn(s),t,e,i,n,r,1);break}}}function bu(s){const t=s.prev,e=s,i=s.next;if(Re(t,e,i)>=0)return!1;const n=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(n,r,o),d=Math.min(a,l,c),u=Math.max(n,r,o),f=Math.max(a,l,c);let p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&us(n,a,r,l,o,c,p.x,p.y)&&Re(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function wu(s,t,e,i){const n=s.prev,r=s,o=s.next;if(Re(n,r,o)>=0)return!1;const a=n.x,l=r.x,c=o.x,h=n.y,d=r.y,u=o.y,f=Math.min(a,l,c),p=Math.min(h,d,u),x=Math.max(a,l,c),m=Math.max(h,d,u),g=da(f,p,t,e,i),v=da(x,m,t,e,i);let T=s.prevZ,M=s.nextZ;for(;T&&T.z>=g&&M&&M.z<=v;){if(T.x>=f&&T.x<=x&&T.y>=p&&T.y<=m&&T!==n&&T!==o&&us(a,h,l,d,c,u,T.x,T.y)&&Re(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==n&&M!==o&&us(a,h,l,d,c,u,M.x,M.y)&&Re(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=g;){if(T.x>=f&&T.x<=x&&T.y>=p&&T.y<=m&&T!==n&&T!==o&&us(a,h,l,d,c,u,T.x,T.y)&&Re(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==n&&M!==o&&us(a,h,l,d,c,u,M.x,M.y)&&Re(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Eu(s,t){let e=s;do{const i=e.prev,n=e.next.next;!Kn(i,n)&&fh(i,e,e.next,n)&&Ls(i,n)&&Ls(n,i)&&(t.push(i.i,e.i,n.i),Ds(e),Ds(e.next),e=s=n),e=e.next}while(e!==s);return yn(e)}function Tu(s,t,e,i,n,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Nu(o,a)){let l=ph(o,a);o=yn(o,o.next),l=yn(l,l.next),Ps(o,t,e,i,n,r,0),Ps(l,t,e,i,n,r,0);return}a=a.next}o=o.next}while(o!==s)}function Au(s,t,e,i){const n=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,l=r<o-1?t[r+1]*i:s.length,c=dh(s,a,l,i,!1);c===c.next&&(c.steiner=!0),n.push(Fu(c))}n.sort(Cu);for(let r=0;r<n.length;r++)e=Ru(n[r],e);return e}function Cu(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Ru(s,t){const e=Pu(s,t);if(!e)return t;const i=ph(e,s);return yn(i,i.next),yn(e,e.next)}function Pu(s,t){let e=t;const i=s.x,n=s.y;let r=-1/0,o;if(Kn(s,e))return e;do{if(Kn(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){const d=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&uh(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){const d=Math.abs(n-e.y)/(i-e.x);Ls(e,s)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Lu(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Lu(s,t){return Re(s.prev,s,t.prev)<0&&Re(t.next,s,s.next)<0}function Du(s,t,e,i){let n=s;do n.z===0&&(n.z=da(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,Iu(n)}function Iu(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=o}r.nextZ=null,e*=2}while(t>1);return s}function da(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Fu(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function uh(s,t,e,i,n,r,o,a){return(n-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(n-o)*(i-a)}function us(s,t,e,i,n,r,o,a){return!(s===o&&t===a)&&uh(s,t,e,i,n,r,o,a)}function Nu(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Uu(s,t)&&(Ls(s,t)&&Ls(t,s)&&Ou(s,t)&&(Re(s.prev,s,t.prev)||Re(s,t.prev,t))||Kn(s,t)&&Re(s.prev,s,s.next)>0&&Re(t.prev,t,t.next)>0)}function Re(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Kn(s,t){return s.x===t.x&&s.y===t.y}function fh(s,t,e,i){const n=cr(Re(s,t,e)),r=cr(Re(s,t,i)),o=cr(Re(e,i,s)),a=cr(Re(e,i,t));return!!(n!==r&&o!==a||n===0&&lr(s,e,t)||r===0&&lr(s,i,t)||o===0&&lr(e,s,i)||a===0&&lr(e,t,i))}function lr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function cr(s){return s>0?1:s<0?-1:0}function Uu(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&fh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ls(s,t){return Re(s.prev,s,s.next)<0?Re(s,t,s.next)>=0&&Re(s,s.prev,t)>=0:Re(s,t,s.prev)<0||Re(s,s.next,t)<0}function Ou(s,t){let e=s,i=!1;const n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function ph(s,t){const e=ua(s.i,s.x,s.y),i=ua(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Dl(s,t,e,i){const n=ua(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ds(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ua(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bu(s,t,e,i){let n=0;for(let r=t,o=e-i;r<e;r+=i)n+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return n}class ku{static triangulate(t,e,i=2){return Su(t,e,i)}}class Xi{static area(t){const e=t.length;let i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return Xi.area(t)<0}static triangulateShape(t,e){const i=[],n=[],r=[];Il(t),Fl(i,t);let o=t.length;e.forEach(Il);for(let l=0;l<e.length;l++)n.push(o),o+=e[l].length,Fl(i,e[l]);const a=ku.triangulate(i,n);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Il(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Fl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Sn extends ni{constructor(t=new Bs([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,n=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new ve(n,3)),this.setAttribute("uv",new ve(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:zu;let T,M=!1,E,C,_,b;if(g){T=g.getSpacedPoints(h),M=!0,u=!1;const Q=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,Q),C=new O,_=new O,b=new O}u||(m=0,f=0,p=0,x=0);const I=a.extractPoints(c);let w=I.shape;const A=I.holes;if(!Xi.isClockWise(w)){w=w.reverse();for(let Q=0,ft=A.length;Q<ft;Q++){const ht=A[Q];Xi.isClockWise(ht)&&(A[Q]=ht.reverse())}}function B(Q){const ht=10000000000000001e-36;let Lt=Q[0];for(let wt=1;wt<=Q.length;wt++){const Jt=wt%Q.length,kt=Q[Jt],se=kt.x-Lt.x,re=kt.y-Lt.y,de=se*se+re*re,U=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(Lt.x),Math.abs(Lt.y)),Fe=ht*U*U;if(de<=Fe){Q.splice(Jt,1),wt--;continue}Lt=kt}}B(w),A.forEach(B);const P=A.length,k=w;for(let Q=0;Q<P;Q++){const ft=A[Q];w=w.concat(ft)}function Y(Q,ft,ht){return ft||he("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ft,ht)}const H=w.length;function nt(Q,ft,ht){let Lt,wt,Jt;const kt=Q.x-ft.x,se=Q.y-ft.y,re=ht.x-Q.x,de=ht.y-Q.y,U=kt*kt+se*se,Fe=kt*de-se*re;if(Math.abs(Fe)>Number.EPSILON){const ee=Math.sqrt(U),ye=Math.sqrt(re*re+de*de),yt=ft.x-se/ee,Pe=ft.y+kt/ee,Ht=ht.x-de/ye,Yt=ht.y+re/ye,R=((Ht-yt)*de-(Yt-Pe)*re)/(kt*de-se*re);Lt=yt+kt*R-Q.x,wt=Pe+se*R-Q.y;const y=Lt*Lt+wt*wt;if(y<=2)return new pt(Lt,wt);Jt=Math.sqrt(y/2)}else{let ee=!1;kt>Number.EPSILON?re>Number.EPSILON&&(ee=!0):kt<-Number.EPSILON?re<-Number.EPSILON&&(ee=!0):Math.sign(se)===Math.sign(de)&&(ee=!0),ee?(Lt=-se,wt=kt,Jt=Math.sqrt(U)):(Lt=kt,wt=se,Jt=Math.sqrt(U/2))}return new pt(Lt/Jt,wt/Jt)}const X=[];for(let Q=0,ft=k.length,ht=ft-1,Lt=Q+1;Q<ft;Q++,ht++,Lt++)ht===ft&&(ht=0),Lt===ft&&(Lt=0),X[Q]=nt(k[Q],k[ht],k[Lt]);const tt=[];let it,Rt=X.concat();for(let Q=0,ft=P;Q<ft;Q++){const ht=A[Q];it=[];for(let Lt=0,wt=ht.length,Jt=wt-1,kt=Lt+1;Lt<wt;Lt++,Jt++,kt++)Jt===wt&&(Jt=0),kt===wt&&(kt=0),it[Lt]=nt(ht[Lt],ht[Jt],ht[kt]);tt.push(it),Rt=Rt.concat(it)}let Bt;if(m===0)Bt=Xi.triangulateShape(k,A);else{const Q=[],ft=[];for(let ht=0;ht<m;ht++){const Lt=ht/m,wt=f*Math.cos(Lt*Math.PI/2),Jt=p*Math.sin(Lt*Math.PI/2)+x;for(let kt=0,se=k.length;kt<se;kt++){const re=Y(k[kt],X[kt],Jt);At(re.x,re.y,-wt),Lt===0&&Q.push(re)}for(let kt=0,se=P;kt<se;kt++){const re=A[kt];it=tt[kt];const de=[];for(let U=0,Fe=re.length;U<Fe;U++){const ee=Y(re[U],it[U],Jt);At(ee.x,ee.y,-wt),Lt===0&&de.push(ee)}Lt===0&&ft.push(de)}}Bt=Xi.triangulateShape(Q,ft)}const q=Bt.length,st=p+x;for(let Q=0;Q<H;Q++){const ft=u?Y(w[Q],Rt[Q],st):w[Q];M?(_.copy(E.normals[0]).multiplyScalar(ft.x),C.copy(E.binormals[0]).multiplyScalar(ft.y),b.copy(T[0]).add(_).add(C),At(b.x,b.y,b.z)):At(ft.x,ft.y,0)}for(let Q=1;Q<=h;Q++)for(let ft=0;ft<H;ft++){const ht=u?Y(w[ft],Rt[ft],st):w[ft];M?(_.copy(E.normals[Q]).multiplyScalar(ht.x),C.copy(E.binormals[Q]).multiplyScalar(ht.y),b.copy(T[Q]).add(_).add(C),At(b.x,b.y,b.z)):At(ht.x,ht.y,d/h*Q)}for(let Q=m-1;Q>=0;Q--){const ft=Q/m,ht=f*Math.cos(ft*Math.PI/2),Lt=p*Math.sin(ft*Math.PI/2)+x;for(let wt=0,Jt=k.length;wt<Jt;wt++){const kt=Y(k[wt],X[wt],Lt);At(kt.x,kt.y,d+ht)}for(let wt=0,Jt=A.length;wt<Jt;wt++){const kt=A[wt];it=tt[wt];for(let se=0,re=kt.length;se<re;se++){const de=Y(kt[se],it[se],Lt);M?At(de.x,de.y+T[h-1].y,T[h-1].x+ht):At(de.x,de.y,d+ht)}}}at(),Pt();function at(){const Q=n.length/3;if(u){let ft=0,ht=H*ft;for(let Lt=0;Lt<q;Lt++){const wt=Bt[Lt];ne(wt[2]+ht,wt[1]+ht,wt[0]+ht)}ft=h+m*2,ht=H*ft;for(let Lt=0;Lt<q;Lt++){const wt=Bt[Lt];ne(wt[0]+ht,wt[1]+ht,wt[2]+ht)}}else{for(let ft=0;ft<q;ft++){const ht=Bt[ft];ne(ht[2],ht[1],ht[0])}for(let ft=0;ft<q;ft++){const ht=Bt[ft];ne(ht[0]+H*h,ht[1]+H*h,ht[2]+H*h)}}i.addGroup(Q,n.length/3-Q,0)}function Pt(){const Q=n.length/3;let ft=0;ot(k,ft),ft+=k.length;for(let ht=0,Lt=A.length;ht<Lt;ht++){const wt=A[ht];ot(wt,ft),ft+=wt.length}i.addGroup(Q,n.length/3-Q,1)}function ot(Q,ft){let ht=Q.length;for(;--ht>=0;){const Lt=ht;let wt=ht-1;wt<0&&(wt=Q.length-1);for(let Jt=0,kt=h+m*2;Jt<kt;Jt++){const se=H*Jt,re=H*(Jt+1),de=ft+Lt+se,U=ft+wt+se,Fe=ft+wt+re,ee=ft+Lt+re;Ut(de,U,Fe,ee)}}}function At(Q,ft,ht){l.push(Q),l.push(ft),l.push(ht)}function ne(Q,ft,ht){Wt(Q),Wt(ft),Wt(ht);const Lt=n.length/3,wt=v.generateTopUV(i,n,Lt-3,Lt-2,Lt-1);$t(wt[0]),$t(wt[1]),$t(wt[2])}function Ut(Q,ft,ht,Lt){Wt(Q),Wt(ft),Wt(Lt),Wt(ft),Wt(ht),Wt(Lt);const wt=n.length/3,Jt=v.generateSideWallUV(i,n,wt-6,wt-3,wt-2,wt-1);$t(Jt[0]),$t(Jt[1]),$t(Jt[3]),$t(Jt[1]),$t(Jt[2]),$t(Jt[3])}function Wt(Q){n.push(l[Q*3+0]),n.push(l[Q*3+1]),n.push(l[Q*3+2])}function $t(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Gu(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new ha[n.type]().fromJSON(n)),new Sn(i,t.options)}}const zu={generateTopUV:function(s,t,e,i,n){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new pt(r,o),new pt(a,l),new pt(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[n*3],f=t[n*3+1],p=t[n*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new pt(o,1-l),new pt(c,1-d),new pt(u,1-p),new pt(x,1-g)]:[new pt(a,1-l),new pt(h,1-d),new pt(f,1-p),new pt(m,1-g)]}};function Gu(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){const r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Te extends ni{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){const v=g*u-o;for(let T=0;T<c;T++){const M=T*d-r;p.push(M,-v,0),x.push(0,0,1),m.push(T/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){const T=v+c*g,M=v+c*(g+1),E=v+1+c*(g+1),C=v+1+c*g;f.push(T,M,C),f.push(M,E,C)}this.setIndex(f),this.setAttribute("position",new ve(p,3)),this.setAttribute("normal",new ve(x,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Te(t.width,t.height,t.widthSegments,t.heightSegments)}}class ci extends ni{constructor(t=.5,e=1,i=32,n=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);const a=[],l=[],c=[],h=[];let d=t;const u=(e-t)/n,f=new O,p=new pt;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){const g=r+m/i*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<n;x++){const m=x*(i+1);for(let g=0;g<i;g++){const v=g+m,T=v,M=v+i+1,E=v+i+2,C=v+1;a.push(T,M,C),a.push(M,E,C)}}this.setIndex(a),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ba extends ni{constructor(t=new Bs([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],n=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ve(n,3)),this.setAttribute("normal",new ve(r,3)),this.setAttribute("uv",new ve(o,2));function c(h){const d=n.length/3,u=h.extractPoints(e);let f=u.shape;const p=u.holes;Xi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){const v=p[m];Xi.isClockWise(v)===!0&&(p[m]=v.reverse())}const x=Xi.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){const v=p[m];f=f.concat(v)}for(let m=0,g=f.length;m<g;m++){const v=f[m];n.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){const v=x[m],T=v[0]+d,M=v[1]+d,E=v[2]+d;i.push(T,M,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Hu(e,t)}static fromJSON(t,e){const i=[];for(let n=0,r=t.shapes.length;n<r;n++){const o=e[t.shapes[n]];i.push(o)}return new Ba(i,t.curveSegments)}}function Hu(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,i=s.length;e<i;e++){const n=s[e];t.shapes.push(n.uuid)}else t.shapes.push(s.uuid);return t}class _e extends ni{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new O,u=new O,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){const v=[],T=g/i,M=o+T*a,E=t*Math.cos(M),C=Math.sqrt(t*t-E*E);let _=0;g===0&&o===0?_=.5/e:g===i&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){const I=b/e,w=n+I*r;d.x=-C*Math.cos(w),d.y=E,d.z=C*Math.sin(w),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(I+_,1-T),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<e;v++){const T=h[g][v+1],M=h[g][v],E=h[g+1][v],C=h[g+1][v+1];(g!==0||o>0)&&f.push(T,M,C),(g!==i-1||l<Math.PI)&&f.push(M,E,C)}this.setIndex(f),this.setAttribute("position",new ve(p,3)),this.setAttribute("normal",new ve(x,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $i extends ni{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);const l=[],c=[],h=[],d=[],u=new O,f=new O,p=new O;for(let x=0;x<=i;x++){const m=o+x/i*a;for(let g=0;g<=n;g++){const v=g/n*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/n),d.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=n;m++){const g=(n+1)*x+m-1,v=(n+1)*(x-1)+m-1,T=(n+1)*(x-1)+m,M=(n+1)*x+m;l.push(g,v,M),l.push(v,T,M)}this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Zn(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];if(Nl(n))n.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Nl(n[0])){const r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function je(s){const t={};for(let e=0;e<s.length;e++){const i=Zn(s[e]);for(const n in i)t[n]=i[n]}return t}function Nl(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Vu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function mh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const gh={clone:Zn,merge:je};var Wu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hn extends Os{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wu,this.fragmentShader=Xu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zn(t.uniforms),this.uniformsGroups=Vu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Vt().setHex(n.value);break;case"v2":this.uniforms[i].value=new pt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new O().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Ce().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Kt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Ee().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Yu extends hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class qu extends Os{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $u extends Os{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ku extends Os{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class _h extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class xh extends _h{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const xo=new Ee,Ul=new O,Ol=new O;class Zu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Ul.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ul),Ol.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ol),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){xo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(xo,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=n?n.z/r.x:1,a=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===As||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(xo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const hr=new O,dr=new jn,yi=new O;class vh extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(hr,dr,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hr,dr,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(hr,dr,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hr,dr,yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const nn=new O,Bl=new pt,kl=new pt;class ei extends vh{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ms*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(nn.x,nn.y).multiplyScalar(-t/nn.z),nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(nn.x,nn.y).multiplyScalar(-t/nn.z)}getViewSize(t,e){return this.getViewBounds(t,Bl,kl),e.subVectors(kl,Bl)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ms*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Mh extends vh{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ju extends Zu{constructor(){super(new Mh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pr extends _h{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Ju}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const On=-90,Bn=1;class fa extends Xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new ei(On,Bn,t,e);n.layers=this.layers,this.add(n);const r=new ei(On,Bn,t,e);r.layers=this.layers,this.add(r);const o=new ei(On,Bn,t,e);o.layers=this.layers,this.add(o);const a=new ei(On,Bn,t,e);a.layers=this.layers,this.add(a);const l=new ei(On,Bn,t,e);l.layers=this.layers,this.add(l);const c=new ei(On,Bn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===As)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class Qu extends ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const zl=new Ee;class Nr{constructor(t,e,i=0,n=1/0){this.ray=new nh(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new La,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):he("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return zl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zl),this}intersectObject(t,e=!0,i=[]){return pa(t,this,i,e),i.sort(Gl),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)pa(t[n],this,i,e);return i.sort(Gl),i}}function Gl(s,t){return s.distance-t.distance}function pa(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)pa(r[o],t,e,!0)}}function Hl(s,t,e,i){const n=ju(i);switch(e){case Vc:return s*t;case Xc:return s*t/n.components*n.byteLength;case wa:return s*t/n.components*n.byteLength;case Mn:return s*t*2/n.components*n.byteLength;case Ea:return s*t*2/n.components*n.byteLength;case Wc:return s*t*3/n.components*n.byteLength;case Ai:return s*t*4/n.components*n.byteLength;case Ta:return s*t*4/n.components*n.byteLength;case vr:case Mr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case yr:case Sr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fo:case Uo:return Math.max(s,16)*Math.max(t,8)/4;case Io:case No:return Math.max(s,8)*Math.max(t,8)/2;case Oo:case Bo:case zo:case Go:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ko:case Er:case Ho:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Xo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case qo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case $o:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Jo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case jo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ta:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ea:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ia:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case na:case sa:case ra:return Math.ceil(s/4)*Math.ceil(t/4)*16;case oa:case aa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Tr:case la:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ju(s){switch(s){case ai:case kc:return{byteLength:1,components:1};case Ts:case zc:case Pi:return{byteLength:2,components:1};case Sa:case ba:return{byteLength:2,components:4};case Ri:case ya:case Ti:return{byteLength:4,components:1};case Gc:case Hc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:va}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=va);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yh(){let s=null,t=!1,e=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function tf(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){const p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){const x=d[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}var ef=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nf=`#ifdef USE_ALPHAHASH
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
#endif`,sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,of=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lf=`#ifdef USE_AOMAP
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
#endif`,cf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,df=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ff=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mf=`#ifdef USE_IRIDESCENCE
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
#endif`,gf=`#ifdef USE_BUMPMAP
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
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ef=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Tf=`vec3 transformedNormal = objectNormal;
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
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Df=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,If=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Ff=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Of=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Bf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hf=`#ifdef USE_GRADIENTMAP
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
}`,Vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yf=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,qf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,$f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,jf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,tp=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ep=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ip=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,np=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dp=`#if defined( USE_POINTS_UV )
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
#endif`,up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wp=`#ifdef USE_NORMALMAP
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
#endif`,Ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ap=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ip=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Np=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Up=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,zp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Gp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hp=`#ifdef USE_SKINNING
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
#endif`,Vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,Xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$p=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kp=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zp=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,t0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const e0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i0=`uniform sampler2D t2D;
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,l0=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,c0=`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,h0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,p0=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,m0=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,g0=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,_0=`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,x0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,v0=`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,M0=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,y0=`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,S0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,b0=`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,w0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,E0=`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,T0=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,A0=`#define TOON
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
	#include <morphinstance_vertex>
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
}`,C0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,R0=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,P0=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,L0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,D0=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,I0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,F0=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,te={alphahash_fragment:ef,alphahash_pars_fragment:nf,alphamap_fragment:sf,alphamap_pars_fragment:rf,alphatest_fragment:of,alphatest_pars_fragment:af,aomap_fragment:lf,aomap_pars_fragment:cf,batching_pars_vertex:hf,batching_vertex:df,begin_vertex:uf,beginnormal_vertex:ff,bsdfs:pf,iridescence_fragment:mf,bumpmap_pars_fragment:gf,clipping_planes_fragment:_f,clipping_planes_pars_fragment:xf,clipping_planes_pars_vertex:vf,clipping_planes_vertex:Mf,color_fragment:yf,color_pars_fragment:Sf,color_pars_vertex:bf,color_vertex:wf,common:Ef,defaultnormal_vertex:Tf,displacementmap_pars_vertex:Af,displacementmap_vertex:Cf,emissivemap_fragment:Rf,emissivemap_pars_fragment:Pf,colorspace_fragment:Lf,colorspace_pars_fragment:Df,envmap_fragment:If,envmap_common_pars_fragment:Ff,envmap_pars_fragment:Nf,envmap_pars_vertex:Uf,envmap_physical_pars_fragment:qf,envmap_vertex:Of,fog_vertex:Bf,fog_pars_vertex:kf,fog_fragment:zf,fog_pars_fragment:Gf,gradientmap_pars_fragment:Hf,lightmap_pars_fragment:Vf,lights_lambert_fragment:Wf,lights_lambert_pars_fragment:Xf,lights_pars_begin:Yf,lights_toon_fragment:$f,lights_toon_pars_fragment:Kf,lights_phong_fragment:Zf,lights_phong_pars_fragment:Jf,lights_physical_fragment:Qf,lights_physical_pars_fragment:jf,lights_fragment_begin:tp,lights_fragment_maps:ep,lights_fragment_end:ip,lightprobes_pars_fragment:np,logdepthbuf_fragment:sp,logdepthbuf_pars_fragment:rp,logdepthbuf_pars_vertex:op,logdepthbuf_vertex:ap,map_fragment:lp,map_pars_fragment:cp,map_particle_fragment:hp,map_particle_pars_fragment:dp,metalnessmap_fragment:up,metalnessmap_pars_fragment:fp,morphinstance_vertex:pp,morphcolor_vertex:mp,morphnormal_vertex:gp,morphtarget_pars_vertex:_p,morphtarget_vertex:xp,normal_fragment_begin:vp,normal_fragment_maps:Mp,normal_pars_fragment:yp,normal_pars_vertex:Sp,normal_vertex:bp,normalmap_pars_fragment:wp,clearcoat_normal_fragment_begin:Ep,clearcoat_normal_fragment_maps:Tp,clearcoat_pars_fragment:Ap,iridescence_pars_fragment:Cp,opaque_fragment:Rp,packing:Pp,premultiplied_alpha_fragment:Lp,project_vertex:Dp,dithering_fragment:Ip,dithering_pars_fragment:Fp,roughnessmap_fragment:Np,roughnessmap_pars_fragment:Up,shadowmap_pars_fragment:Op,shadowmap_pars_vertex:Bp,shadowmap_vertex:kp,shadowmask_pars_fragment:zp,skinbase_vertex:Gp,skinning_pars_vertex:Hp,skinning_vertex:Vp,skinnormal_vertex:Wp,specularmap_fragment:Xp,specularmap_pars_fragment:Yp,tonemapping_fragment:qp,tonemapping_pars_fragment:$p,transmission_fragment:Kp,transmission_pars_fragment:Zp,uv_pars_fragment:Jp,uv_pars_vertex:Qp,uv_vertex:jp,worldpos_vertex:t0,background_vert:e0,background_frag:i0,backgroundCube_vert:n0,backgroundCube_frag:s0,cube_vert:r0,cube_frag:o0,depth_vert:a0,depth_frag:l0,distance_vert:c0,distance_frag:h0,equirect_vert:d0,equirect_frag:u0,linedashed_vert:f0,linedashed_frag:p0,meshbasic_vert:m0,meshbasic_frag:g0,meshlambert_vert:_0,meshlambert_frag:x0,meshmatcap_vert:v0,meshmatcap_frag:M0,meshnormal_vert:y0,meshnormal_frag:S0,meshphong_vert:b0,meshphong_frag:w0,meshphysical_vert:E0,meshphysical_frag:T0,meshtoon_vert:A0,meshtoon_frag:C0,points_vert:R0,points_frag:P0,shadow_vert:L0,shadow_frag:D0,sprite_vert:I0,sprite_frag:F0},Tt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Ei={basic:{uniforms:je([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:je([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:je([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:je([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:je([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:je([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:je([Tt.points,Tt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:je([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:je([Tt.common,Tt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:je([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:je([Tt.sprite,Tt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:je([Tt.common,Tt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:je([Tt.lights,Tt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Ei.physical={uniforms:je([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const ur={r:0,b:0,g:0},N0=new Ee,Sh=new Kt;Sh.set(-1,0,0,0,1,0,0,0,1);function U0(s,t,e,i,n,r){const o=new Vt(0);let a=n===!0?0:1,l,c,h=null,d=0,u=null;function f(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){const M=v.backgroundBlurriness>0;T=t.get(T,M)}return T}function p(v){let T=!1;const M=f(v);M===null?m(o,a):M&&M.isColor&&(m(M,1),T=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,T){const M=f(T);M&&M.isCubeTexture?(c===void 0&&(c=new D(new ge(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Zn(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,C,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(N0.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sh),c.material.toneMapped=le.getTransfer(M.colorSpace)!==me,(h!==M||d!==M.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new D(new Te(2,2),new hn({name:"BackgroundMaterial",uniforms:Zn(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=le.getTransfer(M.colorSpace)!==me,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,T){v.getRGB(ur,mh(s)),e.buffers.color.setClear(ur.r,ur.g,ur.b,T,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,T=1){o.set(v),a=T,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:p,addToRenderList:x,dispose:g}}function O0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null);let r=n,o=!1;function a(A,F,B,P,k){let Y=!1;const H=d(A,P,B,F);r!==H&&(r=H,c(r.object)),Y=f(A,P,B,k),Y&&p(A,P,B,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,M(A,F,B,P),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(A){return s.bindVertexArray(A)}function h(A){return s.deleteVertexArray(A)}function d(A,F,B,P){const k=P.wireframe===!0;let Y=i[F.id];Y===void 0&&(Y={},i[F.id]=Y);const H=A.isInstancedMesh===!0?A.id:0;let nt=Y[H];nt===void 0&&(nt={},Y[H]=nt);let X=nt[B.id];X===void 0&&(X={},nt[B.id]=X);let tt=X[k];return tt===void 0&&(tt=u(l()),X[k]=tt),tt}function u(A){const F=[],B=[],P=[];for(let k=0;k<e;k++)F[k]=0,B[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:B,attributeDivisors:P,object:A,attributes:{},index:null}}function f(A,F,B,P){const k=r.attributes,Y=F.attributes;let H=0;const nt=B.getAttributes();for(const X in nt)if(nt[X].location>=0){const it=k[X];let Rt=Y[X];if(Rt===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(Rt=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(Rt=A.instanceColor)),it===void 0||it.attribute!==Rt||Rt&&it.data!==Rt.data)return!0;H++}return r.attributesNum!==H||r.index!==P}function p(A,F,B,P){const k={},Y=F.attributes;let H=0;const nt=B.getAttributes();for(const X in nt)if(nt[X].location>=0){let it=Y[X];it===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(it=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(it=A.instanceColor));const Rt={};Rt.attribute=it,it&&it.data&&(Rt.data=it.data),k[X]=Rt,H++}r.attributes=k,r.attributesNum=H,r.index=P}function x(){const A=r.newAttributes;for(let F=0,B=A.length;F<B;F++)A[F]=0}function m(A){g(A,0)}function g(A,F){const B=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;B[A]=1,P[A]===0&&(s.enableVertexAttribArray(A),P[A]=1),k[A]!==F&&(s.vertexAttribDivisor(A,F),k[A]=F)}function v(){const A=r.newAttributes,F=r.enabledAttributes;for(let B=0,P=F.length;B<P;B++)F[B]!==A[B]&&(s.disableVertexAttribArray(B),F[B]=0)}function T(A,F,B,P,k,Y,H){H===!0?s.vertexAttribIPointer(A,F,B,k,Y):s.vertexAttribPointer(A,F,B,P,k,Y)}function M(A,F,B,P){x();const k=P.attributes,Y=B.getAttributes(),H=F.defaultAttributeValues;for(const nt in Y){const X=Y[nt];if(X.location>=0){let tt=k[nt];if(tt===void 0&&(nt==="instanceMatrix"&&A.instanceMatrix&&(tt=A.instanceMatrix),nt==="instanceColor"&&A.instanceColor&&(tt=A.instanceColor)),tt!==void 0){const it=tt.normalized,Rt=tt.itemSize,Bt=t.get(tt);if(Bt===void 0)continue;const q=Bt.buffer,st=Bt.type,at=Bt.bytesPerElement,Pt=st===s.INT||st===s.UNSIGNED_INT||tt.gpuType===ya;if(tt.isInterleavedBufferAttribute){const ot=tt.data,At=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,ne=tt.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Ut=0;Ut<X.locationSize;Ut++)g(X.location+Ut,ot.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ut=0;Ut<X.locationSize;Ut++)m(X.location+Ut);s.bindBuffer(s.ARRAY_BUFFER,q);for(let Ut=0;Ut<X.locationSize;Ut++)T(X.location+Ut,Rt/X.locationSize,st,it,At*at,(ne+Rt/X.locationSize*Ut)*at,Pt)}else{if(tt.isInstancedBufferAttribute){for(let ot=0;ot<X.locationSize;ot++)g(X.location+ot,tt.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ot=0;ot<X.locationSize;ot++)m(X.location+ot);s.bindBuffer(s.ARRAY_BUFFER,q);for(let ot=0;ot<X.locationSize;ot++)T(X.location+ot,Rt/X.locationSize,st,it,Rt*at,Rt/X.locationSize*ot*at,Pt)}}else if(H!==void 0){const it=H[nt];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(X.location,it);break;case 3:s.vertexAttrib3fv(X.location,it);break;case 4:s.vertexAttrib4fv(X.location,it);break;default:s.vertexAttrib1fv(X.location,it)}}}}v()}function E(){I();for(const A in i){const F=i[A];for(const B in F){const P=F[B];for(const k in P){const Y=P[k];for(const H in Y)h(Y[H].object),delete Y[H];delete P[k]}}delete i[A]}}function C(A){if(i[A.id]===void 0)return;const F=i[A.id];for(const B in F){const P=F[B];for(const k in P){const Y=P[k];for(const H in Y)h(Y[H].object),delete Y[H];delete P[k]}}delete i[A.id]}function _(A){for(const F in i){const B=i[F];for(const P in B){const k=B[P];if(k[A.id]===void 0)continue;const Y=k[A.id];for(const H in Y)h(Y[H].object),delete Y[H];delete k[A.id]}}}function b(A){for(const F in i){const B=i[F],P=A.isInstancedMesh===!0?A.id:0,k=B[P];if(k!==void 0){for(const Y in k){const H=k[Y];for(const nt in H)h(H[nt].object),delete H[nt];delete k[Y]}delete B[P],Object.keys(B).length===0&&delete i[F]}}}function I(){w(),o=!0,r!==n&&(r=n,c(r.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:C,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function B0(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function k0(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(_){return!(_!==Ai&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const b=_===Pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ai&&_!==Ti&&!b&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),C=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:M,maxSamples:E,samples:C}}function z0(s){const t=this;let e=null,i=0,n=!1,r=!1;const o=new wi,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{const v=r?0:i,T=v*4;let M=g.clippingState||null;l.value=M,M=h(p,u,T,f);for(let E=0;E!==T;++E)M[E]=e[E];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=l.value,p!==!0||m===null){const g=f+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,M=f;T!==x;++T,M+=4)o.copy(d[T]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}class ka extends Ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new sh(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ge(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:Zn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ii,blending:Vn});r.uniforms.tEquirect.value=e;const o=new D(n,r),a=e.minFilter;return e.minFilter===rn&&(e.minFilter=fe),new fa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}}const Vl=256,G0=3,H0=20,bh=256,wh=16,V0=3,W0=new O,X0=new Vt;class Lr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fa(1,10,null),this._boxMesh=new D(new ge(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){const{size:o=256,position:a=W0}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(X0));const m=new fa(i,n,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vl,Zc(t))}_fromTexture(t,e){t.mapping===Yn||t.mapping===ws?this._setSize(t.image.length===0?Vl:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Wl(t,!1,!1),i=Math.log2(t)-G0;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Wl(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Yn||t.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yl()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xl()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Y0(),this._integrationMaterial=q0());const e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wh);for(let o=0;o<=i;o++){const a=Lr.lodToRoughness(o,i);if(o>i-V0)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(bh*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$0());const i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}}function Wl(s,t,e){return new ka(s,{minFilter:rn,generateMipmaps:t,type:Pi,colorSpace:Ar,depthBuffer:e})}function ks(s,t,e){return new hn({name:s,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:ii,blending:Vn,depthTest:!1,depthWrite:!1})}function Y0(){return ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function q0(){return ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $0(){return ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Xl(){return ks("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Yl(){return ks("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function K0(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===Wr||f===Xr)if(t.has(u)){const p=t.get(u).texture;return a(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const x=new ka(p.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,p=f===Wr||f===Xr,x=f===Yn||f===ws;if(p||x){let m=e.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Lr(s)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{const v=u.image;return p&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Lr(s)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===Wr?u.mapping=Yn:f===Xr&&(u.mapping=ws),u}function l(u){let f=0;const p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){const f=u.target;f.removeEventListener("dispose",c);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function Z0(s){const t={};function e(i){if(t[i]!==void 0)return t[i];const n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&br("WebGLRenderer: "+i+" extension not supported."),n}}}function J0(s,t,e,i){const n={},r=new WeakMap,o=new FinalizationRegistry(p=>delete n[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete n[p.id],o.unregister(p);const x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",a),n[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){const x=p.attributes;for(const m in x)t.update(x[m],s.ARRAY_BUFFER)}function d(p){const x=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const v=x!==null?x.array.length:m.array.length/3-1,T=m.count>=65535?ih:eh,M=new T(Math.ceil(v/3)*6,1),E=M.array;if(x!==null){const _=x.array;g=x.version;for(let b=0,I=0;b<v;b+=3){const w=_[b+0],A=_[b+1],F=_[b+2];E[I++]=w,E[I++]=A,E[I++]=A,E[I++]=F,E[I++]=F,E[I++]=w}}else{g=m.version;for(let _=0,b=0;_<v;_+=3){const I=_+0,w=_+1,A=_+2;E[b++]=I,E[b++]=w,E[b++]=w,E[b++]=A,E[b++]=A,E[b++]=I}}M.version=g;const C=r.get(p);C&&t.remove(C),r.set(p,M)}function u(p){const x=r.get(p);if(x){const m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(const p in n){const x=n[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Q0(s,t,e){let i;function n(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){s.drawElements(i,u,r,d*o),e.update(u,i,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(i,u,r,d*o,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];e.update(x,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function j0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:he("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function tm(s,t,e){const i=new WeakMap,n=new Ce;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(a);if(u===void 0||u.count!==d){let I=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let T=0;f===!0&&(T=1),p===!0&&(T=2),x===!0&&(T=3);let M=a.attributes.position.count*T,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const C=new Float32Array(M*E*4*d),_=new jc(C,M,E,d);_.type=Ti,_.needsUpdate=!0;const b=T*4;for(let w=0;w<d;w++){const A=m[w],F=g[w],B=v[w],P=M*E*4*w;for(let k=0;k<A.count;k++){const Y=k*b;f===!0&&(n.fromBufferAttribute(A,k),C[P+Y+0]=n.x,C[P+Y+1]=n.y,C[P+Y+2]=n.z,C[P+Y+3]=0),p===!0&&(n.fromBufferAttribute(F,k),C[P+Y+4]=n.x,C[P+Y+5]=n.y,C[P+Y+6]=n.z,C[P+Y+7]=0),x===!0&&(n.fromBufferAttribute(B,k),C[P+Y+8]=n.x,C[P+Y+9]=n.y,C[P+Y+10]=n.z,C[P+Y+11]=B.itemSize===4?n.w:1)}}u={count:d,texture:_,size:new pt(M,E)},i.set(a,u),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function em(s,t,e,i,n){let r=new WeakMap;function o(c){const h=n.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const im={[Dc]:"LINEAR_TONE_MAPPING",[Ic]:"REINHARD_TONE_MAPPING",[Fc]:"CINEON_TONE_MAPPING",[Ma]:"ACES_FILMIC_TONE_MAPPING",[Uc]:"AGX_TONE_MAPPING",[Oc]:"NEUTRAL_TONE_MAPPING",[Nc]:"CUSTOM_TONE_MAPPING"};function nm(s,t,e,i,n,r){const o=new Ci(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new ni;h.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ve([0,2,0,0,2,0],2));const d=new Yu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new D(h,d),f=new Mh(-1,1,1,-1,0,1);let p=null,x=null,m=!1,g,v=null,T=[],M=!1;this.setSize=function(E,C){o.setSize(E,C),a!==null&&a.setSize(E,C),l!==null&&l.setSize(E,C);for(let _=0;_<T.length;_++){const b=T[_];b.setSize&&b.setSize(E,C)}},this.setEffects=function(E){T=E,M=T.length>0&&T[0].isRenderPass===!0;const C=o.width,_=o.height;T.length>0&&a===null&&(a=new Ci(C,_,{type:Pi,depthBuffer:!1,stencilBuffer:!1}),l=new Ci(C,_,{type:Pi,depthBuffer:!1,stencilBuffer:!1}));const b=n===!0&&T.some(I=>I.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new $n(C,_),r===!0&&(c.format=on,c.type=qn)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let I=0;I<T.length;I++){const w=T[I];w.setSize&&w.setSize(C,_),b&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(E,C){if(m||E.toneMapping===Yi&&T.length===0)return!1;if(v=C,C!==null){const _=C.width,b=C.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return M===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=Yi,!0},this.hasRenderPass=function(){return M},this.end=function(E,C){E.toneMapping=g,m=!0;let _=o,b=a;for(let I=0;I<T.length;I++){const w=T[I];w.enabled!==!1&&(w.render(E,b,_,C),w.needsSwap!==!1&&(_=b,b=b===a?l:a))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,d.defines={},le.getTransfer(p)===me&&(d.defines.SRGB_TRANSFER="");const I=im[x];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(v),E.render(u,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const Eh=new Ze,Th=new $n(1,1),Ah=new rh(1),Ch=new jc,Rh=new Yd,Ph=new sh,ql=[],$l=[],Kl=new Float32Array(16),Zl=new Float32Array(9),Jl=new Float32Array(4);function es(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let r=ql[n];if(r===void 0&&(r=new Float32Array(n),ql[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Be(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ke(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Ur(s,t){let e=$l[t];e===void 0&&(e=new Int32Array(t),$l[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function sm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function rm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2fv(this.addr,t),ke(e,t)}}function om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;s.uniform3fv(this.addr,t),ke(e,t)}}function am(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4fv(this.addr,t),ke(e,t)}}function lm(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,i))return;Jl.set(i),s.uniformMatrix2fv(this.addr,!1,Jl),ke(e,i)}}function cm(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,i))return;Zl.set(i),s.uniformMatrix3fv(this.addr,!1,Zl),ke(e,i)}}function hm(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,i))return;Kl.set(i),s.uniformMatrix4fv(this.addr,!1,Kl),ke(e,i)}}function dm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function um(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2iv(this.addr,t),ke(e,t)}}function fm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;s.uniform3iv(this.addr,t),ke(e,t)}}function pm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4iv(this.addr,t),ke(e,t)}}function mm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function gm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2uiv(this.addr,t),ke(e,t)}}function _m(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;s.uniform3uiv(this.addr,t),ke(e,t)}}function xm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4uiv(this.addr,t),ke(e,t)}}function Or(s){return s.version===0&&(s.compareFunction=$c,s.needsUpdate=!0),s}function vm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Or(Th):r=Eh,e.setTexture2D(t||r,n)}function Mm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Rh,n)}function ym(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Or(Ah):r=Ph,e.setTextureCube(t||r,n)}function Sm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Ch,n)}function bm(s){switch(s){case 5126:return sm;case 35664:return rm;case 35665:return om;case 35666:return am;case 35674:return lm;case 35675:return cm;case 35676:return hm;case 5124:case 35670:return dm;case 35667:case 35671:return um;case 35668:case 35672:return fm;case 35669:case 35673:return pm;case 5125:return mm;case 36294:return gm;case 36295:return _m;case 36296:return xm;case 35678:case 36198:case 36298:case 36306:case 35682:return vm;case 35679:case 36299:case 36307:return Mm;case 35680:case 36300:case 36308:case 36293:return ym;case 36289:case 36303:case 36311:case 36292:return Sm}}function wm(s,t){s.uniform1fv(this.addr,t)}function Em(s,t){const e=es(t,this.size,2);s.uniform2fv(this.addr,e)}function Tm(s,t){const e=es(t,this.size,3);s.uniform3fv(this.addr,e)}function Am(s,t){const e=es(t,this.size,4);s.uniform4fv(this.addr,e)}function Cm(s,t){const e=es(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Rm(s,t){const e=es(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Pm(s,t){const e=es(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Lm(s,t){s.uniform1iv(this.addr,t)}function Dm(s,t){s.uniform2iv(this.addr,t)}function Im(s,t){s.uniform3iv(this.addr,t)}function Fm(s,t){s.uniform4iv(this.addr,t)}function Nm(s,t){s.uniform1uiv(this.addr,t)}function Um(s,t){s.uniform2uiv(this.addr,t)}function Om(s,t){s.uniform3uiv(this.addr,t)}function Bm(s,t){s.uniform4uiv(this.addr,t)}function km(s,t,e){const i=this.cache,n=t.length,r=Ur(e,n);Be(i,r)||(s.uniform1iv(this.addr,r),ke(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Or(Th):o=Eh;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,r[a])}function zm(s,t,e){const i=this.cache,n=t.length,r=Ur(e,n);Be(i,r)||(s.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Rh,r[o])}function Gm(s,t,e){const i=this.cache,n=t.length,r=Ur(e,n);Be(i,r)||(s.uniform1iv(this.addr,r),ke(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Or(Ah):o=Ph;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,r[a])}function Hm(s,t,e){const i=this.cache,n=t.length,r=Ur(e,n);Be(i,r)||(s.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Ch,r[o])}function Vm(s){switch(s){case 5126:return wm;case 35664:return Em;case 35665:return Tm;case 35666:return Am;case 35674:return Cm;case 35675:return Rm;case 35676:return Pm;case 5124:case 35670:return Lm;case 35667:case 35671:return Dm;case 35668:case 35672:return Im;case 35669:case 35673:return Fm;case 5125:return Nm;case 36294:return Um;case 36295:return Om;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return km;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Hm}}class Wm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=bm(e.type)}}class Xm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vm(e.type)}}class Ym{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let r=0,o=n.length;r!==o;++r){const a=n[r];a.setValue(t,e[a.id],i)}}}const vo=/(\w+)(\])?(\[|\.)?/g;function Ql(s,t){s.seq.push(t),s.map[t.id]=t}function qm(s,t,e){const i=s.name,n=i.length;for(vo.lastIndex=0;;){const r=vo.exec(i),o=vo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Ql(e,c===void 0?new Wm(a,s,t):new Xm(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new Ym(a),Ql(e,d)),e=d}}}class wr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);qm(a,l,this)}const n=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){const r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,r=t.length;n!==r;++n){const o=t[n];o.id in e&&i.push(o)}return i}}function jl(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const $m=37297;let Km=0;function Zm(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const tc=new Kt;function Jm(s){le._getMatrix(tc,le.workingColorSpace,s);const t=`mat3( ${tc.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(s)){case Cr:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ec(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Zm(s.getShaderSource(t),a)}else return r}function Qm(s,t){const e=Jm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const jm={[Dc]:"Linear",[Ic]:"Reinhard",[Fc]:"Cineon",[Ma]:"ACESFilmic",[Uc]:"AgX",[Oc]:"Neutral",[Nc]:"Custom"};function tg(s,t){const e=jm[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const fr=new O;function eg(){le.getLuminanceCoefficients(fr);const s=fr.x.toFixed(4),t=fr.y.toFixed(4),e=fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ig(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)}function ng(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function sg(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(t,n),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function fs(s){return s!==""}function ic(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ma(s){return s.replace(rg,og)}function og(s,t){const e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ma(e)}const ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sc(s){return s.replace(ag,lg)}function lg(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function rc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const cg={[xr]:"SHADOWMAP_TYPE_PCF",[ds]:"SHADOWMAP_TYPE_VSM"};function hg(s){return cg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const dg={[ws]:"ENVMAP_MODE_REFRACTION"};function ug(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":dg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const fg={[Lc]:"ENVMAP_BLENDING_MULTIPLY",[hd]:"ENVMAP_BLENDING_MIX",[dd]:"ENVMAP_BLENDING_ADD"};function pg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":fg[s.combine]||"ENVMAP_BLENDING_NONE"}function mg(s,t,e,i){const n=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=hg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ug(e),d=pg(e),u=ig(e),f=ng(r),p=n.createProgram();let x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(fs).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(fs).join(`
`),m.length>0&&(m+=`
`)):(x=[rc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),m=[rc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?te.tonemapping_pars_fragment:"",e.toneMapping!==Yi?tg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Qm("linearToOutputTexel",e.outputColorSpace),eg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fs).join(`
`)),o=ma(o),o=ic(o,e),o=nc(o,e),a=ma(a),a=ic(a,e),a=nc(a,e),o=sc(o),a=sc(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=g+x+o,T=g+m+a,M=jl(n,n.VERTEX_SHADER,v),E=jl(n,n.FRAGMENT_SHADER,T);n.attachShader(p,M),n.attachShader(p,E),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function C(w){if(s.debug.checkShaderErrors){const A=n.getProgramInfoLog(p)||"",F=n.getShaderInfoLog(M)||"",B=n.getShaderInfoLog(E)||"",P=A.trim(),k=F.trim(),Y=B.trim();let H=!0,nt=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,M,E);else{const X=ec(n,M,"vertex"),tt=ec(n,E,"fragment");he("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+X+`
`+tt)}else P!==""?Xt("WebGLProgram: Program Info Log:",P):(k===""||Y==="")&&(nt=!1);nt&&(w.diagnostics={runnable:H,programLog:P,vertexShader:{log:k,prefix:x},fragmentShader:{log:Y,prefix:m}})}n.deleteShader(M),n.deleteShader(E),_=new wr(n,p),b=sg(n,p)}let _;this.getUniforms=function(){return _===void 0&&C(this),_};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=n.getProgramParameter(p,$m)),I},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Km++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}let gg=0;class _g{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new xg(t),e.set(t,i)),i}}class xg{constructor(t){this.id=gg++,this.code=t,this.usedTimes=0}}function vg(s){return s===Mn||s===Er||s===Tr}function Mg(s,t,e,i,n,r){const o=new La,a=new _g,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,I,w,A,F){const B=w.fog,P=A.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=t.get(_.envMap||k,Y),nt=u[_.type];let X=i.precision;_.precision!==null&&(X=i.getMaxPrecision(_.precision),X!==_.precision&&Xt("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));const tt=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,it=tt!==void 0?tt.length:0;let Rt=0;P.morphAttributes.position!==void 0&&(Rt=1),P.morphAttributes.normal!==void 0&&(Rt=2),P.morphAttributes.color!==void 0&&(Rt=3);let Bt,q,st,at;if(nt){const Et=Ei[nt];Bt=Et.vertexShader,q=Et.fragmentShader}else{Bt=_.vertexShader,q=_.fragmentShader;const Et=a.getVertexShaderStage(_),pe=a.getFragmentShaderStage(_);a.update(_,Et,pe),st=Et.id,at=pe.id}const Pt=s.getRenderTarget(),ot=s.state.buffers.depth.getReversed(),At=A.isInstancedMesh===!0,ne=A.isBatchedMesh===!0,Ut=!!_.map,Wt=!!_.matcap,$t=!!H,Q=$t&&H.isPMREMTexture===!0,ft=!!_.aoMap,ht=!!_.lightMap,Lt=!!_.bumpMap&&_.wireframe===!1,wt=!!_.normalMap,Jt=!!_.displacementMap,kt=!!_.emissiveMap,se=!!_.metalnessMap,re=!!_.roughnessMap,de=_.anisotropy>0,U=_.clearcoat>0,Fe=_.diffuseRoughness>0,ee=_.dispersion>0,ye=_.retroreflectivity>0,yt=_.iridescence>0,Pe=_.sheen>0,Ht=_.transmission>0,Yt=de&&!!_.anisotropyMap,R=U&&!!_.clearcoatMap,y=U&&!!_.clearcoatNormalMap,G=U&&!!_.clearcoatRoughnessMap,lt=Fe&&!!_.diffuseRoughnessMap,et=yt&&!!_.iridescenceMap,mt=yt&&!!_.iridescenceThicknessMap,St=Pe&&!!_.sheenColorMap,K=Pe&&!!_.sheenRoughnessMap,J=!!_.specularMap,xt=!!_.specularColorMap,L=!!_.specularIntensityMap,j=Ht&&!!_.transmissionMap,$=Ht&&!!_.thicknessMap,vt=!!_.gradientMap,dt=!!_.alphaMap,gt=_.alphaTest>0,zt=!!_.alphaHash,jt=!!_.extensions;let ct=Yi;_.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(ct=s.toneMapping);const Gt=Q?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Qt={shaderID:nt,shaderType:_.type,shaderName:_.name,vertexShader:Bt,fragmentShader:q,defines:_.defines,customVertexShaderID:st,customFragmentShaderID:at,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:ne,batchingColor:ne&&A._colorsTexture!==null,instancing:At,instancingColor:At&&A.instanceColor!==null,instancingMorph:At&&A.morphTexture!==null,outputColorSpace:Pt===null?s.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ut,matcap:Wt,envMap:$t,envMapMode:$t&&H.mapping,envMapPMREM:Q,envMapMaxLod:Q?Gt.length-1:null,envMapSize:Q?Gt[0].width:null,aoMap:ft,lightMap:ht,bumpMap:Lt,normalMap:wt,displacementMap:Jt,emissiveMap:kt,normalMapObjectSpace:wt&&_.normalMapType===pd,normalMapTangentSpace:wt&&_.normalMapType===ca,packedNormalMap:wt&&_.normalMapType===ca&&vg(_.normalMap.format),metalnessMap:se,roughnessMap:re,anisotropy:de,anisotropyMap:Yt,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:Fe,diffuseRoughnessMap:lt,dispersion:ee,retroreflection:ye,iridescence:yt,iridescenceMap:et,iridescenceThicknessMap:mt,sheen:Pe,sheenColorMap:St,sheenRoughnessMap:K,specularMap:J,specularColorMap:xt,specularIntensityMap:L,transmission:Ht,transmissionMap:j,thicknessMap:$,gradientMap:vt,opaque:_.transparent===!1&&_.blending===ps&&_.alphaToCoverage===!1,alphaMap:dt,alphaTest:gt,alphaHash:zt,combine:_.combine,mapUv:Ut&&f(_.map.channel),aoMapUv:ft&&f(_.aoMap.channel),lightMapUv:ht&&f(_.lightMap.channel),bumpMapUv:Lt&&f(_.bumpMap.channel),normalMapUv:wt&&f(_.normalMap.channel),displacementMapUv:Jt&&f(_.displacementMap.channel),emissiveMapUv:kt&&f(_.emissiveMap.channel),metalnessMapUv:se&&f(_.metalnessMap.channel),roughnessMapUv:re&&f(_.roughnessMap.channel),anisotropyMapUv:Yt&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:St&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(_.sheenRoughnessMap.channel),specularMapUv:J&&f(_.specularMap.channel),specularColorMapUv:xt&&f(_.specularColorMap.channel),specularIntensityMapUv:L&&f(_.specularIntensityMap.channel),transmissionMapUv:j&&f(_.transmissionMap.channel),thicknessMapUv:$&&f(_.thicknessMap.channel),alphaMapUv:dt&&f(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(wt||de),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!P.attributes.uv&&(Ut||dt),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&wt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ot,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:Rt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:ct,decodeVideoTexture:Ut&&_.map.isVideoTexture===!0&&le.getTransfer(_.map.colorSpace)===me,decodeVideoTextureEmissive:kt&&_.emissiveMap.isVideoTexture===!0&&le.getTransfer(_.emissiveMap.colorSpace)===me,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===xe,flipSided:_.side===ii,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:jt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&_.extensions.multiDraw===!0||ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function x(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const I in _.defines)b.push(I),b.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(m(b,_),g(b,_),b.push(s.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){const b=u[_.type];let I;if(b){const w=Ei[b];I=gh.clone(w.uniforms)}else I=_.uniforms;return I}function T(_,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new mg(s,b,_,n),c.push(I),h.set(b,I)),I}function M(_){if(--_.usedTimes===0){const b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function C(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:T,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:C}}function yg(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Sg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function oc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ac(){const s=[];let t=0;const e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,x,m,g){let v=s[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},s[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=p,v.materialVariant=o(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=g),t++,v}function l(u,f,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);const T=a(u,f,p,x,m,g);p.transmission>0?i.push(T):p.transparent===!0?n.push(T):e.push(T)}function c(u,f,p,x,m,g){const v=a(u,f,p,x,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?n.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||Sg),i.length>1&&i.sort(f||oc),n.length>1&&n.sort(f||oc)}function d(){for(let u=t,f=s.length;u<f;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:d,sort:h}}function bg(){let s=new WeakMap;function t(i,n){const r=s.get(i);let o;return r===void 0?(o=new ac,s.set(i,[o])):n>=r.length?(o=new ac,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function wg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Vt};break;case"SpotLight":e={position:new O,direction:new O,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new O,halfWidth:new O,halfHeight:new O};break}return s[t.id]=e,e}}}function Eg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Tg=0;function Ag(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Cg(s){const t=new wg,e=Eg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);const n=new O,r=new Ee,o=new Ee;function a(c){let h=0,d=0,u=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,v=0,T=0,M=0,E=0,C=0,_=0,b=0,I=0,w=0;c.sort(Ag);for(let F=0,B=c.length;F<B;F++){const P=c[F],k=P.color,Y=P.intensity,H=P.distance;let nt=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Mn?nt=P.shadow.map.texture:nt=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=k.r*Y,d+=k.g*Y,u+=k.b*Y;else if(P.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(P.sh.coefficients[X],Y);w++}else if(P.isSunLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const tt=P.shadow,it=e.get(P);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),i.sunShadow[p]=it,i.sunShadowMap[p]=nt;const Rt=tt.getViewportCount();for(let Bt=0;Bt<Rt;Bt++)i.sunShadowMatrix[x+Bt]=tt.getMatrix(Bt),i.sunShadowCascade[x+Bt]=tt._cascadeData[Bt];x+=Rt,p++}i.sun[f]=X,f++}else if(P.isDirectionalLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const tt=P.shadow,it=e.get(P);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize=tt.mapSize,i.directionalShadow[m]=it,i.directionalShadowMap[m]=nt,i.directionalShadowMatrix[m]=P.shadow.matrix,E++}i.directional[m]=X,m++}else if(P.isSpotLight){const X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(k).multiplyScalar(Y),X.distance=H,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[v]=X;const tt=P.shadow;if(P.map&&(i.spotLightMap[b]=P.map,b++,tt.updateMatrices(P),P.castShadow&&I++),i.spotLightMatrix[v]=tt.matrix,P.castShadow){const it=e.get(P);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize=tt.mapSize,i.spotShadow[v]=it,i.spotShadowMap[v]=nt,_++}v++}else if(P.isRectAreaLight){const X=t.get(P);X.color.copy(k).multiplyScalar(Y),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[T]=X,T++}else if(P.isPointLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const tt=P.shadow,it=e.get(P);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize=tt.mapSize,it.shadowCameraNear=tt.camera.near,it.shadowCameraFar=tt.camera.far,i.pointShadow[g]=it,i.pointShadowMap[g]=nt,i.pointShadowMatrix[g]=P.shadow.matrix,C++}i.point[g]=X,g++}else if(P.isHemisphereLight){const X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(Y),X.groundColor.copy(P.groundColor).multiplyScalar(Y),i.hemi[M]=X,M++}}T>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const A=i.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==T||A.hemiLength!==M||A.numSunShadows!==p||A.numDirectionalShadows!==E||A.numPointShadows!==C||A.numSpotShadows!==_||A.numSpotMaps!==b||A.numLightProbes!==w)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=T,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-I,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=w,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=T,A.hemiLength=M,A.numSunShadows=p,A.numDirectionalShadows=E,A.numPointShadows=C,A.numSpotShadows=_,A.numSpotMaps=b,A.numLightProbes=w,i.version=Tg++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,m=0;const g=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){const M=c[v];if(M.isSunLight){const E=i.sun[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),d++}else if(M.isDirectionalLight){const E=i.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(g),u++}else if(M.isSpotLight){const E=i.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const E=i.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){const E=i.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const E=i.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function lc(s){const t=new Cg(s),e=[],i=[],n=[];function r(d){h.camera=d,e.length=0,i.length=0,n.length=0}function o(d){d.isLightProbeGrid?n.push(d):e.push(d)}function a(d){i.push(d)}function l(){t.setup(e),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Rg(s){let t=new WeakMap;function e(n,r=0){const o=t.get(n);let a;return o===void 0?(a=new lc(s),t.set(n,[a])):r>=o.length?(a=new lc(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const Pg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Dg=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Ig=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],cc=new Ee,as=new O,Mo=new O;function Fg(s,t,e){let i=new Rs;const n=new pt,r=new pt,o=new Ce,a=new $u,l=new Ku,c={},h=e.maxTextureSize,d={[an]:ii,[ii]:an,[xe]:xe},u=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Pg,fragmentShader:Lg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new ni;p.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new D(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xr;let g=this.type;this.render=function(C,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===Xh&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xr);const I=s.getRenderTarget(),w=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Vn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const B=g!==this.type;B&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=C.length;P<k;P++){const Y=C[P],H=Y.shadow;if(H===void 0){Xt("WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);const nt=H.getFrameExtents();n.multiply(nt),r.copy(H.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/nt.x),n.x=r.x*nt.x,H.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/nt.y),n.y=r.y*nt.y,H.mapSize.y=r.y));const X=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||B===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ds){if(Y.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Ci(n.x,n.y,{format:Mn,type:Pi,minFilter:fe,magFilter:fe,generateMipmaps:!1}),H.map.texture.name=Y.name+".shadowMap",H.map.depthTexture=new $n(n.x,n.y,Ti),H.map.depthTexture.name=Y.name+".shadowMapDepth",H.map.depthTexture.format=ln,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=We,H.map.depthTexture.magFilter=We}else Y.isPointLight?(H.map=new ka(n.x),H.map.depthTexture=new rh(n.x,Ri)):(H.map=new Ci(n.x,n.y),H.map.depthTexture=new $n(n.x,n.y,Ri)),H.map.depthTexture.name=Y.name+".shadowMap",H.map.depthTexture.format=ln,this.type===xr?(H.map.depthTexture.compareFunction=X?qc:Yc,H.map.depthTexture.minFilter=fe,H.map.depthTexture.magFilter=fe):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=We,H.map.depthTexture.magFilter=We);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==n.x||H.map.height!==n.y)&&H.map.setSize(n.x,n.y);const tt=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Y.isPointLight!==!0&&H.updateMatrices(Y,b);const it=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let Rt=0;Rt<tt;Rt++){const Bt=H.getCamera(Rt);if(Y.isPointLight){const q=H.camera,st=H.matrix,at=Y.distance||q.far;at!==q.far&&(q.far=at,q.updateProjectionMatrix()),as.setFromMatrixPosition(Y.matrixWorld),q.position.copy(as),Mo.copy(q.position),Mo.add(Dg[Rt]),q.up.copy(Ig[Rt]),q.lookAt(Mo),q.updateMatrixWorld(),st.makeTranslation(-as.x,-as.y,-as.z),cc.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),H._frustum.setFromProjectionMatrix(cc,q.coordinateSystem,q.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,Rt),s.clear();else{Rt===0&&(s.setRenderTarget(H.map),s.clear());const q=H.getViewport(Rt);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),F.viewport(o)}i=H.getFrustum(Rt),M(_,b,Bt,Y,it,this.type)}H.isPointLightShadow!==!0&&this.type===ds&&v(H,b),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(I,w,A)};function v(C,_){const b=t.update(x);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null?C.mapPass=new Ci(n.x,n.y,{format:Mn,type:Pi}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),u.uniforms.shadow_pass.value=C.map.depthTexture,u.uniforms.resolution.value.set(C.map.width,C.map.height),u.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(_,null,b,u,x,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(_,null,b,f,x,null)}function T(C,_,b,I){let w=null;const A=b.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(A!==void 0)w=A;else if(w=b.isPointLight===!0?l:a,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const F=w.uuid,B=_.uuid;let P=c[F];P===void 0&&(P={},c[F]=P);let k=P[B];k===void 0&&(k=w.clone(),P[B]=k,_.addEventListener("dispose",E)),w=k}if(w.visible=_.visible,w.wireframe=_.wireframe,I===ds?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:d[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const F=s.properties.get(w);F.light=b}return w}function M(C,_,b,I,w,A){if(C.visible===!1)return;if(C.layers.test(w)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&A===ds)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,C.matrixWorld);const P=t.update(C),k=C.material;if(Array.isArray(k)){const Y=P.groups;for(let H=0,nt=Y.length;H<nt;H++){const X=Y[H],tt=k[X.materialIndex];if(tt&&tt.visible){const it=T(C,tt,I,A);C.onBeforeShadow(s,C,_,b,P,it,X),s.renderBufferDirect(b,null,P,it,C,X),C.onAfterShadow(s,C,_,b,P,it,X)}}}else if(k.visible){const Y=T(C,k,I,A);C.onBeforeShadow(s,C,_,b,P,Y,null),s.renderBufferDirect(b,null,P,Y,C,null),C.onAfterShadow(s,C,_,b,P,Y,null)}}const B=C.children;for(let P=0,k=B.length;P<k;P++)M(B[P],_,b,I,w,A)}function E(C){C.target.removeEventListener("dispose",E);for(const b in c){const I=c[b],w=C.target.uuid;w in I&&(I[w].dispose(),delete I[w])}}}function Ng(s,t){function e(){let L=!1;const j=new Ce;let $=null;const vt=new Ce(0,0,0,0);return{setMask:function(dt){$!==dt&&!L&&(s.colorMask(dt,dt,dt,dt),$=dt)},setLocked:function(dt){L=dt},setClear:function(dt,gt,zt,jt,ct){ct===!0&&(dt*=jt,gt*=jt,zt*=jt),j.set(dt,gt,zt,jt),vt.equals(j)===!1&&(s.clearColor(dt,gt,zt,jt),vt.copy(j))},reset:function(){L=!1,$=null,vt.set(-1,0,0,0)}}}function i(){let L=!1,j=!1,$=null,vt=null,dt=null;return{setReversed:function(gt){if(j!==gt){const zt=t.get("EXT_clip_control");gt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),j=gt;const jt=dt;dt=null,this.setClear(jt)}},getReversed:function(){return j},setTest:function(gt){gt?ot(s.DEPTH_TEST):At(s.DEPTH_TEST)},setMask:function(gt){$!==gt&&!L&&(s.depthMask(gt),$=gt)},setFunc:function(gt){if(j&&(gt=Ed[gt]),vt!==gt){switch(gt){case Eo:s.depthFunc(s.NEVER);break;case To:s.depthFunc(s.ALWAYS);break;case Ao:s.depthFunc(s.LESS);break;case bs:s.depthFunc(s.LEQUAL);break;case Co:s.depthFunc(s.EQUAL);break;case Ro:s.depthFunc(s.GEQUAL);break;case Po:s.depthFunc(s.GREATER);break;case Lo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}vt=gt}},setLocked:function(gt){L=gt},setClear:function(gt){dt!==gt&&(dt=gt,j&&(gt=1-gt),s.clearDepth(gt))},reset:function(){L=!1,$=null,vt=null,dt=null,j=!1}}}function n(){let L=!1,j=null,$=null,vt=null,dt=null,gt=null,zt=null,jt=null,ct=null;return{setTest:function(Gt){L||(Gt?ot(s.STENCIL_TEST):At(s.STENCIL_TEST))},setMask:function(Gt){j!==Gt&&!L&&(s.stencilMask(Gt),j=Gt)},setFunc:function(Gt,Qt,Et){($!==Gt||vt!==Qt||dt!==Et)&&(s.stencilFunc(Gt,Qt,Et),$=Gt,vt=Qt,dt=Et)},setOp:function(Gt,Qt,Et){(gt!==Gt||zt!==Qt||jt!==Et)&&(s.stencilOp(Gt,Qt,Et),gt=Gt,zt=Qt,jt=Et)},setLocked:function(Gt){L=Gt},setClear:function(Gt){ct!==Gt&&(s.clearStencil(Gt),ct=Gt)},reset:function(){L=!1,j=null,$=null,vt=null,dt=null,gt=null,zt=null,jt=null,ct=null}}}const r=new e,o=new i,a=new n;let l={};const c=new WeakMap;let h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,T=null,M=null,E=null,C=null,_=null,b=new Vt(0,0,0),I=0,w=!1,A=null,F=null,B=null,P=null,k=null;const Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,nt=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=nt>=1):X.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=nt>=2);let tt=null,it={};const Rt=s.getParameter(s.SCISSOR_BOX),Bt=s.getParameter(s.VIEWPORT),q=new Ce().fromArray(Rt),st=new Ce().fromArray(Bt);function at(L,j,$,vt){const dt=new Uint8Array(4),gt=s.createTexture();s.bindTexture(L,gt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let zt=0;zt<$;zt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,vt,0,s.RGBA,s.UNSIGNED_BYTE,dt):s.texImage2D(j+zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,dt);return gt}const Pt={};Pt[s.TEXTURE_2D]=at(s.TEXTURE_2D,s.TEXTURE_2D,1),Pt[s.TEXTURE_CUBE_MAP]=at(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[s.TEXTURE_2D_ARRAY]=at(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pt[s.TEXTURE_3D]=at(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(s.DEPTH_TEST),o.setFunc(bs),Lt(!1),wt(rl),ot(s.CULL_FACE),ft(Vn);function ot(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function At(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function ne(L,j){return u[L]!==j?(s.bindFramebuffer(L,j),u[L]=j,L===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=j),L===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=j),!0):!1}function Ut(L,j){let $=p,vt=!1;if(L){$=f.get(j),$===void 0&&($=[],f.set(j,$));const dt=L.textures;if($.length!==dt.length||$[0]!==s.COLOR_ATTACHMENT0){for(let gt=0,zt=dt.length;gt<zt;gt++)$[gt]=s.COLOR_ATTACHMENT0+gt;$.length=dt.length,vt=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,vt=!0);vt&&s.drawBuffers($)}function Wt(L){return x!==L?(s.useProgram(L),x=L,!0):!1}const $t={[kn]:s.FUNC_ADD,[qh]:s.FUNC_SUBTRACT,[$h]:s.FUNC_REVERSE_SUBTRACT};$t[Kh]=s.MIN,$t[Zh]=s.MAX;const Q={[Jh]:s.ZERO,[Qh]:s.ONE,[jh]:s.SRC_COLOR,[Rc]:s.SRC_ALPHA,[rd]:s.SRC_ALPHA_SATURATE,[nd]:s.DST_COLOR,[ed]:s.DST_ALPHA,[td]:s.ONE_MINUS_SRC_COLOR,[Pc]:s.ONE_MINUS_SRC_ALPHA,[sd]:s.ONE_MINUS_DST_COLOR,[id]:s.ONE_MINUS_DST_ALPHA,[od]:s.CONSTANT_COLOR,[ad]:s.ONE_MINUS_CONSTANT_COLOR,[ld]:s.CONSTANT_ALPHA,[cd]:s.ONE_MINUS_CONSTANT_ALPHA};function ft(L,j,$,vt,dt,gt,zt,jt,ct,Gt){if(L===Vn){m===!0&&(At(s.BLEND),m=!1);return}if(m===!1&&(ot(s.BLEND),m=!0),L!==Yh){if(L!==g||Gt!==w){if((v!==kn||E!==kn)&&(s.blendEquation(s.FUNC_ADD),v=kn,E=kn),Gt)switch(L){case ps:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ol:s.blendFunc(s.ONE,s.ONE);break;case al:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ll:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:he("WebGLState: Invalid blending: ",L);break}else switch(L){case ps:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ol:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case al:he("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ll:he("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:he("WebGLState: Invalid blending: ",L);break}T=null,M=null,C=null,_=null,b.set(0,0,0),I=0,g=L,w=Gt}return}dt=dt||j,gt=gt||$,zt=zt||vt,(j!==v||dt!==E)&&(s.blendEquationSeparate($t[j],$t[dt]),v=j,E=dt),($!==T||vt!==M||gt!==C||zt!==_)&&(s.blendFuncSeparate(Q[$],Q[vt],Q[gt],Q[zt]),T=$,M=vt,C=gt,_=zt),(jt.equals(b)===!1||ct!==I)&&(s.blendColor(jt.r,jt.g,jt.b,ct),b.copy(jt),I=ct),g=L,w=!1}function ht(L,j){L.side===xe?At(s.CULL_FACE):ot(s.CULL_FACE);let $=L.side===ii;j&&($=!$),Lt($),L.blending===ps&&L.transparent===!1?ft(Vn):ft(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);const vt=L.stencilWrite;a.setTest(vt),vt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),kt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ot(s.SAMPLE_ALPHA_TO_COVERAGE):At(s.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(L){A!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),A=L)}function wt(L){L!==Vh?(ot(s.CULL_FACE),L!==F&&(L===rl?s.cullFace(s.BACK):L===Wh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):At(s.CULL_FACE),F=L}function Jt(L){L!==B&&(H&&s.lineWidth(L),B=L)}function kt(L,j,$){L?(ot(s.POLYGON_OFFSET_FILL),(P!==j||k!==$)&&(P=j,k=$,o.getReversed()&&(j=-j,$=-$),s.polygonOffset(j,$))):At(s.POLYGON_OFFSET_FILL)}function se(L){L?ot(s.SCISSOR_TEST):At(s.SCISSOR_TEST)}function re(L){L===void 0&&(L=s.TEXTURE0+Y-1),tt!==L&&(s.activeTexture(L),tt=L)}function de(L,j,$){$===void 0&&(tt===null?$=s.TEXTURE0+Y-1:$=tt);let vt=it[$];vt===void 0&&(vt={type:void 0,texture:void 0},it[$]=vt),(vt.type!==L||vt.texture!==j)&&(tt!==$&&(s.activeTexture($),tt=$),s.bindTexture(L,j||Pt[L]),vt.type=L,vt.texture=j)}function U(){const L=it[tt];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Fe(){try{s.compressedTexImage2D(...arguments)}catch(L){he("WebGLState:",L)}}function ee(){try{s.compressedTexImage3D(...arguments)}catch(L){he("WebGLState:",L)}}function ye(){try{s.texSubImage2D(...arguments)}catch(L){he("WebGLState:",L)}}function yt(){try{s.texSubImage3D(...arguments)}catch(L){he("WebGLState:",L)}}function Pe(){try{s.compressedTexSubImage2D(...arguments)}catch(L){he("WebGLState:",L)}}function Ht(){try{s.compressedTexSubImage3D(...arguments)}catch(L){he("WebGLState:",L)}}function Yt(){try{s.texStorage2D(...arguments)}catch(L){he("WebGLState:",L)}}function R(){try{s.texStorage3D(...arguments)}catch(L){he("WebGLState:",L)}}function y(){try{s.texImage2D(...arguments)}catch(L){he("WebGLState:",L)}}function G(){try{s.texImage3D(...arguments)}catch(L){he("WebGLState:",L)}}function lt(L){return d[L]!==void 0?d[L]:s.getParameter(L)}function et(L,j){d[L]!==j&&(s.pixelStorei(L,j),d[L]=j)}function mt(L){q.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),q.copy(L))}function St(L){st.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),st.copy(L))}function K(L,j){let $=c.get(j);$===void 0&&($=new WeakMap,c.set(j,$));let vt=$.get(L);vt===void 0&&(vt=s.getUniformBlockIndex(j,L.name),s.uniformBlockBinding(j,vt,vt),$.set(L,vt))}function J(L,j,$){const dt=c.get(j).get(L);l[dt]!==$&&(s.bindBufferBase(s.UNIFORM_BUFFER,dt,$),l[dt]=$)}function xt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},tt=null,it={},u={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,T=null,M=null,E=null,C=null,_=null,b=new Vt(0,0,0),I=0,w=!1,A=null,F=null,B=null,P=null,k=null,q.set(0,0,s.canvas.width,s.canvas.height),st.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:At,bindFramebuffer:ne,drawBuffers:Ut,useProgram:Wt,setBlending:ft,setMaterial:ht,setFlipSided:Lt,setCullFace:wt,setLineWidth:Jt,setPolygonOffset:kt,setScissorTest:se,activeTexture:re,bindTexture:de,unbindTexture:U,compressedTexImage2D:Fe,compressedTexImage3D:ee,texImage2D:y,texImage3D:G,pixelStorei:et,getParameter:lt,updateUBOMapping:K,uniformBlockBinding:J,texStorage2D:Yt,texStorage3D:R,texSubImage2D:ye,texSubImage3D:yt,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Ht,scissor:mt,viewport:St,reset:xt}}function Ug(s,t,e,i,n,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,d=new Set;let u;const f=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,y){return m?new OffscreenCanvas(R,y):Rr("canvas")}function v(R,y,G){let lt=1;const et=Yt(R);if((et.width>G||et.height>G)&&(lt=G/Math.max(et.width,et.height)),lt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const mt=Math.floor(lt*et.width),St=Math.floor(lt*et.height);u===void 0&&(u=g(mt,St));const K=y?g(mt,St):u;return K.width=mt,K.height=St,K.getContext("2d").drawImage(R,0,0,mt,St),Xt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+mt+"x"+St+")."),K}else return"data"in R&&Xt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function T(R){return R.generateMipmaps}function M(R){s.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function C(R,y,G,lt,et,mt=!1){if(R!==null){if(s[R]!==void 0)return s[R];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let St;lt&&(St=t.get("EXT_texture_norm16"),St||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=y;if(y===s.RED&&(G===s.FLOAT&&(K=s.R32F),G===s.HALF_FLOAT&&(K=s.R16F),G===s.UNSIGNED_BYTE&&(K=s.R8),G===s.UNSIGNED_SHORT&&St&&(K=St.R16_EXT),G===s.SHORT&&St&&(K=St.R16_SNORM_EXT)),y===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.R8UI),G===s.UNSIGNED_SHORT&&(K=s.R16UI),G===s.UNSIGNED_INT&&(K=s.R32UI),G===s.BYTE&&(K=s.R8I),G===s.SHORT&&(K=s.R16I),G===s.INT&&(K=s.R32I)),y===s.RG&&(G===s.FLOAT&&(K=s.RG32F),G===s.HALF_FLOAT&&(K=s.RG16F),G===s.UNSIGNED_BYTE&&(K=s.RG8),G===s.UNSIGNED_SHORT&&St&&(K=St.RG16_EXT),G===s.SHORT&&St&&(K=St.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RG8UI),G===s.UNSIGNED_SHORT&&(K=s.RG16UI),G===s.UNSIGNED_INT&&(K=s.RG32UI),G===s.BYTE&&(K=s.RG8I),G===s.SHORT&&(K=s.RG16I),G===s.INT&&(K=s.RG32I)),y===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RGB8UI),G===s.UNSIGNED_SHORT&&(K=s.RGB16UI),G===s.UNSIGNED_INT&&(K=s.RGB32UI),G===s.BYTE&&(K=s.RGB8I),G===s.SHORT&&(K=s.RGB16I),G===s.INT&&(K=s.RGB32I)),y===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),G===s.UNSIGNED_INT&&(K=s.RGBA32UI),G===s.BYTE&&(K=s.RGBA8I),G===s.SHORT&&(K=s.RGBA16I),G===s.INT&&(K=s.RGBA32I)),y===s.RGB&&(G===s.UNSIGNED_SHORT&&St&&(K=St.RGB16_EXT),G===s.SHORT&&St&&(K=St.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),y===s.RGBA){const J=mt?Cr:le.getTransfer(et);G===s.FLOAT&&(K=s.RGBA32F),G===s.HALF_FLOAT&&(K=s.RGBA16F),G===s.UNSIGNED_BYTE&&(K=J===me?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&St&&(K=St.RGBA16_EXT),G===s.SHORT&&St&&(K=St.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(R,y){let G;return R?y===null||y===Ri||y===qn?G=s.DEPTH24_STENCIL8:y===Ti?G=s.DEPTH32F_STENCIL8:y===Ts&&(G=s.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ri||y===qn?G=s.DEPTH_COMPONENT24:y===Ti?G=s.DEPTH_COMPONENT32F:y===Ts&&(G=s.DEPTH_COMPONENT16),G}function b(R,y){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==We&&R.minFilter!==fe?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function I(R){const y=new WeakRef(R);i.get(R).__ref=y,p.add(y),x.register(R,y,y)}function w(R){const y=i.get(R).__ref;y!==void 0&&(p.delete(y),x.unregister(y))}function A(R){B(R.target)}function F(R){P(R.target)}function B(R){R.removeEventListener("dispose",A),w(R),Y(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function P(R){R.removeEventListener("dispose",F),w(R),nt(R)}function k(){for(const R of p){const y=R.deref();y!==void 0&&(y.isRenderTarget===!0?P(y):B(y))}p.clear(),d.clear()}function Y(R){const y=i.get(R);if(y.__webglInit===void 0)return;const G=R.source,lt=f.get(G);if(lt){const et=lt[y.__cacheKey];et.usedTimes--,et.usedTimes===0&&H(R),Object.keys(lt).length===0&&f.delete(G)}i.remove(R)}function H(R){const y=i.get(R);s.deleteTexture(y.__webglTexture);const G=R.source,lt=f.get(G);delete lt[y.__cacheKey],o.memory.textures--}function nt(R){const y=i.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();const G=R.depthTexture;if(G&&G.renderTarget===R&&B(G),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(y.__webglFramebuffer[et]))for(let mt=0;mt<y.__webglFramebuffer[et].length;mt++)s.deleteFramebuffer(y.__webglFramebuffer[et][mt]);else s.deleteFramebuffer(y.__webglFramebuffer[et]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[et])}else{if(Array.isArray(y.__webglFramebuffer))for(let et=0;et<y.__webglFramebuffer.length;et++)s.deleteFramebuffer(y.__webglFramebuffer[et]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let et=0;et<y.__webglColorRenderbuffer.length;et++)y.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[et]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const lt=R.textures;for(let et=0,mt=lt.length;et<mt;et++){const St=i.get(lt[et]);St.__webglTexture&&(s.deleteTexture(St.__webglTexture),o.memory.textures--),i.remove(lt[et])}i.remove(R)}let X=0;function tt(){X=0}function it(){return X}function Rt(R){X=R}function Bt(){const R=X;return R>=n.maxTextures&&Xt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,R}function q(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function st(R,y){const G=i.get(R);if(R.isVideoTexture&&Pe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){const lt=R.image;if(lt===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(G,R,y);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+y)}function at(R,y){const G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){ht(G,R,y);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+y)}function Pt(R,y){const G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){ht(G,R,y);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+y)}function ot(R,y){const G=i.get(R);if(R.version>0&&G.__version!==R.version){Lt(G,R,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+y)}const At={[Es]:s.REPEAT,[Wi]:s.CLAMP_TO_EDGE,[Do]:s.MIRRORED_REPEAT},ne={[We]:s.NEAREST,[ud]:s.NEAREST_MIPMAP_NEAREST,[Ws]:s.NEAREST_MIPMAP_LINEAR,[fe]:s.LINEAR,[Yr]:s.LINEAR_MIPMAP_NEAREST,[rn]:s.LINEAR_MIPMAP_LINEAR},Ut={[gd]:s.NEVER,[$c]:s.ALWAYS,[_d]:s.LESS,[Yc]:s.LEQUAL,[xd]:s.EQUAL,[qc]:s.GEQUAL,[vd]:s.GREATER,[Md]:s.NOTEQUAL};function Wt(R,y){if(y.type===Ti&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===fe||y.magFilter===Yr||y.magFilter===Ws||y.magFilter===rn||y.minFilter===fe||y.minFilter===Yr||y.minFilter===Ws||y.minFilter===rn)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,At[y.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,At[y.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,At[y.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,ne[y.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,ne[y.minFilter]),y.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Ut[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===We||y.minFilter!==Ws&&y.minFilter!==rn||y.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function $t(R,y){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",A),I(y));const lt=y.source;let et=f.get(lt);et===void 0&&(et={},f.set(lt,et));const mt=q(y);if(mt!==R.__cacheKey){et[mt]===void 0&&(et[mt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),et[mt].usedTimes++;const St=et[R.__cacheKey];St!==void 0&&(et[R.__cacheKey].usedTimes--,St.usedTimes===0&&H(y)),R.__cacheKey=mt,R.__webglTexture=et[mt].texture}return G}function Q(R,y,G){return Math.floor(Math.floor(R/G)/y)}function ft(R,y,G,lt){const mt=R.updateRanges;if(mt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,G,lt,y.data);else{mt.sort((L,j)=>L.start-j.start);let St=0;for(let L=1;L<mt.length;L++){const j=mt[St],$=mt[L],vt=j.start+j.count,dt=Q($.start,y.width,4),gt=Q(j.start,y.width,4);$.start<=vt+1&&dt===gt&&Q($.start+$.count-1,y.width,4)===dt?j.count=Math.max(j.count,$.start+$.count-j.start):(++St,mt[St]=$)}mt.length=St+1;const K=e.getParameter(s.UNPACK_ROW_LENGTH),J=e.getParameter(s.UNPACK_SKIP_PIXELS),xt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let L=0,j=mt.length;L<j;L++){const $=mt[L],vt=Math.floor($.start/4),dt=Math.ceil($.count/4),gt=vt%y.width,zt=Math.floor(vt/y.width),jt=dt,ct=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(s.UNPACK_SKIP_ROWS,zt),e.texSubImage2D(s.TEXTURE_2D,0,gt,zt,jt,ct,G,lt,y.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,J),e.pixelStorei(s.UNPACK_SKIP_ROWS,xt)}}function ht(R,y,G){let lt=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(lt=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(lt=s.TEXTURE_3D);const et=$t(R,y),mt=y.source;e.bindTexture(lt,R.__webglTexture,s.TEXTURE0+G);const St=i.get(mt);if(mt.version!==St.__version||et===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const ct=le.getPrimaries(le.workingColorSpace),Gt=y.colorSpace===sn?null:le.getPrimaries(y.colorSpace),Qt=y.colorSpace===sn||ct===Gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let J=v(y.image,!1,n.maxTextureSize);J=Ht(y,J);const xt=r.convert(y.format,y.colorSpace),L=r.convert(y.type);let j=C(y.internalFormat,xt,L,y.normalized,y.colorSpace,y.isVideoTexture);Wt(lt,y);let $;const vt=y.mipmaps,dt=y.isVideoTexture!==!0,gt=St.__version===void 0||et===!0,zt=mt.dataReady,jt=b(y,J);if(y.isDepthTexture)j=_(y.format===on,y.type),gt&&(dt?e.texStorage2D(s.TEXTURE_2D,1,j,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,j,J.width,J.height,0,xt,L,null));else if(y.isDataTexture)if(vt.length>0){dt&&gt&&e.texStorage2D(s.TEXTURE_2D,jt,j,vt[0].width,vt[0].height);for(let ct=0,Gt=vt.length;ct<Gt;ct++)$=vt[ct],dt?zt&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,$.width,$.height,xt,L,$.data):e.texImage2D(s.TEXTURE_2D,ct,j,$.width,$.height,0,xt,L,$.data);y.generateMipmaps=!1}else dt?(gt&&e.texStorage2D(s.TEXTURE_2D,jt,j,J.width,J.height),zt&&ft(y,J,xt,L)):e.texImage2D(s.TEXTURE_2D,0,j,J.width,J.height,0,xt,L,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){dt&&gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,jt,j,vt[0].width,vt[0].height,J.depth);for(let ct=0,Gt=vt.length;ct<Gt;ct++)if($=vt[ct],y.format!==Ai)if(xt!==null)if(dt){if(zt)if(y.layerUpdates.size>0){const Qt=Hl($.width,$.height,y.format,y.type);for(const Et of y.layerUpdates){const pe=$.data.subarray(Et*Qt/$.data.BYTES_PER_ELEMENT,(Et+1)*Qt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,Et,$.width,$.height,1,xt,pe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,$.width,$.height,J.depth,xt,$.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ct,j,$.width,$.height,J.depth,0,$.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?zt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,$.width,$.height,J.depth,xt,L,$.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ct,j,$.width,$.height,J.depth,0,xt,L,$.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{dt&&gt&&e.texStorage2D(s.TEXTURE_2D,jt,j,vt[0].width,vt[0].height);for(let ct=0,Gt=vt.length;ct<Gt;ct++)$=vt[ct],y.format!==Ai?xt!==null?dt?zt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ct,0,0,$.width,$.height,xt,$.data):e.compressedTexImage2D(s.TEXTURE_2D,ct,j,$.width,$.height,0,$.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?zt&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,$.width,$.height,xt,L,$.data):e.texImage2D(s.TEXTURE_2D,ct,j,$.width,$.height,0,xt,L,$.data)}else if(y.isDataArrayTexture)if(dt){if(gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,jt,j,J.width,J.height,J.depth),zt)if(y.layerUpdates.size>0){const ct=Hl(J.width,J.height,y.format,y.type);for(const Gt of y.layerUpdates){const Qt=J.data.subarray(Gt*ct/J.data.BYTES_PER_ELEMENT,(Gt+1)*ct/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Gt,J.width,J.height,1,xt,L,Qt)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,xt,L,J.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,j,J.width,J.height,J.depth,0,xt,L,J.data);else if(y.isData3DTexture)dt?(gt&&e.texStorage3D(s.TEXTURE_3D,jt,j,J.width,J.height,J.depth),zt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,xt,L,J.data)):e.texImage3D(s.TEXTURE_3D,0,j,J.width,J.height,J.depth,0,xt,L,J.data);else if(y.isFramebufferTexture){if(gt)if(dt)e.texStorage2D(s.TEXTURE_2D,jt,j,J.width,J.height);else{let ct=J.width,Gt=J.height;for(let Qt=0;Qt<jt;Qt++)e.texImage2D(s.TEXTURE_2D,Qt,j,ct,Gt,0,xt,L,null),ct>>=1,Gt>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in s){const ct=s.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),J.parentNode!==ct){ct.appendChild(J),d.add(y),ct.onpaint=Gt=>{const Qt=Gt.changedElements;for(const Et of d)Qt.includes(Et.image)&&(Et.needsUpdate=!0)},ct.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,J);else{const Qt=s.RGBA,Et=s.RGBA,pe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Qt,Et,pe,J)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(vt.length>0){if(dt&&gt){const ct=Yt(vt[0]);e.texStorage2D(s.TEXTURE_2D,jt,j,ct.width,ct.height)}for(let ct=0,Gt=vt.length;ct<Gt;ct++)$=vt[ct],dt?zt&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,xt,L,$):e.texImage2D(s.TEXTURE_2D,ct,j,xt,L,$);y.generateMipmaps=!1}else if(dt){if(gt){const ct=Yt(J);e.texStorage2D(s.TEXTURE_2D,jt,j,ct.width,ct.height)}zt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt,L,J)}else e.texImage2D(s.TEXTURE_2D,0,j,xt,L,J);T(y)&&y.mipmapsAutoUpdate===!0&&M(lt),St.__version=mt.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Lt(R,y,G){if(y.image.length!==6)return;const lt=$t(R,y),et=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+G);const mt=i.get(et);if(et.version!==mt.__version||lt===!0){e.activeTexture(s.TEXTURE0+G);const St=le.getPrimaries(le.workingColorSpace),K=y.colorSpace===sn?null:le.getPrimaries(y.colorSpace),J=y.colorSpace===sn||St===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const xt=y.isCompressedTexture||y.image[0].isCompressedTexture,L=y.image[0]&&y.image[0].isDataTexture,j=[];for(let Et=0;Et<6;Et++)!xt&&!L?j[Et]=v(y.image[Et],!0,n.maxCubemapSize):j[Et]=L?y.image[Et].image:y.image[Et],j[Et]=Ht(y,j[Et]);const $=j[0],vt=r.convert(y.format,y.colorSpace),dt=r.convert(y.type);let gt=C(y.internalFormat,vt,dt,y.normalized,y.colorSpace);const zt=y.isVideoTexture!==!0,jt=mt.__version===void 0||lt===!0,ct=et.dataReady;let Gt=b(y,$);Wt(s.TEXTURE_CUBE_MAP,y);let Qt;if(y.isDepthTexture){if(gt=_(y.format===on,y.type),jt)if(zt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,gt,$.width,$.height);else for(let Et=0;Et<6;Et++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,gt,$.width,$.height,0,vt,dt,null)}else if(xt){zt&&jt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Gt,gt,$.width,$.height);for(let Et=0;Et<6;Et++){Qt=j[Et].mipmaps;for(let pe=0;pe<Qt.length;pe++){const ze=Qt[pe];y.format!==Ai?vt!==null?zt?ct&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,pe,0,0,ze.width,ze.height,vt,ze.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,pe,gt,ze.width,ze.height,0,ze.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,pe,0,0,ze.width,ze.height,vt,dt,ze.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,pe,gt,ze.width,ze.height,0,vt,dt,ze.data)}}}else{if(Qt=y.mipmaps,zt&&jt){Qt.length>0&&Gt++;const Et=Yt(j[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Gt,gt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(L){zt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,j[Et].width,j[Et].height,vt,dt,j[Et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,gt,j[Et].width,j[Et].height,0,vt,dt,j[Et].data);for(let pe=0;pe<Qt.length;pe++){const Zi=Qt[pe].image[Et].image;zt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,pe+1,0,0,Zi.width,Zi.height,vt,dt,Zi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,pe+1,gt,Zi.width,Zi.height,0,vt,dt,Zi.data)}}else{zt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,vt,dt,j[Et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,gt,vt,dt,j[Et]);for(let pe=0;pe<Qt.length;pe++){const ze=Qt[pe];zt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,pe+1,0,0,vt,dt,ze.image[Et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,pe+1,gt,vt,dt,ze.image[Et])}}}T(y)&&y.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),mt.__version=et.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function wt(R,y,G,lt,et,mt){const St=r.convert(G.format,G.colorSpace),K=r.convert(G.type),J=C(G.internalFormat,St,K,G.normalized,G.colorSpace),xt=i.get(y),L=i.get(G);if(L.__renderTarget=y,!xt.__hasExternalTextures){const j=Math.max(1,y.width>>mt),$=Math.max(1,y.height>>mt);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,mt,J,j,$,y.depth,0,St,K,null):e.texImage2D(et,mt,J,j,$,0,St,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),yt(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,et,L.__webglTexture,0,ye(y)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,lt,et,L.__webglTexture,mt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Jt(R,y,G){if(s.bindRenderbuffer(s.RENDERBUFFER,R),y.depthBuffer){const lt=y.depthTexture,et=lt&&lt.isDepthTexture?lt.type:null,mt=_(y.stencilBuffer,et),St=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;yt(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye(y),mt,y.width,y.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye(y),mt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,mt,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,St,s.RENDERBUFFER,R)}else{const lt=y.textures;for(let et=0;et<lt.length;et++){const mt=lt[et],St=r.convert(mt.format,mt.colorSpace),K=r.convert(mt.type),J=C(mt.internalFormat,St,K,mt.normalized,mt.colorSpace);yt(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye(y),J,y.width,y.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye(y),J,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,J,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function kt(R,y,G){const lt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const et=i.get(y.depthTexture);et.__renderTarget=y;const mt=lt?y.depthTexture.image[0]:y.depthTexture.image;(!et.__webglTexture||mt.width!==y.width||mt.height!==y.height)&&(mt.width=y.width,mt.height=y.height,y.depthTexture.needsUpdate=!0),lt?ot(y.depthTexture,0):st(y.depthTexture,0);const St=et.__webglTexture,K=ye(y),J=lt?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,xt=y.depthTexture.format===on?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===ln)yt(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,J,St,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,xt,J,St,0);else if(y.depthTexture.format===on)yt(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,J,St,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,xt,J,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(R){const y=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const lt=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),lt){const et=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,lt.removeEventListener("dispose",et)};lt.addEventListener("dispose",et),y.__depthDisposeCallback=et}y.__boundDepthTexture=lt}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let lt=0;lt<6;lt++)kt(y.__webglFramebuffer[lt],R,lt);else R.texture.mipmaps.length>0?kt(y.__webglFramebuffer[0],R,0):kt(y.__webglFramebuffer,R,0);else if(G){y.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[lt]),y.__webglDepthbuffer[lt]===void 0)y.__webglDepthbuffer[lt]=s.createRenderbuffer(),Jt(y.__webglDepthbuffer[lt],R,!1);else{const et=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=y.__webglDepthbuffer[lt];s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,mt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),Jt(y.__webglDepthbuffer,R,!1);else{const et=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,mt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function re(R,y,G){const lt=i.get(R);y!==void 0&&wt(lt.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&se(R)}function de(R){const y=R.texture,G=i.get(R),lt=i.get(y);R.addEventListener("dispose",F),I(R);const et=R.textures,mt=R.isWebGLCubeRenderTarget===!0,St=et.length>1;if(St||(lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture()),lt.__version=y.version,o.memory.textures++),mt){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(y.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let J=0;J<y.mipmaps.length;J++)G.__webglFramebuffer[K][J]=s.createFramebuffer()}else G.__webglFramebuffer[K]=s.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<y.mipmaps.length;K++)G.__webglFramebuffer[K]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(St)for(let K=0,J=et.length;K<J;K++){const xt=i.get(et[K]);xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&yt(R)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<et.length;K++){const J=et[K];G.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[K]);const xt=r.convert(J.format,J.colorSpace),L=r.convert(J.type),j=C(J.internalFormat,xt,L,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),$=ye(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,j,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,G.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Jt(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(mt){e.bindTexture(s.TEXTURE_CUBE_MAP,lt.__webglTexture),Wt(s.TEXTURE_CUBE_MAP,y);for(let K=0;K<6;K++)if(y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)wt(G.__webglFramebuffer[K][J],R,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else wt(G.__webglFramebuffer[K],R,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);T(y)?M(s.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(St){for(let K=0,J=et.length;K<J;K++){const xt=et[K],L=i.get(xt);let j=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,L.__webglTexture),Wt(j,xt),wt(G.__webglFramebuffer,R,xt,s.COLOR_ATTACHMENT0+K,j,0),T(xt)&&M(j)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,lt.__webglTexture),Wt(K,y),y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)wt(G.__webglFramebuffer[J],R,y,s.COLOR_ATTACHMENT0,K,J);else wt(G.__webglFramebuffer,R,y,s.COLOR_ATTACHMENT0,K,0);T(y)?M(K):y.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&se(R)}function U(R){const y=R.textures;for(let G=0,lt=y.length;G<lt;G++){const et=y[G];if(T(et)&&et.mipmapsAutoUpdate===!0){const mt=E(R),St=i.get(et).__webglTexture;e.bindTexture(mt,St),M(mt),e.unbindTexture()}}}const Fe=[];function ee(R){if(R.samples>0){if(yt(R)===!1){const y=R.textures,G=R.width,lt=R.height;let et=s.COLOR_BUFFER_BIT;const mt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=i.get(R),K=y.length>1;if(K)for(let xt=0;xt<y.length;xt++)e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let xt=0;xt<y.length;xt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);const L=i.get(y[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,L,0)}s.blitFramebuffer(0,0,G,lt,0,0,G,lt,et,s.NEAREST),l===!0&&(Fe.length=0,Fe.push(s.COLOR_ATTACHMENT0+xt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Fe.push(mt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Fe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let xt=0;xt<y.length;xt++){e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);const L=i.get(y[xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,L,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const y=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function ye(R){return Math.min(n.maxSamples,R.samples)}function yt(R){const y=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Pe(R){const y=o.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function Ht(R,y){const G=R.colorSpace,lt=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Ar&&G!==sn&&(le.getTransfer(G)===me?(lt!==Ai||et!==ai)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):he("WebGLTextures: Unsupported texture color space:",G)),y}function Yt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Bt,this.resetTextureUnits=tt,this.getTextureUnits=it,this.setTextureUnits=Rt,this.setTexture2D=st,this.setTexture2DArray=at,this.setTexture3D=Pt,this.setTextureCube=ot,this.rebindTextures=re,this.setupRenderTarget=de,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=yt,this.dispose=k}function Og(s,t){function e(i,n=sn){let r;const o=le.getTransfer(n);if(i===ai)return s.UNSIGNED_BYTE;if(i===Sa)return s.UNSIGNED_SHORT_4_4_4_4;if(i===ba)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Gc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Hc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===kc)return s.BYTE;if(i===zc)return s.SHORT;if(i===Ts)return s.UNSIGNED_SHORT;if(i===ya)return s.INT;if(i===Ri)return s.UNSIGNED_INT;if(i===Ti)return s.FLOAT;if(i===Pi)return s.HALF_FLOAT;if(i===Vc)return s.ALPHA;if(i===Wc)return s.RGB;if(i===Ai)return s.RGBA;if(i===ln)return s.DEPTH_COMPONENT;if(i===on)return s.DEPTH_STENCIL;if(i===Xc)return s.RED;if(i===wa)return s.RED_INTEGER;if(i===Mn)return s.RG;if(i===Ea)return s.RG_INTEGER;if(i===Ta)return s.RGBA_INTEGER;if(i===vr||i===Mr||i===yr||i===Sr)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Io||i===Fo||i===No||i===Uo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===No)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oo||i===Bo||i===ko||i===zo||i===Go||i===Er||i===Ho)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Oo||i===Bo)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ko)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===zo)return r.COMPRESSED_R11_EAC;if(i===Go)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Er)return r.COMPRESSED_RG11_EAC;if(i===Ho)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Vo||i===Wo||i===Xo||i===Yo||i===qo||i===$o||i===Ko||i===Zo||i===Jo||i===Qo||i===jo||i===ta||i===ea||i===ia)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$o)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ko)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ta)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ea)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ia)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===na||i===sa||i===ra)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===na)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ra)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===oa||i===aa||i===Tr||i===la)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===oa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===aa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===la)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const Bg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class zg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new oh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new hn({vertexShader:Bg,fragmentShader:kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new D(new Te(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gg extends bn{constructor(t,e){super();const i=this;let n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null;const x=typeof XRWebGLBinding<"u",m=new zg,g={},v=e.getContextAttributes();let T=null,M=null;const E=[],C=[],_=new pt;let b=null,I=null;const w=new ei;w.viewport=new Ce;const A=new ei;A.viewport=new Ce;const F=[w,A],B=new Qu;let P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let st=E[q];return st===void 0&&(st=new jr,E[q]=st),st.getTargetRaySpace()},this.getControllerGrip=function(q){let st=E[q];return st===void 0&&(st=new jr,E[q]=st),st.getGripSpace()},this.getHand=function(q){let st=E[q];return st===void 0&&(st=new jr,E[q]=st),st.getHandSpace()};function Y(q){const st=C.indexOf(q.inputSource);if(st===-1)return;const at=E[st];at!==void 0&&(at.update(q.inputSource,q.frame,c||o),at.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){n.removeEventListener("select",Y),n.removeEventListener("selectstart",Y),n.removeEventListener("selectend",Y),n.removeEventListener("squeeze",Y),n.removeEventListener("squeezestart",Y),n.removeEventListener("squeezeend",Y),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",nt);for(let q=0;q<E.length;q++){const st=C[q];st!==null&&(C[q]=null,E[q].disconnect(st))}P=null,k=null,m.reset();for(const q in g)delete g[q];if(t.setRenderTarget(T),f=null,u=null,d=null,n=null,M=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),I!==null){const q=I.camera;q.fov=I.fov,q.zoom=I.zoom,q.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(T=t.getRenderTarget(),n.addEventListener("select",Y),n.addEventListener("selectstart",Y),n.addEventListener("selectend",Y),n.addEventListener("squeeze",Y),n.addEventListener("squeezestart",Y),n.addEventListener("squeezeend",Y),n.addEventListener("end",H),n.addEventListener("inputsourceschange",nt),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,Pt=null,ot=null;v.depth&&(ot=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=v.stencil?on:ln,Pt=v.stencil?qn:Ri);const At={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(At),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Ci(u.textureWidth,u.textureHeight,{format:Ai,type:ai,depthTexture:new $n(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const at={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,at),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ci(f.framebufferWidth,f.framebufferHeight,{format:Ai,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Bt.setContext(n),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(q){for(let st=0;st<q.removed.length;st++){const at=q.removed[st],Pt=C.indexOf(at);Pt>=0&&(C[Pt]=null,E[Pt].disconnect(at))}for(let st=0;st<q.added.length;st++){const at=q.added[st];let Pt=C.indexOf(at);if(Pt===-1){for(let At=0;At<E.length;At++)if(At>=C.length){C.push(at),Pt=At;break}else if(C[At]===null){C[At]=at,Pt=At;break}if(Pt===-1)break}const ot=E[Pt];ot&&ot.connect(at)}}function X(q,st){st===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(st.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let st=q.near,at=q.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(at=m.depthFar)),B.near=A.near=w.near=st,B.far=A.far=w.far=at,(P!==B.near||k!==B.far)&&(n.updateRenderState({depthNear:B.near,depthFar:B.far}),P=B.near,k=B.far),B.layers.mask=q.layers.mask|6,w.layers.mask=B.layers.mask&-5,A.layers.mask=B.layers.mask&-3;const Pt=q.parent,ot=B.cameras;X(B,Pt);for(let At=0;At<ot.length;At++)X(ot[At],Pt);B.projectionMatrix.copy(w.projectionMatrix),B.projectionMatrixInverse.copy(w.projectionMatrixInverse),I===null&&q.isPerspectiveCamera&&(I={camera:q,fov:q.fov,zoom:q.zoom}),tt(q,B,Pt)};function tt(q,st,at){at===null?q.matrix.copy(st.matrixWorld):(q.matrix.copy(at.matrixWorld),q.matrix.invert(),q.matrix.multiply(st.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(st.projectionMatrix),q.projectionMatrixInverse.copy(st.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Cs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(q){return g[q]};let it=null;function Rt(q,st){if(h=st.getViewerPose(c||o),p=st,h!==null){const at=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Pt=!1;at.length!==B.cameras.length&&(B.cameras.length=0,Pt=!0);for(let Ut=0;Ut<at.length;Ut++){const Wt=at[Ut];let $t=null;if(f!==null)$t=f.getViewport(Wt);else{const ft=d.getViewSubImage(u,Wt);$t=ft.viewport,Ut===0&&(t.setRenderTargetTextures(M,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(M))}let Q=F[Ut];Q===void 0&&(Q=new ei,Q.layers.enable(Ut),Q.viewport=new Ce,F[Ut]=Q),Q.matrix.fromArray(Wt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Wt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set($t.x,$t.y,$t.width,$t.height),Ut===0&&(B.matrix.copy(Q.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Pt===!0&&B.cameras.push(Q)}const ot=n.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const Ut=d.getDepthInformation(at[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,n.renderState)}if(ot&&ot.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let Ut=0;Ut<at.length;Ut++){const Wt=at[Ut].camera;if(Wt){let $t=g[Wt];$t||($t=new oh,g[Wt]=$t);const Q=d.getCameraImage(Wt);$t.sourceTexture=Q}}}}for(let at=0;at<E.length;at++){const Pt=C[at],ot=E[at];Pt!==null&&ot!==void 0&&ot.update(Pt,st,c||o)}it&&it(q,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),p=null}const Bt=new yh;Bt.setAnimationLoop(Rt),this.setAnimationLoop=function(q){it=q},this.dispose=function(){}}}const Hg=new Ee,Lh=new Kt;Lh.set(-1,0,0,0,1,0,0,0,1);function Vg(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,mh(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,v,T,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ii&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ii&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const v=t.get(g),T=v.envMap,M=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Lh),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ii&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Wg(s,t,e,i){let n={},r={};function o(v,T){const M=T.program;i.uniformBlockBinding(v,M,n[v.id])}function a(v,T){let M=n[v.id];M===void 0&&(p(v),M=l(v),n[v.id]=M,v.addEventListener("dispose",m));const E=T.program;i.updateUBOMapping(v,E);const C=t.render.frame;r[v.id]!==C&&(c(v),r[v.id]=C)}function l(v){const T=s.createBuffer(),M=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,M,E),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function c(v){const T=n[v.id],M=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let C=0,_=M.length;C<_;C++){const b=M[C];if(Array.isArray(b))for(let I=0,w=b.length;I<w;I++)h(b[I],C,I,E);else h(b,C,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,T,M,E){if(u(v,T,M,E)===!0){const C=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let I=0;I<_.length;I++){const w=_[I],A=x(w,!0);d(w,v.__data,b),b+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,C,v.__data)}}function d(v,T,M){typeof v=="number"||typeof v=="boolean"?T[M]=v:v.isMatrix3?(T[M]=v.elements[0],T[M+1]=v.elements[1],T[M+2]=v.elements[2],T[M+3]=0,T[M+4]=v.elements[3],T[M+5]=v.elements[4],T[M+6]=v.elements[5],T[M+7]=0,T[M+8]=v.elements[6],T[M+9]=v.elements[7],T[M+10]=v.elements[8],T[M+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-M),M):v.toArray(T,M)}function u(v,T,M,E){const C=v.value,_=T+"_"+M;if(Array.isArray(C)){E[_]===void 0&&(E[_]=[]);const b=E[_];let I=!1;for(let w=0;w<C.length;w++)f(C[w],b,w)===!0&&(I=!0);return I}return f(C,E,_)}function f(v,T,M){if(T[M]===void 0)return typeof v=="number"||typeof v=="boolean"?T[M]=v:ArrayBuffer.isView(v)?T[M]=v.slice():T[M]=v.clone(),!0;{const E=T[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return T[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){const T=v.uniforms;let M=0;const E=16;for(let _=0,b=T.length;_<b;_++){const I=Array.isArray(T[_])?T[_]:[T[_]];for(let w=0,A=I.length;w<A;w++){const F=I[w],B=Array.isArray(F.value)?F.value:[F.value],P=Array.isArray(T[_])||Array.isArray(F.value);let k=M;for(let H=0,nt=B.length;H<nt;H++){const X=B[H],tt=x(X,P),it=M%E,Rt=it%tt.boundary,Bt=it+Rt;M+=Rt,Bt!==0&&E-Bt<tt.storage&&(M+=E-Bt),H===0&&(k=M),M+=tt.storage}const Y=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Y((M-k)/Float32Array.BYTES_PER_ELEMENT),F.__offset=k}}const C=M%E;return C>0&&(M+=E-C),v.__size=M,v.__cache={},this}function x(v,T){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){const T=v.target;T.removeEventListener("dispose",m),s.deleteBuffer(n[T.id]),delete n[T.id],delete r[T.id]}function g(){for(const v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:o,update:a,dispose:g}}const Xg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Si=null;function Yg(){return Si===null&&(Si=new au(Xg,16,16,Mn,Pi),Si.name="DFG_LUT",Si.minFilter=fe,Si.magFilter=fe,Si.wrapS=Wi,Si.wrapT=Wi,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}class qg{constructor(t={}){const{canvas:e=bd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ai}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const x=f,m=new Set([Ta,Ea,wa]),g=new Set([ai,Ri,Ts,qn,Sa,ba]),v=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let E=null,C=null;const _=[],b=[];let I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let A=!1,F=null,B=null,P=null,k=null;this._outputColorSpace=Oe;let Y=0,H=0,nt=null,X=-1,tt=null;const it=new Ce,Rt=new Ce;let Bt=null;const q=new Vt(0);let st=0,at=e.width,Pt=e.height,ot=1,At=null,ne=null;const Ut=new Ce(0,0,at,Pt),Wt=new Ce(0,0,at,Pt);let $t=!1;const Q=new Rs,ft=new Fa;let ht=!1,Lt=!1;const wt=new Ee,Jt=new O,kt=new Ce,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let re=!1;function de(){return nt===null?ot:1}let U=i;function Fe(S,N){return e.getContext(S,N)}let ee,ye,yt,Pe,Ht,Yt,R,y,G,lt,et,mt,St,K,J,xt,L,j,$,vt,dt,gt,zt;try{const S={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${va}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),U===null){const N="webgl2";if(U=Fe(N,S),U===null)throw Fe(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(S){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),he("WebGLRenderer: "+S.message),S}function jt(){ee=new Z0(U),ee.init(),dt=new Og(U,ee),ye=new k0(U,ee,t,dt),yt=new Ng(U,ee),ye.reversedDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),B=U.createFramebuffer(),P=U.createFramebuffer(),k=U.createFramebuffer(),Pe=new j0(U),Ht=new yg,Yt=new Ug(U,ee,yt,Ht,ye,dt,Pe),R=new K0(w),y=new tf(U),gt=new O0(U,y),G=new J0(U,y,Pe,gt),lt=new em(U,G,y,gt,Pe),j=new tm(U,ye,Yt),J=new z0(Ht),et=new Mg(w,R,ee,ye,gt,J),mt=new Vg(w,Ht),St=new bg,K=new Rg(ee),L=new U0(w,R,yt,lt,p,l),xt=new Fg(w,lt,ye),zt=new Wg(U,Pe,ye,yt),$=new B0(U,ee,Pe),vt=new Q0(U,ee,Pe),Pe.programs=et.programs,w.capabilities=ye,w.extensions=ee,w.properties=Ht,w.renderLists=St,w.shadowMap=xt,w.state=yt,w.info=Pe}x!==ai&&(I=new nm(x,e.width,e.height,a,n,r));const ct=new Gg(w,U);this.xr=ct,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const S=ee.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=ee.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(S){S!==void 0&&(ot=S,this.setSize(at,Pt,!1))},this.getSize=function(S){return S.set(at,Pt)},this.setSize=function(S,N,W=!0){if(ct.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}at=S,Pt=N,e.width=Math.floor(S*ot),e.height=Math.floor(N*ot),W===!0&&(e.style.width=S+"px",e.style.height=N+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(at*ot,Pt*ot).floor()},this.setDrawingBufferSize=function(S,N,W){at=S,Pt=N,ot=W,e.width=Math.floor(S*W),e.height=Math.floor(N*W),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(x===ai){he("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(it)},this.getViewport=function(S){return S.copy(Ut)},this.setViewport=function(S,N,W,z){S.isVector4?Ut.set(S.x,S.y,S.z,S.w):Ut.set(S,N,W,z),yt.viewport(it.copy(Ut).multiplyScalar(de()).round())},this.getScissor=function(S){return S.copy(Wt)},this.setScissor=function(S,N,W,z){S.isVector4?Wt.set(S.x,S.y,S.z,S.w):Wt.set(S,N,W,z),yt.scissor(Rt.copy(Wt).multiplyScalar(de()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(S){yt.setScissorTest($t=S)},this.setOpaqueSort=function(S){At=S},this.setTransparentSort=function(S){ne=S},this.getClearColor=function(S){return S.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,W=!0){let z=0;if(S){let V=!1;if(nt!==null){const bt=nt.texture.format;V=m.has(bt)}if(V){const bt=nt.texture.type,Dt=g.has(bt),Mt=L.getClearColor(),Ct=L.getClearAlpha(),Ot=Mt.r,Zt=Mt.g,oe=Mt.b;Dt?(v[0]=Ot,v[1]=Zt,v[2]=oe,v[3]=Ct,U.clearBufferuiv(U.COLOR,0,v)):(T[0]=Ot,T[1]=Zt,T[2]=oe,T[3]=Ct,U.clearBufferiv(U.COLOR,0,T))}else z|=U.COLOR_BUFFER_BIT}N&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),F=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),L.dispose(),St.dispose(),K.dispose(),Yt.dispose(),Ht.dispose(),R.dispose(),lt.dispose(),G.dispose(),gt.dispose(),zt.dispose(),et.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Ka),ct.removeEventListener("sessionend",Za),un.stop()};function Gt(S){S.preventDefault(),dl("WebGLRenderer: Context Lost."),A=!0}function Qt(){dl("WebGLRenderer: Context Restored."),A=!1;const S=Pe.autoReset,N=xt.enabled,W=xt.autoUpdate,z=xt.needsUpdate,V=xt.type;jt(),Pe.autoReset=S,xt.enabled=N,xt.autoUpdate=W,xt.needsUpdate=z,xt.type=V}function Et(S){he("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function pe(S){const N=S.target;N.removeEventListener("dispose",pe),ze(N)}function ze(S){Zi(S),Ht.remove(S)}function Zi(S){const N=Ht.get(S).programs;N!==void 0&&(N.forEach(function(W){et.releaseProgram(W)}),S.isShaderMaterial&&et.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,W,z,V,bt){N===null&&(N=se);const Dt=V.isMesh&&V.matrixWorld.determinantAffine()<0,Mt=zh(S,N,W,z,V);yt.setMaterial(z,Dt);let Ct=W.index,Ot=1;if(z.wireframe===!0){if(Ct=G.getWireframeAttribute(W),Ct===void 0)return;Ot=2}const Zt=W.drawRange,oe=W.attributes.position;let Ft=Zt.start*Ot,ae=(Zt.start+Zt.count)*Ot;bt!==null&&(Ft=Math.max(Ft,bt.start*Ot),ae=Math.min(ae,(bt.start+bt.count)*Ot)),Ct!==null?(Ft=Math.max(Ft,0),ae=Math.min(ae,Ct.count)):oe!=null&&(Ft=Math.max(Ft,0),ae=Math.min(ae,oe.count));const Ne=ae-Ft;if(Ne<0||Ne===1/0)return;gt.setup(V,z,Mt,W,Ct);let we,Se=$;if(Ct!==null&&(we=y.get(Ct),Se=vt,Se.setIndex(we)),V.isMesh)z.wireframe===!0?(yt.setLineWidth(z.wireframeLinewidth*de()),Se.setMode(U.LINES)):Se.setMode(U.TRIANGLES);else if(V.isLine){let Ye=z.linewidth;Ye===void 0&&(Ye=1),yt.setLineWidth(Ye*de()),V.isLineSegments?Se.setMode(U.LINES):V.isLineLoop?Se.setMode(U.LINE_LOOP):Se.setMode(U.LINE_STRIP)}else V.isPoints?Se.setMode(U.POINTS):V.isSprite&&Se.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))Se.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ye=V._multiDrawStarts,Nt=V._multiDrawCounts,Qe=V._multiDrawCount,ue=Ct?y.get(Ct).bytesPerElement:1,fn=Ht.get(z).currentProgram.getUniforms();for(let qe=0;qe<Qe;qe++)fn.setValue(U,"_gl_DrawID",qe),Se.render(Ye[qe]/ue,Nt[qe])}else if(V.isInstancedMesh)Se.renderInstances(Ft,Ne,V.count);else if(W.isInstancedBufferGeometry){const Ye=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Nt=Math.min(W.instanceCount,Ye);Se.renderInstances(Ft,Ne,Nt)}else Se.render(Ft,Ne)};function $a(S,N,W,z){F!==null&&S.isNodeMaterial&&F.setObject(z,S),ht===!0&&J.setState(S,W,!1),S.transparent===!0&&S.side===xe&&S.forceSinglePass===!1?(S.side=ii,S.needsUpdate=!0,is(S,N,z),S.side=an,S.needsUpdate=!0,is(S,N,z),S.side=xe):is(S,N,z)}this.compile=function(S,N,W=null){W===null&&(W=S),F!==null&&F.renderStart(S,N,W),C=K.get(W),C.init(N),b.push(C),W.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(C.pushLight(V),V.castShadow&&C.pushShadow(V))}),S!==W&&S.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(C.pushLight(V),V.castShadow&&C.pushShadow(V))}),C.setupLights(),F!==null&&F.updateLights(C.state.lightsArray),Lt=this.localClippingEnabled,ht=J.init(this.clippingPlanes,Lt),ht===!0&&J.setGlobalState(this.clippingPlanes,N),F!==null&&xt.render(C.state.shadowsArray,W,N);const z=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const bt=V.material;if(bt)if(Array.isArray(bt))for(let Dt=0;Dt<bt.length;Dt++){const Mt=bt[Dt];$a(Mt,W,N,V),z.add(Mt)}else $a(bt,W,N,V),z.add(bt)}),C=b.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(S,N,W=null){const z=this.compile(S,N,W);return new Promise(V=>{function bt(){if(z.forEach(function(Dt){const Ct=Ht.get(Dt).currentProgram;(Ct===void 0||Ct.isReady())&&z.delete(Dt)}),z.size===0){V(S);return}setTimeout(bt,10)}ee.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Hr=null;function Bh(S){Hr&&Hr(S)}function Ka(){un.stop()}function Za(){un.start()}const un=new yh;un.setAnimationLoop(Bh),typeof self<"u"&&un.setContext(self),this.setAnimationLoop=function(S){Hr=S,ct.setAnimationLoop(S),S===null?un.stop():un.start()},ct.addEventListener("sessionstart",Ka),ct.addEventListener("sessionend",Za),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){he("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;F!==null&&F.renderStart(S,N);const W=ct.enabled===!0&&ct.isPresenting===!0,z=I!==null&&(nt===null||W)&&I.begin(w,nt);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(N),N=ct.getCamera()),S.isScene===!0&&S.onBeforeRender(w,S,N,nt),C=K.get(S,b.length),C.init(N),C.state.textureUnits=Yt.getTextureUnits(),b.push(C),wt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ft.setFromArrayCamera(N):Q.setFromProjectionMatrix(wt,Mi,N.reversedDepth),Lt=this.localClippingEnabled,ht=J.init(this.clippingPlanes,Lt),E=St.get(S,_.length),E.init(),_.push(E),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){const Dt=w.xr.getDepthSensingMesh();Dt!==null&&Vr(Dt,N,-1/0,w.sortObjects)}Vr(S,N,0,w.sortObjects),E.finish(),F!==null&&F.updateLights(C.state.lightsArray),w.sortObjects===!0&&E.sort(At,ne),re=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,re&&L.addToRenderList(E,S),this.info.autoReset===!0&&this.info.reset(),ht===!0&&J.beginShadows();const V=C.state.shadowsArray;if(xt.render(V,S,N),ht===!0&&J.endShadows(),(z&&I.hasRenderPass())===!1){const Dt=E.opaque,Mt=E.transmissive;if(C.setupLights(),N.isArrayCamera){const Ct=N.cameras;if(Mt.length>0)for(let Ot=0,Zt=Ct.length;Ot<Zt;Ot++){const oe=Ct[Ot];Qa(Dt,Mt,S,oe)}re&&L.render(S);for(let Ot=0,Zt=Ct.length;Ot<Zt;Ot++){const oe=Ct[Ot];Ja(E,S,oe,oe.viewport)}}else Mt.length>0&&Qa(Dt,Mt,S,N),re&&L.render(S),Ja(E,S,N)}nt!==null&&H===0&&(Yt.updateMultisampleRenderTarget(nt),Yt.updateRenderTargetMipmap(nt)),z&&I.end(w),S.isScene===!0&&S.onAfterRender(w,S,N),gt.resetDefaultState(),X=-1,tt=null,b.pop(),b.length>0?(C=b[b.length-1],Yt.setTextureUnits(C.state.textureUnits),ht===!0&&J.setGlobalState(w.clippingPlanes,C.state.camera)):C=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,F!==null&&F.renderEnd()};function Vr(S,N,W,z){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)C.pushLight(S),S.castShadow&&C.pushShadow(S);else if(S.isSprite){const Dt=N.isArrayCamera?ft:Q;if(!S.frustumCulled||S.intersectsFrustum(Dt)){z&&kt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(wt);const Mt=lt.update(S),Ct=S.material;Ct.visible&&E.push(S,Mt,Ct,W,kt.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){const Dt=N.isArrayCamera?ft:Q;if(!S.frustumCulled||S.intersectsFrustum(Dt)){const Mt=lt.update(S),Ct=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),kt.copy(S.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),kt.copy(Mt.boundingSphere.center)),kt.applyMatrix4(S.matrixWorld).applyMatrix4(wt)),Array.isArray(Ct)){const Ot=Mt.groups;for(let Zt=0,oe=Ot.length;Zt<oe;Zt++){const Ft=Ot[Zt],ae=Ct[Ft.materialIndex];ae&&ae.visible&&E.push(S,Mt,ae,W,kt.z,Ft,N)}}else Ct.visible&&E.push(S,Mt,Ct,W,kt.z,null,N)}}}const bt=S.children;for(let Dt=0,Mt=bt.length;Dt<Mt;Dt++)Vr(bt[Dt],N,W,z)}function Ja(S,N,W,z){const{opaque:V,transmissive:bt,transparent:Dt}=S;C.setupLightsView(W),ht===!0&&J.setGlobalState(w.clippingPlanes,W),z&&yt.viewport(it.copy(z)),V.length>0&&Hs(V,N,W),bt.length>0&&Hs(bt,N,W),Dt.length>0&&Hs(Dt,N,W),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Qa(S,N,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[z.id]===void 0){const Ft=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[z.id]=new Ci(1,1,{generateMipmaps:!0,type:Ft?Pi:ai,minFilter:rn,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}const bt=C.state.transmissionRenderTarget[z.id],Dt=z.viewport||it;bt.setSize(Dt.z*w.transmissionResolutionScale,Dt.w*w.transmissionResolutionScale);const Mt=w.getRenderTarget(),Ct=w.getActiveCubeFace(),Ot=w.getActiveMipmapLevel();w.setRenderTarget(bt),w.getClearColor(q),st=w.getClearAlpha(),st<1&&w.setClearColor(16777215,.5),w.clear(),re&&L.render(W);const Zt=w.toneMapping;w.toneMapping=Yi;const oe=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),C.setupLightsView(z),ht===!0&&J.setGlobalState(w.clippingPlanes,z),Hs(S,W,z),Yt.updateMultisampleRenderTarget(bt),Yt.updateRenderTargetMipmap(bt),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ae=0,Ne=N.length;ae<Ne;ae++){const we=N[ae],{object:Se,geometry:Ye,material:Nt,group:Qe}=we;if(Nt.side===xe&&Se.layers.test(z.layers)){const ue=Nt.side;Nt.side=ii,Nt.needsUpdate=!0,ja(Se,W,z,Ye,Nt,Qe),Nt.side=ue,Nt.needsUpdate=!0,Ft=!0}}Ft===!0&&(Yt.updateMultisampleRenderTarget(bt),Yt.updateRenderTargetMipmap(bt))}w.setRenderTarget(Mt,Ct,Ot),w.setClearColor(q,st),oe!==void 0&&(z.viewport=oe),w.toneMapping=Zt}function Hs(S,N,W){const z=N.isScene===!0?N.overrideMaterial:null;for(let V=0,bt=S.length;V<bt;V++){const Dt=S[V],{object:Mt,geometry:Ct,group:Ot}=Dt;let Zt=Dt.material;Zt.allowOverride===!0&&z!==null&&(Zt=z),Mt.layers.test(W.layers)&&ja(Mt,N,W,Ct,Zt,Ot)}}function ja(S,N,W,z,V,bt){F!==null&&V.isNodeMaterial&&F.setObject(S,V),S.onBeforeRender(w,N,W,z,V,bt),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(w,N,W,z,S,bt),V.transparent===!0&&V.side===xe&&V.forceSinglePass===!1?(V.side=ii,V.needsUpdate=!0,w.renderBufferDirect(W,N,z,V,S,bt),V.side=an,V.needsUpdate=!0,w.renderBufferDirect(W,N,z,V,S,bt),V.side=xe):w.renderBufferDirect(W,N,z,V,S,bt),S.onAfterRender(w,N,W,z,V,bt)}function tl(S){let N=0;for(const W of S)W.texture!==null&&N++;return N}function is(S,N,W){N.isScene!==!0&&(N=se);const z=Ht.get(S),V=C.state.lights,bt=C.state.shadowsArray,Dt=V.state.version,Mt=et.getParameters(S,V.state,bt,N,W,C.state.lightProbeGridArray),Ct=et.getProgramCacheKey(Mt);let Ot=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;const Zt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=R.get(S.envMap||z.environment,Zt),z.envMapRotation=z.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Ot===void 0&&(S.addEventListener("dispose",pe),Ot=new Map,z.programs=Ot,z.programVariants=new Map);let oe=Ot.get(Ct);if(oe!==void 0){if(z.currentProgram===oe&&z.lightsStateVersion===Dt)return il(S,Mt),oe}else Mt.uniforms=et.getUniforms(S),F!==null&&S.isNodeMaterial&&F.build(S,W,Mt),S.onBeforeCompile(Mt,w),oe=et.acquireProgram(Mt,Ct),Ot.set(Ct,oe),z.uniforms=Mt.uniforms;const Ft=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ft.clippingPlanes=J.uniform),il(S,Mt),z.needsLights=Hh(S),z.lightsStateVersion=Dt,z.needsLights&&(Ft.ambientLightColor.value=V.state.ambient,Ft.lightProbe.value=V.state.probe,Ft.sunLights.value=V.state.sun,Ft.sunLightShadows.value=V.state.sunShadow,Ft.directionalLights.value=V.state.directional,Ft.directionalLightShadows.value=V.state.directionalShadow,Ft.spotLights.value=V.state.spot,Ft.spotLightShadows.value=V.state.spotShadow,Ft.rectAreaLights.value=V.state.rectArea,Ft.ltc_1.value=V.state.rectAreaLTC1,Ft.ltc_2.value=V.state.rectAreaLTC2,Ft.pointLights.value=V.state.point,Ft.pointLightShadows.value=V.state.pointShadow,Ft.hemisphereLights.value=V.state.hemi,Ft.sunShadowMatrix.value=V.state.sunShadowMatrix,Ft.sunShadowCascade.value=V.state.sunShadowCascade,Ft.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ft.spotLightMatrix.value=V.state.spotLightMatrix,Ft.spotLightMap.value=V.state.spotLightMap,Ft.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=tl(C.state.lightProbeGridArray),z.currentProgram=oe,z.uniformsList=null,oe}function kh(S,N,W,z,V){const bt=Ht.get(S),Dt=bt.currentProgram.id+","+z+","+V;let Mt=bt.programVariants.get(Dt);return Mt===void 0?(Mt=is(S,N,W),bt.programVariants.set(Dt,Mt)):(bt.currentProgram=Mt,bt.uniformsList=null,bt.outputColorSpace=z,bt.toneMapping=V),Mt}function el(S){if(S.uniformsList===null){const N=S.currentProgram.getUniforms();S.uniformsList=wr.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function il(S,N){const W=Ht.get(S);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function zh(S,N,W,z,V){N.isScene!==!0&&(N=se),Yt.resetTextureUnits();const bt=N.fog,Dt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,Mt=nt===null?w.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:le.workingColorSpace,Ct=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ot=R.get(z.envMap||Dt,Ct),Zt=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,oe=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ft=!!W.morphAttributes.position,ae=!!W.morphAttributes.normal,Ne=!!W.morphAttributes.color;let we=Yi;z.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(we=w.toneMapping);const Se=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ye=Se!==void 0?Se.length:0,Nt=Ht.get(z),Qe=C.state.lights;if(ht===!0&&(Lt===!0||S!==tt)){const Ae=S===tt&&z.id===X;J.setState(z,S,Ae)}let ue=!1,fn=!1;z.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Qe.state.version||V.isBatchedMesh&&Nt.batching===!1||!V.isBatchedMesh&&Nt.batching===!0||V.isBatchedMesh&&Nt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Nt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Nt.instancing===!1||!V.isInstancedMesh&&Nt.instancing===!0||V.isSkinnedMesh&&Nt.skinning===!1||!V.isSkinnedMesh&&Nt.skinning===!0||V.isInstancedMesh&&Nt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Nt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Nt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Nt.instancingMorph===!1&&V.morphTexture!==null||Nt.envMap!==Ot||z.fog===!0&&Nt.fog!==bt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==J.numPlanes||Nt.numIntersection!==J.numIntersection)||Nt.vertexAlphas!==Zt||Nt.vertexTangents!==oe||Nt.morphTargets!==Ft||Nt.morphNormals!==ae||Nt.morphColors!==Ne||Nt.morphTargetsCount!==Ye||Nt.numLightProbeGrids!==tl(C.state.lightProbeGridArray)?ue=!0:(Nt.outputColorSpace!==Mt||Nt.toneMapping!==we)&&(fn=!0):(ue=!0,Nt.__version=z.version);let qe=Nt.currentProgram;(ue===!0||fn===!0)&&(qe=fn===!0?kh(z,N,V,Mt,we):is(z,N,V),F&&z.isNodeMaterial&&F.onUpdateProgram(z,qe,Nt));let Vs=!1,Ji=!1,pn=!1;const ce=qe.getUniforms(),Ve=Nt.uniforms;if(yt.useProgram(qe.program)&&(Vs=!0,Ji=!0,pn=!0),z.id!==X&&(X=z.id,Ji=!0),Vs||tt!==S){yt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ce.setValue(U,"projectionMatrix",S.projectionMatrix),ce.setValue(U,"viewMatrix",S.matrixWorldInverse);const Ge=ce.map.cameraPosition;Ge!==void 0&&Ge.setValue(U,Jt.setFromMatrixPosition(S.matrixWorld)),ye.logarithmicDepthBuffer&&ce.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ce.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),tt!==S&&(tt=S,Ji=!0,pn=!0)}if(Nt.needsLights&&(Qe.state.sunShadowMap.length>0&&ce.setValue(U,"sunShadowMap",Qe.state.sunShadowMap,Yt),Qe.state.directionalShadowMap.length>0&&ce.setValue(U,"directionalShadowMap",Qe.state.directionalShadowMap,Yt),Qe.state.spotShadowMap.length>0&&ce.setValue(U,"spotShadowMap",Qe.state.spotShadowMap,Yt),Qe.state.pointShadowMap.length>0&&ce.setValue(U,"pointShadowMap",Qe.state.pointShadowMap,Yt)),V.isSkinnedMesh){ce.setOptional(U,V,"bindMatrix"),ce.setOptional(U,V,"bindMatrixInverse");const Ae=V.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ce.setValue(U,"boneTexture",Ae.boneTexture,Yt))}V.isBatchedMesh&&(ce.setOptional(U,V,"batchingTexture"),ce.setValue(U,"batchingTexture",V._matricesTexture,Yt),ce.setOptional(U,V,"batchingIdTexture"),ce.setValue(U,"batchingIdTexture",V._indirectTexture,Yt),ce.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&ce.setValue(U,"batchingColorTexture",V._colorsTexture,Yt));const mi=W.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&j.update(V,W,qe),(Ji||Nt.receiveShadow!==V.receiveShadow)&&(Nt.receiveShadow=V.receiveShadow,ce.setValue(U,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(Ve.envMapIntensity.value=N.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=Yg()),Ji){if(ce.setValue(U,"toneMappingExposure",w.toneMappingExposure),Nt.needsLights&&Gh(Ve,pn),bt&&z.fog===!0&&mt.refreshFogUniforms(Ve,bt),mt.refreshMaterialUniforms(Ve,z,ot,Pt,C.state.transmissionRenderTarget[S.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){const Ae=M;let Ge=0;for(const Ni of C.state.lightProbeGridArray)Ni.texture!==null&&(Ae.textures[Ge]=Ni.texture,Ae.min[Ge]=Ni.boundingBox.min,Ae.max[Ge]=Ni.boundingBox.max,Ae.resolution[Ge]=Ni.resolution,Ge++);for(const Ni in Ae)Ae[Ni].length=Ge;Ve.probesSH.value=Ae.textures,Ve.probesMin.value=Ae.min,Ve.probesMax.value=Ae.max,Ve.probesResolution.value=Ae.resolution}wr.upload(U,el(Nt),Ve,Yt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(wr.upload(U,el(Nt),Ve,Yt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ce.setValue(U,"center",V.center),ce.setValue(U,"modelViewMatrix",V.modelViewMatrix),ce.setValue(U,"normalMatrix",V.normalMatrix),ce.setValue(U,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){const Ae=z.uniformsGroups;for(let Ge=0,Ni=Ae.length;Ge<Ni;Ge++){const sl=Ae[Ge];zt.update(sl,qe),zt.bind(sl,qe)}}return qe}function Gh(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Hh(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(S,N,W){const z=Ht.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ht.get(S.texture).__webglTexture=N,Ht.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){const W=Ht.get(S);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,W=0){nt=S,Y=N,H=W;let z=null,V=!1,bt=!1;if(S){const Mt=Ht.get(S);if(Mt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(U.FRAMEBUFFER,Mt.__webglFramebuffer),it.copy(S.viewport),Rt.copy(S.scissor),Bt=S.scissorTest,yt.viewport(it),yt.scissor(Rt),yt.setScissorTest(Bt),X=-1;return}else if(Mt.__webglFramebuffer===void 0)Yt.setupRenderTarget(S);else if(Mt.__hasExternalTextures)Yt.rebindTextures(S,Ht.get(S.texture).__webglTexture,Ht.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Zt=S.depthTexture;if(Mt.__boundDepthTexture!==Zt){if(Zt!==null&&Ht.has(Zt)&&(S.width!==Zt.image.width||S.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(S)}}const Ct=S.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(bt=!0);const Ot=Ht.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ot[N])?z=Ot[N][W]:z=Ot[N],V=!0):S.samples>0&&Yt.useMultisampledRTT(S)===!1?z=Ht.get(S).__webglMultisampledFramebuffer:Array.isArray(Ot)?z=Ot[W]:z=Ot,it.copy(S.viewport),Rt.copy(S.scissor),Bt=S.scissorTest}else it.copy(Ut).multiplyScalar(ot).floor(),Rt.copy(Wt).multiplyScalar(ot).floor(),Bt=$t;if(W!==0&&(z=B),yt.bindFramebuffer(U.FRAMEBUFFER,z)&&yt.drawBuffers(S,z),yt.viewport(it),yt.scissor(Rt),yt.setScissorTest(Bt),V){const Mt=Ht.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,Mt.__webglTexture,W)}else if(bt){const Mt=N;for(let Ct=0;Ct<S.textures.length;Ct++){const Ot=Ht.get(S.textures[Ct]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ct,Ot.__webglTexture,W,Mt)}}else if(S!==null&&W!==0){const Mt=Ht.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Mt.__webglTexture,W)}X=-1};function nl(S){const N=Ht.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=ye.textureFormatReadable(S.format),N.__typeReadable=ye.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,W,z,V,bt,Dt,Mt=0){if(!(S&&S.isWebGLRenderTarget)){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Ht.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){yt.bindFramebuffer(U.FRAMEBUFFER,Ct);try{const Ot=S.textures[Mt],Zt=Ot.format,oe=Ot.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Mt);const Ft=nl(Ot);if(Ft.__formatReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-z&&W>=0&&W<=S.height-V&&U.readPixels(N,W,z,V,dt.convert(Zt),dt.convert(oe),bt)}finally{const Ot=nt!==null?Ht.get(nt).__webglFramebuffer:null;yt.bindFramebuffer(U.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(S,N,W,z,V,bt,Dt,Mt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Ht.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(N>=0&&N<=S.width-z&&W>=0&&W<=S.height-V){yt.bindFramebuffer(U.FRAMEBUFFER,Ct);const Ot=S.textures[Mt],Zt=Ot.format,oe=Ot.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Mt);const Ft=nl(Ot);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ae=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ae),U.bufferData(U.PIXEL_PACK_BUFFER,bt.byteLength,U.STREAM_READ),U.readPixels(N,W,z,V,dt.convert(Zt),dt.convert(oe),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);const Ne=nt!==null?Ht.get(nt).__webglFramebuffer:null;yt.bindFramebuffer(U.FRAMEBUFFER,Ne);const we=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await wd(U,we,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ae),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,bt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ae),U.deleteSync(we),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,W=0){const z=Math.pow(2,-W),V=Math.floor(S.image.width*z),bt=Math.floor(S.image.height*z),Dt=N!==null?N.x:0,Mt=N!==null?N.y:0;Yt.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Dt,Mt,V,bt),yt.unbindTexture()},this.copyTextureToTexture=function(S,N,W=null,z=null,V=0,bt=0){let Dt,Mt,Ct,Ot,Zt,oe,Ft,ae,Ne;const we=S.isCompressedTexture?S.mipmaps[bt]:S.image;if(W!==null)Dt=W.max.x-W.min.x,Mt=W.max.y-W.min.y,Ct=W.isBox3?W.max.z-W.min.z:1,Ot=W.min.x,Zt=W.min.y,oe=W.isBox3?W.min.z:0;else{const ce=Math.pow(2,-V);Dt=Math.floor(we.width*ce),Mt=Math.floor(we.height*ce),S.isDataArrayTexture?Ct=we.depth:S.isData3DTexture?Ct=Math.floor(we.depth*ce):Ct=1,Ot=0,Zt=0,oe=0}z!==null?(Ft=z.x,ae=z.y,Ne=z.z):(Ft=0,ae=0,Ne=0);const Se=dt.convert(N.format),Ye=dt.convert(N.type);let Nt;N.isData3DTexture?(Yt.setTexture3D(N,0),Nt=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Yt.setTexture2DArray(N,0),Nt=U.TEXTURE_2D_ARRAY):(Yt.setTexture2D(N,0),Nt=U.TEXTURE_2D),yt.activeTexture(U.TEXTURE0),yt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),yt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),yt.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);const Qe=yt.getParameter(U.UNPACK_ROW_LENGTH),ue=yt.getParameter(U.UNPACK_IMAGE_HEIGHT),fn=yt.getParameter(U.UNPACK_SKIP_PIXELS),qe=yt.getParameter(U.UNPACK_SKIP_ROWS),Vs=yt.getParameter(U.UNPACK_SKIP_IMAGES);yt.pixelStorei(U.UNPACK_ROW_LENGTH,we.width),yt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,we.height),yt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ot),yt.pixelStorei(U.UNPACK_SKIP_ROWS,Zt),yt.pixelStorei(U.UNPACK_SKIP_IMAGES,oe);const Ji=S.isDataArrayTexture||S.isData3DTexture,pn=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){const ce=Ht.get(S),Ve=Ht.get(N),mi=Ht.get(ce.__renderTarget),Ae=Ht.get(Ve.__renderTarget);yt.bindFramebuffer(U.READ_FRAMEBUFFER,mi.__webglFramebuffer),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ge=0;Ge<Ct;Ge++)Ji&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.get(S).__webglTexture,V,oe+Ge),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.get(N).__webglTexture,bt,Ne+Ge)),U.blitFramebuffer(Ot,Zt,Ot+Dt,Zt+Mt,Ft,ae,Ft+Dt,ae+Mt,U.DEPTH_BUFFER_BIT,U.NEAREST);yt.bindFramebuffer(U.READ_FRAMEBUFFER,null),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||Ht.has(S)){const ce=Ht.get(S),Ve=Ht.get(N);yt.bindFramebuffer(U.READ_FRAMEBUFFER,P),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,k);for(let mi=0;mi<Ct;mi++)Ji?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ce.__webglTexture,V,oe+mi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ce.__webglTexture,V),pn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ve.__webglTexture,bt,Ne+mi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ve.__webglTexture,bt),V!==0?U.blitFramebuffer(Ot,Zt,Ot+Dt,Zt+Mt,Ft,ae,Ft+Dt,ae+Mt,U.COLOR_BUFFER_BIT,U.NEAREST):pn?U.copyTexSubImage3D(Nt,bt,Ft,ae,Ne+mi,Ot,Zt,Dt,Mt):U.copyTexSubImage2D(Nt,bt,Ft,ae,Ot,Zt,Dt,Mt);yt.bindFramebuffer(U.READ_FRAMEBUFFER,null),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else pn?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Nt,bt,Ft,ae,Ne,Dt,Mt,Ct,Se,Ye,we.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Nt,bt,Ft,ae,Ne,Dt,Mt,Ct,Se,we.data):U.texSubImage3D(Nt,bt,Ft,ae,Ne,Dt,Mt,Ct,Se,Ye,we):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,bt,Ft,ae,Dt,Mt,Se,Ye,we.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,bt,Ft,ae,we.width,we.height,Se,we.data):U.texSubImage2D(U.TEXTURE_2D,bt,Ft,ae,Dt,Mt,Se,Ye,we);yt.pixelStorei(U.UNPACK_ROW_LENGTH,Qe),yt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ue),yt.pixelStorei(U.UNPACK_SKIP_PIXELS,fn),yt.pixelStorei(U.UNPACK_SKIP_ROWS,qe),yt.pixelStorei(U.UNPACK_SKIP_IMAGES,Vs),bt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Nt),yt.unbindTexture()},this.initRenderTarget=function(S){Ht.get(S).__webglFramebuffer===void 0&&Yt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Yt.setTextureCube(S,0):S.isData3DTexture?Yt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Yt.setTexture2DArray(S,0):Yt.setTexture2D(S,0),yt.unbindTexture()},this.resetState=function(){Y=0,H=0,nt=null,yt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}const $g='"LXGW WenKai TC", "BiauKai", "DFKai-SB", "PingFang TC", "Hiragino Maru Gothic ProN", "Microsoft JhengHei", serif',Dh=16446954,Kg=6046773;let Xn=null;function hc(){if(Xn)return Xn;const s=256,t=document.createElement("canvas");t.width=s,t.height=s;const e=t.getContext("2d"),i=e.createImageData(s,s),n=i.data,r=(l,c,h)=>{let d=l*374761393+c*668265263+h*1442695041|0;return d=(d^d>>>13)*1274126177,((d^d>>>16)>>>0)/4294967295},o=(l,c,h,d)=>{const u=l*h,f=c*h,p=Math.floor(u),x=Math.floor(f),m=u-p,g=f-x,v=m*m*(3-2*m),T=g*g*(3-2*g),M=(p%h+h)%h,E=(x%h+h)%h,C=(M+1)%h,_=(E+1)%h,b=r(M,E,d),I=r(C,E,d),w=r(M,_,d),A=r(C,_,d);return b+(I-b)*v+(w-b)*T+(b-I-w+A)*v*T};for(let l=0;l<s;l++){const c=l/s;for(let h=0;h<s;h++){const d=h/s,u=o(d,c,32,11),f=o(d,c,64,29),p=o(d*1,c*.5,48,53),x=Math.min(1,Math.max(0,u*.5+f*.32+p*.18)),m=o(d,c,4,71),g=o(d,c,8,97),v=o(d,c,16,131),T=Math.min(1,Math.max(0,m*.52+g*.31+v*.17)),M=o(d,c,12,163),E=o(d,c,24,199),C=Math.min(1,Math.max(0,M*.62+E*.38)),_=(l*s+h)*4;n[_]=Math.round(x*255),n[_+1]=Math.round(T*255),n[_+2]=Math.round(C*255),n[_+3]=255}}e.putImageData(i,0,0);const a=new dn(t);return a.wrapS=Es,a.wrapT=Es,a.generateMipmaps=!1,a.minFilter=fe,a.magFilter=fe,a.needsUpdate=!0,a.userData.keepAlive=!0,Xn=a,a}function Zg(){if(Xn){try{Xn.dispose()}catch{}Xn=null}}const Jg=`
  varying vec3 vViewNormal;
  varying vec3 vWorldNormal;
  varying vec3 vViewPos;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vec4 mvPosition = viewMatrix * worldPosition;
    vViewPos = mvPosition.xyz;
    vViewNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPosition;
  }
`,Qg=`
  uniform vec3 uColor;
  uniform vec3 uPaperColor;
  uniform vec3 uInkColor;
  uniform vec3 uLightDir;
  uniform sampler2D uPaperTex;
  uniform float uOpacity;
  uniform float uInkStrength;
  uniform float uWashLift;
  uniform float uEdgePool;
  uniform float uGlow;
  uniform float uPaperScale;

  varying vec3 vViewNormal;
  varying vec3 vWorldNormal;
  varying vec3 vViewPos;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vec3 N = normalize(vViewNormal);
    vec3 V = normalize(-vViewPos);
    vec3 L = normalize(uLightDir);

    // Isotropic world-anchored Arches watercolor paper projection (zero diagonal stretch on horizontal XZ islands/cards!)
    float topBlend = smoothstep(0.45, 0.72, abs(vWorldNormal.y));
    vec2 pUv = mix(vWorldPos.xy, vWorldPos.xz, topBlend) * uPaperScale;
    vec3 texFine = texture2D(uPaperTex, pUv * 1.45).rgb;
    vec3 texWash = texture2D(uPaperTex, pUv * 0.34 + vec2(0.37, 0.21)).rgb;

    float paperTooth = texFine.r;
    float wetBlotch  = texWash.g;
    float edgeNoise  = texFine.b;

    // 1. Translucent sunlit wash: lit side stays airy & lets luminous cream cotton paper breathe through!
    float ndotl = dot(N, L) * 0.5 + 0.5;
    float washVal = smoothstep(0.14, 0.94, ndotl + (wetBlotch - 0.5) * 0.26);

    // Richer cool-shifted shadow glaze (classic transparent watercolor glazing)
    vec3 shadowPigment = uColor * vec3(0.76, 0.72, 0.81);
    vec3 paperHighlight = mix(uColor, uPaperColor, uWashLift * (0.48 + 0.52 * paperTooth));
    vec3 col = mix(shadowPigment, paperHighlight, washVal);

    // Organic wet-on-wet wash pooling + tactile cold-press cotton paper tooth
    col *= (0.91 + 0.17 * wetBlotch);
    col *= (0.94 + 0.12 * paperTooth);

    // 2. Classic Watercolor Wet-Edge Pigment Pooling (pigment concentrates along drying edge)
    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float rim = 1.0 - ndotv;
    float poolBand = smoothstep(0.32, 0.74, rim + (edgeNoise - 0.5) * 0.16);
    col = mix(col, shadowPigment * 0.9, poolBand * uEdgePool);

    // 3. Delicate Hand-Drawn Warm Sepia Picture-Book Ink Outline (organic nib-pen feel)
    float inkBand = smoothstep(0.73, 0.90, rim + (edgeNoise - 0.5) * 0.13);
    col = mix(col, uInkColor, inkBand * uInkStrength);

    // 4. Optional luminous watercolor glaze glow (lanterns, warm tram windows, golden stars, moon)
    if (uGlow > 0.001) {
      vec3 glowCol = mix(uColor, vec3(1.0, 0.97, 0.84), 0.32);
      col = mix(col, glowCol, clamp(uGlow * 0.85, 0.0, 0.95));
    }

    gl_FragColor = vec4(col, uOpacity);
  }
`;function jg(s){const t=new Vt(s),e={h:0,s:0,l:0};return t.getHSL(e),e.l>.18&&e.l<.96&&(e.s=Math.min(e.s,.72)*.92+.04,e.l=Math.min(.92,e.l*.94+.06)),t.setHSL(e.h,e.s,e.l),t}let _aReady=!1;function _aEnsure(){_aReady||(_aReady=!0,_aInit({Scene:hi,PerspectiveCamera:ei,Group:ut,Mesh:D,BufferGeometry:ni,BufferAttribute:vn,Quaternion:jn,Matrix4:Fr,Box3:Us,Texture:Ze,DataTexture:au,Raycaster:Nr,PlaneGeometry:Te,SphereGeometry:_e,CylinderGeometry:qt,ConeGeometry:ts,BoxGeometry:ge,TorusGeometry:$i,ExtrudeGeometry:Sn,Shape:Bs,ShaderMaterial:hn,MeshBasicMaterial:Me,CanvasTexture:dn,Color:Vt,Vector2:pt,Vector3:O,FrontSide:an,DoubleSide:xe,SRGBColorSpace:Oe,LinearFilter:fe}))}function ui(s,t={}){return _aEnsure(),_aMat(s,t)}function t_(s,t,e,i=48,n=38,r=-4.8,o={}){return _aEnsure(),_aSky(s,t,e,i,n,r,o)}function e_(s,{bg:t="#FFFDF7",border:e="#B69578",color:i="#523A2B",canvasW:n=256,canvasH:r=96,worldW:o=1.6,worldH:a=.6,fontSize:l=44}={}){const c=document.createElement("canvas");c.width=n,c.height=r;const h=c.getContext("2d"),d=(x,m={})=>{const g=m.bg||t,v=m.border||e,T=m.color||i;h.clearRect(0,0,n,r);const M=9,E=(r-M*2)/2;h.beginPath(),h.roundRect(M-3,M-2,n-M*2+6,r-M*2+5,E+3),h.fillStyle="rgba(138, 108, 82, 0.14)",h.fill(),h.beginPath(),h.roundRect(M,M,n-M*2,r-M*2,E),h.fillStyle=g,h.fill();const C=h.createLinearGradient(0,M,0,r-M);C.addColorStop(0,"rgba(255, 255, 255, 0.35)"),C.addColorStop(1,"rgba(196, 168, 134, 0.12)"),h.fillStyle=C,h.fill(),h.lineWidth=5,h.strokeStyle=v,h.stroke(),h.beginPath(),h.roundRect(M+5,M+5,n-(M+5)*2,r-(M+5)*2,Math.max(8,E-5)),h.lineWidth=1.6,h.strokeStyle="rgba(122, 92, 68, 0.32)",h.stroke(),h.fillStyle=T,h.font=`900 ${l}px ${$g}`,h.textAlign="center",h.textBaseline="middle",h.fillText(x,n/2,r/2+2)};d(s);const u=new dn(c);u.colorSpace=Oe,u.generateMipmaps=!1,u.minFilter=fe,u.magFilter=fe;const f=new Me({map:u,transparent:!0,depthWrite:!1,toneMapped:!1}),p=new D(new Te(o,a),f);return p.userData.updateText=(x,m)=>{d(x,m),u.needsUpdate=!0},p}function i_(s=.22){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),i=e.createRadialGradient(32,32,5,32,32,29);i.addColorStop(0,`rgba(94, 84, 112, ${s})`),i.addColorStop(.65,`rgba(94, 84, 112, ${s*.58})`),i.addColorStop(.84,`rgba(82, 72, 102, ${s*.32})`),i.addColorStop(1,"rgba(94, 84, 112, 0)"),e.fillStyle=i,e.fillRect(0,0,64,64);const n=new dn(t);return n.generateMipmaps=!1,n.minFilter=fe,n.magFilter=fe,new Me({map:n,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1})}function _t(s,t={}){return ui(s,t)}function za(s,{skyColor:t=15398138,fogNear:e=28,fogFar:i=68}={}){s.background=new Vt(t),s.fog=new Da(t,e,i);const n=new xh(16776693,13230014,1.25);n.position.set(0,20,0),s.add(n);const r=new Pr(16775138,1.2);r.position.set(10,18,12),s.add(r);const o=new Pr(13164530,.45);return o.position.set(-10,8,-10),s.add(o),{hemi:n,sun:r,rim:o}}function Br(s=.22){return i_(s)}function It(s,t,e,i=.14){const n=Math.min(i,s*.35,t*.35,e*.35),r=Math.max(.005,s/2-n),o=Math.max(.005,t/2-n),a=Math.min(n*.5,r*.8,o*.8),l=new Bs;l.moveTo(-r+a,-o),l.lineTo(r-a,-o),l.quadraticCurveTo(r,-o,r,-o+a),l.lineTo(r,o-a),l.quadraticCurveTo(r,o,r-a,o),l.lineTo(-r+a,o),l.quadraticCurveTo(-r,o,-r,o-a),l.lineTo(-r,-o+a),l.quadraticCurveTo(-r,-o,-r+a,-o);const c=Math.max(.01,e-n*2),h=new Sn(l,{depth:c,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:n,bevelThickness:n,curveSegments:4});return h.center(),h}function kr(s=.55,t=.27,e=.18){const i=new Bs;for(let r=0;r<10;r++){const o=r*Math.PI/5+Math.PI/2,a=r%2===0?s:t,l=Math.cos(o)*a,c=Math.sin(o)*a;r===0?i.moveTo(l,c):i.lineTo(l,c)}i.closePath();const n=new Sn(i,{depth:e,bevelEnabled:!0,bevelThickness:.08,bevelSize:.07,bevelSegments:3});return n.center(),n}function Ki(s=1){const _g=_ggCloud(s);if(_g)return _g;const t=new ut,e=ui(16776696,{rawColor:!0,inkStrength:.22,washLift:.52,edgePool:.22,paperColor:Dh}),i=[[0,.25,0,.72],[-.65,.05,.05,.52],[.65,.05,-.05,.54],[-.25,-.08,.35,.42],[.3,-.08,-.3,.42]],n=new _e(1,14,12);return i.forEach(([r,o,a,l])=>{const c=new D(n,e);c.position.set(r,o,a),c.scale.set(l*1.05,l*.88,l),t.add(c)}),t.scale.setScalar(s),t}function zs(s=1,t=7788146){const _g=_ggTree(s,t);if(_g)return _g;const e=new ut,i=_t(11564360),n=_t(t),r=_t(16737394,{}),o=new D(new qt(.14,.2,.72,14),i);o.position.y=.36,o.castShadow=!0,o.receiveShadow=!0,e.add(o);const a=new _e(1,14,12);return[[0,1.05,0,.46],[-.3,.86,.14,.34],[.3,.86,-.1,.34],[.05,.86,-.28,.32],[-.08,.88,.3,.3]].forEach(([l,c,h,d])=>{const u=new D(a,n);u.position.set(l,c,h),u.scale.setScalar(d),u.castShadow=!0,u.receiveShadow=!0,e.add(u)}),[[-.26,.96,.32],[.32,1.02,.2],[.02,1.24,.3]].forEach(([l,c,h])=>{const d=new D(a,r);d.position.set(l,c,h),d.scale.setScalar(.1),d.castShadow=!0,e.add(d)}),e.scale.setScalar(s),e}class pi{constructor(t,e=90){this.group=new ut,t.add(this.group),this.starGeo=kr(.16,.08,.05),this.dotGeo=new _e(.11,10,8),this.palette=[15235724,15911012,8175072,11440089,8307844,15440738,16775398],this.mats=this.palette.map(i=>ui(i,{glow:.22,inkStrength:.42,washLift:.35})),this.pool=[],this.active=[];for(let i=0;i<e;i++){const n=i%2===0,r=new D(n?this.starGeo:this.dotGeo,this.mats[i%this.mats.length]);r.visible=!1,this.group.add(r),this.pool.push({mesh:r,vx:0,vy:0,vz:0,vrx:0,vry:0,life:0,maxLife:1,baseScale:1})}}burst(t,e,i,{count:n=18,speed:r=4.5,upBoost:o=4.2,scale:a=1}={}){for(let l=0;l<n;l++){const c=this.pool.length>0?this.pool.pop():this.active.shift();if(!c)break;const h=Math.PI*2*l/n+(Math.random()-.5)*.4,d=r*(.45+Math.random()*.75);c.mesh.position.set(t,e,i),c.mesh.rotation.set(Math.random()*6,Math.random()*6,0),c.baseScale=a*(.7+Math.random()*.65),c.mesh.scale.setScalar(c.baseScale),c.mesh.visible=!0,c.vx=Math.cos(h)*d,c.vz=Math.sin(h)*d,c.vy=o*(.6+Math.random()*.7),c.vrx=(Math.random()-.5)*9,c.vry=(Math.random()-.5)*9,c.life=0,c.maxLife=.75+Math.random()*.45,this.active.push(c)}}update(t){for(let e=this.active.length-1;e>=0;e--){const i=this.active[e];i.life+=t;const n=i.life/i.maxLife;if(n>=1){i.mesh.visible=!1,this.active.splice(e,1),this.pool.push(i);continue}i.vy-=11.5*t,i.mesh.position.x+=i.vx*t,i.mesh.position.y+=i.vy*t,i.mesh.position.z+=i.vz*t,i.mesh.rotation.x+=i.vrx*t,i.mesh.rotation.y+=i.vry*t;const r=i.baseScale*(n>.6?Math.max(.01,(1-n)/.4):1);i.mesh.scale.setScalar(r)}}}function De(s){if(!s)return;const t=new Set,e=new Set,i=new Set,n=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap"];s.traverse(r=>{r.userData?.rig&&_aUnreg(r.userData.rig),r.geometry&&!r.geometry.userData?.keepAlive&&!t.has(r.geometry)&&(t.add(r.geometry),r.geometry.dispose()),r.material&&(Array.isArray(r.material)?r.material:[r.material]).forEach(a=>{if(!(!a||e.has(a))){e.add(a);for(const l of n){const c=a[l];c&&!c.userData?.keepAlive&&!i.has(c)&&(i.add(c),c.dispose())}!a.userData?.keepAlive&&a.dispose()}}),r.shadow&&(r.shadow.map&&(r.shadow.map.dispose(),r.shadow.map=null),r.shadow.mapPass&&(r.shadow.mapPass.dispose(),r.shadow.mapPass=null))})}const Ih={bear:{sharedKey:"bearIdle",url:"./assets/bear-idle.webp"},bear_open:{sharedKey:"bearOpen",url:"./assets/bear-open.webp"},bear_happy:{sharedKey:"bearHappy",url:"./assets/bear-happy.webp"},cat:{sharedKey:"cat",url:"./assets/animal-cat.webp"},dog:{sharedKey:"dog",url:"./assets/animal-dog.webp"},frog:{sharedKey:"frog",url:"./assets/animal-frog.webp"},duck:{sharedKey:"duck",url:"./assets/animal-duck.webp"},bunny:{sharedKey:"bunny",url:"./assets/animal-bunny.webp"},strawberry:{sharedKey:"foodStrawberry",url:"./assets/food-strawberry.webp"},apple:{sharedKey:"foodApple",url:"./assets/food-apple.webp"},banana:{sharedKey:"foodBanana",url:"./assets/food-banana.webp"},watermelon:{sharedKey:"foodWatermelon",url:"./assets/food-watermelon.webp"},cupcake:{sharedKey:"foodCupcake",url:"./assets/food-cupcake.webp"},cookie:{sharedKey:"foodCookie",url:"./assets/food-cookie.webp"},sun:{sharedKey:"sun",url:"./assets/sun.webp"},tree:{sharedKey:"spotTree",url:"./assets/spot-tree.webp"},barn:{sharedKey:"spotBarn",url:"./assets/spot-barn.webp"},bush:{sharedKey:"spotBush",url:"./assets/spot-bush.webp"},cloud:{sharedKey:"spotCloud",url:"./assets/spot-cloud.webp"},gift:{sharedKey:"spotGift",url:"./assets/spot-gift.webp"},mushroom:{sharedKey:"spotMushroom",url:"./assets/spot-mushroom.webp"}};let Fh={};const ga=new Map,pr=new Map,Gn=new Map,vs=new Map,Ms=new Map,ys=new Map,Ss=new Map;function n_(s={}){Fh=s||{}}function zr(s){const t=Ih[s];if(!t)return null;const e=ga.get(s);if(e&&e.complete&&e.naturalWidth>0)return e;const i=Fh[t.sharedKey];return i&&i.complete&&i.naturalWidth>0?(ga.set(s,i),i):null}function Ga(s,t){const e=zr(s);if(e){t(e);return}const i=Ih[s];if(!i)return;let n=pr.get(s);if(n)n.callbacks.push(t);else{const r=[t],o=new Image;o.decoding="async",o.onload=()=>{ga.set(s,o),pr.delete(s);for(const a of r)try{a(o)}catch(l){console.error("Popup image callback failed:",s,l)}},o.onerror=()=>{pr.delete(s)},n={img:o,callbacks:r},pr.set(s,n),o.src=i.url}}function Nh(s){for(const t of s)zr(t)||Ga(t,()=>{})}function Jn(s){const t=new dn(s);return t.colorSpace=Oe,t.generateMipmaps=!1,t.minFilter=fe,t.magFilter=fe,t.needsUpdate=!0,t.userData.keepAlive=!0,t}function dc(s,t,e){const i=s.width,n=s.getContext("2d"),r=t.getContext("2d");if(n.clearRect(0,0,i,i),r.clearRect(0,0,i,i),!e||!e.naturalWidth)return;const o=i*.82,a=Math.min(o/e.naturalWidth,o/e.naturalHeight),l=e.naturalWidth*a,c=e.naturalHeight*a,h=(i-l)/2,d=(i-c)/2,u=document.createElement("canvas");u.width=i,u.height=i,u.getContext("2d").drawImage(e,h,d,l,c);const p=document.createElement("canvas");p.width=i,p.height=i;const x=p.getContext("2d");x.drawImage(u,0,0),x.globalCompositeOperation="source-in",x.fillStyle="#FFFDF7",x.fillRect(0,0,i,i);const m=document.createElement("canvas");m.width=i,m.height=i;const g=m.getContext("2d");g.drawImage(u,0,0),g.globalCompositeOperation="source-in",g.fillStyle="rgba(136, 108, 84, 0.42)",g.fillRect(0,0,i,i);const v=12,T=i*.028,M=i*.022;for(let _=0;_<v;_++){const b=_*Math.PI*2/v;n.drawImage(m,Math.cos(b)*T,Math.sin(b)*T)}for(let _=0;_<v;_++){const b=_*Math.PI*2/v;n.drawImage(p,Math.cos(b)*M,Math.sin(b)*M)}n.drawImage(e,h,d,l,c);const E=document.createElement("canvas");E.width=i,E.height=i;const C=E.getContext("2d");C.drawImage(u,0,0),C.globalCompositeOperation="source-in",C.fillStyle="rgba(104, 80, 62, 0.28)",C.fillRect(0,0,i,i),r.globalAlpha=.85;for(let _=0;_<8;_++){const b=_*Math.PI*2/8;r.drawImage(E,Math.cos(b)*(M*1.1),Math.sin(b)*(M*1.1))}r.globalAlpha=1}function Uh(s){if(Gn.has(s))return Gn.get(s);const t=256,e=document.createElement("canvas");e.width=t,e.height=t;const i=document.createElement("canvas");i.width=t,i.height=t;const n=Jn(e),r=Jn(i),o={frontTex:n,shadowTex:r};Gn.set(s,o);const a=zr(s);return a?(dc(e,i,a),n.needsUpdate=!0,r.needsUpdate=!0):Ga(s,l=>{Gn.get(s)===o&&(dc(e,i,l),n.needsUpdate=!0,r.needsUpdate=!0)}),o}function Gr(s,t=1){return _aEnsure(),_aAsset(s,t)}function s_(s=1){return _aEnsure(),_aBear(s)}function uc(s,t,e){const i=s.width,n=s.getContext("2d");if(n.clearRect(0,0,i,i),!t||!t.naturalWidth)return;const r=i*.82,o=Math.min(r/t.naturalWidth,r/t.naturalHeight),a=t.naturalWidth*o,l=t.naturalHeight*o,c=(i-a)/2,h=(i-l)/2;n.drawImage(t,c,h,a,l),n.globalCompositeOperation="source-in";const d=new Vt(e),u=Math.round(d.r*255),f=Math.round(d.g*255),p=Math.round(d.b*255),x=n.createRadialGradient(i*.42,i*.38,i*.08,i*.5,i*.52,i*.52);x.addColorStop(0,`rgba(${Math.min(255,u+32)}, ${Math.min(255,f+26)}, ${Math.min(255,p+36)}, 0.78)`),x.addColorStop(.65,`rgba(${u}, ${f}, ${p}, 0.88)`),x.addColorStop(1,`rgba(${Math.max(0,u-24)}, ${Math.max(0,f-22)}, ${Math.max(0,p-18)}, 0.94)`),n.fillStyle=x,n.fillRect(0,0,i,i),n.globalCompositeOperation="source-atop";const m=[[.34,.36,.24,`rgba(${Math.min(255,u+48)}, ${Math.min(255,f+42)}, ${Math.min(255,p+52)}, 0.25)`],[.66,.62,.28,`rgba(${Math.max(0,u-28)}, ${Math.max(0,f-24)}, ${Math.max(0,p-16)}, 0.26)`],[.52,.28,.22,`rgba(${Math.min(255,u+24)}, ${Math.min(255,f+16)}, ${Math.min(255,p+38)}, 0.22)`]];for(const[g,v,T,M]of m){const E=n.createRadialGradient(g*i,v*i,4,g*i,v*i,T*i);E.addColorStop(0,M),E.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=E,n.fillRect(0,0,i,i)}n.globalCompositeOperation="source-over"}function r_(s,t=1,e=6049658){return _aEnsure(),_aSil(s,t,e)}function o_(s,t){const e=`${s}_${t?"f":"c"}`;if(Ms.has(e))return Ms.get(e);const i=256,n=document.createElement("canvas");n.width=i,n.height=i;const r=n.getContext("2d"),o=i/2,a=i/2,l=i*.44,c=new Vt(s),h={h:0,s:0,l:0};c.getHSL(h);const d=new Vt().setHSL(h.h,Math.min(.68,h.s*.85),.72),u=new Vt().setHSL((h.h+.28)%1,.62,.74),f=new Vt().setHSL((h.h+.62)%1,.66,.76),p=(v,T)=>`rgba(${Math.round(v.r*255)}, ${Math.round(v.g*255)}, ${Math.round(v.b*255)}, ${T})`;r.save(),r.beginPath(),r.arc(o,a,l,0,Math.PI*2),r.clip();const x=r.createRadialGradient(o-l*.2,a-l*.24,l*.12,o,a,l);x.addColorStop(0,"rgba(255, 253, 248, 0.26)"),x.addColorStop(.58,p(d,.22)),x.addColorStop(.84,p(d,.56)),x.addColorStop(1,p(u,.72)),r.fillStyle=x,r.fillRect(0,0,i,i);const m=[[o-l*.46,a-l*.34,l*.72,d,.58],[o+l*.48,a-l*.14,l*.68,u,.52],[o-l*.08,a+l*.52,l*.74,f,.54],[o+l*.28,a+l*.44,l*.54,d,.42]];for(const[v,T,M,E,C]of m){const _=r.createRadialGradient(v,T,M*.06,v,T,M);_.addColorStop(0,p(E,C)),_.addColorStop(.62,p(E,C*.52)),_.addColorStop(1,p(E,0)),r.fillStyle=_,r.fillRect(0,0,i,i)}if(r.strokeStyle="rgba(255, 254, 250, 0.88)",r.lineCap="round",r.lineWidth=10,r.beginPath(),r.arc(o,a,l*.78,Math.PI*1.13,Math.PI*1.38),r.stroke(),r.lineWidth=5,r.strokeStyle="rgba(255, 254, 250, 0.72)",r.beginPath(),r.arc(o,a,l*.78,Math.PI*1.44,Math.PI*1.49),r.stroke(),r.lineWidth=6,r.strokeStyle="rgba(255, 252, 244, 0.48)",r.beginPath(),r.arc(o,a,l*.82,Math.PI*.16,Math.PI*.42),r.stroke(),t){const v=r.createRadialGradient(o-l*.3,a+l*.1,1,o-l*.3,a+l*.1,l*.15);v.addColorStop(0,"rgba(232, 134, 148, 0.52)"),v.addColorStop(1,"rgba(232, 134, 148, 0)"),r.fillStyle=v,r.fillRect(0,0,i,i);const T=r.createRadialGradient(o+l*.3,a+l*.1,1,o+l*.3,a+l*.1,l*.15);T.addColorStop(0,"rgba(232, 134, 148, 0.52)"),T.addColorStop(1,"rgba(232, 134, 148, 0)"),r.fillStyle=T,r.fillRect(0,0,i,i),r.fillStyle="#5C4435",r.beginPath(),r.arc(o-l*.18,a+l*.01,l*.045,0,Math.PI*2),r.arc(o+l*.18,a+l*.01,l*.045,0,Math.PI*2),r.fill(),r.strokeStyle="#5C4435",r.lineWidth=3.2,r.lineCap="round",r.beginPath(),r.arc(o,a+l*.05,l*.11,Math.PI*.18,Math.PI*.82),r.stroke()}r.restore(),r.beginPath(),r.arc(o,a,l,0,Math.PI*2),r.lineWidth=2.6,r.strokeStyle="rgba(108, 84, 68, 0.58)",r.stroke(),r.beginPath(),r.arc(o+.8,a-.6,l-2.2,.1,Math.PI*1.9),r.lineWidth=1.2,r.strokeStyle="rgba(130, 102, 84, 0.28)",r.stroke();const g=Jn(n);return Ms.set(e,g),g}function a_(s){if(ys.has(s))return ys.get(s);const t=128,e=document.createElement("canvas");e.width=t,e.height=t;const i=e.getContext("2d"),n=t/2,r=t/2;if(s==="star"){i.save(),i.translate(n,r),i.beginPath();for(let l=0;l<10;l++){const c=l*Math.PI/5-Math.PI/2,h=l%2===0?44:21,d=Math.cos(c)*h,u=Math.sin(c)*h;l===0?i.moveTo(d,u):i.lineTo(d,u)}i.closePath();const a=i.createRadialGradient(-8,-10,4,0,0,46);a.addColorStop(0,"#FFF8D8"),a.addColorStop(.55,"#F5CD64"),a.addColorStop(1,"#D49A35"),i.fillStyle=a,i.fill(),i.lineJoin="round",i.lineWidth=3.2,i.strokeStyle="#6B503B",i.stroke(),i.restore()}else if(s==="heart"){i.save(),i.translate(n,r+4);const a=36;i.beginPath(),i.moveTo(0,a*.86),i.bezierCurveTo(-a*1.42,-a*.02,-a*.9,-a*1.18,0,-a*.36),i.bezierCurveTo(a*.9,-a*1.18,a*1.42,-a*.02,0,a*.86),i.closePath();const l=i.createRadialGradient(-10,-14,4,0,0,46);l.addColorStop(0,"#FFE4EA"),l.addColorStop(.58,"#EC8A9C"),l.addColorStop(1,"#C95E72"),i.fillStyle=l,i.fill(),i.lineWidth=3.2,i.strokeStyle="#6B503B",i.stroke(),i.restore()}else{for(let a=0;a<5;a++){const l=a*Math.PI*2/5-Math.PI/2,c=n+Math.cos(l)*20,h=r+Math.sin(l)*20,d=i.createRadialGradient(c-3,h-3,2,c,h,19);d.addColorStop(0,"#FFF2F6"),d.addColorStop(.65,"#F2A3B8"),d.addColorStop(1,"#D67690"),i.beginPath(),i.ellipse(c,h,16,13,l,0,Math.PI*2),i.fillStyle=d,i.fill(),i.lineWidth=2.2,i.strokeStyle="rgba(107, 80, 59, 0.72)",i.stroke()}i.beginPath(),i.arc(n,r,12,0,Math.PI*2),i.fillStyle="#F5CF64",i.fill(),i.lineWidth=2.4,i.strokeStyle="#6B503B",i.stroke()}const o=Jn(e);return ys.set(s,o),o}function l_(s,t=.75,e=null){return _aEnsure(),_aBub(s,t,e)}function zn(s){if(Ss.has(s))return Ss.get(s);const t=128,e=document.createElement("canvas");e.width=t,e.height=t;const i=e.getContext("2d"),n=t/2,r=t/2;if(s==="bloom"){const a=[[0,0,42,.85],[-10,-8,30,.55],[13,-5,28,.52],[-6,12,29,.52],[11,10,26,.48]];for(const[c,h,d,u]of a){const f=i.createRadialGradient(n+c-4,r+h-4,2,n+c,r+h,d);f.addColorStop(0,`rgba(255,255,255,${u*.65})`),f.addColorStop(.55,`rgba(255,255,255,${u*.88})`),f.addColorStop(.84,`rgba(245,242,238,${u})`),f.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=f,i.beginPath(),i.arc(n+c,r+h,d,0,Math.PI*2),i.fill()}const l=[[n+38,r-28,4.5],[n-40,r+22,3.8],[n+28,r+36,3.2],[n-32,r-34,3]];i.fillStyle="rgba(255,255,255,0.72)";for(const[c,h,d]of l)i.beginPath(),i.arc(c,h,d,0,Math.PI*2),i.fill()}else if(s==="star"){const a=i.createRadialGradient(n,r,4,n,r,56);a.addColorStop(0,"rgba(255,255,255,0.72)"),a.addColorStop(.45,"rgba(255,255,255,0.28)"),a.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=a,i.fillRect(0,0,t,t),i.save(),i.translate(n,r),i.beginPath();for(let c=0;c<10;c++){const h=c*Math.PI/5-Math.PI/2,d=c%2===0?42:18,u=Math.cos(h)*d,f=Math.sin(h)*d;c===0?i.moveTo(u,f):i.lineTo(u,f)}i.closePath();const l=i.createRadialGradient(-4,-6,3,0,0,44);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.68,"rgba(255,252,244,0.92)"),l.addColorStop(1,"rgba(240,234,220,0.85)"),i.fillStyle=l,i.fill(),i.lineJoin="round",i.lineWidth=2.6,i.strokeStyle="rgba(255,248,225,0.85)",i.stroke(),i.restore()}else if(s==="flower"){for(let l=0;l<5;l++){const c=l*Math.PI*2/5-Math.PI/2,h=n+Math.cos(c)*23,d=r+Math.sin(c)*23,u=i.createRadialGradient(h-3,d-3,2,h,d,24);u.addColorStop(0,"rgba(255,255,255,0.68)"),u.addColorStop(.62,"rgba(255,252,250,0.92)"),u.addColorStop(.9,"rgba(242,235,235,0.98)"),u.addColorStop(1,"rgba(255,255,255,0)"),i.beginPath(),i.ellipse(h,d,21,16,c,0,Math.PI*2),i.fillStyle=u,i.fill(),i.lineWidth=1.5,i.strokeStyle="rgba(255,255,255,0.55)",i.stroke()}const a=i.createRadialGradient(n,r,2,n,r,14);a.addColorStop(0,"rgba(255,250,210,1)"),a.addColorStop(.7,"rgba(255,230,130,0.92)"),a.addColorStop(1,"rgba(255,220,120,0)"),i.fillStyle=a,i.beginPath(),i.arc(n,r,14,0,Math.PI*2),i.fill()}else if(s==="splash"){const a=i.createRadialGradient(n,r,3,n,r,56);a.addColorStop(0,"rgba(255,255,255,0.95)"),a.addColorStop(.36,"rgba(255,253,246,0.56)"),a.addColorStop(.75,"rgba(255,250,240,0.16)"),a.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=a,i.fillRect(0,0,t,t),i.strokeStyle="rgba(255,255,255,0.88)",i.lineCap="round";for(let l=0;l<12;l++){const c=l*Math.PI*2/12+l%2*.08,h=14+l%3*4,d=44+l%2*14;i.lineWidth=l%2===0?3.5:2.2,i.beginPath(),i.moveTo(n+Math.cos(c)*h,r+Math.sin(c)*h),i.lineTo(n+Math.cos(c)*d,r+Math.sin(c)*d),i.stroke(),i.fillStyle="rgba(255,255,255,0.9)",i.beginPath(),i.arc(n+Math.cos(c)*(d+4),r+Math.sin(c)*(d+4),l%2===0?3.4:2.2,0,Math.PI*2),i.fill()}}else if(s==="moon"){const a=i.createRadialGradient(n,r,10,n,r,60);a.addColorStop(0,"rgba(255, 240, 178, 0.42)"),a.addColorStop(.65,"rgba(246, 218, 134, 0.14)"),a.addColorStop(1,"rgba(246, 218, 134, 0)"),i.fillStyle=a,i.fillRect(0,0,t,t),i.save(),i.translate(n,r),i.beginPath(),i.moveTo(18,-42),i.bezierCurveTo(-40,-38,-42,40,20,42),i.bezierCurveTo(-12,26,-12,-26,18,-42),i.closePath();const l=i.createRadialGradient(-14,-10,4,-4,0,50);l.addColorStop(0,"#FFF8D6"),l.addColorStop(.55,"#F5D274"),l.addColorStop(1,"#D6A13C"),i.fillStyle=l,i.fill(),i.lineWidth=2.8,i.strokeStyle="#6E5038",i.lineJoin="round",i.stroke(),i.strokeStyle="#5E4432",i.lineWidth=2.4,i.lineCap="round",i.beginPath(),i.arc(-14,-4,4.2,Math.PI*1.1,Math.PI*1.9),i.stroke(),i.beginPath(),i.arc(-2,-4,4.2,Math.PI*1.1,Math.PI*1.9),i.stroke(),i.beginPath(),i.arc(-8,4,5,Math.PI*.15,Math.PI*.85),i.stroke(),i.fillStyle="rgba(235, 146, 152, 0.52)",i.beginPath(),i.ellipse(-20,3,4.5,2.8,0,0,Math.PI*2),i.ellipse(4,3,4.5,2.8,0,0,Math.PI*2),i.fill(),i.restore()}const o=Jn(e);return Ss.set(s,o),o}function c_(){for(const{frontTex:s,shadowTex:t}of Gn.values()){try{s.dispose()}catch{}try{t.dispose()}catch{}}Gn.clear();for(const s of vs.values())try{s.dispose()}catch{}vs.clear();for(const s of Ms.values())try{s.dispose()}catch{}Ms.clear();for(const s of ys.values())try{s.dispose()}catch{}ys.clear();for(const s of Ss.values())try{s.dispose()}catch{}Ss.clear(),_aDispShd()}const rt="#5E4636",fc={star:`
    <path d="M12 2.4 L14.8 8.3 L21.2 9.1 L16.5 13.6 L17.7 20 L12 16.9 L6.3 20 L7.5 13.6 L2.8 9.1 L9.2 8.3 Z" fill="#F2C864" fill-opacity="0.82" stroke="${rt}" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M12 4.6 L13.8 8.4 L11.4 10.6 Z" fill="#FFFDF5" fill-opacity="0.55"/>
  `,sparkle:`
    <path d="M12 2.2 Q12.8 9.2 19.8 10 Q12.8 10.8 12 17.8 Q11.2 10.8 4.2 10 Q11.2 9.2 12 2.2 Z" fill="#F2CD6B" fill-opacity="0.86" stroke="${rt}" stroke-width="1.35" stroke-linejoin="round"/>
    <circle cx="18.2" cy="17.5" r="2.1" fill="#E8939E" fill-opacity="0.78" stroke="${rt}" stroke-width="1.1"/>
    <circle cx="5.4" cy="4.8" r="1.4" fill="#8BC4DE" fill-opacity="0.82" stroke="${rt}" stroke-width="1"/>
  `,celebrate:`
    <path d="M5 19.5 L8.6 8.4 L15.6 15.4 Z" fill="#F2C864" fill-opacity="0.84" stroke="${rt}" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M7.8 11.4 L12.6 16.2" stroke="#D97C84" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="15.8" cy="6.2" r="1.8" fill="#E68A84" fill-opacity="0.85" stroke="${rt}" stroke-width="1"/>
    <circle cx="19.6" cy="10.4" r="1.5" fill="#7FBBD9" fill-opacity="0.85" stroke="${rt}" stroke-width="1"/>
    <path d="M11.8 4.2 Q13.2 6.8 11.4 8.2" fill="none" stroke="#85BD82" stroke-width="1.5" stroke-linecap="round"/>
  `,heart:`
    <path d="M12 19.6 C7 16.2 3.5 12.8 3.5 8.8 C3.5 5.9 5.8 4 8.4 4 C10.1 4 11.3 4.9 12 6.2 C12.7 4.9 13.9 4 15.6 4 C18.2 4 20.5 5.9 20.5 8.8 C20.5 12.8 17 16.2 12 19.6 Z" fill="#E6858D" fill-opacity="0.85" stroke="${rt}" stroke-width="1.5" stroke-linejoin="round"/>
    <ellipse cx="8.2" cy="8.2" rx="1.6" ry="1.1" transform="rotate(-28 8.2 8.2)" fill="#FFFDF7" fill-opacity="0.65"/>
  `,puzzle:`
    <rect x="4" y="4" width="7.5" height="7.5" rx="2.4" fill="#E88D86" fill-opacity="0.82" stroke="${rt}" stroke-width="1.4"/>
    <circle cx="16.2" cy="7.8" r="3.8" fill="#82BDD9" fill-opacity="0.82" stroke="${rt}" stroke-width="1.4"/>
    <path d="M7.8 12.8 L11.5 19.6 L4 19.6 Z" fill="#92C789" fill-opacity="0.84" stroke="${rt}" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M16.2 12.8 L17.4 15.4 L20.2 15.8 L18.2 17.6 L18.7 20.2 L16.2 18.8 L13.7 20.2 L14.2 17.6 L12.2 15.8 L15 15.4 Z" fill="#F0C76B" fill-opacity="0.86" stroke="${rt}" stroke-width="1.2" stroke-linejoin="round"/>
  `,sizes:`
    <circle cx="7.4" cy="14" r="4.8" fill="#DBA674" fill-opacity="0.82" stroke="${rt}" stroke-width="1.4"/>
    <circle cx="5.2" cy="9.4" r="1.8" fill="#DBA674" fill-opacity="0.82" stroke="${rt}" stroke-width="1.3"/>
    <circle cx="9.6" cy="9.4" r="1.8" fill="#DBA674" fill-opacity="0.82" stroke="${rt}" stroke-width="1.3"/>
    <circle cx="15.2" cy="15.2" r="3.4" fill="#E8BF86" fill-opacity="0.86" stroke="${rt}" stroke-width="1.3"/>
    <circle cx="13.7" cy="12" r="1.3" fill="#E8BF86" fill-opacity="0.86" stroke="${rt}" stroke-width="1.2"/>
    <circle cx="16.8" cy="12" r="1.3" fill="#E8BF86" fill-opacity="0.86" stroke="${rt}" stroke-width="1.2"/>
    <circle cx="20.4" cy="16.6" r="2.1" fill="#F2D7A8" fill-opacity="0.9" stroke="${rt}" stroke-width="1.2"/>
  `,tram:`
    <path d="M12 2.8 L9.2 5.4 L14.8 5.4 Z" fill="none" stroke="${rt}" stroke-width="1.2" stroke-linejoin="round"/>
    <rect x="4" y="6.2" width="16" height="11" rx="3" fill="#FAF0DA" stroke="${rt}" stroke-width="1.4"/>
    <path d="M4 12.4 H20 V15.2 C20 16.4 19 17.2 17.8 17.2 H6.2 C5 17.2 4 16.4 4 15.2 Z" fill="#DE766A" fill-opacity="0.85" stroke="${rt}" stroke-width="1.3"/>
    <rect x="6.2" y="8" width="4.6" height="3.2" rx="0.8" fill="#F7DC88" stroke="${rt}" stroke-width="1"/>
    <rect x="13.2" y="8" width="4.6" height="3.2" rx="0.8" fill="#F7DC88" stroke="${rt}" stroke-width="1"/>
    <circle cx="8" cy="18.6" r="1.8" fill="#63534A" stroke="${rt}" stroke-width="1.1"/>
    <circle cx="16" cy="18.6" r="1.8" fill="#63534A" stroke="${rt}" stroke-width="1.1"/>
  `,paw:`
    <ellipse cx="12" cy="15.2" rx="4.6" ry="3.8" fill="#B59FD1" fill-opacity="0.82" stroke="${rt}" stroke-width="1.4"/>
    <circle cx="6.2" cy="10.4" r="2.1" fill="#B59FD1" fill-opacity="0.82" stroke="${rt}" stroke-width="1.3"/>
    <circle cx="10" cy="7.6" r="2.1" fill="#B59FD1" fill-opacity="0.82" stroke="${rt}" stroke-width="1.3"/>
    <circle cx="14.2" cy="7.6" r="2.1" fill="#B59FD1" fill-opacity="0.82" stroke="${rt}" stroke-width="1.3"/>
    <circle cx="17.8" cy="10.4" r="2.1" fill="#B59FD1" fill-opacity="0.82" stroke="${rt}" stroke-width="1.3"/>
  `,bubble:`
    <circle cx="10.5" cy="12.5" r="6.6" fill="#9BD1E8" fill-opacity="0.48" stroke="${rt}" stroke-width="1.4"/>
    <path d="M7.2 9.4 A4.2 4.2 0 0 1 11.4 7.6" fill="none" stroke="#FFFDF7" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="17.4" cy="7.4" r="3.4" fill="#F0B0C4" fill-opacity="0.54" stroke="${rt}" stroke-width="1.3"/>
    <circle cx="17.6" cy="17.4" r="2.2" fill="#F4D884" fill-opacity="0.58" stroke="${rt}" stroke-width="1.2"/>
  `,peek:`
    <path d="M4.2 17.6 C4 12.6 7.4 10.6 9.8 11.6 C11 8.8 15 8.8 16.2 11.6 C18.8 11 20.6 13.6 19.8 17.6 Z" fill="#96C78B" fill-opacity="0.82" stroke="${rt}" stroke-width="1.4" stroke-linejoin="round"/>
    <circle cx="10.4" cy="7.4" r="1.5" fill="#E8A972" stroke="${rt}" stroke-width="1.1"/>
    <circle cx="13.8" cy="7.4" r="1.5" fill="#E8A972" stroke="${rt}" stroke-width="1.1"/>
    <circle cx="12" cy="9.6" r="3" fill="#E8A972" fill-opacity="0.9" stroke="${rt}" stroke-width="1.3"/>
    <circle cx="11.1" cy="9.4" r="0.6" fill="${rt}"/>
    <circle cx="12.9" cy="9.4" r="0.6" fill="${rt}"/>
  `,bear:`
    <circle cx="6.6" cy="7.2" r="2.7" fill="#D99F6C" fill-opacity="0.86" stroke="${rt}" stroke-width="1.4"/>
    <circle cx="17.4" cy="7.2" r="2.7" fill="#D99F6C" fill-opacity="0.86" stroke="${rt}" stroke-width="1.4"/>
    <circle cx="12" cy="13" r="6.8" fill="#E0AB79" fill-opacity="0.88" stroke="${rt}" stroke-width="1.5"/>
    <ellipse cx="12" cy="14.6" rx="2.7" ry="2.1" fill="#FFF4DE"/>
    <circle cx="9.6" cy="11.8" r="0.95" fill="${rt}"/>
    <circle cx="14.4" cy="11.8" r="0.95" fill="${rt}"/>
    <ellipse cx="12" cy="13.6" rx="1.1" ry="0.75" fill="${rt}"/>
    <circle cx="7.8" cy="13.8" r="1.2" fill="#E68B94" fill-opacity="0.58"/>
    <circle cx="16.2" cy="13.8" r="1.2" fill="#E68B94" fill-opacity="0.58"/>
  `,rainbow:`
    <path d="M3.5 17.5 A8.5 8.5 0 0 1 20.5 17.5" fill="none" stroke="#E58585" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M6.2 17.5 A5.8 5.8 0 0 1 17.8 17.5" fill="none" stroke="#F0C869" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M8.8 17.5 A3.2 3.2 0 0 1 15.2 17.5" fill="none" stroke="#7EB8D4" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M3.2 17.8 A8.8 8.8 0 0 1 20.8 17.8" fill="none" stroke="${rt}" stroke-width="0.9" stroke-linecap="round" opacity="0.55"/>
  `,flower:`
    <circle cx="12" cy="6.6" r="3.1" fill="#F0A5B6" fill-opacity="0.86" stroke="${rt}" stroke-width="1.2"/>
    <circle cx="17.1" cy="10.3" r="3.1" fill="#F0A5B6" fill-opacity="0.86" stroke="${rt}" stroke-width="1.2"/>
    <circle cx="15.2" cy="16.3" r="3.1" fill="#F0A5B6" fill-opacity="0.86" stroke="${rt}" stroke-width="1.2"/>
    <circle cx="8.8" cy="16.3" r="3.1" fill="#F0A5B6" fill-opacity="0.86" stroke="${rt}" stroke-width="1.2"/>
    <circle cx="6.9" cy="10.3" r="3.1" fill="#F0A5B6" fill-opacity="0.86" stroke="${rt}" stroke-width="1.2"/>
    <circle cx="12" cy="12" r="2.7" fill="#F5D26B" stroke="${rt}" stroke-width="1.2"/>
  `,firework:`
    <circle cx="12" cy="12" r="2.2" fill="#F5D26B" stroke="${rt}" stroke-width="1.1"/>
    <path d="M12 3.2 V7.4 M12 16.6 V20.8 M3.2 12 H7.4 M16.6 12 H20.8" stroke="#F0C66B" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M5.8 5.8 L8.6 8.6 M15.4 15.4 L18.2 18.2 M18.2 5.8 L15.4 8.6 M8.6 15.4 L5.8 18.2" stroke="#E894A8" stroke-width="1.7" stroke-linecap="round"/>
    <circle cx="12" cy="3" r="1.2" fill="#8CC4DE"/>
    <circle cx="21" cy="12" r="1.2" fill="#9BD192"/>
    <circle cx="12" cy="21" r="1.2" fill="#E894A8"/>
    <circle cx="3" cy="12" r="1.2" fill="#C4A6E0"/>
  `,bee:`
    <ellipse cx="9.6" cy="7.4" rx="2.8" ry="2.1" transform="rotate(-24 9.6 7.4)" fill="#EAF5FC" fill-opacity="0.9" stroke="${rt}" stroke-width="1.2"/>
    <ellipse cx="14.4" cy="7.4" rx="2.8" ry="2.1" transform="rotate(24 14.4 7.4)" fill="#EAF5FC" fill-opacity="0.9" stroke="${rt}" stroke-width="1.2"/>
    <ellipse cx="12" cy="13.4" rx="6.2" ry="4.6" fill="#F2CB63" fill-opacity="0.92" stroke="${rt}" stroke-width="1.4"/>
    <path d="M10.2 9.1 V17.7 M13.8 9.1 V17.7" stroke="${rt}" stroke-width="1.8"/>
    <circle cx="8" cy="12.6" r="0.8" fill="${rt}"/>
  `,tiger:`
    <circle cx="6.6" cy="7.2" r="2.5" fill="#E6A463" stroke="${rt}" stroke-width="1.3"/>
    <circle cx="17.4" cy="7.2" r="2.5" fill="#E6A463" stroke="${rt}" stroke-width="1.3"/>
    <circle cx="12" cy="13" r="6.6" fill="#EDA965" fill-opacity="0.9" stroke="${rt}" stroke-width="1.4"/>
    <path d="M12 6.8 V9.2 M9.8 7.4 L10.6 9.3 M14.2 7.4 L13.4 9.3" stroke="${rt}" stroke-width="1.3" stroke-linecap="round"/>
    <ellipse cx="12" cy="15" rx="2.6" ry="2" fill="#FFF5E2"/>
    <circle cx="9.6" cy="12" r="0.9" fill="${rt}"/>
    <circle cx="14.4" cy="12" r="0.9" fill="${rt}"/>
    <path d="M11 14.2 L12 15 L13 14.2" fill="none" stroke="${rt}" stroke-width="1.2" stroke-linecap="round"/>
  `,target:`
    <circle cx="12" cy="12" r="8.4" fill="#F9EFE0" stroke="${rt}" stroke-width="1.4"/>
    <circle cx="12" cy="12" r="5.6" fill="#E68A82" fill-opacity="0.72" stroke="${rt}" stroke-width="1.2"/>
    <circle cx="12" cy="12" r="2.4" fill="#F2C864" stroke="${rt}" stroke-width="1.2"/>
  `,refresh:`
    <path d="M18.6 10.6 A7 7 0 1 0 17.6 16.4" fill="none" stroke="${rt}" stroke-width="2" stroke-linecap="round"/>
    <path d="M15.2 10.8 H19.4 V6.6" fill="none" stroke="${rt}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  `,cube:`
    <path d="M12 3.8 L19.2 7.6 L12 11.4 L4.8 7.6 Z" fill="#F0B19E" fill-opacity="0.9" stroke="${rt}" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M4.8 7.6 L12 11.4 V19.6 L4.8 15.8 Z" fill="#E38A7C" fill-opacity="0.88" stroke="${rt}" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M19.2 7.6 L12 11.4 V19.6 L19.2 15.8 Z" fill="#C96D63" fill-opacity="0.85" stroke="${rt}" stroke-width="1.4" stroke-linejoin="round"/>
  `,roof:`
    <path d="M12 4.2 L20.2 17.8 H3.8 Z" fill="#DE7E78" fill-opacity="0.86" stroke="${rt}" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M12 6.8 L15.4 16.4 H12 Z" fill="#FFFDF5" fill-opacity="0.32"/>
  `,tower:`
    <path d="M7.5 8.2 H16.5 V19.4 H7.5 Z" fill="#A6C8DC" fill-opacity="0.85" stroke="${rt}" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M6.4 8.2 L12 3.2 L17.6 8.2 Z" fill="#E3887F" fill-opacity="0.88" stroke="${rt}" stroke-width="1.4" stroke-linejoin="round"/>
    <rect x="10.4" y="13.2" width="3.2" height="6.2" rx="1.6" fill="#FFF8E8" stroke="${rt}" stroke-width="1.2"/>
  `,arch:`
    <path d="M4.5 19.4 V11 C4.5 6.8 7.8 4.2 12 4.2 C16.2 4.2 19.5 6.8 19.5 11 V19.4 H15.2 V12.4 C15.2 10.6 13.8 9.2 12 9.2 C10.2 9.2 8.8 10.6 8.8 12.4 V19.4 Z" fill="#E8BE78" fill-opacity="0.88" stroke="${rt}" stroke-width="1.4" stroke-linejoin="round"/>
  `,tree:`
    <rect x="10.3" y="13.8" width="3.4" height="6.2" rx="1.2" fill="#B5835A" stroke="${rt}" stroke-width="1.3"/>
    <circle cx="12" cy="9.2" r="5.2" fill="#8EC484" fill-opacity="0.86" stroke="${rt}" stroke-width="1.4"/>
    <circle cx="8.2" cy="11.4" r="3.4" fill="#9FD194" fill-opacity="0.84" stroke="${rt}" stroke-width="1.3"/>
    <circle cx="15.8" cy="11.4" r="3.4" fill="#82B87A" fill-opacity="0.84" stroke="${rt}" stroke-width="1.3"/>
    <circle cx="13.4" cy="8.4" r="1.1" fill="#E67A78"/>
  `,eraser:`
    <path d="M6.4 14.8 L14.2 6.6 C15 5.8 16.4 5.8 17.2 6.6 L19.4 8.8 C20.2 9.6 20.2 11 19.4 11.8 L12.4 19 H6.8 L4.8 17 C4.1 16.3 5.6 15.6 6.4 14.8 Z" fill="#F2B4BC" fill-opacity="0.88" stroke="${rt}" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M11 10 L16 15" stroke="${rt}" stroke-width="1.3"/>
    <path d="M5 19 H19.2" stroke="${rt}" stroke-width="1.4" stroke-linecap="round"/>
  `,horn:`
    <path d="M4.6 13.4 L14.6 8.4 V16.8 L4.6 13.4 Z" fill="#F2C864" fill-opacity="0.88" stroke="${rt}" stroke-width="1.4" stroke-linejoin="round"/>
    <ellipse cx="15.2" cy="12.6" rx="2.2" ry="4.4" fill="#E8A94A" fill-opacity="0.86" stroke="${rt}" stroke-width="1.4"/>
    <path d="M19 9.8 Q20.8 12.6 19 15.4" fill="none" stroke="#D97C6C" stroke-width="1.6" stroke-linecap="round"/>
  `,pointer:`
    <path d="M9.6 18.8 L6.2 13.8 C5.6 12.9 6.8 11.8 7.7 12.6 L9.4 14 V6.4 C9.4 5.3 11.2 5.3 11.2 6.4 V11.2 L12.4 10.6 C13.2 10.2 14.2 10.8 14.2 11.6 L15.4 11.2 C16.2 10.9 17.1 11.5 17.1 12.4 L17.6 15.8 C17.8 17.8 16.4 19.4 14.2 19.4 H11 C10.3 19.4 9.9 19.1 9.6 18.8 Z" fill="#F7DEC4" stroke="${rt}" stroke-width="1.4" stroke-linejoin="round"/>
    <circle cx="10.3" cy="3.8" r="1.4" fill="#F2C864" fill-opacity="0.85"/>
  `,jump:`
    <path d="M12 4.2 L18.8 11.4 H14.6 V19.4 H9.4 V11.4 H5.2 Z" fill="#FFFDF6" fill-opacity="0.92" stroke="${rt}" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M7.5 17.6 Q12 15.6 16.5 17.6" fill="none" stroke="#F2C864" stroke-width="1.6" stroke-linecap="round"/>
  `,slide:`
    <path d="M5.2 12.6 H9.4 V4.6 H14.6 V12.6 H18.8 L12 19.8 Z" fill="#FFFDF6" fill-opacity="0.92" stroke="${rt}" stroke-width="1.5" stroke-linejoin="round"/>
  `,cookie:`
    <circle cx="12" cy="7.2" r="3.8" fill="#D99B62" fill-opacity="0.9" stroke="${rt}" stroke-width="1.4"/>
    <path d="M5.4 12.6 L9 11.4 H15 L18.6 12.6 C19.5 13 19.1 14.6 18 14.5 L15.2 14.1 L16.2 19.2 C16.4 20.2 14.8 20.8 14.2 19.8 L12 16.6 L9.8 19.8 C9.2 20.8 7.6 20.2 7.8 19.2 L8.8 14.1 L6 14.5 C4.9 14.6 4.5 13 5.4 12.6 Z" fill="#D99B62" fill-opacity="0.9" stroke="${rt}" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M8.8 10.6 Q12 12.2 15.2 10.6" fill="none" stroke="#DE7470" stroke-width="2" stroke-linecap="round"/>
    <circle cx="10.7" cy="6.8" r="0.7" fill="${rt}"/>
    <circle cx="13.3" cy="6.8" r="0.7" fill="${rt}"/>
    <circle cx="12" cy="13.4" r="0.95" fill="#90C798"/>
  `,trophy:`
    <path d="M7.2 4.8 H16.8 V10.2 C16.8 13.2 14.7 15.4 12 15.4 C9.3 15.4 7.2 13.2 7.2 10.2 Z" fill="#F2C864" fill-opacity="0.88" stroke="${rt}" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M7.2 6.8 H4.6 C4.6 9.8 5.8 11.4 7.4 11.4 M16.8 6.8 H19.4 C19.4 9.8 18.2 11.4 16.6 11.4" fill="none" stroke="${rt}" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M12 15.4 V18.6 M8.8 19.2 H15.2" stroke="${rt}" stroke-width="1.6" stroke-linecap="round"/>
  `,bolt:`
    <path d="M13.6 3.2 L6.4 13.2 H11.6 L10.4 20.8 L17.6 10.8 H12.4 Z" fill="#F5CF64" fill-opacity="0.92" stroke="${rt}" stroke-width="1.4" stroke-linejoin="round"/>
  `},h_=[["🧩","puzzle"],["⭐","star"],["✨","sparkle"],["🎉","celebrate"],["🐘","sizes"],["🚂","tram"],["🐾","paw"],["🙈","peek"],["🐻","bear"],["❤️","heart"],["🌈","rainbow"],["🌸","flower"],["🎆","firework"],["🐝","bee"],["🐯","tiger"],["🎯","target"],["🔄","refresh"],["🧱","cube"],["🔺","roof"],["🏛️","tower"],["🌉","arch"],["🌳","tree"],["🧹","eraser"],["📯","horn"],["👆","pointer"]];function Le(s,t=20){const e=fc[s]||fc.star;return`<svg class="wc-ico" viewBox="0 0 24 24" width="${t}" height="${t}" aria-hidden="true">${e}</svg>`}function yo(s,t=20){let e=String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");for(const[i,n]of h_)e.includes(i)&&(e=e.split(i).join(Le(n,t)));return e}const ls=6,Gi=1.28,d_=5,u_=[{id:"cube",label:"方塊",iconKey:"cube"},{id:"roof",label:"屋頂",iconKey:"roof"},{id:"cylinder",label:"圓塔",iconKey:"tower"},{id:"arch",label:"拱門",iconKey:"arch"},{id:"tree",label:"小樹",iconKey:"tree"},{id:"star",label:"星星",iconKey:"star"},{id:"eraser",label:"橡皮擦",iconKey:"eraser"}],pc=[{hex:14712456,css:"#E07E88",name:"薔薇紅"},{hex:7516879,css:"#72B2CF",name:"天青藍"},{hex:15582820,css:"#EDC664",name:"暖鵝黃"},{hex:8568195,css:"#82BD83",name:"草葉綠"},{hex:11243721,css:"#AB90C9",name:"薰衣草"},{hex:14915935,css:"#E3995F",name:"暖杏橘"}],mr=[{text:"任務：放上 5 個積木蓋房子！",check:s=>s.length>=5},{text:"任務：疊出 3 層高的高塔！",check:s=>s.some(t=>t.level>=2)},{text:"任務：種 2 棵小樹＋放 1 顆星星！",check:s=>s.filter(t=>t.shape==="tree").length>=2&&s.filter(t=>t.shape==="star").length>=1},{text:"任務：打造 10 個積木的夢幻城堡！",check:s=>s.length>=10}];class f_{constructor({domElement:t,hudEl:e,width:i,height:n}){this.domElement=t,this.hudEl=e,this.scene=new hi,this.camera=new ei(42,i/n,.1,100),this.selectedShape="cube",this.selectedColor=pc[0].hex,this.missionIdx=0,this.missionDone=!1,this.yaw=Math.PI*.25,this.pitch=.64,this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.distance=this._calcDistance(i,n),this.blocks=[],this.clouds=[],this.animatingBlocks=[],this.pickables=[],this.timers=[],this.destroyed=!1,this.raycaster=new Nr,this.time=0,this.dragState=null,this._buildWorld(),this._buildStarterVillage(),this._buildHud(),this._bindInput(),this._updateCamera(1)}_buildWorld(){za(this.scene,{skyColor:15266549,fogNear:28,fogFar:68}),this.bursts=new pi(this.scene,48),this.shadowMat=Br(.32),this.shadowGeo=new Te(1.38,1.38);const t=ls*Gi+1.2,_bi=_ggBlkIsl(t);if(_bi){this.scene.add(_bi)}else{const e=new D(It(t*.94,1.3,t*.94,.42),_t(13933674));e.position.y=-.82,this.scene.add(e);const i=new D(It(t,.56,t,.26),_t(9166975));i.position.y=-.26,this.scene.add(i)}const n=new ge(Gi*.93,.12,Gi*.93),r=_t(10873751),o=_t(9823112),a=(ls-1)*Gi/2;for(let l=0;l<ls;l++)for(let c=0;c<ls;c++){const h=new D(n,(l+c)%2===0?r:o);h.position.set(l*Gi-a,.02,c*Gi-a),h.userData={isTile:!0,gx:l,gz:c},this.scene.add(h),this.pickables.push(h)}[[-9,3.2,-7,1.15,.35],[9.5,4.2,-5,1,-.28],[-7.5,-1.5,8.5,.95,.24],[8.5,1.2,8.2,1.2,-.22]].forEach(([l,c,h,d,u],f)=>{const p=Ki(d);p.position.set(l,c,h),this.scene.add(p),this.clouds.push({mesh:p,baseY:c,spd:u,phase:f*1.4})}),this.geos={cube:It(1.06,1.06,1.06,.16),roof:new ts(.76,1.05,4),cylinder:new qt(.46,.48,1.06,20),star:kr(.44,.22,.16)},this.geos.roof.rotateY(Math.PI/4)}_buildStarterVillage(){this._placeBlock(1,1,"cube",7261183,!0),this._placeBlock(1,1,"roof",16743315,!0),this._placeBlock(4,1,"tree",8119186,!0)}_gridToWorld(t,e){const i=(ls-1)*Gi/2;return{x:t*Gi-i,z:e*Gi-i}}_createBlockMesh(t,e){const _gb=_ggBlock(t,e);if(_gb){const r=new ut,o=new D(this.shadowGeo,this.shadowMat);return o.rotation.x=-Math.PI/2,o.position.y=.015,o.raycast=()=>{},r.add(o,_gb),r}const i=_t(e);let n;if(t==="cube")n=new D(this.geos.cube,i),n.position.y=.53;else if(t==="roof")n=new D(this.geos.roof,i),n.position.y=.56;else if(t==="cylinder")n=new D(this.geos.cylinder,i),n.position.y=.53;else if(t==="arch"){n=new ut;const a=It(.32,.92,.86,.08),l=It(1.06,.34,.9,.1),c=new D(a,i);c.position.set(-.36,.46,0);const h=new D(a,i);h.position.set(.36,.46,0);const d=new D(l,i);d.position.set(0,.88,0),[c,h,d].forEach(u=>{u.castShadow=!0,u.receiveShadow=!0,n.add(u)})}else if(t==="tree")n=zs(.84);else if(t==="star"){n=new ut;const a=new D(new qt(.06,.08,.55,10),_t(16774368));a.position.y=.28;const l=new D(this.geos.star,_t(16767050,{emissive:16755200,emissiveIntensity:.25}));l.position.y=.82,l.userData.spinStar=!0,a.castShadow=!0,l.castShadow=!0,n.add(a,l)}const r=new ut,o=new D(this.shadowGeo,this.shadowMat);return o.rotation.x=-Math.PI/2,o.position.y=.015,o.raycast=()=>{},r.add(o,n),r}_getStackHeight(t,e){let i=-1;for(const n of this.blocks)n.gx===t&&n.gz===e&&n.level>i&&(i=n.level);return i+1}_placeBlock(t,e,i,n,r=!1){const o=this._getStackHeight(t,e);if(o>=d_){Z.playBoing(.85);return}const{x:a,z:l}=this._gridToWorld(t,e),c=.08+o*1.06,h=this._createBlockMesh(i,n);h.position.set(a,r?c:c+2.2,l);const d={gx:t,gz:e,level:o,shape:i,colorHex:n,mesh:h,targetY:c};h.traverse(u=>{u.userData.blockRecord=d}),this.scene.add(h),this.blocks.push(d),this.pickables.push(h),r||(this.animatingBlocks.push({record:d,t:0,startY:c+2.2}),Z.playBlockPlace(o),this.bursts.burst(a,c+.35,l,{count:14,speed:3.4,upBoost:3.2,scale:.9}),this._checkMission())}_disposeBlockMesh(t){const e=new Set([...Object.values(this.geos||{}),this.shadowGeo]),i=new Set([this.shadowMat]),n=new Set,r=new Set;t.traverse(o=>{o.geometry&&!e.has(o.geometry)&&!n.has(o.geometry)&&(n.add(o.geometry),o.geometry.dispose()),o.material&&(Array.isArray(o.material)?o.material:[o.material]).forEach(l=>{l&&!i.has(l)&&!r.has(l)&&(r.add(l),l.dispose())})})}_removeBlock(t){const e=this.blocks.indexOf(t);if(e===-1)return;this.blocks.splice(e,1);const i=this.pickables.indexOf(t.mesh);i!==-1&&this.pickables.splice(i,1);const n=t.mesh.position;this.bursts.burst(n.x,n.y+.4,n.z,{count:12,speed:3.2,upBoost:2.8,scale:.8}),this.scene.remove(t.mesh),this._disposeBlockMesh(t.mesh),Z.playPop(2)}_checkMission(){if(this.missionDone)return;const t=mr[this.missionIdx];if(t&&t.check(this.blocks)){this.missionDone=!0,Z.playCelebrate(),Z.playVoice("blocks_goal",{force:!0}),this.bursts.burst(0,2.5,0,{count:40,speed:6.5,upBoost:6.5,scale:1.3});const e=this.hudEl.querySelector("#blocks-mission");e&&(e.classList.add("done"),e.innerHTML=`${Le("celebrate",20)}<span>任務完成！你好棒！</span>`);const i=setTimeout(()=>{if(this.destroyed)return;this.missionIdx=(this.missionIdx+1)%mr.length,this.missionDone=!1;const n=this.hudEl.querySelector("#blocks-mission");n&&(n.classList.remove("done"),n.innerHTML=`${Le("target",20)}<span>${mr[this.missionIdx].text}</span>`)},3600);this.timers.push(i)}}_buildHud(){this.hudEl.innerHTML=`
      <div class="hud3d-top">
        <div id="blocks-mission" class="clay-pill mission-pill">${Le("target",20)}<span>${mr[0].text}</span></div>
        <button id="blocks-clear" class="clay-pill action-pill" type="button">${Le("refresh",18)}<span>重蓋</span></button>
      </div>
      <div class="hud3d-bottom blocks-dock">
        <div class="dock-row colors-row" id="blocks-colors">
          ${pc.map((t,e)=>`<button class="color-dot ${e===0?"active":""}" data-hex="${t.hex}" style="background:${t.css}" aria-label="${t.name}" type="button"></button>`).join("")}
        </div>
        <div class="dock-row shapes-row" id="blocks-shapes">
          ${u_.map((t,e)=>`<button class="shape-btn ${e===0?"active":""}" data-shape="${t.id}" type="button">
                <span class="shape-ico">${Le(t.iconKey,24)}</span>
                <span class="shape-txt">${t.label}</span>
              </button>`).join("")}
        </div>
      </div>
    `,this.hudEl.querySelector("#blocks-colors").addEventListener("pointerdown",t=>{const e=t.target.closest(".color-dot");e&&(t.stopPropagation(),Z.unlock(),Z.playSoftTap(),this.selectedColor=Number(e.dataset.hex),this.selectedShape==="eraser"&&(this.selectedShape="cube",this.hudEl.querySelectorAll(".shape-btn").forEach(i=>i.classList.toggle("active",i.dataset.shape==="cube"))),this.hudEl.querySelectorAll(".color-dot").forEach(i=>i.classList.remove("active")),e.classList.add("active"))}),this.hudEl.querySelector("#blocks-shapes").addEventListener("pointerdown",t=>{const e=t.target.closest(".shape-btn");e&&(t.stopPropagation(),Z.unlock(),Z.playSoftTap(),this.selectedShape=e.dataset.shape,this.hudEl.querySelectorAll(".shape-btn").forEach(i=>i.classList.remove("active")),e.classList.add("active"))}),this.hudEl.querySelector("#blocks-clear").addEventListener("pointerdown",t=>{for(t.stopPropagation(),Z.unlock(),Z.playBoing(.95);this.blocks.length>0;){const e=this.blocks.pop(),i=this.pickables.indexOf(e.mesh);i!==-1&&this.pickables.splice(i,1),this.scene.remove(e.mesh),this._disposeBlockMesh(e.mesh)}this.bursts.burst(0,1.2,0,{count:22,speed:5,upBoost:4.5})})}_bindInput(){this._onDown=t=>{t.preventDefault(),Z.unlock(),this.dragState={pointerId:t.pointerId,startX:t.clientX,startY:t.clientY,lastX:t.clientX,lastY:t.clientY,moved:0}},this._onMove=t=>{if(!this.dragState||t.pointerId!==this.dragState.pointerId)return;const e=t.clientX-this.dragState.lastX,i=t.clientY-this.dragState.lastY;this.dragState.moved+=Math.hypot(e,i),this.dragState.lastX=t.clientX,this.dragState.lastY=t.clientY,this.dragState.moved>8&&(this.targetYaw-=e*.0075,this.targetPitch=Math.max(.32,Math.min(1.18,this.targetPitch+i*.0055)))},this._onUp=t=>{if(!this.dragState||t.pointerId!==this.dragState.pointerId)return;const e=this.dragState.moved<12;this.dragState=null,e&&this._handleTap(t.clientX,t.clientY)},this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0})}_handleTap(t,e){const i=this.domElement.getBoundingClientRect(),n=new pt((t-i.left)/i.width*2-1,-((e-i.top)/i.height)*2+1);this.raycaster.setFromCamera(n,this.camera);const r=this.raycaster.intersectObjects(this.pickables,!0);if(r.length===0)return;const o=r[0].object,a=o.userData.blockRecord;if(this.selectedShape==="eraser"){a&&this._removeBlock(a);return}a?this._placeBlock(a.gx,a.gz,this.selectedShape,this.selectedColor):o.userData.isTile&&this._placeBlock(o.userData.gx,o.userData.gz,this.selectedShape,this.selectedColor)}_updateCamera(t){this.yaw+=(this.targetYaw-this.yaw)*t,this.pitch+=(this.targetPitch-this.pitch)*t;const e=this.distance,i=Math.sin(this.yaw)*Math.cos(this.pitch)*e,n=Math.sin(this.pitch)*e+.8,r=Math.cos(this.yaw)*Math.cos(this.pitch)*e;this.camera.position.set(i,n,r),this.camera.lookAt(0,.8,0)}_calcDistance(t,e){const i=Math.max(.38,t/Math.max(1,e)),n=Ra.degToRad(this.camera.fov),r=2*Math.atan(Math.tan(n/2)*i),o=i<.7?12.4:11.4,a=o/2/Math.tan(r/2),l=o/2/Math.tan(n/2);return Math.max(13.2,Math.min(25.5,Math.max(a,l)*1.05))}resize(t,e){this.camera.aspect=t/e,this.distance=this._calcDistance(t,e),this.camera.updateProjectionMatrix(),this._updateCamera(1)}update(t){this.time+=t,this._updateCamera(Math.min(1,t*10));for(const e of this.clouds)e.mesh.position.y=e.baseY+Math.sin(this.time*.9+e.phase)*.32,e.mesh.rotation.y+=e.spd*t*.15;for(const e of this.blocks)e.shape==="star"?(e.mesh.rotation.y+=t*1.4,e.mesh.position.y=e.targetY+Math.sin(this.time*3.2+e.gx+e.gz)*.05):e.shape==="tree"&&(e.mesh.rotation.z=Math.sin(this.time*2.2+e.gx*1.3+e.gz)*.06,e.mesh.rotation.x=Math.cos(this.time*1.7+e.gz*1.5)*.03);for(let e=this.animatingBlocks.length-1;e>=0;e--){const i=this.animatingBlocks[e];i.t+=t/.34;const n=i.record.mesh;if(i.t>=1){n.position.y=i.record.targetY,n.scale.set(1,1,1),this.animatingBlocks.splice(e,1);continue}if(i.t<.6){const r=i.t/.6;n.position.y=i.startY+(i.record.targetY-i.startY)*(r*r),n.scale.set(.92,1.12,.92)}else{const r=(i.t-.6)/.4,o=Math.sin(r*Math.PI)*.24;n.position.y=i.record.targetY,n.scale.set(1+o,1-o,1+o)}}this.bursts.update(t)}destroy(){this.destroyed=!0,this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp)}}const p_=[{id:"dog",imgKey:"dog",url:"./assets/animal-dog.webp",accent:15784112},{id:"bear",imgKey:"bearIdle",url:"./assets/bear-idle.webp",accent:15912880},{id:"cat",imgKey:"cat",url:"./assets/animal-cat.webp",accent:15914152},{id:"tram",imgKey:"emblemColors",url:"./assets/emblem-colors.webp",accent:15127229},{id:"frog",imgKey:"frog",url:"./assets/animal-frog.webp",accent:12968892},{id:"duck",imgKey:"duck",url:"./assets/animal-duck.webp",accent:16115112},{id:"bunny",imgKey:"bunny",url:"./assets/animal-bunny.webp",accent:15912921},{id:"strawberry",imgKey:"foodStrawberry",url:"./assets/food-strawberry.webp",accent:15909574},{id:"sun",imgKey:"sun",url:"./assets/sun.webp",accent:16114344}],mc=[{id:"easy",stars:1,label:"6張",colsLand:3,rowsLand:2,colsPort:2,rowsPort:3},{id:"mid",stars:2,label:"12張",colsLand:4,rowsLand:3,colsPort:3,rowsPort:4},{id:"hard",stars:3,label:"16張",colsLand:4,rowsLand:4,colsPort:4,rowsPort:4}];class m_{constructor({domElement:t,hudEl:e,width:i,height:n,sharedImages:r={},options:o={}}){this.domElement=t,this.hudEl=e,this.sharedImages=r,this.width=i,this.height=n,this.isPortrait=n>i,this.destroyed=!1,this.scene=new hi,this.camera=new ei(40,i/n,.1,100),this.levelIdx=0,this.cards=[],this.pickables=[],this.flipped=[],this.locked=!1,this.matchesFound=0,this.totalPairs=3,this.clouds=[],this.timers=[],this.roundGeos=[],this.roundMats=[],this.time=0,this.boardSpanW=8,this.boardSpanH=6,this.raycaster=new Nr,this.loadedTextures=new Map,this._buildWorld(),this._buildHud(),this._startLevel(0),this._bindInput(),this.resize(i,n),o.previewFlip&&this.cards.length>=2&&(this.cards[0].isFlipped=!0,this.cards[0].flipAngle=Math.PI,this.cards[0].targetAngle=Math.PI,this.cards[1].isFlipped=!0,this.cards[1].flipAngle=Math.PI,this.cards[1].targetAngle=Math.PI)}_getFaceTexture(t){if(this.loadedTextures.has(t.id))return this.loadedTextures.get(t.id);const e=192,i=document.createElement("canvas");i.width=e,i.height=e;const n=i.getContext("2d"),r=()=>{n.fillStyle="#FFFDF5",n.fillRect(0,0,e,e);const h=n.createRadialGradient(e/2,e/2,e*.08,e/2,e/2,e*.44),d=t.accent.toString(16).padStart(6,"0");h.addColorStop(0,`#${d}77`),h.addColorStop(.75,`#${d}44`),h.addColorStop(1,`#${d}00`),n.fillStyle=h,n.fillRect(0,0,e,e),n.strokeStyle="rgba(138, 108, 82, 0.48)",n.lineWidth=3,n.strokeRect(10,10,e-20,e-20)},o=h=>{r();const d=e*.8,u=Math.min(d/h.width,d/h.height),f=h.width*u,p=h.height*u;n.drawImage(h,(e-f)/2,(e-p)/2,f,p)};r();const a=this.sharedImages[t.imgKey],l=!!(a&&a.complete&&a.naturalWidth>0);l&&o(a);const c=new dn(i);if(c.colorSpace=Oe,c.generateMipmaps=!1,c.minFilter=fe,c.magFilter=fe,c.needsUpdate=!0,this.loadedTextures.set(t.id,c),!l){const h=new Image;h.crossOrigin="anonymous",h.onload=()=>{this.destroyed||!this.loadedTextures.has(t.id)||(o(h),c.needsUpdate=!0)},h.src=t.url}return c}_buildWorld(){za(this.scene,{skyColor:16052196,fogNear:28,fogFar:75}),this.bursts=new pi(this.scene,48),this.shadowMat=Br(.24),this.tableGroup=new ut,this.scene.add(this.tableGroup),[[-9.5,2.2,-7.5,1.15],[9.5,2.8,-7,1.05],[-8.5,-1.2,7.5,.9],[8.5,-.5,7.2,1]].forEach(([t,e,i,n],r)=>{const o=Ki(n);o.position.set(t,e,i),this.scene.add(o),this.clouds.push({mesh:o,baseY:e,phase:r*1.3})}),this.cardLayer=new ut,this.scene.add(this.cardLayer),this.starGeo=kr(.38,.19,.08),this.backStarMat=_t(16768870,{emissive:16755234,emissiveIntensity:.18})}_rebuildTable(t,e){for(;this.tableGroup.children.length>0;){const a=this.tableGroup.children[0];this.tableGroup.remove(a),De(a)}const i=t+1.8,n=e+1.8,r=new D(It(i,.9,n,.36),_t(15778454));r.position.y=-.56,r.receiveShadow=!0;const o=new D(It(i-.5,.24,n-.5,.12),_t(16773596));o.position.y=-.1,o.receiveShadow=!0,this.tableGroup.add(r,o),this.boardSpanW=i,this.boardSpanH=n}_clearCards(){for(this.timers.forEach(t=>clearTimeout(t)),this.timers=[];this.cardLayer.children.length>0;)this.cardLayer.remove(this.cardLayer.children[0]);this.roundGeos.forEach(t=>t.dispose()),this.roundGeos=[],this.roundMats.forEach(t=>t.dispose()),this.roundMats=[],this.cards=[],this.pickables=[],this.flipped=[],this.locked=!1}_startLevel(t){this._clearCards(),this.levelIdx=t;const e=mc[t],i=this.isPortrait?e.colsPort:e.colsLand,n=this.isPortrait?e.rowsPort:e.rowsLand;this.totalPairs=i*n/2,this.matchesFound=0;const r=[...p_].sort(()=>Math.random()-.5).slice(0,this.totalPairs),o=[...r,...r].sort(()=>Math.random()-.5),a=i<=3?2.05:1.7,l=n<=3?2.05:1.68,c=i<=3?.42:.32,h=i*a+(i-1)*c,d=n*l+(n-1)*c;this._rebuildTable(h,d);const u=It(a,.28,l,.1),f=It(a*.94,.04,l*.94,.02),p=new Te(a*.84,l*.84),x=new Te(a*1.18,l*1.18);this.roundGeos.push(u,f,p,x);const m=[10454527,8112895,16749752,8183960].map(T=>_t(T)),g=_t(16775146);this.roundMats.push(...m,g);const v=new Map;o.forEach((T,M)=>{const E=M%i,C=Math.floor(M/i),_=-h/2+E*(a+c)+a/2,b=-d/2+C*(l+c)+l/2,I=new D(x,this.shadowMat);I.rotation.x=-Math.PI/2,I.position.set(_+.06,.032,b+.08),I.raycast=()=>{},this.cardLayer.add(I);const w=new ut;w.position.set(_,.18,b);const _mc=_ggMemCard(a,l,[10454527,8112895,16749752,8183960][(E+C)%4]);if(_mc){w.add(_mc)}else{const A=new D(u,m[(E+C)%m.length]);w.add(A);const F=new D(this.starGeo,this.backStarMat);F.rotation.x=-Math.PI/2,F.position.y=.16,F.scale.setScalar(i<=3?1:.82),w.add(F);const B=new D(f,g);B.position.y=-.14,w.add(B)}let P=v.get(T.id);if(!P){const H=this._getFaceTexture(T);P=new Me({map:H,side:xe}),v.set(T.id,P),this.roundMats.push(P)}const k=new D(p,P);k.rotation.x=Math.PI/2,k.scale.set(-1,-1,1),k.position.y=-.168,w.add(k);const Y={index:M,pairId:T.id,group:w,baseX:_,baseZ:b,isFlipped:!1,isMatched:!1,flipAngle:0,targetAngle:0,hopT:0,shakeT:0,matchCelebrateT:0};w.traverse(H=>{H.userData.cardRec=Y}),this.cardLayer.add(w),this.cards.push(Y),this.pickables.push(w)}),this._updateHudProgress(),this.hudEl.querySelectorAll(".lvl-btn").forEach((T,M)=>T.classList.toggle("active",M===t)),this._fitCamera()}_fitCamera(){const t=Math.max(.35,this.width/Math.max(1,this.height)),e=Ra.degToRad(this.camera.fov),i=2*Math.atan(Math.tan(e/2)*t),n=this.boardSpanW*(t<.7?1.12:1.16),r=this.boardSpanH*(t<.7?1.38:1.34),o=n/2/Math.tan(i/2),a=r/2/Math.tan(e/2),l=Math.max(o,a,10.5);this.camera.position.set(0,l*.9,l*.44),this.camera.lookAt(0,-.05,.25),this.camera.updateProjectionMatrix()}_updateHudProgress(){const t=this.hudEl.querySelector("#memory-progress");t&&(t.innerHTML=`${Le("star",20)}<span>配對進度：${this.matchesFound} / ${this.totalPairs}</span>`)}_buildHud(){this.hudEl.innerHTML=`
      <div class="hud3d-top">
        <div id="memory-progress" class="clay-pill mission-pill">${Le("star",20)}<span>配對進度：0 / 3</span></div>
      </div>
      <div class="hud3d-bottom memory-dock">
        ${mc.map((t,e)=>`<button class="clay-pill lvl-btn ${e===0?"active":""}" data-lvl="${e}" type="button">${Le("star",16).repeat(t.stars)}<span>${t.label}</span></button>`).join("")}
        <button id="memory-reset" class="clay-pill action-pill" type="button">${Le("refresh",17)}<span>洗牌</span></button>
      </div>
    `,this.hudEl.querySelectorAll(".lvl-btn").forEach(t=>{t.addEventListener("pointerdown",e=>{e.stopPropagation(),Z.unlock(),Z.playSoftTap(),this._startLevel(Number(t.dataset.lvl))})}),this.hudEl.querySelector("#memory-reset").addEventListener("pointerdown",t=>{t.stopPropagation(),Z.unlock(),Z.playBoing(1.05),this._startLevel(this.levelIdx)})}_bindInput(){this._onDown=t=>{if(t.preventDefault(),Z.unlock(),this.locked)return;const e=this.domElement.getBoundingClientRect(),i=new pt((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1);this.raycaster.setFromCamera(i,this.camera);const n=this.raycaster.intersectObjects(this.pickables,!0);if(n.length===0)return;const r=n[0].object.userData.cardRec;r&&this._flipCard(r)},this.domElement.addEventListener("pointerdown",this._onDown)}_flipCard(t){if(!(t.isFlipped||t.isMatched||this.flipped.length>=2)&&(t.isFlipped=!0,t.targetAngle=Math.PI,t.hopT=1,this.flipped.push(t),Z.playCardFlip(),this.flipped.length===2)){this.locked=!0;const[e,i]=this.flipped;if(e.pairId===i.pairId){const n=setTimeout(()=>{if(!this.destroyed)if(e.isMatched=!0,i.isMatched=!0,e.matchCelebrateT=1,i.matchCelebrateT=1,this.matchesFound++,this._updateHudProgress(),this.bursts.burst(e.baseX,.9,e.baseZ,{count:16,speed:4,upBoost:4.2}),this.bursts.burst(i.baseX,.9,i.baseZ,{count:16,speed:4,upBoost:4.2}),_aEmote(this.scene,e.baseX,1.35,e.baseZ,["heart","sparkle"],{count:2,scale:1.1}),_aEmote(this.scene,i.baseX,1.35,i.baseZ,["heart","sparkle"],{count:2,scale:1.1}),this.flipped=[],this.locked=!1,this.matchesFound>=this.totalPairs){Z.playCelebrate(),Z.playVoice("memory_win",{force:!0});const r=setTimeout(()=>{this.destroyed||this.bursts.burst(0,2,0,{count:44,speed:6.5,upBoost:6.5,scale:1.3})},350);this.timers.push(r)}else Z.playMatchSuccess(),Z.playVoice("match_ok",{force:!0})},420);this.timers.push(n)}else{const n=setTimeout(()=>{if(this.destroyed)return;e.shakeT=1,i.shakeT=1,Z.playBoing(.8);const r=setTimeout(()=>{this.destroyed||(e.isFlipped=!1,i.isFlipped=!1,e.targetAngle=0,i.targetAngle=0,e.hopT=.7,i.hopT=.7,this.flipped=[],this.locked=!1)},420);this.timers.push(r)},650);this.timers.push(n)}}}resize(t,e){const i=this.isPortrait;if(this.width=t,this.height=e,this.isPortrait=e>t,this.camera.aspect=t/e,i!==this.isPortrait&&this.cards.length>0&&this.matchesFound===0){this._startLevel(this.levelIdx);return}this._fitCamera()}update(t){this.time+=t;for(const e of this.clouds)e.mesh.position.y=e.baseY+Math.sin(this.time*.8+e.phase)*.3;for(const e of this.cards){e.flipAngle+=(e.targetAngle-e.flipAngle)*Math.min(1,t*12),e.group.rotation.z=e.flipAngle;let i=.18;if(e.hopT>0&&(e.hopT=Math.max(0,e.hopT-t*2.6),i+=Math.sin(e.hopT*Math.PI)*1.15),e.matchCelebrateT>0){e.matchCelebrateT=Math.max(0,e.matchCelebrateT-t*1.6),i+=Math.sin(e.matchCelebrateT*Math.PI)*1.25;const r=1+Math.sin(e.matchCelebrateT*Math.PI)*.16;e.group.scale.setScalar(r)}else e.group.scale.setScalar(e.isMatched?.96:1);let n=0;e.shakeT>0&&(e.shakeT=Math.max(0,e.shakeT-t*2.8),n=Math.sin(e.shakeT*Math.PI*5)*.16),e.group.position.set(e.baseX+n,i,e.baseZ)}this.bursts.update(t)}destroy(){this.destroyed=!0,this._clearCards(),this.domElement.removeEventListener("pointerdown",this._onDown),this.starGeo&&this.starGeo.dispose(),this.backStarMat&&this.backStarMat.dispose(),this.shadowMat&&(this.shadowMat.map&&this.shadowMat.map.dispose(),this.shadowMat.dispose()),this.loadedTextures.forEach(t=>t.dispose()),this.loadedTextures.clear()}}const cs=10,Hi=10.6;class g_{constructor({domElement:t,hudEl:e,width:i,height:n}){this.domElement=t,this.hudEl=e,this.scene=new hi,this.camera=new ei(44,i/n,.1,120),this.collected=0,this.round=1,this.time=0,this.stars=[],this.clouds=[],this.puffs=[],this.boostPads=[],this.timers=[],this.destroyed=!1,this.carPos=new O(0,0,5.2),this.carAngle=Math.PI*.5,this.carSpeed=0,this.carHopY=0,this.carHopVel=0,this.targetPos=null,this.isPointerDown=!1,this.puffTimer=0,this.raycaster=new Nr,this.groundPlane=new wi(new O(0,1,0),0),this._buildWorld(),this._buildCar(),this._spawnStars(),this._buildHud(),this._bindInput(),this.resize(i,n),this._snapCamera()}_getDesiredCameraPos(){const t=Math.max(.38,this.camera.aspect||1),e=Ra.degToRad(this.camera.fov),i=2*Math.atan(Math.tan(e/2)*t),r=(t<.75?17.5:19.5)/2/Math.tan(i/2),o=Math.max(13.8,Math.min(26.5,r*.74)),a=Math.max(11.6,Math.min(22.5,r*.65));return{x:this.carPos.x*.4,y:a,z:this.carPos.z*.4+o}}_snapCamera(){const t=this._getDesiredCameraPos();this.camera.position.set(t.x,t.y,t.z),this.camera.lookAt(this.carPos.x*.35,.3,this.carPos.z*.35)}_buildWorld(){za(this.scene,{skyColor:15069941,fogNear:30,fogFar:80}),this.bursts=new pi(this.scene,56),this.shadowMat=Br(.24);const t=new Te(1,1),e=new D(new qt(36,36,1.2,40),_t(8963289,{inkStrength:.15,washLift:.42}));e.position.y=-1.25,this.scene.add(e);const i=new D(new qt(Hi+1.15,Hi+1.6,.9,36),_t(16114366,{inkStrength:.45}));i.position.y=-.58,this.scene.add(i);const n=new D(new qt(Hi+.15,Hi+.35,.65,36),_t(10013063,{inkStrength:.48}));n.position.y=-.32,this.scene.add(n);const r=new D(new ci(4.4,6.7,40),_t(16248022,{inkStrength:.35}));r.rotation.x=-Math.PI/2,r.position.y=.015,this.scene.add(r);const o=new D(new qt(2.6,3.1,.5,24),_t(7852398));o.position.y=.18,this.scene.add(o);const a=this._createMiniClayBarn();a.position.set(0,.4,-.3),a.rotation.y=.3,this.scene.add(a);const l=new D(t,this.shadowMat);l.rotation.x=-Math.PI/2,l.scale.set(2.9,2.7,1),l.position.set(.08,.435,-.22),this.scene.add(l),[[-8.2,-3.5,1.05],[8.4,-2.8,1.1],[-7.6,5.2,.95],[7.8,5.4,1],[.4,-8.5,1.15],[-2,.8,.78],[2.1,.5,.82]].forEach(([d,u,f])=>{const p=zs(f);p.position.set(d,0,u),this.scene.add(p);const x=new D(t,this.shadowMat);x.rotation.x=-Math.PI/2,x.scale.set(1.55*f,1.55*f,1),x.position.set(d+.06,.025,u+.06),this.scene.add(x)}),this.carShadow=new D(t,this.shadowMat),this.carShadow.rotation.x=-Math.PI/2,this.carShadow.scale.set(2.35,3,1),this.carShadow.position.set(this.carPos.x,.03,this.carPos.z),this.scene.add(this.carShadow),[{x:5.55,z:0},{x:-5.55,z:0}].forEach(d=>{const _rm=_ggRamp();if(_rm){_rm.position.set(d.x,0,d.z),_rm.rotation.y=d.x>0?0:Math.PI,this.scene.add(_rm)}else{const u=new D(new qt(1.05,1.15,.14,24),_t(16751840,{emissive:16737988,emissiveIntensity:.2}));u.position.set(d.x,.06,d.z),u.receiveShadow=!0,this.scene.add(u);const f=new D(new qt(.65,.65,.16,20),_t(16769126,{emissive:16759552,emissiveIntensity:.25}));f.position.set(d.x,.07,d.z),this.scene.add(f)}this.boostPads.push({x:d.x,z:d.z,cooldown:0})}),[[-14,7,-12,1.8],[15,8.5,-10,1.6],[0,9,-17,2],[-16,6,6,1.4],[16,6.5,5,1.5]].forEach(([d,u,f,p],x)=>{const m=Ki(p);m.position.set(d,u,f),this.scene.add(m),this.clouds.push({mesh:m,baseY:u,phase:x*1.1})}),this.targetRing=new D(new $i(.7,.12,12,28),_t(16769126,{emissive:16758528,emissiveIntensity:.45})),this.targetRing.rotation.x=Math.PI/2,this.targetRing.position.y=.12,this.targetRing.visible=!1,this.scene.add(this.targetRing);const c=new _e(.22,10,8),h=_t(16777215,{});for(let d=0;d<16;d++){const u=new D(c,h);u.visible=!1,this.scene.add(u),this.puffs.push({mesh:u,life:0,maxLife:.55,vy:1.2})}}_createMiniClayBarn(){const _db=_ggDrvBarn();if(_db)return _db;const t=new ut,e=new D(It(2,1.4,1.8,.18),_t(15885421));e.position.y=.7,e.castShadow=!0,e.receiveShadow=!0,t.add(e);const i=new D(new ts(1.65,1.1,4),_t(13187911));i.rotation.y=Math.PI/4,i.position.y=1.9,i.castShadow=!0,t.add(i);const n=new D(It(.72,.88,.14,.06),_t(16773596));return n.position.set(0,.45,.88),t.add(n),t}_buildCar(){const _gc=_ggCar();if(_gc){this.carGroup=_gc.carGroup,this.carBodyGroup=_gc.carBodyGroup,this.wheels=_gc.wheels,this.carGroup.position.copy(this.carPos),this.carGroup.rotation.y=this.carAngle,this.scene.add(this.carGroup);return}this.carGroup=new ut,this.carBodyGroup=new ut,this.carGroup.add(this.carBodyGroup);const t=new D(It(1.38,.62,2.05,.24),_t(16739977));t.position.y=.52,t.castShadow=!0,t.receiveShadow=!0,this.carBodyGroup.add(t);const e=new D(It(1.12,.45,.18,.08),_t(10216191,{}));e.position.set(0,.96,.35),e.rotation.x=-.25,e.castShadow=!0,this.carBodyGroup.add(e);const i=new _e(.16,12,10),n=_t(16773529,{emissive:16766287,emissiveIntensity:.45});[-.42,.42].forEach(p=>{const x=new D(i,n);x.position.set(p,.56,1),this.carBodyGroup.add(x)});const r=new D(new _e(.36,14,12),_t(13931864));r.position.set(0,1.12,-.14),r.castShadow=!0,this.carBodyGroup.add(r);const o=new _e(.13,10,8);[-.28,.28].forEach(p=>{const x=new D(o,_t(13931864));x.position.set(p,1.4,-.14),this.carBodyGroup.add(x)});const a=new D(new _e(.14,10,8),_t(16573901));a.position.set(0,1.06,.16),this.carBodyGroup.add(a);const l=_t(2299924,{}),c=new _e(.055,8,8);[-.13,.13].forEach(p=>{const x=new D(c,l);x.position.set(p,1.16,.17),this.carBodyGroup.add(x)}),this.wheels=[];const h=new qt(.32,.32,.24,18);h.rotateZ(Math.PI/2);const d=new qt(.15,.15,.26,14);d.rotateZ(Math.PI/2);const u=_t(4864048),f=_t(16774628);[[-.72,.32,.6],[.72,.32,.6],[-.72,.32,-.6],[.72,.32,-.6]].forEach(([p,x,m])=>{const g=new ut;g.position.set(p,x,m);const v=new D(h,u);v.castShadow=!0;const T=new D(d,f);g.add(v,T),this.carGroup.add(g),this.wheels.push(g)}),this.carGroup.position.copy(this.carPos),this.carGroup.rotation.y=this.carAngle,this.scene.add(this.carGroup)}_spawnStars(){for(const t of this.stars)this.scene.remove(t.group);this.stars=[],this.collected=0,this.starGeo||(this.starGeo=kr(.56,.27,.2),this.starMat=_t(16767821,{emissive:16754688,emissiveIntensity:.32}),this.ringGeo=new ci(.5,.72,24),this.ringMat=_t(16774056,{emissive:16764992,emissiveIntensity:.3,side:xe}));for(let t=0;t<cs;t++){const e=t/cs*Math.PI*2+(this.round-1)*.35,i=t%2===0?5.55:8.2,n=Math.cos(e)*i,r=Math.sin(e)*i,o=new ut;o.position.set(n,0,r);const _gs=_ggStar(1.0);const a=_gs||new D(this.starGeo,this.starMat);a.position.y=.95,a.castShadow=!0;const l=new D(this.ringGeo,this.ringMat);l.rotation.x=-Math.PI/2,l.position.y=.04,o.add(a,l),this.scene.add(o),this.stars.push({group:o,starMesh:a,x:n,z:r,phase:t*.7,active:!0})}this._updateHudScore()}_buildHud(){this.hudEl.innerHTML=`
      <div class="hud3d-top">
        <div id="driver-score" class="clay-pill mission-pill">${Le("star",20)}<span>收集星星：0 / ${cs}</span></div>
        <button id="driver-honk" class="clay-pill action-pill" type="button">${Le("horn",19)}<span>叭叭！</span></button>
      </div>
      <div class="hud3d-bottom driver-hint-wrap">
        <div class="clay-pill hint-pill">${Le("pointer",18)}<span>點一下或滑動草地，小車車就會開過去喔！</span></div>
      </div>
    `,this.hudEl.querySelector("#driver-honk").addEventListener("pointerdown",t=>{t.stopPropagation(),Z.unlock(),Z.playCarHonk(),this.carHopVel=5.4,this.bursts.burst(this.carPos.x,this.carPos.y+1.4,this.carPos.z,{count:12,speed:3.4,upBoost:3.5})})}_updateHudScore(){const t=this.hudEl.querySelector("#driver-score");t&&(t.innerHTML=`${Le("star",20)}<span>收集星星：${this.collected} / ${cs}</span>`)}_projectToIsland(t,e){const i=this.domElement.getBoundingClientRect(),n=new pt((t-i.left)/i.width*2-1,-((e-i.top)/i.height)*2+1);this.raycaster.setFromCamera(n,this.camera);const r=new O;if(!this.raycaster.ray.intersectPlane(this.groundPlane,r))return null;const o=Math.hypot(r.x,r.z);if(o>Hi-.8){const a=(Hi-.8)/o;r.x*=a,r.z*=a}return r}_bindInput(){this._onDown=t=>{t.preventDefault(),Z.unlock(),this.isPointerDown=!0;const e=this._projectToIsland(t.clientX,t.clientY);e&&(this.targetPos=e,this.targetRing.position.set(e.x,.12,e.z),this.targetRing.visible=!0,Z.playSoftTap())},this._onMove=t=>{if(!this.isPointerDown)return;const e=this._projectToIsland(t.clientX,t.clientY);e&&(this.targetPos=e,this.targetRing.position.set(e.x,.12,e.z),this.targetRing.visible=!0)},this._onUp=()=>{this.isPointerDown=!1},this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0})}_spawnExhaustPuff(){const t=this.puffs.find(n=>!n.mesh.visible);if(!t)return;const e=this.carPos.x-Math.sin(this.carAngle)*1.15,i=this.carPos.z-Math.cos(this.carAngle)*1.15;t.mesh.position.set(e,.35+this.carHopY,i),t.mesh.scale.setScalar(.55),t.mesh.visible=!0,t.life=0}resize(t,e){this.camera.aspect=t/e,this.isPortrait=e>t,this.camera.updateProjectionMatrix()}update(t){this.time+=t;for(const n of this.clouds)n.mesh.position.y=n.baseY+Math.sin(this.time*.7+n.phase)*.4;if(this.targetRing.visible){const n=1+Math.sin(this.time*9)*.14;this.targetRing.scale.setScalar(n)}let e=0;if(this.targetPos){const n=this.targetPos.x-this.carPos.x,r=this.targetPos.z-this.carPos.z,o=Math.hypot(n,r);if(o>.45){let l=Math.atan2(n,r)-this.carAngle;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;const c=l*Math.min(1,t*8.5);this.carAngle+=c,e=Math.max(-.22,Math.min(.22,l*.25));const h=Math.min(8.6,3.2+o*1.15);this.carSpeed+=(h-this.carSpeed)*Math.min(1,t*7)}else this.carSpeed*=Math.pow(.08,t),!this.isPointerDown&&o<.55&&(this.targetRing.visible=!1,this.targetPos=null)}else this.carSpeed*=Math.pow(.06,t);if(this.carSpeed>.05){this.carPos.x+=Math.sin(this.carAngle)*this.carSpeed*t,this.carPos.z+=Math.cos(this.carAngle)*this.carSpeed*t;const n=Math.hypot(this.carPos.x,this.carPos.z);n<2.85&&n>.001&&(this.carPos.x=this.carPos.x/n*2.85,this.carPos.z=this.carPos.z/n*2.85),n>Hi-.7&&(this.carPos.x=this.carPos.x/n*(Hi-.7),this.carPos.z=this.carPos.z/n*(Hi-.7));for(const r of this.wheels)r.rotation.x+=this.carSpeed*t*2.4;this.puffTimer+=t,this.puffTimer>.14&&(this.puffTimer=0,this._spawnExhaustPuff())}if((this.carHopY>0||this.carHopVel>0)&&(this.carHopY+=this.carHopVel*t,this.carHopVel-=18*t,this.carHopY<=0&&(this.carHopY=0,this.carHopVel=0)),this.carGroup.position.set(this.carPos.x,this.carHopY,this.carPos.z),this.carGroup.rotation.y=this.carAngle,this.carBodyGroup.rotation.z=-e,this.carBodyGroup.position.y=Math.sin(this.time*14)*Math.min(.04,this.carSpeed*.006),this.carShadow){const n=Math.max(.55,1-this.carHopY*.18);this.carShadow.position.set(this.carPos.x,.03,this.carPos.z),this.carShadow.rotation.z=-this.carAngle,this.carShadow.scale.set(2.35*n,3*n,1)}for(const n of this.boostPads)n.cooldown>0?n.cooldown-=t:Math.hypot(this.carPos.x-n.x,this.carPos.z-n.z)<1.35&&(n.cooldown=1.4,this.carHopVel=6.5,this.carSpeed=10.5,Z.playBoing(1.3),this.bursts.burst(n.x,.5,n.z,{count:16,speed:4.5,upBoost:4.8}));for(const n of this.stars)if(n.active&&(n.starMesh.rotation.y+=t*2.2,n.starMesh.position.y=.95+Math.sin(this.time*3.2+n.phase)*.18,Math.hypot(this.carPos.x-n.x,this.carPos.z-n.z)<1.65&&(n.active=!1,n.group.visible=!1,this.collected++,this.carHopVel=4.2,this._updateHudScore(),this.bursts.burst(n.x,1,n.z,{count:22,speed:4.8,upBoost:5.2,scale:1.15}),Z.playStarCollect(this.collected),Z.playVoice(`count_${Math.min(10,this.collected)}`,{force:!0}),this.collected>=cs))){Z.playCelebrate();const r=setTimeout(()=>{this.destroyed||this.bursts.burst(this.carPos.x,2.2,this.carPos.z,{count:48,speed:7,upBoost:7,scale:1.4})},300),o=setTimeout(()=>{this.destroyed||(this.round++,this._spawnStars())},3400);this.timers.push(r,o)}for(const n of this.puffs){if(!n.mesh.visible)continue;n.life+=t;const r=n.life/n.maxLife;if(r>=1){n.mesh.visible=!1;continue}n.mesh.position.y+=n.vy*t;const o=.55+r*.65;n.mesh.scale.setScalar(o*(1-r*.65))}const i=this._getDesiredCameraPos();this.camera.position.x+=(i.x-this.camera.position.x)*Math.min(1,t*3.5),this.camera.position.y+=(i.y-this.camera.position.y)*Math.min(1,t*3.5),this.camera.position.z+=(i.z-this.camera.position.z)*Math.min(1,t*3.5),this.camera.lookAt(this.carPos.x*.35,.3,this.carPos.z*.35),this.bursts.update(t)}destroy(){this.destroyed=!0,this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp)}}function be(s,t={}){return ui(s,{surface:"gloss",clearcoat:.92,...t})}function fi(s=14067314,t={}){return ui(s,{surface:"wood",...t})}function Is(s=15647842,t={}){return ui(s,{surface:"metal",roughness:.18,...t})}function Qn(s=5068392,t={}){return ui(s,{surface:"vinyl",rawColor:!0,clearcoat:.75,...t})}function Fs(s=16772016,t={}){return ui(s,{surface:"emissive",rawColor:!0,glow:t.emissiveIntensity??.55,...t})}function Di(s=28){const t=new ei(s,1,.1,120);return t.position.set(0,0,20),t.lookAt(0,0,0),t}function Ii(s,t,e,i,n,r=0){const o=Math.max(.35,t/Math.max(1,e));s.aspect=o;const a=s.fov*Math.PI/180,l=Math.tan(a/2),c=l*o,h=n/2/l,d=i/2/c,u=Math.max(h,d);s.position.set(0,r,u),s.lookAt(0,r,0),s.updateProjectionMatrix(),s.updateMatrixWorld();const f=2*u*l,p=f*o;return{dist:u,visibleW:p,visibleH:f,aspect:o,centerY:r}}const gc=new Nr,So=new pt,_c=new wi(new O(0,0,1),0);function Je(s,t,e,i,n=0,r=new O){const o=e.getBoundingClientRect();return So.x=(s-o.left)/Math.max(1,o.width)*2-1,So.y=-((t-o.top)/Math.max(1,o.height))*2+1,_c.constant=-n,gc.setFromCamera(So,i),gc.ray.intersectPlane(_c,r),r}function Fi(s,{skyColor:t=12314879,hemiSky:e=16776693,hemiGround:i=11724464,hemiIntensity:n=1.25,sunColor:r=16774358,sunIntensity:o=1.32,rimColor:a=12115199,rimIntensity:l=.56}={}){s.background=new Vt(t);const c=new xh(e,i,n);c.position.set(0,16,8),s.add(c);const h=new Pr(r,o);h.position.set(7,12,16),s.add(h);const d=new Pr(a,l);return d.position.set(-10,-5,10),s.add(d),{hemi:c,sun:h,rim:d}}function li(s,t,e,i=44,n=34,r=-4.5,o={}){return t_(s,t,e,i,n,r,o)}function Ns(s,t={}){return e_(s,t)}function En(s=.7,t=.22,e=.24){const i=Br(e);return new D(new Te(s*2,t*2),i)}function __(s,{z:t=.34,y:e=0,x:i=0,scale:n=1,happy:r=!1,smileColor:o=3875868}={}){const a=new ut;a.position.set(i,e,t),a.scale.setScalar(n);const l=ui(3877408,{rawColor:!0,inkStrength:.2,washLift:.08,edgePool:.2}),c=new Me({color:16776696}),h=ui(15436953,{rawColor:!0,inkStrength:0,washLift:.35,edgePool:.35,transparent:!0,opacity:.56}),d=ui(o,{rawColor:!0,inkStrength:.15,washLift:.05}),u=new _e(.11,10,8);[-.36,.36].forEach(M=>{const E=new D(u,h);E.position.set(M,-.09,.01),E.scale.set(1.15,.72,.45),a.add(E)});const f=new ut,p=new _e(.088,12,10),x=new _e(.032,8,8);[-.22,.22].forEach(M=>{const E=new D(p,l);E.position.set(M,.06,.02),E.scale.set(1,1.08,.75),f.add(E);const C=new D(x,c);C.position.set(M-.026,.095,.075),f.add(C)}),f.visible=!r,a.add(f);const m=new ut,g=new $i(.09,.025,8,14,Math.PI*.85);[-.22,.22].forEach(M=>{const E=new D(g,d);E.position.set(M,.03,.03),E.rotation.z=Math.PI*.075,m.add(E)}),m.visible=r,a.add(m);const v=new $i(.115,.024,8,14,Math.PI*.78),T=new D(v,d);return T.position.set(0,-.03,.025),T.rotation.z=Math.PI*1.11,a.add(T),s.add(a),{face:a,normalEyes:f,happyEyes:m,smile:T}}function Dr(s=.24,t=.14){const e=new ut,i=Qn(3093314),n=be(16708568),r=Is(16107596),o=new D(new qt(s,s,t,18),i);o.rotation.x=Math.PI/2,e.add(o);const a=new D(new qt(s*.76,s*.76,t+.02,16),n);a.rotation.x=Math.PI/2,e.add(a);const l=new ge(s*1.44,s*.14,t+.035);for(let h=0;h<3;h++){const d=new D(l,i);d.rotation.z=h*Math.PI/3,e.add(d)}const c=new D(new qt(s*.26,s*.26,t+.055,12),r);return c.rotation.x=Math.PI/2,e.add(c),e}function x_(){const _g=_ggLoco();if(_g)return _g;const s=new ut,t=[],e=2.65,i=1.25,n=be(16774626),r=be(15227472),o=be(5005427),a=Is(15911003),l=Qn(3554122),c=Fs(16768910,{emissive:16762460,emissiveIntensity:.62}),h=fi(7227181),d=new D(It(e+.16,.22,i*.92,.05),l);d.position.set(0,.34,0),s.add(d),[-.78,.78].forEach(st=>{const at=new D(new ge(.95,.18,i*.82),l);at.position.set(st,.24,0),s.add(at),[-.22,.22].forEach(Pt=>{const ot=new D(new qt(.055,.055,.14,8),a);ot.position.set(st+Pt,.26,i*.44),s.add(ot)}),[-.3,.3].forEach(Pt=>{const ot=Dr(.22,.12);ot.position.set(st+Pt,.22,i*.44),s.add(ot),t.push(ot);const At=Dr(.22,.1);At.position.set(st+Pt,.22,-i*.42),s.add(At),t.push(At)})});const u=new D(It(e,.72,i,.12),r);u.position.set(0,.78,0),s.add(u);const f=new D(It(e-.06,.96,i-.04,.1),n);f.position.set(0,1.54,0),s.add(f);const p=new D(new ge(e+.04,.075,i+.04),a);p.position.set(0,1.13,0),s.add(p);const x=new D(new ge(e+.03,.055,i+.03),n);x.position.set(0,.62,0),s.add(x);const m=i/2-.01;[-.78,0,.78].forEach((st,at)=>{const Pt=at===2?.66:.62,ot=new D(It(Pt+.1,.62,.07,.04),h);ot.position.set(st,1.54,m),s.add(ot);const At=new D(new ge(Pt,.52,.05),c);At.position.set(st,1.54,m+.02),s.add(At);const ne=new D(new ge(Pt+.02,.04,.065),h);ne.position.set(st,1.67,m+.03),s.add(ne)});const g=new ut,v=new D(new _e(.16,12,10),_t(13930068));g.add(v),[-.12,.12].forEach(st=>{const at=new D(new _e(.065,10,8),_t(13930068));at.position.set(st,.12,-.02),g.add(at)});const T=new D(new _e(.075,10,8),_t(16771012));T.position.set(.05,-.03,.11),g.add(T);const M=new D(new qt(.15,.16,.09,12),be(3033725));M.position.set(0,.15,0),g.add(M);const E=new D(new ge(.18,.03,.14),l);E.position.set(.08,.11,.04),g.add(E);const C=new D(new _e(.032,8,8),a);C.position.set(.06,.16,.13),g.add(C),g.position.set(.76,1.46,m+.06),g.scale.setScalar(.92),s.add(g);const _=new D(new ge(.06,.54,i*.72),c);_.position.set(e/2-.02,1.54,0),s.add(_);const b=new D(It(e+.24,.14,i+.16,.05),n);b.position.set(0,2.04,0),s.add(b);const I=new D(It(e+.06,.24,i*.88,.11),o);I.position.set(0,2.18,0),s.add(I);const w=new D(It(.24,.22,.62,.04),l);w.position.set(e/2+.02,2.16,0),s.add(w);const A=new D(new ge(.06,.14,.48),Fs(16773048,{emissiveIntensity:.7}));A.position.set(e/2+.13,2.16,0),s.add(A);const F=new ut;F.position.set(-.22,2.3,0);const B=new D(new ge(.76,.06,.56),l);F.add(B),[-.28,.28].forEach(st=>{const at=new D(new qt(.045,.055,.09,8),n);at.position.set(st,.06,.2),F.add(at)});const P=Qn(5397102),k=new qt(.022,.022,.52,6);[-.2,.2].forEach(st=>{const at=new D(k,P);at.position.set(-.18,.22,st),at.rotation.z=.74,F.add(at);const Pt=new D(k,P);Pt.position.set(.18,.22,st),Pt.rotation.z=-.74,F.add(Pt);const ot=new D(k,P);ot.position.set(-.18,.54,st),ot.rotation.z=-.74,F.add(ot);const At=new D(k,P);At.position.set(.18,.54,st),At.rotation.z=.74,F.add(At)});const Y=Is(15247445);[-.1,.1].forEach(st=>{const at=new D(new ge(.08,.045,.68),Y);at.position.set(st,.74,0),F.add(at)}),s.add(F);const H=new D(new qt(.12,.09,.34,14),l);H.position.set(.84,2.42,0),s.add(H);const nt=new D(new $i(.12,.035,8,16),a);nt.rotation.x=Math.PI/2,nt.position.set(.84,2.58,0),s.add(nt);const X=new D(new _e(.12,12,10,0,Math.PI*2,0,Math.PI*.65),a);X.position.set(.42,2.34,0),s.add(X);const tt=new D(new qt(.19,.16,.22,16),a);tt.rotation.z=Math.PI/2,tt.position.set(e/2+.08,.94,0),s.add(tt);const it=new D(new _e(.15,14,12),new qu({color:16775372,emissive:16770168,emissiveIntensity:.95,roughness:.1}));it.position.set(e/2+.17,.94,0),it.scale.set(.5,1,1),s.add(it);const Rt=new D(It(.32,.24,i*.94,.06),r);Rt.position.set(e/2+.14,.42,0),s.add(Rt),[-.24,0,.24].forEach(st=>{const at=new D(new ge(.35,.14,.1),n);at.position.set(e/2+.15,.42,st),s.add(at)});const Bt=new D(new qt(.05,.05,.42,10),l);Bt.rotation.z=Math.PI/2,Bt.position.set(-e/2-.18,.42,0),s.add(Bt);const q=new D(new qt(.16,.16,.05,16),a);return q.rotation.x=Math.PI/2,q.position.set(0,.82,i/2+.01),s.add(q),{group:s,wheels:t,pantograph:F,headlight:it,puffOrigin:new O(.84,2.68,0),width:e+.35}}function v_(s,t,e=""){const _g=_ggWagon(s,t,e,(lbl,col)=>Ns(lbl,{bg:"#FFFDF8",border:`#${col.toString(16).padStart(6,"0")}`,color:"#4A3122",canvasW:220,canvasH:88,worldW:1.12,worldH:.44,fontSize:44}),()=>new D(new ci(.62,.76,28),new Me({color:16770155,transparent:!0,opacity:.9,side:xe})));if(_g)return _g;const i=new ut,n=[],r=2.08,o=.78,a=1.2,l=be(s),c=be(t),h=be(16775142),d=Is(15911003),u=Qn(3554122),f=Fs(16773290,{emissive:16765536,emissiveIntensity:.78}),p=new D(It(r+.16,.2,a*.9,.05),u);p.position.set(0,.34,0),i.add(p),[-.58,.58].forEach(w=>{const A=Dr(.22,.12);A.position.set(w,.22,a*.44),i.add(A),n.push(A);const F=Dr(.22,.1);F.position.set(w,.22,-a*.42),i.add(F),n.push(F)});const x=new D(new ge(r-.1,.14,a-.1),fi(13209429));x.position.set(0,.5,0),i.add(x);const m=new D(It(r,o,.14,.06),l);m.position.set(0,.84,a/2-.07),i.add(m);const g=new D(It(r,o+.18,.14,.06),c);g.position.set(0,.92,-a/2+.07),i.add(g),[-r/2+.07,r/2-.07].forEach(w=>{const A=new D(It(.14,o,a,.05),l);A.position.set(w,.84,0),i.add(A)});const v=new D(It(r+.08,.11,.18,.04),h);v.position.set(0,1.24,a/2-.07),i.add(v);const T=new D(new ge(r+.05,.06,.06),d);T.position.set(0,.64,a/2+.01),i.add(T);const M=new qt(.032,.036,.84,8);[[-r/2+.12,a/2-.12],[r/2-.12,a/2-.12],[-r/2+.12,-a/2+.12],[r/2-.12,-a/2+.12]].forEach(([w,A])=>{const F=new D(M,d);F.position.set(w,1.64,A),i.add(F)});const E=new D(It(r+.2,.14,a+.12,.06),h);E.position.set(0,2.08,0),i.add(E);const C=new D(It(r+.04,.1,a*.78,.04),l);C.position.set(0,2.18,0),i.add(C),[-r/2+.24,r/2-.24].forEach(w=>{const A=new D(new _e(.085,10,8),f);A.scale.set(.85,1.2,.85),A.position.set(w,1.94,a/2-.04),i.add(A)}),[-r/2-.16,r/2+.16].forEach(w=>{const A=new D(new qt(.048,.048,.34,8),u);A.rotation.z=Math.PI/2,A.position.set(w,.42,0),i.add(A)});let _=null;e&&(_=Ns(e,{bg:"#FFFDF8",border:`#${s.toString(16).padStart(6,"0")}`,color:"#4A3122",canvasW:220,canvasH:88,worldW:1.12,worldH:.44,fontSize:44}),_.position.set(0,.9,a/2+.04),i.add(_));const b=new D(new ci(.62,.76,28),new Me({color:16770155,transparent:!0,opacity:.9,side:xe}));b.position.set(0,1.56,.1),b.visible=!1,i.add(b);const I=new ut;return I.position.set(0,1.38,.04),i.add(I),{group:i,wheels:n,riderAnchor:I,badgeMesh:_,highlightRing:b,width:r+.32}}function M_(s=28,t=0){const _g=_ggViaduct(s,t);if(_g)return _g;const e=new ut;e.position.y=t;const i=Qn(8950952,{roughness:.25,metalness:.8}),n=fi(9067320),r=_t(15260101),o=_t(13929578),a=_t(16248024),l=Qn(4938862),c=Fs(16769172,{emissive:16757575,emissiveIntensity:.85});[-.42,.42].forEach(E=>{const C=new D(new ge(s,.08,.09),i);C.position.set(0,-.04,E),e.add(C)});const h=new ge(.24,.09,1.38),d=Math.floor(s/.65);for(let E=0;E<=d;E++){const C=-s/2+E*.65,_=new D(h,n);_.position.set(C,-.11,0),e.add(_)}const u=new D(new ge(s,.24,1.75),a);u.position.set(0,-.26,0),e.add(u);const f=new D(new ge(s,.56,1.56),o);f.position.set(0,-.66,-.04),e.add(f);const p=new ge(.68,1.6,1.15),x=3.2,m=Math.ceil(s/x);for(let E=-m/2;E<=m/2;E++){const C=E*x,_=new D(p,r);_.position.set(C,-1.55,-.92),e.add(_)}const g=5.4;for(let E=-10.8;E<=10.8;E+=g){const C=new D(new qt(.065,.085,3.85,10),l);C.position.set(E,1.75,-1.05),e.add(C);const _=new D(new ge(.08,.08,1.3),l);_.position.set(E,3.25,-.46),e.add(_);const b=new D(new qt(.025,.025,.85,6),l);b.position.set(E,2.95,-.75),b.rotation.x=.78,e.add(b);const I=new D(new _e(.15,12,10),c);I.scale.set(.85,1.22,.85),I.position.set(E,2.74,-.82),e.add(I);const w=new D(new qt(.09,.1,.05,10),l);w.position.set(E,2.92,-.82),e.add(w)}const v=new D(new qt(.018,.018,s,6),l);v.rotation.z=Math.PI/2,v.position.set(0,3.12,0),e.add(v);const T=_t(10019734),M=_t(8377478);return[[-6.5,-1.8,-3.2,6.2,2.4],[.5,-1.9,-3.6,7,2.8],[7.2,-1.7,-3.1,6,2.5]].forEach(([E,C,_,b,I],w)=>{const A=new D(new _e(1,18,12),w%2===0?T:M);A.position.set(E,C,_),A.scale.set(b,I,1.2),e.add(A)}),[[-5.8,-.25,-2.5,16771266,14247001],[5.6,-.2,-2.6,16773851,6064824]].forEach(([E,C,_,b,I])=>{const w=new ut,A=new D(It(1.15,.95,.8,.06),_t(b));A.position.y=.48,w.add(A);const F=new D(new ts(.92,.65,4),be(I));F.rotation.y=Math.PI/4,F.position.y=1.22,w.add(F);const B=new D(new ge(.32,.32,.05),Fs(16770457));B.position.set(0,.56,.41),w.add(B),w.position.set(E,C,_),e.add(w)}),[[-7.8,-.3,-2.3,1,7788146],[-3.6,-.2,-2.5,.82,9298043],[3.4,-.25,-2.4,.9,7260527],[7.8,-.3,-2.2,1.05,7788146]].forEach(([E,C,_,b,I])=>{const w=zs(b,I);w.position.set(E,C,_),e.add(w)}),e}function Oh(s,t=.85){const e=new Bs;if(s==="circle")e.absarc(0,0,t*.9,0,Math.PI*2,!1);else if(s==="square"){const i=t*.78,n=t*.24;e.moveTo(-i+n,-i),e.lineTo(i-n,-i),e.quadraticCurveTo(i,-i,i,-i+n),e.lineTo(i,i-n),e.quadraticCurveTo(i,i,i-n,i),e.lineTo(-i+n,i),e.quadraticCurveTo(-i,i,-i,i-n),e.lineTo(-i,-i+n),e.quadraticCurveTo(-i,-i,-i+n,-i)}else if(s==="triangle"){const i=t*.88,n=-t*.72,r=t*.92;e.moveTo(0,i),e.lineTo(-r,n),e.lineTo(r,n),e.closePath()}else if(s==="star"){for(let i=0;i<10;i++){const n=i*Math.PI/5+Math.PI/2,r=i%2===0?t*.96:t*.47,o=Math.cos(n)*r,a=Math.sin(n)*r;i===0?e.moveTo(o,a):e.lineTo(o,a)}e.closePath()}else if(s==="heart"){const i=t*.88;e.moveTo(0,-i*.82),e.bezierCurveTo(-i*1.38,i*.05,-i*.88,i*1.12,0,i*.34),e.bezierCurveTo(i*.88,i*1.12,i*1.38,i*.05,0,-i*.82),e.closePath()}else if(s==="moon"){const i=t*.92;e.moveTo(i*.34,i*.86),e.bezierCurveTo(-i*.94,i*.8,-i*.96,-i*.82,i*.38,-i*.84),e.bezierCurveTo(-i*.24,-i*.54,-i*.26,i*.52,i*.34,i*.86),e.closePath()}return e}function y_(s,t,e,i=.82,n=!1){const _g=_ggShape(s,t,e,i,n,(p,o)=>__(p,o),sz=>new D(new ci(sz*.98,sz*1.16,28),new Me({color:16770155,transparent:!0,opacity:.9,side:xe})));if(_g)return _g;const r=new ut,o=Oh(s,i*.88),a=i*.34,l=i*.14,c=new Sn(o,{depth:a,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:l,bevelThickness:l,curveSegments:10});c.center();const h=new D(c,be(t,{roughness:.34}));r.add(h);const d=new Sn(o,{depth:a*.4,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:l*1.12,bevelThickness:l*.7,curveSegments:8});d.center();const u=new D(d,be(e,{roughness:.45}));u.position.z=-a*.42,r.add(u);const f=s==="moon"?-i*.2:0,p=s==="triangle"?-i*.16:s==="heart"?i*.04:0,x=s==="moon"?i*.52:i*.72,m=__(r,{z:a/2+l-.02,x:f,y:p,scale:x,happy:n}),g=new D(new ci(i*.98,i*1.16,28),new Me({color:16770155,transparent:!0,opacity:.9,side:xe}));return g.position.z=-a*.5,g.visible=!1,r.add(g),{group:r,mesh:h,faceRig:m,halo:g}}function S_(s,t,e=.86){const i=new ut,n=Oh(s,e*.92),r=new Sn(n,{depth:.08,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:e*.13,bevelThickness:.05,curveSegments:10});r.center();const o=new D(r,_t(t,{}));o.position.z=-.05,i.add(o);const a=new Ba(n,10),l=new D(a,ui(13215874,{rawColor:!0,inkStrength:.3,washLift:.25,edgePool:.45}));l.position.z=.045,i.add(l);const c=new D(new ci(e*.98,e*1.14,28),new Me({color:16770155,transparent:!0,opacity:.85,side:xe}));return c.position.z=.06,c.visible=!1,i.add(c),{group:i,rimMesh:o,pocketMesh:l,hintRing:c}}function Ir(s,t=1){return s==="bear"?s_(t):Gr(s,t,{baseSize:2.02})}function _a(s,t=1){return Gr(s,t,{baseSize:1.9})}function Ha(s,t=1){return["bear","cat","dog","frog","duck","bunny"].includes(s)?Ir(s,t):_a(s,t)}function b_(s,t=1,e=5983869){return r_(s,t,e,{baseSize:1.98})}function w_(s,t=1){return Gr(s,t,{baseSize:2.22})}function E_(s=16767065,t=1){const _g=_ggNote(s,t);if(_g)return _g;const e=new ut,i=be(s,{emissive:s,emissiveIntensity:.14}),n=new D(new _e(.22,12,10),i);n.scale.set(1.22,.88,.72),n.rotation.z=.35,n.position.set(-.08,-.24,0),e.add(n);const r=new D(new qt(.055,.055,.74,8),i);r.position.set(.12,.1,0),e.add(r);const o=new D(new $i(.18,.052,8,12,Math.PI*.9),i);return o.position.set(.28,.32,0),o.rotation.z=-.4,e.add(o),e.scale.setScalar(t),e}function T_(s,t=.75,e=null){return l_(s,t,e)}function Tn(s,t=""){s.innerHTML=`
    <div class="hud3d-top">
      <div class="clay-pill mission-pill" id="flat-hud-pill">${yo(t,20)}</div>
    </div>
    <div class="flat-toast" id="flat-toast"></div>
  `;const e=s.querySelector("#flat-hud-pill"),i=s.querySelector("#flat-toast");let n=null;return{setPill(r,o=!1){e&&(e.innerHTML=yo(r,20),e.classList.toggle("done",o))},showToast(r,o=1350){i&&(i.innerHTML=yo(r,22),i.classList.add("show"),clearTimeout(n),n=setTimeout(()=>i.classList.remove("show"),o))},destroy(){clearTimeout(n)}}}const oi="#5B3E2C";function Gs(s){const t=new dn(s);return t.colorSpace=Oe,t.generateMipmaps=!1,t.minFilter=fe,t.magFilter=fe,t.needsUpdate=!0,t}function Va(s,t,e,i,n,r,{darker:o=!1}={}){const a=s.createRadialGradient(e+(n-e)*.34,i+(r-i)*.28,4,(e+n)*.5,(i+r)*.52,Math.max(n-e,r-i)*.68);o?(a.addColorStop(0,"#E4B17A"),a.addColorStop(.55,"#C98A50"),a.addColorStop(.88,"#AE6F39"),a.addColorStop(1,"#995D2B")):(a.addColorStop(0,"#F7D8A8"),a.addColorStop(.42,"#E2A96C"),a.addColorStop(.84,"#C8874B"),a.addColorStop(1,"#B5733A")),s.fillStyle=a,s.fill(t),s.save(),s.clip(t);let l=o?913:417;for(let c=0;c<26;c++){l=l*1664525+1013904223>>>0;const h=e+(l>>>16)/65535*(n-e);l=l*1664525+1013904223>>>0;const d=i+(l>>>16)/65535*(r-i),u=1.6+c%3*1.4;s.fillStyle=c%3===0?"rgba(255, 246, 224, 0.24)":"rgba(136, 82, 42, 0.16)",s.beginPath(),s.arc(h,d,u,0,Math.PI*2),s.fill()}s.fillStyle=o?"rgba(255, 244, 218, 0.14)":"rgba(255, 250, 232, 0.30)",s.beginPath(),s.ellipse(e+(n-e)*.36,i+(r-i)*.28,(n-e)*.22,(r-i)*.14,-.4,0,Math.PI*2),s.fill(),s.restore()}function xc(s,t,e,i,n=5){s.save(),s.beginPath();const r=4,o=(e-t)/r;s.moveTo(t,i);for(let a=0;a<r;a++){const l=t+(a+.5)*o,c=t+(a+1)*o;s.quadraticCurveTo(l,i+(a%2===0?n:-n),c,i)}s.lineWidth=8.5,s.lineCap="round",s.strokeStyle=oi,s.stroke(),s.lineWidth=5.5,s.strokeStyle="#FFFDF7",s.stroke(),s.restore()}function gr({isLeg:s=!1,darker:t=!1}={}){const i=document.createElement("canvas");i.width=128,i.height=128;const n=i.getContext("2d"),r=128/2;n.save();const o=new Path2D;return s?(o.moveTo(r-17,18),o.quadraticCurveTo(r,6,r+17,18),o.lineTo(r+20,78),o.quadraticCurveTo(r+34,84,r+32,98),o.quadraticCurveTo(r+28,114,r+2,113),o.quadraticCurveTo(r-21,112,r-21,92),o.lineTo(r-17,18)):(o.moveTo(r-15,18),o.quadraticCurveTo(r,6,r+15,18),o.lineTo(r+18,76),o.quadraticCurveTo(r+26,84,r+18,96),o.quadraticCurveTo(r+6,110,r-10,102),o.quadraticCurveTo(r-21,94,r-17,76),o.lineTo(r-15,18)),o.closePath(),n.save(),n.lineWidth=10,n.lineJoin="round",n.strokeStyle="rgba(255, 253, 247, 0.85)",n.stroke(o),n.restore(),Va(n,o,r-26,10,r+34,114,{darker:t}),n.lineWidth=4.2,n.lineJoin="round",n.strokeStyle=oi,n.stroke(o),s?xc(n,r-17,r+19,75,5):xc(n,r-14,r+16,72,4.5),n.restore(),Gs(i)}function A_(){const t=document.createElement("canvas");t.width=160,t.height=160;const e=t.getContext("2d"),i=160/2,n=160/2,r=new Path2D;return r.ellipse(i,n+4,42,54,0,0,Math.PI*2),e.save(),e.lineWidth=11,e.strokeStyle="rgba(255, 253, 247, 0.88)",e.stroke(r),e.restore(),Va(e,r,i-44,n-50,i+44,n+58,{darker:!1}),e.lineWidth=4.6,e.strokeStyle=oi,e.stroke(r),[[i+6,n-10,"#8DCBE6","#DDF3FC"],[i+6,n+20,"#96D19A","#E4F8E4"]].forEach(([o,a,l,c])=>{const h=e.createRadialGradient(o-4,a-4,2,o,a,13);h.addColorStop(0,c),h.addColorStop(.55,l),h.addColorStop(1,l),e.beginPath(),e.arc(o,a,12.5,0,Math.PI*2),e.fillStyle=h,e.fill(),e.lineWidth=3.2,e.strokeStyle=oi,e.stroke()}),Gs(t)}function hs(s="run"){const e=document.createElement("canvas");e.width=192,e.height=192;const i=e.getContext("2d"),n=192/2,r=192/2,o=68,a=new Path2D;a.arc(n,r+4,o,0,Math.PI*2),i.save(),i.lineWidth=12,i.strokeStyle="rgba(255, 253, 247, 0.9)",i.stroke(a),i.restore(),Va(i,a,n-o,r+4-o,n+o,r+4+o,{darker:!1}),i.lineWidth=4.8,i.strokeStyle=oi,i.stroke(a),i.save(),i.lineCap="round",i.lineJoin="round";const l=new Path2D;l.moveTo(n-22,r-50),l.bezierCurveTo(n-12,r-76,n+22,r-76,n+24,r-52),l.bezierCurveTo(n+24,r-38,n+4,r-38,n+6,r-50),i.lineWidth=12.5,i.strokeStyle=oi,i.stroke(l),i.lineWidth=8.2,i.strokeStyle="#FFFDF7",i.stroke(l),i.restore();const c=n+8,h=r+6;for(const d of[c-31,c+29]){const u=i.createRadialGradient(d,h+14,2,d,h+14,17);u.addColorStop(0,"rgba(235, 126, 136, 0.62)"),u.addColorStop(1,"rgba(235, 126, 136, 0)"),i.fillStyle=u,i.beginPath(),i.arc(d,h+14,17,0,Math.PI*2),i.fill()}i.lineCap="round";for(const[d,u]of[[c-20,-.25],[c+18,.25]])i.save(),i.translate(d,h-25),i.rotate(s==="ouch"?-u*1.4:u),i.beginPath(),i.ellipse(0,0,10,4.5,0,0,Math.PI*2),i.fillStyle="#FFFDF7",i.fill(),i.lineWidth=2.4,i.strokeStyle=oi,i.stroke(),i.restore();if(i.strokeStyle=oi,i.fillStyle=oi,s==="run"||s==="slide"){for(const d of[c-18,c+18])i.beginPath(),i.ellipse(d,h-4,7.2,8.2,0,0,Math.PI*2),i.fill(),i.fillStyle="#FFFDF8",i.beginPath(),i.arc(d-2.2,h-7,2.8,0,Math.PI*2),i.fill(),i.fillStyle=oi;s==="slide"?(i.beginPath(),i.arc(c+2,h+10,14,.1*Math.PI,.85*Math.PI),i.lineWidth=4.6,i.stroke()):(i.beginPath(),i.arc(c,h+10,17,.05*Math.PI,.95*Math.PI),i.closePath(),i.fillStyle="#8F423B",i.fill(),i.lineWidth=3.8,i.stroke(),i.beginPath(),i.ellipse(c,h+21,9,5,0,0,Math.PI*2),i.fillStyle="#EA8E94",i.fill())}else if(s==="blink"||s==="happy"){i.lineWidth=5;for(const d of[c-18,c+18])i.beginPath(),i.arc(d,h-1,9.5,Math.PI*1.12,Math.PI*1.88),i.stroke();i.beginPath(),i.arc(c,h+9,19,.04*Math.PI,.96*Math.PI),i.closePath(),i.fillStyle="#8F423B",i.fill(),i.lineWidth=3.8,i.stroke(),i.beginPath(),i.ellipse(c,h+21,10,5.5,0,0,Math.PI*2),i.fillStyle="#EC9299",i.fill()}else s==="ouch"&&(i.lineWidth=4.6,i.beginPath(),i.moveTo(c-26,h-11),i.lineTo(c-10,h+3),i.moveTo(c-10,h-11),i.lineTo(c-26,h+3),i.stroke(),i.beginPath(),i.arc(c+18,h-4,10.5,0,Math.PI*2),i.fillStyle="#FFFDF8",i.fill(),i.stroke(),i.beginPath(),i.arc(c+18,h-4,3.8,0,Math.PI*2),i.fillStyle=oi,i.fill(),i.beginPath(),i.ellipse(c+1,h+19,8,10.5,0,0,Math.PI*2),i.fillStyle="#8F423B",i.fill(),i.stroke());return Gs(e)}function C_(){const e=document.createElement("canvas");e.width=160,e.height=80;const i=e.getContext("2d"),n=i.createLinearGradient(20,12,140,68);return n.addColorStop(0,"#F5A6A2"),n.addColorStop(.5,"#E37A76"),n.addColorStop(1,"#C45B59"),i.beginPath(),i.moveTo(22,22),i.quadraticCurveTo(80,40,138,22),i.quadraticCurveTo(148,40,134,56),i.quadraticCurveTo(80,72,26,56),i.quadraticCurveTo(12,40,22,22),i.closePath(),i.fillStyle=n,i.fill(),i.lineWidth=4.2,i.strokeStyle=oi,i.stroke(),i.beginPath(),i.moveTo(34,34),i.quadraticCurveTo(80,48,124,34),i.lineWidth=3,i.strokeStyle="rgba(255, 245, 238, 0.55)",i.stroke(),Gs(e)}function vc(s=!1){const i=document.createElement("canvas");i.width=160,i.height=80;const n=i.getContext("2d"),r=n.createLinearGradient(148,20,12,60);return r.addColorStop(0,"#DF7672"),r.addColorStop(.55,"#EB9590"),r.addColorStop(1,"#F5B5B0"),n.beginPath(),n.moveTo(148,26),n.quadraticCurveTo(86,14,24,24),s?(n.lineTo(8,20),n.lineTo(22,34),n.lineTo(6,42),n.lineTo(22,48),n.lineTo(10,62),n.lineTo(28,56)):n.lineTo(18,56),n.quadraticCurveTo(86,62,148,52),n.closePath(),n.fillStyle=r,n.fill(),n.lineWidth=4,n.lineJoin="round",n.strokeStyle=oi,n.stroke(),Gs(i)}function Vi(s,t,e,i=0,n=0){const r=new Te(t,e),o=new Me({map:s,transparent:!0,depthWrite:!1,toneMapped:!1,side:xe}),a=new D(r,o);return a.position.set(i,n,0),{mesh:a,mat:o}}function R_(s=1){const _g=_ggCookie(s);if(_g)return _g;const t=new ut,e=new ut;t.add(e);const i={frontLeg:gr({isLeg:!0,darker:!1}),backLeg:gr({isLeg:!0,darker:!0}),frontArm:gr({isLeg:!1,darker:!1}),backArm:gr({isLeg:!1,darker:!0}),torso:A_(),collar:C_(),scarf1:vc(!1),scarf2:vc(!0),faces:{run:hs("run"),blink:hs("blink"),happy:hs("happy"),slide:hs("slide"),ouch:hs("ouch")}},n=new ut;n.position.set(-.15,.25,-.1);const r=Vi(i.scarf1,.68,.34,-.28,0);n.add(r.mesh);const o=new ut;o.position.set(-.49,0,-.01);const a=Vi(i.scarf2,.66,.34,-.27,0);o.add(a.mesh),n.add(o),e.add(n);const l=new ut;l.position.set(.08,.14,-.07);const c=Vi(i.backArm,.56,.56,0,-.2);l.add(c.mesh),e.add(l);const h=new ut;h.position.set(-.08,-.24,-.04);const d=Vi(i.backLeg,.64,.64,.02,-.24);h.add(d.mesh),e.add(h);const u=Vi(i.torso,.86,.86,0,-.02);u.mesh.position.z=0,e.add(u.mesh);const f=new ut;f.position.set(.06,-.24,.04);const p=Vi(i.frontLeg,.64,.64,.02,-.24);f.add(p.mesh),e.add(f);const x=new ut;x.position.set(.02,.3,.06);const m=Vi(i.faces.run,.94,.94,.02,.34);x.add(m.mesh),e.add(x);const g=Vi(i.collar,.66,.33,-.02,.25);g.mesh.position.z=.08,e.add(g.mesh);const v=new ut;v.position.set(-.1,.14,.1);const T=Vi(i.frontArm,.56,.56,0,-.2);v.add(T.mesh),e.add(v),t.scale.setScalar(s);let M=0,E=0,C=2.4,_=0,b="run";const I=B=>{B===b||!i.faces[B]||(b=B,m.mat.map=i.faces[B],m.mat.needsUpdate=!0)},w=(B,P,k)=>B+(P-B)*k;return{group:t,updatePose:(B,{time:P=0,speed:k=4.6,grounded:Y=!0,velY:H=0,sliding:nt=!1,hurt:X=!1,excited:tt=!1,bonus:it=!1,flipAngle:Rt=0,finished:Bt=!1}={})=>{const q=Math.min(1,B*16);let st=!1;C-=B,C<=0&&(_=.13,C=2.6+Math.random()*2.2),_>0&&(_-=B);let at=-.14,Pt=0,ot=.04,At=0,ne=0,Ut=0,Wt=0,$t=.08,Q=.04;if(Bt)I("happy"),at=Math.sin(P*5)*.08,Pt=Math.abs(Math.sin(P*6))*.12,Ut=-2.25+Math.sin(P*10)*.24,Wt=2.25-Math.sin(P*10)*.24,At=.28,ne=-.28,$t=.15+Math.sin(P*7)*.2,Q=Math.sin(P*7-1)*.25;else if(X)I("ouch"),at=.34+Math.sin(P*24)*.08,ot=-.16,Ut=-1.35+Math.sin(P*28)*.65,Wt=1.45-Math.sin(P*28)*.65,At=.55+Math.sin(P*24)*.3,ne=-.45-Math.sin(P*24)*.3,$t=-.18+Math.sin(P*18)*.28,Q=Math.sin(P*18-1.2)*.35;else if(it)I("happy"),at=-.52+Math.max(-.35,Math.min(.4,H*.07)),ot=.35,Ut=-1.65+Math.sin(P*9)*.2,Wt=2.35-Math.sin(P*9)*.2,At=-.45+Math.sin(P*12)*.28,ne=-.65-Math.sin(P*12)*.28,$t=.45+Math.sin(P*14)*.2,Q=Math.sin(P*14-1.1)*.3;else if(nt)I("slide"),at=1.06,Pt=-.34,ot=-.78,At=.42,ne=.24,Ut=-.72,Wt=1.15,$t=-1.04+Math.sin(P*15)*.12,Q=Math.sin(P*15-1.1)*.22;else if(!Y)I(tt||H>2?"happy":"run"),H>.8?(at=-.06,ot=.08,Ut=-1.85,Wt=2.25,At=.82,ne=-.72,$t=-.36+Math.sin(P*14)*.14,Q=-.18+Math.sin(P*14-1)*.2):(at=-.16,ot=.04,Ut=-1.35,Wt=1.65,At=.34,ne=-.36,$t=.42+Math.sin(P*13)*.16,Q=.24+Math.sin(P*13-1)*.22);else{I(tt?"happy":_>0?"blink":"run"),M+=B*(k*2.55);const ft=Math.floor(M/Math.PI);ft!==E&&(E=ft,st=!0);const ht=Math.sin(M),Lt=Math.abs(Math.cos(M));At=ht*.96,ne=-ht*.96,Ut=-ht*.88+.12,Wt=ht*.88+.12,at=-.14-Lt*.05,Pt=Lt*.13-.04,ot=.08+Math.sin(M*2)*.055,$t=.12+Math.sin(P*12)*.18,Q=Math.sin(P*12-1.15)*.28}return e.position.y=w(e.position.y,Pt,q),e.rotation.z=Rt>.01?Rt:w(e.rotation.z,at,q),x.rotation.z=w(x.rotation.z,ot,q),f.rotation.z=w(f.rotation.z,At,q*1.15),h.rotation.z=w(h.rotation.z,ne,q*1.15),v.rotation.z=w(v.rotation.z,Ut,q*1.15),l.rotation.z=w(l.rotation.z,Wt,q*1.15),n.rotation.z=w(n.rotation.z,$t,q),o.rotation.z=w(o.rotation.z,Q,q),{footstep:st}},dispose:()=>{i.frontLeg.dispose(),i.backLeg.dispose(),i.frontArm.dispose(),i.backArm.dispose(),i.torso.dispose(),i.collar.dispose(),i.scarf1.dispose(),i.scarf2.dispose(),Object.values(i.faces).forEach(B=>B.dispose())}}}const Mc="kids_runner_best_score_v1",Hn=["B","O","N","U","S"],xa=["#E38282","#EBAC68","#F0CF64","#86C282","#7DB8D8"],_r=[{name:"奶油草地烘培村",skyHex:15004665,hill1:9817995,hill2:8173690},{name:"草莓晚霞糖果橋",skyHex:16245718,hill1:14264460,hill2:12749438},{name:"星空銀河餅乾城",skyHex:2504032,hill1:6452126,hill2:4938629}],P_=["#F08A9B","#84C6E6","#F5D064","#8FD18E","#C3A2E0"];function bi(s,t={}){const i=document.createElement("canvas");i.width=128,i.height=128;const n=i.getContext("2d"),r=128/2,o=128/2,a="#5E4636";if(s==="jelly"){const c=t.color||"#F08A9B";n.save(),n.translate(r,o),n.rotate(-.18),n.beginPath(),n.ellipse(0,0,34,25,0,0,Math.PI*2);const h=n.createRadialGradient(-10,-10,4,0,0,38);h.addColorStop(0,"#FFFDF7"),h.addColorStop(.35,c),h.addColorStop(1,c),n.fillStyle=h,n.globalAlpha=.92,n.fill(),n.globalAlpha=1,n.lineWidth=4,n.strokeStyle=a,n.stroke(),n.fillStyle="rgba(255,253,246,0.82)",n.beginPath(),n.ellipse(-11,-10,10,5,-.4,0,Math.PI*2),n.fill(),n.fillStyle=a,n.beginPath(),n.arc(-8,2,2.8,0,Math.PI*2),n.arc(8,2,2.8,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(0,4,5.5,.2,Math.PI-.2),n.lineWidth=2.6,n.lineCap="round",n.stroke(),n.restore()}else if(s==="bear_pink"||s==="bear_yellow"||s==="bear_rainbow"){const c=s==="bear_rainbow",h=s==="bear_pink"?"#F29BB0":"#F6CE62",d=c?n.createLinearGradient(22,20,106,108):n.createRadialGradient(r-12,o-14,6,r,o,48);if(c?(d.addColorStop(0,"#F598A8"),d.addColorStop(.35,"#F8DC78"),d.addColorStop(.68,"#98D9A2"),d.addColorStop(1,"#8CCBE8")):(d.addColorStop(0,"#FFFDF5"),d.addColorStop(.32,h),d.addColorStop(1,h)),c){const u=n.createRadialGradient(r,o,18,r,o,62);u.addColorStop(0,"rgba(255, 244, 188, 0.72)"),u.addColorStop(1,"rgba(255, 244, 188, 0)"),n.fillStyle=u,n.fillRect(0,0,128,128)}n.fillStyle=d,n.strokeStyle=a,n.lineWidth=4;for(const u of[r-24,r+24])n.beginPath(),n.arc(u,o-28,13,0,Math.PI*2),n.fill(),n.stroke();n.beginPath(),n.ellipse(r,o+20,29,24,0,0,Math.PI*2),n.fill(),n.stroke(),n.beginPath(),n.arc(r,o-8,28,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#FFFDF5",n.beginPath(),n.ellipse(r,o-1,11,8,0,0,Math.PI*2),n.fill(),n.fillStyle=a,n.beginPath(),n.arc(r-11,o-12,3.3,0,Math.PI*2),n.arc(r+11,o-12,3.3,0,Math.PI*2),n.arc(r,o-4,3,0,Math.PI*2),n.fill(),n.fillStyle="rgba(235, 118, 136, 0.48)",n.beginPath(),n.arc(r-18,o-4,5.5,0,Math.PI*2),n.arc(r+18,o-4,5.5,0,Math.PI*2),n.fill()}else if(s==="coin"){const c=n.createRadialGradient(r-12,o-12,6,r,o,42);c.addColorStop(0,"#FFF8D4"),c.addColorStop(.55,"#F4C95D"),c.addColorStop(1,"#CC922C"),n.beginPath(),n.arc(r,o,38,0,Math.PI*2),n.fillStyle=c,n.fill(),n.lineWidth=4.2,n.strokeStyle=a,n.stroke(),n.beginPath(),n.arc(r,o,28,0,Math.PI*2),n.lineWidth=2,n.strokeStyle="rgba(255, 252, 236, 0.85)",n.stroke(),n.save(),n.translate(r,o),n.beginPath();for(let h=0;h<10;h++){const d=h*Math.PI/5-Math.PI/2,u=h%2===0?17:8;h===0?n.moveTo(Math.cos(d)*u,Math.sin(d)*u):n.lineTo(Math.cos(d)*u,Math.sin(d)*u)}n.closePath(),n.fillStyle="#FFFDF5",n.fill(),n.restore()}else if(s==="potion"){const c=n.createRadialGradient(r,o,12,r,o,60);c.addColorStop(0,"rgba(246, 152, 168, 0.58)"),c.addColorStop(1,"rgba(246, 152, 168, 0)"),n.fillStyle=c,n.fillRect(0,0,128,128),n.fillStyle="#C99666",n.strokeStyle=a,n.lineWidth=3.5,n.beginPath(),n.roundRect(r-11,16,22,16,5),n.fill(),n.stroke(),n.save(),n.translate(r,o+12);const h=36;n.beginPath(),n.moveTo(0,h*.92),n.bezierCurveTo(-h*1.48,0,-h*.92,-h*1.15,0,-h*.34),n.bezierCurveTo(h*.92,-h*1.15,h*1.48,0,0,h*.92),n.closePath();const d=n.createRadialGradient(-10,-10,4,0,0,42);d.addColorStop(0,"#FFE4EB"),d.addColorStop(.5,"#ED7E94"),d.addColorStop(1,"#C9546B"),n.fillStyle=d,n.fill(),n.lineWidth=4,n.strokeStyle=a,n.stroke(),n.restore()}else if(s==="giant"){const c=n.createRadialGradient(r,o,12,r,o,60);c.addColorStop(0,"rgba(255, 224, 120, 0.72)"),c.addColorStop(1,"rgba(255, 224, 120, 0)"),n.fillStyle=c,n.fillRect(0,0,128,128),n.fillStyle="#C99666",n.strokeStyle=a,n.lineWidth=3.5,n.beginPath(),n.roundRect(r-12,14,24,18,5),n.fill(),n.stroke();const h=n.createRadialGradient(r-12,o-4,6,r,o+10,40);h.addColorStop(0,"#FFFBE0"),h.addColorStop(.5,"#F6CE58"),h.addColorStop(1,"#D69528"),n.beginPath(),n.arc(r,o+12,36,0,Math.PI*2),n.fillStyle=h,n.fill(),n.lineWidth=4,n.stroke(),n.fillStyle="#FFFDF5",n.font='900 34px "BiauKai", "Microsoft JhengHei", serif',n.textAlign="center",n.textBaseline="middle",n.fillText("大",r,o+14)}else if(s==="blast"){const c=n.createRadialGradient(r,o,12,r,o,60);c.addColorStop(0,"rgba(148, 214, 245, 0.65)"),c.addColorStop(1,"rgba(148, 214, 245, 0)"),n.fillStyle=c,n.fillRect(0,0,128,128),n.fillStyle="#FFFDF6",n.strokeStyle=a,n.lineWidth=3.5;for(const d of[-1,1])n.beginPath(),n.ellipse(r+d*36,o-6,20,12,d*-.4,0,Math.PI*2),n.fill(),n.stroke();const h=n.createLinearGradient(r-28,o-28,r+28,o+28);h.addColorStop(0,"#F08898"),h.addColorStop(.5,"#F6D668"),h.addColorStop(1,"#7CC8E6"),n.beginPath(),n.arc(r,o,30,0,Math.PI*2),n.fillStyle=h,n.fill(),n.stroke(),n.beginPath(),n.moveTo(r+5,o-18),n.lineTo(r-11,o+2),n.lineTo(r+1,o+2),n.lineTo(r-6,o+19),n.lineTo(r+12,o-3),n.lineTo(r,o-3),n.closePath(),n.fillStyle="#FFFDF6",n.fill(),n.lineWidth=2.2,n.stroke()}else if(s==="magnet"){const c=n.createRadialGradient(r,o,12,r,o,60);c.addColorStop(0,"rgba(198, 162, 232, 0.6)"),c.addColorStop(1,"rgba(198, 162, 232, 0)"),n.fillStyle=c,n.fillRect(0,0,128,128),n.lineCap="butt",n.lineWidth=20,n.strokeStyle="#E37E86",n.beginPath(),n.arc(r,o+4,28,Math.PI,0,!1),n.stroke(),n.fillStyle="#E37E86",n.fillRect(r-38,o+4,20,24),n.fillStyle="#82C0DE",n.fillRect(r+18,o+4,20,24),n.fillStyle="#FFFDF6",n.fillRect(r-38,o+24,20,12),n.fillRect(r+18,o+24,20,12),n.strokeStyle=a,n.lineWidth=3.2,n.strokeRect(r-38,o+24,20,12),n.strokeRect(r+18,o+24,20,12)}else if(s==="letter"){const c=t.letterIdx??0,h=xa[c%xa.length],d=Hn[c%Hn.length],u=n.createRadialGradient(r,o,16,r,o,60);u.addColorStop(0,"rgba(255, 244, 194, 0.78)"),u.addColorStop(1,"rgba(255, 244, 194, 0)"),n.fillStyle=u,n.fillRect(0,0,128,128),n.beginPath(),n.arc(r,o,40,0,Math.PI*2),n.fillStyle="#FFFDF6",n.fill(),n.lineWidth=5,n.strokeStyle=h,n.stroke(),n.beginPath(),n.arc(r,o,32,0,Math.PI*2),n.fillStyle=h,n.globalAlpha=.86,n.fill(),n.globalAlpha=1,n.fillStyle="#FFFDF8",n.font='900 44px "BiauKai", "Microsoft JhengHei", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(d,r,o+3)}const l=new dn(i);return l.colorSpace=Oe,l.generateMipmaps=!1,l.minFilter=fe,l.magFilter=fe,l.needsUpdate=!0,l}class L_{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new hi,this.camera=Di(28),Fi(this.scene,{skyColor:15004665,hemiGround:12771256}),this.bursts=new pi(this.scene,85),this.destroyed=!1,this.time=0,this.visW=14.4,this.visH=8.8,this.groundY=-2,this.playerX=-3.2,this.state="playing",this.score=0,this.bearCount=0,this.distanceM=0,this.bestScore=this._loadBestScore(),this.energy=100,this.comboStep=0,this.comboResetTimer=0,this.biomeIdx=0,this.playerY=0,this.velY=0,this.isGrounded=!0,this.jumpsUsed=0,this.coyoteTimer=0,this.jumpBufferTimer=0,this.flipAngle=0,this.isSliding=!1,this.slidePointers=new Set,this.jumpHeld=!1,this.jumpPointers=new Set,this.springX=new Ie(1,280,16),this.springY=new Ie(1,280,16),this.hurtTimer=0,this.giantTimer=0,this.blastTimer=0,this.magnetTimer=0,this.bonusTimer=0,this.bonusLetters=[!1,!1,!1,!1,!1],this.nextLetterIdx=0,this.chunksSincePotion=0,this.chunksSinceLetter=0,this.chunksSincePowerup=0,this.chunkCount=0,this.nextSpawnX=6.5,this.obstacles=[],this.smashedObstacles=[],this.collectibles=[],this.rainbowTrail=[],this.dustPuffs=[],this.trailAccum=0,this.slideDustAccum=0,this.bonusSpawnAccum=0,this.roadTiles=[],this.bgHills=[],this.bgProps=[],this.clouds=[],this.bonusClouds=[],this.timers=[],this.toastTimer=null,this._initTextures(),this._buildWorld(),this._buildHud(),this._resetRun(!1),this.resize(this.w,this.h),this._bindInput()}_loadBestScore(){try{return Number(localStorage.getItem(Mc)||0)||0}catch{return 0}}_saveBestScore(t){try{localStorage.setItem(Mc,String(t))}catch{}}_initTextures(){this.jellyTexList=P_.map(t=>bi("jelly",{color:t})),this.itemTex={bear_pink:bi("bear_pink"),bear_yellow:bi("bear_yellow"),bear_rainbow:bi("bear_rainbow"),coin:bi("coin"),potion:bi("potion"),giant:bi("giant"),blast:bi("blast"),magnet:bi("magnet"),letters:Hn.map((t,e)=>bi("letter",{letterIdx:e}))},this.itemGeo=new Te(1,1),this.trailTex=zn("bloom"),this.trailGeo=new Te(1.1,1.1)}_buildWorld(){this.backdrops=[li("#A2D4EC","#EAF5F8","#D3E8C8",56,42,-6.5),li("#E8A69E","#F9DFC8","#F2E7CF",56,42,-6.5),li("#1E2D58","#314478","#526296",56,42,-6.5,{isNight:!0}),li("#F4C8DC","#FBF2D8","#C6E7F5",56,42,-6.5)],this.backdrops.forEach((f,p)=>{f.visible=p===0,this.scene.add(f)}),this.cloudGroup=new ut,this.scene.add(this.cloudGroup),[[-7,3.3,-4.4,.95],[-1.5,4.1,-4.8,.8],[4.5,3.5,-4.5,1],[10.2,4,-4.6,.85]].forEach(([f,p,x,m],g)=>{const v=Ki(m);v.position.set(f,p,x),this.cloudGroup.add(v),this.clouds.push({mesh:v,speed:.45+g%2*.2,baseY:p})}),this.sceneryGroup=new ut,this.scene.add(this.sceneryGroup),this.hillMat1=_t(_r[0].hill1),this.hillMat2=_t(_r[0].hill2);for(let f=0;f<6;f++){const p=new D(new _e(1,16,12),f%2===0?this.hillMat1:this.hillMat2),x=-12+f*5.6;p.position.set(x,-3.5,-3.8-f%2*.4),p.scale.set(4.8,2.2+f%2*.5,1.1),this.sceneryGroup.add(p),this.bgHills.push({mesh:p,speed:f%2===0?1.15:.8})}const t=_t(16113600),e=be(14580342),i=be(7185604),n=be(16243842,{glow:.45});for(let f=0;f<5;f++){const p=new ut;if(f%2===0){const _ch=_ggCandyHouse(1.05);if(_ch){p.add(_ch)}else{const x=new D(It(1.15,.95,.7,.08),t);x.position.y=.46;const m=new D(new ts(.92,.68,4),f%4===0?e:i);m.rotation.y=Math.PI/4,m.position.y=1.24;const g=new D(new ge(.32,.32,.06),n);g.position.set(0,.52,.36),p.add(x,m,g)}}else p.add(zs(.92,8568704));p.position.set(-10+f*6.4,-2.05,-2.6),this.sceneryGroup.add(p),this.bgProps.push({mesh:p,speed:1.85})}this.roadGroup=new ut,this.scene.add(this.roadGroup);const r=3.2,o=fi(14065769,{inkStrength:.25,washLift:.22}),a=_t(16776434,{rawColor:!0,inkStrength:.12,washLift:.48,edgePool:.2}),c=[15238031,8373471,15912294,9095561].map(f=>be(f,{inkStrength:.25})),h=It(r+.04,6.4,1.3,.14),d=It(r+.04,.36,1.38,.12),u=new ge(.24,.09,.12);for(let f=0;f<9;f++){const p=new ut,x=new D(h,o);x.position.set(0,-3.32,0);const m=new D(d,a);m.position.set(0,-.14,.03),p.add(x,m);for(let g=0;g<3;g++){const v=new D(u,c[(f+g)%c.length]);v.position.set(-.95+g*.95,-.16+g%2*.05,.72),v.rotation.z=(g-1)*.32,p.add(v)}p.position.set(-11+f*r,this.groundY,-.1),this.roadGroup.add(p),this.roadTiles.push(p)}this.roadSegW=r,this.bonusFloorGroup=new ut,this.bonusFloorGroup.visible=!1,this.scene.add(this.bonusFloorGroup);for(let f=0;f<8;f++){const p=Ki(1.35+f%2*.25);p.position.set(-12+f*3.6,-3.2+f%3*.25,-1.1),this.bonusFloorGroup.add(p),this.bonusClouds.push(p)}this.obstacleLayer=new ut,this.collectibleLayer=new ut,this.trailLayer=new ut,this.scene.add(this.trailLayer,this.obstacleLayer,this.collectibleLayer),this.playerGroup=new ut,this.cookiePuppet=R_(1.08),this.playerGroup.add(this.cookiePuppet.group),this.auraRing=new D(new ci(.92,1.12,28),new Me({color:16242285,transparent:!0,opacity:.78,side:xe})),this.auraRing.position.set(0,.15,-.16),this.auraRing.visible=!1,this.playerGroup.add(this.auraRing),this.playerShadow=En(.75,.2,.26),this.scene.add(this.playerShadow),this.scene.add(this.playerGroup)}_buildHud(){this.hudEl.innerHTML=`
      <div class="runner-hud-top">
        <div class="runner-hud-row">
          <div class="runner-energy-wrap" aria-label="體力條">
            <span class="runner-energy-ico">${Le("heart",20)}</span>
            <div class="runner-energy-track">
              <div id="runner-energy-fill" class="runner-energy-fill" style="width:100%"></div>
            </div>
          </div>
          <div id="runner-score-pill" class="clay-pill runner-score-pill">
            ${Le("star",18)}<span id="runner-score-val">0</span>
          </div>
        </div>
        <div class="runner-bonus-row" id="runner-bonus-bar" aria-label="BONUS 集字">
          ${Hn.map((t,e)=>`<span class="bonus-chip" data-idx="${e}" style="--chip-col:${xa[e]}">${t}</span>`).join("")}
          <span class="runner-dist-pill" id="runner-dist-val">0m</span>
        </div>
      </div>

      <div class="flat-toast" id="runner-toast"></div>

      <div class="runner-controls" id="runner-controls">
        <button id="btn-run-jump" class="runner-ctrl-btn runner-btn-jump" type="button" aria-label="跳躍與二段跳">
          ${Le("jump",26)}
          <span id="lbl-run-jump">跳起來</span>
        </button>
        <button id="btn-run-slide" class="runner-ctrl-btn runner-btn-slide" type="button" aria-label="滑行">
          ${Le("slide",26)}
          <span>滑下去</span>
        </button>
      </div>

      <div id="runner-result" class="runner-result hidden" role="dialog" aria-modal="true">
        <div class="runner-result-card">
          <div class="runner-result-head">${Le("trophy",28)}<span>薑餅人跑酷大成功！</span></div>
          <img src="./assets/emblem-runner.webp" alt="薑餅人" class="runner-result-art" />
          <div class="runner-stats-grid">
            <div class="runner-stat">
              <div class="runner-stat-lbl">本次分數</div>
              <div class="runner-stat-val" id="res-score">0</div>
            </div>
            <div class="runner-stat">
              <div class="runner-stat-lbl">小熊軟糖</div>
              <div class="runner-stat-val" id="res-bears">0</div>
            </div>
            <div class="runner-stat">
              <div class="runner-stat-lbl">奔跑距離</div>
              <div class="runner-stat-val" id="res-dist">0m</div>
            </div>
            <div class="runner-stat">
              <div class="runner-stat-lbl">最高紀錄</div>
              <div class="runner-stat-val" id="res-best">0</div>
            </div>
          </div>
          <button id="btn-run-retry" class="runner-retry-btn" type="button">
            ${Le("refresh",20)}<span>再跑一次！</span>
          </button>
        </div>
      </div>
    `,this.elEnergyFill=this.hudEl.querySelector("#runner-energy-fill"),this.elScoreVal=this.hudEl.querySelector("#runner-score-val"),this.elDistVal=this.hudEl.querySelector("#runner-dist-val"),this.elBonusChips=Array.from(this.hudEl.querySelectorAll(".bonus-chip")),this.elToast=this.hudEl.querySelector("#runner-toast"),this.elResult=this.hudEl.querySelector("#runner-result"),this.elJumpBtn=this.hudEl.querySelector("#btn-run-jump"),this.elSlideBtn=this.hudEl.querySelector("#btn-run-slide"),this.elJumpLbl=this.hudEl.querySelector("#lbl-run-jump"),this.hudEl.querySelector("#btn-run-retry").addEventListener("pointerdown",t=>{t.stopPropagation(),Z.unlock(),Z.playGiggle(),this._resetRun(!0)})}_showToast(t,e=1350){this.elToast&&(this.elToast.textContent=t,this.elToast.classList.add("show"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.elToast?.classList.remove("show"),e))}_clearEntities(){for(const t of this.obstacles)this.obstacleLayer.remove(t.mesh),De(t.mesh);this.obstacles=[];for(const t of this.smashedObstacles)this.obstacleLayer.remove(t.mesh),De(t.mesh);this.smashedObstacles=[];for(const t of this.collectibles)this.collectibleLayer.remove(t.mesh),t.mesh.material&&!t.mesh.material.userData?.keepAlive&&t.mesh.material.dispose();this.collectibles=[];for(const t of this.rainbowTrail)this.trailLayer.remove(t.mesh),t.mesh.material.dispose();this.rainbowTrail=[];for(const t of this.dustPuffs)this.trailLayer.remove(t.mesh),t.mesh.material.dispose();this.dustPuffs=[]}_spawnDustPuff(t,e,i=.42){const n=new Me({map:this.trailTex,color:16775920,transparent:!0,opacity:.68,depthWrite:!1,toneMapped:!1}),r=new D(this.trailGeo,n);r.position.set(t,e,.14),r.scale.setScalar(i),this.trailLayer.add(r),this.dustPuffs.push({mesh:r,scale:i,life:0,maxLife:.36})}_resetRun(t=!0){this._clearEntities(),this.state="playing",this.score=0,this.bearCount=0,this.distanceM=0,this.energy=100,this.comboStep=0,this.comboResetTimer=0,this.biomeIdx=0,this.playerY=0,this.velY=0,this.isGrounded=!0,this.jumpsUsed=0,this.coyoteTimer=0,this.jumpBufferTimer=0,this.flipAngle=0,this.isSliding=!1,this.jumpHeld=!1,this.slidePointers.clear(),this.jumpPointers.clear(),this.hurtTimer=0,this.giantTimer=0,this.blastTimer=0,this.magnetTimer=0,this.bonusTimer=0,this.bonusLetters=[!1,!1,!1,!1,!1],this.nextLetterIdx=0,this.chunksSincePotion=0,this.chunksSinceLetter=0,this.chunksSincePowerup=0,this.chunkCount=0,this.nextSpawnX=4.2,this.roadGroup.visible=!0,this.sceneryGroup.visible=!0,this.bonusFloorGroup.visible=!1,this._applyBiome(0),this.elResult&&this.elResult.classList.add("hidden"),this.elJumpLbl&&(this.elJumpLbl.textContent="跳起來"),this._spawnChunk("welcome"),this._spawnChunk("low_jump"),this._syncHud(),t&&Z.playVoice("intro_runner",{force:!0})}_applyBiome(t,e=!1){if(this.backdrops.forEach((i,n)=>{i.visible=e?n===3:n===t}),e)this.scene.background=new Vt(16242918);else{const i=_r[t];this.scene.background=new Vt(i.skyHex),this.hillMat1.color.setHex(i.hill1),this.hillMat2.color.setHex(i.hill2)}}_syncHud(){if(this.elScoreVal&&(this.elScoreVal.textContent=String(this.score)),this.elDistVal&&(this.elDistVal.textContent=`${Math.floor(this.distanceM)}m`),this.elEnergyFill){const t=Math.max(0,Math.min(100,this.energy));this.elEnergyFill.style.width=`${t.toFixed(1)}%`,this.elEnergyFill.classList.toggle("low",t<25)}this.elBonusChips.forEach((t,e)=>{t.classList.toggle("lit",this.bonusLetters[e])})}_addCollectible(t,e,i,n={}){let r=null,o=.72,_colHex=0xff7fa8,_glbKind=null;if(t==="jelly"){const c=n.colorIdx??Math.floor(Math.random()*this.jellyTexList.length);r=this.jellyTexList[c%this.jellyTexList.length],o=.62,_colHex=parseInt(P_[c%P_.length].slice(1),16),_glbKind="jelly"}else if(t==="letter"){r=this.itemTex.letters[n.letterIdx%Hn.length],o=.94}else{r=this.itemTex[t],o=t==="bear_rainbow"?.96:t==="coin"?.66:t.startsWith("bear")?.78:.98;if(t.startsWith("bear")){_glbKind=t==="bear_rainbow"?"big_jelly":"bear_jelly";_colHex=t==="bear_yellow"?0xffd94a:t==="bear_pink"?0xff7fa8:0x68d4ff}else if(t==="potion"||t==="giant"||t==="dash"||t==="magnet"){_glbKind=t}}let l=_glbKind?_ggRunCol(_glbKind,_colHex):null;if(!l){const a=new Me({map:r,transparent:!0,depthWrite:!1,toneMapped:!1,side:xe});l=new D(this.itemGeo,a);l.scale.setScalar(o)}l.position.set(e,this.groundY+i,.16),this.collectibleLayer.add(l),this.collectibles.push({kind:t,letterIdx:n.letterIdx??0,mesh:l,x:e,y:i,baseY:i,size:o,phase:e*.8+i,magnetized:!1})}_buildObstacleMesh(t){const _go=_ggRunObs(t);if(_go)return _go;const e=new ut;if(t==="low_cane"){const i=new D(It(.95,.24,.68,.08),_t(16775662));i.position.y=.12,e.add(i);const n=new D(new qt(.14,.16,.92,12),be(15102578));n.position.set(-.18,.56,0);const r=new D(new qt(.15,.15,.2,12),_t(16776696));r.position.set(-.18,.58,0);const o=new D(new $i(.22,.12,10,14,Math.PI),be(15102578));o.position.set(.04,1,0);const a=new D(new qt(.32,.32,.14,14),be(8963984));a.rotation.x=Math.PI/2,a.position.set(.24,.44,.08),e.add(n,r,o,a)}else if(t==="tall_cake"){const i=new D(new qt(.56,.62,.95,16),_t(16109472));i.position.y=.48;const n=new D(new qt(.59,.59,.22,16),_t(16775920));n.position.y=.96;const r=new D(new qt(.42,.46,.85,16),be(15899824));r.position.y=1.48;const o=new D(new qt(.45,.45,.2,16),_t(16775920));o.position.y=1.92;const a=new D(new _e(.2,12,10),be(14240860));a.position.y=2.16,e.add(i,n,r,o,a)}else if(t==="high_arch"){const i=new D(It(1.75,.95,.72,.18),fi(10381896));i.position.y=1.62;const n=new D(It(1.82,.26,.76,.1),_t(16775404));n.position.y=1.2;const r=new D(It(1.8,.22,.76,.08),be(15105156));r.position.y=1.65,[-.58,.58].forEach(o=>{const a=new D(new qt(.055,.055,4.2,8),be(15242394));a.position.set(o,4.1,0),e.add(a)}),e.add(i,n,r)}else if(t==="platform"){const i=new D(It(2.9,.36,.95,.12),fi(14065769));i.position.y=1.92;const n=new D(It(2.96,.16,1,.08),_t(16776176));n.position.y=2.12,e.add(i,n)}return e}_addObstacle(t,e){const i=this._buildObstacleMesh(t);i.position.set(e,this.groundY,.08),this.obstacleLayer.add(i);const n=t==="low_cane"?{halfW:.4,bottom:0,top:1.15,solidPlatform:!1}:t==="tall_cake"?{halfW:.46,bottom:0,top:2.12,solidPlatform:!1}:t==="high_arch"?{halfW:.72,bottom:1.08,top:3.6,solidPlatform:!1}:{halfW:1.44,bottom:1.85,top:2.2,solidPlatform:!0};this.obstacles.push({type:t,mesh:i,x:e,...n,hit:!1})}_spawnChunk(t=null){const e=this.nextSpawnX;this.chunkCount++,this.chunksSincePotion++,this.chunksSinceLetter++,this.chunksSincePowerup++;const i=["low_jump","slide_tunnel","double_jump","upper_platform","rhythm_combo","powerup_party"];let n=t;n||(this.chunksSincePowerup>=5?n="powerup_party":n=i[(this.chunkCount+Math.floor(Math.random()*3))%i.length]);let r=9.5;if(n==="welcome"){for(let a=0;a<4;a++)this._addCollectible("jelly",e+a*.95,.78,{colorIdx:a});const o=e+5.8;this._addObstacle("low_cane",o);for(let a=-2;a<=2;a++){const l=.85+Math.cos(a/2.2*(Math.PI/2))*1.75;this._addCollectible(a===0?"bear_pink":"jelly",o+a*.9,l,{colorIdx:a+2})}r=9.4}else if(n==="low_jump")[e+2.2,e+7.2].forEach((o,a)=>{this._addObstacle("low_cane",o);for(let l=-2;l<=2;l++){const c=.8+Math.cos(l/2.3*(Math.PI/2))*1.75;this._addCollectible(l===0?a===0?"bear_pink":"bear_yellow":"jelly",o+l*.85,c,{colorIdx:l+3})}}),r=11.2;else if(n==="slide_tunnel"){const o=e+3.8;this._addObstacle("high_arch",o);for(let l=-2;l<=2;l++)this._addCollectible(l===0?"bear_pink":"coin",o+l*.85,.56);const a=e+8.6;this._addObstacle("low_cane",a);for(let l=-1;l<=1;l++)this._addCollectible("jelly",a+l*.9,2.2-Math.abs(l)*.45,{colorIdx:l+2});r=12.2}else if(n==="double_jump"){const o=e+4.4;this._addObstacle("tall_cake",o);for(let a=-3;a<=3;a++){const l=.9+Math.cos(a/3.2*(Math.PI/2))*2.9,c=a===0?"bear_rainbow":Math.abs(a)===1?"bear_yellow":"jelly";this._addCollectible(c,o+a*.85,l,{colorIdx:a+4})}r=10.6}else if(n==="upper_platform"){const o=e+4.4;this._addObstacle("platform",o);for(let a=-1;a<=1;a++)this._addCollectible(a===0?"bear_rainbow":"bear_yellow",o+a*.95,2.95),this._addCollectible("coin",o+a*.95,.72);this._addCollectible("jelly",o-2.3,1.5,{colorIdx:0}),this._addCollectible("jelly",o-1.7,2.2,{colorIdx:1}),r=9.8}else if(n==="rhythm_combo"){const o=e+2.4;this._addObstacle("low_cane",o),this._addCollectible("bear_pink",o,2.45);const a=e+6.6;this._addObstacle("high_arch",a);for(let c=-1;c<=1;c++)this._addCollectible("coin",a+c*.8,.56);const l=e+10.8;this._addObstacle("low_cane",l),this._addCollectible("bear_yellow",l,2.45),r=14.2}else{this.chunksSincePowerup=0;const o=["giant","blast","magnet"],a=o[this.chunkCount%o.length];this._addCollectible(a,e+2,1.45),this._addObstacle("low_cane",e+5.8),this._addObstacle("low_cane",e+8.6);for(let l=0;l<6;l++)this._addCollectible(l%2===0?"bear_pink":"bear_yellow",e+4.4+l*.95,1.25+l%2*.5);r=12.2}if((this.energy<68&&this.chunksSincePotion>=2||this.chunksSincePotion>=4)&&(this.chunksSincePotion=0,this._addCollectible("potion",e+r-1.4,1.25)),this.chunksSinceLetter>=2&&this.state==="playing"){this.chunksSinceLetter=0;const o=this.bonusLetters.findIndex(a=>!a);o!==-1&&this._addCollectible("letter",e+r-2.6,2.4,{letterIdx:o})}this.nextSpawnX=e+r}_triggerJumpPress(){if(this.state!=="finished"){if(this.jumpHeld=!0,this.state==="bonus"){Z.playJump(!1);return}this.jumpBufferTimer=.14,this._consumeJumpBuffer()}}_consumeJumpBuffer(){this.jumpBufferTimer<=0||this.state!=="playing"||(this.coyoteTimer>0&&this.jumpsUsed===0?(this.velY=11.8,this.jumpsUsed=1,this.coyoteTimer=0,this.jumpBufferTimer=0,this.isSliding=!1,this.springX.impulse(-2.5),this.springY.impulse(4.2),Z.playJump(!1),this.bursts.burst(this.playerX,this.groundY+this.playerY+.1,.3,{count:6,speed:2.2,upBoost:1.2,scale:.55})):this.jumpsUsed===1&&(this.velY=10.8,this.jumpsUsed=2,this.jumpBufferTimer=0,this.isSliding=!1,this.flipAngle=Math.PI*2,this.springX.impulse(-2.8),this.springY.impulse(4.6),Z.playJump(!0),this.bursts.burst(this.playerX,this.groundY+this.playerY+.3,.4,{count:11,speed:3.2,upBoost:1.6,scale:.72})))}_setSlideState(t){t&&!this.isSliding&&this.state==="playing"&&(Z.playSlide(),this.springX.impulse(3.2),this.springY.impulse(-3)),this.isSliding=t,this.elSlideBtn&&this.elSlideBtn.classList.toggle("pressed",t)}_bindInput(){this._onJumpDown=t=>{t.preventDefault(),t.stopPropagation(),Z.unlock(),this.jumpPointers.add(t.pointerId),this.elJumpBtn?.classList.add("pressed"),this._triggerJumpPress()},this._onSlideDown=t=>{t.preventDefault(),t.stopPropagation(),Z.unlock(),this.slidePointers.add(t.pointerId),this._setSlideState(!0)},this._onCanvasDown=t=>{if(this.destroyed||this.state==="finished")return;Z.unlock();const e=this.domElement.getBoundingClientRect();t.clientX-e.left<e.width*.55?(this.jumpPointers.add(t.pointerId),this.elJumpBtn?.classList.add("pressed"),this._triggerJumpPress()):(this.slidePointers.add(t.pointerId),this._setSlideState(!0))},this._onPointerRelease=t=>{this.jumpPointers.has(t.pointerId)&&(this.jumpPointers.delete(t.pointerId),this.jumpPointers.size===0&&(this.jumpHeld=!1,this.elJumpBtn?.classList.remove("pressed"))),this.slidePointers.has(t.pointerId)&&(this.slidePointers.delete(t.pointerId),this.slidePointers.size===0&&this._setSlideState(!1))},this._onKeyDown=t=>{this.destroyed||this.state==="finished"||(t.code==="Space"||t.code==="ArrowUp"||t.code==="KeyW"?t.repeat||(t.preventDefault(),Z.unlock(),this.elJumpBtn?.classList.add("pressed"),this._triggerJumpPress()):(t.code==="ArrowDown"||t.code==="KeyS")&&(t.preventDefault(),Z.unlock(),this._setSlideState(!0)))},this._onKeyUp=t=>{t.code==="Space"||t.code==="ArrowUp"||t.code==="KeyW"?(this.jumpHeld=!1,this.elJumpBtn?.classList.remove("pressed")):(t.code==="ArrowDown"||t.code==="KeyS")&&this._setSlideState(!1)},this.elJumpBtn?.addEventListener("pointerdown",this._onJumpDown),this.elSlideBtn?.addEventListener("pointerdown",this._onSlideDown),this.domElement.addEventListener("pointerdown",this._onCanvasDown),window.addEventListener("pointerup",this._onPointerRelease,{passive:!0}),window.addEventListener("pointercancel",this._onPointerRelease,{passive:!0}),window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp)}_enterBonusTime(){this.state="bonus",this.bonusTimer=7,this.bonusLetters=[!1,!1,!1,!1,!1],this.isSliding=!1,this.velY=6.5,this.playerY=Math.max(this.playerY,2),this.bonusSpawnAccum=0;for(const t of this.obstacles)this.obstacleLayer.remove(t.mesh),De(t.mesh);this.obstacles=[],this.roadGroup.visible=!1,this.sceneryGroup.visible=!1,this.bonusFloorGroup.visible=!0,this._applyBiome(this.biomeIdx,!0),this.elJumpLbl&&(this.elJumpLbl.textContent="按住飛高"),Z.playPowerup("bonus"),Z.playVoice("runner_bonus",{force:!0}),this._showToast("彩虹天空 BONUS TIME！",2200),this.bursts.burst(this.playerX,this.groundY+this.playerY+1,.6,{count:30,speed:5.2,upBoost:4.5,scale:1.1})}_exitBonusTime(){this.state="playing",this.energy=Math.min(100,this.energy+18),this.hurtTimer=1.6,this.roadGroup.visible=!0,this.sceneryGroup.visible=!0,this.bonusFloorGroup.visible=!1,this._applyBiome(this.biomeIdx,!1),this.elJumpLbl&&(this.elJumpLbl.textContent="跳起來"),this.nextSpawnX=Math.max(this.visW*.55,7.5),this._showToast("太棒了！繼續向前衝！",1400)}_finishRun(){this.state="finished",this.isSliding=!1,this.jumpHeld=!1,this.score>this.bestScore&&(this.bestScore=this.score,this._saveBestScore(this.bestScore)),Z.playCelebrate(),Z.playVoice("runner_finish",{force:!0});const t=(e,i)=>{const n=this.hudEl.querySelector(`#${e}`);n&&(n.textContent=i)};t("res-score",String(this.score)),t("res-bears",String(this.bearCount)),t("res-dist",`${Math.floor(this.distanceM)}m`),t("res-best",String(this.bestScore)),this.elResult?.classList.remove("hidden")}resize(t,e){this.w=t,this.h=e;const i=e>t,n=i?8.4:14.4,r=i?13.2:8.8,o=Ii(this.camera,t,e,n,r,i?-.15:.15);this.visW=o.visibleW,this.visH=o.visibleH,this.groundY=i?-1.6:-2.05,this.playerX=i?-2.05:-3.25;for(const a of this.roadTiles)a.position.y=this.groundY;for(const a of this.bgHills)a.mesh.position.y=this.groundY-1.45;for(const a of this.bgProps)a.mesh.position.y=this.groundY-.05;for(const a of this.obstacles)a.mesh.position.y=this.groundY;for(const a of this.collectibles)a.mesh.position.y=this.groundY+a.y}update(t){if(this.time+=t,this.bursts.update(t),this.state==="finished"){this.cookiePuppet.updatePose(t,{time:this.time,finished:!0}),this.playerGroup.position.set(this.playerX,this.groundY+.82,.35),this.playerGroup.scale.setScalar(1);return}const e=Math.min(6.9,4.35+this.distanceM*.0055),i=this.state==="bonus"?6.6:this.blastTimer>0?e*1.55:e,n=i*t;if(this.distanceM+=n*.42,this.state==="playing"){const w=Math.floor(this.distanceM%390/130);w!==this.biomeIdx&&(this.biomeIdx=w,this._applyBiome(this.biomeIdx,!1),this._showToast(`進入 ${_r[this.biomeIdx].name}！`,1700))}if(this.hurtTimer>0&&(this.hurtTimer=Math.max(0,this.hurtTimer-t)),this.giantTimer>0&&(this.giantTimer=Math.max(0,this.giantTimer-t)),this.blastTimer>0&&(this.blastTimer=Math.max(0,this.blastTimer-t)),this.magnetTimer>0&&(this.magnetTimer=Math.max(0,this.magnetTimer-t)),this.comboResetTimer>0&&(this.comboResetTimer-=t,this.comboResetTimer<=0&&(this.comboStep=0)),this.state==="playing"){const w=this.blastTimer>0?.45:2;if(this.energy-=w*t,this.energy<=0){this.energy=0,this._syncHud(),this._finishRun();return}}else this.state==="bonus"&&(this.bonusTimer-=t,this.bonusTimer<=0&&this._exitBonusTime());const r=-this.visW*.65-4,o=this.visW*1.3+10;for(const w of this.clouds)w.mesh.position.x-=w.speed*(i/5.5)*t,w.mesh.position.x<r&&(w.mesh.position.x+=o);if(this.sceneryGroup.visible){for(const w of this.bgHills)w.mesh.position.x-=w.speed*(i/5.5)*t,w.mesh.position.x<r-3&&(w.mesh.position.x+=6*5.6);for(const w of this.bgProps)w.mesh.position.x-=w.speed*(i/5.5)*t,w.mesh.position.x<r-2&&(w.mesh.position.x+=5*6.4)}if(this.roadGroup.visible){let w=-999;for(const A of this.roadTiles)A.position.x-=n,A.position.x>w&&(w=A.position.x);for(const A of this.roadTiles)A.position.x<-this.visW*.65-this.roadSegW&&(w+=this.roadSegW,A.position.x=w)}if(this.bonusFloorGroup.visible)for(const w of this.bonusClouds)w.position.x-=n*.72,w.position.x<-14&&(w.position.x+=8*3.6);const a=this.playerY;if(this.state==="bonus"){this.isGrounded=!1;const w=this.jumpHeld?16.5:-13;this.velY=Math.max(-5.2,Math.min(5.8,this.velY+w*t)),this.playerY+=this.velY*t,this.playerY<.7?(this.playerY=.7,this.velY=Math.max(0,this.velY)):this.playerY>4.6&&(this.playerY=4.6,this.velY=Math.min(0,this.velY))}else{this.velY+=-27.5*t,this.playerY+=this.velY*t;let w=!1;if(this.velY<=0){for(const A of this.obstacles)if(A.solidPlatform&&Math.abs(A.x-this.playerX)<A.halfW+.25&&a>=A.top-.28&&this.playerY<=A.top){this.playerY=A.top,this.velY=0,w=!0;break}}this.playerY<=0&&(this.playerY=0,this.velY=0,w=!0),this.isGrounded=w,w?(this.jumpsUsed>0&&(this.springX.impulse(2.4),this.springY.impulse(-2.8)),this.jumpsUsed=0,this.coyoteTimer=.11):this.coyoteTimer=Math.max(0,this.coyoteTimer-t),this.jumpBufferTimer>0&&(this.jumpBufferTimer=Math.max(0,this.jumpBufferTimer-t),this._consumeJumpBuffer())}if(this.state==="playing")for(this.nextSpawnX-=n;this.nextSpawnX<this.visW*.65+6;)this._spawnChunk();else if(this.state==="bonus"&&(this.bonusSpawnAccum+=t,this.bonusSpawnAccum>.22)){this.bonusSpawnAccum=0;const w=this.visW*.6+1.4,A=2.6+Math.sin(this.time*2.4)*1.35;this._addCollectible("bear_rainbow",w,A),this._addCollectible("bear_pink",w+.55,Math.min(4.6,A+.85)),this._addCollectible("bear_yellow",w+.55,Math.max(.9,A-.85))}const l=this.giantTimer>0?1.82:1,c=this._giantScale??1;this._giantScale=c+(l-c)*Math.min(1,t*8);const h=this._giantScale,d=this.isSliding&&this.isGrounded&&this.state==="playing";if(this.flipAngle>.01){const w=Math.min(this.flipAngle,t*14.5);this.flipAngle-=w}const{footstep:u}=this.cookiePuppet.updatePose(t,{time:this.time,speed:i,grounded:this.isGrounded&&this.state==="playing",velY:this.velY,sliding:d,hurt:this.hurtTimer>.9,excited:this.giantTimer>0||this.blastTimer>0||this.comboStep>=3,bonus:this.state==="bonus",flipAngle:this.flipAngle,finished:!1});u&&this.isGrounded&&!d&&this.state==="playing"&&this._spawnDustPuff(this.playerX-.22*h,this.groundY+this.playerY+.14,.42*h),d?(this.slideDustAccum+=t,this.slideDustAccum>=.1&&(this.slideDustAccum=0,this._spawnDustPuff(this.playerX-.32*h,this.groundY+this.playerY+.12,.48*h))):this.slideDustAccum=0;const f=this.springX.update(t),p=this.springY.update(t),x=.8*h,m=(d?.56:.88)*h;this.playerGroup.position.set(this.playerX,this.groundY+this.playerY+x,.35),this.playerGroup.scale.set(h*f,h*p,h),this.playerGroup.visible=this.hurtTimer<=0||Math.floor(this.time*16)%2===0;const g=this.giantTimer>0||this.blastTimer>0||this.magnetTimer>0||this.state==="bonus";if(this.auraRing.visible=g,g){const w=1+Math.sin(this.time*10)*.08;this.auraRing.scale.setScalar(w),this.auraRing.material.color.setHex(this.blastTimer>0?9425643:this.magnetTimer>0?13149419:16242285)}this.playerShadow.visible=this.state==="playing";const v=Math.max(.28,(1-this.playerY*.16)*h);if(this.playerShadow.position.set(this.playerX,this.groundY+.06,.05),this.playerShadow.scale.set(v,v,1),(this.blastTimer>0||this.state==="bonus")&&(this.trailAccum+=t,this.trailAccum>=.045)){this.trailAccum=0;const w=[15898792,16174692,9753752,8833256,12886758],A=w[Math.floor(this.time*18)%w.length],F=new Me({map:this.trailTex,color:A,transparent:!0,opacity:.76,depthWrite:!1,toneMapped:!1}),B=new D(this.trailGeo,F);B.position.set(this.playerX-.55*h,this.groundY+this.playerY+m,.12),B.scale.setScalar(.85*h),this.trailLayer.add(B),this.rainbowTrail.push({mesh:B,life:0,maxLife:.52})}for(let w=this.rainbowTrail.length-1;w>=0;w--){const A=this.rainbowTrail[w];A.life+=t,A.mesh.position.x-=n*.85;const F=A.life/A.maxLife;F>=1?(this.trailLayer.remove(A.mesh),A.mesh.material.dispose(),this.rainbowTrail.splice(w,1)):(A.mesh.material.opacity=.75*(1-F),A.mesh.scale.setScalar(.85+F*.65))}for(let w=this.dustPuffs.length-1;w>=0;w--){const A=this.dustPuffs[w];A.life+=t,A.mesh.position.x-=n*.65,A.mesh.position.y+=.55*t;const F=A.life/A.maxLife;F>=1?(this.trailLayer.remove(A.mesh),A.mesh.material.dispose(),this.dustPuffs.splice(w,1)):(A.mesh.material.opacity=.68*(1-F),A.mesh.scale.setScalar(A.scale*(1+F*.85)))}const T=(d?.46:.36)*h,M=this.playerY+.08,E=this.playerY+(d?.84:1.46)*h,C=this.giantTimer>0||this.blastTimer>0||this.state==="bonus";for(let w=this.obstacles.length-1;w>=0;w--){const A=this.obstacles[w];if(A.x-=n,A.mesh.position.x=A.x,A.x<-this.visW*.65-3){this.obstacleLayer.remove(A.mesh),De(A.mesh),this.obstacles.splice(w,1);continue}if(A.solidPlatform||A.hit)continue;const F=Math.abs(A.x-this.playerX)<A.halfW+T,B=E>A.bottom&&M<A.top;F&&B&&(A.hit=!0,C?(this.obstacles.splice(w,1),this.smashedObstacles.push({mesh:A.mesh,vx:6.5+Math.random()*3.5,vy:8.5+Math.random()*3,vrz:-7.5,life:0}),this.score+=120,Z.playPop(5),this.bursts.burst(A.x,this.groundY+1,.5,{count:16,speed:4.5,upBoost:4,scale:.9})):this.hurtTimer<=0&&(this.hurtTimer=1.45,this.energy=Math.max(0,this.energy-14),this.comboStep=0,this.springX.impulse(-4.5),this.springY.impulse(4.2),Z.playStumble(),this._showToast("哎呀！小心點喔！",1100),this.bursts.burst(this.playerX,this.groundY+this.playerY+.9,.5,{count:10,speed:3,upBoost:2.5,scale:.7})))}for(let w=this.smashedObstacles.length-1;w>=0;w--){const A=this.smashedObstacles[w];A.life+=t,A.vy-=18*t,A.mesh.position.x+=A.vx*t,A.mesh.position.y+=A.vy*t,A.mesh.rotation.z+=A.vrz*t,A.life>1.1&&(this.obstacleLayer.remove(A.mesh),De(A.mesh),this.smashedObstacles.splice(w,1))}const _=this.magnetTimer>0||this.blastTimer>0||this.state==="bonus",b=this.playerY+m,I=(d?.95:1.02)*h;for(let w=this.collectibles.length-1;w>=0;w--){const A=this.collectibles[w];A.x-=n;const F=Math.sin(this.time*4.2+A.phase)*.1;if(_&&Math.hypot(A.x-this.playerX,A.y-b)<4.6&&(A.magnetized=!0),A.magnetized){const B=Math.min(1,t*13);A.x+=(this.playerX-A.x)*B,A.y+=(b-A.y)*B}else A.y=A.baseY+F;if(A.mesh.position.set(A.x,this.groundY+A.y,.18),(A.kind==="letter"||A.kind==="giant"||A.kind==="blast"||A.kind==="magnet")&&(A.mesh.rotation.z=Math.sin(this.time*3.5+A.phase)*.12),A.x<-this.visW*.65-2){this.collectibleLayer.remove(A.mesh),A.mesh.material&&!A.mesh.material.userData?.keepAlive&&A.mesh.material.dispose(),this.collectibles.splice(w,1);continue}Math.hypot(A.x-this.playerX,A.y-b)<I+A.size*.42&&(this._collectItem(A),this.collectibleLayer.remove(A.mesh),A.mesh.material&&!A.mesh.material.userData?.keepAlive&&A.mesh.material.dispose(),this.collectibles.splice(w,1))}this._syncHud()}_collectItem(t){const e=t.x,i=this.groundY+t.y;if(t.kind==="jelly")this.score+=10,this.comboStep++,this.comboResetTimer=.65,Z.playJelly(this.comboStep,!1);else if(t.kind==="coin")this.score+=25,this.comboStep++,this.comboResetTimer=.65,Z.playJelly(this.comboStep+2,!1);else if(t.kind.startsWith("bear")){const n=t.kind==="bear_rainbow";this.score+=n?80:35,this.bearCount++,this.comboStep++,this.comboResetTimer=.75,Z.playJelly(this.comboStep,!0),this.bursts.burst(e,i,.4,{count:n?12:6,speed:3,upBoost:2.2,scale:.65})}else t.kind==="potion"?(this.energy=Math.min(100,this.energy+28),this.score+=50,Z.playPowerup("potion"),this._showToast("體力滿滿！",1100),this.bursts.burst(e,i,.5,{count:16,speed:3.8,upBoost:3.2,scale:.85})):t.kind==="giant"?(this.giantTimer=5.6,this.score+=100,Z.playPowerup("giant"),Z.playVoice("runner_giant",{force:!0}),this._showToast("巨大化無敵！通通撞飛！",1600),this.bursts.burst(e,i,.5,{count:22,speed:4.5,upBoost:4,scale:1})):t.kind==="blast"?(this.blastTimer=4.2,this.score+=100,Z.playPowerup("blast"),Z.playVoice("runner_dash",{force:!0}),this._showToast("光速彩虹衝刺！",1500),this.bursts.burst(e,i,.5,{count:22,speed:4.5,upBoost:4,scale:1})):t.kind==="magnet"?(this.magnetTimer=6.5,this.score+=80,Z.playPowerup("magnet"),this._showToast("彩虹磁鐵吸吸吸！",1400),this.bursts.burst(e,i,.5,{count:16,speed:3.6,upBoost:3,scale:.85})):t.kind==="letter"&&(this.bonusLetters[t.letterIdx]=!0,this.score+=60,Z.playPowerup("potion"),this.bursts.burst(e,i,.5,{count:16,speed:4,upBoost:3.5,scale:.85}),this.bonusLetters.every(Boolean)?this._enterBonusTime():this._showToast(`集到字母 ${Hn[t.letterIdx]}！`,1e3))}destroy(){this.destroyed=!0,clearTimeout(this.toastTimer),this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.elJumpBtn?.removeEventListener("pointerdown",this._onJumpDown),this.elSlideBtn?.removeEventListener("pointerdown",this._onSlideDown),this.domElement.removeEventListener("pointerdown",this._onCanvasDown),window.removeEventListener("pointerup",this._onPointerRelease),window.removeEventListener("pointercancel",this._onPointerRelease),window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),this._clearEntities(),this.cookiePuppet?.dispose(),this.jellyTexList.forEach(t=>t.dispose()),this.itemTex.letters.forEach(t=>t.dispose());for(const t of["bear_pink","bear_yellow","bear_rainbow","coin","potion","giant","blast","magnet"])this.itemTex[t]?.dispose();this.itemGeo?.dispose(),this.trailGeo?.dispose()}}const D_=[{id:"circle",name:"圓形",voiceId:"shape_circle",fill:16739194,rim:14041940},{id:"square",name:"正方形",voiceId:"shape_square",fill:6800895,rim:3839190},{id:"triangle",name:"三角形",voiceId:"shape_triangle",fill:7789436,rim:4631885},{id:"star",name:"星星",voiceId:"shape_star",fill:16767065,rim:14261790},{id:"heart",name:"愛心",voiceId:"shape_heart",fill:16745912,rim:13914761},{id:"moon",name:"月亮",voiceId:"shape_moon",fill:11832575,rim:8476886}],yc=[2,3,4,5];class I_{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new hi,this.camera=Di(28),Fi(this.scene,{skyColor:16774628,hemiGround:16242869}),this.hud=Tn(this.hudEl,"🧩 形狀配對　⭐ 0 / 2"),this.bursts=new pi(this.scene,80),this.round=0,this.matchedCount=0,this.time=0,this.destroyed=!1,this.timers=[],this.slots=[],this.pieces=[],this.selectedPiece=null,this.activeDrag=null,this.flyingPieces=[],this.tmpVec=new O,this._buildStage(),this._startRound(0),this.resize(this.w,this.h),this._onDown=e=>this._handleDown(e),this._onMove=e=>this._handleMove(e),this._onUp=e=>this._handleUp(e),this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0})}_buildStage(){this.backdrop=li("#F8EFE0","#FCF8EE","#F2E2CA",44,34,-4.5),this.scene.add(this.backdrop),this.clouds=[],[[-4.2,4.75,-3.2,.85],[4.2,4.65,-3.4,.8]].forEach(([t,e,i,n])=>{const r=Ki(n);r.position.set(t,e,i),this.scene.add(r),this.clouds.push({mesh:r,baseX:t,phase:Math.random()*6})}),this.boardGroup=new ut,this.scene.add(this.boardGroup),this.trayGroup=new ut,this.scene.add(this.trayGroup),this.roundGroup=new ut,this.scene.add(this.roundGroup)}_rebuildBoards(t,e,i,n,r,o){for(;this.boardGroup.children.length>0;){const f=this.boardGroup.children[0];this.boardGroup.remove(f),De(f)}for(;this.trayGroup.children.length>0;){const f=this.trayGroup.children[0];this.trayGroup.remove(f),De(f)}const a=new D(It(t+.34,e+.34,.44,.2),fi(12879435));a.position.set(0,i,-.34),this.boardGroup.add(a);const l=new D(It(t,e,.3,.16),fi(16043936));l.position.set(0,i,-.2),this.boardGroup.add(l);const c=new qt(.08,.08,.08,10),h=_t(16774628);[[-t/2+.25,i+e/2-.25],[t/2-.25,i+e/2-.25],[-t/2+.25,i-e/2+.25],[t/2-.25,i-e/2+.25]].forEach(([f,p])=>{const x=new D(c,h);x.rotation.x=Math.PI/2,x.position.set(f,p,-.02),this.boardGroup.add(x)});const d=new D(It(n+.24,r+.24,.3,.22),_t(15783608));d.position.set(0,o,-.35),this.trayGroup.add(d);const u=new D(It(n,r,.24,.18),_t(16776438));u.position.set(0,o,-.22),this.trayGroup.add(u)}_clearRound(){for(this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.activeDrag=null,this.selectedPiece=null,this.flyingPieces=[];this.roundGroup.children.length>0;){const t=this.roundGroup.children[0];this.roundGroup.remove(t),De(t)}this.slots=[],this.pieces=[]}_startRound(t){this._clearRound(),this.round=t,this.matchedCount=0;const e=yc[Math.min(t,yc.length-1)],i=[...D_].sort(()=>Math.random()-.5).slice(0,e),n=[...i].sort(()=>Math.random()-.5);e>1&&n.every((r,o)=>r.id===i[o].id)&&n.push(n.shift()),i.forEach((r,o)=>{const a=S_(r.id,r.fill,.85);this.roundGroup.add(a.group),this.slots.push({def:r,idx:o,cavity:a,x:0,y:0,filled:!1,spring:new Ie(1,280,14)})}),n.forEach((r,o)=>{const a=y_(r.id,r.fill,r.rim,.82,!1),l=En(.74,.24,.22);l.position.set(0,-.78,-.22),a.group.add(l),this.roundGroup.add(a.group),this.pieces.push({def:r,idx:o,sculpted:a,shadow:l,x:0,y:0,homeX:0,homeY:0,matched:!1,spring:new Ie(.84,270,14),wobblePhase:o*1.4}),this.pieces[this.pieces.length-1].spring.target=1}),this.pieces.forEach((r,o)=>{const a=setTimeout(()=>{this.destroyed||(r.spring.target=1,r.spring.impulse(3.6))},60+o*70);this.timers.push(a)}),this._updateHud(),this._layoutRound()}_updateHud(){this.hud.setPill(`🧩 形狀配對　⭐ ${this.matchedCount} / ${this.slots.length}`,this.matchedCount===this.slots.length&&this.slots.length>0)}_layoutRound(){const t=this.h>this.w,e=this.slots.length||2,i=t?7.8:13.8,n=t?13:8.8;Ii(this.camera,this.w,this.h,i,n,t?.2:.1);const r=t&&e>=4,o=r?.84:t?e<=2?1.12:.92:e>=5?.92:1.08,a=t?1.85:1.32,l=t?-2.75:-2.15,c=r?4.35:3.2,h=r?4.1:t?3.1:2.95,d=t?6.9:Math.min(12.2,Math.max(7.2,e*2.38)),u=d;this._rebuildBoards(d,c,a,u,h,l);const f=(p,x,m)=>{if(r){const g=Math.ceil(p.length/2),v=p.length-g,T=Math.min(2.15,(d-1.3)/Math.max(1,g-1)),M=v>1?Math.min(2.15,(d-1.3)/(v-1)):0;p.forEach((E,C)=>{const _=C<g,b=_?g:v,I=_?C:C-g,w=_?T:M,A=b===1?0:-((b-1)*w)/2+I*w,F=x+(_?.92:-.92);this._applyPos(E,A,F,o,m)})}else{const g=p.length===1?0:Math.min(t?2.25:2.55,(d-1.6)/(p.length-1));p.forEach((v,T)=>{const M=-((p.length-1)*g)/2+T*g;this._applyPos(v,M,x,o,m)})}};f(this.slots,a,!0),f(this.pieces,l,!1),this.hitRadius=1.15*o}_applyPos(t,e,i,n,r){if(r)t.x=e,t.y=i,t.baseScale=n,t.cavity.group.position.set(e,i,-.02),t.cavity.group.scale.setScalar(n);else if(t.homeX=e,t.homeY=i,t.baseScale=n,!t.matched&&(!this.activeDrag||this.activeDrag.piece!==t))t.x=e,t.y=i,t.sculpted.group.position.set(e,i,.25);else if(t.matched){const o=this.slots.find(a=>a.def.id===t.def.id);o&&(t.x=o.x,t.y=o.y,t.sculpted.group.position.set(o.x,o.y,.22))}}_refreshHighlights(){const t=this.activeDrag?.piece?.def.id||this.selectedPiece?.def.id||null;for(const e of this.pieces)e.sculpted.halo.visible=!e.matched&&(this.selectedPiece===e||this.activeDrag?.piece===e);for(const e of this.slots)e.cavity.hintRing.visible=!e.filled&&t===e.def.id}_handleDown(t){if(this.destroyed)return;Z.unlock();const e=Je(t.clientX,t.clientY,this.domElement,this.camera,.25,this.tmpVec);let i=null,n=this.hitRadius;for(const r of this.pieces){if(r.matched)continue;const o=Math.hypot(e.x-r.x,e.y-r.y);o<n&&(n=o,i=r)}if(i){this.selectedPiece=i,this.activeDrag={pointerId:t.pointerId,piece:i,startX:e.x,startY:e.y,moved:!1},i.spring.impulse(5),i.sculpted.group.position.z=.95,Z.playSoftTap(),Z.playVoice(i.def.voiceId),this._refreshHighlights();return}if(this.selectedPiece){for(const r of this.slots)if(!r.filled&&Math.hypot(e.x-r.x,e.y-r.y)<this.hitRadius*1.15){r.def.id===this.selectedPiece.def.id?(this._snapPiece(this.selectedPiece,r),this.selectedPiece=null):(Z.playBoing(.95),r.spring.impulse(-3.2)),this._refreshHighlights();return}}}_handleMove(t){const e=this.activeDrag;if(!e||t.pointerId!==e.pointerId)return;const i=Je(t.clientX,t.clientY,this.domElement,this.camera,.95,this.tmpVec);Math.hypot(i.x-e.startX,i.y-e.startY)>.16&&(e.moved=!0);const n=e.piece;n.x=i.x,n.y=i.y,n.sculpted.group.position.set(i.x,i.y,.95);const r=this.slots.find(o=>!o.filled&&o.def.id===n.def.id);r&&Math.hypot(i.x-r.x,i.y-r.y)<this.hitRadius*.92&&(this.activeDrag=null,this.selectedPiece=null,this._snapPiece(n,r),this._refreshHighlights())}_handleUp(t){const e=this.activeDrag;if(!e||t.pointerId!==void 0&&e.pointerId!==t.pointerId)return;this.activeDrag=null;const i=e.piece;if(i.matched)return;const n=this.slots.find(r=>!r.filled&&r.def.id===i.def.id);n&&Math.hypot(i.x-n.x,i.y-n.y)<this.hitRadius*1.25?(this.selectedPiece=null,this._snapPiece(i,n)):e.moved?(Z.playBoing(.92),this._flyBackHome(i)):i.sculpted.group.position.z=.52,this._refreshHighlights()}_flyBackHome(t){this.flyingPieces=this.flyingPieces.filter(e=>e.piece!==t),this.flyingPieces.push({piece:t,sx:t.x,sy:t.y,sz:t.sculpted.group.position.z,tx:t.homeX,ty:t.homeY,tz:.25,t:0,dur:.24})}_snapPiece(t,e){if(!(t.matched||e.filled))if(t.matched=!0,e.filled=!0,t.shadow.visible=!1,t.sculpted.faceRig.normalEyes.visible=!1,t.sculpted.faceRig.happyEyes.visible=!0,this.flyingPieces=this.flyingPieces.filter(i=>i.piece!==t),this.flyingPieces.push({piece:t,sx:t.x,sy:t.y,sz:t.sculpted.group.position.z,tx:e.x,ty:e.y,tz:.22,t:0,dur:.2,onDone:()=>{t.spring.impulse(6.2),e.spring.impulse(4),this.bursts.burst(e.x,e.y,.6,{count:22,speed:4.4,upBoost:4.2,scale:1.05}),_aEmote(this.scene,e.x,e.y+.9,.85,["heart","sparkle"],{count:3,scale:1})}}),this.matchedCount++,this._updateHud(),Z.playSnapOk(this.matchedCount-1),this.hud.showToast(`✨ ${t.def.name}！`),this.matchedCount>=this.slots.length){const i=setTimeout(()=>{this.destroyed||(Z.playCelebrate(),Z.playVoice("round_win",{force:!0}),this.hud.showToast("🎉 好棒喔！",1600),this.bursts.burst(-2.2,1.5,1,{count:22,speed:5,upBoost:5,scale:1.1}),this.bursts.burst(2.2,1.5,1,{count:22,speed:5,upBoost:5,scale:1.1}))},420),n=setTimeout(()=>{this.destroyed||this._startRound(this.round+1)},2150);this.timers.push(i,n)}else Z.playVoice(t.def.voiceId,{force:!0})}resize(t,e){this.w=t,this.h=e,this._layoutRound()}update(t){this.time+=t,this.bursts.update(t);for(const e of this.clouds)e.mesh.position.x=e.baseX+Math.sin(this.time*.35+e.phase)*.55;for(const e of this.slots){const i=e.spring.update(t)*(e.baseScale||1);if(e.cavity.group.scale.setScalar(Math.max(.01,i)),e.cavity.hintRing.visible){const n=1+Math.sin(this.time*6)*.06;e.cavity.hintRing.scale.setScalar(n)}}for(const e of this.pieces){const i=Math.max(.01,e.spring.update(t))*(e.baseScale||1),n=this.activeDrag?.piece===e,r=this.selectedPiece===e&&!e.matched?1.08:1;const o=i*r*(n?1.12:1),a=Math.sin(this.time*2.8+e.wobblePhase)*.035;e.sculpted.group.scale.set(o*(1+a),o*(1-a*.8),o);if(!e.matched&&e.sculpted.faceRig?.normalEyes){const l=(this.time+e.wobblePhase*1.7)%3.3;e.sculpted.faceRig.normalEyes.scale.y=l>3.14?Math.max(.08,Math.abs(Math.cos((l-3.14)/.16*Math.PI))):1}!e.matched&&!n?(e.sculpted.group.rotation.y=Math.sin(this.time*1.8+e.wobblePhase)*.22,e.sculpted.group.rotation.z=Math.sin(this.time*2.2+e.wobblePhase)*.06):(e.sculpted.group.rotation.y*=.85,e.sculpted.group.rotation.z*=.85)}for(let e=this.flyingPieces.length-1;e>=0;e--){const i=this.flyingPieces[e];if(i.t+=t/i.dur,i.t>=1){i.piece.x=i.tx,i.piece.y=i.ty,i.piece.sculpted.group.position.set(i.tx,i.ty,i.tz),this.flyingPieces.splice(e,1),i.onDone&&i.onDone();continue}const n=1-Math.pow(1-i.t,3);i.piece.x=i.sx+(i.tx-i.sx)*n,i.piece.y=i.sy+(i.ty-i.sy)*n+Math.sin(i.t*Math.PI)*.45,i.piece.sculpted.group.position.set(i.piece.x,i.piece.y,i.sz+(i.tz-i.sz)*n)}}destroy(){this.destroyed=!0,this.hud.destroy(),this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp),this._clearRound()}}const bo=[{id:"big",label:"大",fullName:"大的！",voiceId:"size_big",factor:1,badgeHex:"#DC7D7D"},{id:"medium",label:"中",fullName:"中的！",voiceId:"size_medium",factor:.72,badgeHex:"#DFB14B"},{id:"small",label:"小",fullName:"小的！",voiceId:"size_small",factor:.48,badgeHex:"#74B578"}],wo=[{itemId:"bear",title:"小熊找小床",padCol:15454394,padRim:12094312,top:"#F7EFE2",bot:"#EFE0CA"},{itemId:"strawberry",title:"草莓裝籃子",padCol:15781334,padRim:12747669,top:"#F9F0F2",bot:"#F2DFE5"},{itemId:"duck",title:"小鴨跳池塘",padCol:12772077,padRim:7052981,top:"#EBF4F7",bot:"#D8EAF0"},{itemId:"bunny",title:"小兔坐草墊",padCol:13493186,padRim:8102764,top:"#F0F6EC",bot:"#DFECD8"},{itemId:"cat",title:"小貓躺抱枕",padCol:14471149,padRim:9403312,top:"#F3EFF7",bot:"#E5DDF0"},{itemId:"apple",title:"蘋果放盤子",padCol:15917496,padRim:12885842,top:"#F9F4E6",bot:"#F0E5C8"}];class F_{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new hi,this.camera=Di(28),Fi(this.scene,{skyColor:16773343}),this.hud=Tn(this.hudEl,"🐘 大小排排站　⭐ 0 / 3"),this.bursts=new pi(this.scene,80),this.round=0,this.matchedCount=0,this.theme=wo[0],this.time=0,this.destroyed=!1,this.timers=[],this.slots=[],this.pieces=[],this.selectedPiece=null,this.activeDrag=null,this.flyingPieces=[],this.tmpVec=new O,this.backdropGroup=new ut,this.stageGroup=new ut,this.roundGroup=new ut,this.scene.add(this.backdropGroup,this.stageGroup,this.roundGroup),this._startRound(0),this.resize(this.w,this.h),this._onDown=e=>this._handleDown(e),this._onMove=e=>this._handleMove(e),this._onUp=e=>this._handleUp(e),this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0})}_clearGroup(t){for(;t.children.length>0;){const e=t.children[0];t.remove(e),De(e)}}_clearRound(){this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.activeDrag=null,this.selectedPiece=null,this.flyingPieces=[],this._clearGroup(this.roundGroup),this.slots=[],this.pieces=[]}_startRound(t){this._clearRound(),this.round=t,this.matchedCount=0,this.theme=wo[t%wo.length],this._clearGroup(this.backdropGroup),this.backdropGroup.add(li(this.theme.top,"#FFFDF9",this.theme.bot,44,34,-4.5));const e=t<2?[...bo]:[...bo].sort(()=>Math.random()-.5);let i=[...bo].sort(()=>Math.random()-.5);i.every((n,r)=>n.id===e[r].id)&&i.push(i.shift()),e.forEach((n,r)=>{const o=new ut,a=2.45*n.factor,l=new D(It(a+.22,a+.22,.28,.24*n.factor),_t(this.theme.padRim));l.position.z=-.18,o.add(l);const c=new D(It(a,a,.22,.2*n.factor),_t(this.theme.padCol));c.position.z=-.08,o.add(c);const h=new D(It(a*.84,a*.84,.08,.16*n.factor),_t(16775922));h.position.z=.04,o.add(h);const d=Ns(n.label,{bg:n.badgeHex,border:"#FFFFFF",color:"#FFFFFF",canvasW:120,canvasH:120,worldW:.62,worldH:.62,fontSize:58});d.position.set(0,-a/2-.34,.14),o.add(d);const u=new D(new ci(a*.54,a*.64,28),new Me({color:16770155,transparent:!0,opacity:.9,side:xe}));u.position.z=.09,u.visible=!1,o.add(u),this.roundGroup.add(o),this.slots.push({tier:n,idx:r,group:o,hintRing:u,box:a,x:0,y:0,filled:!1,spring:new Ie(1,270,14)})}),i.forEach((n,r)=>{const o=new ut,a=Ha(this.theme.itemId,1.1*n.factor);o.add(a);const l=En(.8*n.factor,.25*n.factor,.24);l.position.set(0,-.95*n.factor,-.2),o.add(l);const c=new D(new ci(.95*n.factor,1.14*n.factor,28),new Me({color:16770155,transparent:!0,opacity:.9,side:xe}));c.position.z=-.15,c.visible=!1,o.add(c),this.roundGroup.add(o),this.pieces.push({tier:n,idx:r,group:o,model:a,shadow:l,halo:c,x:0,y:0,homeX:0,homeY:0,matched:!1,spring:new Ie(.84,260,14),phase:r*1.5}),this.pieces[this.pieces.length-1].spring.target=1}),this.pieces.forEach((n,r)=>{const o=setTimeout(()=>{this.destroyed||(n.spring.target=1,n.spring.impulse(3.6))},60+r*80);this.timers.push(o)}),this._updateHud(),this._layoutRound()}_updateHud(){this.hud.setPill(`🐘 ${this.theme.title}　⭐ ${this.matchedCount} / 3`,this.matchedCount===3)}_layoutRound(){const t=this.h>this.w,e=t?8.2:13.6,i=t?13:8.8;Ii(this.camera,this.w,this.h,e,i,t?.2:.1);const n=t?7.4:11.4,r=t?3.9:3.85,o=t?1.9:1.42,a=t?-2.75:-2.28,l=t?3.35:3.18;this._clearGroup(this.stageGroup);const c=new D(It(n,r,.22,.25),_t(16776696));c.position.set(0,o,-.38),this.stageGroup.add(c);const h=new D(It(n,l,.22,.25),_t(16775148));h.position.set(0,a,-.38),this.stageGroup.add(h);const d=t?.9:1.02,u=t?2.38:3.35,f=o-.92*d;this.slots.forEach((p,x)=>{p.x=(x-1)*u,p.y=f+p.box*d/2,p.baseScale=d,p.group.position.set(p.x,p.y,-.02),p.group.scale.setScalar(d)}),this.pieces.forEach((p,x)=>{if(p.homeX=(x-1)*u,p.homeY=a,p.baseScale=d,!p.matched&&(!this.activeDrag||this.activeDrag.piece!==p))p.x=p.homeX,p.y=p.homeY,p.group.position.set(p.x,p.y,.35);else if(p.matched){const m=this.slots.find(g=>g.tier.id===p.tier.id);m&&(p.x=m.x,p.y=m.y+.08,p.group.position.set(p.x,p.y,.38))}}),this.hitRadius=1.25*d}_refreshHighlights(){const t=this.activeDrag?.piece?.tier.id||this.selectedPiece?.tier.id||null;for(const e of this.pieces)e.halo.visible=!e.matched&&(this.selectedPiece===e||this.activeDrag?.piece===e);for(const e of this.slots)e.hintRing.visible=!e.filled&&t===e.tier.id}_handleDown(t){if(this.destroyed)return;Z.unlock();const e=Je(t.clientX,t.clientY,this.domElement,this.camera,.35,this.tmpVec);let i=null,n=this.hitRadius;for(const r of this.pieces){if(r.matched)continue;const o=Math.hypot(e.x-r.x,e.y-r.y);o<n&&(n=o,i=r)}if(i){this.selectedPiece=i,this.activeDrag={pointerId:t.pointerId,piece:i,sx:e.x,sy:e.y,moved:!1},i.spring.impulse(5),i.group.position.z=1.1,_aExcite(i.model,this.scene,{duration:.9,emotes:["sparkle"],count:1}),Z.playSoftTap(),Z.playVoice(i.tier.voiceId),this._refreshHighlights();return}if(this.selectedPiece){for(const r of this.slots)if(!r.filled&&Math.hypot(e.x-r.x,e.y-r.y)<this.hitRadius*1.2){r.tier.id===this.selectedPiece.tier.id?(this._snapPiece(this.selectedPiece,r),this.selectedPiece=null):(Z.playBoing(.95),r.spring.impulse(-3.2)),this._refreshHighlights();return}}}_handleMove(t){const e=this.activeDrag;if(!e||t.pointerId!==e.pointerId)return;const i=Je(t.clientX,t.clientY,this.domElement,this.camera,1.1,this.tmpVec);Math.hypot(i.x-e.sx,i.y-e.sy)>.16&&(e.moved=!0);const n=e.piece;n.x=i.x,n.y=i.y,n.group.position.set(i.x,i.y,1.1);const r=this.slots.find(o=>!o.filled&&o.tier.id===n.tier.id);r&&Math.hypot(i.x-r.x,i.y-r.y)<this.hitRadius*.95&&(this.activeDrag=null,this.selectedPiece=null,this._snapPiece(n,r),this._refreshHighlights())}_handleUp(t){const e=this.activeDrag;if(!e||t.pointerId!==void 0&&e.pointerId!==t.pointerId)return;this.activeDrag=null;const i=e.piece;if(i.matched)return;const n=this.slots.find(r=>!r.filled&&r.tier.id===i.tier.id);n&&Math.hypot(i.x-n.x,i.y-n.y)<this.hitRadius*1.3?(this.selectedPiece=null,this._snapPiece(i,n)):e.moved?(Z.playBoing(.92),this.flyingPieces.push({piece:i,sx:i.x,sy:i.y,sz:i.group.position.z,tx:i.homeX,ty:i.homeY,tz:.35,t:0,dur:.24})):i.group.position.z=.65,this._refreshHighlights()}_snapPiece(t,e){if(!(t.matched||e.filled))if(t.matched=!0,e.filled=!0,t.shadow.visible=!1,this.flyingPieces=this.flyingPieces.filter(i=>i.piece!==t),this.flyingPieces.push({piece:t,sx:t.x,sy:t.y,sz:t.group.position.z,tx:e.x,ty:e.y+.08,tz:.42,t:0,dur:.2,onDone:()=>{t.spring.impulse(6.2),e.spring.impulse(3.8),_aHappy(t.model,this.scene,{duration:2.4,emotes:["heart","sparkle"],count:3}),this.bursts.burst(e.x,e.y,.7,{count:22,speed:4.2,upBoost:4.2,scale:1})}}),this.matchedCount++,this._updateHud(),Z.playSnapOk(this.matchedCount-1),this.hud.showToast(`✨ ${t.tier.fullName}`),this.matchedCount>=3){const i=setTimeout(()=>{this.destroyed||(Z.playCelebrate(),Z.playVoice("round_win",{force:!0}),this.hud.showToast("🎉 好棒喔！",1600),this.bursts.burst(0,1.5,1,{count:28,speed:5,upBoost:4.8,scale:1.1}))},420),n=setTimeout(()=>{this.destroyed||this._startRound(this.round+1)},2150);this.timers.push(i,n)}else Z.playVoice(t.tier.voiceId,{force:!0})}resize(t,e){this.w=t,this.h=e,this._layoutRound()}update(t){this.time+=t,this.bursts.update(t);for(const e of this.slots){const i=Math.max(.01,e.spring.update(t))*(e.baseScale||1);e.group.scale.setScalar(i),e.hintRing.visible&&e.hintRing.scale.setScalar(1+Math.sin(this.time*6)*.06)}for(const e of this.pieces){const i=Math.max(.01,e.spring.update(t))*(e.baseScale||1),n=this.activeDrag?.piece===e,r=this.selectedPiece===e&&!e.matched?1.08:1;e.group.scale.setScalar(i*r*(n?1.12:1)),n?e.model.rotation.y*=.85:e.model.rotation.y=Math.sin(this.time*1.9+e.phase)*.16}for(let e=this.flyingPieces.length-1;e>=0;e--){const i=this.flyingPieces[e];if(i.t+=t/i.dur,i.t>=1){i.piece.x=i.tx,i.piece.y=i.ty,i.piece.group.position.set(i.tx,i.ty,i.tz),this.flyingPieces.splice(e,1),i.onDone&&i.onDone();continue}const n=1-Math.pow(1-i.t,3);i.piece.x=i.sx+(i.tx-i.sx)*n,i.piece.y=i.sy+(i.ty-i.sy)*n+Math.sin(i.t*Math.PI)*.45,i.piece.group.position.set(i.piece.x,i.piece.y,i.sz+(i.tz-i.sz)*n)}}destroy(){this.destroyed=!0,this.hud.destroy(),this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp),this._clearRound()}}const N_=[{id:"red",name:"紅色",voiceId:"color_red",fill:15883371,rim:12728390,items:[{id:"apple",name:"蘋果"},{id:"strawberry",name:"草莓"}]},{id:"yellow",name:"黃色",voiceId:"color_yellow",fill:16766282,rim:13735961,items:[{id:"duck",name:"小鴨"},{id:"banana",name:"香蕉"},{id:"sun",name:"太陽"}]},{id:"green",name:"綠色",voiceId:"color_green",fill:6475628,rim:3841092,items:[{id:"frog",name:"青蛙"},{id:"tree",name:"大樹"}]},{id:"pink",name:"粉紅色",voiceId:"color_pink",fill:16745917,rim:13390476,items:[{id:"bunny",name:"小兔"},{id:"cupcake",name:"小蛋糕"}]},{id:"orange",name:"橘色",voiceId:"color_orange",fill:16751434,rim:13396253,items:[{id:"cat",name:"小貓"},{id:"dog",name:"小狗"}]}];class U_{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new hi,this.camera=Di(28),Fi(this.scene,{skyColor:13364991,hemiGround:10936478}),this.hud=Tn(this.hudEl,"🚂 顏色小火車　⭐ 0 / 2"),this.bursts=new pi(this.scene,90),this.round=0,this.matchedCount=0,this.trainState="idle",this.trainOffsetX=0,this.wheelAngle=0,this.puffTimer=0,this.time=0,this.destroyed=!1,this.timers=[],this.wagons=[],this.pieces=[],this.wheels=[],this.steamPuffs=[],this.selectedPiece=null,this.activeDrag=null,this.flyingPieces=[],this.tmpVec=new O,this.trackY=.25,this.trayY=-2.75,this._buildEnvironment(),this._startRound(0),this.resize(this.w,this.h),this._onDown=e=>this._handleDown(e),this._onMove=e=>this._handleMove(e),this._onUp=e=>this._handleUp(e),this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0})}_buildEnvironment(){this.backdrop=li("#A1D1E8","#E9F3F4","#CEE5C2",50,38,-5.5),this.scene.add(this.backdrop),this.clouds=[],[[-5.6,4.1,-3.5,.95],[.6,4.5,-3.8,.8],[6.2,3.9,-3.4,.9]].forEach(([t,e,i,n])=>{const r=Ki(n);r.position.set(t,e,i),this.scene.add(r),this.clouds.push({mesh:r,baseX:t,phase:Math.random()*6})}),this.viaduct=M_(32,this.trackY),this.scene.add(this.viaduct),this.trayGroup=new ut,this.scene.add(this.trayGroup),this.trainRoot=new ut,this.trainRoot.position.y=this.trackY,this.scene.add(this.trainRoot),this.piecesGroup=new ut,this.scene.add(this.piecesGroup),this.puffGroup=new ut,this.scene.add(this.puffGroup),this.puffGeo=new _e(.24,10,8),this.puffMat=_t(16776694,{rawColor:!0,inkStrength:.18,washLift:.55,edgePool:.25,transparent:!0,opacity:.85})}_rebuildTray(t,e,i){for(;this.trayGroup.children.length>0;){const o=this.trayGroup.children[0];this.trayGroup.remove(o),De(o)}const n=new D(It(t+.24,e+.24,.28,.24),_t(15060904));n.position.set(0,i,-.35),this.trayGroup.add(n);const r=new D(It(t,e,.22,.2),_t(16776436));r.position.set(0,i,-.22),this.trayGroup.add(r)}_clearRound(){for(this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.activeDrag=null,this.selectedPiece=null,this.flyingPieces=[],this.wheels=[];this.trainRoot.children.length>0;){const t=this.trainRoot.children[0];this.trainRoot.remove(t),De(t)}for(;this.piecesGroup.children.length>0;){const t=this.piecesGroup.children[0];this.piecesGroup.remove(t),De(t)}for(;this.puffGroup.children.length>0;){const t=this.puffGroup.children[0];this.puffGroup.remove(t)}this.steamPuffs=[],this.wagons=[],this.pieces=[],this.loco=null}_startRound(t){this._clearRound(),this.round=t,this.matchedCount=0;const e=t===0?2:3,i=[...N_].sort(()=>Math.random()-.5).slice(0,e);this.loco=x_(),this.trainRoot.add(this.loco.group),this.wheels.push(...this.loco.wheels),i.forEach((r,o)=>{const a=v_(r.fill,r.rim,r.name);this.trainRoot.add(a.group),this.wheels.push(...a.wheels),this.wagons.push({colDef:r,idx:o,car:a,localX:0,worldX:0,worldY:0,filled:!1,spring:new Ie(1,270,14)})});const n=[...i].sort(()=>Math.random()-.5);e>1&&n.every((r,o)=>r.id===i[o].id)&&n.push(n.shift()),n.forEach((r,o)=>{const a=r.items[Math.floor(Math.random()*r.items.length)],l=new ut,c=Ha(a.id,.9);l.add(c);const h=En(.7,.22,.24);h.position.set(0,-.82,-.18),l.add(h);const d=new D(new ci(.84,1,28),new Me({color:16770155,transparent:!0,opacity:.92,side:xe}));d.position.z=-.15,d.visible=!1,l.add(d),this.piecesGroup.add(l),this.pieces.push({colDef:r,pick:a,idx:o,group:l,model:c,shadow:h,halo:d,x:0,y:0,homeX:0,homeY:0,matched:!1,spring:new Ie(t===0?.84:.01,260,14),phase:o*1.4}),t===0&&(this.pieces[this.pieces.length-1].spring.target=1)}),t===0?(this.trainState="idle",this.trainOffsetX=0):(this.trainState="entering",this.trainOffsetX=-15,Z.playTrainWhistle()),this.pieces.forEach((r,o)=>{const a=setTimeout(()=>{this.destroyed||(r.spring.target=1,r.spring.impulse(4.8))},(t===0?70:380)+o*75);this.timers.push(a)}),this._updateHud(),this._layoutRound()}_updateHud(){this.hud.setPill(`🚂 顏色小火車　⭐ ${this.matchedCount} / ${this.wagons.length}`,this.matchedCount===this.wagons.length&&this.wagons.length>0)}_layoutRound(){const t=this.h>this.w,e=this.wagons.length||2,i=2.38,n=2.95,r=n+e*i,o=t?Math.max(8.6,r+.9):Math.max(13.2,r+2.2),a=t?13:8.6;Ii(this.camera,this.w,this.h,o,a,t?.3:.15),this.trackY=t?.45:-.15,this.trayY=t?-3.15:-2.65,this.viaduct.position.y=this.trackY,this.trainRoot.position.y=this.trackY;const l=r/2;this.loco&&this.loco.group.position.set(l-n/2,0,0);const c=l-n-i*.48;this.wagons.forEach((p,x)=>{const m=c-x*i;p.localX=m,p.car.group.position.set(m,0,0),p.worldX=m+this.trainOffsetX,p.worldY=this.trackY+1.35}),this.trainRoot.position.x=this.trainOffsetX;const h=t?Math.min(o-1.1,7.8):Math.min(10.8,Math.max(6.8,e*2.8)),d=t?2.85:2.55;this._rebuildTray(h,d,this.trayY);const u=t?.98:1.05,f=e===1?0:Math.min(2.65,(h-1.8)/(e-1));this.pieces.forEach((p,x)=>{p.homeX=-((e-1)*f)/2+x*f,p.homeY=this.trayY,p.baseScale=u,!p.matched&&(!this.activeDrag||this.activeDrag.piece!==p)&&(p.x=p.homeX,p.y=p.homeY,p.group.position.set(p.x,p.y,.6))}),this.hitRadius=1.25*u}_spawnSteamPuff(){if(!this.loco)return;const t=new D(this.puffGeo,this.puffMat.clone()),e=this.trainRoot.position.x+this.loco.group.position.x+this.loco.puffOrigin.x,i=this.trackY+this.loco.puffOrigin.y;t.position.set(e,i,.15),t.scale.setScalar(.5),this.puffGroup.add(t),this.steamPuffs.push({mesh:t,vx:-.9-Math.random()*.6,vy:1.25+Math.random()*.55,life:0,maxLife:1.05})}_refreshHighlights(){const t=this.activeDrag?.piece?.colDef.id||this.selectedPiece?.colDef.id||null;for(const e of this.pieces)e.halo.visible=!e.matched&&(this.selectedPiece===e||this.activeDrag?.piece===e);for(const e of this.wagons)e.car.highlightRing.visible=!e.filled&&t===e.colDef.id}_handleDown(t){if(this.destroyed||this.trainState==="departing")return;Z.unlock();const e=Je(t.clientX,t.clientY,this.domElement,this.camera,.6,this.tmpVec);let i=null,n=this.hitRadius;for(const r of this.pieces){if(r.matched)continue;const o=Math.hypot(e.x-r.x,e.y-r.y);o<n&&(n=o,i=r)}if(i){this.selectedPiece=i,this.activeDrag={pointerId:t.pointerId,piece:i,sx:e.x,sy:e.y,moved:!1},i.spring.impulse(5),i.group.position.z=1.25,_aExcite(i.model,this.scene,{duration:.9,emotes:["sparkle"],count:1}),Z.playSoftTap(),Z.playVoice(i.colDef.voiceId),this._refreshHighlights();return}for(const r of this.wagons){const o=this.trainRoot.position.x+r.localX,a=this.trackY+1.25;if(Math.hypot(e.x-o,e.y-a)<1.38){if(this.selectedPiece&&!r.filled){r.colDef.id===this.selectedPiece.colDef.id?(this._boardWagon(this.selectedPiece,r),this.selectedPiece=null):(Z.playBoing(.95),r.spring.impulse(-3.2)),this._refreshHighlights();return}r.spring.impulse(3.5),Z.playSoftTap(),Z.playVoice(r.colDef.voiceId);return}}if(this.loco){const r=this.trainRoot.position.x+this.loco.group.position.x,o=this.trackY+1.3;Math.hypot(e.x-r,e.y-o)<1.55&&(Z.playTrainWhistle(),this._spawnSteamPuff(),this._spawnSteamPuff(),this.bursts.burst(r+.8,this.trackY+2.5,.5,{count:10,speed:2.8,upBoost:3.4,scale:.75}))}}_handleMove(t){const e=this.activeDrag;if(!e||t.pointerId!==e.pointerId)return;const i=Je(t.clientX,t.clientY,this.domElement,this.camera,1.25,this.tmpVec);Math.hypot(i.x-e.sx,i.y-e.sy)>.16&&(e.moved=!0);const n=e.piece;if(n.x=i.x,n.y=i.y,n.group.position.set(i.x,i.y,1.25),this.trainState==="idle"){const r=this.wagons.find(o=>!o.filled&&o.colDef.id===n.colDef.id);if(r){const o=this.trainRoot.position.x+r.localX,a=this.trackY+1.3;Math.hypot(i.x-o,i.y-a)<1.28&&(this.activeDrag=null,this.selectedPiece=null,this._boardWagon(n,r),this._refreshHighlights())}}}_handleUp(t){const e=this.activeDrag;if(!e||t.pointerId!==void 0&&e.pointerId!==t.pointerId)return;this.activeDrag=null;const i=e.piece;if(i.matched)return;const n=this.wagons.find(a=>!a.filled&&a.colDef.id===i.colDef.id),r=n?this.trainRoot.position.x+n.localX:999,o=this.trackY+1.3;n&&this.trainState==="idle"&&Math.hypot(i.x-r,i.y-o)<1.55?(this.selectedPiece=null,this._boardWagon(i,n)):e.moved?(Z.playBoing(.92),this.flyingPieces.push({piece:i,sx:i.x,sy:i.y,sz:i.group.position.z,tx:i.homeX,ty:i.homeY,tz:.6,t:0,dur:.24})):i.group.position.z=.85,this._refreshHighlights()}_boardWagon(t,e){if(t.matched||e.filled)return;t.matched=!0,e.filled=!0,t.shadow.visible=!1,t.halo.visible=!1;const i=this.trainRoot.position.x+e.localX,n=this.trackY+1.48;if(this.flyingPieces=this.flyingPieces.filter(r=>r.piece!==t),this.flyingPieces.push({piece:t,sx:t.x,sy:t.y,sz:t.group.position.z,tx:i,ty:n,tz:.2,t:0,dur:.22,onDone:()=>{this.piecesGroup.remove(t.group),t.group.position.set(0,.08,0),t.group.scale.setScalar(.86),e.car.riderAnchor.add(t.group),e.spring.impulse(5.5),_aHappy(t.model,this.scene,{duration:2.8,emotes:["note","heart"],count:3}),this.bursts.burst(i,n,.7,{count:22,speed:4.5,upBoost:4.4,scale:1})}}),this.matchedCount++,this._updateHud(),Z.playSnapOk(this.matchedCount-1),this.hud.showToast(`✨ ${e.colDef.name}！`),this.matchedCount>=this.wagons.length){const r=setTimeout(()=>{this.destroyed||(Z.playTrainWhistle(),Z.playCelebrate(),Z.playVoice("train_go",{force:!0}),this.hud.showToast("🚂 嘟嘟！出發囉！",1800),this.trainState="departing",this.bursts.burst(0,this.trackY+2.1,1,{count:28,speed:5.2,upBoost:5,scale:1.1}))},450),o=setTimeout(()=>{this.destroyed||this._startRound(this.round+1)},2750);this.timers.push(r,o)}else Z.playVoice(e.colDef.voiceId,{force:!0})}resize(t,e){this.w=t,this.h=e,this._layoutRound()}update(t){this.time+=t,this.bursts.update(t);for(const n of this.clouds)n.mesh.position.x=n.baseX+Math.sin(this.time*.3+n.phase)*.6;let e=0;if(this.trainState==="entering"){const n=0-this.trainOffsetX;e=Math.max(4.5,n*3.8),this.trainOffsetX+=e*t,this.trainOffsetX>=-.05&&(this.trainOffsetX=0,this.trainState="idle",e=0),this.trainRoot.position.x=this.trainOffsetX}else this.trainState==="departing"&&(e=7.8,this.trainOffsetX+=e*t,this.trainRoot.position.x=this.trainOffsetX);if(e>.01){this.wheelAngle-=e*t*3.6;for(const n of this.wheels)n.rotation.z=this.wheelAngle;this.trainRoot.position.y=this.trackY+Math.abs(Math.sin(this.time*14))*.045}else this.trainRoot.position.y=this.trackY+Math.sin(this.time*3.2)*.015;this.puffTimer+=t;const i=this.trainState==="departing"?.14:.78;this.puffTimer>=i&&(this.puffTimer=0,this._spawnSteamPuff());for(let n=this.steamPuffs.length-1;n>=0;n--){const r=this.steamPuffs[n];r.life+=t;const o=r.life/r.maxLife;if(o>=1){this.puffGroup.remove(r.mesh),r.mesh.material.dispose(),this.steamPuffs.splice(n,1);continue}r.mesh.position.x+=r.vx*t,r.mesh.position.y+=r.vy*t,r.mesh.scale.setScalar(.5+o*1.15),r.mesh.material.opacity=(1-o)*.82}for(const n of this.wagons){const r=Math.max(.1,n.spring.update(t));n.car.group.scale.set(r,2-r,1),n.car.highlightRing.visible&&n.car.highlightRing.scale.setScalar(1+Math.sin(this.time*6)*.07)}for(const n of this.pieces){if(n.matched){n.model.rotation.y=Math.sin(this.time*3.2+n.phase)*.18;continue}const r=Math.max(.01,n.spring.update(t))*(n.baseScale||1),o=this.activeDrag?.piece===n,a=this.selectedPiece===n?1.08:1;n.group.scale.setScalar(r*a*(o?1.12:1)),o?n.model.rotation.y*=.85:n.model.rotation.y=Math.sin(this.time*1.9+n.phase)*.16}for(let n=this.flyingPieces.length-1;n>=0;n--){const r=this.flyingPieces[n];if(r.t+=t/r.dur,r.t>=1){r.piece.x=r.tx,r.piece.y=r.ty,r.piece.group.position.set(r.tx,r.ty,r.tz),this.flyingPieces.splice(n,1),r.onDone&&r.onDone();continue}const o=1-Math.pow(1-r.t,3);r.piece.x=r.sx+(r.tx-r.sx)*o,r.piece.y=r.sy+(r.ty-r.sy)*o+Math.sin(r.t*Math.PI)*.55,r.piece.group.position.set(r.piece.x,r.piece.y,r.sz+(r.tz-r.sz)*o)}}destroy(){this.destroyed=!0,this.hud.destroy(),this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp),this._clearRound(),this.puffGeo&&this.puffGeo.dispose(),this.puffMat&&this.puffMat.dispose()}}const O_=[{id:"cat",name:"小貓",voiceId:"animal_cat",accent:16757611},{id:"dog",name:"小狗",voiceId:"animal_dog",accent:16762997},{id:"frog",name:"青蛙",voiceId:"animal_frog",accent:8249476},{id:"duck",name:"小鴨",voiceId:"animal_duck",accent:16769126},{id:"bunny",name:"小兔",voiceId:"animal_bunny",accent:16752327},{id:"bear",name:"小熊",voiceId:"animal_bear",accent:15115884},{id:"strawberry",name:"草莓",voiceId:"food_strawberry",accent:16741775},{id:"banana",name:"香蕉",voiceId:"food_banana",accent:16769126},{id:"watermelon",name:"西瓜",voiceId:"food_watermelon",accent:7133564},{id:"cupcake",name:"小蛋糕",voiceId:"food_cupcake",accent:16749762}],Sc=[2,3,4];class B_{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new hi,this.camera=Di(28),Fi(this.scene,{skyColor:15854591,hemiGround:14272511}),this.hud=Tn(this.hudEl,"🐾 影子找朋友　⭐ 0 / 2"),this.bursts=new pi(this.scene,80),this.round=0,this.matchedCount=0,this.time=0,this.destroyed=!1,this.timers=[],this.slots=[],this.pieces=[],this.selectedPiece=null,this.activeDrag=null,this.flyingPieces=[],this.tmpVec=new O,this.scene.add(li("#EFE9F5","#FAF6FA","#E7E0F0",44,34,-4.5)),this.stageGroup=new ut,this.roundGroup=new ut,this.scene.add(this.stageGroup,this.roundGroup),this._startRound(0),this.resize(this.w,this.h),this._onDown=e=>this._handleDown(e),this._onMove=e=>this._handleMove(e),this._onUp=e=>this._handleUp(e),this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0})}_clearGroup(t){for(;t.children.length>0;){const e=t.children[0];t.remove(e),De(e)}}_clearRound(){this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.activeDrag=null,this.selectedPiece=null,this.flyingPieces=[],this._clearGroup(this.roundGroup),this.slots=[],this.pieces=[]}_startRound(t){this._clearRound(),this.round=t,this.matchedCount=0;const e=Sc[Math.min(t,Sc.length-1)],i=[...O_].sort(()=>Math.random()-.5).slice(0,e),n=[...i].sort(()=>Math.random()-.5);e>1&&n.every((r,o)=>r.id===i[o].id)&&n.push(n.shift()),i.forEach((r,o)=>{const a=new ut,l=new D(It(2.26,2.26,.24,.28),_t(13680117));l.position.z=-.18,a.add(l);const c=new D(It(2.08,2.08,.2,.24),_t(16776697));c.position.z=-.08,a.add(c);const h=b_(r.id,.88,5983869);h.position.set(0,0,.08),a.add(h);const d=new D(new ci(1.06,1.2,28),new Me({color:16770155,transparent:!0,opacity:.9,side:xe}));d.position.z=.06,d.visible=!1,a.add(d);const u=new D(new Na(.95,24),new Me({color:r.accent,transparent:!0,opacity:.35}));u.position.z=.05,u.visible=!1,a.add(u),this.roundGroup.add(a),this.slots.push({def:r,idx:o,group:a,silhouette:h,hintRing:d,bloomDisc:u,x:0,y:0,filled:!1,spring:new Ie(1,270,14)})}),n.forEach((r,o)=>{const a=new ut,l=Ha(r.id,.88);a.add(l);const c=En(.7,.22,.22);c.position.set(0,-.82,-.2),a.add(c);const h=new D(new ci(.86,1.02,28),new Me({color:16770155,transparent:!0,opacity:.92,side:xe}));h.position.z=-.15,h.visible=!1,a.add(h),this.roundGroup.add(a),this.pieces.push({def:r,idx:o,group:a,model:l,shadow:c,halo:h,x:0,y:0,homeX:0,homeY:0,matched:!1,spring:new Ie(.84,260,14),phase:o*1.4}),this.pieces[this.pieces.length-1].spring.target=1}),this.pieces.forEach((r,o)=>{const a=setTimeout(()=>{this.destroyed||(r.spring.target=1,r.spring.impulse(3.6))},60+o*75);this.timers.push(a)}),this._updateHud(),this._layoutRound()}_updateHud(){this.hud.setPill(`🐾 影子找朋友　⭐ ${this.matchedCount} / ${this.slots.length}`,this.matchedCount===this.slots.length&&this.slots.length>0)}_layoutRound(){const t=this.h>this.w,e=this.slots.length||2,i=t?7.8:13.8,n=t?13:8.8;Ii(this.camera,this.w,this.h,i,n,t?.2:.1);const r=t&&e>=4,o=r?.88:t?e<=2?1.1:.92:e>=4?.98:1.08,a=t?1.95:1.35,l=t?-2.75:-2.15,c=t?7:Math.min(12.2,Math.max(7.6,e*2.75)),h=r?4.4:3.2,d=r?4:2.95;this._clearGroup(this.stageGroup);const u=new D(It(c,h,.2,.25),_t(15195391));u.position.set(0,a,-.36),this.stageGroup.add(u);const f=new D(It(c,d,.2,.25),_t(16776697));f.position.set(0,l,-.36),this.stageGroup.add(f);const p=(x,m,g)=>{if(r)x.forEach((T,M)=>{const E=(M%2===0?-.5:.5)*2.45,C=m+(M<2?.95:-.95);this._setItemPos(T,E,C,o,g)});else{const v=x.length===1?0:Math.min(t?2.4:2.75,(c-1.8)/(x.length-1));x.forEach((T,M)=>{const E=-((x.length-1)*v)/2+M*v;this._setItemPos(T,E,m,o,g)})}};p(this.slots,a,!0),p(this.pieces,l,!1),this.hitRadius=1.2*o}_setItemPos(t,e,i,n,r){if(r)t.x=e,t.y=i,t.baseScale=n,t.group.position.set(e,i,-.02),t.group.scale.setScalar(n);else if(t.homeX=e,t.homeY=i,t.baseScale=n,!t.matched&&(!this.activeDrag||this.activeDrag.piece!==t))t.x=e,t.y=i,t.group.position.set(e,i,.35);else if(t.matched){const o=this.slots.find(a=>a.def.id===t.def.id);o&&(t.x=o.x,t.y=o.y,t.group.position.set(o.x,o.y,.35))}}_refreshHighlights(){const t=this.activeDrag?.piece?.def.id||this.selectedPiece?.def.id||null;for(const e of this.pieces)e.halo.visible=!e.matched&&(this.selectedPiece===e||this.activeDrag?.piece===e);for(const e of this.slots)e.hintRing.visible=!e.filled&&t===e.def.id}_handleDown(t){if(this.destroyed)return;Z.unlock();const e=Je(t.clientX,t.clientY,this.domElement,this.camera,.35,this.tmpVec);let i=null,n=this.hitRadius;for(const r of this.pieces){if(r.matched)continue;const o=Math.hypot(e.x-r.x,e.y-r.y);o<n&&(n=o,i=r)}if(i){this.selectedPiece=i,this.activeDrag={pointerId:t.pointerId,piece:i,sx:e.x,sy:e.y,moved:!1},i.spring.impulse(5),i.group.position.z=1.1,_aExcite(i.model,this.scene,{duration:.9,emotes:["sparkle"],count:1}),Z.playSoftTap(),Z.playVoice(i.def.voiceId),this._refreshHighlights();return}if(this.selectedPiece){for(const r of this.slots)if(!r.filled&&Math.hypot(e.x-r.x,e.y-r.y)<this.hitRadius*1.18){r.def.id===this.selectedPiece.def.id?(this._snapPiece(this.selectedPiece,r),this.selectedPiece=null):(Z.playBoing(.95),r.spring.impulse(-3.2)),this._refreshHighlights();return}}}_handleMove(t){const e=this.activeDrag;if(!e||t.pointerId!==e.pointerId)return;const i=Je(t.clientX,t.clientY,this.domElement,this.camera,1.1,this.tmpVec);Math.hypot(i.x-e.sx,i.y-e.sy)>.16&&(e.moved=!0);const n=e.piece;n.x=i.x,n.y=i.y,n.group.position.set(i.x,i.y,1.1);const r=this.slots.find(o=>!o.filled&&o.def.id===n.def.id);r&&Math.hypot(i.x-r.x,i.y-r.y)<this.hitRadius*.95&&(this.activeDrag=null,this.selectedPiece=null,this._snapPiece(n,r),this._refreshHighlights())}_handleUp(t){const e=this.activeDrag;if(!e||t.pointerId!==void 0&&e.pointerId!==t.pointerId)return;this.activeDrag=null;const i=e.piece;if(i.matched)return;const n=this.slots.find(r=>!r.filled&&r.def.id===i.def.id);n&&Math.hypot(i.x-n.x,i.y-n.y)<this.hitRadius*1.3?(this.selectedPiece=null,this._snapPiece(i,n)):e.moved?(Z.playBoing(.92),this.flyingPieces.push({piece:i,sx:i.x,sy:i.y,sz:i.group.position.z,tx:i.homeX,ty:i.homeY,tz:.35,t:0,dur:.24})):i.group.position.z=.65,this._refreshHighlights()}_snapPiece(t,e){if(!(t.matched||e.filled))if(t.matched=!0,e.filled=!0,t.shadow.visible=!1,e.silhouette.visible=!1,e.bloomDisc.visible=!0,this.flyingPieces=this.flyingPieces.filter(i=>i.piece!==t),this.flyingPieces.push({piece:t,sx:t.x,sy:t.y,sz:t.group.position.z,tx:e.x,ty:e.y,tz:.35,t:0,dur:.2,onDone:()=>{t.spring.impulse(6.2),e.spring.impulse(4),_aHappy(t.model,this.scene,{duration:2.4,emotes:["heart","sparkle"],count:3}),this.bursts.burst(e.x,e.y,.7,{count:22,speed:4.5,upBoost:4.2,scale:1})}}),this.matchedCount++,this._updateHud(),Z.playSnapOk(this.matchedCount-1),this.hud.showToast(`✨ 找到${t.def.name}！`),this.matchedCount>=this.slots.length){const i=setTimeout(()=>{this.destroyed||(Z.playCelebrate(),Z.playVoice("round_win",{force:!0}),this.hud.showToast("🎉 好棒喔！",1600),this.bursts.burst(0,1.5,1,{count:28,speed:5,upBoost:4.8,scale:1.1}))},420),n=setTimeout(()=>{this.destroyed||this._startRound(this.round+1)},2150);this.timers.push(i,n)}else Z.playVoice(t.def.voiceId,{force:!0})}resize(t,e){this.w=t,this.h=e,this._layoutRound()}update(t){this.time+=t,this.bursts.update(t);for(const e of this.slots){const i=Math.max(.01,e.spring.update(t))*(e.baseScale||1);e.group.scale.setScalar(i),e.hintRing.visible&&e.hintRing.scale.setScalar(1+Math.sin(this.time*6)*.06)}for(const e of this.pieces){const i=Math.max(.01,e.spring.update(t))*(e.baseScale||1),n=this.activeDrag?.piece===e,r=this.selectedPiece===e&&!e.matched?1.08:1;e.group.scale.setScalar(i*r*(n?1.12:1)),n?e.model.rotation.y*=.85:e.model.rotation.y=Math.sin(this.time*1.9+e.phase)*.16}for(let e=this.flyingPieces.length-1;e>=0;e--){const i=this.flyingPieces[e];if(i.t+=t/i.dur,i.t>=1){i.piece.x=i.tx,i.piece.y=i.ty,i.piece.group.position.set(i.tx,i.ty,i.tz),this.flyingPieces.splice(e,1),i.onDone&&i.onDone();continue}const n=1-Math.pow(1-i.t,3);i.piece.x=i.sx+(i.tx-i.sx)*n,i.piece.y=i.sy+(i.ty-i.sy)*n+Math.sin(i.t*Math.PI)*.45,i.piece.group.position.set(i.piece.x,i.piece.y,i.sz+(i.tz-i.sz)*n)}}destroy(){this.destroyed=!0,this.hud.destroy(),this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp),this._clearRound()}}const bc=[{hex:16745129,voiceId:"color_pink"},{hex:7393023,voiceId:"color_blue"},{hex:16769126,voiceId:"color_yellow"},{hex:8119186,voiceId:"color_green"},{hex:12752639,voiceId:"color_purple"},{hex:16754268,voiceId:"color_orange"},{hex:16739194,voiceId:"color_red"}],wc=["star","heart","flower"];class k_{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new hi,this.camera=Di(28),Fi(this.scene,{skyColor:11986943,hemiGround:10348200}),this.hud=Tn(this.hudEl,"✨ 泡泡 0"),this.bursts=new pi(this.scene,100),this.bubbles=[],this.popCount=0,this.spawnAccum=0,this.time=0,this.destroyed=!1,this.visW=14,this.visH=9,this.tmpVec=new O,this._buildEnvironment(),this.resize(this.w,this.h);for(let e=0;e<9;e++)this._spawnBubble({randomY:!0});this._onDown=e=>this._handleDown(e),this.domElement.addEventListener("pointerdown",this._onDown)}_buildEnvironment(){this.backdrop=li("#9ECFE8","#E6F3F8","#CBE5C0",52,42,-5),this.scene.add(this.backdrop);const t=_t(9166987),e=_t(7655805);[[-5.2,-5.8,-3.2,6.2,2.5],[.4,-6.1,-3.6,7.4,2.8],[5.8,-5.7,-3,6,2.5]].forEach(([i,n,r,o,a],l)=>{const c=new D(new _e(1,18,12),l%2===0?t:e);c.position.set(i,n,r),c.scale.set(o,a,1.2),this.scene.add(c)}),[[-5.4,-4.3,-2.4,1,7526002],[5.2,-4.4,-2.5,.95,8839032]].forEach(([i,n,r,o,a])=>{const l=zs(o,a);l.position.set(i,n,r),this.scene.add(l)}),this.clouds=[],[[-5,3.4,-3.4,1],[.8,4.1,-3.8,.85],[5.5,3,-3.2,.9]].forEach(([i,n,r,o])=>{const a=Ki(o);a.position.set(i,n,r),this.scene.add(a),this.clouds.push({mesh:a,baseX:i,phase:Math.random()*6})}),this.bubbleLayer=new ut,this.scene.add(this.bubbleLayer)}_spawnBubble({x:t,y:e,randomY:i=!1}={}){const n=bc[Math.floor(Math.random()*bc.length)],a=(this.h>this.w?.72:.78)*(.85+Math.random()*.34),l=Math.random()<.28?wc[Math.floor(Math.random()*wc.length)]:null,c=T_(n.hex,a,l),h=this.visW/2-a-.35,d=this.visH/2,u=t??(Math.random()*2-1)*Math.max(1.2,h),f=e??(i?(Math.random()*2-1)*(d-1.3):-d-a-.3);c.position.set(u,f,0),this.bubbleLayer.add(c);const p={mesh:c,theme:n,radius:a,isSpecial:!!l,vx:(Math.random()-.5)*.85,vy:.95+Math.random()*.95,wobblePhase:Math.random()*Math.PI*2,wobbleSpeed:1.5+Math.random()*1.1,scaleSpring:new Ie(1,240,14),squishX:new Ie(1,220,12)};p.scaleSpring.set(i?.86:.14),p.scaleSpring.target=1,this.bubbles.push(p)}_handleDown(t){if(this.destroyed)return;Z.unlock();const e=Je(t.clientX,t.clientY,this.domElement,this.camera,0,this.tmpVec);let i=null,n=1/0;for(const r of this.bubbles){const o=Math.hypot(e.x-r.mesh.position.x,e.y-r.mesh.position.y);o<r.radius*1.28&&o<n&&(n=o,i=r)}i?this._popBubble(i):(Z.playBoing(1.1),this.bubbles.length<15&&this._spawnBubble({x:e.x,y:e.y}),this.bursts.burst(e.x,e.y,.2,{count:8,speed:2.4,upBoost:2.4,scale:.65}))}_popBubble(t){const e=this.bubbles.indexOf(t);if(e===-1)return;const{x:i,y:n}=t.mesh.position;this.bubbles.splice(e,1),this.bubbleLayer.remove(t.mesh),De(t.mesh),this.popCount++,this.hud.setPill(`✨ 泡泡 ${this.popCount}`,this.popCount>0&&this.popCount%10===0),Z.playPop(this.popCount),this.bursts.burst(i,n,.3,{count:t.isSpecial?24:15,speed:4.5,upBoost:3.8,scale:t.isSpecial?1.15:.9}),_aEmote(this.scene,i,n,.65,t.isSpecial?["heart","sparkle"]:["sparkle"],{count:t.isSpecial?3:1,scale:t.isSpecial?1.1:.8}),this.popCount%10===0?(Z.playCelebrate(),Z.playVoice("praise_great",{force:!0}),this.hud.showToast("🎉 好棒喔！")):(this.popCount%3===1||t.isSpecial)&&Z.playVoice(t.theme.voiceId),this.bubbles.length<7&&this._spawnBubble()}resize(t,e){this.w=t,this.h=e;const i=e>t,n=Ii(this.camera,t,e,i?7.4:13.6,i?12.6:8.6,0);this.visW=n.visibleW,this.visH=n.visibleH}update(t){this.time+=t,this.bursts.update(t);for(const n of this.clouds)n.mesh.position.x=n.baseX+Math.sin(this.time*.28+n.phase)*.6;this.spawnAccum+=t,this.spawnAccum>.8&&this.bubbles.length<13&&(this.spawnAccum=0,this._spawnBubble());const e=this.visW/2,i=this.visH/2;for(let n=this.bubbles.length-1;n>=0;n--){const r=this.bubbles[n];if(r.wobblePhase+=r.wobbleSpeed*t,r.mesh.position.x+=(r.vx+Math.sin(r.wobblePhase)*.45)*t,r.mesh.position.y+=r.vy*t,r.mesh.userData.charm&&(r.mesh.userData.charm.rotation.y+=t*1.8,r.mesh.userData.charm.rotation.z=Math.sin(this.time*3+n)*.2),r.mesh.position.x<-e+r.radius+.2?(r.mesh.position.x=-e+r.radius+.2,r.vx=Math.abs(r.vx)*.8+.25,r.squishX.impulse(-3)):r.mesh.position.x>e-r.radius-.2&&(r.mesh.position.x=e-r.radius-.2,r.vx=-Math.abs(r.vx)*.8-.25,r.squishX.impulse(-3)),r.mesh.position.y>i+r.radius+.6){this.bubbles.splice(n,1),this.bubbleLayer.remove(r.mesh),De(r.mesh);continue}const o=Math.max(.01,r.scaleSpring.update(t)),a=Math.max(.84,Math.min(1.16,r.squishX.update(t))),l=Math.sin(r.wobblePhase*1.4)*.03;r.mesh.scale.set(o*(a+l),o*(2-a-l),o)}for(let n=0;n<this.bubbles.length;n++){const r=this.bubbles[n];for(let o=n+1;o<this.bubbles.length;o++){const a=this.bubbles[o],l=a.mesh.position.x-r.mesh.position.x,c=a.mesh.position.y-r.mesh.position.y,h=(r.radius+a.radius)*.96,d=l*l+c*c;if(d>1e-4&&d<h*h){const u=Math.sqrt(d),f=l/u,p=c/u,x=(h-u)*.5;r.mesh.position.x-=f*x,r.mesh.position.y-=p*x,a.mesh.position.x+=f*x,a.mesh.position.y+=p*x,r.vx-=f*.9*t*8,a.vx+=f*.9*t*8,Math.abs(r.squishX.velocity)<1.2&&r.squishX.impulse(1.6),Math.abs(a.squishX.velocity)<1.2&&a.squishX.impulse(1.6)}}}}destroy(){this.destroyed=!0,this.hud.destroy(),this.domElement.removeEventListener("pointerdown",this._onDown),this.bubbles=[]}}const z_=["barn","bush","cloud","gift","tree","mushroom"],Ec=[{id:"cat",voiceId:"animal_cat",name:"小貓",sound:"喵喵！"},{id:"dog",voiceId:"animal_dog",name:"小狗",sound:"汪汪！"},{id:"frog",voiceId:"animal_frog",name:"青蛙",sound:"呱呱！"},{id:"bear",voiceId:"animal_bear",name:"小熊",sound:"哈囉！"},{id:"duck",voiceId:"animal_duck",name:"小鴨",sound:"呱呱！"},{id:"bunny",voiceId:"animal_bunny",name:"小兔",sound:"跳跳！"}];class G_{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new hi,this.camera=Di(28),Fi(this.scene,{skyColor:12774655,hemiGround:10675864}),this.hud=Tn(this.hudEl,"🙈 誰躲在裡面？點點看！"),this.bursts=new pi(this.scene,90),this.slots=[],this.timers=new Set,this.time=0,this.destroyed=!1,this.tmpVec=new O,this._buildScene(),this.resize(this.w,this.h),this._onDown=e=>this._handleDown(e),this.domElement.addEventListener("pointerdown",this._onDown)}_buildScene(){this.scene.add(li("#A2D2E8","#EBF5F2","#C9E3BE",48,38,-4.8)),[[-3.8,4.45,-3.4,.78],[3.8,4.4,-3.5,.74]].forEach(([e,i,n,r])=>{const o=Ki(r);o.position.set(e,i,n),this.scene.add(o)});const t=[...Ec].sort(()=>Math.random()-.5);z_.forEach((e,i)=>{const n=t[i%t.length],r=new ut,o=new D(It(3.08,2.84,.16,.34),_t(13941408));o.position.z=-.35,r.add(o);const a=new D(It(2.88,2.64,.12,.28),_t(15464191));a.position.z=-.26,r.add(a);const l=En(.92,.24,.2);l.position.set(0,-.88,-.14),r.add(l);const c=new ut,h=Ir(n.id,.98);c.add(h),c.position.set(0,.08,.16),c.scale.setScalar(.001),c.visible=!1,r.add(c);const d=new ut,u=w_(e,1);u.userData.rig?.setRustle(!0),d.add(u),d.position.set(0,-.02,.36),r.add(d);const f=Ns(`${n.sound} ${n.name}`,{bg:"#FFFDF7",border:"#C9A984",color:"#B85646",canvasW:260,canvasH:80,worldW:2.15,worldH:.66,fontSize:34});f.position.set(0,-1.08,1.22),f.visible=!1,r.add(f),this.scene.add(r),this.slots.push({idx:i,spotId:e,slotGroup:r,animalWrap:c,coverWrap:d,badge:f,animal:n,revealed:!1,hideRemain:0,swapRemain:0,x:0,y:0,animalScale:new Ie(.001,280,14),coverScale:new Ie(1,260,15),coverOffX:new Ie(0,220,15),coverOffY:new Ie(0,220,15),wigglePhase:i*1.15})})}_handleDown(t){if(this.destroyed)return;Z.unlock();const e=Je(t.clientX,t.clientY,this.domElement,this.camera,.3,this.tmpVec);for(const i of this.slots)if(Math.abs(e.x-i.x)<this.hitHalfW&&Math.abs(e.y-i.y)<this.hitHalfH){this._tapSlot(i);return}}_tapSlot(t){if(t.swapRemain=0,Z.playPeekaboo(),Z.playVoice(t.animal.voiceId,{force:!0}),this.bursts.burst(t.x,t.y+.1,.7,{count:20,speed:4.2,upBoost:4,scale:.95}),t.revealed){t.animalScale.impulse(5),_aHappy(t.animalWrap,this.scene,{duration:2.2,emotes:["heart","sparkle"],count:3}),t.hideRemain=2.8;return}t.revealed=!0,t.hideRemain=4.6,_aFind(t.coverWrap)?.setRustle(!1),_aFind(t.coverWrap)?.setOpen(!0),t.animalWrap.visible=!0,t.animalWrap.position.z=.92,t.animalScale.target=1,t.animalScale.impulse(5.5),_aHappy(t.animalWrap,this.scene,{duration:3.8,emotes:["note","heart","sparkle"],count:4}),t.coverScale.target=.62,t.coverOffX.target=.74,t.coverOffY.target=-.34,t.badge.visible=!0}_hideSlot(t){if(this.destroyed)return;t.revealed=!1,t.hideRemain=0,t.swapRemain=.48,_aFind(t.coverWrap)?.setOpen(!1),_aFind(t.coverWrap)?.setRustle(!0),t.animalWrap.position.z=.16,t.animalScale.target=.001,t.coverScale.target=1,t.coverOffX.target=0,t.coverOffY.target=0,t.badge.visible=!1}resize(t,e){this.w=t,this.h=e;const i=e>t,n=i?2:3,r=i?3:2,o=i?7.6:12.6,a=i?12.4:8.4;Ii(this.camera,t,e,o,a,i?.35:.25);const l=i?1.02:1.08,c=i?3.45:3.72,h=i?3.22:3.28,d=i?-.25:-.2;this.slots.forEach((u,f)=>{const p=f%n,x=Math.floor(f/n);u.x=(p-(n-1)/2)*c,u.y=((r-1)/2-x)*h+d,u.slotGroup.position.set(u.x,u.y,0),u.slotGroup.scale.setScalar(l)}),this.hitHalfW=1.62*l,this.hitHalfH=1.48*l}update(t){this.time+=t,this.bursts.update(t);for(const e of this.slots){if(e.revealed&&e.hideRemain>0){e.hideRemain-=t;if(e.hideRemain<=0)this._hideSlot(e)}else if(!e.revealed&&e.swapRemain>0){e.swapRemain-=t;if(e.swapRemain<=0){const u=Ec.filter(f=>f.id!==e.animal.id),p=u[Math.floor(Math.random()*u.length)];for(e.animal=p;e.animalWrap.children.length>0;){const f=e.animalWrap.children[0];e.animalWrap.remove(f),De(f)}e.animalWrap.add(Ir(p.id,.98)),e.animalWrap.visible=!1,e.badge.userData.updateText(`${p.sound} ${p.name}`)}}const i=Math.max(.001,e.animalScale.update(t)),n=Math.max(.1,e.coverScale.update(t)),r=e.coverOffX.update(t),o=e.coverOffY.update(t);if(e.animalWrap.scale.setScalar(i),e.revealed)e.animalWrap.position.y=.16+Math.abs(Math.sin(this.time*5.2+e.idx))*.16,e.animalWrap.rotation.y=Math.sin(this.time*3.4+e.idx)*.28,e.coverWrap.rotation.z=-.14;else{const a=Math.sin(this.time*2.2+e.wigglePhase);e.coverWrap.rotation.z=a>.72?Math.sin(this.time*20)*.1:0,e.coverWrap.rotation.y=Math.sin(this.time*1.4+e.wigglePhase)*.08}e.coverWrap.scale.setScalar(n),e.coverWrap.position.set(r,-.02+o,e.revealed?.45:.38)}}destroy(){this.destroyed=!0,this.hud.destroy(),this.domElement.removeEventListener("pointerdown",this._onDown),this.timers.forEach(t=>clearTimeout(t)),this.timers.clear()}}const Tc=[{id:"rainbow",iconKey:"rainbow",label:"彩虹",col:"#D97C84"},{id:"stars",iconKey:"star",label:"星星",col:"#DFB654"},{id:"flowers",iconKey:"flower",label:"花朵",col:"#7EB87F"},{id:"burst",iconKey:"firework",label:"煙火",col:"#8E7DC2",action:!0}],ti=[15899302,16103548,16441476,10279070,9425643,10664176,13215979,15904980,15500948,15912308,8837566,11197424];class H_{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new hi,this.camera=Di(28),Fi(this.scene,{skyColor:1779531,hemiSky:14213365,hemiGround:3162480,hemiIntensity:1.05,sunColor:16774612,sunIntensity:1.25,rimColor:10205416,rimIntensity:.6}),this.mode="rainbow",this.colorIdx=0,this.time=0,this.lastSoundAt=0,this.destroyed=!1,this.timers=[],this.pointers=new Map,this.bgStars=[],this.pool={bloom:[],star:[],flower:[],splash:[]},this.active=[],this.visW=14,this.visH=9,this.tmpVec=new O,this._buildScene(),this._mountHud(),this.resize(this.w,this.h),this._onDown=i=>this._handleDown(i),this._onMove=i=>this._handleMove(i),this._onUp=i=>this.pointers.delete(i.pointerId),this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0});const e=setTimeout(()=>{this.destroyed||this._spawnFirework(0,.75,!0)},180);this.timers.push(e)}_buildScene(){this.backdrop=li("#152245","#1F315D","#2A3F70",54,42,-5,{isNight:!0}),this.scene.add(this.backdrop);_aEnsure(),this.moon=_aMoon(1.35),this.scene.add(this.moon);const i=zn("star"),n=new Te(.42,.42),r=new Me({map:i,color:16509352,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1});for(let p=0;p<34;p++){const x=new D(n,r),m=(Math.random()-.5)*2,g=(Math.random()-.5)*2,v=.45+Math.random()*.85;x.position.set(m*7,g*5,-3.2),x.scale.setScalar(v),this.scene.add(x),this.bgStars.push({mesh:x,rx:m,ry:g,baseScale:v,phase:Math.random()*Math.PI*2})}const o=zn("bloom"),a=zn("flower"),l=zn("splash"),c=new Te(.92,.92),h=new Te(.84,.84),d=new Te(.98,.98),u=new Te(1.45,1.45),f=(p,x,m)=>{const _gf=m!=="splash"?_ggFw(m):null;if(_gf){this.scene.add(_gf.mesh);return{mesh:_gf.mesh,mat:_gf.mat,kind:m,vx:0,vy:0,gravity:0,drag:.95,vrz:0,life:0,maxLife:1,startScale:1,endScale:.25,baseAlpha:.9,sway:0}}const g=new Me({map:x,color:16777215,transparent:!0,opacity:.92,depthWrite:!1,toneMapped:!1,side:xe}),v=new D(p,g);return v.visible=!1,this.scene.add(v),{mesh:v,mat:g,kind:m,vx:0,vy:0,gravity:0,drag:.95,vrz:0,life:0,maxLife:1,startScale:1,endScale:.25,baseAlpha:.9,sway:0}};for(let p=0;p<110;p++)this.pool.bloom.push(f(c,o,"bloom"));for(let p=0;p<75;p++)this.pool.star.push(f(h,i,"star"));for(let p=0;p<40;p++)this.pool.flower.push(f(d,a,"flower"));for(let p=0;p<20;p++)this.pool.splash.push(f(u,l,"splash"))}_mountHud(){this.hudEl.innerHTML=`
      <div class="hud3d-bottom">
        <div class="magic-dock" id="magic-dock">
          ${Tc.map(e=>`
              <button class="magic-btn ${e.id===this.mode?"active":""}" data-mode="${e.id}" style="--btn-col:${e.col}" type="button">
                <span class="magic-ico">${Le(e.iconKey,26)}</span>
                <span class="magic-lbl">${e.label}</span>
              </button>
            `).join("")}
        </div>
      </div>
    `;const t=this.hudEl.querySelector("#magic-dock");t.addEventListener("pointerdown",e=>{e.stopPropagation();const i=e.target.closest(".magic-btn");if(!i)return;Z.unlock();const n=i.dataset.mode,r=Tc.find(o=>o.id===n);r&&(r.action?this._grandFireworks():(this.mode=n,t.querySelectorAll(".magic-btn").forEach(o=>o.classList.toggle("active",o.dataset.mode===n)),Z.playGiggle()))})}_acquire(t){const e=this.pool[t];if(e.length>0)return e.pop();const i=this.active.findIndex(n=>n.kind===t);return i!==-1?this.active.splice(i,1)[0]:null}_spawn(t,{x:e,y:i,z:n=0,colorHex:r,vx:o=0,vy:a=0,gravity:l=0,drag:c=.95,startScale:h=1,endScale:d=.25,baseAlpha:u=.9,maxLife:f=1.3,sway:p=0,spin:x=2.4}){const m=this._acquire(t);m&&(m.mat.color.setHex(r??ti[this.colorIdx%ti.length]),m.mat.opacity=u,m.mesh.position.set(e,i,n),m.mesh.rotation.set(0,0,Math.random()*Math.PI*2),m.mesh.scale.setScalar(h),m.mesh.visible=!0,m.vx=o,m.vy=a,m.gravity=l,m.drag=c,m.vrz=(Math.random()-.5)*x,m.life=0,m.maxLife=f,m.startScale=h,m.endScale=d,m.baseAlpha=u,m.sway=p,this.active.push(m))}_spawnFirework(t,e,i=!1){i||Z.playFirework();const n=this.colorIdx;this.colorIdx=(this.colorIdx+2)%ti.length,this._spawn("splash",{x:t,y:e,z:.25,colorHex:ti[n%ti.length],startScale:.6,endScale:2.35,baseAlpha:.92,maxLife:.72,spin:1.2});const r=18;for(let o=0;o<r;o++){const a=Math.PI*2*o/r+(Math.random()-.5)*.24,l=2.2+Math.random()*3.8,c=this.mode==="flowers"&&o%3===0?"flower":this.mode==="stars"||o%3===0?"star":"bloom";this._spawn(c,{x:t,y:e,z:(Math.random()-.5)*.4,colorHex:ti[(n+o)%ti.length],vx:Math.cos(a)*l,vy:Math.sin(a)*l,gravity:-3.2,drag:.95,startScale:c==="bloom"?.62+Math.random()*.42:.78+Math.random()*.45,endScale:c==="bloom"?1.1:.25,baseAlpha:c==="bloom"?.78:.95,maxLife:.95+Math.random()*.5,spin:c==="flower"?3.2:2.2})}}_grandFireworks(){Z.playCelebrate();for(let t=0;t<5;t++){const e=setTimeout(()=>{if(this.destroyed)return;const i=(Math.random()-.5)*this.visW*.62,n=(Math.random()-.25)*this.visH*.45;this._spawnFirework(i,n,!0)},t*160);this.timers.push(e)}}_handleDown(t){if(this.destroyed)return;Z.unlock();const e=Je(t.clientX,t.clientY,this.domElement,this.camera,0,this.tmpVec);this.pointers.set(t.pointerId,{x:e.x,y:e.y}),Math.hypot(e.x-this.moon.position.x,e.y-this.moon.position.y)<1.6?(this.moon.userData.rig?.setHappy(1.5,!0),this.moon.userData.rig?.poke(1.4),Z.playGiggle(),_aEmote(this.scene,this.moon.position.x,this.moon.position.y,.9,["sparkle","heart"],{count:4,scale:1.2})):void 0,this._spawnFirework(e.x,e.y)}_handleMove(t){const e=this.pointers.get(t.pointerId);if(!e||this.destroyed)return;const i=Je(t.clientX,t.clientY,this.domElement,this.camera,0,this.tmpVec),n=Math.hypot(i.x-e.x,i.y-e.y);if(n<.14)return;this.colorIdx=(this.colorIdx+1)%ti.length;const r=performance.now();if(r-this.lastSoundAt>95){this.lastSoundAt=r;const a=Math.max(0,Math.min(1,(i.x+this.visW/2)/Math.max(1,this.visW)));Z.playSparkleNote(a)}const o=Math.min(5,Math.max(1,Math.floor(n/.22)));for(let a=1;a<=o;a++){const l=a/o,c=e.x+(i.x-e.x)*l,h=e.y+(i.y-e.y)*l;this.mode==="rainbow"?(this._spawn("bloom",{x:c,y:h,z:.05,colorHex:ti[(this.colorIdx+a)%ti.length],startScale:.88,endScale:1.38,baseAlpha:.72,maxLife:1.9,spin:.8}),Math.random()<.3&&this._spawn("star",{x:c,y:h,z:.22,colorHex:16443036,vx:(Math.random()-.5)*1.4,vy:.6+Math.random()*1,gravity:-1.1,startScale:.65,endScale:.12,baseAlpha:.95,maxLife:1.05})):this.mode==="stars"?this._spawn("star",{x:c+(Math.random()-.5)*.25,y:h+(Math.random()-.5)*.25,z:.12,colorHex:ti[(this.colorIdx+a)%ti.length],vx:(Math.random()-.5)*1.3,vy:(Math.random()-.5)*1.1+.45,gravity:-.75,startScale:.82+Math.random()*.4,endScale:.15,baseAlpha:.96,maxLife:1.55}):(this._spawn("bloom",{x:c,y:h,z:.02,colorHex:10279070,startScale:.56,endScale:.82,baseAlpha:.6,maxLife:1.7,spin:.6}),a===o&&Math.random()<.75&&this._spawn("flower",{x:c,y:h,z:.25,colorHex:ti[(this.colorIdx+a)%ti.length],vx:(Math.random()-.5)*.55,vy:.55+Math.random()*.65,gravity:0,drag:.985,startScale:.9+Math.random()*.35,endScale:1.15,baseAlpha:.94,maxLife:2.25,sway:.45,spin:1.8}))}e.x=i.x,e.y=i.y}resize(t,e){this.w=t,this.h=e;const i=e>t,n=Ii(this.camera,t,e,i?7.4:13.6,i?12.6:8.6,0);this.visW=n.visibleW,this.visH=n.visibleH,this.moon.position.set(this.visW*.32,this.visH*.3,-2),this.moon.scale.setScalar(i?.85:1);for(const r of this.bgStars)r.mesh.position.set(r.rx*(this.visW*.52),r.ry*(this.visH*.5),-3.2)}update(t){this.time+=t,this.moon.rotation.z=Math.sin(this.time*.9)*.07;for(const e of this.bgStars){const i=.6+.45*Math.sin(this.time*2.4+e.phase);e.mesh.scale.setScalar(e.baseScale*i),e.mesh.rotation.z+=t*.25}for(let e=this.active.length-1;e>=0;e--){const i=this.active[e];i.life+=t;const n=i.life/i.maxLife;if(n>=1){i.mesh.visible=!1,this.active.splice(e,1),this.pool[i.kind].push(i);continue}const r=Math.pow(i.drag,t*60);i.vx*=r,i.vy=i.vy*r+i.gravity*t,i.mesh.position.x+=(i.vx+(i.sway?Math.sin(this.time*3.2+e)*i.sway:0))*t,i.mesh.position.y+=i.vy*t,i.mesh.rotation.z+=i.vrz*t;const o=1-Math.pow(1-n,2),a=i.startScale+(i.endScale-i.startScale)*o;i.mesh.scale.setScalar(Math.max(.01,a));const l=n<.55?i.baseAlpha:i.baseAlpha*Math.max(0,1-(n-.55)/.45);i.mat.opacity=l}}destroy(){this.destroyed=!0,this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp),this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.pointers.clear()}}const Ac=[{note:"Do",freq:523.25,body:16739194,hPct:1},{note:"Re",freq:587.33,body:16752719,hPct:.94},{note:"Mi",freq:659.25,body:16767053,hPct:.88},{note:"Fa",freq:698.46,body:7199102,hPct:.82},{note:"Sol",freq:783.99,body:6539519,hPct:.76},{note:"La",freq:880,body:8690943,hPct:.7},{note:"Si",freq:987.77,body:12487935,hPct:.65},{note:"Do",freq:1046.5,body:16749788,hPct:.6}],Cc=[{name:"小星星",iconKey:"star",voiceId:"song_star",col:"#DC8272",lip:"#B35D4F",tempo:360,seq:[0,0,4,4,5,5,4,-1,3,3,2,2,1,1,0,-1,4,4,3,3,2,2,1,-1,4,4,3,3,2,2,1,-1,0,0,4,4,5,5,4,-1,3,3,2,2,1,1,0]},{name:"小蜜蜂",iconKey:"bee",voiceId:"song_bee",col:"#6CA6C7",lip:"#4B82A3",tempo:330,seq:[4,2,2,-1,3,1,1,-1,0,1,2,3,4,4,4,-1,4,2,2,-1,3,1,1,-1,0,2,4,4,2]},{name:"兩隻老虎",iconKey:"tiger",voiceId:"song_tiger",col:"#A586C2",lip:"#7F629C",tempo:320,seq:[0,1,2,0,-1,0,1,2,0,-1,2,3,4,-1,2,3,4,-1,4,5,4,3,2,0,-1,4,5,4,3,2,0,-1,0,4,0,-1,0,4,0]}];class V_{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new hi,this.camera=Di(28),Fi(this.scene,{skyColor:16774624,hemiGround:15782568}),this.bursts=new pi(this.scene,80),this.barItems=[],this.floatingNotes=[],this.songTimers=[],this.activeSongIdx=-1,this.pointerLastBar=new Map,this.malletSwing=0,this.malletTarget=new O(0,0,1.2),this.time=0,this.destroyed=!1,this.tmpVec=new O,this.scene.add(li("#F8EFDC","#FCF7EB","#F3E3C8",48,38,-4.5)),this.xyloGroup=new ut,this.notesGroup=new ut,this.scene.add(this.xyloGroup,this.notesGroup),this._buildMallet(),this._mountHud(),this.resize(this.w,this.h),this._onDown=e=>this._handleDown(e),this._onMove=e=>this._handleMove(e),this._onUp=e=>this.pointerLastBar.delete(e.pointerId),this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0})}_buildMallet(){const _gm=_ggMallet();if(_gm){this.mallet=_gm}else{this.mallet=new ut;const t=new D(new qt(.065,.075,2.2,10),fi(14064476));t.position.y=-1.1,this.mallet.add(t);const e=new D(new _e(.28,14,12),be(16739194));this.mallet.add(e);const i=new D(new $i(.24,.04,8,16),be(16777215));i.rotation.x=Math.PI/2,this.mallet.add(i)}this.mallet.position.set(0,-1.2,1.35),this.mallet.rotation.z=-.35,this.mallet.visible=!1,this.scene.add(this.mallet)}_mountHud(){this.hudEl.innerHTML=`
      <div class="hud3d-top xylo-songs" id="xylo-songs">
        ${Cc.map((e,i)=>`
            <button class="clay-pill song-pill" data-song="${i}" style="--song-col:${e.col};--song-lip:${e.lip}" type="button">
              ${Le(e.iconKey,18)}<span>${e.name}</span>
            </button>
          `).join("")}
      </div>
    `,this.hudEl.querySelector("#xylo-songs").addEventListener("pointerdown",e=>{e.stopPropagation();const i=e.target.closest(".song-pill");i&&(Z.unlock(),this._toggleSong(Number(i.dataset.song)))})}_refreshSongButtons(){this.hudEl.querySelectorAll(".song-pill").forEach(t=>{t.classList.toggle("active",Number(t.dataset.song)===this.activeSongIdx)})}_rebuildXylophone(){for(;this.xyloGroup.children.length>0;){const o=this.xyloGroup.children[0];this.xyloGroup.remove(o),De(o)}this.barItems=[];const t=this.h>this.w,e=t?7.8:13.8,i=t?13.2:8.8;Ii(this.camera,this.w,this.h,e,i,t?.35:.25);const n=fi(13208402),r=Is(16108892);if(!t)[-1.35,1.35].forEach(d=>{const u=new D(It(10.9,.42,.36,.1),n);u.position.set(0,-.35+d,-.32),this.xyloGroup.add(u)}),Ac.forEach((d,u)=>{const f=5.4*d.hPct,p=-11.4/2+1.2675/2+u*(1.2675+.18),x=-.35,m=new ut;m.position.set(p,x,0);const _gb=_ggXyloBar(1.2675,f,d.body);const g=_gb?_gb.slab:new D(It(1.2675,f,.36,.14),be(d.body,{roughness:.26}));m.add(_gb?_gb.root:g);const v=new qt(.11,.12,.12,14);[f/2-.42,-f/2+.42].forEach(M=>{const E=new D(v,r);E.rotation.x=Math.PI/2,E.position.set(0,M,.18),m.add(E)});const T=Ns(d.note,{bg:"rgba(255,255,255,0.92)",border:"#FFFFFF",color:"#5C3A21",canvasW:140,canvasH:84,worldW:1.2675*.78,worldH:1.2675*.46,fontSize:44});T.position.set(0,-f*.12,.2),m.add(T),this.xyloGroup.add(m),this.barItems.push({def:d,idx:u,group:m,slab:g,x:p,y:x,hw:1.2675/2+.18*.5,hh:f/2+.15,spring:new Ie(1,340,14),glowTimer:0})});else{const l=1.0350000000000001,c=6.6,h=4.05;[-1.45,1.45].forEach(d=>{const u=new D(It(.38,9.1,.36,.1),n);u.position.set(d,h-9.4/2,-.32),this.xyloGroup.add(u)}),Ac.forEach((d,u)=>{const f=c*d.hPct,p=0,x=h-l/2-u*(l+.16),m=new ut;m.position.set(p,x,0);const _gb=_ggXyloBar(f,l,d.body);const g=_gb?_gb.slab:new D(It(f,l,.34,.14),be(d.body,{roughness:.26}));m.add(_gb?_gb.root:g);const v=new qt(.1,.11,.12,12);[-f/2+.42,f/2-.42].forEach(M=>{const E=new D(v,r);E.rotation.x=Math.PI/2,E.position.set(M,0,.17),m.add(E)});const T=Ns(d.note,{bg:"rgba(255,255,255,0.92)",border:"#FFFFFF",color:"#5C3A21",canvasW:140,canvasH:80,worldW:1.05,worldH:.6,fontSize:44});T.position.set(0,0,.19),m.add(T),this.xyloGroup.add(m),this.barItems.push({def:d,idx:u,group:m,slab:g,x:p,y:x,hw:f/2+.2,hh:l/2+.16*.5,spring:new Ie(1,340,14),glowTimer:0})})}}_hitTest(t,e){for(let i=0;i<this.barItems.length;i++){const n=this.barItems[i];if(Math.abs(t-n.x)<=n.hw&&Math.abs(e-n.y)<=n.hh)return i}return-1}_strikeBar(t,e,i){const n=this.barItems[t];if(!n)return;Z.playMarimba(n.def.freq,.36,.82),n.spring.set(.92),n.spring.impulse(6.8),n.glowTimer=.28;const r=e??n.x,o=i??n.y;this.mallet.visible=!0,this.malletTarget.set(r,o,.45),this.malletSwing=1;const a=E_(n.def.body,.72);a.position.set(r+(Math.random()-.5)*.35,o+.2,.65),this.notesGroup.add(a),this.floatingNotes.push({mesh:a,vx:(Math.random()-.5)*1.1,vy:2.3+Math.random()*.8,life:0,maxLife:.95}),this.bursts.burst(r,o,.55,{count:12,speed:3.4,upBoost:3.6,scale:.85}),_aEmote(this.scene,r,o+.55,.9,["note","sparkle"],{count:2,scale:.92})}_toggleSong(t){if(this.activeSongIdx===t){this._stopSong();return}this._stopSong();const e=Cc[t];if(!e)return;this.activeSongIdx=t,this._refreshSongButtons(),Z.playVoice(e.voiceId,{force:!0});const i=700;e.seq.forEach((n,r)=>{const o=setTimeout(()=>{this.destroyed||(n>=0&&this._strikeBar(n),r===e.seq.length-1&&(this.activeSongIdx=-1,this._refreshSongButtons()))},i+r*e.tempo);this.songTimers.push(o)})}_stopSong(){this.songTimers.forEach(t=>clearTimeout(t)),this.songTimers=[],this.activeSongIdx=-1,this._refreshSongButtons()}_handleDown(t){if(this.destroyed)return;Z.unlock();const e=Je(t.clientX,t.clientY,this.domElement,this.camera,.15,this.tmpVec),i=this._hitTest(e.x,e.y);i!==-1&&(this._stopSong(),this.pointerLastBar.set(t.pointerId,i),this._strikeBar(i,e.x,e.y))}_handleMove(t){if(!this.pointerLastBar.has(t.pointerId)||this.destroyed)return;const e=Je(t.clientX,t.clientY,this.domElement,this.camera,.15,this.tmpVec),i=this._hitTest(e.x,e.y);i!==-1&&this.pointerLastBar.get(t.pointerId)!==i&&(this.pointerLastBar.set(t.pointerId,i),this._strikeBar(i,e.x,e.y))}resize(t,e){this.w=t,this.h=e,this._rebuildXylophone()}update(t){this.time+=t,this.bursts.update(t);for(const e of this.barItems){const i=e.spring.update(t);e.group.scale.set(i,2-i,1),e.glowTimer>0?(e.glowTimer=Math.max(0,e.glowTimer-t),e.slab.material.emissive.setHex(e.def.body),e.slab.material.emissiveIntensity=e.glowTimer/.28*.45):e.slab.material.emissiveIntensity=0}if(this.mallet.visible&&(this.mallet.position.lerp(this.malletTarget,Math.min(1,t*22)),this.malletSwing>0)){this.malletSwing=Math.max(0,this.malletSwing-t*4.5);const e=Math.sin(this.malletSwing*Math.PI);this.mallet.position.z=.45+e*.65,this.mallet.rotation.x=-e*.45}for(let e=this.floatingNotes.length-1;e>=0;e--){const i=this.floatingNotes[e];i.life+=t;const n=i.life/i.maxLife;if(n>=1){this.notesGroup.remove(i.mesh),De(i.mesh),this.floatingNotes.splice(e,1);continue}i.mesh.position.x+=(i.vx+Math.sin(this.time*6+e)*.35)*t,i.mesh.position.y+=i.vy*t,i.mesh.rotation.y+=t*2.5;const r=n<.2?n/.2:1-(n-.2)/.8;i.mesh.scale.setScalar(Math.max(.01,r*.72))}}destroy(){this.destroyed=!0,this._stopSong(),this.pointerLastBar.clear(),this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp)}}const W_=[{id:"strawberry",voiceId:"food_strawberry",name:"草莓"},{id:"apple",voiceId:"food_apple",name:"蘋果"},{id:"banana",voiceId:"food_banana",name:"香蕉"},{id:"watermelon",voiceId:"food_watermelon",name:"西瓜"},{id:"cupcake",voiceId:"food_cupcake",name:"小蛋糕"},{id:"cookie",voiceId:"food_cookie",name:"小餅乾"}];class X_{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new hi,this.camera=Di(28),Fi(this.scene,{skyColor:16773596,hemiGround:16240544}),this.hud=Tn(this.hudEl,"🐻 ❤️ 0"),this.bursts=new pi(this.scene,90),this.fedCount=0,this.time=0,this.bearMood="idle",this.bearBusy=!1,this.bearDanceTime=0,this.bearSpringX=new Ie(1,240,12),this.bearSpringY=new Ie(1,240,12),this.foodItems=[],this.activeDrag=null,this.flyingFoods=[],this.timers=[],this.destroyed=!1,this.tmpVec=new O,this._buildScene(),this.resize(this.w,this.h),this._onDown=e=>this._handleDown(e),this._onMove=e=>this._handleMove(e),this._onUp=e=>this._handleUp(e),this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0}),window.addEventListener("touchend",this._onUp,{passive:!0}),window.addEventListener("touchcancel",this._onUp,{passive:!0})}_buildScene(){this.scene.add(li("#F7EBD8","#FCF7EE","#F0DEC4",48,38,-4.5)),this.shelfGroup=new ut;const t=new D(It(16,.28,.6,.08),fi(15119486));this.shelfGroup.add(t);const _hj=_ggHoney(1.02);if(_hj){_hj.position.set(-4.2,.14,0);this.shelfGroup.add(_hj)}else{const e=new D(new qt(.32,.38,.62,14),_t(16765530));e.position.set(-4.2,.42,0),this.shelfGroup.add(e);const i=new D(new qt(.34,.34,.14,14),_t(16743065));i.position.set(-4.2,.78,0),this.shelfGroup.add(i)}const n=new D(new qt(.28,.26,.52,14),_t(8968447));n.position.set(4.1,.38,0),this.shelfGroup.add(n),this.shelfGroup.position.set(0,4.4,-2.2),this.scene.add(this.shelfGroup),this.bearGroup=new ut,this.bearModel=Ir("bear",1.95),this.bearRig=this.bearModel.userData.rig||{},this.bearGroup.add(this.bearModel);const r=En(1.55,.38,.2);r.position.set(0,-1.9,-.35),this.bearGroup.add(r),this.scene.add(this.bearGroup),this.trayBgGroup=new ut,this.scene.add(this.trayBgGroup),this.trayItemsGroup=new ut,this.scene.add(this.trayItemsGroup),this.flyGroup=new ut,this.scene.add(this.flyGroup),W_.forEach((o,a)=>{const l=new ut,c=new D(It(1.78,1.72,.2,.28),_t(16776696));c.position.z=-.14,l.add(c);const h=new D(It(1.9,1.84,.16,.3),_t(15913905));h.position.z=-.22,l.add(h);const d=_a(o.id,.8);d.position.z=.22,l.add(d),this.trayItemsGroup.add(l),this.foodItems.push({food:o,idx:a,tile:l,model:d,x:0,y:0,spring:new Ie(1,300,15)})})}_setBearMood(t){if(this.bearMood=t,this.bearRig.setMood){this.bearRig.setMood(t);return}const{normalEyes:e,happyEyes:i,smile:n,mouthOpen:r}=this.bearRig;e&&(e.visible=t!=="happy"),i&&(i.visible=t==="happy"),r&&(r.visible=t==="open"),n&&(n.visible=t!=="open")}_getMouthPos(){return{x:this.bearGroup.position.x,y:this.bearGroup.position.y+.34*this.bearBaseScale,radius:1.65*this.bearBaseScale}}_handleDown(t){if(this.destroyed)return;Z.unlock();const e=Je(t.clientX,t.clientY,this.domElement,this.camera,.25,this.tmpVec);for(const i of this.foodItems)if(Math.hypot(e.x-i.x,e.y-i.y)<this.tileHitR){this._startFood(i,t.pointerId,e.x,e.y);return}if(Math.hypot(e.x-this.bearGroup.position.x,e.y-this.bearGroup.position.y)<2.2*this.bearBaseScale){if(this.bearBusy)return;this._setBearMood("happy"),this.bearSpringX.impulse(5.5),this.bearSpringY.impulse(-4.5),Z.playGiggle(),Z.playVoice("bear_giggle",{force:!0}),this.hud.showToast("嘻嘻！好癢喔！"),this.bearModel.userData.rig?.setHappy(1.3,!0),this.bearModel.userData.rig?.poke(1.3),_aEmote(this.scene,e.x,e.y+1.1,1.1,["heart","sparkle"],{count:3,scale:1.1,spread:.75}),this.bursts.burst(e.x,e.y,.8,{count:16,speed:4,upBoost:4,scale:.9});const i=setTimeout(()=>{!this.destroyed&&!this.bearBusy&&!this.activeDrag&&this._setBearMood("idle")},750);this.timers.push(i)}}_startFood(t,e,i,n){this.activeDrag&&this._launchIntoMouth(this.activeDrag),t.spring.impulse(5),t.model.visible=!1;const r=_a(t.food.id,.96*this.tileBaseScale);r.position.set(i,n,1.15),this.flyGroup.add(r),this._setBearMood("open"),this.bearModel.userData.rig?.setManualLook(r.position),_aExcite(r,this.scene,{duration:.6,count:0}),this.bearSpringY.impulse(3.5),Z.playBoing(1.18),this.activeDrag={pointerId:e,item:t,mesh:r,baseScale:.96*this.tileBaseScale,launched:!1}}_handleMove(t){const e=this.activeDrag;if(!e||t.pointerId!==e.pointerId)return;const i=Je(t.clientX,t.clientY,this.domElement,this.camera,1.15,this.tmpVec);e.mesh.position.set(i.x,i.y,1.15),this.bearModel.userData.rig?.setManualLook(e.mesh.position);const n=this._getMouthPos();Math.hypot(i.x-n.x,i.y-n.y)<n.radius&&this._launchIntoMouth(e)}_handleUp(t){const e=this.activeDrag;e&&(t.pointerId!==void 0&&e.pointerId!==void 0&&t.pointerId!==e.pointerId||this._launchIntoMouth(e))}_launchIntoMouth(t){if(!t||t.launched)return;t.launched=!0,this.activeDrag===t&&(this.activeDrag=null),this.bearModel.userData.rig?.setManualLook(null);const e=this._getMouthPos();this.flyingFoods.push({item:t.item,mesh:t.mesh,sx:t.mesh.position.x,sy:t.mesh.position.y,tx:e.x,ty:e.y,baseScale:t.baseScale,t:0,dur:.32})}_eatFood(t,e,i){this.bearBusy=!0,this.fedCount++,this.hud.setPill(`🐻 ❤️ ${this.fedCount}`,this.fedCount%5===0),this._setBearMood("happy"),this.bearSpringX.impulse(6.5),this.bearSpringY.impulse(-5.2),this.bearModel.userData.rig?.setChomp(.85),this.bearModel.userData.rig?.setHappy(1.8,!0),_aEmote(this.scene,e,i+1.45,1.15,["heart","sparkle"],{count:4,scale:1.15,spread:.95}),Z.playChomp(),this.hud.showToast(`啊嗚！${t.name}！`);const n=this.fedCount%5===0;n||Z.playVoice(t.voiceId,{force:!0}),this.bursts.burst(e,i,.9,{count:22,speed:4.5,upBoost:4.2,scale:1});const r=setTimeout(()=>{this.destroyed||(this.bearSpringX.impulse(-4.5),this.bearSpringY.impulse(4.8))},220),o=setTimeout(()=>{if(!this.destroyed)if(n){this.bearDanceTime=1.35,Z.playCelebrate(),Z.playVoice("bear_party",{force:!0}),this.hud.showToast("🎉 吃飽好開心！",1600),this.bursts.burst(0,1.5,1,{count:28,speed:5,upBoost:5,scale:1.1});const a=setTimeout(()=>{this.destroyed||(this.bearBusy=!1,!this.activeDrag&&this.flyingFoods.length===0&&this._setBearMood("idle"))},1350);this.timers.push(a)}else this.bearBusy=!1,!this.activeDrag&&this.flyingFoods.length===0&&this._setBearMood("idle")},780);this.timers.push(r,o)}resize(t,e){this.w=t,this.h=e;const i=e>t,n=i?7.8:13.8,r=i?13:8.8;for(Ii(this.camera,t,e,n,r,i?.2:.1),this.bearBaseScale=i?1.06:1.08,this.bearGroup.position.set(0,i?1.95:1.35,0),this.bearGroup.scale.setScalar(this.bearBaseScale),this.shelfGroup&&(this.shelfGroup.position.y=i?5.15:4.25);this.trayBgGroup.children.length>0;){const m=this.trayBgGroup.children[0];this.trayBgGroup.remove(m),De(m)}const o=i?3:6,a=i?2:1,l=i?1.02:.94;this.tileBaseScale=l;const c=i?2.18:1.98,h=2.05,d=i?-2.9:-2.35,u=o*c+.65,f=a*h+.45,p=new D(It(u+.3,f+.3,.28,.3),fi(13933411));p.position.set(0,d,-.42),this.trayBgGroup.add(p);const x=new D(It(u,f,.22,.26),_t(16775146));x.position.set(0,d,-.32),this.trayBgGroup.add(x),this.foodItems.forEach((m,g)=>{const v=g%o,T=Math.floor(g/o);m.x=(v-(o-1)/2)*c,m.y=d+((a-1)/2-T)*h,m.tile.position.set(m.x,m.y,0),m.tile.scale.setScalar(l)}),this.tileHitR=1.05*l}update(t){this.time+=t,this.bursts.update(t);const e=this.bearSpringX.update(t),i=this.bearSpringY.update(t),n=Math.sin(this.time*2.4)*.022;if(this.bearDanceTime>0?(this.bearDanceTime-=t,this.bearModel.rotation.z=Math.sin(this.time*16)*.16,this.bearModel.position.y=Math.abs(Math.sin(this.time*10))*.32):(this.bearModel.rotation.z*=.85,this.bearModel.position.y*=.85),this.bearRig.leftArm&&this.bearRig.rightArm){const r=this.bearMood==="happy"?Math.sin(this.time*14)*.4:Math.sin(this.time*2.2)*.08;this.bearRig.leftArm.rotation.z=.45+r,this.bearRig.rightArm.rotation.z=-.45-r}this.bearGroup.scale.set(this.bearBaseScale*(e+n),this.bearBaseScale*(i-n),this.bearBaseScale);for(const r of this.foodItems){const o=r.spring.update(t)*this.tileBaseScale;r.tile.scale.setScalar(Math.max(.01,o)),r.model.rotation.y=Math.sin(this.time*1.8+r.idx)*.18}for(let r=this.flyingFoods.length-1;r>=0;r--){const o=this.flyingFoods[r];if(o.t+=t/o.dur,o.t>=1){this.flyGroup.remove(o.mesh),De(o.mesh),o.item.model.visible=!0,this.flyingFoods.splice(r,1),this._eatFood(o.item.food,o.tx,o.ty);continue}const a=1-Math.pow(1-o.t,3),l=Math.sin(o.t*Math.PI)*1.25;o.mesh.position.x=o.sx+(o.tx-o.sx)*a,o.mesh.position.y=o.sy+(o.ty-o.sy)*a+l,o.mesh.rotation.z+=t*6,o.mesh.scale.setScalar(Math.max(.01,o.baseScale*(1-o.t*.45)))}}destroy(){this.destroyed=!0,this.hud.destroy(),this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp),window.removeEventListener("touchend",this._onUp),window.removeEventListener("touchcancel",this._onUp),this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.activeDrag=null,this.flyingFoods=[]}}function _HubCtor(r){return _aEnsure(),_aHub(r,{audio:Z,onOpenGame:r.options?.onOpenGame,onZoneChange:r.options?.onZoneChange,initialZone:r.options?.zone||"2yo",ContactShadowMat:Br,ParticleBurst:pi,Raycaster:Nr})}const Y_={hub:{Ctor:_HubCtor,bgHex:5683445,bgCss:"#56B8F5"},shapes:{Ctor:I_,bgHex:10668790,bgCss:"#A2CBF6"},sizes:{Ctor:F_,bgHex:16511460,bgCss:"#FBF1E4"},colors:{Ctor:U_,bgHex:15135479,bgCss:"#E6F2F7"},shadows:{Ctor:B_,bgHex:16052216,bgCss:"#F4EFF8"},bubbles:{Ctor:k_,bgHex:15004665,bgCss:"#E4F3F9"},peekaboo:{Ctor:G_,bgHex:15267061,bgCss:"#E8F4F5"},fireworks:{Ctor:H_,bgHex:1779531,bgCss:"#1B274B"},xylophone:{Ctor:V_,bgHex:16446435,bgCss:"#FAF3E3"},feedbear:{Ctor:X_,bgHex:16446180,bgCss:"#FAF2E4"},blocks:{Ctor:f_,bgHex:15135480,bgCss:"#E6F2F8"},memory:{Ctor:m_,bgHex:16249318,bgCss:"#F7F1E6"},driver:{Ctor:g_,bgHex:14938870,bgCss:"#E3F2F6"},runner:{Ctor:L_,bgHex:15004665,bgCss:"#E4F3F9"}};function q_(){return navigator.maxTouchPoints>0&&Math.min(window.innerWidth||1024,window.innerHeight||768)<1024||/Android|iPhone|iPad|iPod/i.test(navigator.userAgent||"")}class K_{constructor(t,e,i={},n=null){this.mountEl=t,this.hudEl=e,this.sharedImages=i,n_(i),this.onFatalContextLoss=n,this.renderer=null,this.activeScene=null,this.activeKey=null,this.activeOptions={},this.rafId=null,this.deferredResizeRaf=null,this.contextRecoveryTimer=null,this.contextLost=!1,this.paused=!1,this.lastTime=0,this._onResize=()=>this._handleResize(),this._onGazePtr=r=>{if(!this.renderer)return;const o=this.renderer.domElement.getBoundingClientRect();o.width>0&&o.height>0&&_aPtr((r.clientX-o.left)/o.width*2-1,-((r.clientY-o.top)/o.height)*2+1)},this._onContextLost=r=>{r.preventDefault(),this.contextLost=!0,this._stopLoop(),clearTimeout(this.contextRecoveryTimer),this.contextRecoveryTimer=setTimeout(()=>{if(!(!this.contextLost||!this.activeKey))try{this._rebuildRendererAndRemount()}catch{this.onFatalContextLoss&&this.onFatalContextLoss(this.activeKey)}},950)},this._onContextRestored=()=>{if(clearTimeout(this.contextRecoveryTimer),this.contextLost=!1,this.activeKey)try{this.mount(this.activeKey,this.activeOptions)}catch{this.onFatalContextLoss&&this.onFatalContextLoss(this.activeKey)}}}_getTargetPixelRatio(){const t=Math.min(window.innerWidth||1024,window.innerHeight||768)<560;return Math.min(window.devicePixelRatio||1,t?1.5:2)}_disposeRendererCompletely(){if(!this.renderer)return;const t=this.renderer.domElement;t&&(t.removeEventListener("webglcontextlost",this._onContextLost),t.removeEventListener("webglcontextrestored",this._onContextRestored),t.removeEventListener("pointermove",this._onGazePtr),t.removeEventListener("pointerdown",this._onGazePtr));try{this.renderer.renderLists.dispose(),this.renderer.dispose()}catch{}Zg(),c_(),_glbDispose(),this.renderer=null,this.mountEl.innerHTML=""}_rebuildRendererAndRemount(){const t=this.activeKey,e=this.activeOptions;this.unmountSceneOnly(),this._disposeRendererCompletely(),this.contextLost=!1,t&&this.mount(t,e)}_ensureRenderer(t,e){if(this.renderer){const r=this.renderer.getContext();if(r&&!r.isContextLost()){this.renderer.setPixelRatio(this._getTargetPixelRatio()),this.renderer.setSize(t,e,!1);return}this._disposeRendererCompletely()}const i=q_();this.renderer=new qg({antialias:!i,powerPreference:"default",alpha:!1,stencil:!1,precision:i?"mediump":"highp"}),this.renderer.setPixelRatio(this._getTargetPixelRatio()),this.renderer.setSize(t,e,!1),this.renderer.shadowMap.enabled=!1,this.renderer.toneMapping=Ma,this.renderer.toneMappingExposure=1.08,this.renderer.outputColorSpace=Oe,this.renderer.setClearColor(12118271,1);const n=this.renderer.domElement;n.style.display="block",n.style.width="100%",n.style.height="100%",n.style.touchAction="none",n.addEventListener("webglcontextlost",this._onContextLost,!1),n.addEventListener("webglcontextrestored",this._onContextRestored,!1),n.addEventListener("pointermove",this._onGazePtr,{passive:!0}),n.addEventListener("pointerdown",this._onGazePtr,{passive:!0}),this.mountEl.innerHTML="",this.mountEl.appendChild(n)}_stopLoop(){this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.deferredResizeRaf&&(cancelAnimationFrame(this.deferredResizeRaf),this.deferredResizeRaf=null)}async preloadForKey(t){_aEnsure();try{await _glbPreload(t,2800)}catch{}}mount(t,e={}){this.unmountSceneOnly(),this.activeKey=t,this.activeOptions=e,this.paused=!1;const i=this.mountEl.clientWidth||window.innerWidth||393,n=this.mountEl.clientHeight||window.innerHeight||852;this._ensureRenderer(i,n),this.renderer.renderLists.dispose(),this.hudEl.innerHTML="";const r={renderer:this.renderer,domElement:this.renderer.domElement,hudEl:this.hudEl,width:i,height:n,sharedImages:this.sharedImages,options:e},o={feedbear:["bear","bear_open","bear_happy","strawberry","apple","banana","watermelon","cupcake","cookie"],peekaboo:["barn","bush","cloud","gift","tree","mushroom","cat","dog","frog","bear","duck","bunny"],sizes:["bear","strawberry","duck","bunny","cat","apple"],shadows:["cat","dog","frog","duck","bunny","bear","strawberry","banana","watermelon","cupcake"],colors:["apple","strawberry","duck","banana","sun","frog","tree","bunny","cupcake","cat","dog"]};o[t]&&Nh(o[t]);const a=Y_[t];a&&(this.mountEl.style.background=a.bgCss,this.renderer.setClearColor(a.bgHex,1),this.activeScene=new a.Ctor(r)),this.activeScene&&!this.contextLost&&(this.activeScene.update(.016),_aTickShd(.016),_aTickRig(.016,this.activeScene.camera),this.renderer.render(this.activeScene.scene,this.activeScene.camera)),window.addEventListener("resize",this._onResize),this.deferredResizeRaf=requestAnimationFrame(()=>{this.deferredResizeRaf=null,this._handleResize()}),this.lastTime=performance.now(),this.rafId=requestAnimationFrame(l=>this._loop(l))}_handleResize(){if(!this.renderer||!this.activeScene||this.contextLost)return;const t=this.mountEl.clientWidth||window.innerWidth,e=this.mountEl.clientHeight||window.innerHeight;t<10||e<10||(this.renderer.setPixelRatio(this._getTargetPixelRatio()),this.renderer.setSize(t,e,!1),this.activeScene.resize&&this.activeScene.resize(t,e),this.renderer.render(this.activeScene.scene,this.activeScene.camera))}_loop(t){if(this.paused||this.contextLost||!this.activeScene||!this.renderer){this.rafId=null;return}this.rafId=requestAnimationFrame(i=>this._loop(i));const e=Math.max(0,Math.min((t-this.lastTime)/1e3,.05));this.lastTime=t,this.activeScene.update(e),_aTickShd(e),_aTickRig(e,this.activeScene.camera),this.renderer.render(this.activeScene.scene,this.activeScene.camera)}pause(){this.paused=!0,this._stopLoop()}resume(){if(!(!this.activeKey||!this.activeScene)){if(this.paused=!1,this.contextLost||this.renderer?.getContext()?.isContextLost()){try{this._rebuildRendererAndRemount()}catch{this.onFatalContextLoss&&this.onFatalContextLoss(this.activeKey)}return}this.rafId||(this.lastTime=performance.now(),this.rafId=requestAnimationFrame(t=>this._loop(t)))}}unmountSceneOnly(){clearTimeout(this.contextRecoveryTimer),this._stopLoop(),window.removeEventListener("resize",this._onResize),_aClrRig(),_aClrShd(),this.activeScene&&(this.activeScene.destroy&&this.activeScene.destroy(),this.activeScene.scene&&(De(this.activeScene.scene),this.activeScene.scene.clear()),this.activeScene=null),this.renderer&&!this.contextLost&&this.renderer.renderLists.dispose(),this.hudEl.innerHTML=""}unmount(){if(this.activeKey=null,this.activeOptions={},this.unmountSceneOnly(),this.renderer&&!this.contextLost)try{this.renderer.clear()}catch{}}}export{K_ as ThreeHost};
