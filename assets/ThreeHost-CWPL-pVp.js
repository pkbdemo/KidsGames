import{t as rt,v as De}from"./index-hSTSbN0i.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jo="187",dh=0,Ga=1,uh=2,Qs=1,fh=2,is=3,pi=0,tn=1,Pe=2,Ui=0,os=1,Ha=2,ka=3,Va=4,ph=5,Fi=100,mh=101,gh=102,_h=103,xh=104,vh=200,Mh=201,Sh=202,yh=203,il=204,sl=205,wh=206,bh=207,Eh=208,Th=209,Ah=210,Rh=211,Ch=212,Ph=213,Lh=214,so=0,ro=1,oo=2,ds=3,ao=4,co=5,lo=6,ho=7,rl=0,Dh=1,Ih=2,Gn=0,ol=1,al=2,cl=3,Qo=4,ll=5,hl=6,dl=7,ul=300,Bi=301,us=302,br=303,Er=304,uo=1e3,Bn=1001,fo=1002,ze=1003,Nh=1004,As=1005,Te=1006,Tr=1007,ti=1008,sn=1009,fl=1010,pl=1011,fs=1012,jo=1013,En=1014,yn=1015,Tn=1016,ta=1017,ea=1018,zi=1020,ml=35902,gl=35899,_l=1021,xl=1022,wn=1023,ni=1026,ei=1027,vl=1028,na=1029,mi=1030,ia=1031,sa=1033,js=33776,tr=33777,er=33778,nr=33779,po=35840,mo=35841,go=35842,_o=35843,xo=36196,vo=37492,Mo=37496,So=37488,yo=37489,rr=37490,wo=37491,bo=37808,Eo=37809,To=37810,Ao=37811,Ro=37812,Co=37813,Po=37814,Lo=37815,Do=37816,Io=37817,No=37818,Fo=37819,Uo=37820,Oo=37821,Bo=36492,zo=36494,Go=36495,Ho=36283,ko=36284,or=36285,Vo=36286,Fh=3200,Wo=0,Uh=1,jn="",qe="srgb",ar="srgb-linear",cr="linear",ge="srgb",Ar=7680,Oh=519,Bh=512,zh=513,Gh=514,Ml=515,Hh=516,kh=517,Sl=518,yl=519,Vh=35044,Wa="300 es",fn=2e3,ps=2001;function Wh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function lr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Xh(){const s=lr("canvas");return s.style.display="block",s}const Xa={};function Ya(...s){const t="THREE."+s.shift();console.log(t,...s)}function wl(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function kt(...s){s=wl(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function de(...s){s=wl(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ir(...s){const t=s.join(" ");t in Xa||(Xa[t]=!0,kt(...s))}function Yh(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const qh={[so]:so,[oo]:lo,[ao]:ao,[ds]:co,[ro]:ro,[lo]:oo,[ho]:ho,[co]:ds};class Mi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let qa=1234567;const as=Math.PI/180,ms=180/Math.PI;function Si(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[s&255]+Xe[s>>8&255]+Xe[s>>16&255]+Xe[s>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function jt(s,t,e){return Math.max(t,Math.min(e,s))}function ra(s,t){return(s%t+t)%t}function Zh(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function $h(s,t,e){return s!==t?(e-s)/(t-s):0}function cs(s,t,e){return(1-e)*s+e*t}function Kh(s,t,e,n){return cs(s,t,1-Math.exp(-e*n))}function Jh(s,t=1){return t-Math.abs(ra(s,t*2)-t)}function Qh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function jh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function td(s,t){return s+Math.floor(Math.random()*(t-s+1))}function ed(s,t){return s+Math.random()*(t-s)}function nd(s){return s*(.5-Math.random())}function id(s){s!==void 0&&(qa=s);let t=qa+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sd(s){return s*as}function rd(s){return s*ms}function od(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function ad(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function bl(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function cd(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*d,c*u,a*l);break;case"YZY":s.set(c*u,a*h,c*d,a*l);break;case"ZXZ":s.set(c*d,c*u,a*h,a*l);break;case"XZX":s.set(a*h,c*p,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*p,a*l);break;case"ZYZ":s.set(c*p,c*f,a*h,a*l);break;default:kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function oa(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function El(s,t){if(t.constructor===Float32Array)return s;const e=oa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Tl(s,t){if(t.constructor===Float32Array)return s;const e=oa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const aa={DEG2RAD:as,RAD2DEG:ms,generateUUID:Si,clamp:jt,euclideanModulo:ra,mapLinear:Zh,inverseLerp:$h,lerp:cs,damp:Kh,pingpong:Jh,smoothstep:Qh,smootherstep:jh,randInt:td,randFloat:ed,randFloatSpread:nd,seededRandom:id,degToRad:sd,radToDeg:rd,isPowerOfTwo:od,ceilPowerOfTwo:ad,floorPowerOfTwo:bl,setQuaternionFromProperEuler:cd,normalize:Tl,denormalize:El},Ea=class Ea{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ea.prototype.isVector2=!0;let ot=Ea;class Xi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],u=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||c!==u||l!==f||h!==p){let m=c*u+l*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){const v=Math.acos(m),b=Math.sin(v);g=Math.sin(g*v)/b,a=Math.sin(a*v)/b,c=c*g+u*a,l=l*g+f*a,h=h*g+p*a,d=d*g+x*a}else{c=c*g+u*a,l=l*g+f*a,h=h*g+p*a,d=d*g+x*a;const v=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=v,l*=v,h*=v,d*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+c*f-l*u,t[e+1]=c*p+h*u+l*d-a*f,t[e+2]=l*p+h*f+a*u-c*d,t[e+3]=h*p-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(r/2),u=c(n/2),f=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"YZX":this._x=u*h*d+l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d-u*f*p;break;case"XZY":this._x=u*h*d-l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d+u*f*p;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){const l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ta=class Ta{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Za.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Za.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=i+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rr.copy(this).projectOnVector(t),this.sub(Rr)}reflect(t){return this.sub(Rr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ta.prototype.isVector3=!0;let N=Ta;const Rr=new N,Za=new Xi,Aa=class Aa{constructor(t,e,n,i,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],v=i[1],b=i[4],M=i[7],T=i[2],E=i[5],_=i[8];return r[0]=o*x+a*v+c*T,r[3]=o*m+a*b+c*E,r[6]=o*g+a*M+c*_,r[1]=l*x+h*v+d*T,r[4]=l*m+h*b+d*E,r[7]=l*g+h*M+d*_,r[2]=u*x+f*v+p*T,r[5]=u*m+f*b+p*E,r[8]=u*g+f*M+p*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,p=e*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=d*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=u*x,t[4]=(h*e-i*c)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return ir("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cr.makeScale(t,e)),this}rotate(t){return ir("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cr.makeRotation(-t)),this}translate(t,e){return ir("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Aa.prototype.isMatrix3=!0;let Yt=Aa;const Cr=new Yt,$a=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ka=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ld(){const s={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(i.r=Hn(i.r),i.g=Hn(i.g),i.b=Hn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(i.r=Oi(i.r),i.g=Oi(i.g),i.b=Oi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===jn?cr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ar]:{primaries:t,whitePoint:n,transfer:cr,toXYZ:$a,fromXYZ:Ka,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:$a,fromXYZ:Ka,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),s}const le=ld();function Hn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Oi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let wi;class hd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{wi===void 0&&(wi=lr("canvas")),wi.width=t.width,wi.height=t.height;const i=wi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=wi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=lr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Hn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hn(e[n]/255)*255):e[n]=Hn(e[n]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let dd=0;class ca{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Si(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Pr(i[o].image)):r.push(Pr(i[o]))}else r=Pr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Pr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?hd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}let ud=0;const Lr=new N;class Ze extends Mi{constructor(t=Ze.DEFAULT_IMAGE,e=Ze.DEFAULT_MAPPING,n=Bn,i=Bn,r=Te,o=ti,a=wn,c=sn,l=Ze.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Si(),this.name="",this.source=new ca(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lr).x}get height(){return this.source.getSize(Lr).y}get depth(){return this.source.getSize(Lr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ul)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case uo:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case fo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case uo:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case fo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=ul;Ze.DEFAULT_ANISOTROPY=1;const Ra=class Ra{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(l+1)/2,M=(f+1)/2,T=(g+1)/2,E=(h+u)/4,_=(d+x)/4,w=(p+m)/4;return b>M&&b>T?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=E/n,r=_/n):M>T?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=E/i,r=w/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=_/r,i=w/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ra.prototype.isVector4=!0;let we=Ra;class fd extends Mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Te,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Ze({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Te,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new ca(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends fd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Al extends Ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ze,this.minFilter=ze,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class pd extends Ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ze,this.minFilter=ze,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const mr=class mr{constructor(t,e,n,i,r,o,a,c,l,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,d,u,f,p,x,m)}set(t,e,n,i,r,o,a,c,l,h,d,u,f,p,x,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mr().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/bi.setFromMatrixColumn(t,0).length(),r=1/bi.setFromMatrixColumn(t,1).length(),o=1/bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,f=o*d,p=a*h,x=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+p*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=p+f*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,p=l*h,x=l*d;e[0]=u+x*a,e[4]=p*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,p=l*h,x=l*d;e[0]=u-x*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,f=o*d,p=a*h,x=a*d;e[0]=c*h,e[4]=p*l-f,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,f=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){const u=o*c,f=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(md,t,gd)}lookAt(t,e,n){const i=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),Zn.crossVectors(n,en),Zn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Zn.crossVectors(n,en)),Zn.normalize(),Rs.crossVectors(en,Zn),i[0]=Zn.x,i[4]=Rs.x,i[8]=en.x,i[1]=Zn.y,i[5]=Rs.y,i[9]=en.y,i[2]=Zn.z,i[6]=Rs.z,i[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],b=n[7],M=n[11],T=n[15],E=i[0],_=i[4],w=i[8],D=i[12],C=i[1],L=i[5],O=i[9],V=i[13],P=i[2],G=i[6],Y=i[10],k=i[14],it=i[3],X=i[7],Q=i[11],et=i[15];return r[0]=o*E+a*C+c*P+l*it,r[4]=o*_+a*L+c*G+l*X,r[8]=o*w+a*O+c*Y+l*Q,r[12]=o*D+a*V+c*k+l*et,r[1]=h*E+d*C+u*P+f*it,r[5]=h*_+d*L+u*G+f*X,r[9]=h*w+d*O+u*Y+f*Q,r[13]=h*D+d*V+u*k+f*et,r[2]=p*E+x*C+m*P+g*it,r[6]=p*_+x*L+m*G+g*X,r[10]=p*w+x*O+m*Y+g*Q,r[14]=p*D+x*V+m*k+g*et,r[3]=v*E+b*C+M*P+T*it,r[7]=v*_+b*L+M*G+T*X,r[11]=v*w+b*O+M*Y+T*Q,r[15]=v*D+b*V+M*k+T*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=c*f-l*u,b=a*f-l*d,M=a*u-c*d,T=o*f-l*h,E=o*u-c*h,_=o*d-a*h;return e*(x*v-m*b+g*M)-n*(p*v-m*T+g*E)+i*(p*b-x*T+g*_)-r*(p*M-x*E+m*_)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+i*(r*l-o*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*a-n*o,b=e*c-i*o,M=e*l-r*o,T=n*c-i*a,E=n*l-r*a,_=i*l-r*c,w=h*x-d*p,D=h*m-u*p,C=h*g-f*p,L=d*m-u*x,O=d*g-f*x,V=u*g-f*m,P=v*V-b*O+M*L+T*C-E*D+_*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/P;return t[0]=(a*V-c*O+l*L)*G,t[1]=(i*O-n*V-r*L)*G,t[2]=(x*_-m*E+g*T)*G,t[3]=(u*E-d*_-f*T)*G,t[4]=(c*C-o*V-l*D)*G,t[5]=(e*V-i*C+r*D)*G,t[6]=(m*M-p*_-g*b)*G,t[7]=(h*_-u*M+f*b)*G,t[8]=(o*O-a*C+l*w)*G,t[9]=(n*C-e*O-r*w)*G,t[10]=(p*E-x*M+g*v)*G,t[11]=(d*M-h*E-f*v)*G,t[12]=(a*D-o*L-c*w)*G,t[13]=(e*L-n*D+i*w)*G,t[14]=(x*b-p*T-m*v)*G,t[15]=(h*T-d*b+u*v)*G,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,p=r*d,x=o*h,m=o*d,g=a*d,v=c*l,b=c*h,M=c*d,T=n.x,E=n.y,_=n.z;return i[0]=(1-(x+g))*T,i[1]=(f+M)*T,i[2]=(p-b)*T,i[3]=0,i[4]=(f-M)*E,i[5]=(1-(u+g))*E,i[6]=(m+v)*E,i[7]=0,i[8]=(p+b)*_,i[9]=(m-v)*_,i[10]=(1-(u+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=bi.set(i[0],i[1],i[2]).length();const a=bi.set(i[4],i[5],i[6]).length(),c=bi.set(i[8],i[9],i[10]).length();r<0&&(o=-o),ln.copy(this);const l=1/o,h=1/a,d=1/c;return ln.elements[0]*=l,ln.elements[1]*=l,ln.elements[2]*=l,ln.elements[4]*=h,ln.elements[5]*=h,ln.elements[6]*=h,ln.elements[8]*=d,ln.elements[9]*=d,ln.elements[10]*=d,e.setFromRotationMatrix(ln),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,i,r,o,a=fn,c=!1){const l=this.elements,h=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===fn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ps)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=fn,c=!1){const l=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i);let p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===fn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===ps)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};mr.prototype.isMatrix4=!0;let Se=mr;const bi=new N,ln=new Se,md=new N(0,0,0),gd=new N(1,1,1),Zn=new N,Rs=new N,en=new N,Ja=new Se,Qa=new Xi;class ii{constructor(t=0,e=0,n=0,i=ii.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ja.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ja,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qa.setFromEuler(this),this.setFromQuaternion(Qa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ii.DEFAULT_ORDER="XYZ";class la{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _d=0;const ja=new N,Ei=new Xi,Pn=new Se,Cs=new N,Ki=new N,xd=new N,vd=new Xi,tc=new N(1,0,0),ec=new N(0,1,0),nc=new N(0,0,1),ic={type:"added"},Md={type:"removed"},Ti={type:"childadded",child:null},Dr={type:"childremoved",child:null};class Ge extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ge.DEFAULT_UP.clone();const t=new N,e=new ii,n=new Xi,i=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Se},normalMatrix:{value:new Yt}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=Ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.premultiply(Ei),this}rotateX(t){return this.rotateOnAxis(tc,t)}rotateY(t){return this.rotateOnAxis(ec,t)}rotateZ(t){return this.rotateOnAxis(nc,t)}translateOnAxis(t,e){return ja.copy(t).applyQuaternion(this.quaternion),this.position.add(ja.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tc,t)}translateY(t){return this.translateOnAxis(ec,t)}translateZ(t){return this.translateOnAxis(nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Cs.copy(t):Cs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ki.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Ki,Cs,this.up):Pn.lookAt(Cs,Ki,this.up),this.quaternion.setFromRotationMatrix(Pn),i&&(Pn.extractRotation(i.matrixWorld),Ei.setFromRotationMatrix(Pn),this.quaternion.premultiply(Ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(de("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ic),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null):de("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Md),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ic),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,t,xd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ge.DEFAULT_UP=new N(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Tt extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Sd={type:"move"};class Ir{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sd)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Tt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Rl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function Nr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class se{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=le.workingColorSpace){if(t=ra(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Nr(o,r,t+1/3),this.g=Nr(o,r,t),this.b=Nr(o,r,t-1/3)}return le.colorSpaceToWorking(this,i),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){const n=Rl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}copyLinearToSRGB(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return le.workingToColorSpace(Ye.copy(this),t),Math.round(jt(Ye.r*255,0,255))*65536+Math.round(jt(Ye.g*255,0,255))*256+Math.round(jt(Ye.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Ye.copy(this),e);const n=Ye.r,i=Ye.g,r=Ye.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=qe){le.workingToColorSpace(Ye.copy(this),t);const e=Ye.r,n=Ye.g,i=Ye.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(Ps);const n=cs($n.h,Ps.h,e),i=cs($n.s,Ps.s,e),r=cs($n.l,Ps.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ye=new se;se.NAMES=Rl;class ha{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new se(t),this.near=e,this.far=n}clone(){return new ha(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class an extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const hn=new N,Ln=new N,Fr=new N,Dn=new N,Ai=new N,Ri=new N,sc=new N,Ur=new N,Or=new N,Br=new N,zr=new we,Gr=new we,Hr=new we;class un{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),hn.subVectors(t,e),i.cross(hn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){hn.subVectors(i,e),Ln.subVectors(n,e),Fr.subVectors(t,e);const o=hn.dot(hn),a=hn.dot(Ln),c=hn.dot(Fr),l=Ln.dot(Ln),h=Ln.dot(Fr),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-a*h)*u,p=(o*h-a*c)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Dn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Dn.x),c.addScaledVector(o,Dn.y),c.addScaledVector(a,Dn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return zr.setScalar(0),Gr.setScalar(0),Hr.setScalar(0),zr.fromBufferAttribute(t,e),Gr.fromBufferAttribute(t,n),Hr.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(zr,r.x),o.addScaledVector(Gr,r.y),o.addScaledVector(Hr,r.z),o}static isFrontFacing(t,e,n,i){return hn.subVectors(n,e),Ln.subVectors(t,e),hn.cross(Ln).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),hn.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return un.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Ai.subVectors(i,n),Ri.subVectors(r,n),Ur.subVectors(t,n);const c=Ai.dot(Ur),l=Ri.dot(Ur);if(c<=0&&l<=0)return e.copy(n);Or.subVectors(t,i);const h=Ai.dot(Or),d=Ri.dot(Or);if(h>=0&&d<=h)return e.copy(i);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Ai,o);Br.subVectors(t,r);const f=Ai.dot(Br),p=Ri.dot(Br);if(p>=0&&f<=p)return e.copy(r);const x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Ri,a);const m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return sc.subVectors(r,i),a=(d-h)/(d-h+(f-p)),e.copy(i).addScaledVector(sc,a);const g=1/(m+x+u);return o=x*g,a=u*g,e.copy(n).addScaledVector(Ai,o).addScaledVector(Ri,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ys{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,dn):dn.fromBufferAttribute(r,o),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ls.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ls.copy(n.boundingBox)),Ls.applyMatrix4(t.matrixWorld),this.union(Ls)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ji),Ds.subVectors(this.max,Ji),Ci.subVectors(t.a,Ji),Pi.subVectors(t.b,Ji),Li.subVectors(t.c,Ji),Kn.subVectors(Pi,Ci),Jn.subVectors(Li,Pi),li.subVectors(Ci,Li);let e=[0,-Kn.z,Kn.y,0,-Jn.z,Jn.y,0,-li.z,li.y,Kn.z,0,-Kn.x,Jn.z,0,-Jn.x,li.z,0,-li.x,-Kn.y,Kn.x,0,-Jn.y,Jn.x,0,-li.y,li.x,0];return!kr(e,Ci,Pi,Li,Ds)||(e=[1,0,0,0,1,0,0,0,1],!kr(e,Ci,Pi,Li,Ds))?!1:(Is.crossVectors(Kn,Jn),e=[Is.x,Is.y,Is.z],kr(e,Ci,Pi,Li,Ds))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const In=[new N,new N,new N,new N,new N,new N,new N,new N],dn=new N,Ls=new ys,Ci=new N,Pi=new N,Li=new N,Kn=new N,Jn=new N,li=new N,Ji=new N,Ds=new N,Is=new N,hi=new N;function kr(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){hi.fromArray(s,r);const a=i.x*Math.abs(hi.x)+i.y*Math.abs(hi.y)+i.z*Math.abs(hi.z),c=t.dot(hi),l=e.dot(hi),h=n.dot(hi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Ce=new N,Ns=new ot;let yd=0;class fi extends Mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vh,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=t!==void 0?oa(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ns.fromBufferAttribute(this,e),Ns.applyMatrix3(t),this.setXY(e,Ns.x,Ns.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):El(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Tl(t,this.array)}}class Cl extends fi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Pl extends fi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ee extends fi{constructor(t,e,n){super(new Float32Array(t),e,n)}}const wd=new ys,Qi=new N,Vr=new N;class da{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):wd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qi.subVectors(t,this.center);const e=Qi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Qi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qi.copy(t.center).add(Vr)),this.expandByPoint(Qi.copy(t.center).sub(Vr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let bd=0;const on=new Se,Wr=new Ge,Di=new N,nn=new ys,ji=new ys,Oe=new N;class ke extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wh(t)?Pl:Cl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return Wr.lookAt(t),Wr.updateMatrix(),this.applyMatrix4(Wr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&de('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new da);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ji.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(nn.min,ji.min),nn.expandByPoint(Oe),Oe.addVectors(nn.max,ji.max),nn.expandByPoint(Oe)):(nn.expandByPoint(ji.min),nn.expandByPoint(ji.max))}nn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Oe.fromBufferAttribute(a,l),c&&(Di.fromBufferAttribute(t,l),Oe.add(Di)),i=Math.max(i,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&de('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){de("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new fi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],c=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new N,c[D]=new N;const h=new N,d=new N,u=new N,f=new ot,p=new ot,x=new ot,m=new N,g=new N;function v(D,C,L){l[D]=l[C]=l[L]=1,h.fromBufferAttribute(n,D),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,L),d.sub(h),u.sub(h),p.sub(f),x.sub(f);const O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(O),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(O),a[D].add(m),a[C].add(m),a[L].add(m),c[D].add(g),c[C].add(g),c[L].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let D=0,C=b.length;D<C;++D){const L=b[D],O=L.start,V=L.count;for(let P=O,G=O+V;P<G;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const M=new N,T=new N,E=new N,_=new N;function w(D){E.fromBufferAttribute(i,D),_.copy(E);const C=a[D];M.copy(C),M.sub(E.multiplyScalar(E.dot(C))).normalize(),T.crossVectors(_,C);const O=T.dot(c[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,O)}for(let D=0,C=n.count;D<C;++D)l[D]&&w(D);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,d=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){const p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let f=0,p=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let g=0;g<h;g++)u[p++]=l[f++]}return new fi(u,h,d)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ke,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xr=new N,Ed=new N,Td=new Yt;class Mn{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Xr.subVectors(n,e).cross(Ed.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(Xr),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Td.getNormalMatrix(t),i=this.coplanarPoint(Xr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Ad=0;class ws extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=os,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=il,this.blendDst=sl,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ar,this.stencilZFail=Ar,this.stencilZPass=Ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Mn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Nn=new N,Yr=new N,Fs=new N,Us=new N;class Ll{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Yr.copy(t).add(e).multiplyScalar(.5),Fs.copy(e).sub(t).normalize(),Us.copy(this.origin).sub(Yr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Fs),a=Us.dot(this.direction),c=-Us.dot(Fs),l=Us.lengthSq(),h=Math.abs(1-o*o);let d,u,f,p;if(h>0)if(d=o*c-a,u=o*a-c,p=r*h,d>=0)if(u>=-p)if(u<=p){const x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=p?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Yr).addScaledVector(Fs,u),f}intersectSphere(t,e){if(t.radius<0)return null;Nn.subVectors(t.center,this.origin);const n=Nn.dot(this.direction),i=Nn.dot(Nn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,n,i,r){const o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,v=n.y-o.y,b=n.z-o.z,M=Math.abs(c),T=Math.abs(l),E=Math.abs(h);let _,w,D,C,L,O,V,P,G,Y,k,it;if(M>=T&&M>=E?(D=c,O=d,G=p,it=g,c>=0?(_=l,w=h,C=u,L=f,V=x,P=m,Y=v,k=b):(_=h,w=l,C=f,L=u,V=m,P=x,Y=b,k=v)):T>=E?(D=l,O=u,G=x,it=v,l>=0?(_=h,w=c,C=f,L=d,V=m,P=p,Y=b,k=g):(_=c,w=h,C=d,L=f,V=p,P=m,Y=g,k=b)):(D=h,O=f,G=m,it=b,h>=0?(_=c,w=l,C=d,L=u,V=p,P=x,Y=g,k=v):(_=l,w=c,C=u,L=d,V=x,P=p,Y=v,k=g)),D===0)return null;const X=_/D,Q=w/D,et=1/D,At=C-X*O,Bt=L-Q*O,Z=V-X*G,st=P-Q*G,dt=Y-X*it,Ct=k-Q*it,lt=dt*st-Ct*Z,Pt=At*Ct-Bt*dt,_e=Z*Bt-st*At;if(i){if(lt<0||Pt<0||_e<0)return null}else if((lt<0||Pt<0||_e<0)&&(lt>0||Pt>0||_e>0))return null;const Ht=lt+Pt+_e;if(Ht===0)return null;const Qt=et*(lt*O+Pt*G+_e*it);return(Ht>0?Qt<0:Qt>0)?null:this.at(Qt/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Le extends ws{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const rc=new Se,di=new Ll,Os=new da,oc=new N,Bs=new N,zs=new N,Gs=new N,qr=new N,Hs=new N,ac=new N,ks=new N;class A extends Ge{constructor(t=new ke,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Hs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(qr.fromBufferAttribute(d,t),o?Hs.addScaledVector(qr,h):Hs.addScaledVector(qr.sub(e),h))}e.add(Hs)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(r),di.copy(t.ray).recast(t.near),!(Os.containsPoint(di.origin)===!1&&(di.intersectSphere(Os,oc)===null||di.origin.distanceToSquared(oc)>(t.far-t.near)**2))&&(rc.copy(r).invert(),di.copy(t.ray).applyMatrix4(rc),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,di)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){const m=u[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,T=b;M<T;M+=3){const E=a.getX(M),_=a.getX(M+1),w=a.getX(M+2);i=Vs(this,g,t,n,l,h,d,E,_,w),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){const v=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);i=Vs(this,o,t,n,l,h,d,v,b,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){const m=u[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,T=b;M<T;M+=3){const E=M,_=M+1,w=M+2;i=Vs(this,g,t,n,l,h,d,E,_,w),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){const v=m,b=m+1,M=m+2;i=Vs(this,o,t,n,l,h,d,v,b,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Rd(s,t,e,n,i,r,o,a){let c;if(t.side===tn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===pi,a),c===null)return null;ks.copy(a),ks.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(ks);return l<e.near||l>e.far?null:{distance:l,point:ks.clone(),object:s}}function Vs(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Bs),s.getVertexPosition(c,zs),s.getVertexPosition(l,Gs);const h=Rd(s,t,e,n,Bs,zs,Gs,ac);if(h){const d=new N;un.getBarycoord(ac,Bs,zs,Gs,d),i&&(h.uv=un.getInterpolatedAttribute(i,a,c,l,d,new ot)),r&&(h.uv1=un.getInterpolatedAttribute(r,a,c,l,d,new ot)),o&&(h.normal=un.getInterpolatedAttribute(o,a,c,l,d,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new N,materialIndex:0};un.getNormal(Bs,zs,Gs,u.normal),h.face=u,h.barycoord=d}return h}class Cd extends Ze{constructor(t=null,e=1,n=1,i,r,o,a,c,l=ze,h=ze,d,u){super(null,o,a,c,l,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ui=new da,Pd=new ot(.5,.5),Ws=new N;class gs{constructor(t=new Mn,e=new Mn,n=new Mn,i=new Mn,r=new Mn,o=new Mn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],b=r[13],M=r[14],T=r[15];if(i[0].setComponents(l-o,f-h,g-p,T-v).normalize(),i[1].setComponents(l+o,f+h,g+p,T+v).normalize(),i[2].setComponents(l+a,f+d,g+x,T+b).normalize(),i[3].setComponents(l-a,f-d,g-x,T-b).normalize(),n)i[4].setComponents(c,u,m,M).normalize(),i[5].setComponents(l-c,f-u,g-m,T-M).normalize();else if(i[4].setComponents(l-c,f-u,g-m,T-M).normalize(),e===fn)i[5].setComponents(l+c,f+u,g+m,T+M).normalize();else if(e===ps)i[5].setComponents(c,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(t){ui.center.set(0,0,0);const e=Pd.distanceTo(t.center);return ui.radius=.7071067811865476+e,ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ws.x=i.normal.x>0?t.max.x:t.min.x,Ws.y=i.normal.y>0?t.max.y:t.min.y,Ws.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ws)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const cc=new Se;class ua{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const r=e[i];cc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new gs),n[i].setFromProjectionMatrix(cc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new gs),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new ua().copy(this)}}class Dl extends Ze{constructor(t=[],e=Bi,n,i,r,o,a,c,l,h){super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class gr extends Ze{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Gi extends Ze{constructor(t,e,n=En,i,r,o,a=ze,c=ze,l,h=ni,d=1){if(h!==ni&&h!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ca(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Il extends Gi{constructor(t,e=En,n=Bi,i,r,o=ze,a=ze,c,l=ni){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Nl extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class fe extends ke{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2));function p(x,m,g,v,b,M,T,E,_,w,D){const C=M/_,L=T/w,O=M/2,V=T/2,P=E/2,G=_+1,Y=w+1;let k=0,it=0;const X=new N;for(let Q=0;Q<Y;Q++){const et=Q*L-V;for(let At=0;At<G;At++){const Bt=At*C-O;X[x]=Bt*v,X[m]=et*b,X[g]=P,l.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=E>0?1:-1,h.push(X.x,X.y,X.z),d.push(At/_),d.push(1-Q/w),k+=1}}for(let Q=0;Q<w;Q++)for(let et=0;et<_;et++){const At=u+et+G*Q,Bt=u+et+G*(Q+1),Z=u+(et+1)+G*(Q+1),st=u+(et+1)+G*Q;c.push(At,Bt,st),c.push(Bt,Z,st),it+=6}a.addGroup(f,it,D),f+=it,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class fa extends ke{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,p=n*2+r,x=i+1,m=new N,g=new N;for(let v=0;v<=p;v++){let b=0,M=0,T=0,E=0;if(v<=n){const D=v/n,C=D*Math.PI/2;M=-h-t*Math.cos(C),T=t*Math.sin(C),E=-t*Math.cos(C),b=D*d}else if(v<=n+r){const D=(v-n)/r;M=-h+D*e,T=t,E=0,b=d+D*u}else{const D=(v-n-r)/n,C=D*Math.PI/2;M=h+t*Math.sin(C),T=t*Math.cos(C),E=t*Math.sin(C),b=d+u+D*d}const _=Math.max(0,Math.min(1,b/f));let w=0;v===0?w=.5/i:v===p&&(w=-.5/i);for(let D=0;D<=i;D++){const C=D/i,L=C*Math.PI*2,O=Math.sin(L),V=Math.cos(L);g.x=-T*V,g.y=M,g.z=T*O,a.push(g.x,g.y,g.z),m.set(-T*V,E,T*O),m.normalize(),c.push(m.x,m.y,m.z),l.push(C+w,_)}if(v>0){const D=(v-1)*x;for(let C=0;C<i;C++){const L=D+C,O=D+C+1,V=v*x+C,P=v*x+C+1;o.push(L,O,V),o.push(O,P,V)}}}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fa(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class pa extends ke{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new N,h=new ot;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pa(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Xt extends ke{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],u=[],f=[];let p=0;const x=[],m=n/2;let g=0;v(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(f,2));function v(){const M=new N,T=new N;let E=0;const _=(e-t)/n;for(let w=0;w<=r;w++){const D=[],C=w/r,L=C*(e-t)+t;for(let O=0;O<=i;O++){const V=O/i,P=V*c+a,G=Math.sin(P),Y=Math.cos(P);T.x=L*G,T.y=-C*n+m,T.z=L*Y,d.push(T.x,T.y,T.z),M.set(G,_,Y).normalize(),u.push(M.x,M.y,M.z),f.push(V,1-C),D.push(p++)}x.push(D)}for(let w=0;w<i;w++)for(let D=0;D<r;D++){const C=x[D][w],L=x[D+1][w],O=x[D+1][w+1],V=x[D][w+1];(t>0||D!==0)&&(h.push(C,L,V),E+=3),(e>0||D!==r-1)&&(h.push(L,O,V),E+=3)}l.addGroup(g,E,0),g+=E}function b(M){const T=p,E=new ot,_=new N;let w=0;const D=M===!0?t:e,C=M===!0?1:-1;for(let O=1;O<=i;O++)d.push(0,m*C,0),u.push(0,C,0),f.push(.5,.5),p++;const L=p;for(let O=0;O<=i;O++){const P=O/i*c+a,G=Math.cos(P),Y=Math.sin(P);_.x=D*Y,_.y=m*C,_.z=D*G,d.push(_.x,_.y,_.z),u.push(0,C,0),E.x=G*.5+.5,E.y=Y*.5*C+.5,f.push(E.x,E.y),p++}for(let O=0;O<i;O++){const V=T+O,P=L+O;M===!0?h.push(P,P+1,V):h.push(P+1,P,V),w+=3}l.addGroup(g,w,M===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class si extends Xt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new si(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Rn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],u=n[i+1]-h,f=(o-h)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new ot:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new N,i=[],r=[],o=[],a=new N,c=new Se;for(let f=0;f<=t;f++){const p=f/t;i[f]=this.getTangentAt(p,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(jt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(jt(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class ma extends Rn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ot){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ld extends ma{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ga(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,i(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const lc=new N,hc=new N,Zr=new ga,$r=new ga,Kr=new ga;class Dd extends Rn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(hc.subVectors(i[0],i[1]).add(i[0]),l=hc);const d=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(lc.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=lc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Zr.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,p,x,m),$r.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,p,x,m),Kr.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Zr.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),$r.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Kr.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Zr.calc(c),$r.calc(c),Kr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function dc(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function Id(s,t){const e=1-s;return e*e*t}function Nd(s,t){return 2*(1-s)*s*t}function Fd(s,t){return s*s*t}function ls(s,t,e,n){return Id(s,t)+Nd(s,e)+Fd(s,n)}function Ud(s,t){const e=1-s;return e*e*e*t}function Od(s,t){const e=1-s;return 3*e*e*s*t}function Bd(s,t){return 3*(1-s)*s*s*t}function zd(s,t){return s*s*s*t}function hs(s,t,e,n,i){return Ud(s,t)+Od(s,e)+Bd(s,n)+zd(s,i)}class Fl extends Rn{constructor(t=new ot,e=new ot,n=new ot,i=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ot){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(hs(t,i.x,r.x,o.x,a.x),hs(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Gd extends Rn{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(hs(t,i.x,r.x,o.x,a.x),hs(t,i.y,r.y,o.y,a.y),hs(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ul extends Rn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hd extends Rn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ol extends Rn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ls(t,i.x,r.x,o.x),ls(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _a extends Rn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ls(t,i.x,r.x,o.x),ls(t,i.y,r.y,o.y),ls(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bl extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(dc(a,c.x,l.x,h.x,d.x),dc(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ot().fromArray(i))}return this}}var hr=Object.freeze({__proto__:null,ArcCurve:Ld,CatmullRomCurve3:Dd,CubicBezierCurve:Fl,CubicBezierCurve3:Gd,EllipseCurve:ma,LineCurve:Ul,LineCurve3:Hd,QuadraticBezierCurve:Ol,QuadraticBezierCurve3:_a,SplineCurve:Bl});class kd extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new hr[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class uc extends kd{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ul(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Ol(this.currentPoint.clone(),new ot(t,e),new ot(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Fl(this.currentPoint.clone(),new ot(t,e),new ot(n,i),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Bl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){const l=new ma(t,e,n,i,r,o,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class gi extends uc{constructor(t){super(t),this.uuid=Si(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new uc().fromJSON(i))}return this}}function Vd(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=zl(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Zd(s,t,r,e)),s.length>80*e){a=s[0],c=s[1];let h=a,d=c;for(let u=e;u<i;u+=e){const f=s[u],p=s[u+1];f<a&&(a=f),p<c&&(c=p),f>h&&(h=f),p>d&&(d=p)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return _s(r,o,e,a,c,l,0),o}function zl(s,t,e,n,i){let r;if(i===ru(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=fc(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=fc(o/n|0,s[o],s[o+1],r);return r&&Hi(r,r.next)&&(vs(r),r=r.next),r}function _i(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Hi(e,e.next)||be(e.prev,e,e.next)===0)){if(vs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function _s(s,t,e,n,i,r,o){if(!s)return;!o&&r&&jd(s,n,i,r);let a=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(r?Xd(s,n,i,r):Wd(s)){t.push(c.i,s.i,l.i),vs(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Yd(_i(s),t),_s(s,t,e,n,i,r,2)):o===2&&qd(s,t,e,n,i,r):_s(_i(s),t,e,n,i,r,1);break}}}function Wd(s){const t=s.prev,e=s,n=s.next;if(be(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(i,r,o),d=Math.min(a,c,l),u=Math.max(i,r,o),f=Math.max(a,c,l);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&ss(i,a,r,c,o,l,p.x,p.y)&&be(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Xd(s,t,e,n){const i=s.prev,r=s,o=s.next;if(be(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,h=i.y,d=r.y,u=o.y,f=Math.min(a,c,l),p=Math.min(h,d,u),x=Math.max(a,c,l),m=Math.max(h,d,u),g=Xo(f,p,t,e,n),v=Xo(x,m,t,e,n);let b=s.prevZ,M=s.nextZ;for(;b&&b.z>=g&&M&&M.z<=v;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==i&&b!==o&&ss(a,h,c,d,l,u,b.x,b.y)&&be(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&ss(a,h,c,d,l,u,M.x,M.y)&&be(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==i&&b!==o&&ss(a,h,c,d,l,u,b.x,b.y)&&be(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&ss(a,h,c,d,l,u,M.x,M.y)&&be(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Yd(s,t){let e=s;do{const n=e.prev,i=e.next.next;!Hi(n,i)&&Hl(n,e,e.next,i)&&xs(n,i)&&xs(i,n)&&(t.push(n.i,e.i,i.i),vs(e),vs(e.next),e=s=i),e=e.next}while(e!==s);return _i(e)}function qd(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&nu(o,a)){let c=kl(o,a);o=_i(o,o.next),c=_i(c,c.next),_s(o,t,e,n,i,r,0),_s(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Zd(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=zl(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(eu(l))}i.sort($d);for(let r=0;r<i.length;r++)e=Kd(i[r],e);return e}function $d(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Kd(s,t){const e=Jd(s,t);if(!e)return t;const n=kl(e,s);return _i(n,n.next),_i(e,e.next)}function Jd(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(Hi(s,e))return e;do{if(Hi(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Gl(i<l?n:r,i,c,l,i<l?r:n,i,e.x,e.y)){const d=Math.abs(i-e.y)/(n-e.x);xs(e,s)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Qd(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Qd(s,t){return be(s.prev,s,t.prev)<0&&be(t.next,s,s.next)<0}function jd(s,t,e,n){let i=s;do i.z===0&&(i.z=Xo(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,tu(i)}function tu(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Xo(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function eu(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Gl(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function ss(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Gl(s,t,e,n,i,r,o,a)}function nu(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!iu(s,t)&&(xs(s,t)&&xs(t,s)&&su(s,t)&&(be(s.prev,s,t.prev)||be(s,t.prev,t))||Hi(s,t)&&be(s.prev,s,s.next)>0&&be(t.prev,t,t.next)>0)}function be(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Hi(s,t){return s.x===t.x&&s.y===t.y}function Hl(s,t,e,n){const i=Ys(be(s,t,e)),r=Ys(be(s,t,n)),o=Ys(be(e,n,s)),a=Ys(be(e,n,t));return!!(i!==r&&o!==a||i===0&&Xs(s,e,t)||r===0&&Xs(s,n,t)||o===0&&Xs(e,s,n)||a===0&&Xs(e,t,n))}function Xs(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ys(s){return s>0?1:s<0?-1:0}function iu(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Hl(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function xs(s,t){return be(s.prev,s,s.next)<0?be(s,t,s.next)>=0&&be(s,s.prev,t)>=0:be(s,t,s.prev)<0||be(s,s.next,t)<0}function su(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function kl(s,t){const e=Yo(s.i,s.x,s.y),n=Yo(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function fc(s,t,e,n){const i=Yo(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function vs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Yo(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ru(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class ou{static triangulate(t,e,n=2){return Vd(t,e,n)}}class zn{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return zn.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];pc(t),mc(n,t);let o=t.length;e.forEach(pc);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,mc(n,e[c]);const a=ou.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function pc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function mc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class An extends ke{constructor(t=new gi([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new ee(i,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:au;let b,M=!1,T,E,_,w;if(g){b=g.getSpacedPoints(h),M=!0,u=!1;const tt=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,tt),E=new N,_=new N,w=new N}u||(m=0,f=0,p=0,x=0);const D=a.extractPoints(l);let C=D.shape;const L=D.holes;if(!zn.isClockWise(C)){C=C.reverse();for(let tt=0,mt=L.length;tt<mt;tt++){const ut=L[tt];zn.isClockWise(ut)&&(L[tt]=ut.reverse())}}function V(tt){const ut=10000000000000001e-36;let Rt=tt[0];for(let yt=1;yt<=tt.length;yt++){const Zt=yt%tt.length,Ut=tt[Zt],ie=Ut.x-Rt.x,oe=Ut.y-Rt.y,ue=ie*ie+oe*oe,U=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(Rt.x),Math.abs(Rt.y)),Ae=ut*U*U;if(ue<=Ae){tt.splice(Zt,1),yt--;continue}Rt=Ut}}V(C),L.forEach(V);const P=L.length,G=C;for(let tt=0;tt<P;tt++){const mt=L[tt];C=C.concat(mt)}function Y(tt,mt,ut){return mt||de("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(mt,ut)}const k=C.length;function it(tt,mt,ut){let Rt,yt,Zt;const Ut=tt.x-mt.x,ie=tt.y-mt.y,oe=ut.x-tt.x,ue=ut.y-tt.y,U=Ut*Ut+ie*ie,Ae=Ut*ue-ie*oe;if(Math.abs(Ae)>Number.EPSILON){const te=Math.sqrt(U),xe=Math.sqrt(oe*oe+ue*ue),vt=mt.x-ie/te,Ee=mt.y+Ut/te,Gt=ut.x-ue/xe,Vt=ut.y+oe/xe,R=((Gt-vt)*ue-(Vt-Ee)*oe)/(Ut*ue-ie*oe);Rt=vt+Ut*R-tt.x,yt=Ee+ie*R-tt.y;const S=Rt*Rt+yt*yt;if(S<=2)return new ot(Rt,yt);Zt=Math.sqrt(S/2)}else{let te=!1;Ut>Number.EPSILON?oe>Number.EPSILON&&(te=!0):Ut<-Number.EPSILON?oe<-Number.EPSILON&&(te=!0):Math.sign(ie)===Math.sign(ue)&&(te=!0),te?(Rt=-ie,yt=Ut,Zt=Math.sqrt(U)):(Rt=Ut,yt=ie,Zt=Math.sqrt(U/2))}return new ot(Rt/Zt,yt/Zt)}const X=[];for(let tt=0,mt=G.length,ut=mt-1,Rt=tt+1;tt<mt;tt++,ut++,Rt++)ut===mt&&(ut=0),Rt===mt&&(Rt=0),X[tt]=it(G[tt],G[ut],G[Rt]);const Q=[];let et,At=X.concat();for(let tt=0,mt=P;tt<mt;tt++){const ut=L[tt];et=[];for(let Rt=0,yt=ut.length,Zt=yt-1,Ut=Rt+1;Rt<yt;Rt++,Zt++,Ut++)Zt===yt&&(Zt=0),Ut===yt&&(Ut=0),et[Rt]=it(ut[Rt],ut[Zt],ut[Ut]);Q.push(et),At=At.concat(et)}let Bt;if(m===0)Bt=zn.triangulateShape(G,L);else{const tt=[],mt=[];for(let ut=0;ut<m;ut++){const Rt=ut/m,yt=f*Math.cos(Rt*Math.PI/2),Zt=p*Math.sin(Rt*Math.PI/2)+x;for(let Ut=0,ie=G.length;Ut<ie;Ut++){const oe=Y(G[Ut],X[Ut],Zt);Pt(oe.x,oe.y,-yt),Rt===0&&tt.push(oe)}for(let Ut=0,ie=P;Ut<ie;Ut++){const oe=L[Ut];et=Q[Ut];const ue=[];for(let U=0,Ae=oe.length;U<Ae;U++){const te=Y(oe[U],et[U],Zt);Pt(te.x,te.y,-yt),Rt===0&&ue.push(te)}Rt===0&&mt.push(ue)}}Bt=zn.triangulateShape(tt,mt)}const Z=Bt.length,st=p+x;for(let tt=0;tt<k;tt++){const mt=u?Y(C[tt],At[tt],st):C[tt];M?(_.copy(T.normals[0]).multiplyScalar(mt.x),E.copy(T.binormals[0]).multiplyScalar(mt.y),w.copy(b[0]).add(_).add(E),Pt(w.x,w.y,w.z)):Pt(mt.x,mt.y,0)}for(let tt=1;tt<=h;tt++)for(let mt=0;mt<k;mt++){const ut=u?Y(C[mt],At[mt],st):C[mt];M?(_.copy(T.normals[tt]).multiplyScalar(ut.x),E.copy(T.binormals[tt]).multiplyScalar(ut.y),w.copy(b[tt]).add(_).add(E),Pt(w.x,w.y,w.z)):Pt(ut.x,ut.y,d/h*tt)}for(let tt=m-1;tt>=0;tt--){const mt=tt/m,ut=f*Math.cos(mt*Math.PI/2),Rt=p*Math.sin(mt*Math.PI/2)+x;for(let yt=0,Zt=G.length;yt<Zt;yt++){const Ut=Y(G[yt],X[yt],Rt);Pt(Ut.x,Ut.y,d+ut)}for(let yt=0,Zt=L.length;yt<Zt;yt++){const Ut=L[yt];et=Q[yt];for(let ie=0,oe=Ut.length;ie<oe;ie++){const ue=Y(Ut[ie],et[ie],Rt);M?Pt(ue.x,ue.y+b[h-1].y,b[h-1].x+ut):Pt(ue.x,ue.y,d+ut)}}}dt(),Ct();function dt(){const tt=i.length/3;if(u){let mt=0,ut=k*mt;for(let Rt=0;Rt<Z;Rt++){const yt=Bt[Rt];_e(yt[2]+ut,yt[1]+ut,yt[0]+ut)}mt=h+m*2,ut=k*mt;for(let Rt=0;Rt<Z;Rt++){const yt=Bt[Rt];_e(yt[0]+ut,yt[1]+ut,yt[2]+ut)}}else{for(let mt=0;mt<Z;mt++){const ut=Bt[mt];_e(ut[2],ut[1],ut[0])}for(let mt=0;mt<Z;mt++){const ut=Bt[mt];_e(ut[0]+k*h,ut[1]+k*h,ut[2]+k*h)}}n.addGroup(tt,i.length/3-tt,0)}function Ct(){const tt=i.length/3;let mt=0;lt(G,mt),mt+=G.length;for(let ut=0,Rt=L.length;ut<Rt;ut++){const yt=L[ut];lt(yt,mt),mt+=yt.length}n.addGroup(tt,i.length/3-tt,1)}function lt(tt,mt){let ut=tt.length;for(;--ut>=0;){const Rt=ut;let yt=ut-1;yt<0&&(yt=tt.length-1);for(let Zt=0,Ut=h+m*2;Zt<Ut;Zt++){const ie=k*Zt,oe=k*(Zt+1),ue=mt+Rt+ie,U=mt+yt+ie,Ae=mt+yt+oe,te=mt+Rt+oe;Ht(ue,U,Ae,te)}}}function Pt(tt,mt,ut){c.push(tt),c.push(mt),c.push(ut)}function _e(tt,mt,ut){Qt(tt),Qt(mt),Qt(ut);const Rt=i.length/3,yt=v.generateTopUV(n,i,Rt-3,Rt-2,Rt-1);ne(yt[0]),ne(yt[1]),ne(yt[2])}function Ht(tt,mt,ut,Rt){Qt(tt),Qt(mt),Qt(Rt),Qt(mt),Qt(ut),Qt(Rt);const yt=i.length/3,Zt=v.generateSideWallUV(n,i,yt-6,yt-3,yt-2,yt-1);ne(Zt[0]),ne(Zt[1]),ne(Zt[3]),ne(Zt[1]),ne(Zt[2]),ne(Zt[3])}function Qt(tt){i.push(c[tt*3+0]),i.push(c[tt*3+1]),i.push(c[tt*3+2])}function ne(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return cu(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new hr[i.type]().fromJSON(i)),new An(n,t.options)}}const au={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new ot(r,o),new ot(a,c),new ot(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ot(o,1-c),new ot(l,1-d),new ot(u,1-p),new ot(x,1-g)]:[new ot(a,1-c),new ot(h,1-d),new ot(f,1-p),new ot(m,1-g)]}};function cu(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class xa extends ke{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=jt(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,d=new N,u=new ot,f=new N,p=new N,x=new N;let m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=e;v++){const b=n+v*h*i,M=Math.sin(b),T=Math.cos(b);for(let E=0;E<=t.length-1;E++){d.x=t[E].x*M,d.y=t[E].y,d.z=t[E].x*T,o.push(d.x,d.y,d.z),u.x=v/e,u.y=E/(t.length-1),a.push(u.x,u.y);const _=c[3*E+0]*M,w=c[3*E+1],D=c[3*E+0]*T;l.push(_,w,D)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){const M=b+v*t.length,T=M,E=M+t.length,_=M+t.length+1,w=M+1;r.push(T,E,w),r.push(_,w,E)}this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("uv",new ee(a,2)),this.setAttribute("normal",new ee(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xa(t.points,t.segments,t.phiStart,t.phiLength)}}class pn extends ke{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=t/a,u=e/c,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){const v=g*u-o;for(let b=0;b<l;b++){const M=b*d-r;p.push(M,-v,0),x.push(0,0,1),m.push(b/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<a;v++){const b=v+l*g,M=v+l*(g+1),T=v+1+l*(g+1),E=v+1+l*g;f.push(b,M,E),f.push(M,T,E)}this.setIndex(f),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pn(t.width,t.height,t.widthSegments,t.heightSegments)}}class rn extends ke{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let d=t;const u=(e-t)/i,f=new N,p=new ot;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){const g=r+m/n*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<i;x++){const m=x*(n+1);for(let g=0;g<n;g++){const v=g+m,b=v,M=v+n+1,T=v+n+2,E=v+1;a.push(b,M,E),a.push(M,T,E)}}this.setIndex(a),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class va extends ke{constructor(t=new gi([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ee(i,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(o,2));function l(h){const d=i.length/3,u=h.extractPoints(e);let f=u.shape;const p=u.holes;zn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){const v=p[m];zn.isClockWise(v)===!0&&(p[m]=v.reverse())}const x=zn.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){const v=p[m];f=f.concat(v)}for(let m=0,g=f.length;m<g;m++){const v=f[m];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){const v=x[m],b=v[0]+d,M=v[1]+d,T=v[2]+d;n.push(b,M,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return lu(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new va(n,t.curveSegments)}}function lu(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class re extends ke{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new N,u=new N,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){const v=[],b=g/n,M=o+b*a,T=t*Math.cos(M),E=Math.sqrt(t*t-T*T);let _=0;g===0&&o===0?_=.5/e:g===n&&c===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){const D=w/e,C=i+D*r;d.x=-E*Math.cos(C),d.y=T,d.z=E*Math.sin(C),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(D+_,1-b),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){const b=h[g][v+1],M=h[g][v],T=h[g+1][v],E=h[g+1][v+1];(g!==0||o>0)&&f.push(b,M,E),(g!==n-1||c<Math.PI)&&f.push(M,T,E)}this.setIndex(f),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new re(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Qe extends ke{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);const c=[],l=[],h=[],d=[],u=new N,f=new N,p=new N;for(let x=0;x<=n;x++){const m=o+x/n*a;for(let g=0;g<=i;g++){const v=g/i*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),l.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){const g=(i+1)*x+m-1,v=(i+1)*(x-1)+m-1,b=(i+1)*(x-1)+m,M=(i+1)*x+m;c.push(g,v,M),c.push(v,b,M)}this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qe(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Ma extends ke{constructor(t=new _a(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new N,c=new N,l=new ot;let h=new N;const d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(f,2));function x(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),v(),g()}function m(b){h=t.getPointAt(b/e,h);const M=o.normals[b],T=o.binormals[b];for(let E=0;E<=i;E++){const _=E/i*Math.PI*2,w=Math.sin(_),D=-Math.cos(_);c.x=D*M.x+w*T.x,c.y=D*M.y+w*T.y,c.z=D*M.z+w*T.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=e;b++)for(let M=1;M<=i;M++){const T=(i+1)*(b-1)+(M-1),E=(i+1)*b+(M-1),_=(i+1)*b+M,w=(i+1)*(b-1)+M;p.push(T,E,w),p.push(E,_,w)}}function v(){for(let b=0;b<=e;b++)for(let M=0;M<=i;M++)l.x=b/e,l.y=M/i,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ma(new hr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function ki(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(gc(i))i.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(gc(i[0])){const r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Je(s){const t={};for(let e=0;e<s.length;e++){const n=ki(s[e]);for(const i in n)t[i]=n[i]}return t}function gc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function hu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Vl(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const du={clone:ki,merge:Je};var uu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xi extends ws{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uu,this.fragmentShader=fu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ki(t.uniforms),this.uniformsGroups=hu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(i.value);break;case"v2":this.uniforms[n].value=new ot().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new we().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class pu extends xi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class mn extends ws{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class mu extends ws{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class gu extends ws{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Wl extends Ge{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Xl extends Wl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Jr=new Se,_c=new N,xc=new N;class _u{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gs,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;_c.setFromMatrixPosition(t.matrixWorld),e.position.copy(_c),xc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Jr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Jr,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;t.coordinateSystem===ps||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Jr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const qs=new N,Zs=new Xi,xn=new N;class Yl extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(qs,Zs,xn),xn.x===1&&xn.y===1&&xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qs,Zs,xn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(qs,Zs,xn),xn.x===1&&xn.y===1&&xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qs,Zs,xn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Qn=new N,vc=new ot,Mc=new ot;class je extends Yl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ms*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(as*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(as*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,vc,Mc),e.subVectors(Mc,vc)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(as*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class ql extends Yl{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class xu extends _u{constructor(){super(new ql(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dr extends Wl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new xu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Ii=-90,Ni=1;class qo extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new je(Ii,Ni,t,e);i.layers=this.layers,this.add(i);const r=new je(Ii,Ni,t,e);r.layers=this.layers,this.add(r);const o=new je(Ii,Ni,t,e);o.layers=this.layers,this.add(o);const a=new je(Ii,Ni,t,e);a.layers=this.layers,this.add(a);const c=new je(Ii,Ni,t,e);c.layers=this.layers,this.add(c);const l=new je(Ii,Ni,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class vu extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const Sc=new Se;class _r{constructor(t,e,n=0,i=1/0){this.ray=new Ll(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new la,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):de("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Sc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sc),this}intersectObject(t,e=!0,n=[]){return Zo(t,this,n,e),n.sort(yc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Zo(t[i],this,n,e);return n.sort(yc),n}}function yc(s,t){return s.distance-t.distance}function Zo(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Zo(r[o],t,e,!0)}}function wc(s,t,e,n){const i=Mu(n);switch(e){case _l:return s*t;case vl:return s*t/i.components*i.byteLength;case na:return s*t/i.components*i.byteLength;case mi:return s*t*2/i.components*i.byteLength;case ia:return s*t*2/i.components*i.byteLength;case xl:return s*t*3/i.components*i.byteLength;case wn:return s*t*4/i.components*i.byteLength;case sa:return s*t*4/i.components*i.byteLength;case js:case tr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case er:case nr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case mo:case _o:return Math.max(s,16)*Math.max(t,8)/4;case po:case go:return Math.max(s,8)*Math.max(t,8)/2;case xo:case vo:case So:case yo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Mo:case rr:case wo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case To:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Co:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Po:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Do:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Io:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case No:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Uo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Bo:case zo:case Go:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ho:case ko:return Math.ceil(s/4)*Math.ceil(t/4)*8;case or:case Vo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mu(s){switch(s){case sn:case fl:return{byteLength:1,components:1};case fs:case pl:case Tn:return{byteLength:2,components:1};case ta:case ea:return{byteLength:2,components:4};case En:case jo:case yn:return{byteLength:4,components:1};case ml:case gl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jo}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zl(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Su(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){const p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){const x=d[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var yu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wu=`#ifdef USE_ALPHAHASH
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
#endif`,bu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Eu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Au=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ru=`#ifdef USE_AOMAP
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
#endif`,Cu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pu=`#ifdef USE_BATCHING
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
#endif`,Lu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Du=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fu=`#ifdef USE_IRIDESCENCE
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
#endif`,Uu=`#ifdef USE_BUMPMAP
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
#endif`,Ou=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ku=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xu=`#define PI 3.141592653589793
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
} // validated`,Yu=`vec3 transformedNormal = objectNormal;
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
#endif`,qu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$u=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ku=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ju="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ju=`#ifdef USE_ENVMAP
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
#endif`,tf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ef=`#ifdef USE_ENVMAP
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
#endif`,nf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,of=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,af=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lf=`#ifdef USE_GRADIENTMAP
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
}`,hf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ff=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_f=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vf=`PhysicalMaterial material;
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
#endif`,Mf=`uniform sampler2D dfgLUT;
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
}`,Sf=`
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
#endif`,yf=`#if defined( RE_IndirectDiffuse )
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
#endif`,wf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ef=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Af=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Df=`#if defined( USE_POINTS_UV )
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
#endif`,If=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ff=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Of=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bf=`#ifdef USE_MORPHTARGETS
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
#endif`,zf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xf=`#ifdef USE_NORMALMAP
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
#endif`,Yf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$f=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ep=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,np=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ip=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ap=`float getShadowMask() {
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
}`,cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lp=`#ifdef USE_SKINNING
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
#endif`,hp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dp=`#ifdef USE_SKINNING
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
#endif`,up=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gp=`#ifdef USE_TRANSMISSION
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
#endif`,_p=`#ifdef USE_TRANSMISSION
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
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wp=`uniform sampler2D t2D;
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
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ep=`uniform float backgroundBlurriness;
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
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ap=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rp=`#include <common>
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
}`,Cp=`#if DEPTH_PACKING == 3200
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
}`,Pp=`#define DISTANCE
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
}`,Lp=`#define DISTANCE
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ip=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`uniform float scale;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,Up=`#include <common>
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
}`,Op=`uniform vec3 diffuse;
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
}`,Bp=`#define LAMBERT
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
}`,zp=`#define LAMBERT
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
}`,Gp=`#define MATCAP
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
}`,Hp=`#define MATCAP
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
}`,kp=`#define NORMAL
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
}`,Vp=`#define NORMAL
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
}`,Wp=`#define PHONG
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
}`,Xp=`#define PHONG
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
}`,Yp=`#define STANDARD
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
}`,qp=`#define STANDARD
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
}`,Zp=`#define TOON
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
}`,$p=`#define TOON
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
}`,Kp=`uniform float size;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,jp=`uniform vec3 color;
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
}`,t0=`uniform float rotation;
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
}`,e0=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:yu,alphahash_pars_fragment:wu,alphamap_fragment:bu,alphamap_pars_fragment:Eu,alphatest_fragment:Tu,alphatest_pars_fragment:Au,aomap_fragment:Ru,aomap_pars_fragment:Cu,batching_pars_vertex:Pu,batching_vertex:Lu,begin_vertex:Du,beginnormal_vertex:Iu,bsdfs:Nu,iridescence_fragment:Fu,bumpmap_pars_fragment:Uu,clipping_planes_fragment:Ou,clipping_planes_pars_fragment:Bu,clipping_planes_pars_vertex:zu,clipping_planes_vertex:Gu,color_fragment:Hu,color_pars_fragment:ku,color_pars_vertex:Vu,color_vertex:Wu,common:Xu,defaultnormal_vertex:Yu,displacementmap_pars_vertex:qu,displacementmap_vertex:Zu,emissivemap_fragment:$u,emissivemap_pars_fragment:Ku,colorspace_fragment:Ju,colorspace_pars_fragment:Qu,envmap_fragment:ju,envmap_common_pars_fragment:tf,envmap_pars_fragment:ef,envmap_pars_vertex:nf,envmap_physical_pars_fragment:pf,envmap_vertex:sf,fog_vertex:rf,fog_pars_vertex:of,fog_fragment:af,fog_pars_fragment:cf,gradientmap_pars_fragment:lf,lightmap_pars_fragment:hf,lights_lambert_fragment:df,lights_lambert_pars_fragment:uf,lights_pars_begin:ff,lights_toon_fragment:mf,lights_toon_pars_fragment:gf,lights_phong_fragment:_f,lights_phong_pars_fragment:xf,lights_physical_fragment:vf,lights_physical_pars_fragment:Mf,lights_fragment_begin:Sf,lights_fragment_maps:yf,lights_fragment_end:wf,lightprobes_pars_fragment:bf,logdepthbuf_fragment:Ef,logdepthbuf_pars_fragment:Tf,logdepthbuf_pars_vertex:Af,logdepthbuf_vertex:Rf,map_fragment:Cf,map_pars_fragment:Pf,map_particle_fragment:Lf,map_particle_pars_fragment:Df,metalnessmap_fragment:If,metalnessmap_pars_fragment:Nf,morphinstance_vertex:Ff,morphcolor_vertex:Uf,morphnormal_vertex:Of,morphtarget_pars_vertex:Bf,morphtarget_vertex:zf,normal_fragment_begin:Gf,normal_fragment_maps:Hf,normal_pars_fragment:kf,normal_pars_vertex:Vf,normal_vertex:Wf,normalmap_pars_fragment:Xf,clearcoat_normal_fragment_begin:Yf,clearcoat_normal_fragment_maps:qf,clearcoat_pars_fragment:Zf,iridescence_pars_fragment:$f,opaque_fragment:Kf,packing:Jf,premultiplied_alpha_fragment:Qf,project_vertex:jf,dithering_fragment:tp,dithering_pars_fragment:ep,roughnessmap_fragment:np,roughnessmap_pars_fragment:ip,shadowmap_pars_fragment:sp,shadowmap_pars_vertex:rp,shadowmap_vertex:op,shadowmask_pars_fragment:ap,skinbase_vertex:cp,skinning_pars_vertex:lp,skinning_vertex:hp,skinnormal_vertex:dp,specularmap_fragment:up,specularmap_pars_fragment:fp,tonemapping_fragment:pp,tonemapping_pars_fragment:mp,transmission_fragment:gp,transmission_pars_fragment:_p,uv_pars_fragment:xp,uv_pars_vertex:vp,uv_vertex:Mp,worldpos_vertex:Sp,background_vert:yp,background_frag:wp,backgroundCube_vert:bp,backgroundCube_frag:Ep,cube_vert:Tp,cube_frag:Ap,depth_vert:Rp,depth_frag:Cp,distance_vert:Pp,distance_frag:Lp,equirect_vert:Dp,equirect_frag:Ip,linedashed_vert:Np,linedashed_frag:Fp,meshbasic_vert:Up,meshbasic_frag:Op,meshlambert_vert:Bp,meshlambert_frag:zp,meshmatcap_vert:Gp,meshmatcap_frag:Hp,meshnormal_vert:kp,meshnormal_frag:Vp,meshphong_vert:Wp,meshphong_frag:Xp,meshphysical_vert:Yp,meshphysical_frag:qp,meshtoon_vert:Zp,meshtoon_frag:$p,points_vert:Kp,points_frag:Jp,shadow_vert:Qp,shadow_frag:jp,sprite_vert:t0,sprite_frag:e0},bt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Sn={basic:{uniforms:Je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Je([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Je([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new se(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Je([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Je([bt.points,bt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Je([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Je([bt.common,bt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Je([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Je([bt.sprite,bt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:Je([bt.common,bt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:Je([bt.lights,bt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Sn.physical={uniforms:Je([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const $s={r:0,b:0,g:0},n0=new Se,$l=new Yt;$l.set(-1,0,0,0,1,0,0,0,1);function i0(s,t,e,n,i,r){const o=new se(0);let a=i===!0?0:1,c,l,h=null,d=0,u=null;function f(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){const M=v.backgroundBlurriness>0;b=t.get(b,M)}return b}function p(v){let b=!1;const M=f(v);M===null?m(o,a):M&&M.isColor&&(m(M,1),b=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,b){const M=f(b);M&&M.isCubeTexture?(l===void 0&&(l=new A(new fe(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:ki(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(n0.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply($l),l.material.toneMapped=le.getTransfer(M.colorSpace)!==ge,(h!==M||d!==M.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new A(new pn(2,2),new xi({name:"BackgroundMaterial",uniforms:ki(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=le.getTransfer(M.colorSpace)!==ge,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,b){v.getRGB($s,Vl(s)),e.buffers.color.setClear($s.r,$s.g,$s.b,b,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,b=1){o.set(v),a=b,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:p,addToRenderList:x,dispose:g}}function s0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,o=!1;function a(L,O,V,P,G){let Y=!1;const k=d(L,P,V,O);r!==k&&(r=k,l(r.object)),Y=f(L,P,V,G),Y&&p(L,P,V,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,M(L,O,V,P),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return s.createVertexArray()}function l(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function d(L,O,V,P){const G=P.wireframe===!0;let Y=n[O.id];Y===void 0&&(Y={},n[O.id]=Y);const k=L.isInstancedMesh===!0?L.id:0;let it=Y[k];it===void 0&&(it={},Y[k]=it);let X=it[V.id];X===void 0&&(X={},it[V.id]=X);let Q=X[G];return Q===void 0&&(Q=u(c()),X[G]=Q),Q}function u(L){const O=[],V=[],P=[];for(let G=0;G<e;G++)O[G]=0,V[G]=0,P[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:P,object:L,attributes:{},index:null}}function f(L,O,V,P){const G=r.attributes,Y=O.attributes;let k=0;const it=V.getAttributes();for(const X in it)if(it[X].location>=0){const et=G[X];let At=Y[X];if(At===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(At=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(At=L.instanceColor)),et===void 0||et.attribute!==At||At&&et.data!==At.data)return!0;k++}return r.attributesNum!==k||r.index!==P}function p(L,O,V,P){const G={},Y=O.attributes;let k=0;const it=V.getAttributes();for(const X in it)if(it[X].location>=0){let et=Y[X];et===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(et=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(et=L.instanceColor));const At={};At.attribute=et,et&&et.data&&(At.data=et.data),G[X]=At,k++}r.attributes=G,r.attributesNum=k,r.index=P}function x(){const L=r.newAttributes;for(let O=0,V=L.length;O<V;O++)L[O]=0}function m(L){g(L,0)}function g(L,O){const V=r.newAttributes,P=r.enabledAttributes,G=r.attributeDivisors;V[L]=1,P[L]===0&&(s.enableVertexAttribArray(L),P[L]=1),G[L]!==O&&(s.vertexAttribDivisor(L,O),G[L]=O)}function v(){const L=r.newAttributes,O=r.enabledAttributes;for(let V=0,P=O.length;V<P;V++)O[V]!==L[V]&&(s.disableVertexAttribArray(V),O[V]=0)}function b(L,O,V,P,G,Y,k){k===!0?s.vertexAttribIPointer(L,O,V,G,Y):s.vertexAttribPointer(L,O,V,P,G,Y)}function M(L,O,V,P){x();const G=P.attributes,Y=V.getAttributes(),k=O.defaultAttributeValues;for(const it in Y){const X=Y[it];if(X.location>=0){let Q=G[it];if(Q===void 0&&(it==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),it==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){const et=Q.normalized,At=Q.itemSize,Bt=t.get(Q);if(Bt===void 0)continue;const Z=Bt.buffer,st=Bt.type,dt=Bt.bytesPerElement,Ct=st===s.INT||st===s.UNSIGNED_INT||Q.gpuType===jo;if(Q.isInterleavedBufferAttribute){const lt=Q.data,Pt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,_e=Q.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Ht=0;Ht<X.locationSize;Ht++)g(X.location+Ht,lt.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ht=0;Ht<X.locationSize;Ht++)m(X.location+Ht);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Ht=0;Ht<X.locationSize;Ht++)b(X.location+Ht,At/X.locationSize,st,et,Pt*dt,(_e+At/X.locationSize*Ht)*dt,Ct)}else{if(Q.isInstancedBufferAttribute){for(let lt=0;lt<X.locationSize;lt++)g(X.location+lt,Q.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let lt=0;lt<X.locationSize;lt++)m(X.location+lt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let lt=0;lt<X.locationSize;lt++)b(X.location+lt,At/X.locationSize,st,et,At*dt,At/X.locationSize*lt*dt,Ct)}}else if(k!==void 0){const et=k[it];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(X.location,et);break;case 3:s.vertexAttrib3fv(X.location,et);break;case 4:s.vertexAttrib4fv(X.location,et);break;default:s.vertexAttrib1fv(X.location,et)}}}}v()}function T(){D();for(const L in n){const O=n[L];for(const V in O){const P=O[V];for(const G in P){const Y=P[G];for(const k in Y)h(Y[k].object),delete Y[k];delete P[G]}}delete n[L]}}function E(L){if(n[L.id]===void 0)return;const O=n[L.id];for(const V in O){const P=O[V];for(const G in P){const Y=P[G];for(const k in Y)h(Y[k].object),delete Y[k];delete P[G]}}delete n[L.id]}function _(L){for(const O in n){const V=n[O];for(const P in V){const G=V[P];if(G[L.id]===void 0)continue;const Y=G[L.id];for(const k in Y)h(Y[k].object),delete Y[k];delete G[L.id]}}}function w(L){for(const O in n){const V=n[O],P=L.isInstancedMesh===!0?L.id:0,G=V[P];if(G!==void 0){for(const Y in G){const k=G[Y];for(const it in k)h(k[it].object),delete k[it];delete G[Y]}delete V[P],Object.keys(V).length===0&&delete n[O]}}}function D(){C(),o=!0,r!==i&&(r=i,l(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:D,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function r0(s,t,e){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(s.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function o0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(_){return!(_!==wn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const w=_===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==sn&&_!==yn&&!w&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(kt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:M,maxSamples:T,samples:E}}function a0(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Mn,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?h(null):l();else{const v=r?0:n,b=v*4;let M=g.clippingState||null;c.value=M,M=h(p,u,b,f);for(let T=0;T!==b;++T)M[T]=e[T];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=c.value,p!==!0||m===null){const g=f+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,M=f;b!==x;++b,M+=4)o.copy(d[b]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}class Sa extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Dl(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new fe(5,5,5),r=new xi({name:"CubemapFromEquirect",uniforms:ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Ui});r.uniforms.tEquirect.value=e;const o=new A(i,r),a=e.minFilter;return e.minFilter===ti&&(e.minFilter=Te),new qo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}const bc=256,c0=3,l0=20,Kl=256,Jl=16,h0=3,d0=new N,u0=new se;class ur{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qo(1,10,null),this._boxMesh=new A(new fe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=d0}=r,c=this._renderer;this._setSize(o);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(u0));const m=new qo(n,i,h);return m.position.copy(a),m.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ac(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bc,bl(t))}_fromTexture(t,e){t.mapping===Bi||t.mapping===us?this._setSize(t.image.length===0?bc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Ec(t,!1,!1),n=Math.log2(t)-c0;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ec(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Bi||t.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ac()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tc()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=f0(),this._integrationMaterial=p0());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Jl);for(let o=0;o<=n;o++){const a=ur.lodToRoughness(o,n);if(o>n-h0)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{const c=a>0?Math.log2(e)+.5*Math.log2(6/(Kl*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=m0());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}}function Ec(s,t,e){return new Sa(s,{minFilter:ti,generateMipmaps:t,type:Tn,colorSpace:ar,depthBuffer:e})}function bs(s,t,e){return new xi({name:s,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:tn,blending:Ui,depthTest:!1,depthWrite:!1})}function f0(){return bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kl}u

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
	`)}function p0(){return bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jl}},`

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
	`)}function m0(){return bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${l0}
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
	`)}function Tc(){return bs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ac(){return bs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function g0(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===br||f===Er)if(t.has(u)){const p=t.get(u).texture;return a(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const x=new Sa(p.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",l),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,p=f===br||f===Er,x=f===Bi||f===us;if(p||x){let m=e.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new ur(s)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{const v=u.image;return p&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new ur(s)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===br?u.mapping=Bi:f===Er&&(u.mapping=us),u}function c(u){let f=0;const p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function l(u){const f=u.target;f.removeEventListener("dispose",l);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function _0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ir("WebGLRenderer: "+n+" extension not supported."),i}}}function x0(s,t,e,n){const i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);const x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){const x=p.attributes;for(const m in x)t.update(x[m],s.ARRAY_BUFFER)}function d(p){const x=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const v=x!==null?x.array.length:m.array.length/3-1,b=m.count>=65535?Pl:Cl,M=new b(Math.ceil(v/3)*6,1),T=M.array;if(x!==null){const _=x.array;g=x.version;for(let w=0,D=0;w<v;w+=3){const C=_[w+0],L=_[w+1],O=_[w+2];T[D++]=C,T[D++]=L,T[D++]=L,T[D++]=O,T[D++]=O,T[D++]=C}}else{g=m.version;for(let _=0,w=0;_<v;_+=3){const D=_+0,C=_+1,L=_+2;T[w++]=D,T[w++]=C,T[w++]=C,T[w++]=L,T[w++]=L,T[w++]=D}}M.version=g;const E=r.get(p);E&&t.remove(E),r.set(p,M)}function u(p){const x=r.get(p);if(x){const m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(const p in i){const x=i[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function v0(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){s.drawElements(n,u,r,d*o),e.update(u,n,1)}function l(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function M0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:de("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function S0(s,t,e){const n=new WeakMap,i=new we;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let D=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let M=a.attributes.position.count*b,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const E=new Float32Array(M*T*4*d),_=new Al(E,M,T,d);_.type=yn,_.needsUpdate=!0;const w=b*4;for(let C=0;C<d;C++){const L=m[C],O=g[C],V=v[C],P=M*T*4*C;for(let G=0;G<L.count;G++){const Y=G*w;f===!0&&(i.fromBufferAttribute(L,G),E[P+Y+0]=i.x,E[P+Y+1]=i.y,E[P+Y+2]=i.z,E[P+Y+3]=0),p===!0&&(i.fromBufferAttribute(O,G),E[P+Y+4]=i.x,E[P+Y+5]=i.y,E[P+Y+6]=i.z,E[P+Y+7]=0),x===!0&&(i.fromBufferAttribute(V,G),E[P+Y+8]=i.x,E[P+Y+9]=i.y,E[P+Y+10]=i.z,E[P+Y+11]=V.itemSize===4?i.w:1)}}u={count:d,texture:_,size:new ot(M,T)},n.set(a,u),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];const p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function y0(s,t,e,n,i){let r=new WeakMap;function o(l){const h=i.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const w0={[ol]:"LINEAR_TONE_MAPPING",[al]:"REINHARD_TONE_MAPPING",[cl]:"CINEON_TONE_MAPPING",[Qo]:"ACES_FILMIC_TONE_MAPPING",[hl]:"AGX_TONE_MAPPING",[dl]:"NEUTRAL_TONE_MAPPING",[ll]:"CUSTOM_TONE_MAPPING"};function b0(s,t,e,n,i,r){const o=new bn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null,l=null;const h=new ke;h.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ee([0,2,0,0,2,0],2));const d=new pu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new A(h,d),f=new ql(-1,1,1,-1,0,1);let p=null,x=null,m=!1,g,v=null,b=[],M=!1;this.setSize=function(T,E){o.setSize(T,E),a!==null&&a.setSize(T,E),c!==null&&c.setSize(T,E);for(let _=0;_<b.length;_++){const w=b[_];w.setSize&&w.setSize(T,E)}},this.setEffects=function(T){b=T,M=b.length>0&&b[0].isRenderPass===!0;const E=o.width,_=o.height;b.length>0&&a===null&&(a=new bn(E,_,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),c=new bn(E,_,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));const w=i===!0&&b.some(D=>D.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&l===null&&(l=new Gi(E,_),r===!0&&(l.format=ei,l.type=zi)),o.dispose(),o.depthTexture=w?l:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let D=0;D<b.length;D++){const C=b[D];C.setSize&&C.setSize(E,_),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(T,E){if(m||T.toneMapping===Gn&&b.length===0)return!1;if(v=E,E!==null){const _=E.width,w=E.height;(o.width!==_||o.height!==w)&&this.setSize(_,w)}return M===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=Gn,!0},this.hasRenderPass=function(){return M},this.end=function(T,E){T.toneMapping=g,m=!0;let _=o,w=a;for(let D=0;D<b.length;D++){const C=b[D];C.enabled!==!1&&(C.render(T,w,_,E),C.needsSwap!==!1&&(_=w,w=w===a?c:a))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,d.defines={},le.getTransfer(p)===ge&&(d.defines.SRGB_TRANSFER="");const D=w0[x];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(v),T.render(u,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const Ql=new Ze,jl=new Gi(1,1),th=new Il(1),eh=new Al,nh=new pd,ih=new Dl,Rc=[],Cc=[],Pc=new Float32Array(16),Lc=new Float32Array(9),Dc=new Float32Array(4);function Yi(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Rc[i];if(r===void 0&&(r=new Float32Array(i),Rc[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ie(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ne(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function xr(s,t){let e=Cc[t];e===void 0&&(e=new Int32Array(t),Cc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function E0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function T0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2fv(this.addr,t),Ne(e,t)}}function A0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;s.uniform3fv(this.addr,t),Ne(e,t)}}function R0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4fv(this.addr,t),Ne(e,t)}}function C0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ie(e,n))return;Dc.set(n),s.uniformMatrix2fv(this.addr,!1,Dc),Ne(e,n)}}function P0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ie(e,n))return;Lc.set(n),s.uniformMatrix3fv(this.addr,!1,Lc),Ne(e,n)}}function L0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ie(e,n))return;Pc.set(n),s.uniformMatrix4fv(this.addr,!1,Pc),Ne(e,n)}}function D0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function I0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2iv(this.addr,t),Ne(e,t)}}function N0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3iv(this.addr,t),Ne(e,t)}}function F0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4iv(this.addr,t),Ne(e,t)}}function U0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function O0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2uiv(this.addr,t),Ne(e,t)}}function B0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3uiv(this.addr,t),Ne(e,t)}}function z0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4uiv(this.addr,t),Ne(e,t)}}function vr(s){return s.version===0&&(s.compareFunction=yl,s.needsUpdate=!0),s}function G0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=vr(jl):r=Ql,e.setTexture2D(t||r,i)}function H0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||nh,i)}function k0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=vr(th):r=ih,e.setTextureCube(t||r,i)}function V0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||eh,i)}function W0(s){switch(s){case 5126:return E0;case 35664:return T0;case 35665:return A0;case 35666:return R0;case 35674:return C0;case 35675:return P0;case 35676:return L0;case 5124:case 35670:return D0;case 35667:case 35671:return I0;case 35668:case 35672:return N0;case 35669:case 35673:return F0;case 5125:return U0;case 36294:return O0;case 36295:return B0;case 36296:return z0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return H0;case 35680:case 36300:case 36308:case 36293:return k0;case 36289:case 36303:case 36311:case 36292:return V0}}function X0(s,t){s.uniform1fv(this.addr,t)}function Y0(s,t){const e=Yi(t,this.size,2);s.uniform2fv(this.addr,e)}function q0(s,t){const e=Yi(t,this.size,3);s.uniform3fv(this.addr,e)}function Z0(s,t){const e=Yi(t,this.size,4);s.uniform4fv(this.addr,e)}function $0(s,t){const e=Yi(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function K0(s,t){const e=Yi(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function J0(s,t){const e=Yi(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Q0(s,t){s.uniform1iv(this.addr,t)}function j0(s,t){s.uniform2iv(this.addr,t)}function tm(s,t){s.uniform3iv(this.addr,t)}function em(s,t){s.uniform4iv(this.addr,t)}function nm(s,t){s.uniform1uiv(this.addr,t)}function im(s,t){s.uniform2uiv(this.addr,t)}function sm(s,t){s.uniform3uiv(this.addr,t)}function rm(s,t){s.uniform4uiv(this.addr,t)}function om(s,t,e){const n=this.cache,i=t.length,r=xr(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=vr(jl):o=Ql;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function am(s,t,e){const n=this.cache,i=t.length,r=xr(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||nh,r[o])}function cm(s,t,e){const n=this.cache,i=t.length,r=xr(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=vr(th):o=ih;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function lm(s,t,e){const n=this.cache,i=t.length,r=xr(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||eh,r[o])}function hm(s){switch(s){case 5126:return X0;case 35664:return Y0;case 35665:return q0;case 35666:return Z0;case 35674:return $0;case 35675:return K0;case 35676:return J0;case 5124:case 35670:return Q0;case 35667:case 35671:return j0;case 35668:case 35672:return tm;case 35669:case 35673:return em;case 5125:return nm;case 36294:return im;case 36295:return sm;case 36296:return rm;case 35678:case 36198:case 36298:case 36306:case 35682:return om;case 35679:case 36299:case 36307:return am;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return lm}}class dm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=W0(e.type)}}class um{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hm(e.type)}}class fm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Qr=/(\w+)(\])?(\[|\.)?/g;function Ic(s,t){s.seq.push(t),s.map[t.id]=t}function pm(s,t,e){const n=s.name,i=n.length;for(Qr.lastIndex=0;;){const r=Qr.exec(n),o=Qr.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Ic(e,l===void 0?new dm(a,s,t):new um(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new fm(a),Ic(e,d)),e=d}}}class sr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);pm(a,c,this)}const i=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Nc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const mm=37297;let gm=0;function _m(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Fc=new Yt;function xm(s){le._getMatrix(Fc,le.workingColorSpace,s);const t=`mat3( ${Fc.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(s)){case cr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Uc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+_m(s.getShaderSource(t),a)}else return r}function vm(s,t){const e=xm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Mm={[ol]:"Linear",[al]:"Reinhard",[cl]:"Cineon",[Qo]:"ACESFilmic",[hl]:"AgX",[dl]:"Neutral",[ll]:"Custom"};function Sm(s,t){const e=Mm[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ks=new N;function ym(){le.getLuminanceCoefficients(Ks);const s=Ks.x.toFixed(4),t=Ks.y.toFixed(4),e=Ks.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rs).join(`
`)}function bm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Em(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function rs(s){return s!==""}function Oc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Tm=/^[ \t]*#include +<([\w\d./]+)>/gm;function $o(s){return s.replace(Tm,Am)}function Am(s,t){const e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $o(e)}const Rm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zc(s){return s.replace(Rm,Cm)}function Cm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Gc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}const Pm={[Qs]:"SHADOWMAP_TYPE_PCF",[is]:"SHADOWMAP_TYPE_VSM"};function Lm(s){return Pm[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Dm={[us]:"ENVMAP_MODE_REFRACTION"};function Im(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Dm[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Nm={[rl]:"ENVMAP_BLENDING_MULTIPLY",[Dh]:"ENVMAP_BLENDING_MIX",[Ih]:"ENVMAP_BLENDING_ADD"};function Fm(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Nm[s.combine]||"ENVMAP_BLENDING_NONE"}function Um(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Lm(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Im(e),d=Fm(e),u=wm(e),f=bm(r),p=i.createProgram();let x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(rs).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(rs).join(`
`),m.length>0&&(m+=`
`)):(x=[Gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rs).join(`
`),m=[Gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gn?"#define TONE_MAPPING":"",e.toneMapping!==Gn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Gn?Sm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,vm("linearToOutputTexel",e.outputColorSpace),ym(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rs).join(`
`)),o=$o(o),o=Oc(o,e),o=Bc(o,e),a=$o(a),a=Oc(a,e),a=Bc(a,e),o=zc(o),a=zc(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Wa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=g+x+o,b=g+m+a,M=Nc(i,i.VERTEX_SHADER,v),T=Nc(i,i.FRAGMENT_SHADER,b);i.attachShader(p,M),i.attachShader(p,T),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function E(C){if(s.debug.checkShaderErrors){const L=i.getProgramInfoLog(p)||"",O=i.getShaderInfoLog(M)||"",V=i.getShaderInfoLog(T)||"",P=L.trim(),G=O.trim(),Y=V.trim();let k=!0,it=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,T);else{const X=Uc(i,M,"vertex"),Q=Uc(i,T,"fragment");de("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+X+`
`+Q)}else P!==""?kt("WebGLProgram: Program Info Log:",P):(G===""||Y==="")&&(it=!1);it&&(C.diagnostics={runnable:k,programLog:P,vertexShader:{log:G,prefix:x},fragmentShader:{log:Y,prefix:m}})}i.deleteShader(M),i.deleteShader(T),_=new sr(i,p),w=Em(i,p)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(p,mm)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gm++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}let Om=0;class Bm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new zm(t),e.set(t,n)),n}}class zm{constructor(t){this.id=Om++,this.code=t,this.usedTimes=0}}function Gm(s){return s===mi||s===rr||s===or}function Hm(s,t,e,n,i,r){const o=new la,a=new Bm,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,w,D,C,L,O){const V=C.fog,P=L.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||G,Y),it=u[_.type];let X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&kt("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));const Q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,et=Q!==void 0?Q.length:0;let At=0;P.morphAttributes.position!==void 0&&(At=1),P.morphAttributes.normal!==void 0&&(At=2),P.morphAttributes.color!==void 0&&(At=3);let Bt,Z,st,dt;if(it){const wt=Sn[it];Bt=wt.vertexShader,Z=wt.fragmentShader}else{Bt=_.vertexShader,Z=_.fragmentShader;const wt=a.getVertexShaderStage(_),me=a.getFragmentShaderStage(_);a.update(_,wt,me),st=wt.id,dt=me.id}const Ct=s.getRenderTarget(),lt=s.state.buffers.depth.getReversed(),Pt=L.isInstancedMesh===!0,_e=L.isBatchedMesh===!0,Ht=!!_.map,Qt=!!_.matcap,ne=!!k,tt=ne&&k.isPMREMTexture===!0,mt=!!_.aoMap,ut=!!_.lightMap,Rt=!!_.bumpMap&&_.wireframe===!1,yt=!!_.normalMap,Zt=!!_.displacementMap,Ut=!!_.emissiveMap,ie=!!_.metalnessMap,oe=!!_.roughnessMap,ue=_.anisotropy>0,U=_.clearcoat>0,Ae=_.diffuseRoughness>0,te=_.dispersion>0,xe=_.retroreflectivity>0,vt=_.iridescence>0,Ee=_.sheen>0,Gt=_.transmission>0,Vt=ue&&!!_.anisotropyMap,R=U&&!!_.clearcoatMap,S=U&&!!_.clearcoatNormalMap,z=U&&!!_.clearcoatRoughnessMap,at=Ae&&!!_.diffuseRoughnessMap,j=vt&&!!_.iridescenceMap,ft=vt&&!!_.iridescenceThicknessMap,Mt=Ee&&!!_.sheenColorMap,$=Ee&&!!_.sheenRoughnessMap,K=!!_.specularMap,gt=!!_.specularColorMap,I=!!_.specularIntensityMap,J=Gt&&!!_.transmissionMap,q=Gt&&!!_.thicknessMap,_t=!!_.gradientMap,ht=!!_.alphaMap,pt=_.alphaTest>0,Ot=!!_.alphaHash,Kt=!!_.extensions;let ct=Gn;_.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(ct=s.toneMapping);const zt=tt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,$t={shaderID:it,shaderType:_.type,shaderName:_.name,vertexShader:Bt,fragmentShader:Z,defines:_.defines,customVertexShaderID:st,customFragmentShaderID:dt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:_e,batchingColor:_e&&L._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&L.instanceColor!==null,instancingMorph:Pt&&L.morphTexture!==null,outputColorSpace:Ct===null?s.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ht,matcap:Qt,envMap:ne,envMapMode:ne&&k.mapping,envMapPMREM:tt,envMapMaxLod:tt?zt.length-1:null,envMapSize:tt?zt[0].width:null,aoMap:mt,lightMap:ut,bumpMap:Rt,normalMap:yt,displacementMap:Zt,emissiveMap:Ut,normalMapObjectSpace:yt&&_.normalMapType===Uh,normalMapTangentSpace:yt&&_.normalMapType===Wo,packedNormalMap:yt&&_.normalMapType===Wo&&Gm(_.normalMap.format),metalnessMap:ie,roughnessMap:oe,anisotropy:ue,anisotropyMap:Vt,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:z,diffuseRoughness:Ae,diffuseRoughnessMap:at,dispersion:te,retroreflection:xe,iridescence:vt,iridescenceMap:j,iridescenceThicknessMap:ft,sheen:Ee,sheenColorMap:Mt,sheenRoughnessMap:$,specularMap:K,specularColorMap:gt,specularIntensityMap:I,transmission:Gt,transmissionMap:J,thicknessMap:q,gradientMap:_t,opaque:_.transparent===!1&&_.blending===os&&_.alphaToCoverage===!1,alphaMap:ht,alphaTest:pt,alphaHash:Ot,combine:_.combine,mapUv:Ht&&f(_.map.channel),aoMapUv:mt&&f(_.aoMap.channel),lightMapUv:ut&&f(_.lightMap.channel),bumpMapUv:Rt&&f(_.bumpMap.channel),normalMapUv:yt&&f(_.normalMap.channel),displacementMapUv:Zt&&f(_.displacementMap.channel),emissiveMapUv:Ut&&f(_.emissiveMap.channel),metalnessMapUv:ie&&f(_.metalnessMap.channel),roughnessMapUv:oe&&f(_.roughnessMap.channel),anisotropyMapUv:Vt&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(_.sheenRoughnessMap.channel),specularMapUv:K&&f(_.specularMap.channel),specularColorMapUv:gt&&f(_.specularColorMap.channel),specularIntensityMapUv:I&&f(_.specularIntensityMap.channel),transmissionMapUv:J&&f(_.transmissionMap.channel),thicknessMapUv:q&&f(_.thicknessMap.channel),alphaMapUv:ht&&f(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(yt||ue),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Ht||ht),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&yt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:lt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:At,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:O.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:ct,decodeVideoTexture:Ht&&_.map.isVideoTexture===!0&&le.getTransfer(_.map.colorSpace)===ge,decodeVideoTextureEmissive:Ut&&_.emissiveMap.isVideoTexture===!0&&le.getTransfer(_.emissiveMap.colorSpace)===ge,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Pe,flipSided:_.side===tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Kt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&_.extensions.multiDraw===!0||_e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return $t.vertexUv1s=c.has(1),$t.vertexUv2s=c.has(2),$t.vertexUv3s=c.has(3),c.clear(),$t}function x(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const D in _.defines)w.push(D),w.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(m(w,_),g(w,_),w.push(s.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){const w=u[_.type];let D;if(w){const C=Sn[w];D=du.clone(C.uniforms)}else D=_.uniforms;return D}function b(_,w){let D=h.get(w);return D!==void 0?++D.usedTimes:(D=new Um(s,w,_,i),l.push(D),h.set(w,D)),D}function M(_){if(--_.usedTimes===0){const w=l.indexOf(_);l[w]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){a.remove(_)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:E}}function km(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Vm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Hc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function kc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,x,m,g){let v=s[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},s[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=p,v.materialVariant=o(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=g),t++,v}function c(u,f,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);const b=a(u,f,p,x,m,g);p.transmission>0?n.push(b):p.transparent===!0?i.push(b):e.push(b)}function l(u,f,p,x,m,g){const v=a(u,f,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||Vm),n.length>1&&n.sort(f||Hc),i.length>1&&i.sort(f||Hc)}function d(){for(let u=t,f=s.length;u<f;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:d,sort:h}}function Wm(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new kc,s.set(n,[o])):i>=r.length?(o=new kc,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Xm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new se};break;case"SpotLight":e={position:new N,direction:new N,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function Ym(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let qm=0;function Zm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function $m(s){const t=new Xm,e=Ym(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const i=new N,r=new Se,o=new Se;function a(l){let h=0,d=0,u=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,v=0,b=0,M=0,T=0,E=0,_=0,w=0,D=0,C=0;l.sort(Zm);for(let O=0,V=l.length;O<V;O++){const P=l[O],G=P.color,Y=P.intensity,k=P.distance;let it=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===mi?it=P.shadow.map.texture:it=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=G.r*Y,d+=G.g*Y,u+=G.b*Y;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],Y);C++}else if(P.isSunLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Q=P.shadow,et=e.get(P);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[p]=et,n.sunShadowMap[p]=it;const At=Q.getViewportCount();for(let Bt=0;Bt<At;Bt++)n.sunShadowMatrix[x+Bt]=Q.getMatrix(Bt),n.sunShadowCascade[x+Bt]=Q._cascadeData[Bt];x+=At,p++}n.sun[f]=X,f++}else if(P.isDirectionalLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Q=P.shadow,et=e.get(P);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize=Q.mapSize,n.directionalShadow[m]=et,n.directionalShadowMap[m]=it,n.directionalShadowMatrix[m]=P.shadow.matrix,T++}n.directional[m]=X,m++}else if(P.isSpotLight){const X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(G).multiplyScalar(Y),X.distance=k,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[v]=X;const Q=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,Q.updateMatrices(P),P.castShadow&&D++),n.spotLightMatrix[v]=Q.matrix,P.castShadow){const et=e.get(P);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize=Q.mapSize,n.spotShadow[v]=et,n.spotShadowMap[v]=it,_++}v++}else if(P.isRectAreaLight){const X=t.get(P);X.color.copy(G).multiplyScalar(Y),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=X,b++}else if(P.isPointLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const Q=P.shadow,et=e.get(P);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize=Q.mapSize,et.shadowCameraNear=Q.camera.near,et.shadowCameraFar=Q.camera.far,n.pointShadow[g]=et,n.pointShadowMap[g]=it,n.pointShadowMatrix[g]=P.shadow.matrix,E++}n.point[g]=X,g++}else if(P.isHemisphereLight){const X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(Y),X.groundColor.copy(P.groundColor).multiplyScalar(Y),n.hemi[M]=X,M++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const L=n.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==b||L.hemiLength!==M||L.numSunShadows!==p||L.numDirectionalShadows!==T||L.numPointShadows!==E||L.numSpotShadows!==_||L.numSpotMaps!==w||L.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=b,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=C,L.sunLength=f,L.directionalLength=m,L.pointLength=g,L.spotLength=v,L.rectAreaLength=b,L.hemiLength=M,L.numSunShadows=p,L.numDirectionalShadows=T,L.numPointShadows=E,L.numSpotShadows=_,L.numSpotMaps=w,L.numLightProbes=C,n.version=qm++)}function c(l,h){let d=0,u=0,f=0,p=0,x=0,m=0;const g=h.matrixWorldInverse;for(let v=0,b=l.length;v<b;v++){const M=l[v];if(M.isSunLight){const T=n.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),d++}else if(M.isDirectionalLight){const T=n.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),u++}else if(M.isSpotLight){const T=n.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const T=n.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){const T=n.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const T=n.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function Vc(s){const t=new $m(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function c(){t.setup(e),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Km(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Vc(s),t.set(i,[a])):r>=o.length?(a=new Vc(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Jm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qm=`uniform sampler2D shadow_pass;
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
}`,jm=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],tg=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Wc=new Se,ts=new N,jr=new N;function eg(s,t,e){let n=new gs;const i=new ot,r=new ot,o=new we,a=new mu,c=new gu,l={},h=e.maxTextureSize,d={[pi]:tn,[tn]:pi,[Pe]:Pe},u=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Jm,fragmentShader:Qm}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new ke;p.setAttribute("position",new fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new A(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qs;let g=this.type;this.render=function(E,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===fh&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qs);const D=s.getRenderTarget(),C=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Ui),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const V=g!==this.type;V&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(G=>G.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,G=E.length;P<G;P++){const Y=E[P],k=Y.shadow;if(k===void 0){kt("WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const it=k.getFrameExtents();i.multiply(it),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/it.x),i.x=r.x*it.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/it.y),i.y=r.y*it.y,k.mapSize.y=r.y));const X=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||V===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===is){if(Y.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new bn(i.x,i.y,{format:mi,type:Tn,minFilter:Te,magFilter:Te,generateMipmaps:!1}),k.map.texture.name=Y.name+".shadowMap",k.map.depthTexture=new Gi(i.x,i.y,yn),k.map.depthTexture.name=Y.name+".shadowMapDepth",k.map.depthTexture.format=ni,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ze,k.map.depthTexture.magFilter=ze}else Y.isPointLight?(k.map=new Sa(i.x),k.map.depthTexture=new Il(i.x,En)):(k.map=new bn(i.x,i.y),k.map.depthTexture=new Gi(i.x,i.y,En)),k.map.depthTexture.name=Y.name+".shadowMap",k.map.depthTexture.format=ni,this.type===Qs?(k.map.depthTexture.compareFunction=X?Sl:Ml,k.map.depthTexture.minFilter=Te,k.map.depthTexture.magFilter=Te):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ze,k.map.depthTexture.magFilter=ze);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);const Q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();Y.isPointLight!==!0&&k.updateMatrices(Y,w);const et=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let At=0;At<Q;At++){const Bt=k.getCamera(At);if(Y.isPointLight){const Z=k.camera,st=k.matrix,dt=Y.distance||Z.far;dt!==Z.far&&(Z.far=dt,Z.updateProjectionMatrix()),ts.setFromMatrixPosition(Y.matrixWorld),Z.position.copy(ts),jr.copy(Z.position),jr.add(jm[At]),Z.up.copy(tg[At]),Z.lookAt(jr),Z.updateMatrixWorld(),st.makeTranslation(-ts.x,-ts.y,-ts.z),Wc.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Wc,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,At),s.clear();else{At===0&&(s.setRenderTarget(k.map),s.clear());const Z=k.getViewport(At);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),O.viewport(o)}n=k.getFrustum(At),M(_,w,Bt,Y,et,this.type)}k.isPointLightShadow!==!0&&this.type===is&&v(k,w),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(D,C,L)};function v(E,_){const w=t.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new bn(i.x,i.y,{format:mi,type:Tn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(_,null,w,u,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(_,null,w,f,x,null)}function b(E,_,w,D){let C=null;const L=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)C=L;else if(C=w.isPointLight===!0?c:a,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const O=C.uuid,V=_.uuid;let P=l[O];P===void 0&&(P={},l[O]=P);let G=P[V];G===void 0&&(G=C.clone(),P[V]=G,_.addEventListener("dispose",T)),C=G}if(C.visible=_.visible,C.wireframe=_.wireframe,D===is?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:d[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const O=s.properties.get(C);O.light=w}return C}function M(E,_,w,D,C,L){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===is)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);const P=t.update(E),G=E.material;if(Array.isArray(G)){const Y=P.groups;for(let k=0,it=Y.length;k<it;k++){const X=Y[k],Q=G[X.materialIndex];if(Q&&Q.visible){const et=b(E,Q,D,L);E.onBeforeShadow(s,E,_,w,P,et,X),s.renderBufferDirect(w,null,P,et,E,X),E.onAfterShadow(s,E,_,w,P,et,X)}}}else if(G.visible){const Y=b(E,G,D,L);E.onBeforeShadow(s,E,_,w,P,Y,null),s.renderBufferDirect(w,null,P,Y,E,null),E.onAfterShadow(s,E,_,w,P,Y,null)}}const V=E.children;for(let P=0,G=V.length;P<G;P++)M(V[P],_,w,D,C,L)}function T(E){E.target.removeEventListener("dispose",T);for(const w in l){const D=l[w],C=E.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function ng(s,t){function e(){let I=!1;const J=new we;let q=null;const _t=new we(0,0,0,0);return{setMask:function(ht){q!==ht&&!I&&(s.colorMask(ht,ht,ht,ht),q=ht)},setLocked:function(ht){I=ht},setClear:function(ht,pt,Ot,Kt,ct){ct===!0&&(ht*=Kt,pt*=Kt,Ot*=Kt),J.set(ht,pt,Ot,Kt),_t.equals(J)===!1&&(s.clearColor(ht,pt,Ot,Kt),_t.copy(J))},reset:function(){I=!1,q=null,_t.set(-1,0,0,0)}}}function n(){let I=!1,J=!1,q=null,_t=null,ht=null;return{setReversed:function(pt){if(J!==pt){const Ot=t.get("EXT_clip_control");pt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),J=pt;const Kt=ht;ht=null,this.setClear(Kt)}},getReversed:function(){return J},setTest:function(pt){pt?lt(s.DEPTH_TEST):Pt(s.DEPTH_TEST)},setMask:function(pt){q!==pt&&!I&&(s.depthMask(pt),q=pt)},setFunc:function(pt){if(J&&(pt=qh[pt]),_t!==pt){switch(pt){case so:s.depthFunc(s.NEVER);break;case ro:s.depthFunc(s.ALWAYS);break;case oo:s.depthFunc(s.LESS);break;case ds:s.depthFunc(s.LEQUAL);break;case ao:s.depthFunc(s.EQUAL);break;case co:s.depthFunc(s.GEQUAL);break;case lo:s.depthFunc(s.GREATER);break;case ho:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_t=pt}},setLocked:function(pt){I=pt},setClear:function(pt){ht!==pt&&(ht=pt,J&&(pt=1-pt),s.clearDepth(pt))},reset:function(){I=!1,q=null,_t=null,ht=null,J=!1}}}function i(){let I=!1,J=null,q=null,_t=null,ht=null,pt=null,Ot=null,Kt=null,ct=null;return{setTest:function(zt){I||(zt?lt(s.STENCIL_TEST):Pt(s.STENCIL_TEST))},setMask:function(zt){J!==zt&&!I&&(s.stencilMask(zt),J=zt)},setFunc:function(zt,$t,wt){(q!==zt||_t!==$t||ht!==wt)&&(s.stencilFunc(zt,$t,wt),q=zt,_t=$t,ht=wt)},setOp:function(zt,$t,wt){(pt!==zt||Ot!==$t||Kt!==wt)&&(s.stencilOp(zt,$t,wt),pt=zt,Ot=$t,Kt=wt)},setLocked:function(zt){I=zt},setClear:function(zt){ct!==zt&&(s.clearStencil(zt),ct=zt)},reset:function(){I=!1,J=null,q=null,_t=null,ht=null,pt=null,Ot=null,Kt=null,ct=null}}}const r=new e,o=new n,a=new i;let c={};const l=new WeakMap;let h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,b=null,M=null,T=null,E=null,_=null,w=new se(0,0,0),D=0,C=!1,L=null,O=null,V=null,P=null,G=null;const Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,it=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=it>=1):X.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=it>=2);let Q=null,et={};const At=s.getParameter(s.SCISSOR_BOX),Bt=s.getParameter(s.VIEWPORT),Z=new we().fromArray(At),st=new we().fromArray(Bt);function dt(I,J,q,_t){const ht=new Uint8Array(4),pt=s.createTexture();s.bindTexture(I,pt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ot=0;Ot<q;Ot++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(J,0,s.RGBA,1,1,_t,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(J+Ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return pt}const Ct={};Ct[s.TEXTURE_2D]=dt(s.TEXTURE_2D,s.TEXTURE_2D,1),Ct[s.TEXTURE_CUBE_MAP]=dt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[s.TEXTURE_2D_ARRAY]=dt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ct[s.TEXTURE_3D]=dt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(s.DEPTH_TEST),o.setFunc(ds),Rt(!1),yt(Ga),lt(s.CULL_FACE),mt(Ui);function lt(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function Pt(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function _e(I,J){return u[I]!==J?(s.bindFramebuffer(I,J),u[I]=J,I===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=J),I===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=J),!0):!1}function Ht(I,J){let q=p,_t=!1;if(I){q=f.get(J),q===void 0&&(q=[],f.set(J,q));const ht=I.textures;if(q.length!==ht.length||q[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,Ot=ht.length;pt<Ot;pt++)q[pt]=s.COLOR_ATTACHMENT0+pt;q.length=ht.length,_t=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,_t=!0);_t&&s.drawBuffers(q)}function Qt(I){return x!==I?(s.useProgram(I),x=I,!0):!1}const ne={[Fi]:s.FUNC_ADD,[mh]:s.FUNC_SUBTRACT,[gh]:s.FUNC_REVERSE_SUBTRACT};ne[_h]=s.MIN,ne[xh]=s.MAX;const tt={[vh]:s.ZERO,[Mh]:s.ONE,[Sh]:s.SRC_COLOR,[il]:s.SRC_ALPHA,[Ah]:s.SRC_ALPHA_SATURATE,[Eh]:s.DST_COLOR,[wh]:s.DST_ALPHA,[yh]:s.ONE_MINUS_SRC_COLOR,[sl]:s.ONE_MINUS_SRC_ALPHA,[Th]:s.ONE_MINUS_DST_COLOR,[bh]:s.ONE_MINUS_DST_ALPHA,[Rh]:s.CONSTANT_COLOR,[Ch]:s.ONE_MINUS_CONSTANT_COLOR,[Ph]:s.CONSTANT_ALPHA,[Lh]:s.ONE_MINUS_CONSTANT_ALPHA};function mt(I,J,q,_t,ht,pt,Ot,Kt,ct,zt){if(I===Ui){m===!0&&(Pt(s.BLEND),m=!1);return}if(m===!1&&(lt(s.BLEND),m=!0),I!==ph){if(I!==g||zt!==C){if((v!==Fi||T!==Fi)&&(s.blendEquation(s.FUNC_ADD),v=Fi,T=Fi),zt)switch(I){case os:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ha:s.blendFunc(s.ONE,s.ONE);break;case ka:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Va:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:de("WebGLState: Invalid blending: ",I);break}else switch(I){case os:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ha:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ka:de("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Va:de("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:de("WebGLState: Invalid blending: ",I);break}b=null,M=null,E=null,_=null,w.set(0,0,0),D=0,g=I,C=zt}return}ht=ht||J,pt=pt||q,Ot=Ot||_t,(J!==v||ht!==T)&&(s.blendEquationSeparate(ne[J],ne[ht]),v=J,T=ht),(q!==b||_t!==M||pt!==E||Ot!==_)&&(s.blendFuncSeparate(tt[q],tt[_t],tt[pt],tt[Ot]),b=q,M=_t,E=pt,_=Ot),(Kt.equals(w)===!1||ct!==D)&&(s.blendColor(Kt.r,Kt.g,Kt.b,ct),w.copy(Kt),D=ct),g=I,C=!1}function ut(I,J){I.side===Pe?Pt(s.CULL_FACE):lt(s.CULL_FACE);let q=I.side===tn;J&&(q=!q),Rt(q),I.blending===os&&I.transparent===!1?mt(Ui):mt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);const _t=I.stencilWrite;a.setTest(_t),_t&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ut(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):Pt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(I){L!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),L=I)}function yt(I){I!==dh?(lt(s.CULL_FACE),I!==O&&(I===Ga?s.cullFace(s.BACK):I===uh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pt(s.CULL_FACE),O=I}function Zt(I){I!==V&&(k&&s.lineWidth(I),V=I)}function Ut(I,J,q){I?(lt(s.POLYGON_OFFSET_FILL),(P!==J||G!==q)&&(P=J,G=q,o.getReversed()&&(J=-J,q=-q),s.polygonOffset(J,q))):Pt(s.POLYGON_OFFSET_FILL)}function ie(I){I?lt(s.SCISSOR_TEST):Pt(s.SCISSOR_TEST)}function oe(I){I===void 0&&(I=s.TEXTURE0+Y-1),Q!==I&&(s.activeTexture(I),Q=I)}function ue(I,J,q){q===void 0&&(Q===null?q=s.TEXTURE0+Y-1:q=Q);let _t=et[q];_t===void 0&&(_t={type:void 0,texture:void 0},et[q]=_t),(_t.type!==I||_t.texture!==J)&&(Q!==q&&(s.activeTexture(q),Q=q),s.bindTexture(I,J||Ct[I]),_t.type=I,_t.texture=J)}function U(){const I=et[Q];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Ae(){try{s.compressedTexImage2D(...arguments)}catch(I){de("WebGLState:",I)}}function te(){try{s.compressedTexImage3D(...arguments)}catch(I){de("WebGLState:",I)}}function xe(){try{s.texSubImage2D(...arguments)}catch(I){de("WebGLState:",I)}}function vt(){try{s.texSubImage3D(...arguments)}catch(I){de("WebGLState:",I)}}function Ee(){try{s.compressedTexSubImage2D(...arguments)}catch(I){de("WebGLState:",I)}}function Gt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){de("WebGLState:",I)}}function Vt(){try{s.texStorage2D(...arguments)}catch(I){de("WebGLState:",I)}}function R(){try{s.texStorage3D(...arguments)}catch(I){de("WebGLState:",I)}}function S(){try{s.texImage2D(...arguments)}catch(I){de("WebGLState:",I)}}function z(){try{s.texImage3D(...arguments)}catch(I){de("WebGLState:",I)}}function at(I){return d[I]!==void 0?d[I]:s.getParameter(I)}function j(I,J){d[I]!==J&&(s.pixelStorei(I,J),d[I]=J)}function ft(I){Z.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function Mt(I){st.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),st.copy(I))}function $(I,J){let q=l.get(J);q===void 0&&(q=new WeakMap,l.set(J,q));let _t=q.get(I);_t===void 0&&(_t=s.getUniformBlockIndex(J,I.name),s.uniformBlockBinding(J,_t,_t),q.set(I,_t))}function K(I,J,q){const ht=l.get(J).get(I);c[ht]!==q&&(s.bindBufferBase(s.UNIFORM_BUFFER,ht,q),c[ht]=q)}function gt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,et={},u={},c={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,b=null,M=null,T=null,E=null,_=null,w=new se(0,0,0),D=0,C=!1,L=null,O=null,V=null,P=null,G=null,Z.set(0,0,s.canvas.width,s.canvas.height),st.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Pt,bindFramebuffer:_e,drawBuffers:Ht,useProgram:Qt,setBlending:mt,setMaterial:ut,setFlipSided:Rt,setCullFace:yt,setLineWidth:Zt,setPolygonOffset:Ut,setScissorTest:ie,activeTexture:oe,bindTexture:ue,unbindTexture:U,compressedTexImage2D:Ae,compressedTexImage3D:te,texImage2D:S,texImage3D:z,pixelStorei:j,getParameter:at,updateUBOMapping:$,uniformBlockBinding:K,texStorage2D:Vt,texStorage3D:R,texSubImage2D:xe,texSubImage3D:vt,compressedTexSubImage2D:Ee,compressedTexSubImage3D:Gt,scissor:ft,viewport:Mt,reset:gt}}function ig(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,h=new WeakMap,d=new Set;let u;const f=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return m?new OffscreenCanvas(R,S):lr("canvas")}function v(R,S,z){let at=1;const j=Vt(R);if((j.width>z||j.height>z)&&(at=z/Math.max(j.width,j.height)),at<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ft=Math.floor(at*j.width),Mt=Math.floor(at*j.height);u===void 0&&(u=g(ft,Mt));const $=S?g(ft,Mt):u;return $.width=ft,$.height=Mt,$.getContext("2d").drawImage(R,0,0,ft,Mt),kt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ft+"x"+Mt+")."),$}else return"data"in R&&kt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function b(R){return R.generateMipmaps}function M(R){s.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(R,S,z,at,j,ft=!1){if(R!==null){if(s[R]!==void 0)return s[R];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Mt;at&&(Mt=t.get("EXT_texture_norm16"),Mt||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=S;if(S===s.RED&&(z===s.FLOAT&&($=s.R32F),z===s.HALF_FLOAT&&($=s.R16F),z===s.UNSIGNED_BYTE&&($=s.R8),z===s.UNSIGNED_SHORT&&Mt&&($=Mt.R16_EXT),z===s.SHORT&&Mt&&($=Mt.R16_SNORM_EXT)),S===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.R8UI),z===s.UNSIGNED_SHORT&&($=s.R16UI),z===s.UNSIGNED_INT&&($=s.R32UI),z===s.BYTE&&($=s.R8I),z===s.SHORT&&($=s.R16I),z===s.INT&&($=s.R32I)),S===s.RG&&(z===s.FLOAT&&($=s.RG32F),z===s.HALF_FLOAT&&($=s.RG16F),z===s.UNSIGNED_BYTE&&($=s.RG8),z===s.UNSIGNED_SHORT&&Mt&&($=Mt.RG16_EXT),z===s.SHORT&&Mt&&($=Mt.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.RG8UI),z===s.UNSIGNED_SHORT&&($=s.RG16UI),z===s.UNSIGNED_INT&&($=s.RG32UI),z===s.BYTE&&($=s.RG8I),z===s.SHORT&&($=s.RG16I),z===s.INT&&($=s.RG32I)),S===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.RGB8UI),z===s.UNSIGNED_SHORT&&($=s.RGB16UI),z===s.UNSIGNED_INT&&($=s.RGB32UI),z===s.BYTE&&($=s.RGB8I),z===s.SHORT&&($=s.RGB16I),z===s.INT&&($=s.RGB32I)),S===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.RGBA8UI),z===s.UNSIGNED_SHORT&&($=s.RGBA16UI),z===s.UNSIGNED_INT&&($=s.RGBA32UI),z===s.BYTE&&($=s.RGBA8I),z===s.SHORT&&($=s.RGBA16I),z===s.INT&&($=s.RGBA32I)),S===s.RGB&&(z===s.UNSIGNED_SHORT&&Mt&&($=Mt.RGB16_EXT),z===s.SHORT&&Mt&&($=Mt.RGB16_SNORM_EXT),z===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),S===s.RGBA){const K=ft?cr:le.getTransfer(j);z===s.FLOAT&&($=s.RGBA32F),z===s.HALF_FLOAT&&($=s.RGBA16F),z===s.UNSIGNED_BYTE&&($=K===ge?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT&&Mt&&($=Mt.RGBA16_EXT),z===s.SHORT&&Mt&&($=Mt.RGBA16_SNORM_EXT),z===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(R,S){let z;return R?S===null||S===En||S===zi?z=s.DEPTH24_STENCIL8:S===yn?z=s.DEPTH32F_STENCIL8:S===fs&&(z=s.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===En||S===zi?z=s.DEPTH_COMPONENT24:S===yn?z=s.DEPTH_COMPONENT32F:S===fs&&(z=s.DEPTH_COMPONENT16),z}function w(R,S){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==ze&&R.minFilter!==Te?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function D(R){const S=new WeakRef(R);n.get(R).__ref=S,p.add(S),x.register(R,S,S)}function C(R){const S=n.get(R).__ref;S!==void 0&&(p.delete(S),x.unregister(S))}function L(R){V(R.target)}function O(R){P(R.target)}function V(R){R.removeEventListener("dispose",L),C(R),Y(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function P(R){R.removeEventListener("dispose",O),C(R),it(R)}function G(){for(const R of p){const S=R.deref();S!==void 0&&(S.isRenderTarget===!0?P(S):V(S))}p.clear(),d.clear()}function Y(R){const S=n.get(R);if(S.__webglInit===void 0)return;const z=R.source,at=f.get(z);if(at){const j=at[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&k(R),Object.keys(at).length===0&&f.delete(z)}n.remove(R)}function k(R){const S=n.get(R);s.deleteTexture(S.__webglTexture);const z=R.source,at=f.get(z);delete at[S.__cacheKey],o.memory.textures--}function it(R){const S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();const z=R.depthTexture;if(z&&z.renderTarget===R&&V(z),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let ft=0;ft<S.__webglFramebuffer[j].length;ft++)s.deleteFramebuffer(S.__webglFramebuffer[j][ft]);else s.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)s.deleteFramebuffer(S.__webglFramebuffer[j]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const at=R.textures;for(let j=0,ft=at.length;j<ft;j++){const Mt=n.get(at[j]);Mt.__webglTexture&&(s.deleteTexture(Mt.__webglTexture),o.memory.textures--),n.remove(at[j])}n.remove(R)}let X=0;function Q(){X=0}function et(){return X}function At(R){X=R}function Bt(){const R=X;return R>=i.maxTextures&&kt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,R}function Z(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function st(R,S){const z=n.get(R);if(R.isVideoTexture&&Ee(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){const at=R.image;if(at===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(z,R,S);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+S)}function dt(R,S){const z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){ut(z,R,S);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+S)}function Ct(R,S){const z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){ut(z,R,S);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+S)}function lt(R,S){const z=n.get(R);if(R.version>0&&z.__version!==R.version){Rt(z,R,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+S)}const Pt={[uo]:s.REPEAT,[Bn]:s.CLAMP_TO_EDGE,[fo]:s.MIRRORED_REPEAT},_e={[ze]:s.NEAREST,[Nh]:s.NEAREST_MIPMAP_NEAREST,[As]:s.NEAREST_MIPMAP_LINEAR,[Te]:s.LINEAR,[Tr]:s.LINEAR_MIPMAP_NEAREST,[ti]:s.LINEAR_MIPMAP_LINEAR},Ht={[Bh]:s.NEVER,[yl]:s.ALWAYS,[zh]:s.LESS,[Ml]:s.LEQUAL,[Gh]:s.EQUAL,[Sl]:s.GEQUAL,[Hh]:s.GREATER,[kh]:s.NOTEQUAL};function Qt(R,S){if(S.type===yn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Te||S.magFilter===Tr||S.magFilter===As||S.magFilter===ti||S.minFilter===Te||S.minFilter===Tr||S.minFilter===As||S.minFilter===ti)&&kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,Pt[S.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Pt[S.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Pt[S.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,_e[S.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,_e[S.minFilter]),S.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Ht[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ze||S.minFilter!==As&&S.minFilter!==ti||S.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ne(R,S){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",L),D(S));const at=S.source;let j=f.get(at);j===void 0&&(j={},f.set(at,j));const ft=Z(S);if(ft!==R.__cacheKey){j[ft]===void 0&&(j[ft]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,z=!0),j[ft].usedTimes++;const Mt=j[R.__cacheKey];Mt!==void 0&&(j[R.__cacheKey].usedTimes--,Mt.usedTimes===0&&k(S)),R.__cacheKey=ft,R.__webglTexture=j[ft].texture}return z}function tt(R,S,z){return Math.floor(Math.floor(R/z)/S)}function mt(R,S,z,at){const ft=R.updateRanges;if(ft.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,z,at,S.data);else{ft.sort((I,J)=>I.start-J.start);let Mt=0;for(let I=1;I<ft.length;I++){const J=ft[Mt],q=ft[I],_t=J.start+J.count,ht=tt(q.start,S.width,4),pt=tt(J.start,S.width,4);q.start<=_t+1&&ht===pt&&tt(q.start+q.count-1,S.width,4)===ht?J.count=Math.max(J.count,q.start+q.count-J.start):(++Mt,ft[Mt]=q)}ft.length=Mt+1;const $=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),gt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let I=0,J=ft.length;I<J;I++){const q=ft[I],_t=Math.floor(q.start/4),ht=Math.ceil(q.count/4),pt=_t%S.width,Ot=Math.floor(_t/S.width),Kt=ht,ct=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ot),e.texSubImage2D(s.TEXTURE_2D,0,pt,Ot,Kt,ct,z,at,S.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,$),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,gt)}}function ut(R,S,z){let at=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(at=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(at=s.TEXTURE_3D);const j=ne(R,S),ft=S.source;e.bindTexture(at,R.__webglTexture,s.TEXTURE0+z);const Mt=n.get(ft);if(ft.version!==Mt.__version||j===!0){if(e.activeTexture(s.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const ct=le.getPrimaries(le.workingColorSpace),zt=S.colorSpace===jn?null:le.getPrimaries(S.colorSpace),$t=S.colorSpace===jn||ct===zt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let K=v(S.image,!1,i.maxTextureSize);K=Gt(S,K);const gt=r.convert(S.format,S.colorSpace),I=r.convert(S.type);let J=E(S.internalFormat,gt,I,S.normalized,S.colorSpace,S.isVideoTexture);Qt(at,S);let q;const _t=S.mipmaps,ht=S.isVideoTexture!==!0,pt=Mt.__version===void 0||j===!0,Ot=ft.dataReady,Kt=w(S,K);if(S.isDepthTexture)J=_(S.format===ei,S.type),pt&&(ht?e.texStorage2D(s.TEXTURE_2D,1,J,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,J,K.width,K.height,0,gt,I,null));else if(S.isDataTexture)if(_t.length>0){ht&&pt&&e.texStorage2D(s.TEXTURE_2D,Kt,J,_t[0].width,_t[0].height);for(let ct=0,zt=_t.length;ct<zt;ct++)q=_t[ct],ht?Ot&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,q.width,q.height,gt,I,q.data):e.texImage2D(s.TEXTURE_2D,ct,J,q.width,q.height,0,gt,I,q.data);S.generateMipmaps=!1}else ht?(pt&&e.texStorage2D(s.TEXTURE_2D,Kt,J,K.width,K.height),Ot&&mt(S,K,gt,I)):e.texImage2D(s.TEXTURE_2D,0,J,K.width,K.height,0,gt,I,K.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ht&&pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Kt,J,_t[0].width,_t[0].height,K.depth);for(let ct=0,zt=_t.length;ct<zt;ct++)if(q=_t[ct],S.format!==wn)if(gt!==null)if(ht){if(Ot)if(S.layerUpdates.size>0){const $t=wc(q.width,q.height,S.format,S.type);for(const wt of S.layerUpdates){const me=q.data.subarray(wt*$t/q.data.BYTES_PER_ELEMENT,(wt+1)*$t/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,wt,q.width,q.height,1,gt,me)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,q.width,q.height,K.depth,gt,q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ct,J,q.width,q.height,K.depth,0,q.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Ot&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,q.width,q.height,K.depth,gt,I,q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ct,J,q.width,q.height,K.depth,0,gt,I,q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ht&&pt&&e.texStorage2D(s.TEXTURE_2D,Kt,J,_t[0].width,_t[0].height);for(let ct=0,zt=_t.length;ct<zt;ct++)q=_t[ct],S.format!==wn?gt!==null?ht?Ot&&e.compressedTexSubImage2D(s.TEXTURE_2D,ct,0,0,q.width,q.height,gt,q.data):e.compressedTexImage2D(s.TEXTURE_2D,ct,J,q.width,q.height,0,q.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Ot&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,q.width,q.height,gt,I,q.data):e.texImage2D(s.TEXTURE_2D,ct,J,q.width,q.height,0,gt,I,q.data)}else if(S.isDataArrayTexture)if(ht){if(pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Kt,J,K.width,K.height,K.depth),Ot)if(S.layerUpdates.size>0){const ct=wc(K.width,K.height,S.format,S.type);for(const zt of S.layerUpdates){const $t=K.data.subarray(zt*ct/K.data.BYTES_PER_ELEMENT,(zt+1)*ct/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,zt,K.width,K.height,1,gt,I,$t)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,gt,I,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,J,K.width,K.height,K.depth,0,gt,I,K.data);else if(S.isData3DTexture)ht?(pt&&e.texStorage3D(s.TEXTURE_3D,Kt,J,K.width,K.height,K.depth),Ot&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,gt,I,K.data)):e.texImage3D(s.TEXTURE_3D,0,J,K.width,K.height,K.depth,0,gt,I,K.data);else if(S.isFramebufferTexture){if(pt)if(ht)e.texStorage2D(s.TEXTURE_2D,Kt,J,K.width,K.height);else{let ct=K.width,zt=K.height;for(let $t=0;$t<Kt;$t++)e.texImage2D(s.TEXTURE_2D,$t,J,ct,zt,0,gt,I,null),ct>>=1,zt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in s){const ct=s.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),K.parentNode!==ct){ct.appendChild(K),d.add(S),ct.onpaint=zt=>{const $t=zt.changedElements;for(const wt of d)$t.includes(wt.image)&&(wt.needsUpdate=!0)},ct.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,K);else{const $t=s.RGBA,wt=s.RGBA,me=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,$t,wt,me,K)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(_t.length>0){if(ht&&pt){const ct=Vt(_t[0]);e.texStorage2D(s.TEXTURE_2D,Kt,J,ct.width,ct.height)}for(let ct=0,zt=_t.length;ct<zt;ct++)q=_t[ct],ht?Ot&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,gt,I,q):e.texImage2D(s.TEXTURE_2D,ct,J,gt,I,q);S.generateMipmaps=!1}else if(ht){if(pt){const ct=Vt(K);e.texStorage2D(s.TEXTURE_2D,Kt,J,ct.width,ct.height)}Ot&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,I,K)}else e.texImage2D(s.TEXTURE_2D,0,J,gt,I,K);b(S)&&S.mipmapsAutoUpdate===!0&&M(at),Mt.__version=ft.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Rt(R,S,z){if(S.image.length!==6)return;const at=ne(R,S),j=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+z);const ft=n.get(j);if(j.version!==ft.__version||at===!0){e.activeTexture(s.TEXTURE0+z);const Mt=le.getPrimaries(le.workingColorSpace),$=S.colorSpace===jn?null:le.getPrimaries(S.colorSpace),K=S.colorSpace===jn||Mt===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const gt=S.isCompressedTexture||S.image[0].isCompressedTexture,I=S.image[0]&&S.image[0].isDataTexture,J=[];for(let wt=0;wt<6;wt++)!gt&&!I?J[wt]=v(S.image[wt],!0,i.maxCubemapSize):J[wt]=I?S.image[wt].image:S.image[wt],J[wt]=Gt(S,J[wt]);const q=J[0],_t=r.convert(S.format,S.colorSpace),ht=r.convert(S.type);let pt=E(S.internalFormat,_t,ht,S.normalized,S.colorSpace);const Ot=S.isVideoTexture!==!0,Kt=ft.__version===void 0||at===!0,ct=j.dataReady;let zt=w(S,q);Qt(s.TEXTURE_CUBE_MAP,S);let $t;if(S.isDepthTexture){if(pt=_(S.format===ei,S.type),Kt)if(Ot)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,pt,q.width,q.height);else for(let wt=0;wt<6;wt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,pt,q.width,q.height,0,_t,ht,null)}else if(gt){Ot&&Kt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,zt,pt,q.width,q.height);for(let wt=0;wt<6;wt++){$t=J[wt].mipmaps;for(let me=0;me<$t.length;me++){const Fe=$t[me];S.format!==wn?_t!==null?Ot?ct&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,me,0,0,Fe.width,Fe.height,_t,Fe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,me,pt,Fe.width,Fe.height,0,Fe.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,me,0,0,Fe.width,Fe.height,_t,ht,Fe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,me,pt,Fe.width,Fe.height,0,_t,ht,Fe.data)}}}else{if($t=S.mipmaps,Ot&&Kt){$t.length>0&&zt++;const wt=Vt(J[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,zt,pt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(I){Ot?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,J[wt].width,J[wt].height,_t,ht,J[wt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,pt,J[wt].width,J[wt].height,0,_t,ht,J[wt].data);for(let me=0;me<$t.length;me++){const Yn=$t[me].image[wt].image;Ot?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,me+1,0,0,Yn.width,Yn.height,_t,ht,Yn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,me+1,pt,Yn.width,Yn.height,0,_t,ht,Yn.data)}}else{Ot?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,_t,ht,J[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,pt,_t,ht,J[wt]);for(let me=0;me<$t.length;me++){const Fe=$t[me];Ot?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,me+1,0,0,_t,ht,Fe.image[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,me+1,pt,_t,ht,Fe.image[wt])}}}b(S)&&S.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),ft.__version=j.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function yt(R,S,z,at,j,ft){const Mt=r.convert(z.format,z.colorSpace),$=r.convert(z.type),K=E(z.internalFormat,Mt,$,z.normalized,z.colorSpace),gt=n.get(S),I=n.get(z);if(I.__renderTarget=S,!gt.__hasExternalTextures){const J=Math.max(1,S.width>>ft),q=Math.max(1,S.height>>ft);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,ft,K,J,q,S.depth,0,Mt,$,null):e.texImage2D(j,ft,K,J,q,0,Mt,$,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),vt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,j,I.__webglTexture,0,xe(S)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,at,j,I.__webglTexture,ft),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Zt(R,S,z){if(s.bindRenderbuffer(s.RENDERBUFFER,R),S.depthBuffer){const at=S.depthTexture,j=at&&at.isDepthTexture?at.type:null,ft=_(S.stencilBuffer,j),Mt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;vt(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe(S),ft,S.width,S.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe(S),ft,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ft,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Mt,s.RENDERBUFFER,R)}else{const at=S.textures;for(let j=0;j<at.length;j++){const ft=at[j],Mt=r.convert(ft.format,ft.colorSpace),$=r.convert(ft.type),K=E(ft.internalFormat,Mt,$,ft.normalized,ft.colorSpace);vt(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe(S),K,S.width,S.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe(S),K,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,K,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ut(R,S,z){const at=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(S.depthTexture);j.__renderTarget=S;const ft=at?S.depthTexture.image[0]:S.depthTexture.image;(!j.__webglTexture||ft.width!==S.width||ft.height!==S.height)&&(ft.width=S.width,ft.height=S.height,S.depthTexture.needsUpdate=!0),at?lt(S.depthTexture,0):st(S.depthTexture,0);const Mt=j.__webglTexture,$=xe(S),K=at?s.TEXTURE_CUBE_MAP_POSITIVE_X+z:s.TEXTURE_2D,gt=S.depthTexture.format===ei?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===ni)vt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,K,Mt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,gt,K,Mt,0);else if(S.depthTexture.format===ei)vt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,K,Mt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,gt,K,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(R){const S=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const at=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),at){const j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,at.removeEventListener("dispose",j)};at.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=at}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let at=0;at<6;at++)Ut(S.__webglFramebuffer[at],R,at);else R.texture.mipmaps.length>0?Ut(S.__webglFramebuffer[0],R,0):Ut(S.__webglFramebuffer,R,0);else if(z){S.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[at]),S.__webglDepthbuffer[at]===void 0)S.__webglDepthbuffer[at]=s.createRenderbuffer(),Zt(S.__webglDepthbuffer[at],R,!1);else{const j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=S.__webglDepthbuffer[at];s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,ft)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),Zt(S.__webglDepthbuffer,R,!1);else{const j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,ft)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(R,S,z){const at=n.get(R);S!==void 0&&yt(at.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&ie(R)}function ue(R){const S=R.texture,z=n.get(R),at=n.get(S);R.addEventListener("dispose",O),D(R);const j=R.textures,ft=R.isWebGLCubeRenderTarget===!0,Mt=j.length>1;if(Mt||(at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture()),at.__version=S.version,o.memory.textures++),ft){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(S.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let K=0;K<S.mipmaps.length;K++)z.__webglFramebuffer[$][K]=s.createFramebuffer()}else z.__webglFramebuffer[$]=s.createFramebuffer()}else{if(S.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<S.mipmaps.length;$++)z.__webglFramebuffer[$]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Mt)for(let $=0,K=j.length;$<K;$++){const gt=n.get(j[$]);gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&vt(R)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){const K=j[$];z.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[$]);const gt=r.convert(K.format,K.colorSpace),I=r.convert(K.type),J=E(K.internalFormat,gt,I,K.normalized,K.colorSpace,R.isXRRenderTarget===!0),q=xe(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,J,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,z.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),Zt(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ft){e.bindTexture(s.TEXTURE_CUBE_MAP,at.__webglTexture),Qt(s.TEXTURE_CUBE_MAP,S);for(let $=0;$<6;$++)if(S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)yt(z.__webglFramebuffer[$][K],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else yt(z.__webglFramebuffer[$],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);b(S)?M(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let $=0,K=j.length;$<K;$++){const gt=j[$],I=n.get(gt);let J=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,I.__webglTexture),Qt(J,gt),yt(z.__webglFramebuffer,R,gt,s.COLOR_ATTACHMENT0+$,J,0),b(gt)&&M(J)}e.unbindTexture()}else{let $=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,at.__webglTexture),Qt($,S),S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)yt(z.__webglFramebuffer[K],R,S,s.COLOR_ATTACHMENT0,$,K);else yt(z.__webglFramebuffer,R,S,s.COLOR_ATTACHMENT0,$,0);b(S)?M($):S.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ie(R)}function U(R){const S=R.textures;for(let z=0,at=S.length;z<at;z++){const j=S[z];if(b(j)&&j.mipmapsAutoUpdate===!0){const ft=T(R),Mt=n.get(j).__webglTexture;e.bindTexture(ft,Mt),M(ft),e.unbindTexture()}}}const Ae=[];function te(R){if(R.samples>0){if(vt(R)===!1){const S=R.textures,z=R.width,at=R.height;let j=s.COLOR_BUFFER_BIT;const ft=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=n.get(R),$=S.length>1;if($)for(let gt=0;gt<S.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let gt=0;gt<S.length;gt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[gt]);const I=n.get(S[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,I,0)}s.blitFramebuffer(0,0,z,at,0,0,z,at,j,s.NEAREST),c===!0&&(Ae.length=0,Ae.push(s.COLOR_ATTACHMENT0+gt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ae.push(ft),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ae))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let gt=0;gt<S.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[gt]);const I=n.get(S[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,I,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){const S=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function xe(R){return Math.min(i.maxSamples,R.samples)}function vt(R){const S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ee(R){const S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Gt(R,S){const z=R.colorSpace,at=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==ar&&z!==jn&&(le.getTransfer(z)===ge?(at!==wn||j!==sn)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):de("WebGLTextures: Unsupported texture color space:",z)),S}function Vt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Bt,this.resetTextureUnits=Q,this.getTextureUnits=et,this.setTextureUnits=At,this.setTexture2D=st,this.setTexture2DArray=dt,this.setTexture3D=Ct,this.setTextureCube=lt,this.rebindTextures=oe,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=vt,this.dispose=G}function sg(s,t){function e(n,i=jn){let r;const o=le.getTransfer(i);if(n===sn)return s.UNSIGNED_BYTE;if(n===ta)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ea)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ml)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===gl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===fl)return s.BYTE;if(n===pl)return s.SHORT;if(n===fs)return s.UNSIGNED_SHORT;if(n===jo)return s.INT;if(n===En)return s.UNSIGNED_INT;if(n===yn)return s.FLOAT;if(n===Tn)return s.HALF_FLOAT;if(n===_l)return s.ALPHA;if(n===xl)return s.RGB;if(n===wn)return s.RGBA;if(n===ni)return s.DEPTH_COMPONENT;if(n===ei)return s.DEPTH_STENCIL;if(n===vl)return s.RED;if(n===na)return s.RED_INTEGER;if(n===mi)return s.RG;if(n===ia)return s.RG_INTEGER;if(n===sa)return s.RGBA_INTEGER;if(n===js||n===tr||n===er||n===nr)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===po||n===mo||n===go||n===_o)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===po)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xo||n===vo||n===Mo||n===So||n===yo||n===rr||n===wo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xo||n===vo)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===So)return r.COMPRESSED_R11_EAC;if(n===yo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===rr)return r.COMPRESSED_RG11_EAC;if(n===wo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bo||n===Eo||n===To||n===Ao||n===Ro||n===Co||n===Po||n===Lo||n===Do||n===Io||n===No||n===Fo||n===Uo||n===Oo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===To)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ao)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ro)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Co)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Po)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Do)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Io)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===No)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bo||n===zo||n===Go)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bo)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ho||n===ko||n===or||n===Vo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,og=`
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

}`;class ag{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Nl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new xi({vertexShader:rg,fragmentShader:og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new A(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cg extends Mi{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,p=null;const x=typeof XRWebGLBinding<"u",m=new ag,g={},v=e.getContextAttributes();let b=null,M=null;const T=[],E=[],_=new ot;let w=null,D=null;const C=new je;C.viewport=new we;const L=new je;L.viewport=new we;const O=[C,L],V=new vu;let P=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let st=T[Z];return st===void 0&&(st=new Ir,T[Z]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Z){let st=T[Z];return st===void 0&&(st=new Ir,T[Z]=st),st.getGripSpace()},this.getHand=function(Z){let st=T[Z];return st===void 0&&(st=new Ir,T[Z]=st),st.getHandSpace()};function Y(Z){const st=E.indexOf(Z.inputSource);if(st===-1)return;const dt=T[st];dt!==void 0&&(dt.update(Z.inputSource,Z.frame,l||o),dt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",it);for(let Z=0;Z<T.length;Z++){const st=E[Z];st!==null&&(E[Z]=null,T[Z].disconnect(st))}P=null,G=null,m.reset();for(const Z in g)delete g[Z];if(t.setRenderTarget(b),f=null,u=null,d=null,i=null,M=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),D!==null){const Z=D.camera;Z.fov=D.fov,Z.zoom=D.zoom,Z.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",k),i.addEventListener("inputsourceschange",it),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Ct=null,lt=null;v.depth&&(lt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=v.stencil?ei:ni,Ct=v.stencil?zi:En);const Pt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Pt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new bn(u.textureWidth,u.textureHeight,{format:wn,type:sn,depthTexture:new Gi(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const dt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,dt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new bn(f.framebufferWidth,f.framebufferHeight,{format:wn,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Bt.setContext(i),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(Z){for(let st=0;st<Z.removed.length;st++){const dt=Z.removed[st],Ct=E.indexOf(dt);Ct>=0&&(E[Ct]=null,T[Ct].disconnect(dt))}for(let st=0;st<Z.added.length;st++){const dt=Z.added[st];let Ct=E.indexOf(dt);if(Ct===-1){for(let Pt=0;Pt<T.length;Pt++)if(Pt>=E.length){E.push(dt),Ct=Pt;break}else if(E[Pt]===null){E[Pt]=dt,Ct=Pt;break}if(Ct===-1)break}const lt=T[Ct];lt&&lt.connect(dt)}}function X(Z,st){st===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(st.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let st=Z.near,dt=Z.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(dt=m.depthFar)),V.near=L.near=C.near=st,V.far=L.far=C.far=dt,(P!==V.near||G!==V.far)&&(i.updateRenderState({depthNear:V.near,depthFar:V.far}),P=V.near,G=V.far),V.layers.mask=Z.layers.mask|6,C.layers.mask=V.layers.mask&-5,L.layers.mask=V.layers.mask&-3;const Ct=Z.parent,lt=V.cameras;X(V,Ct);for(let Pt=0;Pt<lt.length;Pt++)X(lt[Pt],Ct);V.projectionMatrix.copy(C.projectionMatrix),V.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&Z.isPerspectiveCamera&&(D={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,V,Ct)};function Q(Z,st,dt){dt===null?Z.matrix.copy(st.matrixWorld):(Z.matrix.copy(dt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(st.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ms*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(Z){return g[Z]};let et=null;function At(Z,st){if(h=st.getViewerPose(l||o),p=st,h!==null){const dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Ct=!1;dt.length!==V.cameras.length&&(V.cameras.length=0,Ct=!0);for(let Ht=0;Ht<dt.length;Ht++){const Qt=dt[Ht];let ne=null;if(f!==null)ne=f.getViewport(Qt);else{const mt=d.getViewSubImage(u,Qt);ne=mt.viewport,Ht===0&&(t.setRenderTargetTextures(M,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(M))}let tt=O[Ht];tt===void 0&&(tt=new je,tt.layers.enable(Ht),tt.viewport=new we,O[Ht]=tt),tt.matrix.fromArray(Qt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Qt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ne.x,ne.y,ne.width,ne.height),Ht===0&&(V.matrix.copy(tt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ct===!0&&V.cameras.push(tt)}const lt=i.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const Ht=d.getDepthInformation(dt[0]);Ht&&Ht.isValid&&Ht.texture&&m.init(Ht,i.renderState)}if(lt&&lt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Ht=0;Ht<dt.length;Ht++){const Qt=dt[Ht].camera;if(Qt){let ne=g[Qt];ne||(ne=new Nl,g[Qt]=ne);const tt=d.getCameraImage(Qt);ne.sourceTexture=tt}}}}for(let dt=0;dt<T.length;dt++){const Ct=E[dt],lt=T[dt];Ct!==null&&lt!==void 0&&lt.update(Ct,st,l||o)}et&&et(Z,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),p=null}const Bt=new Zl;Bt.setAnimationLoop(At),this.setAnimationLoop=function(Z){et=Z},this.dispose=function(){}}}const lg=new Se,sh=new Yt;sh.set(-1,0,0,0,1,0,0,0,1);function hg(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Vl(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,v,b):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===tn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===tn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const v=t.get(g),b=v.envMap,M=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(lg.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(sh),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===tn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function dg(s,t,e,n){let i={},r={};function o(v,b){const M=b.program;n.uniformBlockBinding(v,M,i[v.id])}function a(v,b){let M=i[v.id];M===void 0&&(p(v),M=c(v),i[v.id]=M,v.addEventListener("dispose",m));const T=b.program;n.updateUBOMapping(v,T);const E=t.render.frame;r[v.id]!==E&&(l(v),r[v.id]=E)}function c(v){const b=s.createBuffer(),M=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,M,T),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function l(v){const b=i[v.id],M=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let E=0,_=M.length;E<_;E++){const w=M[E];if(Array.isArray(w))for(let D=0,C=w.length;D<C;D++)h(w[D],E,D,T);else h(w,E,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,b,M,T){if(u(v,b,M,T)===!0){const E=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let D=0;D<_.length;D++){const C=_[D],L=x(C,!0);d(C,v.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,v.__data)}}function d(v,b,M){typeof v=="number"||typeof v=="boolean"?b[M]=v:v.isMatrix3?(b[M]=v.elements[0],b[M+1]=v.elements[1],b[M+2]=v.elements[2],b[M+3]=0,b[M+4]=v.elements[3],b[M+5]=v.elements[4],b[M+6]=v.elements[5],b[M+7]=0,b[M+8]=v.elements[6],b[M+9]=v.elements[7],b[M+10]=v.elements[8],b[M+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-M),M):v.toArray(b,M)}function u(v,b,M,T){const E=v.value,_=b+"_"+M;if(Array.isArray(E)){T[_]===void 0&&(T[_]=[]);const w=T[_];let D=!1;for(let C=0;C<E.length;C++)f(E[C],w,C)===!0&&(D=!0);return D}return f(E,T,_)}function f(v,b,M){if(b[M]===void 0)return typeof v=="number"||typeof v=="boolean"?b[M]=v:ArrayBuffer.isView(v)?b[M]=v.slice():b[M]=v.clone(),!0;{const T=b[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return b[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){const b=v.uniforms;let M=0;const T=16;for(let _=0,w=b.length;_<w;_++){const D=Array.isArray(b[_])?b[_]:[b[_]];for(let C=0,L=D.length;C<L;C++){const O=D[C],V=Array.isArray(O.value)?O.value:[O.value],P=Array.isArray(b[_])||Array.isArray(O.value);let G=M;for(let k=0,it=V.length;k<it;k++){const X=V[k],Q=x(X,P),et=M%T,At=et%Q.boundary,Bt=et+At;M+=At,Bt!==0&&T-Bt<Q.storage&&(M+=T-Bt),k===0&&(G=M),M+=Q.storage}const Y=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Y((M-G)/Float32Array.BYTES_PER_ELEMENT),O.__offset=G}}const E=M%T;return E>0&&(M+=T-E),v.__size=M,v.__cache={},this}function x(v,b){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){const b=v.target;b.removeEventListener("dispose",m),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function g(){for(const v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:g}}const ug=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let vn=null;function fg(){return vn===null&&(vn=new Cd(ug,16,16,mi,Tn),vn.name="DFG_LUT",vn.minFilter=Te,vn.magFilter=Te,vn.wrapS=Bn,vn.wrapT=Bn,vn.generateMipmaps=!1,vn.needsUpdate=!0),vn}class pg{constructor(t={}){const{canvas:e=Xh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=sn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const x=f,m=new Set([sa,ia,na]),g=new Set([sn,En,fs,zi,ta,ea]),v=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let T=null,E=null;const _=[],w=[];let D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let L=!1,O=null,V=null,P=null,G=null;this._outputColorSpace=qe;let Y=0,k=0,it=null,X=-1,Q=null;const et=new we,At=new we;let Bt=null;const Z=new se(0);let st=0,dt=e.width,Ct=e.height,lt=1,Pt=null,_e=null;const Ht=new we(0,0,dt,Ct),Qt=new we(0,0,dt,Ct);let ne=!1;const tt=new gs,mt=new ua;let ut=!1,Rt=!1;const yt=new Se,Zt=new N,Ut=new we,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function ue(){return it===null?lt:1}let U=n;function Ae(y,F){return e.getContext(y,F)}let te,xe,vt,Ee,Gt,Vt,R,S,z,at,j,ft,Mt,$,K,gt,I,J,q,_t,ht,pt,Ot;try{const y={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Jo}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",wt,!1),U===null){const F="webgl2";if(U=Ae(F,y),U===null)throw Ae(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(y){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),de("WebGLRenderer: "+y.message),y}function Kt(){te=new _0(U),te.init(),ht=new sg(U,te),xe=new o0(U,te,t,ht),vt=new ng(U,te),xe.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),V=U.createFramebuffer(),P=U.createFramebuffer(),G=U.createFramebuffer(),Ee=new M0(U),Gt=new km,Vt=new ig(U,te,vt,Gt,xe,ht,Ee),R=new g0(C),S=new Su(U),pt=new s0(U,S),z=new x0(U,S,Ee,pt),at=new y0(U,z,S,pt,Ee),J=new S0(U,xe,Vt),K=new a0(Gt),j=new Hm(C,R,te,xe,pt,K),ft=new hg(C,Gt),Mt=new Wm,$=new Km(te),I=new i0(C,R,vt,at,p,c),gt=new eg(C,at,xe),Ot=new dg(U,Ee,xe,vt),q=new r0(U,te,Ee),_t=new v0(U,te,Ee),Ee.programs=j.programs,C.capabilities=xe,C.extensions=te,C.properties=Gt,C.renderLists=Mt,C.shadowMap=gt,C.state=vt,C.info=Ee}x!==sn&&(D=new b0(x,e.width,e.height,a,i,r));const ct=new cg(C,U);this.xr=ct,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const y=te.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=te.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(y){y!==void 0&&(lt=y,this.setSize(dt,Ct,!1))},this.getSize=function(y){return y.set(dt,Ct)},this.setSize=function(y,F,W=!0){if(ct.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=y,Ct=F,e.width=Math.floor(y*lt),e.height=Math.floor(F*lt),W===!0&&(e.style.width=y+"px",e.style.height=F+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(dt*lt,Ct*lt).floor()},this.setDrawingBufferSize=function(y,F,W){dt=y,Ct=F,lt=W,e.width=Math.floor(y*W),e.height=Math.floor(F*W),this.setViewport(0,0,y,F)},this.setEffects=function(y){if(x===sn){de("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let F=0;F<y.length;F++)if(y[F].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(et)},this.getViewport=function(y){return y.copy(Ht)},this.setViewport=function(y,F,W,B){y.isVector4?Ht.set(y.x,y.y,y.z,y.w):Ht.set(y,F,W,B),vt.viewport(et.copy(Ht).multiplyScalar(ue()).round())},this.getScissor=function(y){return y.copy(Qt)},this.setScissor=function(y,F,W,B){y.isVector4?Qt.set(y.x,y.y,y.z,y.w):Qt.set(y,F,W,B),vt.scissor(At.copy(Qt).multiplyScalar(ue()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(y){vt.setScissorTest(ne=y)},this.setOpaqueSort=function(y){Pt=y},this.setTransparentSort=function(y){_e=y},this.getClearColor=function(y){return y.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,W=!0){let B=0;if(y){let H=!1;if(it!==null){const St=it.texture.format;H=m.has(St)}if(H){const St=it.texture.type,Lt=g.has(St),xt=I.getClearColor(),Et=I.getClearAlpha(),Nt=xt.r,qt=xt.g,ae=xt.b;Lt?(v[0]=Nt,v[1]=qt,v[2]=ae,v[3]=Et,U.clearBufferuiv(U.COLOR,0,v)):(b[0]=Nt,b[1]=qt,b[2]=ae,b[3]=Et,U.clearBufferiv(U.COLOR,0,b))}else B|=U.COLOR_BUFFER_BIT}F&&(B|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),O=y},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),I.dispose(),Mt.dispose(),$.dispose(),Vt.dispose(),Gt.dispose(),R.dispose(),at.dispose(),z.dispose(),pt.dispose(),Ot.dispose(),j.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Pa),ct.removeEventListener("sessionend",La),oi.stop()};function zt(y){y.preventDefault(),Ya("WebGLRenderer: Context Lost."),L=!0}function $t(){Ya("WebGLRenderer: Context Restored."),L=!1;const y=Ee.autoReset,F=gt.enabled,W=gt.autoUpdate,B=gt.needsUpdate,H=gt.type;Kt(),Ee.autoReset=y,gt.enabled=F,gt.autoUpdate=W,gt.needsUpdate=B,gt.type=H}function wt(y){de("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function me(y){const F=y.target;F.removeEventListener("dispose",me),Fe(F)}function Fe(y){Yn(y),Gt.remove(y)}function Yn(y){const F=Gt.get(y).programs;F!==void 0&&(F.forEach(function(W){j.releaseProgram(W)}),y.isShaderMaterial&&j.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,W,B,H,St){F===null&&(F=ie);const Lt=H.isMesh&&H.matrixWorld.determinantAffine()<0,xt=ch(y,F,W,B,H);vt.setMaterial(B,Lt);let Et=W.index,Nt=1;if(B.wireframe===!0){if(Et=z.getWireframeAttribute(W),Et===void 0)return;Nt=2}const qt=W.drawRange,ae=W.attributes.position;let Dt=qt.start*Nt,ce=(qt.start+qt.count)*Nt;St!==null&&(Dt=Math.max(Dt,St.start*Nt),ce=Math.min(ce,(St.start+St.count)*Nt)),Et!==null?(Dt=Math.max(Dt,0),ce=Math.min(ce,Et.count)):ae!=null&&(Dt=Math.max(Dt,0),ce=Math.min(ce,ae.count));const Re=ce-Dt;if(Re<0||Re===1/0)return;pt.setup(H,B,xt,W,Et);let Me,ve=q;if(Et!==null&&(Me=S.get(Et),ve=_t,ve.setIndex(Me)),H.isMesh)B.wireframe===!0?(vt.setLineWidth(B.wireframeLinewidth*ue()),ve.setMode(U.LINES)):ve.setMode(U.TRIANGLES);else if(H.isLine){let Ve=B.linewidth;Ve===void 0&&(Ve=1),vt.setLineWidth(Ve*ue()),H.isLineSegments?ve.setMode(U.LINES):H.isLineLoop?ve.setMode(U.LINE_LOOP):ve.setMode(U.LINE_STRIP)}else H.isPoints?ve.setMode(U.POINTS):H.isSprite&&ve.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(te.get("WEBGL_multi_draw"))ve.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ve=H._multiDrawStarts,It=H._multiDrawCounts,Ke=H._multiDrawCount,pe=Et?S.get(Et).bytesPerElement:1,ai=Gt.get(B).currentProgram.getUniforms();for(let We=0;We<Ke;We++)ai.setValue(U,"_gl_DrawID",We),ve.render(Ve[We]/pe,It[We])}else if(H.isInstancedMesh)ve.renderInstances(Dt,Re,H.count);else if(W.isInstancedBufferGeometry){const Ve=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,It=Math.min(W.instanceCount,Ve);ve.renderInstances(Dt,Re,It)}else ve.render(Dt,Re)};function Ca(y,F,W,B){O!==null&&y.isNodeMaterial&&O.setObject(B,y),ut===!0&&K.setState(y,W,!1),y.transparent===!0&&y.side===Pe&&y.forceSinglePass===!1?(y.side=tn,y.needsUpdate=!0,$i(y,F,B),y.side=pi,y.needsUpdate=!0,$i(y,F,B),y.side=Pe):$i(y,F,B)}this.compile=function(y,F,W=null){W===null&&(W=y),O!==null&&O.renderStart(y,F,W),E=$.get(W),E.init(F),w.push(E),W.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),y!==W&&y.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),Rt=this.localClippingEnabled,ut=K.init(this.clippingPlanes,Rt),ut===!0&&K.setGlobalState(this.clippingPlanes,F),O!==null&&gt.render(E.state.shadowsArray,W,F);const B=new Set;return y.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const St=H.material;if(St)if(Array.isArray(St))for(let Lt=0;Lt<St.length;Lt++){const xt=St[Lt];Ca(xt,W,F,H),B.add(xt)}else Ca(St,W,F,H),B.add(St)}),E=w.pop(),O!==null&&O.renderEnd(),B},this.compileAsync=function(y,F,W=null){const B=this.compile(y,F,W);return new Promise(H=>{function St(){if(B.forEach(function(Lt){const Et=Gt.get(Lt).currentProgram;(Et===void 0||Et.isReady())&&B.delete(Lt)}),B.size===0){H(y);return}setTimeout(St,10)}te.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let yr=null;function oh(y){yr&&yr(y)}function Pa(){oi.stop()}function La(){oi.start()}const oi=new Zl;oi.setAnimationLoop(oh),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(y){yr=y,ct.setAnimationLoop(y),y===null?oi.stop():oi.start()},ct.addEventListener("sessionstart",Pa),ct.addEventListener("sessionend",La),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){de("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(y,F);const W=ct.enabled===!0&&ct.isPresenting===!0,B=D!==null&&(it===null||W)&&D.begin(C,it);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(F),F=ct.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,F,it),E=$.get(y,w.length),E.init(F),E.state.textureUnits=Vt.getTextureUnits(),w.push(E),yt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?mt.setFromArrayCamera(F):tt.setFromProjectionMatrix(yt,fn,F.reversedDepth),Rt=this.localClippingEnabled,ut=K.init(this.clippingPlanes,Rt),T=Mt.get(y,_.length),T.init(),_.push(T),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){const Lt=C.xr.getDepthSensingMesh();Lt!==null&&wr(Lt,F,-1/0,C.sortObjects)}wr(y,F,0,C.sortObjects),T.finish(),O!==null&&O.updateLights(E.state.lightsArray),C.sortObjects===!0&&T.sort(Pt,_e),oe=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,oe&&I.addToRenderList(T,y),this.info.autoReset===!0&&this.info.reset(),ut===!0&&K.beginShadows();const H=E.state.shadowsArray;if(gt.render(H,y,F),ut===!0&&K.endShadows(),(B&&D.hasRenderPass())===!1){const Lt=T.opaque,xt=T.transmissive;if(E.setupLights(),F.isArrayCamera){const Et=F.cameras;if(xt.length>0)for(let Nt=0,qt=Et.length;Nt<qt;Nt++){const ae=Et[Nt];Ia(Lt,xt,y,ae)}oe&&I.render(y);for(let Nt=0,qt=Et.length;Nt<qt;Nt++){const ae=Et[Nt];Da(T,y,ae,ae.viewport)}}else xt.length>0&&Ia(Lt,xt,y,F),oe&&I.render(y),Da(T,y,F)}it!==null&&k===0&&(Vt.updateMultisampleRenderTarget(it),Vt.updateRenderTargetMipmap(it)),B&&D.end(C),y.isScene===!0&&y.onAfterRender(C,y,F),pt.resetDefaultState(),X=-1,Q=null,w.pop(),w.length>0?(E=w[w.length-1],Vt.setTextureUnits(E.state.textureUnits),ut===!0&&K.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,O!==null&&O.renderEnd()};function wr(y,F,W,B){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)W=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){const Lt=F.isArrayCamera?mt:tt;if(!y.frustumCulled||y.intersectsFrustum(Lt)){B&&Ut.setFromMatrixPosition(y.matrixWorld).applyMatrix4(yt);const xt=at.update(y),Et=y.material;Et.visible&&T.push(y,xt,Et,W,Ut.z,null,F)}}else if(y.isMesh||y.isLine||y.isPoints){const Lt=F.isArrayCamera?mt:tt;if(!y.frustumCulled||y.intersectsFrustum(Lt)){const xt=at.update(y),Et=y.material;if(B&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ut.copy(y.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ut.copy(xt.boundingSphere.center)),Ut.applyMatrix4(y.matrixWorld).applyMatrix4(yt)),Array.isArray(Et)){const Nt=xt.groups;for(let qt=0,ae=Nt.length;qt<ae;qt++){const Dt=Nt[qt],ce=Et[Dt.materialIndex];ce&&ce.visible&&T.push(y,xt,ce,W,Ut.z,Dt,F)}}else Et.visible&&T.push(y,xt,Et,W,Ut.z,null,F)}}}const St=y.children;for(let Lt=0,xt=St.length;Lt<xt;Lt++)wr(St[Lt],F,W,B)}function Da(y,F,W,B){const{opaque:H,transmissive:St,transparent:Lt}=y;E.setupLightsView(W),ut===!0&&K.setGlobalState(C.clippingPlanes,W),B&&vt.viewport(et.copy(B)),H.length>0&&Es(H,F,W),St.length>0&&Es(St,F,W),Lt.length>0&&Es(Lt,F,W),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Ia(y,F,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[B.id]===void 0){const Dt=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[B.id]=new bn(1,1,{generateMipmaps:!0,type:Dt?Tn:sn,minFilter:ti,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}const St=E.state.transmissionRenderTarget[B.id],Lt=B.viewport||et;St.setSize(Lt.z*C.transmissionResolutionScale,Lt.w*C.transmissionResolutionScale);const xt=C.getRenderTarget(),Et=C.getActiveCubeFace(),Nt=C.getActiveMipmapLevel();C.setRenderTarget(St),C.getClearColor(Z),st=C.getClearAlpha(),st<1&&C.setClearColor(16777215,.5),C.clear(),oe&&I.render(W);const qt=C.toneMapping;C.toneMapping=Gn;const ae=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),E.setupLightsView(B),ut===!0&&K.setGlobalState(C.clippingPlanes,B),Es(y,W,B),Vt.updateMultisampleRenderTarget(St),Vt.updateRenderTargetMipmap(St),te.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ce=0,Re=F.length;ce<Re;ce++){const Me=F[ce],{object:ve,geometry:Ve,material:It,group:Ke}=Me;if(It.side===Pe&&ve.layers.test(B.layers)){const pe=It.side;It.side=tn,It.needsUpdate=!0,Na(ve,W,B,Ve,It,Ke),It.side=pe,It.needsUpdate=!0,Dt=!0}}Dt===!0&&(Vt.updateMultisampleRenderTarget(St),Vt.updateRenderTargetMipmap(St))}C.setRenderTarget(xt,Et,Nt),C.setClearColor(Z,st),ae!==void 0&&(B.viewport=ae),C.toneMapping=qt}function Es(y,F,W){const B=F.isScene===!0?F.overrideMaterial:null;for(let H=0,St=y.length;H<St;H++){const Lt=y[H],{object:xt,geometry:Et,group:Nt}=Lt;let qt=Lt.material;qt.allowOverride===!0&&B!==null&&(qt=B),xt.layers.test(W.layers)&&Na(xt,F,W,Et,qt,Nt)}}function Na(y,F,W,B,H,St){O!==null&&H.isNodeMaterial&&O.setObject(y,H),y.onBeforeRender(C,F,W,B,H,St),y.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),H.onBeforeRender(C,F,W,B,y,St),H.transparent===!0&&H.side===Pe&&H.forceSinglePass===!1?(H.side=tn,H.needsUpdate=!0,C.renderBufferDirect(W,F,B,H,y,St),H.side=pi,H.needsUpdate=!0,C.renderBufferDirect(W,F,B,H,y,St),H.side=Pe):C.renderBufferDirect(W,F,B,H,y,St),y.onAfterRender(C,F,W,B,H,St)}function Fa(y){let F=0;for(const W of y)W.texture!==null&&F++;return F}function $i(y,F,W){F.isScene!==!0&&(F=ie);const B=Gt.get(y),H=E.state.lights,St=E.state.shadowsArray,Lt=H.state.version,xt=j.getParameters(y,H.state,St,F,W,E.state.lightProbeGridArray),Et=j.getProgramCacheKey(xt);let Nt=B.programs;B.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,B.fog=F.fog;const qt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;B.envMap=R.get(y.envMap||B.environment,qt),B.envMapRotation=B.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,Nt===void 0&&(y.addEventListener("dispose",me),Nt=new Map,B.programs=Nt,B.programVariants=new Map);let ae=Nt.get(Et);if(ae!==void 0){if(B.currentProgram===ae&&B.lightsStateVersion===Lt)return Oa(y,xt),ae}else xt.uniforms=j.getUniforms(y),O!==null&&y.isNodeMaterial&&O.build(y,W,xt),y.onBeforeCompile(xt,C),ae=j.acquireProgram(xt,Et),Nt.set(Et,ae),B.uniforms=xt.uniforms;const Dt=B.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Dt.clippingPlanes=K.uniform),Oa(y,xt),B.needsLights=hh(y),B.lightsStateVersion=Lt,B.needsLights&&(Dt.ambientLightColor.value=H.state.ambient,Dt.lightProbe.value=H.state.probe,Dt.sunLights.value=H.state.sun,Dt.sunLightShadows.value=H.state.sunShadow,Dt.directionalLights.value=H.state.directional,Dt.directionalLightShadows.value=H.state.directionalShadow,Dt.spotLights.value=H.state.spot,Dt.spotLightShadows.value=H.state.spotShadow,Dt.rectAreaLights.value=H.state.rectArea,Dt.ltc_1.value=H.state.rectAreaLTC1,Dt.ltc_2.value=H.state.rectAreaLTC2,Dt.pointLights.value=H.state.point,Dt.pointLightShadows.value=H.state.pointShadow,Dt.hemisphereLights.value=H.state.hemi,Dt.sunShadowMatrix.value=H.state.sunShadowMatrix,Dt.sunShadowCascade.value=H.state.sunShadowCascade,Dt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Dt.spotLightMatrix.value=H.state.spotLightMatrix,Dt.spotLightMap.value=H.state.spotLightMap,Dt.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=Fa(E.state.lightProbeGridArray),B.currentProgram=ae,B.uniformsList=null,ae}function ah(y,F,W,B,H){const St=Gt.get(y),Lt=St.currentProgram.id+","+B+","+H;let xt=St.programVariants.get(Lt);return xt===void 0?(xt=$i(y,F,W),St.programVariants.set(Lt,xt)):(St.currentProgram=xt,St.uniformsList=null,St.outputColorSpace=B,St.toneMapping=H),xt}function Ua(y){if(y.uniformsList===null){const F=y.currentProgram.getUniforms();y.uniformsList=sr.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function Oa(y,F){const W=Gt.get(y);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function ch(y,F,W,B,H){F.isScene!==!0&&(F=ie),Vt.resetTextureUnits();const St=F.fog,Lt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?F.environment:null,xt=it===null?C.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:le.workingColorSpace,Et=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Nt=R.get(B.envMap||Lt,Et),qt=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ae=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Dt=!!W.morphAttributes.position,ce=!!W.morphAttributes.normal,Re=!!W.morphAttributes.color;let Me=Gn;B.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Me=C.toneMapping);const ve=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ve=ve!==void 0?ve.length:0,It=Gt.get(B),Ke=E.state.lights;if(ut===!0&&(Rt===!0||y!==Q)){const ye=y===Q&&B.id===X;K.setState(B,y,ye)}let pe=!1,ai=!1;B.version===It.__version?It.needsLights&&It.lightsStateVersion!==Ke.state.version||H.isBatchedMesh&&It.batching===!1||!H.isBatchedMesh&&It.batching===!0||H.isBatchedMesh&&It.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&It.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&It.instancing===!1||!H.isInstancedMesh&&It.instancing===!0||H.isSkinnedMesh&&It.skinning===!1||!H.isSkinnedMesh&&It.skinning===!0||H.isInstancedMesh&&It.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&It.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&It.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&It.instancingMorph===!1&&H.morphTexture!==null||It.envMap!==Nt||B.fog===!0&&It.fog!==St||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==K.numPlanes||It.numIntersection!==K.numIntersection)||It.vertexAlphas!==qt||It.vertexTangents!==ae||It.morphTargets!==Dt||It.morphNormals!==ce||It.morphColors!==Re||It.morphTargetsCount!==Ve||It.numLightProbeGrids!==Fa(E.state.lightProbeGridArray)?pe=!0:(It.outputColorSpace!==xt||It.toneMapping!==Me)&&(ai=!0):(pe=!0,It.__version=B.version);let We=It.currentProgram;(pe===!0||ai===!0)&&(We=ai===!0?ah(B,F,H,xt,Me):$i(B,F,H),O&&B.isNodeMaterial&&O.onUpdateProgram(B,We,It));let Ts=!1,qn=!1,ci=!1;const he=We.getUniforms(),Be=It.uniforms;if(vt.useProgram(We.program)&&(Ts=!0,qn=!0,ci=!0),B.id!==X&&(X=B.id,qn=!0),Ts||Q!==y){vt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),he.setValue(U,"projectionMatrix",y.projectionMatrix),he.setValue(U,"viewMatrix",y.matrixWorldInverse);const Ue=he.map.cameraPosition;Ue!==void 0&&Ue.setValue(U,Zt.setFromMatrixPosition(y.matrixWorld)),xe.logarithmicDepthBuffer&&he.setValue(U,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&he.setValue(U,"isOrthographic",y.isOrthographicCamera===!0),Q!==y&&(Q=y,qn=!0,ci=!0)}if(It.needsLights&&(Ke.state.sunShadowMap.length>0&&he.setValue(U,"sunShadowMap",Ke.state.sunShadowMap,Vt),Ke.state.directionalShadowMap.length>0&&he.setValue(U,"directionalShadowMap",Ke.state.directionalShadowMap,Vt),Ke.state.spotShadowMap.length>0&&he.setValue(U,"spotShadowMap",Ke.state.spotShadowMap,Vt),Ke.state.pointShadowMap.length>0&&he.setValue(U,"pointShadowMap",Ke.state.pointShadowMap,Vt)),H.isSkinnedMesh){he.setOptional(U,H,"bindMatrix"),he.setOptional(U,H,"bindMatrixInverse");const ye=H.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),he.setValue(U,"boneTexture",ye.boneTexture,Vt))}H.isBatchedMesh&&(he.setOptional(U,H,"batchingTexture"),he.setValue(U,"batchingTexture",H._matricesTexture,Vt),he.setOptional(U,H,"batchingIdTexture"),he.setValue(U,"batchingIdTexture",H._indirectTexture,Vt),he.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&he.setValue(U,"batchingColorTexture",H._colorsTexture,Vt));const cn=W.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&J.update(H,W,We),(qn||It.receiveShadow!==H.receiveShadow)&&(It.receiveShadow=H.receiveShadow,he.setValue(U,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&F.environment!==null&&(Be.envMapIntensity.value=F.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=fg()),qn){if(he.setValue(U,"toneMappingExposure",C.toneMappingExposure),It.needsLights&&lh(Be,ci),St&&B.fog===!0&&ft.refreshFogUniforms(Be,St),ft.refreshMaterialUniforms(Be,B,lt,Ct,E.state.transmissionRenderTarget[y.id]),It.needsLights&&It.numLightProbeGrids>0){const ye=M;let Ue=0;for(const Cn of E.state.lightProbeGridArray)Cn.texture!==null&&(ye.textures[Ue]=Cn.texture,ye.min[Ue]=Cn.boundingBox.min,ye.max[Ue]=Cn.boundingBox.max,ye.resolution[Ue]=Cn.resolution,Ue++);for(const Cn in ye)ye[Cn].length=Ue;Be.probesSH.value=ye.textures,Be.probesMin.value=ye.min,Be.probesMax.value=ye.max,Be.probesResolution.value=ye.resolution}sr.upload(U,Ua(It),Be,Vt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(sr.upload(U,Ua(It),Be,Vt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&he.setValue(U,"center",H.center),he.setValue(U,"modelViewMatrix",H.modelViewMatrix),he.setValue(U,"normalMatrix",H.normalMatrix),he.setValue(U,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){const ye=B.uniformsGroups;for(let Ue=0,Cn=ye.length;Ue<Cn;Ue++){const za=ye[Ue];Ot.update(za,We),Ot.bind(za,We)}}return We}function lh(y,F){y.ambientLightColor.needsUpdate=F,y.lightProbe.needsUpdate=F,y.sunLights.needsUpdate=F,y.sunLightShadows.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function hh(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(y,F,W){const B=Gt.get(y);B.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Gt.get(y.texture).__webglTexture=F,Gt.get(y.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){const W=Gt.get(y);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(y,F=0,W=0){it=y,Y=F,k=W;let B=null,H=!1,St=!1;if(y){const xt=Gt.get(y);if(xt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(U.FRAMEBUFFER,xt.__webglFramebuffer),et.copy(y.viewport),At.copy(y.scissor),Bt=y.scissorTest,vt.viewport(et),vt.scissor(At),vt.setScissorTest(Bt),X=-1;return}else if(xt.__webglFramebuffer===void 0)Vt.setupRenderTarget(y);else if(xt.__hasExternalTextures)Vt.rebindTextures(y,Gt.get(y.texture).__webglTexture,Gt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const qt=y.depthTexture;if(xt.__boundDepthTexture!==qt){if(qt!==null&&Gt.has(qt)&&(y.width!==qt.image.width||y.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(y)}}const Et=y.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(St=!0);const Nt=Gt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Nt[F])?B=Nt[F][W]:B=Nt[F],H=!0):y.samples>0&&Vt.useMultisampledRTT(y)===!1?B=Gt.get(y).__webglMultisampledFramebuffer:Array.isArray(Nt)?B=Nt[W]:B=Nt,et.copy(y.viewport),At.copy(y.scissor),Bt=y.scissorTest}else et.copy(Ht).multiplyScalar(lt).floor(),At.copy(Qt).multiplyScalar(lt).floor(),Bt=ne;if(W!==0&&(B=V),vt.bindFramebuffer(U.FRAMEBUFFER,B)&&vt.drawBuffers(y,B),vt.viewport(et),vt.scissor(At),vt.setScissorTest(Bt),H){const xt=Gt.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,xt.__webglTexture,W)}else if(St){const xt=F;for(let Et=0;Et<y.textures.length;Et++){const Nt=Gt.get(y.textures[Et]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Et,Nt.__webglTexture,W,xt)}}else if(y!==null&&W!==0){const xt=Gt.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xt.__webglTexture,W)}X=-1};function Ba(y){const F=Gt.get(y);return(F.__readFormat!==y.format||F.__readType!==y.type)&&(F.__readFormat=y.format,F.__readType=y.type,F.__formatReadable=xe.textureFormatReadable(y.format),F.__typeReadable=xe.textureTypeReadable(y.type)),F}this.readRenderTargetPixels=function(y,F,W,B,H,St,Lt,xt=0){if(!(y&&y.isWebGLRenderTarget)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Gt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Lt!==void 0&&(Et=Et[Lt],Array.isArray(Et)&&(Et=Et[0])),Et){vt.bindFramebuffer(U.FRAMEBUFFER,Et);try{const Nt=y.textures[xt],qt=Nt.format,ae=Nt.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xt);const Dt=Ba(Nt);if(Dt.__formatReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-B&&W>=0&&W<=y.height-H&&U.readPixels(F,W,B,H,ht.convert(qt),ht.convert(ae),St)}finally{const Nt=it!==null?Gt.get(it).__webglFramebuffer:null;vt.bindFramebuffer(U.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(y,F,W,B,H,St,Lt,xt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Gt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Lt!==void 0&&(Et=Et[Lt],Array.isArray(Et)&&(Et=Et[0])),Et)if(F>=0&&F<=y.width-B&&W>=0&&W<=y.height-H){vt.bindFramebuffer(U.FRAMEBUFFER,Et);const Nt=y.textures[xt],qt=Nt.format,ae=Nt.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xt);const Dt=Ba(Nt);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ce=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ce),U.bufferData(U.PIXEL_PACK_BUFFER,St.byteLength,U.STREAM_READ),U.readPixels(F,W,B,H,ht.convert(qt),ht.convert(ae),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);const Re=it!==null?Gt.get(it).__webglFramebuffer:null;vt.bindFramebuffer(U.FRAMEBUFFER,Re);const Me=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Yh(U,Me,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ce),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,St),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ce),U.deleteSync(Me),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,W=0){const B=Math.pow(2,-W),H=Math.floor(y.image.width*B),St=Math.floor(y.image.height*B),Lt=F!==null?F.x:0,xt=F!==null?F.y:0;Vt.setTexture2D(y,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Lt,xt,H,St),vt.unbindTexture()},this.copyTextureToTexture=function(y,F,W=null,B=null,H=0,St=0){let Lt,xt,Et,Nt,qt,ae,Dt,ce,Re;const Me=y.isCompressedTexture?y.mipmaps[St]:y.image;if(W!==null)Lt=W.max.x-W.min.x,xt=W.max.y-W.min.y,Et=W.isBox3?W.max.z-W.min.z:1,Nt=W.min.x,qt=W.min.y,ae=W.isBox3?W.min.z:0;else{const he=Math.pow(2,-H);Lt=Math.floor(Me.width*he),xt=Math.floor(Me.height*he),y.isDataArrayTexture?Et=Me.depth:y.isData3DTexture?Et=Math.floor(Me.depth*he):Et=1,Nt=0,qt=0,ae=0}B!==null?(Dt=B.x,ce=B.y,Re=B.z):(Dt=0,ce=0,Re=0);const ve=ht.convert(F.format),Ve=ht.convert(F.type);let It;F.isData3DTexture?(Vt.setTexture3D(F,0),It=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Vt.setTexture2DArray(F,0),It=U.TEXTURE_2D_ARRAY):(Vt.setTexture2D(F,0),It=U.TEXTURE_2D),vt.activeTexture(U.TEXTURE0),vt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),vt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),vt.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);const Ke=vt.getParameter(U.UNPACK_ROW_LENGTH),pe=vt.getParameter(U.UNPACK_IMAGE_HEIGHT),ai=vt.getParameter(U.UNPACK_SKIP_PIXELS),We=vt.getParameter(U.UNPACK_SKIP_ROWS),Ts=vt.getParameter(U.UNPACK_SKIP_IMAGES);vt.pixelStorei(U.UNPACK_ROW_LENGTH,Me.width),vt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Me.height),vt.pixelStorei(U.UNPACK_SKIP_PIXELS,Nt),vt.pixelStorei(U.UNPACK_SKIP_ROWS,qt),vt.pixelStorei(U.UNPACK_SKIP_IMAGES,ae);const qn=y.isDataArrayTexture||y.isData3DTexture,ci=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){const he=Gt.get(y),Be=Gt.get(F),cn=Gt.get(he.__renderTarget),ye=Gt.get(Be.__renderTarget);vt.bindFramebuffer(U.READ_FRAMEBUFFER,cn.__webglFramebuffer),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ue=0;Ue<Et;Ue++)qn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gt.get(y).__webglTexture,H,ae+Ue),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gt.get(F).__webglTexture,St,Re+Ue)),U.blitFramebuffer(Nt,qt,Nt+Lt,qt+xt,Dt,ce,Dt+Lt,ce+xt,U.DEPTH_BUFFER_BIT,U.NEAREST);vt.bindFramebuffer(U.READ_FRAMEBUFFER,null),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||y.isRenderTargetTexture||Gt.has(y)){const he=Gt.get(y),Be=Gt.get(F);vt.bindFramebuffer(U.READ_FRAMEBUFFER,P),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let cn=0;cn<Et;cn++)qn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,he.__webglTexture,H,ae+cn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,he.__webglTexture,H),ci?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Be.__webglTexture,St,Re+cn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Be.__webglTexture,St),H!==0?U.blitFramebuffer(Nt,qt,Nt+Lt,qt+xt,Dt,ce,Dt+Lt,ce+xt,U.COLOR_BUFFER_BIT,U.NEAREST):ci?U.copyTexSubImage3D(It,St,Dt,ce,Re+cn,Nt,qt,Lt,xt):U.copyTexSubImage2D(It,St,Dt,ce,Nt,qt,Lt,xt);vt.bindFramebuffer(U.READ_FRAMEBUFFER,null),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ci?y.isDataTexture||y.isData3DTexture?U.texSubImage3D(It,St,Dt,ce,Re,Lt,xt,Et,ve,Ve,Me.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(It,St,Dt,ce,Re,Lt,xt,Et,ve,Me.data):U.texSubImage3D(It,St,Dt,ce,Re,Lt,xt,Et,ve,Ve,Me):y.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,St,Dt,ce,Lt,xt,ve,Ve,Me.data):y.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,St,Dt,ce,Me.width,Me.height,ve,Me.data):U.texSubImage2D(U.TEXTURE_2D,St,Dt,ce,Lt,xt,ve,Ve,Me);vt.pixelStorei(U.UNPACK_ROW_LENGTH,Ke),vt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pe),vt.pixelStorei(U.UNPACK_SKIP_PIXELS,ai),vt.pixelStorei(U.UNPACK_SKIP_ROWS,We),vt.pixelStorei(U.UNPACK_SKIP_IMAGES,Ts),St===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&U.generateMipmap(It),vt.unbindTexture()},this.initRenderTarget=function(y){Gt.get(y).__webglFramebuffer===void 0&&Vt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Vt.setTextureCube(y,0):y.isData3DTexture?Vt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Vt.setTexture2DArray(y,0):Vt.setTexture2D(y,0),vt.unbindTexture()},this.resetState=function(){Y=0,k=0,it=null,vt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}function nt(s,t={}){return new mn({color:s,roughness:.72,metalness:.02,...t})}function ya(s,{skyColor:t=12118271,fogNear:e=24,fogFar:n=60}={}){s.background=new se(t),s.fog=new ha(t,e,n);const i=new Xl(16775920,10216104,1.15);i.position.set(0,20,0),s.add(i);const r=new dr(16774358,1.38);r.position.set(10,18,12),s.add(r);const o=new dr(11066623,.52);return o.position.set(-10,8,-10),s.add(o),{hemi:i,sun:r,rim:o}}function Mr(s=.28){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,4,32,32,30);n.addColorStop(0,`rgba(74, 46, 26, ${s})`),n.addColorStop(.55,`rgba(74, 46, 26, ${s*.45})`),n.addColorStop(1,"rgba(74, 46, 26, 0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const i=new gr(t);return i.generateMipmaps=!1,i.minFilter=Te,i.magFilter=Te,i.needsUpdate=!0,new Le({map:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})}function Ft(s,t,e,n=.14){const i=Math.min(n,s*.35,t*.35,e*.35),r=Math.max(.005,s/2-i),o=Math.max(.005,t/2-i),a=Math.min(i*.5,r*.8,o*.8),c=new gi;c.moveTo(-r+a,-o),c.lineTo(r-a,-o),c.quadraticCurveTo(r,-o,r,-o+a),c.lineTo(r,o-a),c.quadraticCurveTo(r,o,r-a,o),c.lineTo(-r+a,o),c.quadraticCurveTo(-r,o,-r,o-a),c.lineTo(-r,-o+a),c.quadraticCurveTo(-r,-o,-r+a,-o);const l=Math.max(.01,e-i*2),h=new An(c,{depth:l,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:i,bevelThickness:i,curveSegments:4});return h.center(),h}function vi(s=.55,t=.27,e=.18){const n=new gi;for(let r=0;r<10;r++){const o=r*Math.PI/5+Math.PI/2,a=r%2===0?s:t,c=Math.cos(o)*a,l=Math.sin(o)*a;r===0?n.moveTo(c,l):n.lineTo(c,l)}n.closePath();const i=new An(n,{depth:e,bevelEnabled:!0,bevelThickness:.08,bevelSize:.07,bevelSegments:3});return i.center(),i}function ri(s=1){const t=new Tt,e=nt(16777215,{roughness:.85}),n=[[0,.25,0,.72],[-.65,.05,.05,.52],[.65,.05,-.05,.54],[-.25,-.08,.35,.42],[.3,-.08,-.3,.42]],i=new re(1,14,12);return n.forEach(([r,o,a,c])=>{const l=new A(i,e);l.position.set(r,o,a),l.scale.set(c*1.05,c*.88,c),t.add(l)}),t.scale.setScalar(s),t}function qi(s=1,t=7788146){const e=new Tt,n=nt(11564360),i=nt(t),r=nt(16737394,{roughness:.5}),o=new A(new Xt(.14,.2,.72,14),n);o.position.y=.36,o.castShadow=!0,o.receiveShadow=!0,e.add(o);const a=new re(1,14,12);return[[0,1.05,0,.46],[-.3,.86,.14,.34],[.3,.86,-.1,.34],[.05,.86,-.28,.32],[-.08,.88,.3,.3]].forEach(([c,l,h,d])=>{const u=new A(a,i);u.position.set(c,l,h),u.scale.setScalar(d),u.castShadow=!0,u.receiveShadow=!0,e.add(u)}),[[-.26,.96,.32],[.32,1.02,.2],[.02,1.24,.3]].forEach(([c,l,h])=>{const d=new A(a,r);d.position.set(c,l,h),d.scale.setScalar(.1),d.castShadow=!0,e.add(d)}),e.scale.setScalar(s),e}class _n{constructor(t,e=90){this.group=new Tt,t.add(this.group),this.starGeo=vi(.16,.08,.05),this.dotGeo=new re(.11,10,8),this.palette=[16743065,16767322,7393023,12227839,8119186,16754268,16777215],this.mats=this.palette.map(n=>nt(n,{emissive:n,emissiveIntensity:.14})),this.pool=[],this.active=[];for(let n=0;n<e;n++){const i=n%2===0,r=new A(i?this.starGeo:this.dotGeo,this.mats[n%this.mats.length]);r.visible=!1,this.group.add(r),this.pool.push({mesh:r,vx:0,vy:0,vz:0,vrx:0,vry:0,life:0,maxLife:1,baseScale:1})}}burst(t,e,n,{count:i=18,speed:r=4.5,upBoost:o=4.2,scale:a=1}={}){for(let c=0;c<i;c++){const l=this.pool.length>0?this.pool.pop():this.active.shift();if(!l)break;const h=Math.PI*2*c/i+(Math.random()-.5)*.4,d=r*(.45+Math.random()*.75);l.mesh.position.set(t,e,n),l.mesh.rotation.set(Math.random()*6,Math.random()*6,0),l.baseScale=a*(.7+Math.random()*.65),l.mesh.scale.setScalar(l.baseScale),l.mesh.visible=!0,l.vx=Math.cos(h)*d,l.vz=Math.sin(h)*d,l.vy=o*(.6+Math.random()*.7),l.vrx=(Math.random()-.5)*9,l.vry=(Math.random()-.5)*9,l.life=0,l.maxLife=.75+Math.random()*.45,this.active.push(l)}}update(t){for(let e=this.active.length-1;e>=0;e--){const n=this.active[e];n.life+=t;const i=n.life/n.maxLife;if(i>=1){n.mesh.visible=!1,this.active.splice(e,1),this.pool.push(n);continue}n.vy-=11.5*t,n.mesh.position.x+=n.vx*t,n.mesh.position.y+=n.vy*t,n.mesh.position.z+=n.vz*t,n.mesh.rotation.x+=n.vrx*t,n.mesh.rotation.y+=n.vry*t;const r=n.baseScale*(i>.6?Math.max(.01,(1-i)/.4):1);n.mesh.scale.setScalar(r)}}}function He(s){if(!s)return;const t=new Set,e=new Set,n=new Set,i=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap"];s.traverse(r=>{r.geometry&&!t.has(r.geometry)&&(t.add(r.geometry),r.geometry.dispose()),r.material&&(Array.isArray(r.material)?r.material:[r.material]).forEach(a=>{if(!(!a||e.has(a))){e.add(a);for(const c of i){const l=a[c];l&&!n.has(l)&&(n.add(l),l.dispose())}a.dispose()}}),r.shadow&&(r.shadow.map&&(r.shadow.map.dispose(),r.shadow.map=null),r.shadow.mapPass&&(r.shadow.mapPass.dispose(),r.shadow.mapPass=null))})}const es=6,Fn=1.28,mg=5,gg=[{id:"cube",label:"方塊",icon:"🧱"},{id:"roof",label:"屋頂",icon:"🔺"},{id:"cylinder",label:"圓塔",icon:"🏛️"},{id:"arch",label:"拱門",icon:"🌉"},{id:"tree",label:"小樹",icon:"🌳"},{id:"star",label:"星星",icon:"⭐"},{id:"eraser",label:"橡皮擦",icon:"🧹"}],Xc=[{hex:16743315,css:"#FF7B93",name:"粉紅"},{hex:7261183,css:"#6ECBFF",name:"天空藍"},{hex:16767065,css:"#FFD859",name:"奶油黃"},{hex:8119186,css:"#7BE392",name:"薄荷綠"},{hex:12227839,css:"#BA94FF",name:"薰衣草"},{hex:16754268,css:"#FFA65C",name:"暖橘"}],Js=[{text:"任務：放上 5 個積木蓋房子！",check:s=>s.length>=5},{text:"任務：疊出 3 層高的高塔！",check:s=>s.some(t=>t.level>=2)},{text:"任務：種 2 棵小樹＋放 1 顆星星！",check:s=>s.filter(t=>t.shape==="tree").length>=2&&s.filter(t=>t.shape==="star").length>=1},{text:"任務：打造 10 個積木的夢幻城堡！",check:s=>s.length>=10}];class _g{constructor({domElement:t,hudEl:e,width:n,height:i}){this.domElement=t,this.hudEl=e,this.scene=new an,this.camera=new je(42,n/i,.1,100),this.selectedShape="cube",this.selectedColor=Xc[0].hex,this.missionIdx=0,this.missionDone=!1,this.yaw=Math.PI*.25,this.pitch=.64,this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.distance=this._calcDistance(n,i),this.blocks=[],this.clouds=[],this.animatingBlocks=[],this.pickables=[],this.timers=[],this.destroyed=!1,this.raycaster=new _r,this.time=0,this.dragState=null,this._buildWorld(),this._buildStarterVillage(),this._buildHud(),this._bindInput(),this._updateCamera(1)}_buildWorld(){ya(this.scene,{skyColor:12445951,fogNear:26,fogFar:62}),this.bursts=new _n(this.scene,48),this.shadowMat=Mr(.32),this.shadowGeo=new pn(1.38,1.38);const t=es*Fn+1.2,e=new A(Ft(t*.94,1.3,t*.94,.42),nt(13933674));e.position.y=-.82,this.scene.add(e);const n=new A(Ft(t,.56,t,.26),nt(9166975));n.position.y=-.26,this.scene.add(n);const i=new fe(Fn*.93,.12,Fn*.93),r=nt(10873751),o=nt(9823112),a=(es-1)*Fn/2;for(let c=0;c<es;c++)for(let l=0;l<es;l++){const h=new A(i,(c+l)%2===0?r:o);h.position.set(c*Fn-a,.02,l*Fn-a),h.userData={isTile:!0,gx:c,gz:l},this.scene.add(h),this.pickables.push(h)}[[-9,3.2,-7,1.15,.35],[9.5,4.2,-5,1,-.28],[-7.5,-1.5,8.5,.95,.24],[8.5,1.2,8.2,1.2,-.22]].forEach(([c,l,h,d,u],f)=>{const p=ri(d);p.position.set(c,l,h),this.scene.add(p),this.clouds.push({mesh:p,baseY:l,spd:u,phase:f*1.4})}),this.geos={cube:Ft(1.06,1.06,1.06,.16),roof:new si(.76,1.05,4),cylinder:new Xt(.46,.48,1.06,20),star:vi(.44,.22,.16)},this.geos.roof.rotateY(Math.PI/4)}_buildStarterVillage(){this._placeBlock(1,1,"cube",7261183,!0),this._placeBlock(1,1,"roof",16743315,!0),this._placeBlock(4,1,"tree",8119186,!0)}_gridToWorld(t,e){const n=(es-1)*Fn/2;return{x:t*Fn-n,z:e*Fn-n}}_createBlockMesh(t,e){const n=nt(e);let i;if(t==="cube")i=new A(this.geos.cube,n),i.position.y=.53;else if(t==="roof")i=new A(this.geos.roof,n),i.position.y=.56;else if(t==="cylinder")i=new A(this.geos.cylinder,n),i.position.y=.53;else if(t==="arch"){i=new Tt;const a=Ft(.32,.92,.86,.08),c=Ft(1.06,.34,.9,.1),l=new A(a,n);l.position.set(-.36,.46,0);const h=new A(a,n);h.position.set(.36,.46,0);const d=new A(c,n);d.position.set(0,.88,0),[l,h,d].forEach(u=>{u.castShadow=!0,u.receiveShadow=!0,i.add(u)})}else if(t==="tree")i=qi(.84);else if(t==="star"){i=new Tt;const a=new A(new Xt(.06,.08,.55,10),nt(16774368));a.position.y=.28;const c=new A(this.geos.star,nt(16767050,{emissive:16755200,emissiveIntensity:.25,roughness:.38}));c.position.y=.82,c.userData.spinStar=!0,a.castShadow=!0,c.castShadow=!0,i.add(a,c)}const r=new Tt,o=new A(this.shadowGeo,this.shadowMat);return o.rotation.x=-Math.PI/2,o.position.y=.015,o.raycast=()=>{},r.add(o,i),r}_getStackHeight(t,e){let n=-1;for(const i of this.blocks)i.gx===t&&i.gz===e&&i.level>n&&(n=i.level);return n+1}_placeBlock(t,e,n,i,r=!1){const o=this._getStackHeight(t,e);if(o>=mg){rt.playBoing(.85);return}const{x:a,z:c}=this._gridToWorld(t,e),l=.08+o*1.06,h=this._createBlockMesh(n,i);h.position.set(a,r?l:l+2.2,c);const d={gx:t,gz:e,level:o,shape:n,colorHex:i,mesh:h,targetY:l};h.traverse(u=>{u.userData.blockRecord=d}),this.scene.add(h),this.blocks.push(d),this.pickables.push(h),r||(this.animatingBlocks.push({record:d,t:0,startY:l+2.2}),rt.playBlockPlace(o),this.bursts.burst(a,l+.35,c,{count:14,speed:3.4,upBoost:3.2,scale:.9}),this._checkMission())}_disposeBlockMesh(t){const e=new Set([...Object.values(this.geos||{}),this.shadowGeo]),n=new Set([this.shadowMat]),i=new Set,r=new Set;t.traverse(o=>{o.geometry&&!e.has(o.geometry)&&!i.has(o.geometry)&&(i.add(o.geometry),o.geometry.dispose()),o.material&&(Array.isArray(o.material)?o.material:[o.material]).forEach(c=>{c&&!n.has(c)&&!r.has(c)&&(r.add(c),c.dispose())})})}_removeBlock(t){const e=this.blocks.indexOf(t);if(e===-1)return;this.blocks.splice(e,1);const n=this.pickables.indexOf(t.mesh);n!==-1&&this.pickables.splice(n,1);const i=t.mesh.position;this.bursts.burst(i.x,i.y+.4,i.z,{count:12,speed:3.2,upBoost:2.8,scale:.8}),this.scene.remove(t.mesh),this._disposeBlockMesh(t.mesh),rt.playPop(2)}_checkMission(){if(this.missionDone)return;const t=Js[this.missionIdx];if(t&&t.check(this.blocks)){this.missionDone=!0,rt.playCelebrate(),rt.playVoice("blocks_goal",{force:!0}),this.bursts.burst(0,2.5,0,{count:40,speed:6.5,upBoost:6.5,scale:1.3});const e=this.hudEl.querySelector("#blocks-mission");e&&(e.classList.add("done"),e.textContent="🎉 任務完成！你好棒！");const n=setTimeout(()=>{if(this.destroyed)return;this.missionIdx=(this.missionIdx+1)%Js.length,this.missionDone=!1;const i=this.hudEl.querySelector("#blocks-mission");i&&(i.classList.remove("done"),i.textContent=`🎯 ${Js[this.missionIdx].text}`)},3600);this.timers.push(n)}}_buildHud(){this.hudEl.innerHTML=`
      <div class="hud3d-top">
        <div id="blocks-mission" class="clay-pill mission-pill">🎯 ${Js[0].text}</div>
        <button id="blocks-clear" class="clay-pill action-pill" type="button">🔄 重蓋</button>
      </div>
      <div class="hud3d-bottom blocks-dock">
        <div class="dock-row colors-row" id="blocks-colors">
          ${Xc.map((t,e)=>`<button class="color-dot ${e===0?"active":""}" data-hex="${t.hex}" style="background:${t.css}" aria-label="${t.name}" type="button"></button>`).join("")}
        </div>
        <div class="dock-row shapes-row" id="blocks-shapes">
          ${gg.map((t,e)=>`<button class="shape-btn ${e===0?"active":""}" data-shape="${t.id}" type="button">
                <span class="shape-ico">${t.icon}</span>
                <span class="shape-txt">${t.label}</span>
              </button>`).join("")}
        </div>
      </div>
    `,this.hudEl.querySelector("#blocks-colors").addEventListener("pointerdown",t=>{const e=t.target.closest(".color-dot");e&&(t.stopPropagation(),rt.unlock(),rt.playSoftTap(),this.selectedColor=Number(e.dataset.hex),this.selectedShape==="eraser"&&(this.selectedShape="cube",this.hudEl.querySelectorAll(".shape-btn").forEach(n=>n.classList.toggle("active",n.dataset.shape==="cube"))),this.hudEl.querySelectorAll(".color-dot").forEach(n=>n.classList.remove("active")),e.classList.add("active"))}),this.hudEl.querySelector("#blocks-shapes").addEventListener("pointerdown",t=>{const e=t.target.closest(".shape-btn");e&&(t.stopPropagation(),rt.unlock(),rt.playSoftTap(),this.selectedShape=e.dataset.shape,this.hudEl.querySelectorAll(".shape-btn").forEach(n=>n.classList.remove("active")),e.classList.add("active"))}),this.hudEl.querySelector("#blocks-clear").addEventListener("pointerdown",t=>{for(t.stopPropagation(),rt.unlock(),rt.playBoing(.95);this.blocks.length>0;){const e=this.blocks.pop(),n=this.pickables.indexOf(e.mesh);n!==-1&&this.pickables.splice(n,1),this.scene.remove(e.mesh),this._disposeBlockMesh(e.mesh)}this.bursts.burst(0,1.2,0,{count:22,speed:5,upBoost:4.5})})}_bindInput(){this._onDown=t=>{t.preventDefault(),rt.unlock(),this.dragState={pointerId:t.pointerId,startX:t.clientX,startY:t.clientY,lastX:t.clientX,lastY:t.clientY,moved:0}},this._onMove=t=>{if(!this.dragState||t.pointerId!==this.dragState.pointerId)return;const e=t.clientX-this.dragState.lastX,n=t.clientY-this.dragState.lastY;this.dragState.moved+=Math.hypot(e,n),this.dragState.lastX=t.clientX,this.dragState.lastY=t.clientY,this.dragState.moved>8&&(this.targetYaw-=e*.0075,this.targetPitch=Math.max(.32,Math.min(1.18,this.targetPitch+n*.0055)))},this._onUp=t=>{if(!this.dragState||t.pointerId!==this.dragState.pointerId)return;const e=this.dragState.moved<12;this.dragState=null,e&&this._handleTap(t.clientX,t.clientY)},this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0})}_handleTap(t,e){const n=this.domElement.getBoundingClientRect(),i=new ot((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1);this.raycaster.setFromCamera(i,this.camera);const r=this.raycaster.intersectObjects(this.pickables,!0);if(r.length===0)return;const o=r[0].object,a=o.userData.blockRecord;if(this.selectedShape==="eraser"){a&&this._removeBlock(a);return}a?this._placeBlock(a.gx,a.gz,this.selectedShape,this.selectedColor):o.userData.isTile&&this._placeBlock(o.userData.gx,o.userData.gz,this.selectedShape,this.selectedColor)}_updateCamera(t){this.yaw+=(this.targetYaw-this.yaw)*t,this.pitch+=(this.targetPitch-this.pitch)*t;const e=this.distance,n=Math.sin(this.yaw)*Math.cos(this.pitch)*e,i=Math.sin(this.pitch)*e+.8,r=Math.cos(this.yaw)*Math.cos(this.pitch)*e;this.camera.position.set(n,i,r),this.camera.lookAt(0,.8,0)}_calcDistance(t,e){const n=Math.max(.38,t/Math.max(1,e)),i=aa.degToRad(this.camera.fov),r=2*Math.atan(Math.tan(i/2)*n),o=n<.7?12.4:11.4,a=o/2/Math.tan(r/2),c=o/2/Math.tan(i/2);return Math.max(13.2,Math.min(25.5,Math.max(a,c)*1.05))}resize(t,e){this.camera.aspect=t/e,this.distance=this._calcDistance(t,e),this.camera.updateProjectionMatrix(),this._updateCamera(1)}update(t){this.time+=t,this._updateCamera(Math.min(1,t*10));for(const e of this.clouds)e.mesh.position.y=e.baseY+Math.sin(this.time*.9+e.phase)*.32,e.mesh.rotation.y+=e.spd*t*.15;for(const e of this.blocks)e.shape==="star"&&(e.mesh.rotation.y+=t*1.4);for(let e=this.animatingBlocks.length-1;e>=0;e--){const n=this.animatingBlocks[e];n.t+=t/.34;const i=n.record.mesh;if(n.t>=1){i.position.y=n.record.targetY,i.scale.set(1,1,1),this.animatingBlocks.splice(e,1);continue}if(n.t<.6){const r=n.t/.6;i.position.y=n.startY+(n.record.targetY-n.startY)*(r*r),i.scale.set(.92,1.12,.92)}else{const r=(n.t-.6)/.4,o=Math.sin(r*Math.PI)*.24;i.position.y=n.record.targetY,i.scale.set(1+o,1-o,1+o)}}this.bursts.update(t)}destroy(){this.destroyed=!0,this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp)}}const xg=[{id:"bear",imgKey:"bearIdle",url:"./assets/bear-idle.webp",accent:16762011},{id:"cat",imgKey:"cat",url:"./assets/animal-cat.webp",accent:16765083},{id:"dog",imgKey:"dog",url:"./assets/animal-dog.webp",accent:16769192},{id:"frog",imgKey:"frog",url:"./assets/animal-frog.webp",accent:12251821},{id:"duck",imgKey:"duck",url:"./assets/animal-duck.webp",accent:16773273},{id:"bunny",imgKey:"bunny",url:"./assets/animal-bunny.webp",accent:16765411},{id:"strawberry",imgKey:"foodStrawberry",url:"./assets/food-strawberry.webp",accent:16757697},{id:"sun",imgKey:"sun",url:"./assets/sun.webp",accent:16771228}],Yc=[{id:"easy",label:"⭐ 6張",colsLand:3,rowsLand:2,colsPort:2,rowsPort:3},{id:"mid",label:"⭐⭐ 12張",colsLand:4,rowsLand:3,colsPort:3,rowsPort:4},{id:"hard",label:"⭐⭐⭐ 16張",colsLand:4,rowsLand:4,colsPort:4,rowsPort:4}];class vg{constructor({domElement:t,hudEl:e,width:n,height:i,sharedImages:r={},options:o={}}){this.domElement=t,this.hudEl=e,this.sharedImages=r,this.width=n,this.height=i,this.isPortrait=i>n,this.destroyed=!1,this.scene=new an,this.camera=new je(40,n/i,.1,100),this.levelIdx=0,this.cards=[],this.pickables=[],this.flipped=[],this.locked=!1,this.matchesFound=0,this.totalPairs=3,this.clouds=[],this.timers=[],this.roundGeos=[],this.roundMats=[],this.time=0,this.boardSpanW=8,this.boardSpanH=6,this.raycaster=new _r,this.loadedTextures=new Map,this._buildWorld(),this._buildHud(),this._startLevel(0),this._bindInput(),this.resize(n,i),o.previewFlip&&this.cards.length>=2&&(this.cards[0].isFlipped=!0,this.cards[0].flipAngle=Math.PI,this.cards[0].targetAngle=Math.PI,this.cards[1].isFlipped=!0,this.cards[1].flipAngle=Math.PI,this.cards[1].targetAngle=Math.PI)}_getFaceTexture(t){if(this.loadedTextures.has(t.id))return this.loadedTextures.get(t.id);const e=192,n=document.createElement("canvas");n.width=e,n.height=e;const i=n.getContext("2d"),r=()=>{i.fillStyle="#FFFDF8",i.fillRect(0,0,e,e),i.beginPath(),i.arc(e/2,e/2,e*.41,0,Math.PI*2),i.fillStyle=`#${t.accent.toString(16).padStart(6,"0")}66`,i.fill()},o=h=>{r();const d=e*.8,u=Math.min(d/h.width,d/h.height),f=h.width*u,p=h.height*u;i.drawImage(h,(e-f)/2,(e-p)/2,f,p)};r();const a=this.sharedImages[t.imgKey],c=!!(a&&a.complete&&a.naturalWidth>0);c&&o(a);const l=new gr(n);if(l.colorSpace=qe,l.generateMipmaps=!1,l.minFilter=Te,l.magFilter=Te,l.needsUpdate=!0,this.loadedTextures.set(t.id,l),!c){const h=new Image;h.crossOrigin="anonymous",h.onload=()=>{this.destroyed||!this.loadedTextures.has(t.id)||(o(h),l.needsUpdate=!0)},h.src=t.url}return l}_buildWorld(){ya(this.scene,{skyColor:13364991,fogNear:28,fogFar:75}),this.bursts=new _n(this.scene,48),this.shadowMat=Mr(.32),this.tableGroup=new Tt,this.scene.add(this.tableGroup),[[-9.5,2.2,-7.5,1.15],[9.5,2.8,-7,1.05],[-8.5,-1.2,7.5,.9],[8.5,-.5,7.2,1]].forEach(([t,e,n,i],r)=>{const o=ri(i);o.position.set(t,e,n),this.scene.add(o),this.clouds.push({mesh:o,baseY:e,phase:r*1.3})}),this.cardLayer=new Tt,this.scene.add(this.cardLayer),this.starGeo=vi(.38,.19,.08),this.backStarMat=nt(16768870,{emissive:16755234,emissiveIntensity:.18,roughness:.45})}_rebuildTable(t,e){for(;this.tableGroup.children.length>0;){const a=this.tableGroup.children[0];this.tableGroup.remove(a),He(a)}const n=t+1.8,i=e+1.8,r=new A(Ft(n,.9,i,.36),nt(15778454));r.position.y=-.56,r.receiveShadow=!0;const o=new A(Ft(n-.5,.24,i-.5,.12),nt(16773596));o.position.y=-.1,o.receiveShadow=!0,this.tableGroup.add(r,o),this.boardSpanW=n,this.boardSpanH=i}_clearCards(){for(this.timers.forEach(t=>clearTimeout(t)),this.timers=[];this.cardLayer.children.length>0;)this.cardLayer.remove(this.cardLayer.children[0]);this.roundGeos.forEach(t=>t.dispose()),this.roundGeos=[],this.roundMats.forEach(t=>t.dispose()),this.roundMats=[],this.cards=[],this.pickables=[],this.flipped=[],this.locked=!1}_startLevel(t){this._clearCards(),this.levelIdx=t;const e=Yc[t],n=this.isPortrait?e.colsPort:e.colsLand,i=this.isPortrait?e.rowsPort:e.rowsLand;this.totalPairs=n*i/2,this.matchesFound=0;const r=[...xg].sort(()=>Math.random()-.5).slice(0,this.totalPairs),o=[...r,...r].sort(()=>Math.random()-.5),a=n<=3?2.05:1.7,c=i<=3?2.05:1.68,l=n<=3?.42:.32,h=n*a+(n-1)*l,d=i*c+(i-1)*l;this._rebuildTable(h,d);const u=Ft(a,.28,c,.1),f=Ft(a*.94,.04,c*.94,.02),p=new pn(a*.84,c*.84),x=new pn(a*1.18,c*1.18);this.roundGeos.push(u,f,p,x);const m=[10454527,8112895,16749752,8183960].map(b=>nt(b)),g=nt(16775146);this.roundMats.push(...m,g);const v=new Map;o.forEach((b,M)=>{const T=M%n,E=Math.floor(M/n),_=-h/2+T*(a+l)+a/2,w=-d/2+E*(c+l)+c/2,D=new A(x,this.shadowMat);D.rotation.x=-Math.PI/2,D.position.set(_+.06,.032,w+.08),D.raycast=()=>{},this.cardLayer.add(D);const C=new Tt;C.position.set(_,.18,w);const L=new A(u,m[(T+E)%m.length]);C.add(L);const O=new A(this.starGeo,this.backStarMat);O.rotation.x=-Math.PI/2,O.position.y=.16,O.scale.setScalar(n<=3?1:.82),C.add(O);const V=new A(f,g);V.position.y=-.14,C.add(V);let P=v.get(b.id);if(!P){const k=this._getFaceTexture(b);P=new Le({map:k,side:Pe}),v.set(b.id,P),this.roundMats.push(P)}const G=new A(p,P);G.rotation.x=Math.PI/2,G.scale.set(-1,-1,1),G.position.y=-.168,C.add(G);const Y={index:M,pairId:b.id,group:C,baseX:_,baseZ:w,isFlipped:!1,isMatched:!1,flipAngle:0,targetAngle:0,hopT:0,shakeT:0,matchCelebrateT:0};C.traverse(k=>{k.userData.cardRec=Y}),this.cardLayer.add(C),this.cards.push(Y),this.pickables.push(C)}),this._updateHudProgress(),this.hudEl.querySelectorAll(".lvl-btn").forEach((b,M)=>b.classList.toggle("active",M===t)),this._fitCamera()}_fitCamera(){const t=Math.max(.35,this.width/Math.max(1,this.height)),e=aa.degToRad(this.camera.fov),n=2*Math.atan(Math.tan(e/2)*t),i=this.boardSpanW*(t<.7?1.12:1.16),r=this.boardSpanH*(t<.7?1.38:1.34),o=i/2/Math.tan(n/2),a=r/2/Math.tan(e/2),c=Math.max(o,a,10.5);this.camera.position.set(0,c*.9,c*.44),this.camera.lookAt(0,-.05,.25),this.camera.updateProjectionMatrix()}_updateHudProgress(){const t=this.hudEl.querySelector("#memory-progress");t&&(t.textContent=`⭐ 配對進度：${this.matchesFound} / ${this.totalPairs}`)}_buildHud(){this.hudEl.innerHTML=`
      <div class="hud3d-top">
        <div id="memory-progress" class="clay-pill mission-pill">⭐ 配對進度：0 / 3</div>
      </div>
      <div class="hud3d-bottom memory-dock">
        ${Yc.map((t,e)=>`<button class="clay-pill lvl-btn ${e===0?"active":""}" data-lvl="${e}" type="button">${t.label}</button>`).join("")}
        <button id="memory-reset" class="clay-pill action-pill" type="button">🔄 洗牌</button>
      </div>
    `,this.hudEl.querySelectorAll(".lvl-btn").forEach(t=>{t.addEventListener("pointerdown",e=>{e.stopPropagation(),rt.unlock(),rt.playSoftTap(),this._startLevel(Number(t.dataset.lvl))})}),this.hudEl.querySelector("#memory-reset").addEventListener("pointerdown",t=>{t.stopPropagation(),rt.unlock(),rt.playBoing(1.05),this._startLevel(this.levelIdx)})}_bindInput(){this._onDown=t=>{if(t.preventDefault(),rt.unlock(),this.locked)return;const e=this.domElement.getBoundingClientRect(),n=new ot((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1);this.raycaster.setFromCamera(n,this.camera);const i=this.raycaster.intersectObjects(this.pickables,!0);if(i.length===0)return;const r=i[0].object.userData.cardRec;r&&this._flipCard(r)},this.domElement.addEventListener("pointerdown",this._onDown)}_flipCard(t){if(!(t.isFlipped||t.isMatched||this.flipped.length>=2)&&(t.isFlipped=!0,t.targetAngle=Math.PI,t.hopT=1,this.flipped.push(t),rt.playCardFlip(),this.flipped.length===2)){this.locked=!0;const[e,n]=this.flipped;if(e.pairId===n.pairId){const i=setTimeout(()=>{if(!this.destroyed)if(e.isMatched=!0,n.isMatched=!0,e.matchCelebrateT=1,n.matchCelebrateT=1,this.matchesFound++,this._updateHudProgress(),this.bursts.burst(e.baseX,.9,e.baseZ,{count:16,speed:4,upBoost:4.2}),this.bursts.burst(n.baseX,.9,n.baseZ,{count:16,speed:4,upBoost:4.2}),this.flipped=[],this.locked=!1,this.matchesFound>=this.totalPairs){rt.playCelebrate(),rt.playVoice("memory_win",{force:!0});const r=setTimeout(()=>{this.destroyed||this.bursts.burst(0,2,0,{count:44,speed:6.5,upBoost:6.5,scale:1.3})},350);this.timers.push(r)}else rt.playMatchSuccess(),rt.playVoice("match_ok",{force:!0})},420);this.timers.push(i)}else{const i=setTimeout(()=>{if(this.destroyed)return;e.shakeT=1,n.shakeT=1,rt.playBoing(.8);const r=setTimeout(()=>{this.destroyed||(e.isFlipped=!1,n.isFlipped=!1,e.targetAngle=0,n.targetAngle=0,e.hopT=.7,n.hopT=.7,this.flipped=[],this.locked=!1)},420);this.timers.push(r)},650);this.timers.push(i)}}}resize(t,e){const n=this.isPortrait;if(this.width=t,this.height=e,this.isPortrait=e>t,this.camera.aspect=t/e,n!==this.isPortrait&&this.cards.length>0&&this.matchesFound===0){this._startLevel(this.levelIdx);return}this._fitCamera()}update(t){this.time+=t;for(const e of this.clouds)e.mesh.position.y=e.baseY+Math.sin(this.time*.8+e.phase)*.3;for(const e of this.cards){e.flipAngle+=(e.targetAngle-e.flipAngle)*Math.min(1,t*12),e.group.rotation.z=e.flipAngle;let n=.18;if(e.hopT>0&&(e.hopT=Math.max(0,e.hopT-t*2.6),n+=Math.sin(e.hopT*Math.PI)*1.15),e.matchCelebrateT>0){e.matchCelebrateT=Math.max(0,e.matchCelebrateT-t*1.6),n+=Math.sin(e.matchCelebrateT*Math.PI)*1.25;const r=1+Math.sin(e.matchCelebrateT*Math.PI)*.16;e.group.scale.setScalar(r)}else e.group.scale.setScalar(e.isMatched?.96:1);let i=0;e.shakeT>0&&(e.shakeT=Math.max(0,e.shakeT-t*2.8),i=Math.sin(e.shakeT*Math.PI*5)*.16),e.group.position.set(e.baseX+i,n,e.baseZ)}this.bursts.update(t)}destroy(){this.destroyed=!0,this._clearCards(),this.domElement.removeEventListener("pointerdown",this._onDown),this.starGeo&&this.starGeo.dispose(),this.backStarMat&&this.backStarMat.dispose(),this.shadowMat&&(this.shadowMat.map&&this.shadowMat.map.dispose(),this.shadowMat.dispose()),this.loadedTextures.forEach(t=>t.dispose()),this.loadedTextures.clear()}}const ns=10,Un=10.6;class Mg{constructor({domElement:t,hudEl:e,width:n,height:i}){this.domElement=t,this.hudEl=e,this.scene=new an,this.camera=new je(44,n/i,.1,120),this.collected=0,this.round=1,this.time=0,this.stars=[],this.clouds=[],this.puffs=[],this.boostPads=[],this.timers=[],this.destroyed=!1,this.carPos=new N(0,0,5.2),this.carAngle=Math.PI*.5,this.carSpeed=0,this.carHopY=0,this.carHopVel=0,this.targetPos=null,this.isPointerDown=!1,this.puffTimer=0,this.raycaster=new _r,this.groundPlane=new Mn(new N(0,1,0),0),this._buildWorld(),this._buildCar(),this._spawnStars(),this._buildHud(),this._bindInput(),this.resize(n,i),this._snapCamera()}_getDesiredCameraPos(){const t=Math.max(.38,this.camera.aspect||1),e=aa.degToRad(this.camera.fov),n=2*Math.atan(Math.tan(e/2)*t),r=(t<.75?17.5:19.5)/2/Math.tan(n/2),o=Math.max(13.8,Math.min(26.5,r*.74)),a=Math.max(11.6,Math.min(22.5,r*.65));return{x:this.carPos.x*.4,y:a,z:this.carPos.z*.4+o}}_snapCamera(){const t=this._getDesiredCameraPos();this.camera.position.set(t.x,t.y,t.z),this.camera.lookAt(this.carPos.x*.35,.3,this.carPos.z*.35)}_buildWorld(){ya(this.scene,{skyColor:11461887,fogNear:28,fogFar:75}),this.bursts=new _n(this.scene,56),this.shadowMat=Mr(.34);const t=new pn(1,1),e=new A(new Xt(36,36,1.2,40),nt(7788277,{roughness:.45}));e.position.y=-1.25,this.scene.add(e);const n=new A(new Xt(Un+1.15,Un+1.6,.9,36),nt(16770995));n.position.y=-.58,this.scene.add(n);const i=new A(new Xt(Un+.15,Un+.35,.65,36),nt(8969854));i.position.y=-.32,this.scene.add(i);const r=new A(new rn(4.4,6.7,40),nt(16246468));r.rotation.x=-Math.PI/2,r.position.y=.015,this.scene.add(r);const o=new A(new Xt(2.6,3.1,.5,24),nt(7852398));o.position.y=.18,this.scene.add(o);const a=this._createMiniClayBarn();a.position.set(0,.4,-.3),a.rotation.y=.3,this.scene.add(a);const c=new A(t,this.shadowMat);c.rotation.x=-Math.PI/2,c.scale.set(2.9,2.7,1),c.position.set(.08,.435,-.22),this.scene.add(c),[[-8.2,-3.5,1.05],[8.4,-2.8,1.1],[-7.6,5.2,.95],[7.8,5.4,1],[.4,-8.5,1.15],[-2,.8,.78],[2.1,.5,.82]].forEach(([d,u,f])=>{const p=qi(f);p.position.set(d,0,u),this.scene.add(p);const x=new A(t,this.shadowMat);x.rotation.x=-Math.PI/2,x.scale.set(1.55*f,1.55*f,1),x.position.set(d+.06,.025,u+.06),this.scene.add(x)}),this.carShadow=new A(t,this.shadowMat),this.carShadow.rotation.x=-Math.PI/2,this.carShadow.scale.set(2.35,3,1),this.carShadow.position.set(this.carPos.x,.03,this.carPos.z),this.scene.add(this.carShadow),[{x:5.55,z:0},{x:-5.55,z:0}].forEach(d=>{const u=new A(new Xt(1.05,1.15,.14,24),nt(16751840,{emissive:16737988,emissiveIntensity:.2}));u.position.set(d.x,.06,d.z),u.receiveShadow=!0,this.scene.add(u);const f=new A(new Xt(.65,.65,.16,20),nt(16769126,{emissive:16759552,emissiveIntensity:.25}));f.position.set(d.x,.07,d.z),this.scene.add(f),this.boostPads.push({x:d.x,z:d.z,cooldown:0})}),[[-14,7,-12,1.8],[15,8.5,-10,1.6],[0,9,-17,2],[-16,6,6,1.4],[16,6.5,5,1.5]].forEach(([d,u,f,p],x)=>{const m=ri(p);m.position.set(d,u,f),this.scene.add(m),this.clouds.push({mesh:m,baseY:u,phase:x*1.1})}),this.targetRing=new A(new Qe(.7,.12,12,28),nt(16769126,{emissive:16758528,emissiveIntensity:.45})),this.targetRing.rotation.x=Math.PI/2,this.targetRing.position.y=.12,this.targetRing.visible=!1,this.scene.add(this.targetRing);const l=new re(.22,10,8),h=nt(16777215,{roughness:.9});for(let d=0;d<16;d++){const u=new A(l,h);u.visible=!1,this.scene.add(u),this.puffs.push({mesh:u,life:0,maxLife:.55,vy:1.2})}}_createMiniClayBarn(){const t=new Tt,e=new A(Ft(2,1.4,1.8,.18),nt(15885421));e.position.y=.7,e.castShadow=!0,e.receiveShadow=!0,t.add(e);const n=new A(new si(1.65,1.1,4),nt(13187911));n.rotation.y=Math.PI/4,n.position.y=1.9,n.castShadow=!0,t.add(n);const i=new A(Ft(.72,.88,.14,.06),nt(16773596));return i.position.set(0,.45,.88),t.add(i),t}_buildCar(){this.carGroup=new Tt,this.carBodyGroup=new Tt,this.carGroup.add(this.carBodyGroup);const t=new A(Ft(1.38,.62,2.05,.24),nt(16739977));t.position.y=.52,t.castShadow=!0,t.receiveShadow=!0,this.carBodyGroup.add(t);const e=new A(Ft(1.12,.45,.18,.08),nt(10216191,{roughness:.35}));e.position.set(0,.96,.35),e.rotation.x=-.25,e.castShadow=!0,this.carBodyGroup.add(e);const n=new re(.16,12,10),i=nt(16773529,{emissive:16766287,emissiveIntensity:.45});[-.42,.42].forEach(p=>{const x=new A(n,i);x.position.set(p,.56,1),this.carBodyGroup.add(x)});const r=new A(new re(.36,14,12),nt(13931864));r.position.set(0,1.12,-.14),r.castShadow=!0,this.carBodyGroup.add(r);const o=new re(.13,10,8);[-.28,.28].forEach(p=>{const x=new A(o,nt(13931864));x.position.set(p,1.4,-.14),this.carBodyGroup.add(x)});const a=new A(new re(.14,10,8),nt(16573901));a.position.set(0,1.06,.16),this.carBodyGroup.add(a);const c=nt(2299924,{roughness:.15}),l=new re(.055,8,8);[-.13,.13].forEach(p=>{const x=new A(l,c);x.position.set(p,1.16,.17),this.carBodyGroup.add(x)}),this.wheels=[];const h=new Xt(.32,.32,.24,18);h.rotateZ(Math.PI/2);const d=new Xt(.15,.15,.26,14);d.rotateZ(Math.PI/2);const u=nt(4864048),f=nt(16774628);[[-.72,.32,.6],[.72,.32,.6],[-.72,.32,-.6],[.72,.32,-.6]].forEach(([p,x,m])=>{const g=new Tt;g.position.set(p,x,m);const v=new A(h,u);v.castShadow=!0;const b=new A(d,f);g.add(v,b),this.carGroup.add(g),this.wheels.push(g)}),this.carGroup.position.copy(this.carPos),this.carGroup.rotation.y=this.carAngle,this.scene.add(this.carGroup)}_spawnStars(){for(const t of this.stars)this.scene.remove(t.group);this.stars=[],this.collected=0,this.starGeo||(this.starGeo=vi(.56,.27,.2),this.starMat=nt(16767821,{emissive:16754688,emissiveIntensity:.32,roughness:.35}),this.ringGeo=new rn(.5,.72,24),this.ringMat=nt(16774056,{emissive:16764992,emissiveIntensity:.3,side:Pe}));for(let t=0;t<ns;t++){const e=t/ns*Math.PI*2+(this.round-1)*.35,n=t%2===0?5.55:8.2,i=Math.cos(e)*n,r=Math.sin(e)*n,o=new Tt;o.position.set(i,0,r);const a=new A(this.starGeo,this.starMat);a.position.y=.95,a.castShadow=!0;const c=new A(this.ringGeo,this.ringMat);c.rotation.x=-Math.PI/2,c.position.y=.04,o.add(a,c),this.scene.add(o),this.stars.push({group:o,starMesh:a,x:i,z:r,phase:t*.7,active:!0})}this._updateHudScore()}_buildHud(){this.hudEl.innerHTML=`
      <div class="hud3d-top">
        <div id="driver-score" class="clay-pill mission-pill">⭐ 收集星星：0 / ${ns}</div>
        <button id="driver-honk" class="clay-pill action-pill" type="button">📯 叭叭！</button>
      </div>
      <div class="hud3d-bottom driver-hint-wrap">
        <div class="clay-pill hint-pill">👆 點一下或滑動草地，小車車就會開過去喔！</div>
      </div>
    `,this.hudEl.querySelector("#driver-honk").addEventListener("pointerdown",t=>{t.stopPropagation(),rt.unlock(),rt.playCarHonk(),this.carHopVel=5.4,this.bursts.burst(this.carPos.x,this.carPos.y+1.4,this.carPos.z,{count:12,speed:3.4,upBoost:3.5})})}_updateHudScore(){const t=this.hudEl.querySelector("#driver-score");t&&(t.textContent=`⭐ 收集星星：${this.collected} / ${ns}`)}_projectToIsland(t,e){const n=this.domElement.getBoundingClientRect(),i=new ot((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1);this.raycaster.setFromCamera(i,this.camera);const r=new N;if(!this.raycaster.ray.intersectPlane(this.groundPlane,r))return null;const o=Math.hypot(r.x,r.z);if(o>Un-.8){const a=(Un-.8)/o;r.x*=a,r.z*=a}return r}_bindInput(){this._onDown=t=>{t.preventDefault(),rt.unlock(),this.isPointerDown=!0;const e=this._projectToIsland(t.clientX,t.clientY);e&&(this.targetPos=e,this.targetRing.position.set(e.x,.12,e.z),this.targetRing.visible=!0,rt.playSoftTap())},this._onMove=t=>{if(!this.isPointerDown)return;const e=this._projectToIsland(t.clientX,t.clientY);e&&(this.targetPos=e,this.targetRing.position.set(e.x,.12,e.z),this.targetRing.visible=!0)},this._onUp=()=>{this.isPointerDown=!1},this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0})}_spawnExhaustPuff(){const t=this.puffs.find(i=>!i.mesh.visible);if(!t)return;const e=this.carPos.x-Math.sin(this.carAngle)*1.15,n=this.carPos.z-Math.cos(this.carAngle)*1.15;t.mesh.position.set(e,.35+this.carHopY,n),t.mesh.scale.setScalar(.55),t.mesh.visible=!0,t.life=0}resize(t,e){this.camera.aspect=t/e,this.isPortrait=e>t,this.camera.updateProjectionMatrix()}update(t){this.time+=t;for(const i of this.clouds)i.mesh.position.y=i.baseY+Math.sin(this.time*.7+i.phase)*.4;if(this.targetRing.visible){const i=1+Math.sin(this.time*9)*.14;this.targetRing.scale.setScalar(i)}let e=0;if(this.targetPos){const i=this.targetPos.x-this.carPos.x,r=this.targetPos.z-this.carPos.z,o=Math.hypot(i,r);if(o>.45){let c=Math.atan2(i,r)-this.carAngle;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;const l=c*Math.min(1,t*8.5);this.carAngle+=l,e=Math.max(-.22,Math.min(.22,c*.25));const h=Math.min(8.6,3.2+o*1.15);this.carSpeed+=(h-this.carSpeed)*Math.min(1,t*7)}else this.carSpeed*=Math.pow(.08,t),!this.isPointerDown&&o<.55&&(this.targetRing.visible=!1,this.targetPos=null)}else this.carSpeed*=Math.pow(.06,t);if(this.carSpeed>.05){this.carPos.x+=Math.sin(this.carAngle)*this.carSpeed*t,this.carPos.z+=Math.cos(this.carAngle)*this.carSpeed*t;const i=Math.hypot(this.carPos.x,this.carPos.z);i<2.85&&i>.001&&(this.carPos.x=this.carPos.x/i*2.85,this.carPos.z=this.carPos.z/i*2.85),i>Un-.7&&(this.carPos.x=this.carPos.x/i*(Un-.7),this.carPos.z=this.carPos.z/i*(Un-.7));for(const r of this.wheels)r.rotation.x+=this.carSpeed*t*2.4;this.puffTimer+=t,this.puffTimer>.14&&(this.puffTimer=0,this._spawnExhaustPuff())}if((this.carHopY>0||this.carHopVel>0)&&(this.carHopY+=this.carHopVel*t,this.carHopVel-=18*t,this.carHopY<=0&&(this.carHopY=0,this.carHopVel=0)),this.carGroup.position.set(this.carPos.x,this.carHopY,this.carPos.z),this.carGroup.rotation.y=this.carAngle,this.carBodyGroup.rotation.z=-e,this.carBodyGroup.position.y=Math.sin(this.time*14)*Math.min(.04,this.carSpeed*.006),this.carShadow){const i=Math.max(.55,1-this.carHopY*.18);this.carShadow.position.set(this.carPos.x,.03,this.carPos.z),this.carShadow.rotation.z=-this.carAngle,this.carShadow.scale.set(2.35*i,3*i,1)}for(const i of this.boostPads)i.cooldown>0?i.cooldown-=t:Math.hypot(this.carPos.x-i.x,this.carPos.z-i.z)<1.35&&(i.cooldown=1.4,this.carHopVel=6.5,this.carSpeed=10.5,rt.playBoing(1.3),this.bursts.burst(i.x,.5,i.z,{count:16,speed:4.5,upBoost:4.8}));for(const i of this.stars)if(i.active&&(i.starMesh.rotation.y+=t*2.2,i.starMesh.position.y=.95+Math.sin(this.time*3.2+i.phase)*.18,Math.hypot(this.carPos.x-i.x,this.carPos.z-i.z)<1.65&&(i.active=!1,i.group.visible=!1,this.collected++,this.carHopVel=4.2,this._updateHudScore(),this.bursts.burst(i.x,1,i.z,{count:22,speed:4.8,upBoost:5.2,scale:1.15}),rt.playStarCollect(this.collected),rt.playVoice(`count_${Math.min(10,this.collected)}`,{force:!0}),this.collected>=ns))){rt.playCelebrate();const r=setTimeout(()=>{this.destroyed||this.bursts.burst(this.carPos.x,2.2,this.carPos.z,{count:48,speed:7,upBoost:7,scale:1.4})},300),o=setTimeout(()=>{this.destroyed||(this.round++,this._spawnStars())},3400);this.timers.push(r,o)}for(const i of this.puffs){if(!i.mesh.visible)continue;i.life+=t;const r=i.life/i.maxLife;if(r>=1){i.mesh.visible=!1;continue}i.mesh.position.y+=i.vy*t;const o=.55+r*.65;i.mesh.scale.setScalar(o*(1-r*.65))}const n=this._getDesiredCameraPos();this.camera.position.x+=(n.x-this.camera.position.x)*Math.min(1,t*3.5),this.camera.position.y+=(n.y-this.camera.position.y)*Math.min(1,t*3.5),this.camera.position.z+=(n.z-this.camera.position.z)*Math.min(1,t*3.5),this.camera.lookAt(this.carPos.x*.35,.3,this.carPos.z*.35),this.bursts.update(t)}destroy(){this.destroyed=!0,this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp)}}const Sg='"PingFang TC", "Hiragino Maru Gothic ProN", "Microsoft JhengHei", sans-serif';function Wt(s,t={}){return new mn({color:s,roughness:.28,metalness:.1,...t})}function gn(s=14262374,t={}){return new mn({color:s,roughness:.64,metalness:.02,...t})}function Vi(s=16240478,t={}){return new mn({color:s,emissive:8015884,emissiveIntensity:.24,roughness:.24,metalness:.26,...t})}function Wi(s=4936552,t={}){return new mn({color:s,roughness:.36,metalness:.22,...t})}function Ms(s=16773301,t={}){return new mn({color:s,emissive:s,emissiveIntensity:.42,roughness:.16,metalness:.08,...t})}function kn(s=28){const t=new je(s,1,.1,120);return t.position.set(0,0,20),t.lookAt(0,0,0),t}function Vn(s,t,e,n,i,r=0){const o=Math.max(.35,t/Math.max(1,e));s.aspect=o;const a=s.fov*Math.PI/180,c=Math.tan(a/2),l=c*o,h=i/2/c,d=n/2/l,u=Math.max(h,d);s.position.set(0,r,u),s.lookAt(0,r,0),s.updateProjectionMatrix(),s.updateMatrixWorld();const f=2*u*c,p=f*o;return{dist:u,visibleW:p,visibleH:f,aspect:o,centerY:r}}const qc=new _r,to=new ot,Zc=new Mn(new N(0,0,1),0);function $e(s,t,e,n,i=0,r=new N){const o=e.getBoundingClientRect();return to.x=(s-o.left)/Math.max(1,o.width)*2-1,to.y=-((t-o.top)/Math.max(1,o.height))*2+1,Zc.constant=-i,qc.setFromCamera(to,n),qc.ray.intersectPlane(Zc,r),r}function Wn(s,{skyColor:t=12314879,hemiSky:e=16776693,hemiGround:n=11724464,hemiIntensity:i=1.25,sunColor:r=16774358,sunIntensity:o=1.32,rimColor:a=12115199,rimIntensity:c=.56}={}){s.background=new se(t);const l=new Xl(e,n,i);l.position.set(0,16,8),s.add(l);const h=new dr(r,o);h.position.set(7,12,16),s.add(h);const d=new dr(a,c);return d.position.set(-10,-5,10),s.add(d),{hemi:l,sun:h,rim:d}}function Xn(s,t,e,n=44,i=34,r=-4.5){const o=document.createElement("canvas");o.width=16,o.height=128;const a=o.getContext("2d"),c=a.createLinearGradient(0,0,0,128);c.addColorStop(0,s),c.addColorStop(.56,t),c.addColorStop(1,e),a.fillStyle=c,a.fillRect(0,0,16,128);const l=new gr(o);l.colorSpace=qe,l.generateMipmaps=!1,l.minFilter=Te,l.magFilter=Te;const h=new Le({map:l,depthWrite:!1,toneMapped:!1}),d=new A(new pn(n,i),h);return d.position.z=r,d}function Ss(s,{bg:t="#FFFFFF",border:e="#FFD699",color:n="#5C3E2E",canvasW:i=256,canvasH:r=96,worldW:o=1.6,worldH:a=.6,fontSize:c=44}={}){const l=document.createElement("canvas");l.width=i,l.height=r;const h=l.getContext("2d"),d=(x,m={})=>{const g=m.bg||t,v=m.border||e,b=m.color||n;h.clearRect(0,0,i,r);const M=8,T=(r-M*2)/2;h.beginPath(),h.roundRect(M,M,i-M*2,r-M*2,T),h.fillStyle=g,h.fill(),h.lineWidth=7,h.strokeStyle=v,h.stroke(),h.fillStyle=b,h.font=`900 ${c}px ${Sg}`,h.textAlign="center",h.textBaseline="middle",h.fillText(x,i/2,r/2+2)};d(s);const u=new gr(l);u.colorSpace=qe,u.generateMipmaps=!1,u.minFilter=Te,u.magFilter=Te;const f=new Le({map:u,transparent:!0,depthWrite:!1,toneMapped:!1}),p=new A(new pn(o,a),f);return p.userData.updateText=(x,m)=>{d(x,m),u.needsUpdate=!0},p}function Zi(s=.7,t=.22,e=.24){const n=Mr(e);return new A(new pn(s*2,t*2),n)}function On(s,{z:t=.34,y:e=0,x:n=0,scale:i=1,happy:r=!1,smileColor:o=3875868}={}){const a=new Tt;a.position.set(n,e,t),a.scale.setScalar(i);const c=Wt(2628116,{roughness:.14}),l=new Le({color:16777215}),h=nt(16742297,{roughness:.7,transparent:!0,opacity:.58}),d=nt(o,{roughness:.45}),u=new re(.11,10,8);[-.36,.36].forEach(M=>{const T=new A(u,h);T.position.set(M,-.09,.01),T.scale.set(1.15,.72,.45),a.add(T)});const f=new Tt,p=new re(.088,12,10),x=new re(.032,8,8);[-.22,.22].forEach(M=>{const T=new A(p,c);T.position.set(M,.06,.02),T.scale.set(1,1.08,.75),f.add(T);const E=new A(x,l);E.position.set(M-.026,.095,.075),f.add(E)}),f.visible=!r,a.add(f);const m=new Tt,g=new Qe(.09,.025,8,14,Math.PI*.85);[-.22,.22].forEach(M=>{const T=new A(g,d);T.position.set(M,.03,.03),T.rotation.z=Math.PI*.075,m.add(T)}),m.visible=r,a.add(m);const v=new Qe(.115,.024,8,14,Math.PI*.78),b=new A(v,d);return b.position.set(0,-.03,.025),b.rotation.z=Math.PI*1.11,a.add(b),s.add(a),{face:a,normalEyes:f,happyEyes:m,smile:b}}function fr(s=.24,t=.14){const e=new Tt,n=Wi(3093314),i=Wt(16708568),r=Vi(16107596),o=new A(new Xt(s,s,t,18),n);o.rotation.x=Math.PI/2,e.add(o);const a=new A(new Xt(s*.76,s*.76,t+.02,16),i);a.rotation.x=Math.PI/2,e.add(a);const c=new fe(s*1.44,s*.14,t+.035);for(let h=0;h<3;h++){const d=new A(c,n);d.rotation.z=h*Math.PI/3,e.add(d)}const l=new A(new Xt(s*.26,s*.26,t+.055,12),r);return l.rotation.x=Math.PI/2,e.add(l),e}function yg(){const s=new Tt,t=[],e=2.65,n=1.25,i=Wt(16774626),r=Wt(15227472),o=Wt(5005427),a=Vi(15911003),c=Wi(3554122),l=Ms(16768910,{emissive:16762460,emissiveIntensity:.62}),h=gn(7227181),d=new A(Ft(e+.16,.22,n*.92,.05),c);d.position.set(0,.34,0),s.add(d),[-.78,.78].forEach(st=>{const dt=new A(new fe(.95,.18,n*.82),c);dt.position.set(st,.24,0),s.add(dt),[-.22,.22].forEach(Ct=>{const lt=new A(new Xt(.055,.055,.14,8),a);lt.position.set(st+Ct,.26,n*.44),s.add(lt)}),[-.3,.3].forEach(Ct=>{const lt=fr(.22,.12);lt.position.set(st+Ct,.22,n*.44),s.add(lt),t.push(lt);const Pt=fr(.22,.1);Pt.position.set(st+Ct,.22,-n*.42),s.add(Pt),t.push(Pt)})});const u=new A(Ft(e,.72,n,.12),r);u.position.set(0,.78,0),s.add(u);const f=new A(Ft(e-.06,.96,n-.04,.1),i);f.position.set(0,1.54,0),s.add(f);const p=new A(new fe(e+.04,.075,n+.04),a);p.position.set(0,1.13,0),s.add(p);const x=new A(new fe(e+.03,.055,n+.03),i);x.position.set(0,.62,0),s.add(x);const m=n/2-.01;[-.78,0,.78].forEach((st,dt)=>{const Ct=dt===2?.66:.62,lt=new A(Ft(Ct+.1,.62,.07,.04),h);lt.position.set(st,1.54,m),s.add(lt);const Pt=new A(new fe(Ct,.52,.05),l);Pt.position.set(st,1.54,m+.02),s.add(Pt);const _e=new A(new fe(Ct+.02,.04,.065),h);_e.position.set(st,1.67,m+.03),s.add(_e)});const g=new Tt,v=new A(new re(.16,12,10),nt(13930068));g.add(v),[-.12,.12].forEach(st=>{const dt=new A(new re(.065,10,8),nt(13930068));dt.position.set(st,.12,-.02),g.add(dt)});const b=new A(new re(.075,10,8),nt(16771012));b.position.set(.05,-.03,.11),g.add(b);const M=new A(new Xt(.15,.16,.09,12),Wt(3033725));M.position.set(0,.15,0),g.add(M);const T=new A(new fe(.18,.03,.14),c);T.position.set(.08,.11,.04),g.add(T);const E=new A(new re(.032,8,8),a);E.position.set(.06,.16,.13),g.add(E),g.position.set(.76,1.46,m+.06),g.scale.setScalar(.92),s.add(g);const _=new A(new fe(.06,.54,n*.72),l);_.position.set(e/2-.02,1.54,0),s.add(_);const w=new A(Ft(e+.24,.14,n+.16,.05),i);w.position.set(0,2.04,0),s.add(w);const D=new A(Ft(e+.06,.24,n*.88,.11),o);D.position.set(0,2.18,0),s.add(D);const C=new A(Ft(.24,.22,.62,.04),c);C.position.set(e/2+.02,2.16,0),s.add(C);const L=new A(new fe(.06,.14,.48),Ms(16773048,{emissiveIntensity:.7}));L.position.set(e/2+.13,2.16,0),s.add(L);const O=new Tt;O.position.set(-.22,2.3,0);const V=new A(new fe(.76,.06,.56),c);O.add(V),[-.28,.28].forEach(st=>{const dt=new A(new Xt(.045,.055,.09,8),i);dt.position.set(st,.06,.2),O.add(dt)});const P=Wi(5397102),G=new Xt(.022,.022,.52,6);[-.2,.2].forEach(st=>{const dt=new A(G,P);dt.position.set(-.18,.22,st),dt.rotation.z=.74,O.add(dt);const Ct=new A(G,P);Ct.position.set(.18,.22,st),Ct.rotation.z=-.74,O.add(Ct);const lt=new A(G,P);lt.position.set(-.18,.54,st),lt.rotation.z=-.74,O.add(lt);const Pt=new A(G,P);Pt.position.set(.18,.54,st),Pt.rotation.z=.74,O.add(Pt)});const Y=Vi(15247445);[-.1,.1].forEach(st=>{const dt=new A(new fe(.08,.045,.68),Y);dt.position.set(st,.74,0),O.add(dt)}),s.add(O);const k=new A(new Xt(.12,.09,.34,14),c);k.position.set(.84,2.42,0),s.add(k);const it=new A(new Qe(.12,.035,8,16),a);it.rotation.x=Math.PI/2,it.position.set(.84,2.58,0),s.add(it);const X=new A(new re(.12,12,10,0,Math.PI*2,0,Math.PI*.65),a);X.position.set(.42,2.34,0),s.add(X);const Q=new A(new Xt(.19,.16,.22,16),a);Q.rotation.z=Math.PI/2,Q.position.set(e/2+.08,.94,0),s.add(Q);const et=new A(new re(.15,14,12),new mn({color:16775372,emissive:16770168,emissiveIntensity:.95,roughness:.1}));et.position.set(e/2+.17,.94,0),et.scale.set(.5,1,1),s.add(et);const At=new A(Ft(.32,.24,n*.94,.06),r);At.position.set(e/2+.14,.42,0),s.add(At),[-.24,0,.24].forEach(st=>{const dt=new A(new fe(.35,.14,.1),i);dt.position.set(e/2+.15,.42,st),s.add(dt)});const Bt=new A(new Xt(.05,.05,.42,10),c);Bt.rotation.z=Math.PI/2,Bt.position.set(-e/2-.18,.42,0),s.add(Bt);const Z=new A(new Xt(.16,.16,.05,16),a);return Z.rotation.x=Math.PI/2,Z.position.set(0,.82,n/2+.01),s.add(Z),{group:s,wheels:t,pantograph:O,headlight:et,puffOrigin:new N(.84,2.68,0),width:e+.35}}function wg(s,t,e=""){const n=new Tt,i=[],r=2.08,o=.78,a=1.2,c=Wt(s),l=Wt(t),h=Wt(16775142),d=Vi(15911003),u=Wi(3554122),f=Ms(16773290,{emissive:16765536,emissiveIntensity:.78}),p=new A(Ft(r+.16,.2,a*.9,.05),u);p.position.set(0,.34,0),n.add(p),[-.58,.58].forEach(C=>{const L=fr(.22,.12);L.position.set(C,.22,a*.44),n.add(L),i.push(L);const O=fr(.22,.1);O.position.set(C,.22,-a*.42),n.add(O),i.push(O)});const x=new A(new fe(r-.1,.14,a-.1),gn(13209429));x.position.set(0,.5,0),n.add(x);const m=new A(Ft(r,o,.14,.06),c);m.position.set(0,.84,a/2-.07),n.add(m);const g=new A(Ft(r,o+.18,.14,.06),l);g.position.set(0,.92,-a/2+.07),n.add(g),[-r/2+.07,r/2-.07].forEach(C=>{const L=new A(Ft(.14,o,a,.05),c);L.position.set(C,.84,0),n.add(L)});const v=new A(Ft(r+.08,.11,.18,.04),h);v.position.set(0,1.24,a/2-.07),n.add(v);const b=new A(new fe(r+.05,.06,.06),d);b.position.set(0,.64,a/2+.01),n.add(b);const M=new Xt(.032,.036,.84,8);[[-r/2+.12,a/2-.12],[r/2-.12,a/2-.12],[-r/2+.12,-a/2+.12],[r/2-.12,-a/2+.12]].forEach(([C,L])=>{const O=new A(M,d);O.position.set(C,1.64,L),n.add(O)});const T=new A(Ft(r+.2,.14,a+.12,.06),h);T.position.set(0,2.08,0),n.add(T);const E=new A(Ft(r+.04,.1,a*.78,.04),c);E.position.set(0,2.18,0),n.add(E),[-r/2+.24,r/2-.24].forEach(C=>{const L=new A(new re(.085,10,8),f);L.scale.set(.85,1.2,.85),L.position.set(C,1.94,a/2-.04),n.add(L)}),[-r/2-.16,r/2+.16].forEach(C=>{const L=new A(new Xt(.048,.048,.34,8),u);L.rotation.z=Math.PI/2,L.position.set(C,.42,0),n.add(L)});let _=null;e&&(_=Ss(e,{bg:"#FFFDF8",border:`#${s.toString(16).padStart(6,"0")}`,color:"#4A3122",canvasW:220,canvasH:88,worldW:1.12,worldH:.44,fontSize:44}),_.position.set(0,.9,a/2+.04),n.add(_));const w=new A(new rn(.62,.76,28),new Le({color:16770155,transparent:!0,opacity:.9,side:Pe}));w.position.set(0,1.56,.1),w.visible=!1,n.add(w);const D=new Tt;return D.position.set(0,1.38,.04),n.add(D),{group:n,wheels:i,riderAnchor:D,badgeMesh:_,highlightRing:w,width:r+.32}}function bg(s=28,t=0){const e=new Tt;e.position.y=t;const n=Wi(8950952,{roughness:.25,metalness:.8}),i=gn(9067320),r=nt(15260101),o=nt(13929578),a=nt(16248024),c=Wi(4938862),l=Ms(16769172,{emissive:16757575,emissiveIntensity:.85});[-.42,.42].forEach(T=>{const E=new A(new fe(s,.08,.09),n);E.position.set(0,-.04,T),e.add(E)});const h=new fe(.24,.09,1.38),d=Math.floor(s/.65);for(let T=0;T<=d;T++){const E=-s/2+T*.65,_=new A(h,i);_.position.set(E,-.11,0),e.add(_)}const u=new A(new fe(s,.24,1.75),a);u.position.set(0,-.26,0),e.add(u);const f=new A(new fe(s,.56,1.56),o);f.position.set(0,-.66,-.04),e.add(f);const p=new fe(.68,1.6,1.15),x=3.2,m=Math.ceil(s/x);for(let T=-m/2;T<=m/2;T++){const E=T*x,_=new A(p,r);_.position.set(E,-1.55,-.92),e.add(_)}const g=5.4;for(let T=-10.8;T<=10.8;T+=g){const E=new A(new Xt(.065,.085,3.85,10),c);E.position.set(T,1.75,-1.05),e.add(E);const _=new A(new fe(.08,.08,1.3),c);_.position.set(T,3.25,-.46),e.add(_);const w=new A(new Xt(.025,.025,.85,6),c);w.position.set(T,2.95,-.75),w.rotation.x=.78,e.add(w);const D=new A(new re(.15,12,10),l);D.scale.set(.85,1.22,.85),D.position.set(T,2.74,-.82),e.add(D);const C=new A(new Xt(.09,.1,.05,10),c);C.position.set(T,2.92,-.82),e.add(C)}const v=new A(new Xt(.018,.018,s,6),c);v.rotation.z=Math.PI/2,v.position.set(0,3.12,0),e.add(v);const b=nt(10019734),M=nt(8377478);return[[-6.5,-1.8,-3.2,6.2,2.4],[.5,-1.9,-3.6,7,2.8],[7.2,-1.7,-3.1,6,2.5]].forEach(([T,E,_,w,D],C)=>{const L=new A(new re(1,18,12),C%2===0?b:M);L.position.set(T,E,_),L.scale.set(w,D,1.2),e.add(L)}),[[-5.8,-.25,-2.5,16771266,14247001],[5.6,-.2,-2.6,16773851,6064824]].forEach(([T,E,_,w,D])=>{const C=new Tt,L=new A(Ft(1.15,.95,.8,.06),nt(w));L.position.y=.48,C.add(L);const O=new A(new si(.92,.65,4),Wt(D));O.rotation.y=Math.PI/4,O.position.y=1.22,C.add(O);const V=new A(new fe(.32,.32,.05),Ms(16770457));V.position.set(0,.56,.41),C.add(V),C.position.set(T,E,_),e.add(C)}),[[-7.8,-.3,-2.3,1,7788146],[-3.6,-.2,-2.5,.82,9298043],[3.4,-.25,-2.4,.9,7260527],[7.8,-.3,-2.2,1.05,7788146]].forEach(([T,E,_,w,D])=>{const C=qi(w,D);C.position.set(T,E,_),e.add(C)}),e}function wa(s,t=.85){const e=new gi;if(s==="circle")e.absarc(0,0,t*.9,0,Math.PI*2,!1);else if(s==="square"){const n=t*.78,i=t*.24;e.moveTo(-n+i,-n),e.lineTo(n-i,-n),e.quadraticCurveTo(n,-n,n,-n+i),e.lineTo(n,n-i),e.quadraticCurveTo(n,n,n-i,n),e.lineTo(-n+i,n),e.quadraticCurveTo(-n,n,-n,n-i),e.lineTo(-n,-n+i),e.quadraticCurveTo(-n,-n,-n+i,-n)}else if(s==="triangle"){const n=t*.88,i=-t*.72,r=t*.92;e.moveTo(0,n),e.lineTo(-r,i),e.lineTo(r,i),e.closePath()}else if(s==="star"){for(let n=0;n<10;n++){const i=n*Math.PI/5+Math.PI/2,r=n%2===0?t*.96:t*.47,o=Math.cos(i)*r,a=Math.sin(i)*r;n===0?e.moveTo(o,a):e.lineTo(o,a)}e.closePath()}else if(s==="heart"){const n=t*.88;e.moveTo(0,-n*.82),e.bezierCurveTo(-n*1.38,n*.05,-n*.88,n*1.12,0,n*.34),e.bezierCurveTo(n*.88,n*1.12,n*1.38,n*.05,0,-n*.82),e.closePath()}else if(s==="moon"){const n=t*.92;e.moveTo(n*.34,n*.86),e.bezierCurveTo(-n*.94,n*.8,-n*.96,-n*.82,n*.38,-n*.84),e.bezierCurveTo(-n*.24,-n*.54,-n*.26,n*.52,n*.34,n*.86),e.closePath()}return e}function rh(s,t,e,n=.82,i=!1){const r=new Tt,o=wa(s,n*.88),a=n*.34,c=n*.14,l=new An(o,{depth:a,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:c,bevelThickness:c,curveSegments:10});l.center();const h=new A(l,Wt(t,{roughness:.34}));r.add(h);const d=new An(o,{depth:a*.4,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:c*1.12,bevelThickness:c*.7,curveSegments:8});d.center();const u=new A(d,Wt(e,{roughness:.45}));u.position.z=-a*.42,r.add(u);const f=s==="moon"?-n*.2:0,p=s==="triangle"?-n*.16:s==="heart"?n*.04:0,x=s==="moon"?n*.52:n*.72,m=On(r,{z:a/2+c-.02,x:f,y:p,scale:x,happy:i}),g=new A(new rn(n*.98,n*1.16,28),new Le({color:16770155,transparent:!0,opacity:.9,side:Pe}));return g.position.z=-a*.5,g.visible=!1,r.add(g),{group:r,mesh:h,faceRig:m,halo:g}}function Eg(s,t,e=.86){const n=new Tt,i=wa(s,e*.92),r=new An(i,{depth:.08,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:e*.13,bevelThickness:.05,curveSegments:10});r.center();const o=new A(r,nt(t,{roughness:.55}));o.position.z=-.05,n.add(o);const a=new va(i,10),c=new A(a,new mn({color:11898211,roughness:.9,metalness:0}));c.position.z=.045,n.add(c);const l=new A(new rn(e*.98,e*1.14,28),new Le({color:16770155,transparent:!0,opacity:.85,side:Pe}));return l.position.z=.06,l.visible=!1,n.add(l),{group:n,rimMesh:o,pocketMesh:c,hintRing:l}}function pr(s,t=1){const e=new Tt,n=new re(1,16,14),i={};if(s==="bear"){const r=nt(13930068),o=nt(16772048),a=nt(16753848),c=Wt(2956309,{roughness:.16}),l=Wt(16739194),h=new A(n,r);h.position.set(0,-.44,-.04),h.scale.set(.62,.58,.52),e.add(h);const d=new A(n,o);d.position.set(0,-.46,.28),d.scale.set(.38,.36,.28),e.add(d);const u=new A(new Qe(.42,.09,10,20),l);u.rotation.x=Math.PI*.48,u.position.set(0,-.06,.06),e.add(u),[-.36,.36].forEach(_=>{const w=new A(n,r);w.position.set(_,-.84,.12),w.scale.set(.24,.2,.28),e.add(w);const D=new A(n,o);D.position.set(_,-.86,.36),D.scale.set(.14,.12,.08),e.add(D)});const f=new A(n,r);f.position.set(-.62,-.34,.12),f.scale.set(.2,.32,.2),f.rotation.z=.45,e.add(f);const p=new A(n,r);p.position.set(.62,-.34,.12),p.scale.set(.2,.32,.2),p.rotation.z=-.45,e.add(p),i.leftArm=f,i.rightArm=p;const x=new Tt;x.position.set(0,.36,0),e.add(x),i.head=x;const m=new A(n,r);m.scale.set(.66,.6,.56),x.add(m),[-.48,.48].forEach(_=>{const w=new A(n,r);w.position.set(_,.48,-.04),w.scale.set(.25,.25,.18),x.add(w);const D=new A(n,a);D.position.set(_,.48,.09),D.scale.set(.14,.14,.08),x.add(D)});const g=new A(n,o);g.position.set(0,-.1,.44),g.scale.set(.29,.23,.22),x.add(g);const v=new A(n,c);v.position.set(0,0,.63),v.scale.set(.11,.08,.08),x.add(v);const b=On(x,{z:.49,y:.04,scale:1.05});b.smile.position.set(0,-.17,.12),i.normalEyes=b.normalEyes,i.happyEyes=b.happyEyes,i.smile=b.smile;const M=new Tt,T=new A(n,nt(5381414));T.scale.set(.19,.22,.12),M.add(T);const E=new A(n,nt(16743065));E.position.set(0,-.1,.07),E.scale.set(.12,.09,.08),M.add(E),M.position.set(0,-.2,.56),M.visible=!1,x.add(M),i.mouthOpen=M}else if(s==="cat"){const r=nt(16755292),o=nt(16773596),a=nt(16748456),c=Wt(5687241),l=new A(n,r);l.position.set(0,-.44,-.02),l.scale.set(.54,.52,.46),e.add(l);const h=new A(n,o);h.position.set(0,-.48,.26),h.scale.set(.32,.34,.24),e.add(h);const d=new A(new Qe(.35,.06,8,18),c);d.rotation.x=Math.PI*.48,d.position.set(0,-.08,.06),e.add(d);const u=new A(n,Vi());u.position.set(0,-.16,.42),u.scale.setScalar(.09),e.add(u);const f=new A(new Qe(.32,.085,8,14,Math.PI*1.15),r);f.position.set(.52,-.42,-.16),f.rotation.z=-.6,e.add(f);const p=new A(n,r);p.position.set(0,.34,0),p.scale.set(.62,.54,.52),e.add(p);const x=new si(.24,.44,10);[-.38,.38].forEach((b,M)=>{const T=new A(x,r);T.position.set(b,.82,0),T.rotation.z=M===0?.28:-.28,e.add(T);const E=new A(x,a);E.position.set(b*.98,.8,.1),E.scale.set(.56,.56,.5),E.rotation.z=M===0?.28:-.28,e.add(E)}),[-.1,0,.1].forEach((b,M)=>{const T=new A(new fe(.055,M===1?.18:.14,.06),nt(14250793));T.position.set(b,.72,.36),e.add(T)});const m=new A(n,a);m.position.set(0,.27,.52),m.scale.set(.085,.065,.07),e.add(m);const g=nt(6044712),v=new Xt(.015,.015,.34,6);[-1,1].forEach(b=>{[-.08,.08].forEach((M,T)=>{const E=new A(v,g);E.position.set(b*.56,.25+(T===0?.04:-.05),.38),E.rotation.z=Math.PI/2+b*M,e.add(E)})}),On(e,{z:.45,y:.34,scale:.96})}else if(s==="dog"){const r=nt(15246678),o=nt(12086834),a=nt(16774110),c=Wt(16735852),l=new A(n,r);l.position.set(0,-.44,-.02),l.scale.set(.56,.52,.48),e.add(l);const h=new A(n,a);h.position.set(0,-.42,.28),h.scale.set(.32,.32,.24),e.add(h);const d=new A(new Qe(.38,.065,8,18),c);d.rotation.x=Math.PI*.48,d.position.set(0,-.07,.06),e.add(d);const u=new A(n,r);u.position.set(0,.36,0),u.scale.set(.62,.58,.54),e.add(u),[-.56,.56].forEach((m,g)=>{const v=new A(n,o);v.position.set(m,.32,.04),v.scale.set(.22,.44,.18),v.rotation.z=g===0?.26:-.26,e.add(v)});const f=new A(n,a);f.position.set(0,.22,.44),f.scale.set(.27,.22,.22),e.add(f);const p=new A(n,Wt(2824724));p.position.set(0,.32,.62),p.scale.set(.11,.085,.08),e.add(p);const x=new A(n,nt(16743836));x.position.set(0,.08,.58),x.scale.set(.095,.12,.06),e.add(x),On(e,{z:.47,y:.41,scale:.96})}else if(s==="frog"){const r=nt(7068017),o=nt(16774599),a=Wt(16777215),c=Wt(2235416),l=new A(n,r);l.position.set(0,-.32,0),l.scale.set(.72,.56,.54),e.add(l);const h=new A(n,o);h.position.set(0,-.4,.34),h.scale.set(.48,.36,.26),e.add(h);const d=new A(n,r);d.position.set(0,.26,.04),d.scale.set(.7,.48,.54),e.add(d),[-.36,.36].forEach(f=>{const p=new A(n,r);p.position.set(f,.68,.12),p.scale.setScalar(.25),e.add(p);const x=new A(n,a);x.position.set(f,.7,.28),x.scale.setScalar(.17),e.add(x);const m=new A(n,c);m.position.set(f,.7,.41),m.scale.setScalar(.095),e.add(m);const g=new A(n,new Le({color:16777215}));g.position.set(f-.035,.74,.48),g.scale.setScalar(.032),e.add(g)});const u=new A(new Qe(.28,.032,8,18,Math.PI*.72),nt(3811872));u.position.set(0,.34,.54),u.rotation.z=Math.PI*1.14,e.add(u),[-.44,.44].forEach(f=>{const p=new A(n,nt(16744352));p.position.set(f,.22,.46),p.scale.set(.13,.08,.06),e.add(p)}),[-.46,.46].forEach(f=>{const p=new A(n,r);p.position.set(f,-.78,.2),p.scale.set(.24,.12,.28),e.add(p)})}else if(s==="duck"){const r=nt(16768078),o=Wt(16747069),a=new A(n,r);a.position.set(0,-.4,0),a.scale.set(.64,.54,.56),e.add(a),[-.62,.62].forEach((u,f)=>{const p=new A(n,r);p.position.set(u,-.34,.04),p.scale.set(.2,.34,.28),p.rotation.z=f===0?.35:-.35,e.add(p)});const c=new A(n,r);c.position.set(0,.36,.04),c.scale.set(.58,.54,.52),e.add(c);const l=new A(n,r);l.position.set(.04,.92,.04),l.scale.set(.14,.2,.12),l.rotation.z=-.35,e.add(l);const h=new A(n,o);h.position.set(0,.26,.54),h.scale.set(.26,.12,.22),e.add(h),[-.28,.28].forEach(u=>{const f=new A(n,o);f.position.set(u,-.88,.18),f.scale.set(.22,.09,.28),e.add(f)});const d=On(e,{z:.48,y:.4,scale:.92});d.smile.visible=!1}else if(s==="bunny"){const r=new Tt;r.position.y=-.18,r.scale.setScalar(.9),e.add(r);const o=nt(16766181),a=nt(16748214),c=nt(16775926),l=new A(n,o);l.position.set(0,-.44,0),l.scale.set(.54,.52,.48),r.add(l);const h=new A(n,c);h.position.set(0,-.46,.28),h.scale.set(.32,.34,.22),r.add(h);const d=new A(n,o);d.position.set(0,.28,0),d.scale.set(.58,.52,.5),r.add(d),[[-.24,.94,.1],[.26,.92,-.22]].forEach(([p,x,m])=>{const g=new A(n,o);g.position.set(p,x,0),g.scale.set(.18,.46,.14),g.rotation.z=m,r.add(g);const v=new A(n,a);v.position.set(p,x-.02,.09),v.scale.set(.1,.32,.07),v.rotation.z=m,r.add(v)});const u=new A(n,a);u.position.set(0,.24,.49),u.scale.set(.09,.07,.07),r.add(u);const f=Wt(16735892);[-.1,.1].forEach(p=>{const x=new A(n,f);x.position.set(.32+p,.64,.22),x.scale.set(.11,.08,.07),r.add(x)}),On(r,{z:.45,y:.28,scale:.92})}return e.scale.setScalar(t),e.userData.rig=i,e}function Ko(s,t=1){const e=new Tt,n=new re(1,16,14);if(s==="strawberry"){const i=Wt(16730728,{roughness:.26}),r=nt(16772485),o=nt(5424995),a=[new ot(0,-.78),new ot(.2,-.74),new ot(.42,-.52),new ot(.62,-.16),new ot(.7,.2),new ot(.58,.48),new ot(.28,.6),new ot(0,.62)],c=new A(new xa(a,20),i);e.add(c),[[-.36,.24,.56],[0,.28,.65],[.36,.24,.56],[-.28,-.08,.54],[.28,-.08,.54],[0,-.14,.6],[-.18,-.4,.42],[.18,-.4,.42]].forEach(([h,d,u])=>{const f=new A(n,r);f.position.set(h,d,u),f.scale.set(.052,.078,.036),e.add(f)});for(let h=0;h<5;h++){const d=h*Math.PI*2/5,u=new A(n,o);u.position.set(Math.cos(d)*.3,.62,Math.sin(d)*.24),u.scale.set(.3,.095,.15),u.rotation.y=-d,e.add(u)}const l=new A(new Xt(.06,.075,.28,8),o);l.position.set(0,.8,0),e.add(l)}else if(s==="apple"){const i=Wt(15747158,{roughness:.22}),r=gn(8014372),o=nt(6541160);[-.18,.18].forEach(h=>{const d=new A(n,i);d.position.set(h,-.05,0),d.scale.set(.56,.68,.6),e.add(d)});const a=new A(n,new Le({color:16777215}));a.position.set(-.34,.26,.44),a.scale.set(.09,.16,.05),a.rotation.z=.45,e.add(a);const c=new A(new Xt(.055,.07,.36,8),r);c.position.set(0,.72,0),c.rotation.z=-.14,e.add(c);const l=new A(n,o);l.position.set(.28,.72,.06),l.scale.set(.28,.13,.07),l.rotation.z=.45,e.add(l)}else if(s==="banana"){const i=Wt(16768834,{roughness:.3}),r=gn(7227947),o=new _a(new N(-.68,.38,0),new N(-.08,-.68,.12),new N(.72,.28,0)),a=new A(new Ma(o,18,.24,12,!1),i);e.add(a);const c=new A(n,i);c.position.set(-.68,.38,0),c.scale.setScalar(.22),e.add(c);const l=new A(n,i);l.position.set(.72,.28,0),l.scale.setScalar(.22),e.add(l);const h=new A(new Xt(.06,.09,.24,8),r);h.position.set(.82,.46,0),h.rotation.z=-.55,e.add(h);const d=new A(n,r);d.position.set(-.8,.5,0),d.scale.setScalar(.08),e.add(d)}else if(s==="watermelon"){const i=new gi;i.absarc(0,.4,.96,Math.PI*1.12,Math.PI*1.88,!1),i.lineTo(0,.4),i.closePath();const r=new A(new An(i,{depth:.32,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:2,curveSegments:14}).center(),Wt(4570978));r.position.y=-.05,e.add(r);const o=new gi;o.absarc(0,.4,.78,Math.PI*1.14,Math.PI*1.86,!1),o.lineTo(0,.4),o.closePath();const a=new A(new An(o,{depth:.36,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:1,curveSegments:14}).center(),Wt(16735864));a.position.set(0,.02,.01),e.add(a);const c=Wt(2759706);[[-.26,-.14,.23],[0,-.22,.23],[.26,-.14,.23],[-.13,.08,.23],[.13,.08,.23]].forEach(([l,h,d])=>{const u=new A(n,c);u.position.set(l,h,d),u.scale.set(.05,.085,.04),e.add(u)})}else if(s==="cupcake"){const i=nt(16749245),r=nt(16774651,{roughness:.42}),o=Wt(16072022,{roughness:.16}),a=new A(new Xt(.56,.42,.62,16),i);a.position.set(0,-.34,0),e.add(a);const c=new A(new Qe(.42,.22,10,20),r);c.rotation.x=Math.PI/2,c.position.set(0,.08,0),e.add(c);const l=new A(n,r);l.position.set(0,.28,0),l.scale.set(.48,.36,.48),e.add(l);const h=[16739208,16767322,7261183,8119186,12752639];[[-.3,.24,.36],[.26,.28,.36],[-.08,.42,.38],[.34,.06,.46],[-.36,.06,.44]].forEach(([u,f,p],x)=>{const m=new A(new fa(.035,.09,4,6),Wt(h[x%h.length]));m.position.set(u,f,p),m.rotation.z=x*.9,e.add(m)});const d=new A(n,o);d.position.set(0,.66,.04),d.scale.setScalar(.2),e.add(d)}else if(s==="cookie"){const i=nt(15247969),r=Wt(5386270),o=new A(new Xt(.74,.74,.28,22),i);o.rotation.x=Math.PI/2,e.add(o),[[-.28,.26,.14],[.24,.32,.14],[.02,.02,.15],[-.34,-.22,.14],[.28,-.24,.14],[0,-.4,.14]].forEach(([a,c,l])=>{const h=new A(n,r);h.position.set(a,c,l),h.scale.set(.11,.1,.07),e.add(h)})}else if(s==="sun"){const i=Wt(16767050,{emissive:16758832,emissiveIntensity:.18}),r=Wt(16754744),o=new A(n,i);o.scale.set(.58,.58,.36),e.add(o);const a=new si(.14,.34,8);for(let c=0;c<10;c++){const l=c*Math.PI*2/10,h=new A(a,r);h.position.set(Math.cos(l)*.74,Math.sin(l)*.74,0),h.rotation.z=l-Math.PI/2,e.add(h)}On(e,{z:.32,y:0,scale:.74})}else if(s==="tree"){const i=qi(1.05,7199091);i.position.y=-.68,e.add(i)}return e.scale.setScalar(t),e}function Sr(s,t=1){return["bear","cat","dog","frog","duck","bunny"].includes(s)?pr(s,t):Ko(s,t)}function Tg(s,t=1,e=3878745){const n=Sr(s,t),i=new Le({color:e});return n.traverse(r=>{r.isMesh&&(r.material=i)}),n.scale.z*=.08,n}function Ag(s,t=1){const e=new Tt,n=new re(1,14,12);if(s==="barn"){const i=Wt(15226454),r=Wt(5916220),o=nt(16775922),a=new A(Ft(1.36,1.05,.95,.08),i);a.position.y=-.18,e.add(a);const c=new A(new si(1.12,.78,4),r);c.rotation.y=Math.PI/4,c.position.y=.72,e.add(c);const l=new A(Ft(.62,.72,.08,.04),o);l.position.set(0,-.34,.48),e.add(l);const h=new A(new fe(.48,.58,.09),i);h.position.set(0,-.34,.49),e.add(h),[-.72,.72].forEach(d=>{const u=new A(new fe(.07,.62,.1),o);u.position.set(0,-.34,.5),u.rotation.z=d,e.add(u)})}else if(s==="bush"){const i=nt(6541164),r=nt(8315778);[[0,.05,0,.68,i],[-.56,-.18,.12,.52,r],[.56,-.18,.1,.52,r],[-.24,.36,.1,.42,r],[.26,.32,-.05,.4,i]].forEach(([o,a,c,l,h])=>{const d=new A(n,h);d.position.set(o,a,c),d.scale.set(l,l*.88,l*.82),e.add(d)}),[[-.44,.16,.46,16747189],[.14,.32,.48,16769126],[.48,-.05,.44,16752327]].forEach(([o,a,c,l])=>{const h=ba(l,16769126,.24);h.position.set(o,a,c),e.add(h)})}else if(s==="cloud"){const i=ri(.95);i.position.y=-.08,e.add(i),On(e,{z:.62,y:.06,scale:.74})}else if(s==="gift"){const i=new A(Ft(1.26,1.15,1,.1),Wt(7657192));i.position.y=-.12,e.add(i);const r=new A(Ft(1.38,.3,1.08,.08),Wt(10217975));r.position.y=.48,e.add(r);const o=Wt(16739211),a=new A(new fe(.24,1.4,1.1),o);a.position.y=.04,e.add(a);const c=new A(new fe(1.32,.22,1.06),o);c.position.y=-.1,e.add(c),[-.24,.24].forEach((l,h)=>{const d=new A(new Qe(.2,.08,8,14),o);d.position.set(l,.78,0),d.rotation.z=h===0?.3:-.3,e.add(d)})}else if(s==="tree"){const i=qi(1.28,7132786);i.position.y=-.82,e.add(i)}else if(s==="mushroom"){const i=new A(new Xt(.32,.42,.85,14),nt(16773590));i.position.y=-.36,e.add(i);const r=new A(new re(.86,18,12,0,Math.PI*2,0,Math.PI*.58),Wt(15749473));r.position.y=-.02,r.scale.set(1.02,.9,.94),e.add(r);const o=nt(16777215);[[-.44,.38,.56],[.42,.42,.54],[.02,.66,.46],[-.12,.24,.76]].forEach(([a,c,l])=>{const h=new A(n,o);h.position.set(a,c,l),h.scale.set(.16,.14,.09),e.add(h)})}return e.scale.setScalar(t),e}function ba(s=16748214,t=16769126,e=1){const n=new Tt,i=nt(s,{roughness:.42}),r=Wt(t),o=new re(.28,10,8);for(let c=0;c<5;c++){const l=c*Math.PI*2/5+Math.PI/2,h=new A(o,i);h.position.set(Math.cos(l)*.34,Math.sin(l)*.34,0),h.scale.set(1,1,.52),n.add(h)}const a=new A(new re(.24,12,10),r);return a.position.z=.08,a.scale.set(1,1,.62),n.add(a),n.scale.setScalar(e),n}function Rg(s=16767065,t=1){const e=new Tt,n=Wt(s,{emissive:s,emissiveIntensity:.14}),i=new A(new re(.22,12,10),n);i.scale.set(1.22,.88,.72),i.rotation.z=.35,i.position.set(-.08,-.24,0),e.add(i);const r=new A(new Xt(.055,.055,.74,8),n);r.position.set(.12,.1,0),e.add(r);const o=new A(new Qe(.18,.052,8,12,Math.PI*.9),n);return o.position.set(.28,.32,0),o.rotation.z=-.4,e.add(o),e.scale.setScalar(t),e}function Cg(s,t=.75,e=null){const n=new Tt,i=new mn({color:s,emissive:s,emissiveIntensity:.18,roughness:.12,metalness:.08,transparent:!0,opacity:.74}),r=new A(new re(t,20,16),i);n.add(r);const o=new Le({color:16777215,transparent:!0,opacity:.88}),a=new A(new re(t*.22,10,8),o);a.position.set(-t*.36,t*.38,t*.76),a.scale.set(1.2,.65,.35),a.rotation.z=.58,n.add(a);const c=new A(new re(t*.09,8,8),o);c.position.set(-t*.52,t*.16,t*.8),n.add(c);const l=new A(new rn(t*.94,t*1.02,28),new Le({color:16777215,transparent:!0,opacity:.55,side:Pe}));if(n.add(l),e){let h=null;if(e==="star")h=new A(vi(t*.44,t*.22,t*.14),Wt(16769109));else if(e==="heart"){const d=wa("heart",t*.44),u=new An(d,{depth:t*.14,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:2,curveSegments:8}).center();h=new A(u,Wt(16739221))}else h=ba(16749764,16769126,t*.78);h.position.set(0,-t*.06,0),n.add(h),n.userData.charm=h}else On(n,{z:t*.86,y:0,scale:t*.82});return n}function yi(s,t=""){s.innerHTML=`
    <div class="hud3d-top">
      <div class="clay-pill mission-pill" id="flat-hud-pill">${t}</div>
    </div>
    <div class="flat-toast" id="flat-toast"></div>
  `;const e=s.querySelector("#flat-hud-pill"),n=s.querySelector("#flat-toast");let i=null;return{setPill(r,o=!1){e&&(e.textContent=r,e.classList.toggle("done",o))},showToast(r,o=1350){n&&(n.textContent=r,n.classList.add("show"),clearTimeout(i),i=setTimeout(()=>n.classList.remove("show"),o))},destroy(){clearTimeout(i)}}}const Pg=[{id:"circle",name:"圓形",voiceId:"shape_circle",fill:16739194,rim:14041940},{id:"square",name:"正方形",voiceId:"shape_square",fill:6800895,rim:3839190},{id:"triangle",name:"三角形",voiceId:"shape_triangle",fill:7789436,rim:4631885},{id:"star",name:"星星",voiceId:"shape_star",fill:16767065,rim:14261790},{id:"heart",name:"愛心",voiceId:"shape_heart",fill:16745912,rim:13914761},{id:"moon",name:"月亮",voiceId:"shape_moon",fill:11832575,rim:8476886}],$c=[2,3,4,5];class Lg{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new an,this.camera=kn(28),Wn(this.scene,{skyColor:16774628,hemiGround:16242869}),this.hud=yi(this.hudEl,"🧩 形狀配對　⭐ 0 / 2"),this.bursts=new _n(this.scene,80),this.round=0,this.matchedCount=0,this.time=0,this.destroyed=!1,this.timers=[],this.slots=[],this.pieces=[],this.selectedPiece=null,this.activeDrag=null,this.flyingPieces=[],this.tmpVec=new N,this._buildStage(),this._startRound(0),this.resize(this.w,this.h),this._onDown=e=>this._handleDown(e),this._onMove=e=>this._handleMove(e),this._onUp=e=>this._handleUp(e),this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0})}_buildStage(){this.backdrop=Xn("#FFEED6","#FFF7EA","#FDE4C4",44,34,-4.5),this.scene.add(this.backdrop),this.clouds=[],[[-4.2,4.75,-3.2,.85],[4.2,4.65,-3.4,.8]].forEach(([t,e,n,i])=>{const r=ri(i);r.position.set(t,e,n),this.scene.add(r),this.clouds.push({mesh:r,baseX:t,phase:Math.random()*6})}),this.boardGroup=new Tt,this.scene.add(this.boardGroup),this.trayGroup=new Tt,this.scene.add(this.trayGroup),this.roundGroup=new Tt,this.scene.add(this.roundGroup)}_rebuildBoards(t,e,n,i,r,o){for(;this.boardGroup.children.length>0;){const f=this.boardGroup.children[0];this.boardGroup.remove(f),He(f)}for(;this.trayGroup.children.length>0;){const f=this.trayGroup.children[0];this.trayGroup.remove(f),He(f)}const a=new A(Ft(t+.34,e+.34,.44,.2),gn(12879435));a.position.set(0,n,-.34),this.boardGroup.add(a);const c=new A(Ft(t,e,.3,.16),gn(16043936));c.position.set(0,n,-.2),this.boardGroup.add(c);const l=new Xt(.08,.08,.08,10),h=nt(16774628);[[-t/2+.25,n+e/2-.25],[t/2-.25,n+e/2-.25],[-t/2+.25,n-e/2+.25],[t/2-.25,n-e/2+.25]].forEach(([f,p])=>{const x=new A(l,h);x.rotation.x=Math.PI/2,x.position.set(f,p,-.02),this.boardGroup.add(x)});const d=new A(Ft(i+.24,r+.24,.3,.22),nt(15783608));d.position.set(0,o,-.35),this.trayGroup.add(d);const u=new A(Ft(i,r,.24,.18),nt(16776438));u.position.set(0,o,-.22),this.trayGroup.add(u)}_clearRound(){for(this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.activeDrag=null,this.selectedPiece=null,this.flyingPieces=[];this.roundGroup.children.length>0;){const t=this.roundGroup.children[0];this.roundGroup.remove(t),He(t)}this.slots=[],this.pieces=[]}_startRound(t){this._clearRound(),this.round=t,this.matchedCount=0;const e=$c[Math.min(t,$c.length-1)],n=[...Pg].sort(()=>Math.random()-.5).slice(0,e),i=[...n].sort(()=>Math.random()-.5);e>1&&i.every((r,o)=>r.id===n[o].id)&&i.push(i.shift()),n.forEach((r,o)=>{const a=Eg(r.id,r.fill,.85);this.roundGroup.add(a.group),this.slots.push({def:r,idx:o,cavity:a,x:0,y:0,filled:!1,spring:new De(1,280,14)})}),i.forEach((r,o)=>{const a=rh(r.id,r.fill,r.rim,.82,!1),c=Zi(.74,.24,.22);c.position.set(0,-.78,-.22),a.group.add(c),this.roundGroup.add(a.group),this.pieces.push({def:r,idx:o,sculpted:a,shadow:c,x:0,y:0,homeX:0,homeY:0,matched:!1,spring:new De(.01,270,14),wobblePhase:o*1.4})}),this.pieces.forEach((r,o)=>{const a=setTimeout(()=>{this.destroyed||(r.spring.target=1,r.spring.impulse(4.8))},60+o*70);this.timers.push(a)}),this._updateHud(),this._layoutRound()}_updateHud(){this.hud.setPill(`🧩 形狀配對　⭐ ${this.matchedCount} / ${this.slots.length}`,this.matchedCount===this.slots.length&&this.slots.length>0)}_layoutRound(){const t=this.h>this.w,e=this.slots.length||2,n=t?7.8:13.8,i=t?13:8.8;Vn(this.camera,this.w,this.h,n,i,t?.2:.1);const r=t&&e>=4,o=r?.84:t?e<=2?1.12:.92:e>=5?.92:1.08,a=t?1.85:1.32,c=t?-2.75:-2.15,l=r?4.35:3.2,h=r?4.1:t?3.1:2.95,d=t?6.9:Math.min(12.2,Math.max(7.2,e*2.38)),u=d;this._rebuildBoards(d,l,a,u,h,c);const f=(p,x,m)=>{if(r){const g=Math.ceil(p.length/2),v=p.length-g,b=Math.min(2.15,(d-1.3)/Math.max(1,g-1)),M=v>1?Math.min(2.15,(d-1.3)/(v-1)):0;p.forEach((T,E)=>{const _=E<g,w=_?g:v,D=_?E:E-g,C=_?b:M,L=w===1?0:-((w-1)*C)/2+D*C,O=x+(_?.92:-.92);this._applyPos(T,L,O,o,m)})}else{const g=p.length===1?0:Math.min(t?2.25:2.55,(d-1.6)/(p.length-1));p.forEach((v,b)=>{const M=-((p.length-1)*g)/2+b*g;this._applyPos(v,M,x,o,m)})}};f(this.slots,a,!0),f(this.pieces,c,!1),this.hitRadius=1.15*o}_applyPos(t,e,n,i,r){if(r)t.x=e,t.y=n,t.baseScale=i,t.cavity.group.position.set(e,n,-.02),t.cavity.group.scale.setScalar(i);else if(t.homeX=e,t.homeY=n,t.baseScale=i,!t.matched&&(!this.activeDrag||this.activeDrag.piece!==t))t.x=e,t.y=n,t.sculpted.group.position.set(e,n,.25);else if(t.matched){const o=this.slots.find(a=>a.def.id===t.def.id);o&&(t.x=o.x,t.y=o.y,t.sculpted.group.position.set(o.x,o.y,.22))}}_refreshHighlights(){const t=this.activeDrag?.piece?.def.id||this.selectedPiece?.def.id||null;for(const e of this.pieces)e.sculpted.halo.visible=!e.matched&&(this.selectedPiece===e||this.activeDrag?.piece===e);for(const e of this.slots)e.cavity.hintRing.visible=!e.filled&&t===e.def.id}_handleDown(t){if(this.destroyed)return;rt.unlock();const e=$e(t.clientX,t.clientY,this.domElement,this.camera,.25,this.tmpVec);let n=null,i=this.hitRadius;for(const r of this.pieces){if(r.matched)continue;const o=Math.hypot(e.x-r.x,e.y-r.y);o<i&&(i=o,n=r)}if(n){this.selectedPiece=n,this.activeDrag={pointerId:t.pointerId,piece:n,startX:e.x,startY:e.y,moved:!1},n.spring.impulse(5),n.sculpted.group.position.z=.95,rt.playSoftTap(),rt.playVoice(n.def.voiceId),this._refreshHighlights();return}if(this.selectedPiece){for(const r of this.slots)if(!r.filled&&Math.hypot(e.x-r.x,e.y-r.y)<this.hitRadius*1.15){r.def.id===this.selectedPiece.def.id?(this._snapPiece(this.selectedPiece,r),this.selectedPiece=null):(rt.playBoing(.95),r.spring.impulse(-3.2)),this._refreshHighlights();return}}}_handleMove(t){const e=this.activeDrag;if(!e||t.pointerId!==e.pointerId)return;const n=$e(t.clientX,t.clientY,this.domElement,this.camera,.95,this.tmpVec);Math.hypot(n.x-e.startX,n.y-e.startY)>.16&&(e.moved=!0);const i=e.piece;i.x=n.x,i.y=n.y,i.sculpted.group.position.set(n.x,n.y,.95);const r=this.slots.find(o=>!o.filled&&o.def.id===i.def.id);r&&Math.hypot(n.x-r.x,n.y-r.y)<this.hitRadius*.92&&(this.activeDrag=null,this.selectedPiece=null,this._snapPiece(i,r),this._refreshHighlights())}_handleUp(t){const e=this.activeDrag;if(!e||t.pointerId!==void 0&&e.pointerId!==t.pointerId)return;this.activeDrag=null;const n=e.piece;if(n.matched)return;const i=this.slots.find(r=>!r.filled&&r.def.id===n.def.id);i&&Math.hypot(n.x-i.x,n.y-i.y)<this.hitRadius*1.25?(this.selectedPiece=null,this._snapPiece(n,i)):e.moved?(rt.playBoing(.92),this._flyBackHome(n)):n.sculpted.group.position.z=.52,this._refreshHighlights()}_flyBackHome(t){this.flyingPieces=this.flyingPieces.filter(e=>e.piece!==t),this.flyingPieces.push({piece:t,sx:t.x,sy:t.y,sz:t.sculpted.group.position.z,tx:t.homeX,ty:t.homeY,tz:.25,t:0,dur:.24})}_snapPiece(t,e){if(!(t.matched||e.filled))if(t.matched=!0,e.filled=!0,t.shadow.visible=!1,t.sculpted.faceRig.normalEyes.visible=!1,t.sculpted.faceRig.happyEyes.visible=!0,this.flyingPieces=this.flyingPieces.filter(n=>n.piece!==t),this.flyingPieces.push({piece:t,sx:t.x,sy:t.y,sz:t.sculpted.group.position.z,tx:e.x,ty:e.y,tz:.22,t:0,dur:.2,onDone:()=>{t.spring.impulse(6.2),e.spring.impulse(4),this.bursts.burst(e.x,e.y,.6,{count:22,speed:4.4,upBoost:4.2,scale:1.05})}}),this.matchedCount++,this._updateHud(),rt.playSnapOk(this.matchedCount-1),this.hud.showToast(`✨ ${t.def.name}！`),this.matchedCount>=this.slots.length){const n=setTimeout(()=>{this.destroyed||(rt.playCelebrate(),rt.playVoice("round_win",{force:!0}),this.hud.showToast("🎉 好棒喔！",1600),this.bursts.burst(-2.2,1.5,1,{count:22,speed:5,upBoost:5,scale:1.1}),this.bursts.burst(2.2,1.5,1,{count:22,speed:5,upBoost:5,scale:1.1}))},420),i=setTimeout(()=>{this.destroyed||this._startRound(this.round+1)},2150);this.timers.push(n,i)}else rt.playVoice(t.def.voiceId,{force:!0})}resize(t,e){this.w=t,this.h=e,this._layoutRound()}update(t){this.time+=t,this.bursts.update(t);for(const e of this.clouds)e.mesh.position.x=e.baseX+Math.sin(this.time*.35+e.phase)*.55;for(const e of this.slots){const n=e.spring.update(t)*(e.baseScale||1);if(e.cavity.group.scale.setScalar(Math.max(.01,n)),e.cavity.hintRing.visible){const i=1+Math.sin(this.time*6)*.06;e.cavity.hintRing.scale.setScalar(i)}}for(const e of this.pieces){const n=Math.max(.01,e.spring.update(t))*(e.baseScale||1),i=this.activeDrag?.piece===e,r=this.selectedPiece===e&&!e.matched?1.08:1;e.sculpted.group.scale.setScalar(n*r*(i?1.12:1)),!e.matched&&!i?(e.sculpted.group.rotation.y=Math.sin(this.time*1.8+e.wobblePhase)*.14,e.sculpted.group.rotation.z=Math.sin(this.time*2.2+e.wobblePhase)*.04):(e.sculpted.group.rotation.y*=.85,e.sculpted.group.rotation.z*=.85)}for(let e=this.flyingPieces.length-1;e>=0;e--){const n=this.flyingPieces[e];if(n.t+=t/n.dur,n.t>=1){n.piece.x=n.tx,n.piece.y=n.ty,n.piece.sculpted.group.position.set(n.tx,n.ty,n.tz),this.flyingPieces.splice(e,1),n.onDone&&n.onDone();continue}const i=1-Math.pow(1-n.t,3);n.piece.x=n.sx+(n.tx-n.sx)*i,n.piece.y=n.sy+(n.ty-n.sy)*i+Math.sin(n.t*Math.PI)*.45,n.piece.sculpted.group.position.set(n.piece.x,n.piece.y,n.sz+(n.tz-n.sz)*i)}}destroy(){this.destroyed=!0,this.hud.destroy(),this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp),this._clearRound()}}const eo=[{id:"big",label:"大",fullName:"大的！",voiceId:"size_big",factor:1,badgeHex:"#FF7B89"},{id:"medium",label:"中",fullName:"中的！",voiceId:"size_medium",factor:.72,badgeHex:"#FFB938"},{id:"small",label:"小",fullName:"小的！",voiceId:"size_small",factor:.48,badgeHex:"#5ECB7B"}],no=[{itemId:"bear",title:"小熊找小床",padCol:16762536,padRim:14256744,top:"#FFF0DF",bot:"#FDE1C3"},{itemId:"strawberry",title:"草莓裝籃子",padCol:16760784,padRim:14253462,top:"#FFF0F5",bot:"#FFDDE8"},{itemId:"duck",title:"小鴨跳池塘",padCol:10807039,padRim:5944027,top:"#E6F8FF",bot:"#CFEFFF"},{itemId:"bunny",title:"小兔坐草墊",padCol:12251824,padRim:7650666,top:"#EFFCE9",bot:"#DCF5D4"},{itemId:"cat",title:"小貓躺抱枕",padCol:14600959,padRim:10518240,top:"#F4EEFF",bot:"#E6D9FF"},{itemId:"apple",title:"蘋果放盤子",padCol:16770467,padRim:14265678,top:"#FFF8E3",bot:"#FFECC0"}];class Dg{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new an,this.camera=kn(28),Wn(this.scene,{skyColor:16773343}),this.hud=yi(this.hudEl,"🐘 大小排排站　⭐ 0 / 3"),this.bursts=new _n(this.scene,80),this.round=0,this.matchedCount=0,this.theme=no[0],this.time=0,this.destroyed=!1,this.timers=[],this.slots=[],this.pieces=[],this.selectedPiece=null,this.activeDrag=null,this.flyingPieces=[],this.tmpVec=new N,this.backdropGroup=new Tt,this.stageGroup=new Tt,this.roundGroup=new Tt,this.scene.add(this.backdropGroup,this.stageGroup,this.roundGroup),this._startRound(0),this.resize(this.w,this.h),this._onDown=e=>this._handleDown(e),this._onMove=e=>this._handleMove(e),this._onUp=e=>this._handleUp(e),this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0})}_clearGroup(t){for(;t.children.length>0;){const e=t.children[0];t.remove(e),He(e)}}_clearRound(){this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.activeDrag=null,this.selectedPiece=null,this.flyingPieces=[],this._clearGroup(this.roundGroup),this.slots=[],this.pieces=[]}_startRound(t){this._clearRound(),this.round=t,this.matchedCount=0,this.theme=no[t%no.length],this._clearGroup(this.backdropGroup),this.backdropGroup.add(Xn(this.theme.top,"#FFFDF9",this.theme.bot,44,34,-4.5));const e=t<2?[...eo]:[...eo].sort(()=>Math.random()-.5);let n=[...eo].sort(()=>Math.random()-.5);n.every((i,r)=>i.id===e[r].id)&&n.push(n.shift()),e.forEach((i,r)=>{const o=new Tt,a=2.45*i.factor,c=new A(Ft(a+.22,a+.22,.28,.24*i.factor),nt(this.theme.padRim));c.position.z=-.18,o.add(c);const l=new A(Ft(a,a,.22,.2*i.factor),nt(this.theme.padCol));l.position.z=-.08,o.add(l);const h=new A(Ft(a*.84,a*.84,.08,.16*i.factor),nt(16775922));h.position.z=.04,o.add(h);const d=Ss(i.label,{bg:i.badgeHex,border:"#FFFFFF",color:"#FFFFFF",canvasW:120,canvasH:120,worldW:.62,worldH:.62,fontSize:58});d.position.set(0,-a/2-.34,.14),o.add(d);const u=new A(new rn(a*.54,a*.64,28),new Le({color:16770155,transparent:!0,opacity:.9,side:Pe}));u.position.z=.09,u.visible=!1,o.add(u),this.roundGroup.add(o),this.slots.push({tier:i,idx:r,group:o,hintRing:u,box:a,x:0,y:0,filled:!1,spring:new De(1,270,14)})}),n.forEach((i,r)=>{const o=new Tt,a=Sr(this.theme.itemId,1.1*i.factor);o.add(a);const c=Zi(.8*i.factor,.25*i.factor,.24);c.position.set(0,-.95*i.factor,-.2),o.add(c);const l=new A(new rn(.95*i.factor,1.14*i.factor,28),new Le({color:16770155,transparent:!0,opacity:.9,side:Pe}));l.position.z=-.15,l.visible=!1,o.add(l),this.roundGroup.add(o),this.pieces.push({tier:i,idx:r,group:o,model:a,shadow:c,halo:l,x:0,y:0,homeX:0,homeY:0,matched:!1,spring:new De(.01,260,14),phase:r*1.5})}),this.pieces.forEach((i,r)=>{const o=setTimeout(()=>{this.destroyed||(i.spring.target=1,i.spring.impulse(4.8))},60+r*80);this.timers.push(o)}),this._updateHud(),this._layoutRound()}_updateHud(){this.hud.setPill(`🐘 ${this.theme.title}　⭐ ${this.matchedCount} / 3`,this.matchedCount===3)}_layoutRound(){const t=this.h>this.w,e=t?8.2:13.6,n=t?13:8.8;Vn(this.camera,this.w,this.h,e,n,t?.2:.1);const i=t?7.4:11.4,r=t?3.9:3.85,o=t?1.9:1.42,a=t?-2.75:-2.28,c=t?3.35:3.18;this._clearGroup(this.stageGroup);const l=new A(Ft(i,r,.22,.25),nt(16776696));l.position.set(0,o,-.38),this.stageGroup.add(l);const h=new A(Ft(i,c,.22,.25),nt(16775148));h.position.set(0,a,-.38),this.stageGroup.add(h);const d=t?.9:1.02,u=t?2.38:3.35,f=o-.92*d;this.slots.forEach((p,x)=>{p.x=(x-1)*u,p.y=f+p.box*d/2,p.baseScale=d,p.group.position.set(p.x,p.y,-.02),p.group.scale.setScalar(d)}),this.pieces.forEach((p,x)=>{if(p.homeX=(x-1)*u,p.homeY=a,p.baseScale=d,!p.matched&&(!this.activeDrag||this.activeDrag.piece!==p))p.x=p.homeX,p.y=p.homeY,p.group.position.set(p.x,p.y,.35);else if(p.matched){const m=this.slots.find(g=>g.tier.id===p.tier.id);m&&(p.x=m.x,p.y=m.y+.08,p.group.position.set(p.x,p.y,.38))}}),this.hitRadius=1.25*d}_refreshHighlights(){const t=this.activeDrag?.piece?.tier.id||this.selectedPiece?.tier.id||null;for(const e of this.pieces)e.halo.visible=!e.matched&&(this.selectedPiece===e||this.activeDrag?.piece===e);for(const e of this.slots)e.hintRing.visible=!e.filled&&t===e.tier.id}_handleDown(t){if(this.destroyed)return;rt.unlock();const e=$e(t.clientX,t.clientY,this.domElement,this.camera,.35,this.tmpVec);let n=null,i=this.hitRadius;for(const r of this.pieces){if(r.matched)continue;const o=Math.hypot(e.x-r.x,e.y-r.y);o<i&&(i=o,n=r)}if(n){this.selectedPiece=n,this.activeDrag={pointerId:t.pointerId,piece:n,sx:e.x,sy:e.y,moved:!1},n.spring.impulse(5),n.group.position.z=1.1,rt.playSoftTap(),rt.playVoice(n.tier.voiceId),this._refreshHighlights();return}if(this.selectedPiece){for(const r of this.slots)if(!r.filled&&Math.hypot(e.x-r.x,e.y-r.y)<this.hitRadius*1.2){r.tier.id===this.selectedPiece.tier.id?(this._snapPiece(this.selectedPiece,r),this.selectedPiece=null):(rt.playBoing(.95),r.spring.impulse(-3.2)),this._refreshHighlights();return}}}_handleMove(t){const e=this.activeDrag;if(!e||t.pointerId!==e.pointerId)return;const n=$e(t.clientX,t.clientY,this.domElement,this.camera,1.1,this.tmpVec);Math.hypot(n.x-e.sx,n.y-e.sy)>.16&&(e.moved=!0);const i=e.piece;i.x=n.x,i.y=n.y,i.group.position.set(n.x,n.y,1.1);const r=this.slots.find(o=>!o.filled&&o.tier.id===i.tier.id);r&&Math.hypot(n.x-r.x,n.y-r.y)<this.hitRadius*.95&&(this.activeDrag=null,this.selectedPiece=null,this._snapPiece(i,r),this._refreshHighlights())}_handleUp(t){const e=this.activeDrag;if(!e||t.pointerId!==void 0&&e.pointerId!==t.pointerId)return;this.activeDrag=null;const n=e.piece;if(n.matched)return;const i=this.slots.find(r=>!r.filled&&r.tier.id===n.tier.id);i&&Math.hypot(n.x-i.x,n.y-i.y)<this.hitRadius*1.3?(this.selectedPiece=null,this._snapPiece(n,i)):e.moved?(rt.playBoing(.92),this.flyingPieces.push({piece:n,sx:n.x,sy:n.y,sz:n.group.position.z,tx:n.homeX,ty:n.homeY,tz:.35,t:0,dur:.24})):n.group.position.z=.65,this._refreshHighlights()}_snapPiece(t,e){if(!(t.matched||e.filled))if(t.matched=!0,e.filled=!0,t.shadow.visible=!1,this.flyingPieces=this.flyingPieces.filter(n=>n.piece!==t),this.flyingPieces.push({piece:t,sx:t.x,sy:t.y,sz:t.group.position.z,tx:e.x,ty:e.y+.08,tz:.42,t:0,dur:.2,onDone:()=>{t.spring.impulse(6.2),e.spring.impulse(3.8),this.bursts.burst(e.x,e.y,.7,{count:22,speed:4.2,upBoost:4.2,scale:1})}}),this.matchedCount++,this._updateHud(),rt.playSnapOk(this.matchedCount-1),this.hud.showToast(`✨ ${t.tier.fullName}`),this.matchedCount>=3){const n=setTimeout(()=>{this.destroyed||(rt.playCelebrate(),rt.playVoice("round_win",{force:!0}),this.hud.showToast("🎉 好棒喔！",1600),this.bursts.burst(0,1.5,1,{count:28,speed:5,upBoost:4.8,scale:1.1}))},420),i=setTimeout(()=>{this.destroyed||this._startRound(this.round+1)},2150);this.timers.push(n,i)}else rt.playVoice(t.tier.voiceId,{force:!0})}resize(t,e){this.w=t,this.h=e,this._layoutRound()}update(t){this.time+=t,this.bursts.update(t);for(const e of this.slots){const n=Math.max(.01,e.spring.update(t))*(e.baseScale||1);e.group.scale.setScalar(n),e.hintRing.visible&&e.hintRing.scale.setScalar(1+Math.sin(this.time*6)*.06)}for(const e of this.pieces){const n=Math.max(.01,e.spring.update(t))*(e.baseScale||1),i=this.activeDrag?.piece===e,r=this.selectedPiece===e&&!e.matched?1.08:1;e.group.scale.setScalar(n*r*(i?1.12:1)),i?e.model.rotation.y*=.85:e.model.rotation.y=Math.sin(this.time*1.9+e.phase)*.16}for(let e=this.flyingPieces.length-1;e>=0;e--){const n=this.flyingPieces[e];if(n.t+=t/n.dur,n.t>=1){n.piece.x=n.tx,n.piece.y=n.ty,n.piece.group.position.set(n.tx,n.ty,n.tz),this.flyingPieces.splice(e,1),n.onDone&&n.onDone();continue}const i=1-Math.pow(1-n.t,3);n.piece.x=n.sx+(n.tx-n.sx)*i,n.piece.y=n.sy+(n.ty-n.sy)*i+Math.sin(n.t*Math.PI)*.45,n.piece.group.position.set(n.piece.x,n.piece.y,n.sz+(n.tz-n.sz)*i)}}destroy(){this.destroyed=!0,this.hud.destroy(),this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp),this._clearRound()}}const Ig=[{id:"red",name:"紅色",voiceId:"color_red",fill:15883371,rim:12728390,items:[{id:"apple",name:"蘋果"},{id:"strawberry",name:"草莓"}]},{id:"yellow",name:"黃色",voiceId:"color_yellow",fill:16766282,rim:13735961,items:[{id:"duck",name:"小鴨"},{id:"banana",name:"香蕉"},{id:"sun",name:"太陽"}]},{id:"green",name:"綠色",voiceId:"color_green",fill:6475628,rim:3841092,items:[{id:"frog",name:"青蛙"},{id:"tree",name:"大樹"}]},{id:"pink",name:"粉紅色",voiceId:"color_pink",fill:16745917,rim:13390476,items:[{id:"bunny",name:"小兔"},{id:"cupcake",name:"小蛋糕"}]},{id:"orange",name:"橘色",voiceId:"color_orange",fill:16751434,rim:13396253,items:[{id:"cat",name:"小貓"},{id:"dog",name:"小狗"}]}];class Ng{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new an,this.camera=kn(28),Wn(this.scene,{skyColor:13364991,hemiGround:10936478}),this.hud=yi(this.hudEl,"🚂 顏色小火車　⭐ 0 / 2"),this.bursts=new _n(this.scene,90),this.round=0,this.matchedCount=0,this.trainState="idle",this.trainOffsetX=0,this.wheelAngle=0,this.puffTimer=0,this.time=0,this.destroyed=!1,this.timers=[],this.wagons=[],this.pieces=[],this.wheels=[],this.steamPuffs=[],this.selectedPiece=null,this.activeDrag=null,this.flyingPieces=[],this.tmpVec=new N,this.trackY=.25,this.trayY=-2.75,this._buildEnvironment(),this._startRound(0),this.resize(this.w,this.h),this._onDown=e=>this._handleDown(e),this._onMove=e=>this._handleMove(e),this._onUp=e=>this._handleUp(e),this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0})}_buildEnvironment(){this.backdrop=Xn("#9EDDFF","#DEF4FF","#C4F0BA",50,38,-5.5),this.scene.add(this.backdrop),this.clouds=[],[[-5.6,4.1,-3.5,.95],[.6,4.5,-3.8,.8],[6.2,3.9,-3.4,.9]].forEach(([t,e,n,i])=>{const r=ri(i);r.position.set(t,e,n),this.scene.add(r),this.clouds.push({mesh:r,baseX:t,phase:Math.random()*6})}),this.viaduct=bg(32,this.trackY),this.scene.add(this.viaduct),this.trayGroup=new Tt,this.scene.add(this.trayGroup),this.trainRoot=new Tt,this.trainRoot.position.y=this.trackY,this.scene.add(this.trainRoot),this.piecesGroup=new Tt,this.scene.add(this.piecesGroup),this.puffGroup=new Tt,this.scene.add(this.puffGroup),this.puffGeo=new re(.24,10,8),this.puffMat=nt(16777215,{roughness:.92,transparent:!0,opacity:.88})}_rebuildTray(t,e,n){for(;this.trayGroup.children.length>0;){const o=this.trayGroup.children[0];this.trayGroup.remove(o),He(o)}const i=new A(Ft(t+.24,e+.24,.28,.24),nt(15060904));i.position.set(0,n,-.35),this.trayGroup.add(i);const r=new A(Ft(t,e,.22,.2),nt(16776436));r.position.set(0,n,-.22),this.trayGroup.add(r)}_clearRound(){for(this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.activeDrag=null,this.selectedPiece=null,this.flyingPieces=[],this.wheels=[];this.trainRoot.children.length>0;){const t=this.trainRoot.children[0];this.trainRoot.remove(t),He(t)}for(;this.piecesGroup.children.length>0;){const t=this.piecesGroup.children[0];this.piecesGroup.remove(t),He(t)}for(;this.puffGroup.children.length>0;){const t=this.puffGroup.children[0];this.puffGroup.remove(t)}this.steamPuffs=[],this.wagons=[],this.pieces=[],this.loco=null}_startRound(t){this._clearRound(),this.round=t,this.matchedCount=0;const e=t===0?2:3,n=[...Ig].sort(()=>Math.random()-.5).slice(0,e);this.loco=yg(),this.trainRoot.add(this.loco.group),this.wheels.push(...this.loco.wheels),n.forEach((r,o)=>{const a=wg(r.fill,r.rim,r.name);this.trainRoot.add(a.group),this.wheels.push(...a.wheels),this.wagons.push({colDef:r,idx:o,car:a,localX:0,worldX:0,worldY:0,filled:!1,spring:new De(1,270,14)})});const i=[...n].sort(()=>Math.random()-.5);e>1&&i.every((r,o)=>r.id===n[o].id)&&i.push(i.shift()),i.forEach((r,o)=>{const a=r.items[Math.floor(Math.random()*r.items.length)],c=new Tt,l=Sr(a.id,.9);c.add(l);const h=Zi(.7,.22,.24);h.position.set(0,-.82,-.18),c.add(h);const d=new A(new rn(.84,1,28),new Le({color:16770155,transparent:!0,opacity:.92,side:Pe}));d.position.z=-.15,d.visible=!1,c.add(d),this.piecesGroup.add(c),this.pieces.push({colDef:r,pick:a,idx:o,group:c,model:l,shadow:h,halo:d,x:0,y:0,homeX:0,homeY:0,matched:!1,spring:new De(.01,260,14),phase:o*1.4})}),t===0?(this.trainState="idle",this.trainOffsetX=0):(this.trainState="entering",this.trainOffsetX=-15,rt.playTrainWhistle()),this.pieces.forEach((r,o)=>{const a=setTimeout(()=>{this.destroyed||(r.spring.target=1,r.spring.impulse(4.8))},(t===0?70:380)+o*75);this.timers.push(a)}),this._updateHud(),this._layoutRound()}_updateHud(){this.hud.setPill(`🚂 顏色小火車　⭐ ${this.matchedCount} / ${this.wagons.length}`,this.matchedCount===this.wagons.length&&this.wagons.length>0)}_layoutRound(){const t=this.h>this.w,e=this.wagons.length||2,n=2.38,i=2.95,r=i+e*n,o=t?Math.max(8.6,r+.9):Math.max(13.2,r+2.2),a=t?13:8.6;Vn(this.camera,this.w,this.h,o,a,t?.3:.15),this.trackY=t?.45:-.15,this.trayY=t?-3.15:-2.65,this.viaduct.position.y=this.trackY,this.trainRoot.position.y=this.trackY;const c=r/2;this.loco&&this.loco.group.position.set(c-i/2,0,0);const l=c-i-n*.48;this.wagons.forEach((p,x)=>{const m=l-x*n;p.localX=m,p.car.group.position.set(m,0,0),p.worldX=m+this.trainOffsetX,p.worldY=this.trackY+1.35}),this.trainRoot.position.x=this.trainOffsetX;const h=t?Math.min(o-1.1,7.8):Math.min(10.8,Math.max(6.8,e*2.8)),d=t?2.85:2.55;this._rebuildTray(h,d,this.trayY);const u=t?.98:1.05,f=e===1?0:Math.min(2.65,(h-1.8)/(e-1));this.pieces.forEach((p,x)=>{p.homeX=-((e-1)*f)/2+x*f,p.homeY=this.trayY,p.baseScale=u,!p.matched&&(!this.activeDrag||this.activeDrag.piece!==p)&&(p.x=p.homeX,p.y=p.homeY,p.group.position.set(p.x,p.y,.6))}),this.hitRadius=1.25*u}_spawnSteamPuff(){if(!this.loco)return;const t=new A(this.puffGeo,this.puffMat.clone()),e=this.trainRoot.position.x+this.loco.group.position.x+this.loco.puffOrigin.x,n=this.trackY+this.loco.puffOrigin.y;t.position.set(e,n,.15),t.scale.setScalar(.5),this.puffGroup.add(t),this.steamPuffs.push({mesh:t,vx:-.9-Math.random()*.6,vy:1.25+Math.random()*.55,life:0,maxLife:1.05})}_refreshHighlights(){const t=this.activeDrag?.piece?.colDef.id||this.selectedPiece?.colDef.id||null;for(const e of this.pieces)e.halo.visible=!e.matched&&(this.selectedPiece===e||this.activeDrag?.piece===e);for(const e of this.wagons)e.car.highlightRing.visible=!e.filled&&t===e.colDef.id}_handleDown(t){if(this.destroyed||this.trainState==="departing")return;rt.unlock();const e=$e(t.clientX,t.clientY,this.domElement,this.camera,.6,this.tmpVec);let n=null,i=this.hitRadius;for(const r of this.pieces){if(r.matched)continue;const o=Math.hypot(e.x-r.x,e.y-r.y);o<i&&(i=o,n=r)}if(n){this.selectedPiece=n,this.activeDrag={pointerId:t.pointerId,piece:n,sx:e.x,sy:e.y,moved:!1},n.spring.impulse(5),n.group.position.z=1.25,rt.playSoftTap(),rt.playVoice(n.colDef.voiceId),this._refreshHighlights();return}for(const r of this.wagons){const o=this.trainRoot.position.x+r.localX,a=this.trackY+1.25;if(Math.hypot(e.x-o,e.y-a)<1.38){if(this.selectedPiece&&!r.filled){r.colDef.id===this.selectedPiece.colDef.id?(this._boardWagon(this.selectedPiece,r),this.selectedPiece=null):(rt.playBoing(.95),r.spring.impulse(-3.2)),this._refreshHighlights();return}r.spring.impulse(3.5),rt.playSoftTap(),rt.playVoice(r.colDef.voiceId);return}}if(this.loco){const r=this.trainRoot.position.x+this.loco.group.position.x,o=this.trackY+1.3;Math.hypot(e.x-r,e.y-o)<1.55&&(rt.playTrainWhistle(),this._spawnSteamPuff(),this._spawnSteamPuff(),this.bursts.burst(r+.8,this.trackY+2.5,.5,{count:10,speed:2.8,upBoost:3.4,scale:.75}))}}_handleMove(t){const e=this.activeDrag;if(!e||t.pointerId!==e.pointerId)return;const n=$e(t.clientX,t.clientY,this.domElement,this.camera,1.25,this.tmpVec);Math.hypot(n.x-e.sx,n.y-e.sy)>.16&&(e.moved=!0);const i=e.piece;if(i.x=n.x,i.y=n.y,i.group.position.set(n.x,n.y,1.25),this.trainState==="idle"){const r=this.wagons.find(o=>!o.filled&&o.colDef.id===i.colDef.id);if(r){const o=this.trainRoot.position.x+r.localX,a=this.trackY+1.3;Math.hypot(n.x-o,n.y-a)<1.28&&(this.activeDrag=null,this.selectedPiece=null,this._boardWagon(i,r),this._refreshHighlights())}}}_handleUp(t){const e=this.activeDrag;if(!e||t.pointerId!==void 0&&e.pointerId!==t.pointerId)return;this.activeDrag=null;const n=e.piece;if(n.matched)return;const i=this.wagons.find(a=>!a.filled&&a.colDef.id===n.colDef.id),r=i?this.trainRoot.position.x+i.localX:999,o=this.trackY+1.3;i&&this.trainState==="idle"&&Math.hypot(n.x-r,n.y-o)<1.55?(this.selectedPiece=null,this._boardWagon(n,i)):e.moved?(rt.playBoing(.92),this.flyingPieces.push({piece:n,sx:n.x,sy:n.y,sz:n.group.position.z,tx:n.homeX,ty:n.homeY,tz:.6,t:0,dur:.24})):n.group.position.z=.85,this._refreshHighlights()}_boardWagon(t,e){if(t.matched||e.filled)return;t.matched=!0,e.filled=!0,t.shadow.visible=!1,t.halo.visible=!1;const n=this.trainRoot.position.x+e.localX,i=this.trackY+1.48;if(this.flyingPieces=this.flyingPieces.filter(r=>r.piece!==t),this.flyingPieces.push({piece:t,sx:t.x,sy:t.y,sz:t.group.position.z,tx:n,ty:i,tz:.2,t:0,dur:.22,onDone:()=>{this.piecesGroup.remove(t.group),t.group.position.set(0,.08,0),t.group.scale.setScalar(.86),e.car.riderAnchor.add(t.group),e.spring.impulse(5.5),this.bursts.burst(n,i,.7,{count:22,speed:4.5,upBoost:4.4,scale:1})}}),this.matchedCount++,this._updateHud(),rt.playSnapOk(this.matchedCount-1),this.hud.showToast(`✨ ${e.colDef.name}！`),this.matchedCount>=this.wagons.length){const r=setTimeout(()=>{this.destroyed||(rt.playTrainWhistle(),rt.playCelebrate(),rt.playVoice("train_go",{force:!0}),this.hud.showToast("🚂 嘟嘟！出發囉！",1800),this.trainState="departing",this.bursts.burst(0,this.trackY+2.1,1,{count:28,speed:5.2,upBoost:5,scale:1.1}))},450),o=setTimeout(()=>{this.destroyed||this._startRound(this.round+1)},2750);this.timers.push(r,o)}else rt.playVoice(e.colDef.voiceId,{force:!0})}resize(t,e){this.w=t,this.h=e,this._layoutRound()}update(t){this.time+=t,this.bursts.update(t);for(const i of this.clouds)i.mesh.position.x=i.baseX+Math.sin(this.time*.3+i.phase)*.6;let e=0;if(this.trainState==="entering"){const i=0-this.trainOffsetX;e=Math.max(4.5,i*3.8),this.trainOffsetX+=e*t,this.trainOffsetX>=-.05&&(this.trainOffsetX=0,this.trainState="idle",e=0),this.trainRoot.position.x=this.trainOffsetX}else this.trainState==="departing"&&(e=7.8,this.trainOffsetX+=e*t,this.trainRoot.position.x=this.trainOffsetX);if(e>.01){this.wheelAngle-=e*t*3.6;for(const i of this.wheels)i.rotation.z=this.wheelAngle;this.trainRoot.position.y=this.trackY+Math.abs(Math.sin(this.time*14))*.045}else this.trainRoot.position.y=this.trackY+Math.sin(this.time*3.2)*.015;this.puffTimer+=t;const n=this.trainState==="departing"?.14:.78;this.puffTimer>=n&&(this.puffTimer=0,this._spawnSteamPuff());for(let i=this.steamPuffs.length-1;i>=0;i--){const r=this.steamPuffs[i];r.life+=t;const o=r.life/r.maxLife;if(o>=1){this.puffGroup.remove(r.mesh),r.mesh.material.dispose(),this.steamPuffs.splice(i,1);continue}r.mesh.position.x+=r.vx*t,r.mesh.position.y+=r.vy*t,r.mesh.scale.setScalar(.5+o*1.15),r.mesh.material.opacity=(1-o)*.82}for(const i of this.wagons){const r=Math.max(.1,i.spring.update(t));i.car.group.scale.set(r,2-r,1),i.car.highlightRing.visible&&i.car.highlightRing.scale.setScalar(1+Math.sin(this.time*6)*.07)}for(const i of this.pieces){if(i.matched){i.model.rotation.y=Math.sin(this.time*3.2+i.phase)*.18;continue}const r=Math.max(.01,i.spring.update(t))*(i.baseScale||1),o=this.activeDrag?.piece===i,a=this.selectedPiece===i?1.08:1;i.group.scale.setScalar(r*a*(o?1.12:1)),o?i.model.rotation.y*=.85:i.model.rotation.y=Math.sin(this.time*1.9+i.phase)*.16}for(let i=this.flyingPieces.length-1;i>=0;i--){const r=this.flyingPieces[i];if(r.t+=t/r.dur,r.t>=1){r.piece.x=r.tx,r.piece.y=r.ty,r.piece.group.position.set(r.tx,r.ty,r.tz),this.flyingPieces.splice(i,1),r.onDone&&r.onDone();continue}const o=1-Math.pow(1-r.t,3);r.piece.x=r.sx+(r.tx-r.sx)*o,r.piece.y=r.sy+(r.ty-r.sy)*o+Math.sin(r.t*Math.PI)*.55,r.piece.group.position.set(r.piece.x,r.piece.y,r.sz+(r.tz-r.sz)*o)}}destroy(){this.destroyed=!0,this.hud.destroy(),this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp),this._clearRound(),this.puffGeo&&this.puffGeo.dispose(),this.puffMat&&this.puffMat.dispose()}}const Fg=[{id:"cat",name:"小貓",voiceId:"animal_cat",accent:16757611},{id:"dog",name:"小狗",voiceId:"animal_dog",accent:16762997},{id:"frog",name:"青蛙",voiceId:"animal_frog",accent:8249476},{id:"duck",name:"小鴨",voiceId:"animal_duck",accent:16769126},{id:"bunny",name:"小兔",voiceId:"animal_bunny",accent:16752327},{id:"bear",name:"小熊",voiceId:"animal_bear",accent:15115884},{id:"strawberry",name:"草莓",voiceId:"food_strawberry",accent:16741775},{id:"banana",name:"香蕉",voiceId:"food_banana",accent:16769126},{id:"watermelon",name:"西瓜",voiceId:"food_watermelon",accent:7133564},{id:"cupcake",name:"小蛋糕",voiceId:"food_cupcake",accent:16749762}],Kc=[2,3,4];class Ug{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new an,this.camera=kn(28),Wn(this.scene,{skyColor:15854591,hemiGround:14272511}),this.hud=yi(this.hudEl,"🐾 影子找朋友　⭐ 0 / 2"),this.bursts=new _n(this.scene,80),this.round=0,this.matchedCount=0,this.time=0,this.destroyed=!1,this.timers=[],this.slots=[],this.pieces=[],this.selectedPiece=null,this.activeDrag=null,this.flyingPieces=[],this.tmpVec=new N,this.scene.add(Xn("#E9DDFF","#F6F1FF","#E5DCFF",44,34,-4.5)),this.stageGroup=new Tt,this.roundGroup=new Tt,this.scene.add(this.stageGroup,this.roundGroup),this._startRound(0),this.resize(this.w,this.h),this._onDown=e=>this._handleDown(e),this._onMove=e=>this._handleMove(e),this._onUp=e=>this._handleUp(e),this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0})}_clearGroup(t){for(;t.children.length>0;){const e=t.children[0];t.remove(e),He(e)}}_clearRound(){this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.activeDrag=null,this.selectedPiece=null,this.flyingPieces=[],this._clearGroup(this.roundGroup),this.slots=[],this.pieces=[]}_startRound(t){this._clearRound(),this.round=t,this.matchedCount=0;const e=Kc[Math.min(t,Kc.length-1)],n=[...Fg].sort(()=>Math.random()-.5).slice(0,e),i=[...n].sort(()=>Math.random()-.5);e>1&&i.every((r,o)=>r.id===n[o].id)&&i.push(i.shift()),n.forEach((r,o)=>{const a=new Tt,c=new A(Ft(2.26,2.26,.24,.28),nt(13680117));c.position.z=-.18,a.add(c);const l=new A(Ft(2.08,2.08,.2,.24),nt(16776697));l.position.z=-.08,a.add(l);const h=Tg(r.id,.88,3812953);h.position.set(0,0,.08),a.add(h);const d=new A(new rn(1.06,1.2,28),new Le({color:16770155,transparent:!0,opacity:.9,side:Pe}));d.position.z=.06,d.visible=!1,a.add(d);const u=new A(new pa(.95,24),new Le({color:r.accent,transparent:!0,opacity:.35}));u.position.z=.05,u.visible=!1,a.add(u),this.roundGroup.add(a),this.slots.push({def:r,idx:o,group:a,silhouette:h,hintRing:d,bloomDisc:u,x:0,y:0,filled:!1,spring:new De(1,270,14)})}),i.forEach((r,o)=>{const a=new Tt,c=Sr(r.id,.88);a.add(c);const l=Zi(.7,.22,.22);l.position.set(0,-.82,-.2),a.add(l);const h=new A(new rn(.86,1.02,28),new Le({color:16770155,transparent:!0,opacity:.92,side:Pe}));h.position.z=-.15,h.visible=!1,a.add(h),this.roundGroup.add(a),this.pieces.push({def:r,idx:o,group:a,model:c,shadow:l,halo:h,x:0,y:0,homeX:0,homeY:0,matched:!1,spring:new De(.01,260,14),phase:o*1.4})}),this.pieces.forEach((r,o)=>{const a=setTimeout(()=>{this.destroyed||(r.spring.target=1,r.spring.impulse(4.8))},60+o*75);this.timers.push(a)}),this._updateHud(),this._layoutRound()}_updateHud(){this.hud.setPill(`🐾 影子找朋友　⭐ ${this.matchedCount} / ${this.slots.length}`,this.matchedCount===this.slots.length&&this.slots.length>0)}_layoutRound(){const t=this.h>this.w,e=this.slots.length||2,n=t?7.8:13.8,i=t?13:8.8;Vn(this.camera,this.w,this.h,n,i,t?.2:.1);const r=t&&e>=4,o=r?.88:t?e<=2?1.1:.92:e>=4?.98:1.08,a=t?1.95:1.35,c=t?-2.75:-2.15,l=t?7:Math.min(12.2,Math.max(7.6,e*2.75)),h=r?4.4:3.2,d=r?4:2.95;this._clearGroup(this.stageGroup);const u=new A(Ft(l,h,.2,.25),nt(15195391));u.position.set(0,a,-.36),this.stageGroup.add(u);const f=new A(Ft(l,d,.2,.25),nt(16776697));f.position.set(0,c,-.36),this.stageGroup.add(f);const p=(x,m,g)=>{if(r)x.forEach((b,M)=>{const T=(M%2===0?-.5:.5)*2.45,E=m+(M<2?.95:-.95);this._setItemPos(b,T,E,o,g)});else{const v=x.length===1?0:Math.min(t?2.4:2.75,(l-1.8)/(x.length-1));x.forEach((b,M)=>{const T=-((x.length-1)*v)/2+M*v;this._setItemPos(b,T,m,o,g)})}};p(this.slots,a,!0),p(this.pieces,c,!1),this.hitRadius=1.2*o}_setItemPos(t,e,n,i,r){if(r)t.x=e,t.y=n,t.baseScale=i,t.group.position.set(e,n,-.02),t.group.scale.setScalar(i);else if(t.homeX=e,t.homeY=n,t.baseScale=i,!t.matched&&(!this.activeDrag||this.activeDrag.piece!==t))t.x=e,t.y=n,t.group.position.set(e,n,.35);else if(t.matched){const o=this.slots.find(a=>a.def.id===t.def.id);o&&(t.x=o.x,t.y=o.y,t.group.position.set(o.x,o.y,.35))}}_refreshHighlights(){const t=this.activeDrag?.piece?.def.id||this.selectedPiece?.def.id||null;for(const e of this.pieces)e.halo.visible=!e.matched&&(this.selectedPiece===e||this.activeDrag?.piece===e);for(const e of this.slots)e.hintRing.visible=!e.filled&&t===e.def.id}_handleDown(t){if(this.destroyed)return;rt.unlock();const e=$e(t.clientX,t.clientY,this.domElement,this.camera,.35,this.tmpVec);let n=null,i=this.hitRadius;for(const r of this.pieces){if(r.matched)continue;const o=Math.hypot(e.x-r.x,e.y-r.y);o<i&&(i=o,n=r)}if(n){this.selectedPiece=n,this.activeDrag={pointerId:t.pointerId,piece:n,sx:e.x,sy:e.y,moved:!1},n.spring.impulse(5),n.group.position.z=1.1,rt.playSoftTap(),rt.playVoice(n.def.voiceId),this._refreshHighlights();return}if(this.selectedPiece){for(const r of this.slots)if(!r.filled&&Math.hypot(e.x-r.x,e.y-r.y)<this.hitRadius*1.18){r.def.id===this.selectedPiece.def.id?(this._snapPiece(this.selectedPiece,r),this.selectedPiece=null):(rt.playBoing(.95),r.spring.impulse(-3.2)),this._refreshHighlights();return}}}_handleMove(t){const e=this.activeDrag;if(!e||t.pointerId!==e.pointerId)return;const n=$e(t.clientX,t.clientY,this.domElement,this.camera,1.1,this.tmpVec);Math.hypot(n.x-e.sx,n.y-e.sy)>.16&&(e.moved=!0);const i=e.piece;i.x=n.x,i.y=n.y,i.group.position.set(n.x,n.y,1.1);const r=this.slots.find(o=>!o.filled&&o.def.id===i.def.id);r&&Math.hypot(n.x-r.x,n.y-r.y)<this.hitRadius*.95&&(this.activeDrag=null,this.selectedPiece=null,this._snapPiece(i,r),this._refreshHighlights())}_handleUp(t){const e=this.activeDrag;if(!e||t.pointerId!==void 0&&e.pointerId!==t.pointerId)return;this.activeDrag=null;const n=e.piece;if(n.matched)return;const i=this.slots.find(r=>!r.filled&&r.def.id===n.def.id);i&&Math.hypot(n.x-i.x,n.y-i.y)<this.hitRadius*1.3?(this.selectedPiece=null,this._snapPiece(n,i)):e.moved?(rt.playBoing(.92),this.flyingPieces.push({piece:n,sx:n.x,sy:n.y,sz:n.group.position.z,tx:n.homeX,ty:n.homeY,tz:.35,t:0,dur:.24})):n.group.position.z=.65,this._refreshHighlights()}_snapPiece(t,e){if(!(t.matched||e.filled))if(t.matched=!0,e.filled=!0,t.shadow.visible=!1,e.silhouette.visible=!1,e.bloomDisc.visible=!0,this.flyingPieces=this.flyingPieces.filter(n=>n.piece!==t),this.flyingPieces.push({piece:t,sx:t.x,sy:t.y,sz:t.group.position.z,tx:e.x,ty:e.y,tz:.35,t:0,dur:.2,onDone:()=>{t.spring.impulse(6.2),e.spring.impulse(4),this.bursts.burst(e.x,e.y,.7,{count:22,speed:4.5,upBoost:4.2,scale:1})}}),this.matchedCount++,this._updateHud(),rt.playSnapOk(this.matchedCount-1),this.hud.showToast(`✨ 找到${t.def.name}！`),this.matchedCount>=this.slots.length){const n=setTimeout(()=>{this.destroyed||(rt.playCelebrate(),rt.playVoice("round_win",{force:!0}),this.hud.showToast("🎉 好棒喔！",1600),this.bursts.burst(0,1.5,1,{count:28,speed:5,upBoost:4.8,scale:1.1}))},420),i=setTimeout(()=>{this.destroyed||this._startRound(this.round+1)},2150);this.timers.push(n,i)}else rt.playVoice(t.def.voiceId,{force:!0})}resize(t,e){this.w=t,this.h=e,this._layoutRound()}update(t){this.time+=t,this.bursts.update(t);for(const e of this.slots){const n=Math.max(.01,e.spring.update(t))*(e.baseScale||1);e.group.scale.setScalar(n),e.hintRing.visible&&e.hintRing.scale.setScalar(1+Math.sin(this.time*6)*.06)}for(const e of this.pieces){const n=Math.max(.01,e.spring.update(t))*(e.baseScale||1),i=this.activeDrag?.piece===e,r=this.selectedPiece===e&&!e.matched?1.08:1;e.group.scale.setScalar(n*r*(i?1.12:1)),i?e.model.rotation.y*=.85:e.model.rotation.y=Math.sin(this.time*1.9+e.phase)*.16}for(let e=this.flyingPieces.length-1;e>=0;e--){const n=this.flyingPieces[e];if(n.t+=t/n.dur,n.t>=1){n.piece.x=n.tx,n.piece.y=n.ty,n.piece.group.position.set(n.tx,n.ty,n.tz),this.flyingPieces.splice(e,1),n.onDone&&n.onDone();continue}const i=1-Math.pow(1-n.t,3);n.piece.x=n.sx+(n.tx-n.sx)*i,n.piece.y=n.sy+(n.ty-n.sy)*i+Math.sin(n.t*Math.PI)*.45,n.piece.group.position.set(n.piece.x,n.piece.y,n.sz+(n.tz-n.sz)*i)}}destroy(){this.destroyed=!0,this.hud.destroy(),this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp),this._clearRound()}}const Jc=[{hex:16745129,voiceId:"color_pink"},{hex:7393023,voiceId:"color_blue"},{hex:16769126,voiceId:"color_yellow"},{hex:8119186,voiceId:"color_green"},{hex:12752639,voiceId:"color_purple"},{hex:16754268,voiceId:"color_orange"},{hex:16739194,voiceId:"color_red"}],Qc=["star","heart","flower"];class Og{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new an,this.camera=kn(28),Wn(this.scene,{skyColor:11986943,hemiGround:10348200}),this.hud=yi(this.hudEl,"✨ 泡泡 0"),this.bursts=new _n(this.scene,100),this.bubbles=[],this.popCount=0,this.spawnAccum=0,this.time=0,this.destroyed=!1,this.visW=14,this.visH=9,this.tmpVec=new N,this._buildEnvironment(),this.resize(this.w,this.h);for(let e=0;e<9;e++)this._spawnBubble({randomY:!0});this._onDown=e=>this._handleDown(e),this.domElement.addEventListener("pointerdown",this._onDown)}_buildEnvironment(){this.backdrop=Xn("#8FD8FF","#D4F3FF","#B7F0B2",52,42,-5),this.scene.add(this.backdrop);const t=nt(9166987),e=nt(7655805);[[-5.2,-5.8,-3.2,6.2,2.5],[.4,-6.1,-3.6,7.4,2.8],[5.8,-5.7,-3,6,2.5]].forEach(([n,i,r,o,a],c)=>{const l=new A(new re(1,18,12),c%2===0?t:e);l.position.set(n,i,r),l.scale.set(o,a,1.2),this.scene.add(l)}),[[-5.4,-4.3,-2.4,1,7526002],[5.2,-4.4,-2.5,.95,8839032]].forEach(([n,i,r,o,a])=>{const c=qi(o,a);c.position.set(n,i,r),this.scene.add(c)}),this.clouds=[],[[-5,3.4,-3.4,1],[.8,4.1,-3.8,.85],[5.5,3,-3.2,.9]].forEach(([n,i,r,o])=>{const a=ri(o);a.position.set(n,i,r),this.scene.add(a),this.clouds.push({mesh:a,baseX:n,phase:Math.random()*6})}),this.bubbleLayer=new Tt,this.scene.add(this.bubbleLayer)}_spawnBubble({x:t,y:e,randomY:n=!1}={}){const i=Jc[Math.floor(Math.random()*Jc.length)],a=(this.h>this.w?.72:.78)*(.85+Math.random()*.34),c=Math.random()<.28?Qc[Math.floor(Math.random()*Qc.length)]:null,l=Cg(i.hex,a,c),h=this.visW/2-a-.35,d=this.visH/2,u=t??(Math.random()*2-1)*Math.max(1.2,h),f=e??(n?(Math.random()*2-1)*(d-1.3):-d-a-.3);l.position.set(u,f,0),this.bubbleLayer.add(l);const p={mesh:l,theme:i,radius:a,isSpecial:!!c,vx:(Math.random()-.5)*.85,vy:.95+Math.random()*.95,wobblePhase:Math.random()*Math.PI*2,wobbleSpeed:1.5+Math.random()*1.1,scaleSpring:new De(1,240,14),squishX:new De(1,220,12)};p.scaleSpring.set(.12),p.scaleSpring.target=1,this.bubbles.push(p)}_handleDown(t){if(this.destroyed)return;rt.unlock();const e=$e(t.clientX,t.clientY,this.domElement,this.camera,0,this.tmpVec);let n=null,i=1/0;for(const r of this.bubbles){const o=Math.hypot(e.x-r.mesh.position.x,e.y-r.mesh.position.y);o<r.radius*1.28&&o<i&&(i=o,n=r)}n?this._popBubble(n):(rt.playBoing(1.1),this.bubbles.length<15&&this._spawnBubble({x:e.x,y:e.y}),this.bursts.burst(e.x,e.y,.2,{count:8,speed:2.4,upBoost:2.4,scale:.65}))}_popBubble(t){const e=this.bubbles.indexOf(t);if(e===-1)return;const{x:n,y:i}=t.mesh.position;this.bubbles.splice(e,1),this.bubbleLayer.remove(t.mesh),He(t.mesh),this.popCount++,this.hud.setPill(`✨ 泡泡 ${this.popCount}`,this.popCount>0&&this.popCount%10===0),rt.playPop(this.popCount),this.bursts.burst(n,i,.3,{count:t.isSpecial?24:15,speed:4.5,upBoost:3.8,scale:t.isSpecial?1.15:.9}),this.popCount%10===0?(rt.playCelebrate(),rt.playVoice("praise_great",{force:!0}),this.hud.showToast("🎉 好棒喔！")):(this.popCount%3===1||t.isSpecial)&&rt.playVoice(t.theme.voiceId),this.bubbles.length<7&&this._spawnBubble()}resize(t,e){this.w=t,this.h=e;const n=e>t,i=Vn(this.camera,t,e,n?7.4:13.6,n?12.6:8.6,0);this.visW=i.visibleW,this.visH=i.visibleH}update(t){this.time+=t,this.bursts.update(t);for(const i of this.clouds)i.mesh.position.x=i.baseX+Math.sin(this.time*.28+i.phase)*.6;this.spawnAccum+=t,this.spawnAccum>.8&&this.bubbles.length<13&&(this.spawnAccum=0,this._spawnBubble());const e=this.visW/2,n=this.visH/2;for(let i=this.bubbles.length-1;i>=0;i--){const r=this.bubbles[i];if(r.wobblePhase+=r.wobbleSpeed*t,r.mesh.position.x+=(r.vx+Math.sin(r.wobblePhase)*.45)*t,r.mesh.position.y+=r.vy*t,r.mesh.userData.charm&&(r.mesh.userData.charm.rotation.y+=t*1.8,r.mesh.userData.charm.rotation.z=Math.sin(this.time*3+i)*.2),r.mesh.position.x<-e+r.radius+.2?(r.mesh.position.x=-e+r.radius+.2,r.vx=Math.abs(r.vx)*.8+.25,r.squishX.impulse(-3)):r.mesh.position.x>e-r.radius-.2&&(r.mesh.position.x=e-r.radius-.2,r.vx=-Math.abs(r.vx)*.8-.25,r.squishX.impulse(-3)),r.mesh.position.y>n+r.radius+.6){this.bubbles.splice(i,1),this.bubbleLayer.remove(r.mesh),He(r.mesh);continue}const o=Math.max(.01,r.scaleSpring.update(t)),a=Math.max(.84,Math.min(1.16,r.squishX.update(t))),c=Math.sin(r.wobblePhase*1.4)*.03;r.mesh.scale.set(o*(a+c),o*(2-a-c),o)}for(let i=0;i<this.bubbles.length;i++){const r=this.bubbles[i];for(let o=i+1;o<this.bubbles.length;o++){const a=this.bubbles[o],c=a.mesh.position.x-r.mesh.position.x,l=a.mesh.position.y-r.mesh.position.y,h=(r.radius+a.radius)*.96,d=c*c+l*l;if(d>1e-4&&d<h*h){const u=Math.sqrt(d),f=c/u,p=l/u,x=(h-u)*.5;r.mesh.position.x-=f*x,r.mesh.position.y-=p*x,a.mesh.position.x+=f*x,a.mesh.position.y+=p*x,r.vx-=f*.9*t*8,a.vx+=f*.9*t*8,Math.abs(r.squishX.velocity)<1.2&&r.squishX.impulse(1.6),Math.abs(a.squishX.velocity)<1.2&&a.squishX.impulse(1.6)}}}}destroy(){this.destroyed=!0,this.hud.destroy(),this.domElement.removeEventListener("pointerdown",this._onDown),this.bubbles=[]}}const Bg=["barn","bush","cloud","gift","tree","mushroom"],jc=[{id:"cat",voiceId:"animal_cat",name:"小貓",sound:"喵喵！"},{id:"dog",voiceId:"animal_dog",name:"小狗",sound:"汪汪！"},{id:"frog",voiceId:"animal_frog",name:"青蛙",sound:"呱呱！"},{id:"bear",voiceId:"animal_bear",name:"小熊",sound:"哈囉！"},{id:"duck",voiceId:"animal_duck",name:"小鴨",sound:"呱呱！"},{id:"bunny",voiceId:"animal_bunny",name:"小兔",sound:"跳跳！"}];class zg{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new an,this.camera=kn(28),Wn(this.scene,{skyColor:12774655,hemiGround:10675864}),this.hud=yi(this.hudEl,"🙈 誰躲在裡面？點點看！"),this.bursts=new _n(this.scene,90),this.slots=[],this.timers=new Set,this.time=0,this.destroyed=!1,this.tmpVec=new N,this._buildScene(),this.resize(this.w,this.h),this._onDown=e=>this._handleDown(e),this.domElement.addEventListener("pointerdown",this._onDown)}_buildScene(){this.scene.add(Xn("#89DBFF","#D6F5FF","#B2EE9E",48,38,-4.8)),[[-3.8,4.45,-3.4,.78],[3.8,4.4,-3.5,.74]].forEach(([e,n,i,r])=>{const o=ri(r);o.position.set(e,n,i),this.scene.add(o)});const t=[...jc].sort(()=>Math.random()-.5);Bg.forEach((e,n)=>{const i=t[n%t.length],r=new Tt,o=new A(Ft(3.08,2.84,.16,.34),nt(16777215));o.position.z=-.35,r.add(o);const a=new A(Ft(2.88,2.64,.12,.28),nt(16121840));a.position.z=-.26,r.add(a);const c=Zi(.9,.24,.22);c.position.set(0,-.84,-.14),r.add(c);const l=new Tt,h=pr(i.id,.98);l.add(h),l.position.set(0,.08,.15),l.scale.setScalar(.001),l.visible=!1,r.add(l);const d=new Tt,u=Ag(e,1.02);d.add(u),d.position.set(0,-.02,.38),r.add(d);const f=Ss(`${i.sound} ${i.name}`,{bg:"#FFFFFF",border:"#FFD499",color:"#FF6B54",canvasW:260,canvasH:80,worldW:2.15,worldH:.66,fontSize:34});f.position.set(0,-1.04,.65),f.visible=!1,r.add(f),this.scene.add(r),this.slots.push({idx:n,spotId:e,slotGroup:r,animalWrap:l,coverWrap:d,badge:f,animal:i,revealed:!1,hideTimer:null,x:0,y:0,animalScale:new De(.001,280,14),coverScale:new De(1,260,15),coverOffX:new De(0,220,15),coverOffY:new De(0,220,15),wigglePhase:n*1.15})})}_handleDown(t){if(this.destroyed)return;rt.unlock();const e=$e(t.clientX,t.clientY,this.domElement,this.camera,.3,this.tmpVec);for(const n of this.slots)if(Math.abs(e.x-n.x)<this.hitHalfW&&Math.abs(e.y-n.y)<this.hitHalfH){this._tapSlot(n);return}}_tapSlot(t){if(t.hideTimer&&(clearTimeout(t.hideTimer),this.timers.delete(t.hideTimer),t.hideTimer=null),rt.playPeekaboo(),rt.playVoice(t.animal.voiceId,{force:!0}),this.bursts.burst(t.x,t.y+.1,.7,{count:20,speed:4.2,upBoost:4,scale:.95}),t.revealed){t.animalScale.impulse(5),t.hideTimer=setTimeout(()=>this._hideSlot(t),1750),this.timers.add(t.hideTimer);return}t.revealed=!0,t.animalWrap.visible=!0,t.animalScale.target=1,t.animalScale.impulse(5.5),t.coverScale.target=.42,t.coverOffX.target=.92,t.coverOffY.target=-.62,t.badge.visible=!0,t.hideTimer=setTimeout(()=>this._hideSlot(t),3800),this.timers.add(t.hideTimer)}_hideSlot(t){if(this.destroyed)return;t.revealed=!1,t.animalScale.target=.001,t.coverScale.target=1,t.coverOffX.target=0,t.coverOffY.target=0,t.badge.visible=!1;const e=setTimeout(()=>{if(this.destroyed||t.revealed)return;const n=jc.filter(r=>r.id!==t.animal.id),i=n[Math.floor(Math.random()*n.length)];for(t.animal=i;t.animalWrap.children.length>0;){const r=t.animalWrap.children[0];t.animalWrap.remove(r),He(r)}t.animalWrap.add(pr(i.id,.98)),t.animalWrap.visible=!1,t.badge.userData.updateText(`${i.sound} ${i.name}`)},420);this.timers.add(e)}resize(t,e){this.w=t,this.h=e;const n=e>t,i=n?2:3,r=n?3:2,o=n?7.6:12.6,a=n?12.4:8.4;Vn(this.camera,t,e,o,a,n?.35:.25);const c=n?1.02:1.08,l=n?3.45:3.72,h=n?3.22:3.28,d=n?-.25:-.2;this.slots.forEach((u,f)=>{const p=f%i,x=Math.floor(f/i);u.x=(p-(i-1)/2)*l,u.y=((r-1)/2-x)*h+d,u.slotGroup.position.set(u.x,u.y,0),u.slotGroup.scale.setScalar(c)}),this.hitHalfW=1.62*c,this.hitHalfH=1.48*c}update(t){this.time+=t,this.bursts.update(t);for(const e of this.slots){const n=Math.max(.001,e.animalScale.update(t)),i=Math.max(.1,e.coverScale.update(t)),r=e.coverOffX.update(t),o=e.coverOffY.update(t);if(e.animalWrap.scale.setScalar(n),e.revealed)e.animalWrap.position.y=.08+Math.abs(Math.sin(this.time*5.2+e.idx))*.16,e.animalWrap.rotation.y=Math.sin(this.time*3.4+e.idx)*.28,e.coverWrap.rotation.z=-.2;else{const a=Math.sin(this.time*2.2+e.wigglePhase);e.coverWrap.rotation.z=a>.72?Math.sin(this.time*20)*.1:0,e.coverWrap.rotation.y=Math.sin(this.time*1.4+e.wigglePhase)*.08}e.coverWrap.scale.setScalar(i),e.coverWrap.position.set(r,-.02+o,e.revealed?.45:.38)}}destroy(){this.destroyed=!0,this.hud.destroy(),this.domElement.removeEventListener("pointerdown",this._onDown),this.timers.forEach(t=>clearTimeout(t)),this.timers.clear()}}const tl=[{id:"rainbow",icon:"🌈",label:"彩虹",col:"#FF85A6"},{id:"stars",icon:"⭐",label:"星星",col:"#FFD95A"},{id:"flowers",icon:"🌸",label:"花朵",col:"#7BE392"},{id:"burst",icon:"🎆",label:"煙火",col:"#9F7BF7",action:!0}],io=[16743065,16754268,16769126,8119186,7393023,9348863,12752639,16751840,16735370,16762443,5693624,10082047];class Gg{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new an,this.camera=kn(28),Wn(this.scene,{skyColor:1446461,hemiSky:14210815,hemiGround:3878008,hemiIntensity:1.05,sunColor:16774612,sunIntensity:1.35,rimColor:10074367,rimIntensity:.7}),this.mode="rainbow",this.colorIdx=0,this.time=0,this.lastSoundAt=0,this.destroyed=!1,this.timers=[],this.pointers=new Map,this.bgStars=[],this.pool={orb:[],star:[],flower:[]},this.active=[],this.visW=14,this.visH=9,this.tmpVec=new N,this._buildScene(),this._mountHud(),this.resize(this.w,this.h),this._onDown=n=>this._handleDown(n),this._onMove=n=>this._handleMove(n),this._onUp=n=>this.pointers.delete(n.pointerId),this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0});const e=setTimeout(()=>{this.destroyed||this._spawnFirework(0,.8,!0)},240);this.timers.push(e)}_buildScene(){this.backdrop=Xn("#110D33","#1E1854","#2C216B",54,42,-5),this.scene.add(this.backdrop);const t=rh("moon",16770688,14725690,.95,!0);this.moon=t.group,this.scene.add(this.moon);const e=vi(.14,.065,.04),n=new mn({color:16774064,emissive:16769126,emissiveIntensity:.72,roughness:.35});for(let a=0;a<36;a++){const c=new A(e,n),l=(Math.random()-.5)*2,h=(Math.random()-.5)*2,d=.45+Math.random()*.85;c.position.set(l*7,h*5,-3.2),c.scale.setScalar(d),this.scene.add(c),this.bgStars.push({mesh:c,rx:l,ry:h,baseScale:d,phase:Math.random()*Math.PI*2})}const i=new re(.24,10,8),r=vi(.28,.13,.08);this.mats=io.map(a=>new mn({color:a,emissive:a,emissiveIntensity:.58,roughness:.25,metalness:.08}));const o=(a,c)=>(a.visible=!1,this.scene.add(a),{mesh:a,kind:c,vx:0,vy:0,gravity:0,drag:.95,vrx:0,vry:0,vrz:0,life:0,maxLife:1,startScale:1,endScale:.05,sway:0});for(let a=0;a<110;a++)this.pool.orb.push(o(new A(i,this.mats[a%this.mats.length]),"orb"));for(let a=0;a<80;a++)this.pool.star.push(o(new A(r,this.mats[a%this.mats.length]),"star"));for(let a=0;a<36;a++){const c=ba(io[a%io.length],16769126,.55);this.pool.flower.push(o(c,"flower"))}}_mountHud(){this.hudEl.innerHTML=`
      <div class="hud3d-bottom">
        <div class="magic-dock" id="magic-dock">
          ${tl.map(e=>`
              <button class="magic-btn ${e.id===this.mode?"active":""}" data-mode="${e.id}" style="--btn-col:${e.col}" type="button">
                <span class="magic-ico">${e.icon}</span>
                <span class="magic-lbl">${e.label}</span>
              </button>
            `).join("")}
        </div>
      </div>
    `;const t=this.hudEl.querySelector("#magic-dock");t.addEventListener("pointerdown",e=>{e.stopPropagation();const n=e.target.closest(".magic-btn");if(!n)return;rt.unlock();const i=n.dataset.mode,r=tl.find(o=>o.id===i);r&&(r.action?this._grandFireworks():(this.mode=i,t.querySelectorAll(".magic-btn").forEach(o=>o.classList.toggle("active",o.dataset.mode===i)),rt.playGiggle()))})}_acquire(t){const e=this.pool[t];if(e.length>0)return e.pop();const n=this.active.findIndex(i=>i.kind===t);return n!==-1?this.active.splice(n,1)[0]:null}_spawn(t,{x:e,y:n,z:i=0,matIdx:r,vx:o=0,vy:a=0,gravity:c=0,drag:l=.96,startScale:h=1,endScale:d=.05,maxLife:u=1.2,sway:f=0}){const p=this._acquire(t);p&&(t!=="flower"&&r!==void 0&&(p.mesh.material=this.mats[r%this.mats.length]),p.mesh.position.set(e,n,i),p.mesh.rotation.set(Math.random()*3,Math.random()*3,Math.random()*6),p.mesh.scale.setScalar(h),p.mesh.visible=!0,p.vx=o,p.vy=a,p.gravity=c,p.drag=l,p.vrx=(Math.random()-.5)*5,p.vry=(Math.random()-.5)*5,p.vrz=(Math.random()-.5)*6,p.life=0,p.maxLife=u,p.startScale=h,p.endScale=d,p.sway=f,this.active.push(p))}_spawnFirework(t,e,n=!1){n||rt.playFirework();const i=this.colorIdx;this.colorIdx=(this.colorIdx+2)%this.mats.length,this._spawn("orb",{x:t,y:e,z:.2,matIdx:i,startScale:2,endScale:.05,maxLife:.42});const r=20;for(let o=0;o<r;o++){const a=Math.PI*2*o/r+(Math.random()-.5)*.25,c=2.6+Math.random()*4.4,l=this.mode==="flowers"&&o%4===0?"flower":this.mode==="stars"||o%3===0?"star":"orb";this._spawn(l,{x:t,y:e,z:(Math.random()-.5)*.5,matIdx:i+o,vx:Math.cos(a)*c,vy:Math.sin(a)*c,gravity:-4.2,drag:.95,startScale:l==="orb"?.68+Math.random()*.4:.85+Math.random()*.45,endScale:.05,maxLife:.85+Math.random()*.5})}}_grandFireworks(){rt.playCelebrate();for(let t=0;t<5;t++){const e=setTimeout(()=>{if(this.destroyed)return;const n=(Math.random()-.5)*this.visW*.62,i=(Math.random()-.25)*this.visH*.45;this._spawnFirework(n,i,!0)},t*160);this.timers.push(e)}}_handleDown(t){if(this.destroyed)return;rt.unlock();const e=$e(t.clientX,t.clientY,this.domElement,this.camera,0,this.tmpVec);this.pointers.set(t.pointerId,{x:e.x,y:e.y}),this._spawnFirework(e.x,e.y)}_handleMove(t){const e=this.pointers.get(t.pointerId);if(!e||this.destroyed)return;const n=$e(t.clientX,t.clientY,this.domElement,this.camera,0,this.tmpVec),i=Math.hypot(n.x-e.x,n.y-e.y);if(i<.14)return;this.colorIdx=(this.colorIdx+1)%this.mats.length;const r=performance.now();if(r-this.lastSoundAt>95){this.lastSoundAt=r;const a=Math.max(0,Math.min(1,(n.x+this.visW/2)/Math.max(1,this.visW)));rt.playSparkleNote(a)}const o=Math.min(5,Math.max(1,Math.floor(i/.22)));for(let a=1;a<=o;a++){const c=a/o,l=e.x+(n.x-e.x)*c,h=e.y+(n.y-e.y)*c;this.mode==="rainbow"?(this._spawn("orb",{x:l,y:h,matIdx:this.colorIdx+a,startScale:1.05,endScale:.12,maxLife:1.85}),Math.random()<.28&&this._spawn("star",{x:l,y:h,z:.2,matIdx:this.colorIdx,vx:(Math.random()-.5)*1.6,vy:.7+Math.random()*1.1,gravity:-1.4,startScale:.75,endScale:.05,maxLife:.95})):this.mode==="stars"?this._spawn("star",{x:l+(Math.random()-.5)*.25,y:h+(Math.random()-.5)*.25,matIdx:this.colorIdx+a,vx:(Math.random()-.5)*1.4,vy:(Math.random()-.5)*1.2+.5,gravity:-.9,startScale:.95+Math.random()*.4,endScale:.06,maxLife:1.5}):(this._spawn("orb",{x:l,y:h,matIdx:3,startScale:.65,endScale:.1,maxLife:1.65}),a===o&&Math.random()<.7&&this._spawn("flower",{x:l,y:h,z:.25,vx:(Math.random()-.5)*.6,vy:.6+Math.random()*.7,gravity:0,drag:.985,startScale:1+Math.random()*.35,endScale:.3,maxLife:2.2,sway:.45}))}e.x=n.x,e.y=n.y}resize(t,e){this.w=t,this.h=e;const n=e>t,i=Vn(this.camera,t,e,n?7.4:13.6,n?12.6:8.6,0);this.visW=i.visibleW,this.visH=i.visibleH,this.moon.position.set(this.visW*.32,this.visH*.3,-2),this.moon.scale.setScalar(n?.85:1);for(const r of this.bgStars)r.mesh.position.set(r.rx*(this.visW*.52),r.ry*(this.visH*.5),-3.2)}update(t){this.time+=t,this.moon.rotation.z=Math.sin(this.time*.9)*.08,this.moon.rotation.y=Math.sin(this.time*.7)*.15;for(const e of this.bgStars){const n=.55+.55*Math.sin(this.time*2.4+e.phase);e.mesh.scale.setScalar(e.baseScale*n),e.mesh.rotation.z+=t*.35}for(let e=this.active.length-1;e>=0;e--){const n=this.active[e];n.life+=t;const i=n.life/n.maxLife;if(i>=1){n.mesh.visible=!1,this.active.splice(e,1),this.pool[n.kind].push(n);continue}const r=Math.pow(n.drag,t*60);n.vx*=r,n.vy=n.vy*r+n.gravity*t,n.mesh.position.x+=(n.vx+(n.sway?Math.sin(this.time*3.2+e)*n.sway:0))*t,n.mesh.position.y+=n.vy*t,n.mesh.rotation.x+=n.vrx*t,n.mesh.rotation.y+=n.vry*t,n.mesh.rotation.z+=n.vrz*t;const o=n.startScale+(n.endScale-n.startScale)*i;n.mesh.scale.setScalar(Math.max(.01,o))}}destroy(){this.destroyed=!0,this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp),this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.pointers.clear()}}const el=[{note:"Do",freq:523.25,body:16739194,hPct:1},{note:"Re",freq:587.33,body:16752719,hPct:.94},{note:"Mi",freq:659.25,body:16767053,hPct:.88},{note:"Fa",freq:698.46,body:7199102,hPct:.82},{note:"Sol",freq:783.99,body:6539519,hPct:.76},{note:"La",freq:880,body:8690943,hPct:.7},{note:"Si",freq:987.77,body:12487935,hPct:.65},{note:"Do",freq:1046.5,body:16749788,hPct:.6}],nl=[{name:"小星星",icon:"⭐",voiceId:"song_star",col:"#FF8C6B",lip:"#D96647",tempo:360,seq:[0,0,4,4,5,5,4,-1,3,3,2,2,1,1,0,-1,4,4,3,3,2,2,1,-1,4,4,3,3,2,2,1,-1,0,0,4,4,5,5,4,-1,3,3,2,2,1,1,0]},{name:"小蜜蜂",icon:"🐝",voiceId:"song_bee",col:"#64B5F6",lip:"#3F8ED1",tempo:330,seq:[4,2,2,-1,3,1,1,-1,0,1,2,3,4,4,4,-1,4,2,2,-1,3,1,1,-1,0,2,4,4,2]},{name:"兩隻老虎",icon:"🐯",voiceId:"song_tiger",col:"#B87BE8",lip:"#8D52BD",tempo:320,seq:[0,1,2,0,-1,0,1,2,0,-1,2,3,4,-1,2,3,4,-1,4,5,4,3,2,0,-1,4,5,4,3,2,0,-1,0,4,0,-1,0,4,0]}];class Hg{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new an,this.camera=kn(28),Wn(this.scene,{skyColor:16774624,hemiGround:15782568}),this.bursts=new _n(this.scene,80),this.barItems=[],this.floatingNotes=[],this.songTimers=[],this.activeSongIdx=-1,this.pointerLastBar=new Map,this.malletSwing=0,this.malletTarget=new N(0,0,1.2),this.time=0,this.destroyed=!1,this.tmpVec=new N,this.scene.add(Xn("#FFF4DB","#FFFBF0","#FCE6C2",48,38,-4.5)),this.xyloGroup=new Tt,this.notesGroup=new Tt,this.scene.add(this.xyloGroup,this.notesGroup),this._buildMallet(),this._mountHud(),this.resize(this.w,this.h),this._onDown=e=>this._handleDown(e),this._onMove=e=>this._handleMove(e),this._onUp=e=>this.pointerLastBar.delete(e.pointerId),this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0})}_buildMallet(){this.mallet=new Tt;const t=new A(new Xt(.065,.075,2.2,10),gn(14064476));t.position.y=-1.1,this.mallet.add(t);const e=new A(new re(.28,14,12),Wt(16739194));this.mallet.add(e);const n=new A(new Qe(.24,.04,8,16),Wt(16777215));n.rotation.x=Math.PI/2,this.mallet.add(n),this.mallet.position.set(0,-1.2,1.35),this.mallet.rotation.z=-.35,this.mallet.visible=!1,this.scene.add(this.mallet)}_mountHud(){this.hudEl.innerHTML=`
      <div class="hud3d-top xylo-songs" id="xylo-songs">
        ${nl.map((e,n)=>`
            <button class="clay-pill song-pill" data-song="${n}" style="--song-col:${e.col};--song-lip:${e.lip}" type="button">
              ${e.icon} ${e.name}
            </button>
          `).join("")}
      </div>
    `,this.hudEl.querySelector("#xylo-songs").addEventListener("pointerdown",e=>{e.stopPropagation();const n=e.target.closest(".song-pill");n&&(rt.unlock(),this._toggleSong(Number(n.dataset.song)))})}_refreshSongButtons(){this.hudEl.querySelectorAll(".song-pill").forEach(t=>{t.classList.toggle("active",Number(t.dataset.song)===this.activeSongIdx)})}_rebuildXylophone(){for(;this.xyloGroup.children.length>0;){const o=this.xyloGroup.children[0];this.xyloGroup.remove(o),He(o)}this.barItems=[];const t=this.h>this.w,e=t?7.8:13.8,n=t?13.2:8.8;Vn(this.camera,this.w,this.h,e,n,t?.35:.25);const i=gn(13208402),r=Vi(16108892);if(!t)[-1.35,1.35].forEach(d=>{const u=new A(Ft(10.9,.42,.36,.1),i);u.position.set(0,-.35+d,-.32),this.xyloGroup.add(u)}),el.forEach((d,u)=>{const f=5.4*d.hPct,p=-11.4/2+1.2675/2+u*(1.2675+.18),x=-.35,m=new Tt;m.position.set(p,x,0);const g=new A(Ft(1.2675,f,.36,.14),Wt(d.body,{roughness:.26}));m.add(g);const v=new Xt(.11,.12,.12,14);[f/2-.42,-f/2+.42].forEach(M=>{const T=new A(v,r);T.rotation.x=Math.PI/2,T.position.set(0,M,.18),m.add(T)});const b=Ss(d.note,{bg:"rgba(255,255,255,0.92)",border:"#FFFFFF",color:"#5C3A21",canvasW:140,canvasH:84,worldW:1.2675*.78,worldH:1.2675*.46,fontSize:44});b.position.set(0,-f*.12,.2),m.add(b),this.xyloGroup.add(m),this.barItems.push({def:d,idx:u,group:m,slab:g,x:p,y:x,hw:1.2675/2+.18*.5,hh:f/2+.15,spring:new De(1,340,14),glowTimer:0})});else{const c=1.0350000000000001,l=6.6,h=4.05;[-1.45,1.45].forEach(d=>{const u=new A(Ft(.38,9.1,.36,.1),i);u.position.set(d,h-9.4/2,-.32),this.xyloGroup.add(u)}),el.forEach((d,u)=>{const f=l*d.hPct,p=0,x=h-c/2-u*(c+.16),m=new Tt;m.position.set(p,x,0);const g=new A(Ft(f,c,.34,.14),Wt(d.body,{roughness:.26}));m.add(g);const v=new Xt(.1,.11,.12,12);[-f/2+.42,f/2-.42].forEach(M=>{const T=new A(v,r);T.rotation.x=Math.PI/2,T.position.set(M,0,.17),m.add(T)});const b=Ss(d.note,{bg:"rgba(255,255,255,0.92)",border:"#FFFFFF",color:"#5C3A21",canvasW:140,canvasH:80,worldW:1.05,worldH:.6,fontSize:44});b.position.set(0,0,.19),m.add(b),this.xyloGroup.add(m),this.barItems.push({def:d,idx:u,group:m,slab:g,x:p,y:x,hw:f/2+.2,hh:c/2+.16*.5,spring:new De(1,340,14),glowTimer:0})})}}_hitTest(t,e){for(let n=0;n<this.barItems.length;n++){const i=this.barItems[n];if(Math.abs(t-i.x)<=i.hw&&Math.abs(e-i.y)<=i.hh)return n}return-1}_strikeBar(t,e,n){const i=this.barItems[t];if(!i)return;rt.playMarimba(i.def.freq,.36,.82),i.spring.set(.92),i.spring.impulse(6.8),i.glowTimer=.28;const r=e??i.x,o=n??i.y;this.mallet.visible=!0,this.malletTarget.set(r,o,.45),this.malletSwing=1;const a=Rg(i.def.body,.72);a.position.set(r+(Math.random()-.5)*.35,o+.2,.65),this.notesGroup.add(a),this.floatingNotes.push({mesh:a,vx:(Math.random()-.5)*1.1,vy:2.3+Math.random()*.8,life:0,maxLife:.95}),this.bursts.burst(r,o,.55,{count:12,speed:3.4,upBoost:3.6,scale:.85})}_toggleSong(t){if(this.activeSongIdx===t){this._stopSong();return}this._stopSong();const e=nl[t];if(!e)return;this.activeSongIdx=t,this._refreshSongButtons(),rt.playVoice(e.voiceId,{force:!0});const n=700;e.seq.forEach((i,r)=>{const o=setTimeout(()=>{this.destroyed||(i>=0&&this._strikeBar(i),r===e.seq.length-1&&(this.activeSongIdx=-1,this._refreshSongButtons()))},n+r*e.tempo);this.songTimers.push(o)})}_stopSong(){this.songTimers.forEach(t=>clearTimeout(t)),this.songTimers=[],this.activeSongIdx=-1,this._refreshSongButtons()}_handleDown(t){if(this.destroyed)return;rt.unlock();const e=$e(t.clientX,t.clientY,this.domElement,this.camera,.15,this.tmpVec),n=this._hitTest(e.x,e.y);n!==-1&&(this._stopSong(),this.pointerLastBar.set(t.pointerId,n),this._strikeBar(n,e.x,e.y))}_handleMove(t){if(!this.pointerLastBar.has(t.pointerId)||this.destroyed)return;const e=$e(t.clientX,t.clientY,this.domElement,this.camera,.15,this.tmpVec),n=this._hitTest(e.x,e.y);n!==-1&&this.pointerLastBar.get(t.pointerId)!==n&&(this.pointerLastBar.set(t.pointerId,n),this._strikeBar(n,e.x,e.y))}resize(t,e){this.w=t,this.h=e,this._rebuildXylophone()}update(t){this.time+=t,this.bursts.update(t);for(const e of this.barItems){const n=e.spring.update(t);e.group.scale.set(n,2-n,1),e.glowTimer>0?(e.glowTimer=Math.max(0,e.glowTimer-t),e.slab.material.emissive.setHex(e.def.body),e.slab.material.emissiveIntensity=e.glowTimer/.28*.45):e.slab.material.emissiveIntensity=0}if(this.mallet.visible&&(this.mallet.position.lerp(this.malletTarget,Math.min(1,t*22)),this.malletSwing>0)){this.malletSwing=Math.max(0,this.malletSwing-t*4.5);const e=Math.sin(this.malletSwing*Math.PI);this.mallet.position.z=.45+e*.65,this.mallet.rotation.x=-e*.45}for(let e=this.floatingNotes.length-1;e>=0;e--){const n=this.floatingNotes[e];n.life+=t;const i=n.life/n.maxLife;if(i>=1){this.notesGroup.remove(n.mesh),He(n.mesh),this.floatingNotes.splice(e,1);continue}n.mesh.position.x+=(n.vx+Math.sin(this.time*6+e)*.35)*t,n.mesh.position.y+=n.vy*t,n.mesh.rotation.y+=t*2.5;const r=i<.2?i/.2:1-(i-.2)/.8;n.mesh.scale.setScalar(Math.max(.01,r*.72))}}destroy(){this.destroyed=!0,this._stopSong(),this.pointerLastBar.clear(),this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp)}}const kg=[{id:"strawberry",voiceId:"food_strawberry",name:"草莓"},{id:"apple",voiceId:"food_apple",name:"蘋果"},{id:"banana",voiceId:"food_banana",name:"香蕉"},{id:"watermelon",voiceId:"food_watermelon",name:"西瓜"},{id:"cupcake",voiceId:"food_cupcake",name:"小蛋糕"},{id:"cookie",voiceId:"food_cookie",name:"小餅乾"}];class Vg{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new an,this.camera=kn(28),Wn(this.scene,{skyColor:16773596,hemiGround:16240544}),this.hud=yi(this.hudEl,"🐻 ❤️ 0"),this.bursts=new _n(this.scene,90),this.fedCount=0,this.time=0,this.bearMood="idle",this.bearBusy=!1,this.bearDanceTime=0,this.bearSpringX=new De(1,240,12),this.bearSpringY=new De(1,240,12),this.foodItems=[],this.activeDrag=null,this.flyingFoods=[],this.timers=[],this.destroyed=!1,this.tmpVec=new N,this._buildScene(),this.resize(this.w,this.h),this._onDown=e=>this._handleDown(e),this._onMove=e=>this._handleMove(e),this._onUp=e=>this._handleUp(e),this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0}),window.addEventListener("touchend",this._onUp,{passive:!0}),window.addEventListener("touchcancel",this._onUp,{passive:!0})}_buildScene(){this.scene.add(Xn("#FFEED8","#FFF8EE","#F7DAB7",48,38,-4.5)),this.shelfGroup=new Tt;const t=new A(Ft(16,.28,.6,.08),gn(15119486));this.shelfGroup.add(t);const e=new A(new Xt(.32,.38,.62,14),nt(16765530));e.position.set(-4.2,.42,0),this.shelfGroup.add(e);const n=new A(new Xt(.34,.34,.14,14),nt(16743065));n.position.set(-4.2,.78,0),this.shelfGroup.add(n);const i=new A(new Xt(.28,.26,.52,14),nt(8968447));i.position.set(4.1,.38,0),this.shelfGroup.add(i),this.shelfGroup.position.set(0,4.4,-2.2),this.scene.add(this.shelfGroup),this.bearGroup=new Tt,this.bearModel=pr("bear",1.95),this.bearRig=this.bearModel.userData.rig||{},this.bearGroup.add(this.bearModel);const r=Zi(1.5,.4,.24);r.position.set(0,-1.85,-.35),this.bearGroup.add(r),this.scene.add(this.bearGroup),this.trayBgGroup=new Tt,this.scene.add(this.trayBgGroup),this.trayItemsGroup=new Tt,this.scene.add(this.trayItemsGroup),this.flyGroup=new Tt,this.scene.add(this.flyGroup),kg.forEach((o,a)=>{const c=new Tt,l=new A(Ft(1.78,1.72,.2,.28),nt(16776696));l.position.z=-.14,c.add(l);const h=new A(Ft(1.9,1.84,.16,.3),nt(15913905));h.position.z=-.22,c.add(h);const d=Ko(o.id,.8);d.position.z=.22,c.add(d),this.trayItemsGroup.add(c),this.foodItems.push({food:o,idx:a,tile:c,model:d,x:0,y:0,spring:new De(1,300,15)})})}_setBearMood(t){this.bearMood=t;const{normalEyes:e,happyEyes:n,smile:i,mouthOpen:r}=this.bearRig;e&&(e.visible=t!=="happy"),n&&(n.visible=t==="happy"),r&&(r.visible=t==="open"),i&&(i.visible=t!=="open")}_getMouthPos(){return{x:this.bearGroup.position.x,y:this.bearGroup.position.y+.34*this.bearBaseScale,radius:1.65*this.bearBaseScale}}_handleDown(t){if(this.destroyed)return;rt.unlock();const e=$e(t.clientX,t.clientY,this.domElement,this.camera,.25,this.tmpVec);for(const n of this.foodItems)if(Math.hypot(e.x-n.x,e.y-n.y)<this.tileHitR){this._startFood(n,t.pointerId,e.x,e.y);return}if(Math.hypot(e.x-this.bearGroup.position.x,e.y-this.bearGroup.position.y)<2.2*this.bearBaseScale){if(this.bearBusy)return;this._setBearMood("happy"),this.bearSpringX.impulse(5.5),this.bearSpringY.impulse(-4.5),rt.playGiggle(),rt.playVoice("bear_giggle",{force:!0}),this.hud.showToast("嘻嘻！好癢喔！"),this.bursts.burst(e.x,e.y,.8,{count:16,speed:4,upBoost:4,scale:.9});const n=setTimeout(()=>{!this.destroyed&&!this.bearBusy&&!this.activeDrag&&this._setBearMood("idle")},750);this.timers.push(n)}}_startFood(t,e,n,i){this.activeDrag&&this._launchIntoMouth(this.activeDrag),t.spring.impulse(5),t.model.visible=!1;const r=Ko(t.food.id,.96*this.tileBaseScale);r.position.set(n,i,1.15),this.flyGroup.add(r),this._setBearMood("open"),this.bearSpringY.impulse(3.5),rt.playBoing(1.18),this.activeDrag={pointerId:e,item:t,mesh:r,baseScale:.96*this.tileBaseScale,launched:!1}}_handleMove(t){const e=this.activeDrag;if(!e||t.pointerId!==e.pointerId)return;const n=$e(t.clientX,t.clientY,this.domElement,this.camera,1.15,this.tmpVec);e.mesh.position.set(n.x,n.y,1.15);const i=this._getMouthPos();Math.hypot(n.x-i.x,n.y-i.y)<i.radius&&this._launchIntoMouth(e)}_handleUp(t){const e=this.activeDrag;e&&(t.pointerId!==void 0&&e.pointerId!==void 0&&t.pointerId!==e.pointerId||this._launchIntoMouth(e))}_launchIntoMouth(t){if(!t||t.launched)return;t.launched=!0,this.activeDrag===t&&(this.activeDrag=null);const e=this._getMouthPos();this.flyingFoods.push({item:t.item,mesh:t.mesh,sx:t.mesh.position.x,sy:t.mesh.position.y,tx:e.x,ty:e.y,baseScale:t.baseScale,t:0,dur:.32})}_eatFood(t,e,n){this.bearBusy=!0,this.fedCount++,this.hud.setPill(`🐻 ❤️ ${this.fedCount}`,this.fedCount%5===0),this._setBearMood("happy"),this.bearSpringX.impulse(6.5),this.bearSpringY.impulse(-5.2),rt.playChomp(),this.hud.showToast(`啊嗚！${t.name}！`);const i=this.fedCount%5===0;i||rt.playVoice(t.voiceId,{force:!0}),this.bursts.burst(e,n,.9,{count:22,speed:4.5,upBoost:4.2,scale:1});const r=setTimeout(()=>{this.destroyed||(this.bearSpringX.impulse(-4.5),this.bearSpringY.impulse(4.8))},220),o=setTimeout(()=>{if(!this.destroyed)if(i){this.bearDanceTime=1.35,rt.playCelebrate(),rt.playVoice("bear_party",{force:!0}),this.hud.showToast("🎉 吃飽好開心！",1600),this.bursts.burst(0,1.5,1,{count:28,speed:5,upBoost:5,scale:1.1});const a=setTimeout(()=>{this.destroyed||(this.bearBusy=!1,!this.activeDrag&&this.flyingFoods.length===0&&this._setBearMood("idle"))},1350);this.timers.push(a)}else this.bearBusy=!1,!this.activeDrag&&this.flyingFoods.length===0&&this._setBearMood("idle")},780);this.timers.push(r,o)}resize(t,e){this.w=t,this.h=e;const n=e>t,i=n?7.8:13.8,r=n?13:8.8;for(Vn(this.camera,t,e,i,r,n?.2:.1),this.bearBaseScale=n?1.06:1.08,this.bearGroup.position.set(0,n?1.95:1.35,0),this.bearGroup.scale.setScalar(this.bearBaseScale),this.shelfGroup&&(this.shelfGroup.position.y=n?5.15:4.25);this.trayBgGroup.children.length>0;){const m=this.trayBgGroup.children[0];this.trayBgGroup.remove(m),He(m)}const o=n?3:6,a=n?2:1,c=n?1.02:.94;this.tileBaseScale=c;const l=n?2.18:1.98,h=2.05,d=n?-2.9:-2.35,u=o*l+.65,f=a*h+.45,p=new A(Ft(u+.3,f+.3,.28,.3),gn(13933411));p.position.set(0,d,-.42),this.trayBgGroup.add(p);const x=new A(Ft(u,f,.22,.26),nt(16775146));x.position.set(0,d,-.32),this.trayBgGroup.add(x),this.foodItems.forEach((m,g)=>{const v=g%o,b=Math.floor(g/o);m.x=(v-(o-1)/2)*l,m.y=d+((a-1)/2-b)*h,m.tile.position.set(m.x,m.y,0),m.tile.scale.setScalar(c)}),this.tileHitR=1.05*c}update(t){this.time+=t,this.bursts.update(t);const e=this.bearSpringX.update(t),n=this.bearSpringY.update(t),i=Math.sin(this.time*2.4)*.022;if(this.bearDanceTime>0?(this.bearDanceTime-=t,this.bearModel.rotation.z=Math.sin(this.time*16)*.16,this.bearModel.position.y=Math.abs(Math.sin(this.time*10))*.32):(this.bearModel.rotation.z*=.85,this.bearModel.position.y*=.85),this.bearRig.leftArm&&this.bearRig.rightArm){const r=this.bearMood==="happy"?Math.sin(this.time*14)*.4:Math.sin(this.time*2.2)*.08;this.bearRig.leftArm.rotation.z=.45+r,this.bearRig.rightArm.rotation.z=-.45-r}this.bearGroup.scale.set(this.bearBaseScale*(e+i),this.bearBaseScale*(n-i),this.bearBaseScale);for(const r of this.foodItems){const o=r.spring.update(t)*this.tileBaseScale;r.tile.scale.setScalar(Math.max(.01,o)),r.model.rotation.y=Math.sin(this.time*1.8+r.idx)*.18}for(let r=this.flyingFoods.length-1;r>=0;r--){const o=this.flyingFoods[r];if(o.t+=t/o.dur,o.t>=1){this.flyGroup.remove(o.mesh),He(o.mesh),o.item.model.visible=!0,this.flyingFoods.splice(r,1),this._eatFood(o.item.food,o.tx,o.ty);continue}const a=1-Math.pow(1-o.t,3),c=Math.sin(o.t*Math.PI)*1.25;o.mesh.position.x=o.sx+(o.tx-o.sx)*a,o.mesh.position.y=o.sy+(o.ty-o.sy)*a+c,o.mesh.rotation.z+=t*6,o.mesh.scale.setScalar(Math.max(.01,o.baseScale*(1-o.t*.45)))}}destroy(){this.destroyed=!0,this.hud.destroy(),this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp),window.removeEventListener("touchend",this._onUp),window.removeEventListener("touchcancel",this._onUp),this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.activeDrag=null,this.flyingFoods=[]}}const Wg={shapes:{Ctor:Lg,bgHex:16774628,bgCss:"#FFF5E4"},sizes:{Ctor:Dg,bgHex:16773343,bgCss:"#FFF0DF"},colors:{Ctor:Ng,bgHex:13364991,bgCss:"#CBEEFF"},shadows:{Ctor:Ug,bgHex:15854591,bgCss:"#F1EBFF"},bubbles:{Ctor:Og,bgHex:11986943,bgCss:"#B6E7FF"},peekaboo:{Ctor:zg,bgHex:12774655,bgCss:"#C2ECFF"},fireworks:{Ctor:Gg,bgHex:1446461,bgCss:"#16123D"},xylophone:{Ctor:Hg,bgHex:16774624,bgCss:"#FFF5E0"},feedbear:{Ctor:Vg,bgHex:16773596,bgCss:"#FFF1DC"},blocks:{Ctor:_g,bgHex:12118271,bgCss:"#B8E8FF"},memory:{Ctor:vg,bgHex:12118271,bgCss:"#B8E8FF"},driver:{Ctor:Mg,bgHex:12118271,bgCss:"#B8E8FF"}};function Xg(){return navigator.maxTouchPoints>0&&Math.min(window.innerWidth||1024,window.innerHeight||768)<1024||/Android|iPhone|iPad|iPod/i.test(navigator.userAgent||"")}class qg{constructor(t,e,n={},i=null){this.mountEl=t,this.hudEl=e,this.sharedImages=n,this.onFatalContextLoss=i,this.renderer=null,this.activeScene=null,this.activeKey=null,this.activeOptions={},this.rafId=null,this.deferredResizeRaf=null,this.contextRecoveryTimer=null,this.contextLost=!1,this.paused=!1,this.lastTime=0,this._onResize=()=>this._handleResize(),this._onContextLost=r=>{r.preventDefault(),this.contextLost=!0,this._stopLoop(),clearTimeout(this.contextRecoveryTimer),this.contextRecoveryTimer=setTimeout(()=>{if(!(!this.contextLost||!this.activeKey))try{this._rebuildRendererAndRemount()}catch{this.onFatalContextLoss&&this.onFatalContextLoss(this.activeKey)}},950)},this._onContextRestored=()=>{if(clearTimeout(this.contextRecoveryTimer),this.contextLost=!1,this.activeKey)try{this.mount(this.activeKey,this.activeOptions)}catch{this.onFatalContextLoss&&this.onFatalContextLoss(this.activeKey)}}}_getTargetPixelRatio(){const t=Math.min(window.innerWidth||1024,window.innerHeight||768)<560;return Math.min(window.devicePixelRatio||1,t?1.5:2)}_disposeRendererCompletely(){if(!this.renderer)return;const t=this.renderer.domElement;t&&(t.removeEventListener("webglcontextlost",this._onContextLost),t.removeEventListener("webglcontextrestored",this._onContextRestored));try{this.renderer.renderLists.dispose(),this.renderer.dispose()}catch{}this.renderer=null,this.mountEl.innerHTML=""}_rebuildRendererAndRemount(){const t=this.activeKey,e=this.activeOptions;this.unmountSceneOnly(),this._disposeRendererCompletely(),this.contextLost=!1,t&&this.mount(t,e)}_ensureRenderer(t,e){if(this.renderer){const r=this.renderer.getContext();if(r&&!r.isContextLost()){this.renderer.setPixelRatio(this._getTargetPixelRatio()),this.renderer.setSize(t,e,!1);return}this._disposeRendererCompletely()}const n=Xg();this.renderer=new pg({antialias:!n,powerPreference:"default",alpha:!1,stencil:!1,precision:n?"mediump":"highp"}),this.renderer.setPixelRatio(this._getTargetPixelRatio()),this.renderer.setSize(t,e,!1),this.renderer.shadowMap.enabled=!1,this.renderer.toneMapping=Qo,this.renderer.toneMappingExposure=1.08,this.renderer.outputColorSpace=qe,this.renderer.setClearColor(12118271,1);const i=this.renderer.domElement;i.style.display="block",i.style.width="100%",i.style.height="100%",i.style.touchAction="none",i.addEventListener("webglcontextlost",this._onContextLost,!1),i.addEventListener("webglcontextrestored",this._onContextRestored,!1),this.mountEl.innerHTML="",this.mountEl.appendChild(i)}_stopLoop(){this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.deferredResizeRaf&&(cancelAnimationFrame(this.deferredResizeRaf),this.deferredResizeRaf=null)}mount(t,e={}){this.unmountSceneOnly(),this.activeKey=t,this.activeOptions=e,this.paused=!1;const n=this.mountEl.clientWidth||window.innerWidth||393,i=this.mountEl.clientHeight||window.innerHeight||852;this._ensureRenderer(n,i),this.renderer.renderLists.dispose(),this.hudEl.innerHTML="";const r={renderer:this.renderer,domElement:this.renderer.domElement,hudEl:this.hudEl,width:n,height:i,sharedImages:this.sharedImages,options:e},o=Wg[t];o&&(this.mountEl.style.background=o.bgCss,this.renderer.setClearColor(o.bgHex,1),this.activeScene=new o.Ctor(r)),this.activeScene&&!this.contextLost&&(this.activeScene.update(.016),this.renderer.render(this.activeScene.scene,this.activeScene.camera)),window.addEventListener("resize",this._onResize),this.deferredResizeRaf=requestAnimationFrame(()=>{this.deferredResizeRaf=null,this._handleResize()}),this.lastTime=performance.now(),this.rafId=requestAnimationFrame(a=>this._loop(a))}_handleResize(){if(!this.renderer||!this.activeScene||this.contextLost)return;const t=this.mountEl.clientWidth||window.innerWidth,e=this.mountEl.clientHeight||window.innerHeight;t<10||e<10||(this.renderer.setPixelRatio(this._getTargetPixelRatio()),this.renderer.setSize(t,e,!1),this.activeScene.resize&&this.activeScene.resize(t,e),this.renderer.render(this.activeScene.scene,this.activeScene.camera))}_loop(t){if(this.paused||this.contextLost||!this.activeScene||!this.renderer){this.rafId=null;return}this.rafId=requestAnimationFrame(n=>this._loop(n));const e=Math.max(0,Math.min((t-this.lastTime)/1e3,.05));this.lastTime=t,this.activeScene.update(e),this.renderer.render(this.activeScene.scene,this.activeScene.camera)}pause(){this.paused=!0,this._stopLoop()}resume(){if(!(!this.activeKey||!this.activeScene)){if(this.paused=!1,this.contextLost||this.renderer?.getContext()?.isContextLost()){try{this._rebuildRendererAndRemount()}catch{this.onFatalContextLoss&&this.onFatalContextLoss(this.activeKey)}return}this.rafId||(this.lastTime=performance.now(),this.rafId=requestAnimationFrame(t=>this._loop(t)))}}unmountSceneOnly(){clearTimeout(this.contextRecoveryTimer),this._stopLoop(),window.removeEventListener("resize",this._onResize),this.activeScene&&(this.activeScene.destroy&&this.activeScene.destroy(),this.activeScene.scene&&(He(this.activeScene.scene),this.activeScene.scene.clear()),this.activeScene=null),this.renderer&&!this.contextLost&&this.renderer.renderLists.dispose(),this.hudEl.innerHTML=""}unmount(){if(this.activeKey=null,this.activeOptions={},this.unmountSceneOnly(),this.renderer&&!this.contextLost)try{this.renderer.clear()}catch{}}}export{qg as ThreeHost};
